import mongoose from 'mongoose';

export async function connectDB() {
  mongoose.set('bufferCommands', false);
  if (mongoose.connection.readyState >= 1) return;

  const uri = process.env.MONGO_URI;
  if (!uri || uri === 'your_mongodb_connection_string') {
    console.warn('\x1b[33m%s\x1b[0m', '⚠️  MONGO_URI is missing or invalid. Please set a valid MongoDB connection string in the Secrets panel.');
    return;
  }

  if (!uri.startsWith('mongodb://') && !uri.startsWith('mongodb+srv://')) {
    console.error('\x1b[31m%s\x1b[0m', '❌ Invalid MONGO_URI scheme. It must start with "mongodb://" or "mongodb+srv://".');
    return;
  }

  try {
    await mongoose.connect(uri, {
      bufferCommands: false,
    });
    console.log('\x1b[32m%s\x1b[0m', '✅ MongoDB Connected');
  } catch (error: any) {
    console.error('\x1b[31m%s\x1b[0m', '❌ MongoDB connection error:', error.message);
  }
}
