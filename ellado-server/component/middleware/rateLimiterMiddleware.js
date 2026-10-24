const rateLimit = require("express-rate-limit");
const loginAttempts = new Map();

const loginLimiter = async (req, res, next) => {
  const key = req.ip;

  let record = loginAttempts.get(key);

  if (!record) {
    record = {
      failedAttempts: 0,
      lockedUntil: null,
    };

    loginAttempts.set(key, record);
  }

  if (record.lockedUntil && Date.now() < record.lockedUntil) {
    const remainingSeconds = Math.ceil(
      (record.lockedUntil - Date.now()) / 1000
    );

    const remainingMinutes = Math.ceil(remainingSeconds / 60);

    return res.status(429).json({
      message: `Too many failed login attempts. Try again after ${remainingMinutes} minute(s).`,
      failedAttempts: record.failedAttempts,
      retryAfterSeconds: remainingSeconds,
    });
  }

  if (record.lockedUntil && Date.now() >= record.lockedUntil) {
    record.lockedUntil = null;
  }

  next();
};

const recordFailedLogin = (req) => {
  const key = req.ip;

  let record = loginAttempts.get(key);

  if (!record) {
    record = {
      failedAttempts: 0,
      lockedUntil: null,
    };
  }

  record.failedAttempts++;

  if (record.failedAttempts >= 10) {
    record.lockedUntil = Date.now() + 30 * 60 * 1000;
  } else if (record.failedAttempts >= 8) {
    record.lockedUntil = Date.now() + 5 * 60 * 1000;
  } else if (record.failedAttempts >= 5) {
    record.lockedUntil = Date.now() + 3 * 60 * 1000;
  }

  loginAttempts.set(key, record);
};

const resetLoginAttempts = (req) => {
  loginAttempts.delete(req.ip);
};

module.exports = {
  loginLimiter,
  recordFailedLogin,
  resetLoginAttempts,
};