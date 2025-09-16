import { Router } from 'express';
import { requireAdmin } from '../middleware/admin.js';

const router = Router();

router.get('/health', requireAdmin, (req, res) => {
	res.json({ ok: true, role: 'admin' });
});

export default router; 