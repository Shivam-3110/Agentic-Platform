import mongoose from 'mongoose';

async function connectDatabase() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to MongoDB');
}

export default connectDatabase;
