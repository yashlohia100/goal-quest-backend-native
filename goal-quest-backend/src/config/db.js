import { connect } from 'mongoose';

export async function connectToMongoDB() {
  try {
    await connect(process.env.DB_LOCAL_URL);
    console.log('Successfully connected to database...');
  } catch (err) {
    console.error('Error connecting to MongoDB:', err.message);
  }
}
