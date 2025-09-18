import SensorData from '../models/SensorData.js';
import mongoose from 'mongoose';

// Create new sensor data
export const createSensorData = async (req, res) => {
  try {
    const sensorData = new SensorData({
      ...req.body,
      userId: req.user._id,
    });

    await sensorData.save();

    res.status(201).json({
      success: true,
      message: 'Sensor data created successfully',
      data: sensorData,
    });
  } catch (error) {
    console.error('Create sensor data error:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating sensor data',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
};

// Get latest sensor readings
export const getLatestReadings = async (req, res) => {
  try {
    const userId = req.user._id;
    const latestReadings = await SensorData.getLatestReadings(userId);

    res.json({
      success: true,
      data: latestReadings,
    });
  } catch (error) {
    console.error('Get latest readings error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching latest readings',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
};

// Get sensor data with pagination and filtering
export const getSensorData = async (req, res) => {
  try {
    const userId = req.user._id;
    const {
      page = 1,
      limit = 50,
      sensorType,
      startDate,
      endDate,
      sensorId,
      status,
    } = req.query;

    // Build query
    const query = { userId, isActive: true };

    if (sensorType) query.type = sensorType;
    if (sensorId) query.sensorId = sensorId;
    if (status) query.status = status;

    if (startDate || endDate) {
      query.createdAt = {};
      if (startDate) query.createdAt.$gte = new Date(startDate);
      if (endDate) query.createdAt.$lte = new Date(endDate);
    }

    // Calculate pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);

    // Execute query
    const [data, total] = await Promise.all([
      SensorData.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit))
        .lean(),
      SensorData.countDocuments(query),
    ]);

    const totalPages = Math.ceil(total / parseInt(limit));

    res.json({
      success: true,
      data,
      pagination: {
        currentPage: parseInt(page),
        totalPages,
        totalItems: total,
        itemsPerPage: parseInt(limit),
        hasNextPage: parseInt(page) < totalPages,
        hasPrevPage: parseInt(page) > 1,
      },
    });
  } catch (error) {
    console.error('Get sensor data error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching sensor data',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
};

// Get sensor data analytics
export const getSensorAnalytics = async (req, res) => {
  try {
    const userId = req.user._id;
    const { startDate, endDate } = req.query;

    const start = startDate ? new Date(startDate) : new Date(Date.now() - 7 * 24 * 60 * 60 * 1000); // Default: 7 days ago
    const end = endDate ? new Date(endDate) : new Date(); // Default: now

    // Get average values
    const averageValues = await SensorData.getAverageValues(userId, start, end);

    // Get data trends (hourly aggregation)
    const trends = await SensorData.aggregate([
      {
        $match: {
          userId: new mongoose.Types.ObjectId(userId),
          createdAt: { $gte: start, $lte: end },
          isActive: true,
        },
      },
      {
        $group: {
          _id: {
            type: '$type',
            hour: { $dateToString: { format: '%Y-%m-%d-%H', date: '$createdAt' } },
          },
          averageValue: { $avg: '$value' },
          count: { $sum: 1 },
        },
      },
      {
        $group: {
          _id: '$_id.type',
          hourlyData: {
            $push: {
              hour: '$_id.hour',
              value: '$averageValue',
              count: '$count',
            },
          },
        },
      },
    ]);

    // Get status distribution
    const statusDistribution = await SensorData.aggregate([
      {
        $match: {
          userId: new mongoose.Types.ObjectId(userId),
          createdAt: { $gte: start, $lte: end },
          isActive: true,
        },
      },
      {
        $group: {
          _id: { type: '$type', status: '$status' },
          count: { $sum: 1 },
        },
      },
      {
        $group: {
          _id: '$_id.type',
          statusCounts: {
            $push: {
              status: '$_id.status',
              count: '$count',
            },
          },
        },
      },
    ]);

    res.json({
      success: true,
      data: {
        averageValues,
        trends,
        statusDistribution,
        dateRange: { start, end },
      },
    });
  } catch (error) {
    console.error('Get sensor analytics error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching sensor analytics',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
};

// Update sensor data
export const updateSensorData = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user._id;

    const sensorData = await SensorData.findOneAndUpdate(
      { _id: id, userId },
      req.body,
      { new: true, runValidators: true }
    );

    if (!sensorData) {
      return res.status(404).json({
        success: false,
        message: 'Sensor data not found',
      });
    }

    res.json({
      success: true,
      message: 'Sensor data updated successfully',
      data: sensorData,
    });
  } catch (error) {
    console.error('Update sensor data error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating sensor data',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
};

// Delete sensor data (soft delete)
export const deleteSensorData = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user._id;

    const sensorData = await SensorData.findOneAndUpdate(
      { _id: id, userId },
      { isActive: false },
      { new: true }
    );

    if (!sensorData) {
      return res.status(404).json({
        success: false,
        message: 'Sensor data not found',
      });
    }

    res.json({
      success: true,
      message: 'Sensor data deleted successfully',
    });
  } catch (error) {
    console.error('Delete sensor data error:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting sensor data',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
};

// Get sensor status summary
export const getSensorStatus = async (req, res) => {
  try {
    const userId = req.user._id;

    // Get latest readings
    const latestReadings = await SensorData.getLatestReadings(userId);

    // Count sensors by status
    const statusCounts = await SensorData.aggregate([
      {
        $match: {
          userId: new mongoose.Types.ObjectId(userId),
          isActive: true,
        },
      },
      {
        $sort: { createdAt: -1 },
      },
      {
        $group: {
          _id: '$sensorId',
          latestReading: { $first: '$$ROOT' },
        },
      },
      {
        $group: {
          _id: '$latestReading.status',
          count: { $sum: 1 },
        },
      },
    ]);

    // Get unique sensor count
    const totalSensors = await SensorData.distinct('sensorId', {
      userId,
      isActive: true,
    });

    res.json({
      success: true,
      data: {
        latestReadings,
        statusCounts,
        totalSensors: totalSensors.length,
      },
    });
  } catch (error) {
    console.error('Get sensor status error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching sensor status',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
};
