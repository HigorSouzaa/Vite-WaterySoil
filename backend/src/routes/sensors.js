import express from 'express';
import {
  createSensorData,
  getLatestReadings,
  getSensorData,
  getSensorAnalytics,
  updateSensorData,
  deleteSensorData,
  getSensorStatus,
} from '../controllers/sensorController.js';
import { authenticate } from '../middleware/auth.js';
import {
  validateSensorData,
  validateObjectId,
  validateDateRange,
  validatePagination,
} from '../middleware/validation.js';

const router = express.Router();

// All routes require authentication
router.use(authenticate);

// GET /api/sensors/latest - Get latest readings for all sensor types
router.get('/latest', getLatestReadings);

// GET /api/sensors/status - Get sensor status summary
router.get('/status', getSensorStatus);

// GET /api/sensors/analytics - Get sensor analytics
router.get('/analytics', validateDateRange, getSensorAnalytics);

// GET /api/sensors - Get sensor data with pagination and filtering
router.get('/', [validatePagination, validateDateRange], getSensorData);

// POST /api/sensors - Create new sensor data
router.post('/', validateSensorData, createSensorData);

// PUT /api/sensors/:id - Update sensor data
router.put('/:id', [validateObjectId('id'), validateSensorData], updateSensorData);

// DELETE /api/sensors/:id - Delete sensor data (soft delete)
router.delete('/:id', validateObjectId('id'), deleteSensorData);

export default router;
