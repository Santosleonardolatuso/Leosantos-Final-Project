const API = import.meta.env.VITE_API_URL || 'http://localhost:4000';


export async function fetchJSON(url, options) {
const res = await fetch(url, {
headers: { 'Content-Type': 'application/json' },
...options,
});
if (!res.ok) {
let msg = 'Request failed';
try {
const data = await res.json();
msg = data.error || data.message || JSON.stringify(data);
} catch {}
throw new Error(msg);
}
return res.json();
}


export const api = {
listProjects() { return fetchJSON(`${API}/api/projects`); },
getProject(id) { return fetchJSON(`${API}/api/projects/${id}`); },
createProject(payload) {
return fetchJSON(`${API}/api/projects`, { method: 'POST', body: JSON.stringify(payload) });
},
updateProject(id, payload) {
return fetchJSON(`${API}/api/projects/${id}`, { method: 'PUT', body: JSON.stringify(payload) });
},
deleteProject(id) { return fetchJSON(`${API}/api/projects/${id}`, { method: 'DELETE' }); },


createTask(projectId, payload) {
return fetchJSON(`${API}/api/tasks/project/${projectId}`, { method: 'POST', body: JSON.stringify(payload) });
},
updateTask(id, payload) {
return fetchJSON(`${API}/api/tasks/${id}`, { method: 'PUT', body: JSON.stringify(payload) });
},
deleteTask(id) {
return fetchJSON(`${API}/api/tasks/${id}`, { method: 'DELETE' });
}
}