const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const uri = process.env.MONGODB_URI;
        
        if (!uri) {
            console.error('❌ MONGODB_URI is not defined in .env file');
            process.exit(1);
        }
        
        console.log('🔄 Connecting to MongoDB Atlas...');
        
        await mongoose.connect(uri);
        
        console.log(`✅ MongoDB Atlas Connected Successfully!`);
        console.log(`📊 Database: ${mongoose.connection.name}`);
        console.log(`🎯 Host: ${mongoose.connection.host}`);
        
    } catch (error) {
        console.error(`❌ MongoDB Atlas connection failed: ${error.message}`);
        console.log('\n🔧 TROUBLESHOOTING ATLAS:');
        console.log('1. Check your internet connection');
        console.log('2. Verify your Atlas cluster is active and not paused');
        console.log('3. Check Network Access in Atlas: Allow access from anywhere (0.0.0.0/0)');
        console.log('4. Verify username/password in Database Access');
        console.log('5. Make sure your password is URL-encoded (replace @ with %40)');
        process.exit(1);
    }
};

module.exports = connectDB;