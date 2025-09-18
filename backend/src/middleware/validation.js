import { body, param, query, validationResult } from 'express-validator';

// Middleware to handle validation errors
export const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map(error => ({
        field: error.path,
        message: error.msg,
        value: error.value,
      })),
    });
  }
  
  next();
};

// User validation rules
export const validateUserRegistration = [
  body('name')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Name must be between 2 and 50 characters'),
  
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email address'),
  
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage('Password must contain at least one lowercase letter, one uppercase letter, and one number'),
  
  handleValidationErrors,
];

export const validateUserLogin = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email address'),
  
  body('password')
    .notEmpty()
    .withMessage('Password is required'),
  
  handleValidationErrors,
];

export const validateUserUpdate = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Name must be between 2 and 50 characters'),
  
  body('email')
    .optional()
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email address'),
  
  body('farmInfo.farmName')
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage('Farm name cannot exceed 100 characters'),
  
  body('farmInfo.location')
    .optional()
    .trim()
    .isLength({ max: 200 })
    .withMessage('Location cannot exceed 200 characters'),
  
  body('farmInfo.size')
    .optional()
    .isNumeric()
    .withMessage('Farm size must be a number')
    .isFloat({ min: 0 })
    .withMessage('Farm size cannot be negative'),
  
  handleValidationErrors,
];

// Sensor data validation rules
export const validateSensorData = [
  body('sensorId')
    .trim()
    .notEmpty()
    .withMessage('Sensor ID is required')
    .isLength({ max: 50 })
    .withMessage('Sensor ID cannot exceed 50 characters'),
  
  body('type')
    .isIn(['humidity', 'ph', 'temperature', 'nutrients'])
    .withMessage('Sensor type must be one of: humidity, ph, temperature, nutrients'),
  
  body('value')
    .isNumeric()
    .withMessage('Sensor value must be a number')
    .isFloat({ min: 0 })
    .withMessage('Sensor value cannot be negative'),
  
  body('unit')
    .trim()
    .notEmpty()
    .withMessage('Unit is required')
    .isLength({ max: 10 })
    .withMessage('Unit cannot exceed 10 characters'),
  
  body('location.sector')
    .optional()
    .trim()
    .isLength({ max: 50 })
    .withMessage('Sector cannot exceed 50 characters'),
  
  body('location.coordinates.latitude')
    .optional()
    .isFloat({ min: -90, max: 90 })
    .withMessage('Latitude must be between -90 and 90'),
  
  body('location.coordinates.longitude')
    .optional()
    .isFloat({ min: -180, max: 180 })
    .withMessage('Longitude must be between -180 and 180'),
  
  body('metadata.batteryLevel')
    .optional()
    .isFloat({ min: 0, max: 100 })
    .withMessage('Battery level must be between 0 and 100'),
  
  body('metadata.signalStrength')
    .optional()
    .isFloat({ min: -100, max: 0 })
    .withMessage('Signal strength must be between -100 and 0'),
  
  handleValidationErrors,
];

// Parameter validation rules
export const validateObjectId = (paramName = 'id') => [
  param(paramName)
    .isMongoId()
    .withMessage(`Invalid ${paramName} format`),
  
  handleValidationErrors,
];

// Query validation rules
export const validateDateRange = [
  query('startDate')
    .optional()
    .isISO8601()
    .withMessage('Start date must be a valid ISO 8601 date'),
  
  query('endDate')
    .optional()
    .isISO8601()
    .withMessage('End date must be a valid ISO 8601 date'),
  
  query('sensorType')
    .optional()
    .isIn(['humidity', 'ph', 'temperature', 'nutrients'])
    .withMessage('Sensor type must be one of: humidity, ph, temperature, nutrients'),
  
  handleValidationErrors,
];

export const validatePagination = [
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page must be a positive integer'),
  
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('Limit must be between 1 and 100'),
  
  handleValidationErrors,
];
