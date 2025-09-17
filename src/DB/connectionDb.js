import mongoose from 'mongoose';
import MessageModel from './models/message.model.js';


const connectDB = async () => {
  try {
    await mongoose.connect(process.env.DB_URL
    
    );
    console.log('✅ MongoDB connected to sarahaapp ........❤️ 👌');
  } catch (error) {
    console.error('❌ Connection error:..........😒 😒', error.message);

  }
};
MessageModel
export default connectDB;
