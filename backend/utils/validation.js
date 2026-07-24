import validator from 'validator';
import User from '../models/User.js';
import { isUniversityEmail, getEmailDomain } from './emailValidator.js';
import { createError } from '../middleware/errorMiddleware.js';

const ALLOWED_MAJORS = ['Computer Science', 'Mathematics', 'Statistics'];

export function validateSignupData(data) {
  const { name, email, password, major, semester } = data;

  if (!name || !validator.isLength(name.trim(), { min: 2, max: 60 })) {
    throw createError('Name must be between 2 and 60 characters.', 'ValidateSignupError');
  }

  if (!email || !validator.isEmail(email)) {
    throw createError('Please provide a valid email address.', 'ValidateSignupError');
  }

  if (!isUniversityEmail(email)) {
    throw createError(
      `Use your university email (@${getEmailDomain()})`,
      'ValidateSignupError'
    );
  }

  if (!password || !validator.isStrongPassword(password, {
    minLength: 8,
    minLowercase: 1,
    minUppercase: 1,
    minNumbers: 1,
    minSymbols: 1,
  })) {
    throw createError(
      'Password must contain at least 8 characters, one uppercase letter, one lowercase letter, one number, and one special character.',
      'ValidateSignupError'
    );
  }

  if (major && !ALLOWED_MAJORS.includes(major)) {
    throw createError('Invalid major selected.', 'ValidateSignupError');
  }

  const sem = Number(semester) || 1;
  if (sem < 1 || sem > 4) {
    throw createError('Semester must be between 1 and 4.', 'ValidateSignupError');
  }
}

export async function validateSigninData(data) {
  const { email, password } = data;

  if (!email || !validator.isEmail(email) || !password) {
    throw createError('Invalid email or password.', 'ValidateSigninError');
  }

  const user = await User.findOne({ email: email.toLowerCase().trim() });
  if (!user || !(await user.matchPassword(password))) {
    throw createError('Invalid email or password.', 'ValidateSigninError');
  }

  return user;
}

export function validateProfileUpdate(data) {
  const { name, major, semester } = data;

  if (name !== undefined) {
    if (!name || !validator.isLength(String(name).trim(), { min: 2, max: 60 })) {
      throw createError('Name must be between 2 and 60 characters.', 'UpdateNotAllowedError');
    }
  }

  if (major !== undefined && major !== '' && !ALLOWED_MAJORS.includes(major)) {
    throw createError('Invalid major selected.', 'UpdateNotAllowedError');
  }

  if (semester !== undefined) {
    const sem = Number(semester);
    if (Number.isNaN(sem) || sem < 1 || sem > 4) {
      throw createError('Semester must be between 1 and 4.', 'UpdateNotAllowedError');
    }
  }
}
