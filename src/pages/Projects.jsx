import { useMemo, useState } from 'react'
import './Projects.css'

const initialProjects = [
  {
    id: 1,
    name: 'Website Redesign',
    client: 'Acme Technologies',
    lead: 'Maya Lin',
    status: 'In Progress',
    description: 'Marketing site refresh with new pricing architecture and checkout flow.',
    tasks: [
      { id: 1, name: 'Audit existing pages & sitemap', assignee: 'Maya Lin', waiting: '', due: '10 Dec', status: 'Completed' },
      { id: 2, name: 'Design homepage wireframes', assignee: 'Rohan Das', waiting: '', due: '14 Dec', status: 'Completed' },
      { id: 3, name: 'Develop login page', assignee: 'Karan Bedi', waiting: '', due: '18 Dec', status: 'Completed' },
      { id: 4, name: 'Integrate payment gateway', assignee: 'Karan Bedi', waiting: '', due: '21 Dec', status: 'Completed' },
      { id: 5, name: 'Update hero section copy & screenshot', assignee: 'Maya Lin', waiting: 'Us', due: '24 Dec', status: 'Todo' },
      { id: 6, name: 'Final homepage design sign-off', assignee: 'Rahul Sharma', waiting: 'Client', due: '25 Dec', status: 'Review' },
      { id: 7, name: 'Complete cross-browser testing', assignee: 'Neha Kulkarni', waiting: '', due: '30 Dec', status: 'Todo' },
      { id: 8, name: 'Production launch & analytics check', assignee: 'Alex Morgan', waiting: '', due: '8 Jan', status: 'Todo' },
    ],
  },
  {
    id: 2,
    name: 'Mobile App v2',
    client: 'TechCorp',
    lead: 'Maya Lin',
    status: 'Review',
    description: 'Mobile application redesign and feature improvements.',
    tasks: [
      { id: 9, name: 'Research user requirements', assignee: 'Maya Lin', waiting: '', due: '12 Dec', status: 'Completed' },
      { id: 10, name: 'Create app wireframes', assignee: 'Rohan Das', waiting: '', due: '16 Dec', status: 'Completed' },
      { id: 11, name: 'Build dashboard screens', assignee: 'Karan Bedi', waiting: '', due: '20 Dec', status: 'Completed' },
      { id: 12, name: 'API integration testing', assignee: 'Neha Kulkarni', waiting: 'Us', due: '27 Dec', status: 'Todo' },
      { id: 13, name: 'Client app approval', assignee: 'Rahul Sharma', waiting: 'Client', due: '30 Dec', status: 'Review' },
    ],
  },
  {
    id: 3,
    name: 'Analytics Dashboard',
    client: 'Nova Solutions',
    lead: 'Alex Morgan',
    status: 'Completed',
    description: 'Business intelligence and analytics dashboard.',
    tasks: [
      { id: 14, name: 'Data research', assignee: 'Alex Morgan', waiting: '', due: '10 Dec', status: 'Completed' },
      { id: 15, name: 'Dashboard UI development', assignee: 'Maya Lin', waiting: '', due: '14 Dec', status: 'Completed' },
      { id: 16, name: 'Final QA and delivery', assignee: 'Neha Kulkarni', waiting: '', due: '20 Dec', status: 'Completed' },
    ],
  },
  {
    id: 4,
    name: 'Fleet Dispatch Portal',
    client: 'Vertex Logistics',
    lead: 'Maya Lin',
    status: 'In Progress',
    description: 'Fleet operations and dispatch management portal.',
    tasks: [
      { id: 17, name: 'Requirement gathering', assignee: 'Maya Lin', waiting: '', due: '18 Dec', status: 'Completed' },
      { id: 18, name: 'Create dispatch interface', assignee: 'Rohan Das', waiting: 'Us', due: '28 Dec', status: 'Todo' },
      { id: 19, name: 'Client review', assignee: 'Rahul Sharma', waiting: 'Client', due: '2 Jan', status: 'Todo' },
    ],
  },
  {
    id: 5,
    name: 'Patient Booking Portal',
    client: 'Lumen Health',
    lead: 'Alex Morgan',
    status: 'Review',
    description: 'Online patient appointment booking portal.',
    tasks: [
      { id: 20, name: 'Design booking flow', assignee: 'Alex Morgan', waiting: '', due: '18 Dec', status: 'Completed' },
      { id: 21, name: 'Develop booking interface', assignee: 'Karan Bedi', waiting: 'Us', due: '28 Dec', status: 'Todo' },
      { id: 22, name: 'Client feedback', assignee: 'Rahul Sharma', waiting: 'Client', due: '2 Jan', status: 'Todo' },
    ],
  },
]

const filters = ['All', 'In Progress', 'Review', 'Completed']

