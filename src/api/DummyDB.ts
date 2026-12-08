import initSqlJs, { SqlJsStatic, Database, SqlValue } from 'sql.js';
import wasmUrl from 'sql.js/dist/sql-wasm-browser.wasm?url';
import camelcaseKeys from 'camelcase-keys';

import {
  generateColumns,
  generatePlaceholders,
  generateSetClause,
  generateWhereClause,
  hashCode,
  localStorageGet,
  localStorageSet,
  mapParams
} from '@/utils';
import schema from './schema.sql?raw';
import triggers from './triggers.sql?raw';
import seed from './seed.sql?raw';

// Previews and the main site share one origin on GitHub Pages, so every base path gets its own storage keys
const KEY_PREFIX = import.meta.env.BASE_URL === '/' ? '' : `${import.meta.env.BASE_URL}:`;
const DB_KEY = `${KEY_PREFIX}db`;
const HASH_KEY = `${KEY_PREFIX}schemaHash`;

// Date columns in the seed, shifted on creation so the newest seeded row is dated today
const SEED_DATE_COLUMNS: Record<string, string[]> = {
  companies: ['created_at', 'updated_at'],
  contacts: ['created_at', 'updated_at'],
  assignments: ['created_at', 'updated_at'],
  leads: ['created_at', 'updated_at'],
  interactions: ['interaction_date']
};

let SQL: SqlJsStatic;
let db: Database;

function createDatabase() {
  db = new SQL.Database();
  db.run(schema);
  db.run(seed);
  shiftSeedDates();
  db.run(triggers);
  localStorageSet(HASH_KEY, hashCode(schema + triggers + seed));
  save();
}

/** Moves all seeded dates forward so the demo data always looks recent */
function shiftSeedDates() {
  const newest = Object.entries(SEED_DATE_COLUMNS)
    .flatMap(([table, columns]) => columns.map((column) => `SELECT max(julianday(${column})) AS d FROM ${table}`))
    .join(' UNION ALL ');
  const [res] = db.exec(`SELECT CAST(julianday('now') - max(d) AS INTEGER) FROM (${newest})`);
  const days = Number(res?.values[0]?.[0]);
  if (!days || days < 0) return;

  Object.entries(SEED_DATE_COLUMNS).forEach(([table, columns]) => {
    db.run(`UPDATE ${table} SET ${columns.map((column) => `${column} = date(${column}, '+${days} days')`).join(', ')}`);
  });
}

function loadStoredData(): number[] | undefined {
  try {
    return localStorageGet<number[]>(DB_KEY);
  } catch {
    return undefined; // Corrupt data in localStorage, start from the seed
  }
}

async function init() {
  SQL = await initSqlJs({
    // Vite bundles the wasm that belongs to the installed sql.js version, so the two can never get out of sync
    locateFile: () => wasmUrl
  });

  const schemaHash = hashCode(schema + triggers + seed);
  const storedHash = localStorageGet<number>(HASH_KEY, undefined);
  const data = loadStoredData();

  // Use cached data if schema and seed are unchanged
  if (data && schemaHash === storedHash) {
    try {
      db = new SQL.Database(new Uint8Array(data));
      return;
    } catch {
      // Stored database is unreadable, fall through and recreate it
    }
  }

  createDatabase();
}

// Every query waits for this, so a query fired before sql.js has loaded (e.g. on a deep link) does not crash
const ready = init();

type Params = Record<string, SqlValue>;

export async function query<T extends Params>(sql: string, params?: Partial<Params>): Promise<T[]> {
  await ready;
  const [res] = db.exec(sql, params && mapParams(params));
  if (!res) return [];
  const result = res.values.map((value) => res.columns.reduce((acc, col, i) => ({ ...acc, [col]: value[i] }), {} as T));
  return camelcaseKeys(result, { deep: true }) as T[];
}

const executeQuery = async <T extends Params>(queryText: string, params: Params, write = true): Promise<T[]> => {
  await ready;
  const stmt = db.prepare(queryText);
  const results: T[] = [];

  try {
    stmt.bind(params);
    while (stmt.step()) {
      const result = stmt.getAsObject();
      results.push(camelcaseKeys(result, { deep: true }) as T);
    }
  } finally {
    stmt.free(); // Free the memory used by the statement
  }

  if (write) save();
  return results;
};

export const selectAllQuery = <T extends Params>(table: string, where: Partial<T> | string): Promise<T[]> => {
  const whereClause = typeof where === 'string' ? where : generateWhereClause(where);

  const queryText = `
    SELECT * FROM ${table}
    WHERE ${whereClause || '1'};
  `;
  const params = mapParams(typeof where === 'string' ? {} : where);
  return executeQuery<T>(queryText, params, false);
};

export const selectOneQuery = async <T extends Params>(table: string, where: Partial<T>): Promise<T> => {
  return (await selectAllQuery(table, where))[0];
};

export const insertQuery = async <T extends Params>(table: string, data: Partial<T>): Promise<T> => {
  const columns = generateColumns(data);
  const placeholders = generatePlaceholders(data);

  const queryText = `
    INSERT INTO ${table} (${columns})
    VALUES (${placeholders})
    RETURNING *;
  `;
  const params = mapParams(data);
  return (await executeQuery<T>(queryText, params))[0];
};

export const insertManyQuery = async <T extends Params>(table: string, data: Partial<T>[]): Promise<T[]> => {
  if (data.length === 0) return [];
  const columns = generateColumns(data[0]);

  const queryText = `
    INSERT INTO ${table} (${columns})
    VALUES ${data.map((item, index) => `(${generatePlaceholders(item, index)})`).join(', ')}
    RETURNING *;
  `;
  const params = data.reduce((acc, item, index) => ({ ...acc, ...mapParams(item, index) }), {});
  return executeQuery<T>(queryText, params);
};

export const updateQuery = async <T extends Params>(table: string, data: Partial<T>, where: Partial<T>): Promise<T> => {
  const setClause = generateSetClause(data, 1);
  const whereClause = generateWhereClause(where, 2);

  const queryText = `
    UPDATE ${table}
    SET ${setClause}
    WHERE ${whereClause}
    RETURNING *;
  `;
  const params = {
    ...mapParams(data, 1),
    ...mapParams(where, 2)
  };
  return (await executeQuery<T>(queryText, params))[0];
};

export const deleteQuery = async <T extends Params>(table: string, where: Partial<T>): Promise<T> => {
  const whereClause = generateWhereClause(where);

  const queryText = `
    DELETE FROM ${table}
    WHERE ${whereClause}
    RETURNING *;
  `;
  const params = mapParams(where);
  return (await executeQuery<T>(queryText, params))[0];
};

export function save() {
  const binaryArray = db.export();
  try {
    localStorageSet<number[]>(DB_KEY, Array.from(binaryArray));
  } catch (error) {
    // Most likely the localStorage quota. Keep working in memory instead of crashing the app
    console.warn('Could not persist the local database', error);
  }
}

/** Restores the demo data to its original seeded state */
export async function reset() {
  await ready;
  db.close();
  createDatabase();
}
