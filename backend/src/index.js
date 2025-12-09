const express = require('express');
const cors = require('cors');
const salesRoutes = require('./routes/salesRoutes');
const salesModel = require('./models/salesModel');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const startServer = async () => {
  try {
    console.log('🔄 Initializing sales data...');
    await salesModel.initializeData();
    
    app.use('/api/sales', salesRoutes);
    
    app.get('/', (req, res) => {
      res.json({
        message: 'Retail Sales Management System API',
        endpoints: {
          sales: '/api/sales',
          filters: '/api/sales/filters',
          health: '/api/sales/health'
        }
      });
    });
    
    app.use((err, req, res, next) => {
      console.error(err.stack);
      res.status(500).json({
        success: false,
        message: 'Something went wrong!',
        error: err.message
      });
    });
    
    app.listen(PORT, () => {
      console.log(`✅ Backend server running on http://localhost:${PORT}`);
      console.log(`📊 Total records: ${salesModel.getAllData().length}`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
