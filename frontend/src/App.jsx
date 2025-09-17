import { Routes, Route, Link, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import Admin from './pages/Admin'
import Agent from './pages/Agent'

export default function App() {
	return (
		<div className="min-h-screen bg-gradient-to-b from-teal-50 to-orange-50">
			<nav className="bg-white border-b px-4 py-3 flex gap-4 sticky top-0 z-10">
				<Link to="/" className="font-semibold">MyTasker</Link>
				<Link to="/submit" className="text-blue-600">Submit Task</Link>
				<Link to="/admin" className="text-blue-600">Admin</Link>
				<Link to="/agents" className="text-blue-600">Agent View</Link>
			</nav>
			<main className="max-w-4xl mx-auto p-4">
				<Routes>
					<Route path="/" element={<Home />} />
					<Route path="/submit" element={<Home />} />
					<Route path="/admin" element={<Admin />} />
					<Route path="/agents" element={<Agent />} />
					<Route path="*" element={<Navigate to="/" replace />} />
				</Routes>
			</main>
		</div>
	)
} 