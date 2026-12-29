import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getDashboard } from '../services/dashboard.service.js';
import { getItems } from '../services/item.service.js';
import ItemList from '../components/ItemList.jsx';

const CARDS = [
  ['total', 'Total reports', '🗂️'],
  ['lost', 'Lost items', '❓'],
  ['found', 'Found items', '🙌'],
  ['open', 'Open reports', '⏳'],
  ['returned', 'Returned items', '✅'],
];

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [recent, setRecent] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([getDashboard(), getItems()])
      .then(([s, items]) => { setStats(s); setRecent(items.slice(0, 3)); })
      .catch((e) => setError(e.message));
  }, []);

  return (
    <>
      <section className="hero">
        <h1>Lost something on campus?</h1>
        <p>Report it, browse what others have found, and get your belongings back.</p>
        <Link to="/report" className="btn accent">Report an item</Link>
        <Link to="/items" className="btn ghost">Browse items</Link>
      </section>

      {error && <p className="alert" role="alert">{error}</p>}
      {!stats && !error && <p className="empty">Loading…</p>}
      {stats && (
        <>
          <div className="stats">
            {CARDS.map(([key, label, icon]) => (
              <div key={key} className="card stat">
                <span>{icon}</span>
                <strong>{stats[key]}</strong>
                <small>{label}</small>
              </div>
            ))}
          </div>
          <h2>Recent reports</h2>
          <ItemList items={recent} />
        </>
      )}
    </>
  );
}
