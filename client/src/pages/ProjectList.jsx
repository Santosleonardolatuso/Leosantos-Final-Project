import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api'


export default function ProjectList() {
const [projects, setProjects] = useState([])
const [loading, setLoading] = useState(true)
const [error, setError] = useState('')


useEffect(() => {
(async () => {
try {
setLoading(true)
const data = await api.listProjects()
setProjects(data)
} catch (e) {
setError(e.message)
} finally {
setLoading(false)
}
})()
}, [])


const handleDelete = async (id) => {
if (!confirm('Delete this project?')) return
try {
await api.deleteProject(id)
setProjects(prev => prev.filter(p => p.id !== id))
} catch (e) {
alert(e.message)
}
}


if (loading) return <p>Loading...</p>
return (
<div>
<h1>Projects</h1>
{error && <p className="error">{error}</p>}
{projects.length === 0 && <div className="card"><p>No projects yet. <Link to="/projects/new">Create one</Link>.</p></div>}
{projects.map(p => (
<div className="card" key={p.id}>
<div className="row">
<div>
<h3><Link to={`/projects/${p.id}`}>{p.name}</Link></h3>
{p.description && <p>{p.description}</p>}
</div>
<div>
<Link to={`/projects/${p.id}/edit`} className="button">Edit</Link>{' '}
<button onClick={() => handleDelete(p.id)} className="button danger">Delete</button>
</div>
</div>
</div>
))}
</div>
)
}