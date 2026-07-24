import express from 'express';
import User from '../models/User.js';
import { validateSignupData, validateSigninData, validateProfileUpdate } from '../utils/validation.js';
import {
  protect,
  signToken,
  setAuthCookie,
  clearAuthCookie,
  toAuthUser,
} from '../middleware/auth.js';

const router = express.Router();

router.post('/register', async (req, res, next) => {
  try {
    validateSignupData(req.body);

    const { name, email, password, major, semester } = req.body;

    const exists = await User.findOne({ email: email.toLowerCase().trim() });
    if (exists) {
      const error = new Error('Email already registered');
      error.name = 'ValidateSignupError';
      throw error;
    }

    const user = await User.create({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password,
      major: major || '',
      semester: Math.min(Number(semester) || 1, 4),
      isVerified: true,
    });

    const token = signToken(user);
    setAuthCookie(res, token);

    res.status(201).json({
      success: true,
      message: 'User created successfully',
      user: toAuthUser(user),
    });
  } catch (err) {
    next(err);
  }
});

router.post('/login', async (req, res, next) => {
  try {
    const user = await validateSigninData(req.body);
    const token = signToken(user);
    setAuthCookie(res, token);

    res.status(200).json({
      success: true,
      message: 'Login successful',
      user: toAuthUser(user),
    });
  } catch (err) {
    next(err);
  }
});

router.post('/logout', (_req, res) => {
  clearAuthCookie(res);
  res.status(200).json({
    success: true,
    message: 'Logout successful',
  });
});

router.get('/me', protect, async (req, res) => {
  res.json({
    success: true,
    user: toAuthUser(req.user),
  });
});

router.put('/profile', protect, async (req, res, next) => {
  try {
    validateProfileUpdate(req.body);

    const { major, semester, name } = req.body;
    const user = await User.findById(req.user._id);

    if (name) user.name = name.trim();
    if (major !== undefined) user.major = major;
    if (semester) user.semester = Math.min(Number(semester), 4);

    await user.save();

    res.json({
      success: true,
      user: toAuthUser(user),
    });
  } catch (err) {
    next(err);
  }
});

export default router;
