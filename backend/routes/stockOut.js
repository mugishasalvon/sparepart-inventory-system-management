const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/', async (req, res) => {
  const [rows] = await db.query(`
    SELECT so.*, sp.name AS spare_part_name, sp.category, sp.unit_price AS current_unit_price
    FROM stock_out so 
    JOIN spare_part sp ON so.spare_part_id = sp.id
    ORDER BY so.stock_out_date DESC
  `);
  res.json(rows);
});

router.post('/', async (req, res) => {
  const { spare_part_id, stock_out_quantity, stock_out_unit_price, stock_out_date } = req.body;
  const [result] = await db.query(
    'INSERT INTO stock_out (spare_part_id, stock_out_quantity, stock_out_unit_price, stock_out_date) VALUES (?, ?, ?, ?)',
    [spare_part_id, stock_out_quantity, stock_out_unit_price, stock_out_date]
  );
  await db.query('UPDATE spare_part SET quantity = quantity - ? WHERE id = ?', [stock_out_quantity, spare_part_id]);
  res.json({ id: result.insertId });
});

router.put('/:id', async (req, res) => {
  const { spare_part_id, stock_out_quantity, stock_out_unit_price, stock_out_date } = req.body;
  const [old] = await db.query('SELECT * FROM stock_out WHERE id=?', [req.params.id]);
  const diff = old[0].stock_out_quantity - stock_out_quantity;
  await db.query(
    'UPDATE stock_out SET spare_part_id=?, stock_out_quantity=?, stock_out_unit_price=?, stock_out_date=? WHERE id=?',
    [spare_part_id, stock_out_quantity, stock_out_unit_price, stock_out_date, req.params.id]
  );
  await db.query('UPDATE spare_part SET quantity = quantity + ? WHERE id = ?', [diff, spare_part_id]);
  res.json({ message: 'Updated' });
});

router.delete('/:id', async (req, res) => {
  const [old] = await db.query('SELECT * FROM stock_out WHERE id=?', [req.params.id]);
  await db.query('UPDATE spare_part SET quantity = quantity + ? WHERE id = ?', [old[0].stock_out_quantity, old[0].spare_part_id]);
  await db.query('DELETE FROM stock_out WHERE id=?', [req.params.id]);
  res.json({ message: 'Deleted' });
});

module.exports = router;
