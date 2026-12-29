import { NavLink, Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-inner">
        <Link to="/" className="brand"><span>🔍</span> Campus Lost &amp; Found</Link>
        <nav>
          <NavLink to="/" end>Dashboard</NavLink>
          <NavLink to="/items">Browse Items</NavLink>
          <NavLink to="/report">Report Item</NavLink>
        </nav>
      </div>
    </header>
  );
}
