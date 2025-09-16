import Agent from '../models/Agent.js';

export const listAgents = async (req, res) => {
	try {
		const agents = await Agent.find().sort({ createdAt: -1 });
		return res.json(agents);
	} catch (err) {
		return res.status(500).json({ message: 'Failed to fetch agents', error: err.message });
	}
};

export const createAgent = async (req, res) => {
	try {
		const { name, email } = req.body;
		if (!name || !email) {
			return res.status(400).json({ message: 'name and email required' });
		}
		const existing = await Agent.findOne({ email });
		if (existing) return res.status(409).json({ message: 'Agent with email exists' });
		const agent = await Agent.create({ name, email });
		return res.status(201).json(agent);
	} catch (err) {
		return res.status(500).json({ message: 'Failed to create agent', error: err.message });
	}
}; 