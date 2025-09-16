import { Router } from 'express';
import { createTask, getTasks, assignTask } from '../controllers/taskController.js';
import { requireAdmin } from '../middleware/admin.js';

const router = Router();

router.post('/', createTask); // anyone can submit
router.get('/', getTasks); // admin uses no agentId, agents use ?agentId=
router.put('/:id/assign', requireAdmin, assignTask); // admin only

export default router; 