import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { api } from '../api'


export default function ProjectForm({ mode }) {
const navigate = useNavigate()
const { id } = useParams()
const [form, setForm] = useState({ name: '', description: '' })
const [error, setError] = useState('')
const isEdit = mode === 'edit'


useEffect(() => {
(async () => {
if (isEdit && id) {
try {
const p = await api.getProject(id)
setForm({ name: p.name, description: p.description || '' })
} catch (e) { setError(e.message) }
}
})()
}, [id, isEdit])


const handleSubmit = async (e) => {
e.preventDefault()
setError('')
try {
if (isEdit) await api.updateProject(id, form)
else await api.createProject(form)
navigate('/')
} catch (e) {
setError(e.message)
}
}


return (
<div>
<h1>{isEdit ? 'Edit' : 'New'} Project</h1>
{error && <p className="error">{error}</p>}
<form onSubmit={handleSubmit} className="card">
<div className="form-row">
<label>Project Name</label>
<input className="input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required minLength={3} maxLength={120} />
</div>
<div className="form-row">
<label>Description</label>
<textarea className="input" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} maxLength={2000} />
</div>
<button className="button primary">{isEdit ? 'Update' : 'Create'}</button>
</form>
</div>
)
}