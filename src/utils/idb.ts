import { DBSchema, openDB } from 'idb';
import { v4 as uuidv4 } from 'uuid';

import {
  DeleteDocumentMutation,
  GetDocumentQuery,
  GetDocumentsQuery,
  Maybe,
  Media,
  Media_Where
} from '@/api/gql/graphql';
import { omit } from './object';

type LocalMedia = {
  id: string;
  file?: File;
  alt?: Maybe<string>;
};

interface DocumentsDB extends DBSchema {
  documents: {
    key: string;
    value: LocalMedia;
    indexes: { alt: string };
  };
}

const DB_VERSION = 3;

// Previews and the main site share one origin on GitHub Pages, so every base path gets its own database
const DB_NAME = import.meta.env.BASE_URL === '/' ? 'DocumentsDB' : `DocumentsDB:${import.meta.env.BASE_URL}`;

const dbPromise = openDB<DocumentsDB>(DB_NAME, DB_VERSION, {
  upgrade(db, oldVersion) {
    if (oldVersion < DB_VERSION) {
      if (db.objectStoreNames.contains('documents')) {
        db.deleteObjectStore('documents');
      }

      const store = db.createObjectStore('documents', { keyPath: 'id' });
      store.createIndex('alt', 'alt', { unique: false });
    }
  }
});

export const getFileFromIndexedDB = async ({ id }: Pick<Media, 'id'>): Promise<GetDocumentQuery> => {
  const local = await (await dbPromise).get('documents', id);
  return { Media: local && localMediaToMedia(local) };
};

export const getAllFilesFromIndexedDB = async (where?: Media_Where): Promise<GetDocumentsQuery> => {
  const allDocs = await (await dbPromise).getAll('documents', undefined);
  const docs = allDocs.map(localMediaToMedia).filter(filterMedia(where));
  return { allMedia: { docs } };
};

export const saveFileToIndexedDB = async (params: Media & { upload?: File }): Promise<{ doc: Media }> => {
  const { id = uuidv4(), alt, upload } = params;
  const db = await dbPromise;
  // Keep the stored file when only the name is edited
  const file = upload || (await db.get('documents', id))?.file;
  await db.put('documents', { id, alt, file });
  return { doc: localMediaToMedia({ id, alt, file }) };
};

export const deleteFileFromIndexedDB = async ({ id }: Pick<LocalMedia, 'id'>): Promise<DeleteDocumentMutation> => {
  await (await dbPromise).delete('documents', id);
  return { deleteMedia: { id } };
};

export const clearFilesFromIndexedDB = async (): Promise<void> => {
  await (await dbPromise).clear('documents');
};

const localMediaToMedia = ({ id, alt, file }: LocalMedia): Media => ({
  id,
  alt,
  filename: file?.name,
  mimeType: file?.type,
  url: file && URL.createObjectURL(file),
  thumbnailURL: file && URL.createObjectURL(file),
  updatedAt: file?.lastModified,
  createdAt: file?.lastModified
});

const filterMedia = (where?: Media_Where) => (data: Media) => {
  if (!where) return true;
  const values = omit(where, ['AND', 'OR']);
  for (const [key, query] of Object.entries(values)) {
    const value = data[key as keyof Media];
    if (typeof query === 'object' && query !== null) {
      if ('in' in query && !query.in?.includes(value)) return false;
      if ('not_in' in query && query.not_in?.includes(value)) return false;
      if ('equals' in query && query.equals !== value) return false;
      if ('not_equals' in query && query.not_equals === value) return false;
      if ('exists' in query && query.exists !== (value !== undefined)) return false;
      if ('contains' in query && !value?.includes(query.contains)) return false;
    }
  }
  return true;
};
