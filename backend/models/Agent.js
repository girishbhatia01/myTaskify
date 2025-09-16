import mongoose from 'mongoose';

const agentSchema = new mongoose.Schema(
	{
		name: { type: String, required: true, trim: true },
		email: { type: String, required: true, trim: true, unique: true },
	},
	{ timestamps: true }
);

const Agent = mongoose.model('Agent', agentSchema);
export default Agent; 