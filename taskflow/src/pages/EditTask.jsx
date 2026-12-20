import { Link, useNavigate, useParams } from 'react-router-dom'
import TaskForm from '../components/TaskForm.jsx'
import { useTasks } from '../context/TaskContext.jsx'

export default function EditTask() {
  const { id } = useParams()
  const { getTask, updateTask } = useTasks()
  const navigate = useNavigate()
  const task = getTask(id)

  if (!task) {
    return (
      <div className="page">
        <section className="card empty">
          <h2>Task not found</h2>
          <p>This task may have been deleted.</p>
          <Link className="btn btn-primary" to="/tasks">Back to My Tasks</Link>
        </section>
      </div>
    )
  }

  const handleSubmit = (values) => {
    updateTask(id, values)
    navigate('/tasks', { state: { message: `Task "${values.title}" was updated.` } })
  }

  return (
    <div className="page">
      <div className="page-head">
        <h1>Edit Task</h1>
        <p>Update the details of this task.</p>
      </div>
      <section className="card form-card">
        <TaskForm
          initial={{ title: task.title, description: task.description, priority: task.priority, status: task.status }}
          submitLabel="Save Changes"
          onSubmit={handleSubmit}
          onCancel={() => navigate('/tasks')}
        />
      </section>
    </div>
  )
}
