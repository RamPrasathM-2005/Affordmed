const DEFAULT_LOG_SERVER_URL = "http://20.244.56.144/evaluation-service/logs";

function getLogServerUrl() {
  return import.meta.env.VITE_LOG_TEST_SERVER_URL || DEFAULT_LOG_SERVER_URL;
}

function getHeaders() {
  const headers = { "Content-Type": "application/json" };
  const token = import.meta.env.VITE_LOG_ACCESS_TOKEN || import.meta.env.VITE_ACCESS_TOKEN;

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return headers;
}

/**
 * Frontend logger for sending logs to the logging service.
 * @param {string} stack
 * @param {string} level
 * @param {string} pkg
 * @param {string} message
 */
export async function Log(stack, level, pkg, message) {
  try {
    await fetch(getLogServerUrl(), {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify({
        stack,
        level,
        package: pkg,
        message,
      }),
    });
  } catch {
    // Never throw from logger.
  }
}
