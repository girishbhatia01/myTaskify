import { useState } from 'react'
import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000'

export default function TaskForm() {
	const [title, setTitle] = useState('')
	const [description, setDescription] = useState('')
	const [dueDate, setDueDate] = useState('')
	const [message, setMessage] = useState('')
	const [loading, setLoading] = useState(false)

	const submit = async (e) => {
		e.preventDefault()
		setMessage('')
		setLoading(true)
		try {
			const res = await axios.post(`${API_BASE}/tasks`, { title, description, dueDate })
			setMessage('Task submitted!')
			setTitle('')
			setDescription('')
			setDueDate('')
		} catch (err) {
			setMessage(err.response?.data?.message || 'Failed to submit task')
		} finally {
			setLoading(false)
		}
	}

	return (
		<form onSubmit={submit} className="bg-white rounded border p-4 space-y-3">
			<div>
				<label className="block text-sm font-medium">Title</label>
				<input className="mt-1 w-full border rounded px-3 py-2" value={title} onChange={(e)=>setTitle(e.target.value)} required />
			</div>
			<div>
				<label className="block text-sm font-medium">Description</label>
				<textarea className="mt-1 w-full border rounded px-3 py-2" value={description} onChange={(e)=>setDescription(e.target.value)} required />
			</div>
			<div>
				<label className="block text-sm font-medium">Due Date</label>
				<input type="date" className="mt-1 w-full border rounded px-3 py-2" value={dueDate} onChange={(e)=>setDueDate(e.target.value)} required />
			</div>
			<button disabled={loading} className="bg-blue-600 text-white px-4 py-2 rounded">{loading ? 'Submitting...' : 'Submit Task'}</button>
			{message && <p className="text-sm text-gray-700">{message}</p>}
		</form>
	)
} 