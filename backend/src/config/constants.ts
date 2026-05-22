export const CONSTANTS = {
  DEFAULT_PAGE_LIMIT: 10,
  JWT_ALGORITHM: 'HS256',
  BCRYPT_ROUNDS: 10,
  
  LEAD_STATUS: {
    NEW: 'new',
    CONTACTED: 'contacted',
    QUALIFIED: 'qualified',
    LOST: 'lost',
  },
  
  LEAD_SOURCE: {
    WEBSITE: 'website',
    INSTAGRAM: 'instagram',
    REFERRAL: 'referral',
  },
  
  USER_ROLE: {
    ADMIN: 'admin',
    SALES_USER: 'sales_user',
  },
  
  ERROR_MESSAGES: {
    UNAUTHORIZED: 'Unauthorized access',
    FORBIDDEN: 'Forbidden: insufficient permissions',
    NOT_FOUND: 'Resource not found',
    INVALID_CREDENTIALS: 'Invalid email or password',
    EMAIL_EXISTS: 'Email already registered',
    VALIDATION_ERROR: 'Validation failed',
    SERVER_ERROR: 'Internal server error',
  },
};