function Projects() {
  const [projects, setProjects] = useState(initialProjects)
  const [selectedId, setSelectedId] = useState(1)
  const [activeFilter, setActiveFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [showProjectModal, setShowProjectModal] = useState(false)
  const [showTaskModal, setShowTaskModal] = useState(false)
  const [projectForm, setProjectForm] = useState({
    name: '',
    client: '',
    lead: 'Alex Morgan',
    description: '',
  })
  const [taskForm, setTaskForm] = useState({ name: '', assignee: '', due: '' })

  const selectedProject = projects.find((project) => project.id === selectedId)
  const totalTasks = projects.reduce((sum, project) => sum + project.tasks.length, 0)
  const completedTasks = projects.reduce(
    (sum, project) => sum + project.tasks.filter((task) => task.status === 'Completed').length,
    0,
  )

  const filteredProjects = useMemo(() => projects.filter((project) => {
    const matchesFilter = activeFilter === 'All' || project.status === activeFilter
    const query = search.toLowerCase()
    const matchesSearch = project.name.toLowerCase().includes(query) || project.client.toLowerCase().includes(query)
    return matchesFilter && matchesSearch
  }), [projects, activeFilter, search])

  function getProjectProgress(project) {
    const total = project.tasks.length
    const completed = project.tasks.filter((task) => task.status === 'Completed').length
    return { total, completed, percentage: total ? (completed / total) * 100 : 0 }
  }

  function statusClass(status) {
    return status.toLowerCase().replace(/\s+/g, '-')
  }

  function updateTaskStatus(taskId, status) {
    setProjects((previous) => previous.map((project) => ({
      ...project,
      tasks: project.tasks.map((task) => task.id === taskId ? { ...task, status } : task),
    })))
  }

  function createProject(event) {
    event.preventDefault()
    if (!projectForm.name.trim() || !projectForm.client.trim()) return

    const newProject = {
      id: Date.now(),
      ...projectForm,
      status: 'In Progress',
      tasks: [],
    }
    setProjects((previous) => [...previous, newProject])
    setSelectedId(newProject.id)
    setActiveFilter('All')
    setSearch('')
    setProjectForm({ name: '', client: '', lead: 'Alex Morgan', description: '' })
    setShowProjectModal(false)
  }

  function addTask(event) {
    event.preventDefault()
    if (!taskForm.name.trim()) return

    const newTask = {
      id: Date.now(),
      name: taskForm.name,
      assignee: taskForm.assignee || 'Alex Morgan',
      waiting: '',
      due: taskForm.due || 'TBD',
      status: 'Todo',
    }
    setProjects((previous) => previous.map((project) =>
      project.id === selectedId ? { ...project, tasks: [...project.tasks, newTask] } : project,
    ))
    setTaskForm({ name: '', assignee: '', due: '' })
    setShowTaskModal(false)
  }

  return (
    <main className="projects-page">
      <div className="projects-container">
        <div className="projects-heading">
          <div>
            <h1>Projects</h1>
            <p>{projects.length} projects <span className="dot-separator">·</span>{completedTasks} of {totalTasks} tasks completed</p>
          </div>
          <button className="primary-btn" type="button" onClick={() => setShowProjectModal(true)}>
            <span>＋</span> Create project
          </button>
        </div>

        <div className="projects-toolbar">
          <div className="project-tabs">
            {filters.map((filter) => {
              const count = filter === 'All' ? projects.length : projects.filter((project) => project.status === filter).length
              return (
                <button
                  key={filter}
                  type="button"
                  className={`project-tab ${activeFilter === filter ? 'active' : ''}`}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter} <span>{count}</span>
                </button>
              )
            })}
          </div>
          <div className="project-search">
            <span>⌕</span>
            <input type="search" placeholder="Search projects or clients..." value={search} onChange={(event) => setSearch(event.target.value)} />
            {search && <button type="button" onClick={() => setSearch('')}>×</button>}
          </div>
        </div>

        <div className="projects-layout">
          <section className="project-list">
            {filteredProjects.map((project) => {
              const progress = getProjectProgress(project)
              return (
                <button
                  key={project.id}
                  type="button"
                  className={`project-item ${selectedId === project.id ? 'selected' : ''}`}
                  onClick={() => setSelectedId(project.id)}
                >
                  <div className="project-item-top">
                    <div>
                      <h3>{project.name}</h3>
                      <p>{project.client} · Lead: {project.lead}</p>
                    </div>
                    <span className={`status-tag ${statusClass(project.status)}`}>
                      {project.status === 'Completed' ? '✓' : '◷'} {project.status}
                    </span>
                  </div>
                  <div className="project-progress-row">
                    <div className="progress-track">
                      <div className="progress-fill" style={{ width: `${progress.percentage}%` }} />
                    </div>
                    <span>{progress.completed}/{progress.total}</span>
                  </div>
                </button>
              )
            })}
            {filteredProjects.length === 0 && (
              <div className="project-empty">
                <div>⌕</div>
                <h3>No projects found</h3>
                <p>Try changing your search or filters.</p>
              </div>
            )}
          </section>

          {selectedProject && (
            <section className="project-details">
              <div className="details-header">
                <div>
                  <h2>{selectedProject.name}</h2>
                  <p><span>{selectedProject.client}</span><span> · Due 8 Jan</span></p>
                </div>
                <button className="secondary-btn" type="button" onClick={() => setShowTaskModal(true)}>＋ Add task</button>
              </div>
              <div className="project-description">
                {selectedProject.description || 'No project description added yet.'}
              </div>
              <div className="task-table-wrapper">
                <table className="task-table">
                  <thead>
                    <tr><th>Task</th><th>Assignee</th><th>Waiting</th><th>Due</th><th>Status</th></tr>
                  </thead>
                  <tbody>
                    {selectedProject.tasks.map((task) => (
                      <tr key={task.id}>
                        <td className="task-name">{task.name}</td>
                        <td>{task.assignee}</td>
                        <td>
                          {task.waiting ? (
                            <span className={`waiting-tag ${task.waiting.toLowerCase()}`}>
                              {task.waiting === 'Us' ? '↗' : '◷'} {task.waiting}
                            </span>
                          ) : '—'}
                        </td>
                        <td className="task-due">{task.due}</td>
                        <td>
                          <select
                            className={`task-status-select ${statusClass(task.status)}`}
                            value={task.status}
                            onChange={(event) => updateTaskStatus(task.id, event.target.value)}
                          >
                            <option value="Todo">Todo</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Review">Review</option>
                            <option value="Completed">Completed</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                    {selectedProject.tasks.length === 0 && (
                      <tr>
                        <td colSpan="5">
                          <div className="task-empty">
                            <h3>No tasks yet</h3>
                            <p>Add your first task to this project.</p>
                            <button className="secondary-btn" type="button" onClick={() => setShowTaskModal(true)}>＋ Add task</button>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          )}
        </div>
      </div>

      {showProjectModal && (
        <div className="project-modal-overlay" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setShowProjectModal(false)
        }}>
          <form className="project-modal" onSubmit={createProject}>
            <div className="modal-heading">
              <div><h2>Create project</h2><p>Add a new project to your workspace.</p></div>
              <button type="button" onClick={() => setShowProjectModal(false)}>×</button>
            </div>
            <label>Project name *</label>
            <input required placeholder="e.g. Website Redesign" value={projectForm.name} onChange={(event) => setProjectForm({ ...projectForm, name: event.target.value })} />
            <label>Client name *</label>
            <input required placeholder="e.g. Acme Technologies" value={projectForm.client} onChange={(event) => setProjectForm({ ...projectForm, client: event.target.value })} />
            <label>Project lead</label>
            <select value={projectForm.lead} onChange={(event) => setProjectForm({ ...projectForm, lead: event.target.value })}>
              <option>Alex Morgan</option><option>Maya Lin</option><option>Rohan Das</option><option>Neha Kulkarni</option>
            </select>
            <label>Description</label>
            <textarea placeholder="Describe the project..." value={projectForm.description} onChange={(event) => setProjectForm({ ...projectForm, description: event.target.value })} />
            <div className="modal-actions">
              <button type="button" className="cancel-btn" onClick={() => setShowProjectModal(false)}>Cancel</button>
              <button className="primary-btn" type="submit">Create project</button>
            </div>
          </form>
        </div>
      )}

      {showTaskModal && (
        <div className="project-modal-overlay" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setShowTaskModal(false)
        }}>
          <form className="project-modal" onSubmit={addTask}>
            <div className="modal-heading">
              <div><h2>Add task</h2><p>Add a task to {selectedProject?.name}.</p></div>
              <button type="button" onClick={() => setShowTaskModal(false)}>×</button>
            </div>
            <label>Task name *</label>
            <input required placeholder="Enter task name" value={taskForm.name} onChange={(event) => setTaskForm({ ...taskForm, name: event.target.value })} />
            <label>Assignee</label>
            <select value={taskForm.assignee} onChange={(event) => setTaskForm({ ...taskForm, assignee: event.target.value })}>
              <option value="">Select assignee</option>
              <option>Maya Lin</option><option>Rohan Das</option><option>Karan Bedi</option><option>Neha Kulkarni</option><option>Alex Morgan</option><option>Rahul Sharma</option>
            </select>
            <label>Due date</label>
            <input type="date" value={taskForm.due} onChange={(event) => setTaskForm({ ...taskForm, due: event.target.value })} />
            <div className="modal-actions">
              <button type="button" className="cancel-btn" onClick={() => setShowTaskModal(false)}>Cancel</button>
              <button className="primary-btn" type="submit">Add task</button>
            </div>
          </form>
        </div>
      )}
    </main>
  )
}

export default Projects
