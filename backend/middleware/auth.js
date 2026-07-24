import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { createError } from './errorMiddleware.js';

const COOKIE_MAX_MS = 7 * 24 * 60 * 60 * 1000;

export function signToken(user) {
  return jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '7d',
  });
}

export function verifyToken(token) {
  return jwt.verify(token, process.env.JWT_SECRET);
}

export function setAuthCookie(res, token) {
  res.cookie('token', token, {
    expires: new Date(Date.now() + COOKIE_MAX_MS),
    httpOnly: true,
  });
}

export function clearAuthCookie(res) {
  res.cookie('token', null, { maxAge: 0 });
}

export function getTokenFromRequest(req) {
  return req.cookies?.token || null;
}

export async function protect(req, res, next) {
  try {
    const token = getTokenFromRequest(req);

    if (!token) {
      throw createError('Please login first', 'AuthError');
    }

    const decoded = verifyToken(token);
    const user = await User.findById(decoded.id).select('-password');

    if (!user) {
      throw createError('User not found', 'AuthError');
    }

    req.user = user;
    next();
  } catch (err) {
    if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
      err.name = 'AuthError';
      err.message = 'Authentication failed';
    }
    next(err);
  }
}

export function toAuthUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    major: user.major,
    semester: user.semester,
    isVerified: user.isVerified,
  };
}
