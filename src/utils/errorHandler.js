import { logger } from './logger.js';

export class TryOnError extends Error {
  constructor(module, message, cause = null) {
    super(message);
    this.name = `TryOnError[${module}]`;
    this.cause = cause;
  }
}

export function handleError(module, error, fallbackFn = null) {
  logger.error(module, error?.message ?? error, error?.cause ?? '');
  fallbackFn?.(error);
}
