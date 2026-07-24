export function errorMiddleware(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  console.error('ERROR:', err);

  if (err.name === 'ValidateSignupError' || err.name === 'ValidateSigninError') {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }

  if (
    err.name === 'AuthError' ||
    err.name === 'JsonWebTokenError' ||
    err.name === 'TokenExpiredError'
  ) {
    return res.status(401).json({
      success: false,
      message: err.message || 'Authentication failed',
    });
  }

  if (err.name === 'UpdateNotAllowedError' || err.name === 'AppError') {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }

  if (err.name === 'ValidationError') {
    const errors = {};
    for (const key in err.errors) {
      errors[key] = err.errors[key].message;
    }
    return res.status(400).json({
      success: false,
      errors,
    });
  }

  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0] || 'field';
    return res.status(400).json({
      success: false,
      message: `${field} already exists`,
    });
  }

  if (err.name === 'CastError') {
    return res.status(400).json({
      success: false,
      message: 'Invalid ID format',
    });
  }

  return res.status(500).json({
    success: false,
    message: err.message || 'Internal server error',
  });
}

export function createError(message, name = 'AppError') {
  const error = new Error(message);
  error.name = name;
  return error;
}
