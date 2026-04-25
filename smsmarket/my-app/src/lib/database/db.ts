import mongoose from 'mongoose';

const MONGO_URI = process.env.DATABASE_URI!;

const connectDB = async () => {
  const connectionState = mongoose.connection.readyState;

  if (connectionState === 1) return;
  if (connectionState === 2) {
    console.log('Database is connecting...');
    return;
  }

  try {
    await mongoose.connect(MONGO_URI, {
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
      family: 4,
    });
    console.log('✅ MongoDB connected');
  } catch (err) {
    console.error('❌ Error while connecting to database:', err);
  }
};

export default connectDB;
