import Agent from '../models/Agent.js';
import dotenv from 'dotenv';

dotenv.config();

export const seedInitialAgents = async () => {
	try {
		const json = process.env.AGENTS_JSON;
		console.log("the json is " + json);
		if (!json) return;
		const agents = JSON.parse(json);
		for (const a of agents) {
			const exists = await Agent.findOne({ email: a.email });
			if (!exists) {
				await Agent.create({ name: a.name, email: a.email });
			}
		}
		console.log('Seeded agents (if any).');
	} catch (err) {
		console.warn('Failed to seed agents:', err.message);
	}
};