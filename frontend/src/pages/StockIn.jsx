import { useState, useEffect } from 'react';
import api from '../api';

const empty = { spare_part_id: '', stock_in_quantity: '', stock_in_date: '' };

export default function StockIn() {
  const [records, setRecords] = useState([]);
  const [parts, setParts] = useState([]);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);

  const load = () => api.get('/stock-in').then(r => setRecords(r.data));
  useEffect(() => {
    load();
    api.get('/spare-parts').then(r => setParts(r.data));
  }, []);

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async e => {
    e.preventDefault();
    if (editId) {
      await api.put(`/stock-in/${editId}`, form);
      setEditId(null);
    } else {
      await api.post('/stock-in', form);
    }
    setForm(empty);
    load();
  };

  const edit = r => {
    setForm({ spare_part_id: r.spare_part_id, stock_in_quantity: r.stock_in_quantity, stock_in_date: r.stock_in_date.slice(0, 10) });
    setEditId(r.id);
  };
  const del = async id => { await api.delete(`/stock-in/${id}`); load(); };

  return (
    <div>
      <h2>Stock In Records</h2>
      <p className="info-text">📋 Stock-in records are automatically created when spare parts are added/updated with quantities.</p>
      
      <details className="manual-form">
        <summary>➕ Add Manual Stock-In Entry</summary>
        <form className="card-form" onSubmit={submit}>
          <select name="spare_part_id" value={form.spare_part_id} onChange={handle} required>
            <option value="">Select Spare Part</option>
            {parts.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
          <input name="stock_in_quantity" type="number" placeholder="Quantity" value={form.stock_in_quantity} onChange={handle} required />
          <input name="stock_in_date" type="date" value={form.stock_in_date} onChange={handle} required />
          <button type="submit">{editId ? 'Update' : 'Add'}</button>
          {editId && <button type="button" onClick={() => { setEditId(null); setForm(empty); }}>Cancel</button>}
        </form>
      </details>
      <table>
        <thead><tr><th>Spare Part ID</th><th>Spare Part</th><th>Category</th><th>Current Unit Price</th><th>Stock In Qty</th><th>Date</th><th>Actions</th></tr></thead>
        <tbody>
          {records.map(r => (
            <tr key={r.id}>
              <td>{r.spare_part_id}</td>
              <td>{r.spare_part_name}</td>
              <td>{r.category}</td>
              <td>${r.unit_price}</td>
              <td>{r.stock_in_quantity}</td>
              <td>{r.stock_in_date?.slice(0, 10)}</td>
              <td>
                <button onClick={() => edit(r)}>Edit</button>
                <button className="del" onClick={() => del(r.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
