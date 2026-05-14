let _logger = {
  log(level, message, extra) {},
};

export function defaultLogger() {
  _logger = {
    log(level, message, extra) {
      const level_map = {
        info: "INF",
        warning: "WRN",
        error: "ERR",
      };
      console.log(
        `[${new Date().toLocaleString().slice(10, 15)} ${level_map[level] || "UNK"}]`,
        extra || "",
      );
      console.log(`  ${message}`);
      console.log("");
    },
  };
}

export function useLogger(logger) {
  if (typeof logger.log == "function") _logger = logger;
}

export function log(level, message, extra) {
  _logger.log(level, message, extra);
}
