import { Link, Outlet, NavLink } from 'react-router-dom'


export default function App() {
return (
<div className="container">
<header className="header">
<Link to="/" className="brand">TaskMaster</Link>
<nav>
<NavLink to="/" end>Projects</NavLink>
<NavLink to="/projects/new">New Project</NavLink>
</nav>
</header>
<main className="content">
<Outlet />
</main>
<footer className="footer">
<small>Built with React Router • Pure CSS</small>
</footer>
</div>
)
}