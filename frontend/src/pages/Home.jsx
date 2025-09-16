import TaskForm from '../components/TaskForm'

export default function Home() {
	return (
		<div className="space-y-4">
			<h1 className="text-2xl font-semibold">Submit a Task</h1>
			<TaskForm />
		</div>
	)
} 