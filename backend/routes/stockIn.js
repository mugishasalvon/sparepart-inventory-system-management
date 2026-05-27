const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/', async (req, res) => {
  const [rows] = await db.query(`
    SELECT si.*, sp.name AS spare_part_name, sp.category, sp.unit_price 
    FROM stock_in si 
    JOIN spare_part sp ON si.spare_part_id = sp.id
    ORDER BY si.stock_in_date DESC
  `);
  res.json(rows);
});

router.post('/', async (req, res) => {
  const { spare_part_id, stock_in_quantity, stock_in_date } = req.body;
  const [result] = await db.query(
    'INSERT INTO stock_in (spare_part_id, stock_in_quantity, stock_in_date) VALUES (?, ?, ?)',
    [spare_part_id, stock_in_quantity, stock_in_date]
  );
  await db.query('UPDATE spare_part SET quantity = quantity + ? WHERE id = ?', [stock_in_quantity, spare_part_id]);
  res.json({ id: result.insertId });
});

router.put('/:id', async (req, res) => {
  const { spare_part_id, stock_in_quantity, stock_in_date } = req.body;
  const [old] = await db.query('SELECT * FROM stock_in WHERE id=?', [req.params.id]);
  const diff = stock_in_quantity - old[0].stock_in_quantity;
  await db.query(
    'UPDATE stock_in SET spare_part_id=?, stock_in_quantity=?, stock_in_date=? WHERE id=?',
    [spare_part_id, stock_in_quantity, stock_in_date, req.params.id]
  );
  await db.query('UPDATE spare_part SET quantity = quantity + ? WHERE id = ?', [diff, spare_part_id]);
  res.json({ message: 'Updated' });
});

router.delete('/:id', async (req, res) => {
  const [old] = await db.query('SELECT * FROM stock_in WHERE id=?', [req.params.id]);
  await db.query('UPDATE spare_part SET quantity = quantity - ? WHERE id = ?', [old[0].stock_in_quantity, old[0].spare_part_id]);
  await db.query('DELETE FROM stock_in WHERE id=?', [req.params.id]);
  res.json({ message: 'Deleted' });
});

module.exports = router;
