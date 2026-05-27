const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/dashboard', async (req, res) => {
  try {
    console.log('Dashboard endpoint called');
    
    // Stock In Stats
    const [stockInStats] = await db.query(`
      SELECT 
        COUNT(*) as total_stock_in_records,
        COALESCE(SUM(stock_in_quantity), 0) as total_stock_in_quantity,
        COUNT(DISTINCT spare_part_id) as unique_parts_stocked_in
      FROM stock_in
    `);
    console.log('Stock In Stats:', stockInStats[0]);

    // Stock Out Stats  
    const [stockOutStats] = await db.query(`
      SELECT 
        COUNT(*) as total_stock_out_records,
        COALESCE(SUM(stock_out_quantity), 0) as total_stock_out_quantity,
        COALESCE(SUM(stock_out_total_price), 0) as total_stock_out_value,
        COUNT(DISTINCT spare_part_id) as unique_parts_stocked_out
      FROM stock_out
    `);
    console.log('Stock Out Stats:', stockOutStats[0]);

    // Current Inventory
    const [inventoryStats] = await db.query(`
      SELECT 
        COUNT(*) as total_spare_parts,
        COALESCE(SUM(quantity), 0) as total_current_stock,
        COALESCE(SUM(total_price), 0) as total_inventory_value,
        COALESCE(AVG(unit_price), 0) as avg_unit_price
      FROM spare_part
    `);
    console.log('Inventory Stats:', inventoryStats[0]);

    // Recent Activity (last 30 days)
    const [recentActivity] = await db.query(`
      SELECT 
        (SELECT COUNT(*) FROM stock_in WHERE stock_in_date >= DATE_SUB(CURDATE(), INTERVAL 30 DAY)) as recent_stock_in,
        (SELECT COUNT(*) FROM stock_out WHERE stock_out_date >= DATE_SUB(CURDATE(), INTERVAL 30 DAY)) as recent_stock_out
    `);
    console.log('Recent Activity:', recentActivity[0]);

    // Low Stock Items (quantity < 10)
    const [lowStockCount] = await db.query(`
      SELECT COUNT(*) as low_stock_items FROM spare_part WHERE quantity < 10
    `);
    console.log('Low Stock Count:', lowStockCount[0]);

    const result = {
      stockIn: stockInStats[0] || { total_stock_in_records: 0, total_stock_in_quantity: 0, unique_parts_stocked_in: 0 },
      stockOut: stockOutStats[0] || { total_stock_out_records: 0, total_stock_out_quantity: 0, total_stock_out_value: 0, unique_parts_stocked_out: 0 },
      inventory: inventoryStats[0] || { total_spare_parts: 0, total_current_stock: 0, total_inventory_value: 0, avg_unit_price: 0 },
      recentActivity: recentActivity[0] || { recent_stock_in: 0, recent_stock_out: 0 },
      lowStock: lowStockCount[0]?.low_stock_items || 0
    };
    
    console.log('Final result:', result);
    res.json(result);
  } catch (error) {
    console.error('Dashboard error:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;