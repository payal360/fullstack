# Health Monitor Backend API

Backend API for the Health Monitor application with MongoDB integration.

## 🚀 Quick Start

### Prerequisites
- Node.js (v14+)
- MongoDB (local installation or MongoDB Atlas account)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables:
   - Copy `.env` and update `MONGODB_URI` with your MongoDB connection string
   - For local MongoDB: `mongodb://localhost:27017/healthmonitor`
   - For MongoDB Atlas: Get connection string from your cluster

3. Start the server:
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

Server will run on `http://localhost:5000`

## 📡 API Endpoints

### Health Check
```
GET /api/health
```
Returns API status and MongoDB connection state.

### Get All Readings
```
GET /api/readings?limit=10&userId=anonymous
```
- `limit` (optional): Number of readings to return (default: 10)
- `userId` (optional): Filter by user ID (default: 'anonymous')

### Get Single Reading
```
GET /api/readings/:id
```

### Create New Reading
```
POST /api/readings
Content-Type: application/json

{
  "systolic": 120,
  "diastolic": 80,
  "temperature": 36.6,
  "status": "ok",
  "warnings": [],
  "userId": "anonymous"
}
```

### Get Statistics
```
GET /api/stats?userId=anonymous
```
Returns total readings, status breakdown, and averages.

### Delete Reading
```
DELETE /api/readings/:id
```

## 📊 Data Model

### HealthReading Schema
```javascript
{
  systolic: Number (50-250),
  diastolic: Number (30-150),
  temperature: Number (30-45),
  status: String ('ok' | 'warn' | 'error'),
  warnings: Array[String],
  userId: String (default: 'anonymous'),
  timestamp: Date (auto-generated)
}
```

## 🔧 Configuration

### MongoDB Setup

**Option 1: Local MongoDB**
```bash
# Install MongoDB locally
# Ubuntu/Debian
sudo apt-get install mongodb

# macOS
brew install mongodb-community

# Start MongoDB service
sudo systemctl start mongodb
```

**Option 2: MongoDB Atlas (Cloud)**
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Get connection string
4. Update `.env` file with connection string

## 🧪 Testing the API

Using curl:
```bash
# Health check
curl http://localhost:5000/api/health

# Create a reading
curl -X POST http://localhost:5000/api/readings \
  -H "Content-Type: application/json" \
  -d '{
    "systolic": 120,
    "diastolic": 80,
    "temperature": 36.6,
    "status": "ok",
    "warnings": []
  }'

# Get all readings
curl http://localhost:5000/api/readings

# Get statistics
curl http://localhost:5000/api/stats
```

## 🔒 Security Notes

- Add authentication/authorization for production
- Validate and sanitize all inputs
- Use environment variables for sensitive data
- Enable rate limiting
- Use HTTPS in production

## 📦 Dependencies

- **express**: Web framework
- **mongoose**: MongoDB ODM
- **cors**: Enable CORS
- **dotenv**: Environment variables
- **body-parser**: Parse request bodies
- **nodemon**: Development auto-reload
