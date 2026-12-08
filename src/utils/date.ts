import dayjs, { ConfigType } from 'dayjs';

// SQLite's CURRENT_TIMESTAMP is UTC but has no timezone marker: "YYYY-MM-DD HH:mm:ss"
const SQLITE_TIMESTAMP = /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/;

const parse = (date?: ConfigType): dayjs.Dayjs => {
  if (typeof date === 'string' && SQLITE_TIMESTAMP.test(date)) return dayjs.utc(date).local();
  return dayjs(date);
};

export const toLocalTime = (date: ConfigType): dayjs.Dayjs => {
  return parse(date);
};

export const formatDate = (date?: ConfigType): string => {
  return parse(date).format('YYYY-MM-DD HH:mm');
};

export const timeAgo = (date: ConfigType): string => {
  return parse(date).fromNow();
};
