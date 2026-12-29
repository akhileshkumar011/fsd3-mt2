import { useEffect, useState } from 'react';
import ItemList, { ICONS } from '../components/ItemList.jsx';
import { getItems } from '../services/item.service.js';

export default function BrowseItems() {
  const [filters, setFilters] = useState({ search: '', reportType: '', category: '' });
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true; // ignore responses that arrive out of order
    const timer = setTimeout(() => {
      getItems(filters)
        .then((data) => { if (active) { setItems(data); setError(''); } })
        .catch((e) => active && setError(e.message))
        .finally(() => active && setLoading(false));
    }, 300);
    return () => { active = false; clearTimeout(timer); };
  }, [filters]);

  const change = (e) => setFilters({ ...filters, [e.target.name]: e.target.value });

  return (
    <>
      <h1>Browse items</h1>
      <div className="filters card">
        <input name="search" value={filters.search} onChange={change} placeholder="Search by item name" aria-label="Search by item name" />
        <select name="reportType" value={filters.reportType} onChange={change} aria-label="Filter by type">
          <option value="">All types</option>
          <option>Lost</option>
          <option>Found</option>
        </select>
        <select name="category" value={filters.category} onChange={change} aria-label="Filter by category">
          <option value="">All categories</option>
          {Object.keys(ICONS).map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>
      {error && <p className="alert" role="alert">{error}</p>}
      {loading ? <p className="empty">Loading…</p> : !error && <ItemList items={items} />}
    </>
  );
}
