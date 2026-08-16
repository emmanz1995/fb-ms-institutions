import mongoose from 'mongoose';

const connectDB = async (): Promise<void> => {
  const { DB_PASSWORD, DB_USERNAME, DB_NAME, DB_HOST, DB_PORT } = process.env;

  try {
    await mongoose.connect(
      `mongodb://${DB_USERNAME}:${DB_PASSWORD}@${DB_HOST}:${DB_PORT}/${DB_NAME}?authSource=admin`
    );
    console.log('Connected to MongoDB');
  } catch (err: any) {
    console.log(err.message);
    process.exit(1);
  }
};

export default connectDB;
