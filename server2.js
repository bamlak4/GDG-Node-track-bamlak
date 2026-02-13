// ==============================================
// E-COMMERCE BACKEND API - SERVER.JS
// ==============================================

const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
app.use(express.json());

// ==============================================
// MONGODB CONNECTION
// ==============================================
console.log('=========================================');
console.log('🛒 E-COMMERCE API STARTING');
console.log('=========================================');

console.log('🔗 Connecting to MongoDB...');

const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerceDB';
mongoose.connect(mongoURI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => {
    console.log('✅ MONGODB CONNECTED SUCCESSFULLY!');
    console.log(`📊 Database: ${mongoose.connection.name}`);
    console.log(`🏠 Host: ${mongoose.connection.host}`);
    console.log(`🚪 Port: ${mongoose.connection.port}`);
})
.catch(err => {
    console.log('❌ MONGODB CONNECTION ERROR!');
    console.log(`Error: ${err.message}`);
    console.log('');
    console.log('💡 TROUBLESHOOTING:');
    console.log('1. Open MongoDB Compass to check if MongoDB is running');
    console.log('2. Run: net start MongoDB');
    console.log('3. Check .env file has MONGODB_URI');
});

// ==============================================
// ROUTES
// ==============================================

// Home route
app.get('/', (req, res) => {
    const dbStatus = mongoose.connection.readyState;
    res.json({
        success: true,
        message: 'Welcome to E-commerce API',
        version: '1.0.0',
        database: dbStatus === 1 ? '✅ Connected' : '❌ Not Connected',
        endpoints: {
            home: 'GET /',
            checkDB: 'GET /check-db',
            products: 'GET /api/products',
            cart: 'GET /api/cart',
            orders: 'GET /api/orders'
        }
    });
});

// Database check route
app.get('/check-db', (req, res) => {
    const status = mongoose.connection.readyState;
    const statusMap = {
        0: '❌ Disconnected',
        1: '✅ Connected',
        2: '🔄 Connecting',
        3: '⚠️ Disconnecting'
    };
    
    res.json({
        success: true,
        mongodb: {
            status: statusMap[status] || 'Unknown',
            code: status,
            host: mongoose.connection.host || 'Not connected',
            database: mongoose.connection.name || 'Not connected',
            readyState: status
        },
        server: {
            port: process.env.PORT || 5000,
            environment: process.env.NODE_ENV || 'development',
            time: new Date().toISOString()
        }
    });
});

// Product routes (placeholder)
app.get('/api/products', (req, res) => {
    res.json({
        success: true,
        message: 'Products endpoint - Will show products soon',
        database: mongoose.connection.readyState === 1 ? 'MongoDB' : 'In-memory',
        data: []
    });
});

// Cart routes (placeholder)
app.get('/api/cart', (req, res) => {
    res.json({
        success: true,
        message: 'Cart endpoint - Will show cart soon',
        database: mongoose.connection.readyState === 1 ? 'MongoDB' : 'In-memory',
        data: { items: [], userId: 'anonymous' }
    });
});

// Order routes (placeholder)
app.get('/api/orders', (req, res) => {
    res.json({
        success: true,
        message: 'Orders endpoint - Will show orders soon',
        database: mongoose.connection.readyState === 1 ? 'MongoDB' : 'In-memory',
        data: []
    });
});

// ==============================================
// START SERVER
// ==============================================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log('=========================================');
    console.log('🚀 SERVER STARTED SUCCESSFULLY!');
    console.log('=========================================');
    console.log(`📡 Port: ${PORT}`);
    console.log(`🌐 Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`🕒 Time: ${new Date().toLocaleTimeString()}`);
    console.log('=========================================');
    console.log('🔗 Available URLs:');
    console.log(`   Main: http://localhost:${PORT}`);
    console.log(`   Check DB: http://localhost:${PORT}/check-db`);
    console.log(`   Products: http://localhost:${PORT}/api/products`);
    console.log('=========================================');
});

// Handle server errors
process.on('unhandledRejection', (err) => {
    console.log('❌ Unhandled Rejection:', err.message);
});