import { useState } from 'react'

const EMPTY = { title: '', description: '', priority: 'Medium', status: 'Pending' }

// Validate the form and return an object of error messages (empty = valid).
function validate(v) {
  const errors = {}
  const title = v.title.trim()
  if (!title) errors.title = 'Task title is required.'
  else if (title.length < 3) errors.title = 'Title must be at least 3 characters.'
  else if (title.length > 80) errors.title = 'Title must be 80 characters or fewer.'
  if (!v.description.trim()) errors.description = 'Description is required.'
  else if (v.description.trim().length > 300) errors.description = 'Description must be 300 characters or fewer.'
  if (!['High', 'Medium', 'Low'].includes(v.priority)) errors.priority = 'Choose a priority.'
  if (!['Pending', 'Completed'].includes(v.status)) errors.status = 'Choose a status.'
  return errors
}

// Reusable form for adding and editing tasks.
export default function TaskForm({ initial = EMPTY, submitLabel, onSubmit, onCancel }) {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})

  const change = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const submit = (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length === 0) {
      onSubmit({ ...values, title: values.title.trim(), description: values.description.trim() })
    }
  }

  return (
    <form className="form" onSubmit={submit} noValidate>
      <div className="field">
        <label htmlFor="title">Task title</label>
        <input id="title" name="title" value={values.title} onChange={change} placeholder="e.g. Finish assignment" aria-invalid={!!errors.title} className={errors.title ? 'invalid' : ''} />
        {errors.title && <p className="error">{errors.title}</p>}
      </div>

      <div className="field">
        <label htmlFor="description">Description</label>
        <textarea id="description" name="description" rows="4" value={values.description} onChange={change} placeholder="What needs to be done?" aria-invalid={!!errors.description} className={errors.description ? 'invalid' : ''} />
        {errors.description && <p className="error">{errors.description}</p>}
      </div>

      <div className="field-row">
        <div className="field">
          <label htmlFor="priority">Priority</label>
          <select id="priority" name="priority" value={values.priority} onChange={change}>
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
          {errors.priority && <p className="error">{errors.priority}</p>}
        </div>
        <div className="field">
          <label htmlFor="status">Status</label>
          <select id="status" name="status" value={values.status} onChange={change}>
            <option>Pending</option>
            <option>Completed</option>
          </select>
          {errors.status && <p className="error">{errors.status}</p>}
        </div>
      </div>

      <div className="form-actions">
        {onCancel && <button type="button" className="btn btn-ghost" onClick={onCancel}>Cancel</button>}
        <button type="submit" className="btn btn-primary">{submitLabel}</button>
      </div>
    </form>
  )
}
