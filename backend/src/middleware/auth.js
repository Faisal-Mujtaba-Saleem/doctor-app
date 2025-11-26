const jwt = require('jsonwebtoken');

/**
 * Middleware to verify JWT token from Authorization header
 * Expects: Authorization: Bearer <token>
 * Sets req.admin with admin ID from token
 */
const verifyToken = (req, res, next) => {
  try {
    // Prefer token from httpOnly cookie for security
    const cookieToken = req.cookies && req.cookies.token;
    // Fallback to Authorization header (Bearer)
    const authHeader = req.header('Authorization');

    let token = cookieToken;
    if (!token && authHeader) {
      token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : authHeader;
    }

    if (!token) {
      return res.status(401).json({ msg: 'Authentication token missing' });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.admin = decoded.id || decoded.adminId;

    next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({ msg: 'Token expired' });
    }
    if (err.name === 'JsonWebTokenError') {
      return res.status(401).json({ msg: 'Invalid token' });
    }
    console.error('Auth middleware error:', err.message);
    res.status(500).json({ msg: 'Server error' });
  }
};

module.exports = verifyToken;
