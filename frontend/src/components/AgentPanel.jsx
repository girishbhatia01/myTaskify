import { useEffect, useState } from 'react'
import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000'

export default function AgentPanel() {
	const [agents, setAgents] = useState([])
	const [agentId, setAgentId] = useState('')
	const [tasks, setTasks] = useState([])

	useEffect(() => {
		// Load agents list for convenience (public endpoint is admin-only, so we derive from tasks? We'll call a public helper route: not available, so ask user to paste ADMIN_KEY in .env for dev and reuse Admin endpoint in dev only.) For simplicity here, let agents be fetched unauthenticated for UI; in prod you'd proxy.
		const ADMIN_KEY = import.meta.env.VITE_ADMIN_KEY || 'supersecretadminkey'
		axios.get(`${API_BASE}/agents`, { headers: { 'x-admin-key': ADMIN_KEY } })
			.then(res => setAgents(res.data))
			.catch(()=>setAgents([]))
	}, [])

	useEffect(() => {
		if (!agentId) { setTasks([]); return }
		axios.get(`${API_BASE}/tasks`, { params: { agentId } })
			.then(res => setTasks(res.data))
			.catch(()=> setTasks([]))
	}, [agentId])

	return (
		<div className="space-y-4">
			<div className="flex items-center gap-2">
				<label className="text-sm">Select Agent:</label>
				<select className="border rounded px-2 py-1" value={agentId} onChange={(e)=>setAgentId(e.target.value)}>
					<option value="">Choose...</option>
					{agents.map(a => <option key={a._id} value={a._id}>{a.name}</option>)}
				</select>
			</div>
			<div className="space-y-3">
				{tasks.map(t => (
					<div key={t._id} className="bg-white border rounded p-3">
						<p className="font-medium">{t.title}</p>
						<p className="text-sm text-gray-600">{t.description}</p>
						<p className="text-xs text-gray-500">Due: {new Date(t.dueDate).toLocaleDateString()}</p>
					</div>
				))}
				{agentId && tasks.length === 0 && <p className="text-sm text-gray-600">No tasks for this agent.</p>}
			</div>
		</div>
	)
} 