import mongoose from 'mongoose';

const connectMasterDB = async () => {
  try {
    await mongoose.connect('mongodb://192.168.1.29:3010/videosMasterDb');
    console.log('videosMasterDb @ 192.168.1.29 connected successfully!')
  } catch (error) {
    console.error('Error connecting to MongoDB', error)
    // process.exit(1) exit with failure
  }
}

export default connectMasterDB;