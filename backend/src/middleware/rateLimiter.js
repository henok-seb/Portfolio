const WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_REQUESTS = 5;
const ipHits = new Map();

export function contactRateLimiter(req, res, next) {
  const ip = req.ip || req.socket?.remoteAddress || 'unknown';
  const now = Date.now();
  const timestamps = (ipHits.get(ip) || []).filter((ts) => now - ts < WINDOW_MS);

  if (timestamps.length >= MAX_REQUESTS) {
    return res.status(429).json({
      message: 'Too many messages sent recently. Please wait a few minutes and try again.',
    });
  }

  timestamps.push(now);
  ipHits.set(ip, timestamps);
  next();
}
