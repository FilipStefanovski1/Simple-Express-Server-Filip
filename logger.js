const winston = require("winston");
const path = require("path");

// path to log file
const logFile = path.join(__dirname, "logs", "requests.log");

const logger = winston.createLogger({
  level: "info",
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.printf((info) => {
      return `${info.timestamp} | ${info.message}`;
    })
  ),
  transports: [
    new winston.transports.File({ filename: logFile })
  ],
});

// middleware
module.exports = function requestLogger(req, res, next) {
  logger.info(`${req.method} ${req.originalUrl}`);
  next();
};