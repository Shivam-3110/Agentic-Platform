import jwt from 'jsonwebtoken';


const PASSWORD_MIN_LENGTH = 8;
const PASSWORD_MAX_BYTES = 72;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

 export function isValidCredentials(name, email, password, requireName = false) {
  if (requireName && (typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 100)) {
    return false;
  }

  return typeof email === 'string'
    && email.length <= 254
    && EMAIL_PATTERN.test(email.trim())
    && typeof password === 'string'
    && password.length >= PASSWORD_MIN_LENGTH
    && Buffer.byteLength(password, 'utf8') <= PASSWORD_MAX_BYTES;
}

export  function createAuthToken(userId) {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET is required');
  }

  return jwt.sign(
    { sub: userId },
    secret,
    { expiresIn: process.env.JWT_EXPIRES_IN || '1h' },
  );
}

  export function toPublicUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  };
}

