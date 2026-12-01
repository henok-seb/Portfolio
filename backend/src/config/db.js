import mongoose from 'mongoose';

export async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.warn('[db] MONGODB_URI is not set. Running without MongoDB connection.');
    return { connected: false };
  }

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log('[db] Connected to MongoDB');
    return { connected: true };
  } catch (err) {
    console.warn(`[db] MongoDB connection failed: ${err.message}`);
    return { connected: false, error: err.message };
  }
}

export function isDBConnected() {
  return mongoose.connection.readyState === 1;
}
