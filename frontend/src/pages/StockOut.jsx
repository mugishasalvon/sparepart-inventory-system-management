import { useState, useEffect } from 'react';
import api from '../api';

const empty = { spare_part_id: '', stock_out_quantity: '', stock_out_unit_price: '', stock_out_date: '' };

export default function StockOut() {
  const [records, setRecords] = useState([]);
  const [parts, setParts] = useState([]);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);

  const load = () => api.get('/stock-out').then(r => setRecords(r.data));
  useEffect(() => {
    load();
    api.get('/spare-parts').then(r => setParts(r.data));
  }, []);

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async e => {
    e.preventDefault();
    if (editId) {
      await api.put(`/stock-out/${editId}`, form);
      setEditId(null);
    } else {
      await api.post('/stock-out', form);
    }
    setForm(empty);
    load();
  };

  const edit = r => {
    setForm({ spare_part_id: r.spare_part_id, stock_out_quantity: r.stock_out_quantity, stock_out_unit_price: r.stock_out_unit_price, stock_out_date: r.stock_out_date.slice(0, 10) });
    setEditId(r.id);
  };
  const del = async id => { await api.delete(`/stock-out/${id}`); load(); };

  return (
    <div>
      <h2>Stock Out</h2>
      <form className="card-form" onSubmit={submit}>
        <select name="spare_part_id" value={form.spare_part_id} onChange={handle} required>
          <option value="">Select Spare Part</option>
          {parts.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
        <input name="stock_out_quantity" type="number" placeholder="Quantity" value={form.stock_out_quantity} onChange={handle} required />
        <input name="stock_out_unit_price" type="number" step="0.01" placeholder="Unit Price" value={form.stock_out_unit_price} onChange={handle} required />
        <input name="stock_out_date" type="date" value={form.stock_out_date} onChange={handle} required />
        <button type="submit">{editId ? 'Update' : 'Add'}</button>
        {editId && <button type="button" onClick={() => { setEditId(null); setForm(empty); }}>Cancel</button>}
      </form>
      <table>
        <thead><tr><th>Spare Part ID</th><th>Spare Part</th><th>Category</th><th>Current Unit Price</th><th>Out Qty</th><th>Out Unit Price</th><th>Out Total</th><th>Date</th><th>Actions</th></tr></thead>
        <tbody>
          {records.map(r => (
            <tr key={r.id}>
              <td>{r.spare_part_id}</td>
              <td>{r.spare_part_name}</td>
              <td>{r.category}</td>
              <td>${r.current_unit_price}</td>
              <td>{r.stock_out_quantity}</td>
              <td>${r.stock_out_unit_price}</td>
              <td>${r.stock_out_total_price}</td>
              <td>{r.stock_out_date?.slice(0, 10)}</td>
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
