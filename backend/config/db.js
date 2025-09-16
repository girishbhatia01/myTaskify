import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

export const connectToDatabase = async () => {
	console.log(process.env.MONGODB_URI);
	const mongoUri = "mongodb+srv://girishbhatia0103_db_user:ueMuscYd0i729u2W@cluster0.oycptn4.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
	mongoose.set('strictQuery', true);
	await mongoose.connect(mongoUri, {
		serverSelectionTimeoutMS: 10000,
	});
	console.log('MongoDB connected');
};