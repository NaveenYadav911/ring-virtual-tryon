// ─── Logger ───────────────────────────────────────────────────────────────────

const LEVELS = { DEBUG: 0, INFO: 1, WARN: 2, ERROR: 3 };
const ACTIVE = import.meta.env.DEV ? LEVELS.DEBUG : LEVELS.WARN;

const _fmt = (level, module, args) =>
  [`%c[${module}]`, `color:${level === 'ERROR' ? '#f87171' : level === 'WARN' ? '#fbbf24' : '#34d399'}; font-weight:600`, ...args];

export const logger = {
  debug: (m, ...a) => ACTIVE <= LEVELS.DEBUG && console.debug(..._fmt('DEBUG', m, a)),
  info:  (m, ...a) => ACTIVE <= LEVELS.INFO  && console.info (..._fmt('INFO',  m, a)),
  warn:  (m, ...a) => ACTIVE <= LEVELS.WARN  && console.warn (..._fmt('WARN',  m, a)),
  error: (m, ...a) => ACTIVE <= LEVELS.ERROR && console.error(..._fmt('ERROR', m, a)),
};
