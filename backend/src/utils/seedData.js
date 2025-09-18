import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import SensorData from '../models/SensorData.js';

dotenv.config();

// Sample sensor data generator
const generateSensorData = (userId, sensorId, type, baseValue, variance = 10) => {
  const data = [];
  const now = new Date();
  
  // Generate data for the last 7 days, every hour
  for (let i = 0; i < 7 * 24; i++) {
    const timestamp = new Date(now.getTime() - i * 60 * 60 * 1000);
    const value = baseValue + (Math.random() - 0.5) * variance;
    
    let unit;
    switch (type) {
      case 'humidity':
        unit = '%';
        break;
      case 'ph':
        unit = '';
        break;
      case 'temperature':
        unit = '°C';
        break;
      case 'nutrients':
        unit = '%';
        break;
      default:
        unit = '';
    }

    data.push({
      userId,
      sensorId,
      type,
      value: Math.max(0, parseFloat(value.toFixed(1))),
      unit,
      location: {
        sector: `Setor ${String.fromCharCode(65 + Math.floor(Math.random() * 3))}`, // A, B, or C
        coordinates: {
          latitude: -23.5505 + (Math.random() - 0.5) * 0.1,
          longitude: -46.6333 + (Math.random() - 0.5) * 0.1,
        },
      },
      metadata: {
        deviceModel: `IoT-Sensor-${type.toUpperCase()}`,
        firmwareVersion: '1.2.3',
        batteryLevel: Math.floor(Math.random() * 40) + 60, // 60-100%
        signalStrength: Math.floor(Math.random() * 30) - 70, // -70 to -40
      },
      createdAt: timestamp,
      updatedAt: timestamp,
    });
  }
  
  return data;
};

const seedDatabase = async () => {
  try {
    console.log('🌱 Starting database seeding...');

    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/waterysoil');
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await SensorData.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Create sample users
    const users = [
      {
        name: 'João Silva',
        email: 'joao@fazenda.com',
        password: 'password123',
        farmInfo: {
          farmName: 'Fazenda São João',
          location: 'São Paulo, SP',
          size: 150,
          cropTypes: ['Soja', 'Milho', 'Café'],
        },
      },
      {
        name: 'Maria Santos',
        email: 'maria@agro.com',
        password: 'password123',
        farmInfo: {
          farmName: 'Agropecuária Santos',
          location: 'Minas Gerais, MG',
          size: 200,
          cropTypes: ['Café', 'Cana-de-açúcar'],
        },
      },
      {
        name: 'Admin User',
        email: 'admin@waterysoil.com',
        password: 'admin123',
        role: 'admin',
      },
    ];

    const createdUsers = await User.create(users);
    console.log(`👥 Created ${createdUsers.length} users`);

    // Generate sensor data for each user
    const sensorDataBatch = [];
    
    for (const user of createdUsers.slice(0, 2)) { // Only for non-admin users
      // Generate data for different sensor types
      const sensorTypes = [
        { type: 'humidity', baseValue: 65, variance: 15 },
        { type: 'ph', baseValue: 6.5, variance: 1 },
        { type: 'temperature', baseValue: 24, variance: 8 },
        { type: 'nutrients', baseValue: 80, variance: 20 },
      ];

      for (let sensorNum = 1; sensorNum <= 3; sensorNum++) {
        for (const { type, baseValue, variance } of sensorTypes) {
          const sensorId = `${type}-sensor-${sensorNum}`;
          const data = generateSensorData(user._id, sensorId, type, baseValue, variance);
          sensorDataBatch.push(...data);
        }
      }
    }

    // Insert sensor data in batches
    const batchSize = 1000;
    for (let i = 0; i < sensorDataBatch.length; i += batchSize) {
      const batch = sensorDataBatch.slice(i, i + batchSize);
      await SensorData.insertMany(batch);
      console.log(`📊 Inserted batch ${Math.floor(i / batchSize) + 1}/${Math.ceil(sensorDataBatch.length / batchSize)}`);
    }

    console.log(`📊 Created ${sensorDataBatch.length} sensor data points`);

    // Create some recent alerts by updating status
    const recentData = await SensorData.find({})
      .sort({ createdAt: -1 })
      .limit(50);

    // Randomly set some to warning/critical status
    for (const data of recentData.slice(0, 10)) {
      data.status = Math.random() > 0.7 ? 'critical' : 'warning';
      await data.save();
    }

    console.log('⚠️  Created sample alerts');

    console.log('🎉 Database seeding completed successfully!');
    console.log('\n📋 Sample accounts:');
    console.log('User: joao@fazenda.com / password123');
    console.log('User: maria@agro.com / password123');
    console.log('Admin: admin@waterysoil.com / admin123');

  } catch (error) {
    console.error('❌ Error seeding database:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
    process.exit(0);
  }
};

// Run seeding if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  seedDatabase();
}

export default seedDatabase;
