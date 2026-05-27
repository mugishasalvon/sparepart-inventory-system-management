const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/', async (req, res) => {
  const [rows] = await db.query('SELECT * FROM spare_part');
  res.json(rows);
});

router.post('/', async (req, res) => {
  console.log('POST /spare-parts received:', req.body);
  const { name, category, quantity, unit_price } = req.body;
  
  try {
    console.log('Inserting spare part...');
    // Insert spare part
    const [result] = await db.query(
      'INSERT INTO spare_part (name, category, quantity, unit_price) VALUES (?, ?, ?, ?)',
      [name, category, quantity, unit_price]
    );
    
    const sparePartId = result.insertId;
    console.log('Spare part created with ID:', sparePartId);
    
    // Auto-create stock-in record if quantity > 0
    if (quantity > 0) {
      console.log('Creating stock-in record for quantity:', quantity);
      await db.query(
        'INSERT INTO stock_in (spare_part_id, stock_in_quantity, stock_in_date) VALUES (?, ?, CURDATE())',
        [sparePartId, quantity]
      );
      console.log('Stock-in record created');
    }
    
    res.json({ id: sparePartId, message: 'Spare part created with auto stock-in' });
  } catch (error) {
    console.error('Error creating spare part:', error);
    res.status(500).json({ error: error.message });
  }
});

router.put('/:id', async (req, res) => {
  const { name, category, quantity, unit_price } = req.body;
  
  try {
    // Get current quantity
    const [current] = await db.query('SELECT quantity FROM spare_part WHERE id = ?', [req.params.id]);
    const oldQuantity = current[0]?.quantity || 0;
    const quantityDiff = quantity - oldQuantity;
    
    // Update spare part
    await db.query(
      'UPDATE spare_part SET name=?, category=?, quantity=?, unit_price=? WHERE id=?',
      [name, category, quantity, unit_price, req.params.id]
    );
    
    // Auto-create stock-in record if quantity increased
    if (quantityDiff > 0) {
      await db.query(
        'INSERT INTO stock_in (spare_part_id, stock_in_quantity, stock_in_date) VALUES (?, ?, CURDATE())',
        [req.params.id, quantityDiff]
      );
    }
    
    res.json({ message: 'Updated with auto stock-in' });
  } catch (error) {
    console.error('Error updating spare part:', error);
    res.status(500).json({ error: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  await db.query('DELETE FROM spare_part WHERE id=?', [req.params.id]);
  res.json({ message: 'Deleted' });
});

module.exports = router;
