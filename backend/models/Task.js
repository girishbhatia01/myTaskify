import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema(
	{
		title: { type: String, required: true, trim: true },
		description: { type: String, required: true, trim: true },
		status: { type: String, enum: ['pending', 'assigned', 'completed'], default: 'pending' },
		assignedAgentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Agent', default: null },
		// Store ISO date string for simplicity; can also use Date type
		dueDate: { type: Date, required: true },
	},
	{ timestamps: true }
);

const Task = mongoose.model('Task', taskSchema);
export default Task; 