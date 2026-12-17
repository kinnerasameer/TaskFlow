
import { useEffect, useState } from 'react'
import './App.css'

const API_URL = 'http://localhost:5000/api/tasks'

const emptyForm = {
  title: '',
  category: '',
  priority: 'Medium',
  status: 'Pending',
  date: ''
}

function App() {
  const [tasks, setTasks] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [editingTaskId, setEditingTaskId] = useState(null)
  const [formData, setFormData] = useState(emptyForm)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('All')

  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  // Fetch tasks from MongoDB when the application starts
  useEffect(() => {
    async function fetchTasks() {
      try {
        setIsLoading(true)
        setErrorMessage('')

        const response = await fetch(API_URL)

        if (!response.ok) {
          throw new Error('Unable to fetch tasks from the server.')
        }

        const data = await response.json()
        setTasks(data)
      } catch (error) {
        setErrorMessage(error.message)
      } finally {
        setIsLoading(false)
      }
    }

    fetchTasks()
  }, [])

  // Dashboard statistics
  const totalTasks = tasks.length

  const completedTasks = tasks.filter(
    task => task.status === 'Completed'
  ).length

  const inProgressTasks = tasks.filter(
    task => task.status === 'In Progress'
  ).length

  const pendingTasks = tasks.filter(
    task => task.status === 'Pending'
  ).length

  const completionPercentage = totalTasks
    ? Math.round((completedTasks / totalTasks) * 100)
    : 0

  // Search and filter tasks
  const filteredTasks = tasks.filter(task => {
    const matchesSearch =
      task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.category.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus =
      filterStatus === 'All' || task.status === filterStatus

    return matchesSearch && matchesStatus
  })

  // Handle form input changes
  function handleChange(event) {
    const { name, value } = event.target

    setFormData(previous => ({
      ...previous,
      [name]: value
    }))
  }

  // Open add task form
  function openAddForm() {
    setEditingTaskId(null)
    setFormData(emptyForm)
    setShowForm(true)
  }

  // Open edit task form
  function openEditForm(task) {
    setEditingTaskId(task._id)

    setFormData({
      title: task.title,
      category: task.category,
      priority: task.priority,
      status: task.status,
      date: task.date || ''
    })

    setShowForm(true)
  }

  // Close form
  function closeForm() {
    setShowForm(false)
    setEditingTaskId(null)
    setFormData(emptyForm)
  }

  // Add or update task in MongoDB
  async function handleSubmit(event) {
    event.preventDefault()

    if (!formData.title.trim() || !formData.category.trim()) {
      setErrorMessage('Please enter the task title and category.')
      return
    }

    try {
      setIsSaving(true)
      setErrorMessage('')

      const isEditing = editingTaskId !== null

      const url = isEditing
        ? `${API_URL}/${editingTaskId}`
        : API_URL

      const response = await fetch(url, {
        method: isEditing ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...formData,
          title: formData.title.trim(),
          category: formData.category.trim()
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to save task.')
      }

      if (isEditing) {
        setTasks(previous =>
          previous.map(task =>
            task._id === editingTaskId ? data : task
          )
        )
      } else {
        setTasks(previous => [data, ...previous])
      }

      closeForm()
    } catch (error) {
      setErrorMessage(error.message)
    } finally {
      setIsSaving(false)
    }
  }

  // Update task status in MongoDB
  async function toggleTask(id) {
    const selectedTask = tasks.find(task => task._id === id)

    if (!selectedTask) return

    const updatedStatus =
      selectedTask.status === 'Completed'
        ? 'Pending'
        : 'Completed'

    try {
      setErrorMessage('')

      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          status: updatedStatus
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to update task status.')
      }

      setTasks(previous =>
        previous.map(task =>
          task._id === id ? data : task
        )
      )
    } catch (error) {
      setErrorMessage(error.message)
    }
  }

  // Delete task from MongoDB
  async function deleteTask(id) {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this task?'
    )

    if (!confirmDelete) return

    try {
      setErrorMessage('')

      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to delete task.')
      }

      setTasks(previous =>
        previous.filter(task => task._id !== id)
      )
    } catch (error) {
      setErrorMessage(error.message)
    }
  }

  return (
    <div className="app-container">

      <aside className="sidebar">
        <div className="brand">
          <span className="brand-icon">✓</span>
          <h2>TaskFlow</h2>
        </div>

        <p className="menu-heading">MENU</p>

        <nav className="sidebar-nav">
          <a href="#dashboard" className="nav-link active">
            <span>▦</span> Dashboard
          </a>

          <a href="#tasks" className="nav-link">
            <span>☑</span> My Tasks
          </a>

          <a href="#progress" className="nav-link">
            <span>▥</span> Progress
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="profile-avatar">S</div>
          <div>
            <h4>Sameer</h4>
            <p>Student</p>
          </div>
        </div>
      </aside>

      <main className="main-content" id="dashboard">

        <header className="topbar">
          <div>
            <p className="topbar-subtitle">Workspace</p>
            <h2>My Dashboard</h2>
          </div>

          <div className="topbar-date">
            <span>📅</span>
            {new Date().toLocaleDateString('en-IN', {
              day: '2-digit',
              month: 'short',
              year: 'numeric'
            })}
          </div>
        </header>

        <section className="welcome-banner">
          <div>
            <p className="welcome-small">YOUR PERSONAL WORKSPACE</p>
            <h1>Welcome back, Sameer! 👋</h1>
            <p>Stay organized and make today productive.</p>
          </div>

          <button
            className="add-task-button"
            onClick={openAddForm}
          >
            + Add New Task
          </button>
        </section>

        {errorMessage && (
          <div
            role="alert"
            style={{
              padding: '12px 16px',
              marginBottom: '18px',
              background: '#fff0f0',
              color: '#c62828',
              borderRadius: '8px'
            }}
          >
            {errorMessage}
            <button
              type="button"
              onClick={() => setErrorMessage('')}
              style={{
                float: 'right',
                border: 'none',
                background: 'transparent',
                cursor: 'pointer',
                fontSize: '18px'
              }}
            >
              ×
            </button>
          </div>
        )}

        <section className="stats-grid">

          <div className="stat-card">
            <div className="stat-icon purple">▦</div>
            <p>Total Tasks</p>
            <h2>{totalTasks}</h2>
            <span>All your tasks</span>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">✓</div>
            <p>Completed</p>
            <h2>{completedTasks}</h2>
            <span>Successfully finished</span>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange">◷</div>
            <p>In Progress</p>
            <h2>{inProgressTasks}</h2>
            <span>Currently working</span>
          </div>

          <div className="stat-card">
            <div className="stat-icon blue">◴</div>
            <p>Pending</p>
            <h2>{pendingTasks}</h2>
            <span>Waiting to start</span>
          </div>

        </section>

        <section className="content-grid">

          <div className="tasks-panel" id="tasks">

            <div className="panel-heading">
              <div>
                <h2>My Tasks</h2>
                <p>Manage and track your daily activities.</p>
              </div>

              <button
                className="small-add-button"
                onClick={openAddForm}
              >
                + Add Task
              </button>
            </div>

            <div className="task-controls">

              <div className="search-box">
                <span>⌕</span>
                <input
                  type="text"
                  placeholder="Search tasks or categories..."
                  value={searchTerm}
                  onChange={event => setSearchTerm(event.target.value)}
                />
              </div>

              <select
                className="filter-select"
                value={filterStatus}
                onChange={event => setFilterStatus(event.target.value)}
                aria-label="Filter tasks by status"
              >
                <option value="All">All Tasks</option>
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>

            </div>

            {isLoading ? (
              <div className="empty-state">
                <h3>Loading tasks...</h3>
                <p>Please wait while we fetch your tasks.</p>
              </div>
            ) : filteredTasks.length === 0 ? (
              <div className="empty-state">
                <span>📝</span>
                <h3>No tasks found</h3>
                <p>Try another search or change the filter.</p>
              </div>
            ) : (
              <div className="task-list">

                {filteredTasks.map(task => (
                  <div className="task-row" key={task._id}>

                    <button
                      type="button"
                      className={`task-check ${
                        task.status === 'Completed' ? 'checked' : ''
                      }`}
                      onClick={() => toggleTask(task._id)}
                      title="Toggle task completion"
                      aria-label={`Mark ${task.title} ${
                        task.status === 'Completed'
                          ? 'as pending'
                          : 'as completed'
                      }`}
                    >
                      {task.status === 'Completed' ? '✓' : ''}
                    </button>

                    <div className="task-details">
                      <h3
                        className={
                          task.status === 'Completed'
                            ? 'completed-title'
                            : ''
                        }
                      >
                        {task.title}
                      </h3>

                      <p>
                        {task.category} <span>•</span> {task.date || 'No date'}
                      </p>
                    </div>

                    <div className="task-labels">
                      <span
                        className={`priority-badge ${task.priority.toLowerCase()}`}
                      >
                        {task.priority}
                      </span>

                      <span
                        className={`status-badge ${
                          task.status.toLowerCase().replace(' ', '-')
                        }`}
                      >
                        {task.status}
                      </span>
                    </div>

                    <div className="task-actions">
                      <button
                        type="button"
                        className="edit-button"
                        onClick={() => openEditForm(task)}
                      >
                        ✎ Edit
                      </button>

                      <button
                        type="button"
                        className="delete-button"
                        onClick={() => deleteTask(task._id)}
                      >
                        🗑 Delete
                      </button>
                    </div>

                  </div>
                ))}

              </div>
            )}

            <p className="results-count">
              Showing {filteredTasks.length} of {totalTasks} tasks
            </p>

          </div>

          <div className="progress-panel" id="progress">
            <h2>Overall Progress</h2>
            <p>Track your productivity.</p>

            <div
              className="progress-circle"
              style={{
                background: `conic-gradient(#6c63ff ${
                  completionPercentage * 3.6
                }deg, #eeeeF7 0deg)`
              }}
            >
              <div className="progress-inner">
                <h2>{completionPercentage}%</h2>
                <span>Completed</span>
              </div>
            </div>

            <div className="progress-legend">
              <div>
                <span className="legend-dot completed-dot"></span>
                Completed
                <strong>{completedTasks}</strong>
              </div>

              <div>
                <span className="legend-dot progress-dot"></span>
                In Progress
                <strong>{inProgressTasks}</strong>
              </div>

              <div>
                <span className="legend-dot pending-dot"></span>
                Pending
                <strong>{pendingTasks}</strong>
              </div>
            </div>
          </div>

        </section>

        <footer className="footer">
          © 2026 TaskFlow. Stay focused. Stay productive.
        </footer>

      </main>

      {showForm && (
        <div
          className="modal-overlay"
          onClick={closeForm}
        >
          <div
            className="task-modal"
            onClick={event => event.stopPropagation()}
          >
            <div className="modal-heading">
              <div>
                <h2>
                  {editingTaskId !== null ? 'Edit Task' : 'Add New Task'}
                </h2>
                <p>
                  {editingTaskId !== null
                    ? 'Update your task details.'
                    : 'Enter the details of your new task.'}
                </p>
              </div>

              <button
                type="button"
                className="close-button"
                onClick={closeForm}
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit}>

              <div className="form-group">
                <label htmlFor="title">Task Title</label>
                <input
                  id="title"
                  type="text"
                  name="title"
                  placeholder="Enter task title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="category">Category</label>
                <input
                  id="category"
                  type="text"
                  name="category"
                  placeholder="Example: Learning, Work"
                  value={formData.category}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-row">

                <div className="form-group">
                  <label htmlFor="priority">Priority</label>
                  <select
                    id="priority"
                    name="priority"
                    value={formData.priority}
                    onChange={handleChange}
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="status">Status</label>
                  <select
                    id="status"
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>

              </div>

              <div className="form-group">
                <label htmlFor="date">Due Date</label>
                <input
                  id="date"
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                />
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-button"
                  onClick={closeForm}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="save-button"
                  disabled={isSaving}
                >
                  {isSaving
                    ? 'Saving...'
                    : editingTaskId !== null
                      ? 'Update Task'
                      : 'Save Task'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  )
}

export default App
