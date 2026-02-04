const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// In-memory storage (no database yet)
let visitors = [];
let passIdCounter = 1000;

// Generate unique Pass ID
const generatePassId = () => {
  passIdCounter++;
  return `VP-${passIdCounter}`;
};

// Routes

// Test route
app.get('/', (req, res) => {
  res.json({ message: 'Visitor Pass Management System API' });
});

// Get all visitors
app.get('/api/visitors', (req, res) => {
  try {
    res.json({
      success: true,
      count: visitors.length,
      data: visitors
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching visitors',
      error: error.message
    });
  }
});

// Get single visitor by Pass ID
app.get('/api/visitors/:passId', (req, res) => {
  try {
    const visitor = visitors.find(v => v.passId === req.params.passId);
    
    if (!visitor) {
      return res.status(404).json({
        success: false,
        message: 'Visitor not found'
      });
    }
    
    res.json({
      success: true,
      data: visitor
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching visitor',
      error: error.message
    });
  }
});

// Create new visitor registration
app.post('/api/visitors', (req, res) => {
  try {
    const {
      firstName,
      lastName,
      email,
      phone,
      company,
      purpose,
      personToMeet,
      department,
      visitDate,
      visitTime,
      idType,
      idNumber
    } = req.body;

    // Validation
    if (!firstName || !lastName || !email || !phone) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields'
      });
    }

    // Create new visitor
    const newVisitor = {
      passId: generatePassId(),
      firstName,
      lastName,
      email,
      phone,
      company: company || 'N/A',
      purpose,
      personToMeet,
      department,
      visitDate,
      visitTime,
      idType,
      idNumber,
      status: 'Active',
      createdAt: new Date().toISOString(),
      checkIn: null,
      checkOut: null
    };

    visitors.push(newVisitor);

    res.status(201).json({
      success: true,
      message: 'Visitor registered successfully',
      data: newVisitor
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error registering visitor',
      error: error.message
    });
  }
});

// Update visitor status
app.put('/api/visitors/:passId', (req, res) => {
  try {
    const { status } = req.body;
    const visitorIndex = visitors.findIndex(v => v.passId === req.params.passId);
    
    if (visitorIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Visitor not found'
      });
    }
    
    visitors[visitorIndex].status = status;
    visitors[visitorIndex].updatedAt = new Date().toISOString();
    
    res.json({
      success: true,
      message: 'Visitor status updated',
      data: visitors[visitorIndex]
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating visitor',
      error: error.message
    });
  }
});

// Check-in visitor
app.post('/api/visitors/:passId/checkin', (req, res) => {
  try {
    const visitorIndex = visitors.findIndex(v => v.passId === req.params.passId);
    
    if (visitorIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Visitor not found'
      });
    }
    
    visitors[visitorIndex].checkIn = new Date().toISOString();
    visitors[visitorIndex].status = 'Checked In';
    
    res.json({
      success: true,
      message: 'Visitor checked in successfully',
      data: visitors[visitorIndex]
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error checking in visitor',
      error: error.message
    });
  }
});

// Check-out visitor
app.post('/api/visitors/:passId/checkout', (req, res) => {
  try {
    const visitorIndex = visitors.findIndex(v => v.passId === req.params.passId);
    
    if (visitorIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Visitor not found'
      });
    }
    
    visitors[visitorIndex].checkOut = new Date().toISOString();
    visitors[visitorIndex].status = 'Checked Out';
    
    res.json({
      success: true,
      message: 'Visitor checked out successfully',
      data: visitors[visitorIndex]
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error checking out visitor',
      error: error.message
    });
  }
});

// Delete visitor
app.delete('/api/visitors/:passId', (req, res) => {
  try {
    const visitorIndex = visitors.findIndex(v => v.passId === req.params.passId);
    
    if (visitorIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Visitor not found'
      });
    }
    
    visitors.splice(visitorIndex, 1);
    
    res.json({
      success: true,
      message: 'Visitor deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting visitor',
      error: error.message
    });
  }
});

// Get visitor statistics
app.get('/api/visitors/stats/overview', (req, res) => {
  try {
    const total = visitors.length;
    const active = visitors.filter(v => v.status === 'Active' || v.status === 'Checked In').length;
    const checkedOut = visitors.filter(v => v.status === 'Checked Out').length;
    const expired = visitors.filter(v => v.status === 'Expired').length;
    
    res.json({
      success: true,
      data: {
        total,
        active,
        checkedOut,
        expired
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

// Start server
app.listen(PORT, () => {
  console.log(`\n🚀 Server running on http://localhost:${PORT}`);
  console.log(`📋 API endpoints available:`);
  console.log(`   GET    /api/visitors          - Get all visitors`);
  console.log(`   GET    /api/visitors/:id      - Get visitor by ID`);
  console.log(`   POST   /api/visitors          - Register new visitor`);
  console.log(`   PUT    /api/visitors/:id      - Update visitor status`);
  console.log(`   DELETE /api/visitors/:id      - Delete visitor`);
  console.log(`   POST   /api/visitors/:id/checkin  - Check-in visitor`);
  console.log(`   POST   /api/visitors/:id/checkout - Check-out visitor`);
  console.log(`   GET    /api/visitors/stats/overview - Get statistics\n`);
});
