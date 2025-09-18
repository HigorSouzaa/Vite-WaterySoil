import mongoose from 'mongoose';

const sensorDataSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User ID is required'],
    index: true,
  },
  sensorId: {
    type: String,
    required: [true, 'Sensor ID is required'],
    trim: true,
    index: true,
  },
  type: {
    type: String,
    required: [true, 'Sensor type is required'],
    enum: ['humidity', 'ph', 'temperature', 'nutrients'],
    index: true,
  },
  value: {
    type: Number,
    required: [true, 'Sensor value is required'],
    min: [0, 'Sensor value cannot be negative'],
  },
  unit: {
    type: String,
    required: [true, 'Unit is required'],
    trim: true,
  },
  location: {
    sector: {
      type: String,
      trim: true,
    },
    coordinates: {
      latitude: {
        type: Number,
        min: [-90, 'Latitude must be between -90 and 90'],
        max: [90, 'Latitude must be between -90 and 90'],
      },
      longitude: {
        type: Number,
        min: [-180, 'Longitude must be between -180 and 180'],
        max: [180, 'Longitude must be between -180 and 180'],
      },
    },
  },
  status: {
    type: String,
    enum: ['normal', 'warning', 'critical'],
    default: 'normal',
    index: true,
  },
  metadata: {
    deviceModel: String,
    firmwareVersion: String,
    batteryLevel: {
      type: Number,
      min: 0,
      max: 100,
    },
    signalStrength: {
      type: Number,
      min: -100,
      max: 0,
    },
  },
  isActive: {
    type: Boolean,
    default: true,
  },
}, {
  timestamps: true,
});

// Compound indexes for better query performance
sensorDataSchema.index({ userId: 1, type: 1, createdAt: -1 });
sensorDataSchema.index({ userId: 1, sensorId: 1, createdAt: -1 });
sensorDataSchema.index({ createdAt: -1 });
sensorDataSchema.index({ status: 1, createdAt: -1 });

// Static method to get latest readings for a user
sensorDataSchema.statics.getLatestReadings = function(userId) {
  return this.aggregate([
    { $match: { userId: new mongoose.Types.ObjectId(userId), isActive: true } },
    { $sort: { createdAt: -1 } },
    {
      $group: {
        _id: '$type',
        latestReading: { $first: '$$ROOT' },
      },
    },
    { $replaceRoot: { newRoot: '$latestReading' } },
  ]);
};

// Static method to get sensor data within date range
sensorDataSchema.statics.getDataInRange = function(userId, startDate, endDate, sensorType = null) {
  const match = {
    userId: new mongoose.Types.ObjectId(userId),
    createdAt: { $gte: startDate, $lte: endDate },
    isActive: true,
  };

  if (sensorType) {
    match.type = sensorType;
  }

  return this.find(match).sort({ createdAt: 1 });
};

// Static method to get average values for a time period
sensorDataSchema.statics.getAverageValues = function(userId, startDate, endDate) {
  return this.aggregate([
    {
      $match: {
        userId: new mongoose.Types.ObjectId(userId),
        createdAt: { $gte: startDate, $lte: endDate },
        isActive: true,
      },
    },
    {
      $group: {
        _id: '$type',
        averageValue: { $avg: '$value' },
        minValue: { $min: '$value' },
        maxValue: { $max: '$value' },
        count: { $sum: 1 },
      },
    },
  ]);
};

// Instance method to determine status based on value and type
sensorDataSchema.methods.calculateStatus = function() {
  const { type, value } = this;
  
  switch (type) {
    case 'humidity':
      if (value < 30 || value > 80) return 'critical';
      if (value < 40 || value > 70) return 'warning';
      return 'normal';
    
    case 'ph':
      if (value < 5.5 || value > 8.0) return 'critical';
      if (value < 6.0 || value > 7.5) return 'warning';
      return 'normal';
    
    case 'temperature':
      if (value < 10 || value > 35) return 'critical';
      if (value < 15 || value > 30) return 'warning';
      return 'normal';
    
    case 'nutrients':
      if (value < 50) return 'critical';
      if (value < 70) return 'warning';
      return 'normal';
    
    default:
      return 'normal';
  }
};

// Pre-save middleware to automatically set status
sensorDataSchema.pre('save', function(next) {
  if (this.isModified('value') || this.isModified('type')) {
    this.status = this.calculateStatus();
  }
  next();
});

const SensorData = mongoose.model('SensorData', sensorDataSchema);

export default SensorData;
