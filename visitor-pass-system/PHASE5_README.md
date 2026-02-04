# Visitor Pass System - Phase 5: Backend Connection

## 🎯 Overview
Phase 5 connects the frontend React application with a Node.js + Express backend for real data exchange.

## 🚀 Features Implemented
- ✅ Express.js REST API Server
- ✅ CORS enabled for frontend communication
- ✅ In-memory data storage (no database yet)
- ✅ Axios integration in frontend
- ✅ Real-time visitor registration
- ✅ Visitor list management
- ✅ Check-in/Check-out functionality
- ✅ Status updates
- ✅ Pass verification

## 📋 API Endpoints

### Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/visitors` | Get all visitors |
| GET | `/visitors/:passId` | Get single visitor by Pass ID |
| POST | `/visitors` | Register new visitor |
| PUT | `/visitors/:passId` | Update visitor status |
| POST | `/visitors/:passId/checkin` | Check-in visitor |
| POST | `/visitors/:passId/checkout` | Check-out visitor |
| DELETE | `/visitors/:passId` | Delete visitor |
| GET | `/visitors/stats/overview` | Get statistics |

## 🛠️ Tech Stack

### Backend
- Node.js
- Express.js v4.18.2
- CORS v2.8.5
- Body-parser v1.20.2

### Frontend
- React 18
- Axios for API calls
- Vite for build

## 📦 Installation & Setup

### 1. Backend Setup
```bash
cd backend
npm install
npm start
```
Server will run on: **http://localhost:5000**

### 2. Frontend Setup  
```bash
cd visitor-pass-system
npm install
npm run dev
```
Frontend will run on: **http://localhost:5173**

## 🔧 How to Run

### Method 1: Two Separate Terminals

**Terminal 1 - Backend:**
```bash
cd C:\Users\hp\Desktop\projectcheck\visitor-pass-system\backend
npm start
```

**Terminal 2 - Frontend:**
```bash
cd C:\Users\hp\Desktop\projectcheck\visitor-pass-system
npm run dev
```

### Method 2: PowerShell Commands
```powershell
# Start Backend (in one terminal)
cd C:\Users\hp\Desktop\projectcheck\visitor-pass-system\backend; npm start

# Start Frontend (in another terminal)
cd C:\Users\hp\Desktop\projectcheck\visitor-pass-system; npm run dev
```

## 📊 API Data Structure

### Visitor Object
```json
{
  "passId": "VP-1001",
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "company": "ABC Corp",
  "purpose": "meeting",
  "personToMeet": "Jane Smith",
  "department": "Sales",
  "visitDate": "2026-02-01",
  "visitTime": "10:00",
  "idType": "Driver License",
  "idNumber": "DL123456",
  "status": "Active",
  "createdAt": "2026-02-01T10:00:00.000Z",
  "checkIn": null,
  "checkOut": null
}
```

## 🔗 Frontend Integration

### API Service (`src/services/api.js`)
Centralized API calls using Axios:
- `visitorAPI.registerVisitor(data)` - Register new visitor
- `visitorAPI.getAllVisitors()` - Get all visitors
- `visitorAPI.getVisitorById(passId)` - Get specific visitor
- `visitorAPI.updateVisitorStatus(passId, status)` - Update status
- `visitorAPI.checkInVisitor(passId)` - Check-in
- `visitorAPI.checkOutVisitor(passId)` - Check-out
- `visitorAPI.deleteVisitor(passId)` - Delete visitor
- `visitorAPI.getStatistics()` - Get stats

### Updated Components
1. **VisitorRegistration** - Uses API to register visitors
2. **VisitorDashboard** - Fetches visitor history from API
3. **AdminDashboard** - Real-time visitor management
4. **SecurityScanner** - Pass verification via API

## 🎤 Presentation Line
**"Backend APIs handle visitor data processing with Express.js, enabling real-time registration, check-in/out, and visitor management without database dependency yet."**

## ⚠️ Important Notes

### Current Limitations
- ✅ Data is stored in-memory (resets when server restarts)
- ✅ No database persistence yet (Phase 6)
- ✅ No authentication/authorization
- ✅ No file uploads
- ✅ Basic validation only

### Error Handling
- Frontend shows error messages if backend is not running
- "Failed to connect to server" messages guide users
- Retry buttons available on error states

## 🔄 Data Flow

```
User Action → Frontend (React) → Axios Request → Backend (Express) → In-Memory Storage
                                                         ↓
                                  Response ← JSON Data ←
```

## 📈 Testing the Connection

1. Start both servers (backend on :5000, frontend on :5173)
2. Login as visitor
3. Create a registration
4. Check visitor dashboard - should show registered visitor
5. Login as admin - should see all visitors
6. Login as security - scan the pass ID

## 🎨 UI Improvements
- Loading spinners during API calls
- Error messages with retry buttons
- Real-time status updates
- Disabled buttons during processing

## 📝 Next Phase Preview
**Phase 6: Database Integration (MongoDB)**
- Persistent data storage
- MongoDB connection
- Mongoose models
- Data migrations

---

**Status**: ✅ Phase 5 Complete - Backend APIs Connected
**Ready for**: Phase 6 - Database Integration
