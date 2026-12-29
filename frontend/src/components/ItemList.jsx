import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge.jsx';

export const ICONS = {
  Electronics: '💻', 'ID Card': '🪪', Books: '📚', Bags: '🎒', Accessories: '⌚', Other: '📦',
};
export const formatDate = (d) =>
  new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

export default function ItemList({ items }) {
  if (!items.length) return <p className="empty">No item reports found.</p>;

  return (
    <div className="grid">
      {items.map((item) => (
        <Link key={item._id} to={`/items/${item._id}`} className={`card item-card ${item.reportType.toLowerCase()}`}>
          <div className="item-top">
            <span className="item-icon">{ICONS[item.category]}</span>
            <div className="badges">
              <StatusBadge value={item.reportType} />
              <StatusBadge value={item.status} />
            </div>
          </div>
          <h3>{item.itemName}</h3>
          <p className="clamp">{item.description}</p>
          <small>📍 {item.location}</small>
          <small>📅 {formatDate(item.reportDate)}</small>
        </Link>
      ))}
    </div>
  );
}
