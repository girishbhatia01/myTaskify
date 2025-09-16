export const requireAdmin = (req, res, next) => {
	const headerKey = req.header('x-admin-key');
	const adminKey = process.env.ADMIN_KEY;
	if (!headerKey || headerKey !== adminKey) {
		return res.status(403).json({ message: 'Admin access required' });
	}
	next();
}; 