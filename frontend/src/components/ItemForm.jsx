import { useState } from 'react';
import { ICONS } from './ItemList.jsx';

// local calendar date (not UTC) in YYYY-MM-DD
const today = () => new Date().toLocaleDateString('en-CA');

const emptyForm = () => ({
  itemName: '', description: '', reportType: 'Lost', category: 'Electronics', location: '',
  reportDate: today(), studentName: '', rollNumber: '', contactEmail: '',
});

export default function ItemForm({ onSubmit }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const bind = (name) => ({ name, id: name, value: form[name], onChange: change, required: true });

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      await onSubmit(form);
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  };

  return (
    <form className="card form" onSubmit={submit}>
      {error && <p className="alert" role="alert">{error}</p>}

      <div className="toggle full">
        {['Lost', 'Found'].map((type) => (
          <label key={type} className={form.reportType === type ? `on ${type.toLowerCase()}` : ''}>
            <input type="radio" name="reportType" value={type} checked={form.reportType === type} onChange={change} />
            I {type.toLowerCase()} something
          </label>
        ))}
      </div>

      <label>Item name<input {...bind('itemName')} maxLength="100" placeholder="e.g. Black backpack" /></label>
      <label>Category
        <select {...bind('category')}>
          {Object.keys(ICONS).map((c) => <option key={c}>{c}</option>)}
        </select>
      </label>
      <label className="full">Description
        <textarea {...bind('description')} rows="3" maxLength="1000" placeholder="Colour, brand, identifying marks" />
      </label>
      <label>Location<input {...bind('location')} maxLength="150" placeholder="e.g. Central Library" /></label>
      <label>Date lost or found<input type="date" {...bind('reportDate')} max={today()} /></label>
      <label>Your name<input {...bind('studentName')} maxLength="80" /></label>
      <label>Roll number<input {...bind('rollNumber')} maxLength="30" /></label>
      <label className="full">Contact email<input type="email" {...bind('contactEmail')} maxLength="120" /></label>

      <button className="btn full" disabled={saving}>{saving ? 'Submitting…' : 'Submit report'}</button>
    </form>
  );
}
