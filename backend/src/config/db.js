import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('videosLocalDb connected successfully!')
  } catch (error) {
    console.error('Error connecting to videosLocalDb', error)
    // process.exit(1) exit with failure
  }
}

const closeDB = async () => {
  try {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  } catch (err) {
    console.log(`There was an error disconnecting from mongo ${err}`);
  }
}

export {connectDB, closeDB};