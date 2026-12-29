import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import StatusBadge from '../components/StatusBadge.jsx';
import { ICONS, formatDate } from '../components/ItemList.jsx';
import { getItem, updateItem, deleteItem } from '../services/item.service.js';

export default function ItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setItem(null);
    getItem(id).then(setItem).catch((e) => setError(e.message));
  }, [id]);

  const run = async (action) => {
    setBusy(true);
    setError('');
    try { await action(); } catch (e) { setError(e.message); }
    setBusy(false);
  };

  const setStatus = (status) => run(async () => setItem(await updateItem(id, { status })));
  const remove = () =>
    window.confirm('Delete this report permanently?') &&
    run(async () => { await deleteItem(id); navigate('/items'); });

  if (!item) return error ? <p className="alert" role="alert">{error}</p> : <p className="empty">Loading…</p>;

  const rows = [
    ['Category', item.category],
    ['Location', item.location],
    ['Date', formatDate(item.reportDate)],
    ['Reported by', item.studentName],
    ['Roll number', item.rollNumber],
    ['Contact', <a href={`mailto:${item.contactEmail}`}>{item.contactEmail}</a>],
  ];

  return (
    <div className="narrow">
      <Link to="/items">← Back to items</Link>
      <article className="card details">
        <span className="item-icon big">{ICONS[item.category]}</span>
        <h1>{item.itemName}</h1>
        <div className="badges"><StatusBadge value={item.reportType} /><StatusBadge value={item.status} /></div>
        <p>{item.description}</p>
        <dl>
          {rows.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
        </dl>
        {error && <p className="alert" role="alert">{error}</p>}
        <div className="actions">
          {['Open', 'Claimed', 'Returned'].filter((s) => s !== item.status).map((s) => (
            <button key={s} className="btn" disabled={busy} onClick={() => setStatus(s)}>
              {s === 'Open' ? 'Reopen' : `Mark as ${s}`}
            </button>
          ))}
          <button className="btn danger" disabled={busy} onClick={remove}>Delete report</button>
        </div>
      </article>
    </div>
  );
}
