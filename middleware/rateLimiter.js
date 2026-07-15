/**
 * Basic rate limiter — "Autonomic Defense: Security & Resilience".
 * Limits each IP to N requests per time window. Demonstrates the
 * 429 Too Many Requests status code in a real, working way.
 */

const WINDOW_MS = 60 * 1000; // 1 minute
const MAX_REQUESTS = 100; // generous limit so normal testing isn't blocked

const requestLog = new Map();

function rateLimiter(req, res, next) {
  const ip = req.ip || req.connection.remoteAddress;
  const now = Date.now();

  const timestamps = (requestLog.get(ip) || []).filter(
    (t) => now - t < WINDOW_MS
  );

  if (timestamps.length >= MAX_REQUESTS) {
    return res.status(429).json({
      success: false,
      error: "Too Many Requests",
      details: [`Rate limit exceeded. Max ${MAX_REQUESTS} requests per minute.`],
    });
  }

  timestamps.push(now);
  requestLog.set(ip, timestamps);
  next();
}

module.exports = rateLimiter;
