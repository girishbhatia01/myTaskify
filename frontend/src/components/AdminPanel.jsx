import { useEffect, useState } from 'react'
import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000'
const ADMIN_KEY = import.meta.env.VITE_ADMIN_KEY || 'supersecretadminkey'

export default function AdminPanel() {
	const [tasks, setTasks] = useState([])
	const [agents, setAgents] = useState([])
	const [loading, setLoading] = useState(true)
	const [error, setError] = useState('')

	const fetchAll = async () => {
		setLoading(true)
		setError('')
		try {
			const [tasksRes, agentsRes] = await Promise.all([
				axios.get(`${API_BASE}/tasks`),
				axios.get(`${API_BASE}/agents`, { headers: { 'x-admin-key': ADMIN_KEY } }),
			])
			setTasks(tasksRes.data)
			setAgents(agentsRes.data)
		} catch (err) {
			setError(err.response?.data?.message || 'Failed to load data')
		} finally {
			setLoading(false)
		}
	}

	useEffect(() => { fetchAll() }, [])

	const assign = async (taskId, agentId) => {
		try {
			await axios.put(`${API_BASE}/tasks/${taskId}/assign`, { agentId }, { headers: { 'x-admin-key': ADMIN_KEY } })
			await fetchAll()
		} catch (err) {
			alert(err.response?.data?.message || 'Failed to assign')
		}
	}

	const addAgent = async (name, email) => {
		try {
			await axios.post(`${API_BASE}/agents`, { name, email }, { headers: { 'x-admin-key': ADMIN_KEY } })
			await fetchAll()
		} catch (err) {
			alert(err.response?.data?.message || 'Failed to add agent')
		}
	}

	if (loading) return <p>Loading...</p>
	return (
		<div className="space-y-6">
			{error ? (<div className="text-red-600">{error}</div>) : (<div className="text-green-600">Welcome Admin </div>)}

			<section className="bg-white border rounded p-4">
				<h2 className="font-semibold mb-3">Manage Agents</h2>
				<AgentForm onAdd={addAgent} />
				<ul className="mt-3 space-y-1">
					{agents.map(a => (
						<li key={a._id} className="text-sm text-gray-700">Agent name is {a.name} and email is {a.email}</li>
					))}
				</ul>
			</section>

			<section className="bg-white border rounded p-4">
				<h2 className="font-semibold mb-3">All Tasks</h2>
				<div className="space-y-3">
					{tasks.map(t => (
						<div key={t._id} className="border rounded p-3">
							<div className="flex justify-between items-center">
								<div>
									<p className="font-medium">{t.title}</p>
									<p className="text-sm text-gray-600">{t.description}</p>
									<p className="text-xs text-gray-500">Due: {new Date(t.dueDate).toLocaleDateString()}</p>
								</div>
								<div className="flex items-center gap-2">
									<select className="border rounded px-2 py-1" value={t.assignedAgentId || ''} onChange={(e)=>assign(t._id, e.target.value)}>
										<option value="">Unassigned</option>
										{agents.map(a => (
											<option key={a._id} value={a._id}>{a.name}</option>
										))}
									</select>
									<span className="text-xs text-gray-600">{t.status}</span>
								</div>
							</div>
						</div>
					))}
				</div>
			</section>
		</div>
	)
}

function AgentForm({ onAdd }) {
	const [name, setName] = useState('')
	const [email, setEmail] = useState('')
	return (
		<form className="flex gap-2" onSubmit={(e)=>{e.preventDefault(); onAdd(name, email); setName(''); setEmail('')}}>
			<input className="border rounded px-2 py-1" placeholder="Name" value={name} onChange={(e)=>setName(e.target.value)} required />
			<input className="border rounded px-2 py-1" placeholder="Email" type="email" value={email} onChange={(e)=>setEmail(e.target.value)} required />
			<button className="bg-green-600 text-white px-3 py-1 rounded">Add</button>
		</form>
	)
} 