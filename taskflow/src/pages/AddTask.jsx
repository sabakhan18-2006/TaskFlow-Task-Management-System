import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import TaskForm from '../components/TaskForm.jsx'
import Icon from '../components/Icon.jsx'
import { useTasks } from '../context/TaskContext.jsx'

export default function AddTask() {
  const { addTask } = useTasks()
  const navigate = useNavigate()
  const [added, setAdded] = useState(null) // title of last added task
  const [formKey, setFormKey] = useState(0) // changing the key resets the form

  const handleSubmit = (values) => {
    addTask(values)
    setAdded(values.title)
    setFormKey((k) => k + 1)
  }

  return (
    <div className="page">
      <div className="page-head">
        <h1>Add Task</h1>
        <p>Create a new task and set its priority and status.</p>
      </div>

      {added && (
        <div className="alert alert-success" role="status">
          <Icon name="checkCircle" />
          <span>Task &ldquo;{added}&rdquo; was added successfully. <Link to="/tasks">View My Tasks</Link></span>
        </div>
      )}

      <section className="card form-card">
        <TaskForm
          key={formKey}
          submitLabel="Add Task"
          onSubmit={handleSubmit}
          onCancel={() => navigate('/tasks')}
        />
      </section>
    </div>
  )
}
