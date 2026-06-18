import mongoose from 'mongoose';
import dns from 'dns';

// Force use of Google Public DNS to resolve MongoDB Atlas SRV records
// (Resolves querySrv ECONNREFUSED issues common in Windows/certain ISP environments)
dns.setServers(['8.8.8.8', '8.8.4.4']);

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
