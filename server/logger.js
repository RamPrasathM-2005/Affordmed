const fs = require("fs/promises");
const path = require("path");

const LOG_DIR = process.env.LOG_DIR || path.join(__dirname, "logs");
const LOG_FILE = process.env.LOG_FILE || path.join(LOG_DIR, "app.log");

async function ensureLogFile() {
  await fs.mkdir(path.dirname(LOG_FILE), { recursive: true });
}

function buildLogEntry(stack, level, pkg, message) {
  return {
    timestamp: new Date().toISOString(),
    stack,
    level,
    package: pkg,
    message,
  };
}

async function Log(stack, level, pkg, message) {
  try {
    await ensureLogFile();
    const entry = buildLogEntry(stack, level, pkg, message);
    await fs.appendFile(LOG_FILE, `${JSON.stringify(entry)}\n`, "utf8");
  } catch (err) {
    // Logging must never break the application flow.
    console.error("Failed to write log:", err.message);
  }
}

module.exports = { Log };
