/* eslint-disable no-console */

export const logger = {
  info(message: string, meta?: unknown): void {
    console.log(message, meta ?? '');
  },
  error(message: string, meta?: unknown): void {
    console.error(message, meta ?? '');
  },
};
