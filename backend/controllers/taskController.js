import Task from '../models/Task.js';

export const createTask = async (req, res) => {
	try {
		const { title, description, dueDate } = req.body;
		if (!title || !description || !dueDate) {
			return res.status(400).json({ message: 'title, description, dueDate required' });
		}
		const task = await Task.create({ title, description, dueDate });
		return res.status(201).json(task);
	} catch (err) {
		return res.status(500).json({ message: 'Failed to create task', error: err.message });
	}
};

export const getTasks = async (req, res) => {
	try {
		const { agentId } = req.query;
		let query = {};
		if (agentId) {
			query = { assignedAgentId: agentId };
		}
		const tasks = await Task.find(query).sort({ createdAt: -1 });
		return res.json(tasks);
	} catch (err) {
		return res.status(500).json({ message: 'Failed to fetch tasks', error: err.message });
	}
};

export const assignTask = async (req, res) => {
	try {
		const { id } = req.params;
		const { agentId } = req.body;
		if (!agentId) {
			return res.status(400).json({ message: 'agentId required' });
		}
		const task = await Task.findByIdAndUpdate(
			id,
			{ assignedAgentId: agentId, status: 'assigned' },
			{ new: true }
		);
		if (!task) return res.status(404).json({ message: 'Task not found' });
		return res.json(task);
	} catch (err) {
		return res.status(500).json({ message: 'Failed to assign task', error: err.message });
	}
}; 