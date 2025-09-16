import { Router } from 'express';
import { listAgents, createAgent } from '../controllers/agentController.js';
import { requireAdmin } from '../middleware/admin.js';

const router = Router();

router.get('/', requireAdmin, listAgents);
router.post('/', requireAdmin, createAgent);

export default router; 