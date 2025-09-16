import express from 'express';
import dotenv from 'dotenv';
dotenv.config({ path: './.env' });
console.log('Current working directory:', process.cwd());
console.log('Dotenv config result:', dotenv.config());
import cors from 'cors';
import { connectToDatabase } from './config/db.js';
import taskRoutes from './routes/taskRoutes.js';
import agentRoutes from './routes/agentRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import { seedInitialAgents } from './utils/seed.js';



const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3500;
console.log("the port is " + process.env.PORT);
connectToDatabase()
	.then(async () => {
		await seedInitialAgents();

		app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
	})
	.catch((err) => {	
		console.error('Failed to start server:', err);
		process.exit(1);
	});

app.get('/', (req, res) => {
	res.json({ status: 'ok', service: 'mytasker-backend' });
});

app.use('/tasks', taskRoutes);
app.use('/agents', agentRoutes);
app.use('/admin', adminRoutes);