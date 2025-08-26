import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './App.jsx'
import ProjectList from './pages/ProjectList.jsx'
import ProjectForm from './pages/ProjectForm.jsx'
import ProjectDetail from './pages/ProjectDetail.jsx'
import './styles.css'


const router = createBrowserRouter([
{
path: '/',
element: <App />,
children: [
{ index: true, element: <ProjectList /> },
{ path: 'projects/new', element: <ProjectForm mode="create" /> },
{ path: 'projects/:id/edit', element: <ProjectForm mode="edit" /> },
{ path: 'projects/:id', element: <ProjectDetail /> }
]
}
])


ReactDOM.createRoot(document.getElementById('root')).render(
<React.StrictMode>
<RouterProvider router={router} />
</React.StrictMode>
)