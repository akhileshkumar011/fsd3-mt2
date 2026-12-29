import { useNavigate } from 'react-router-dom';
import ItemForm from '../components/ItemForm.jsx';
import { createItem } from '../services/item.service.js';

export default function ReportItem() {
  const navigate = useNavigate();

  const save = async (data) => {
    const item = await createItem(data);
    navigate(`/items/${item._id}`);
  };

  return (
    <div className="narrow">
      <h1>Report an item</h1>
      <p className="muted">All fields are required.</p>
      <ItemForm onSubmit={save} />
    </div>
  );
}
