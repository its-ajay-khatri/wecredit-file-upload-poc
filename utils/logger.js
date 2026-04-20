const log = (level, message, meta = {}) => {
  const logEntry = {
    level,
    message,
    meta,
    timestamp: new Date().toISOString()
  };

  console.log(JSON.stringify(logEntry));
};

export const logger = {
  info: (msg, meta) => log("INFO", msg, meta),
  error: (msg, meta) => log("ERROR", msg, meta),
  warn: (msg, meta) => log("WARN", msg, meta),
};