const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const bodyParser = require('body-parser');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.json());

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/healthmonitor';

mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ MongoDB connected successfully'))
.catch((err) => console.error('❌ MongoDB connection error:', err));

// Health Reading Schema
const healthReadingSchema = new mongoose.Schema({
  systolic: {
    type: Number,
    required: true,
    min: 50,
    max: 250
  },
  diastolic: {
    type: Number,
    required: true,
    min: 30,
    max: 150
  },
  temperature: {
    type: Number,
    required: true,
    min: 30,
    max: 45
  },
  status: {
    type: String,
    enum: ['ok', 'warn', 'error'],
    required: true
  },
  warnings: {
    type: [String],
    default: []
  },
  userId: {
    type: String,
    default: 'anonymous'
  },
  timestamp: {
    type: Date,
    default: Date.now
  }
});

const HealthReading = mongoose.model('HealthReading', healthReadingSchema);

// Routes

// Get all health readings
app.get('/api/readings', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const userId = req.query.userId || 'anonymous';
    
    const readings = await HealthReading
      .find({ userId })
      .sort({ timestamp: -1 })
      .limit(limit);
    
    res.json({
      success: true,
      count: readings.length,
      data: readings
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching readings',
      error: error.message
    });
  }
});

// Get a single reading by ID
app.get('/api/readings/:id', async (req, res) => {
  try {
    const reading = await HealthReading.findById(req.params.id);
    
    if (!reading) {
      return res.status(404).json({
        success: false,
        message: 'Reading not found'
      });
    }
    
    res.json({
      success: true,
      data: reading
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching reading',
      error: error.message
    });
  }
});

// Create a new health reading
app.post('/api/readings', async (req, res) => {
  try {
    const { systolic, diastolic, temperature, status, warnings, userId } = req.body;
    
    // Validation
    if (!systolic || !diastolic || !temperature || !status) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields'
      });
    }
    
    const newReading = new HealthReading({
      systolic,
      diastolic,
      temperature,
      status,
      warnings: warnings || [],
      userId: userId || 'anonymous'
    });
    
    const savedReading = await newReading.save();
    
    res.status(201).json({
      success: true,
      message: 'Reading saved successfully',
      data: savedReading
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error saving reading',
      error: error.message
    });
  }
});

// Get statistics
app.get('/api/stats', async (req, res) => {
  try {
    const userId = req.query.userId || 'anonymous';
    
    const totalReadings = await HealthReading.countDocuments({ userId });
    const okReadings = await HealthReading.countDocuments({ userId, status: 'ok' });
    const warnReadings = await HealthReading.countDocuments({ userId, status: 'warn' });
    const errorReadings = await HealthReading.countDocuments({ userId, status: 'error' });
    
    // Get average values
    const readings = await HealthReading.find({ userId }).limit(30);
    
    let avgSystolic = 0, avgDiastolic = 0, avgTemperature = 0;
    
    if (readings.length > 0) {
      avgSystolic = readings.reduce((sum, r) => sum + r.systolic, 0) / readings.length;
      avgDiastolic = readings.reduce((sum, r) => sum + r.diastolic, 0) / readings.length;
      avgTemperature = readings.reduce((sum, r) => sum + r.temperature, 0) / readings.length;
    }
    
    res.json({
      success: true,
      data: {
        totalReadings,
        statusBreakdown: {
          ok: okReadings,
          warn: warnReadings,
          error: errorReadings
        },
        averages: {
          systolic: parseFloat(avgSystolic.toFixed(1)),
          diastolic: parseFloat(avgDiastolic.toFixed(1)),
          temperature: parseFloat(avgTemperature.toFixed(1))
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching statistics',
      error: error.message
    });
  }
});

// Delete a reading
app.delete('/api/readings/:id', async (req, res) => {
  try {
    const reading = await HealthReading.findByIdAndDelete(req.params.id);
    
    if (!reading) {
      return res.status(404).json({
        success: false,
        message: 'Reading not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Reading deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting reading',
      error: error.message
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Health Monitor API is running',
    timestamp: new Date().toISOString(),
    mongodb: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📊 API Health Check: http://localhost:${PORT}/api/health`);
});
