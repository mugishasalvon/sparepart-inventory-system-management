import { useState, useEffect } from 'react';
import api from '../api';

const empty = { name: '', category: '', quantity: '', unit_price: '' };

export default function SpareParts() {
  const [parts, setParts] = useState([]);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);

  const load = () => api.get('/spare-parts').then(r => setParts(r.data));
  useEffect(() => { load(); }, []);

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async e => {
    e.preventDefault();
    console.log('Form submitted with data:', form);
    try {
      if (editId) {
        console.log('Updating spare part:', editId);
        await api.put(`/spare-parts/${editId}`, form);
        setEditId(null);
      } else {
        console.log('Creating new spare part');
        const response = await api.post('/spare-parts', form);
        console.log('Response:', response.data);
      }
      setForm(empty);
      load();
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Error: ' + (error.response?.data?.error || error.message));
    }
  };

  const edit = p => { setForm({ name: p.name, category: p.category, quantity: p.quantity, unit_price: p.unit_price }); setEditId(p.id); };
  const del = async id => { await api.delete(`/spare-parts/${id}`); load(); };

  return (
    <div>
      <h2>Spare Parts</h2>
      <form className="card-form" onSubmit={submit}>
        <input name="name" placeholder="Name" value={form.name} onChange={handle} required />
        <input name="category" placeholder="Category" value={form.category} onChange={handle} />
        <input name="quantity" type="number" placeholder="Quantity" value={form.quantity} onChange={handle} required />
        <input name="unit_price" type="number" step="0.01" placeholder="Unit Price" value={form.unit_price} onChange={handle} required />
        <button type="submit">{editId ? 'Update' : 'Add'}</button>
        {editId && <button type="button" onClick={() => { setEditId(null); setForm(empty); }}>Cancel</button>}
      </form>
      <table>
        <thead><tr><th>Name</th><th>Category</th><th>Quantity</th><th>Unit Price</th><th>Total Price</th><th>Actions</th></tr></thead>
        <tbody>
          {parts.map(p => (
            <tr key={p.id}>
              <td>{p.name}</td><td>{p.category}</td><td>{p.quantity}</td>
              <td>{p.unit_price}</td><td>{p.total_price}</td>
              <td>
                <button onClick={() => edit(p)}>Edit</button>
                <button className="del" onClick={() => del(p.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
