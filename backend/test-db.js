const db = require('./db');

async function testConnection() {
  try {
    console.log('Testing database connection...');
    
    // Test basic connection
    const [result] = await db.query('SELECT 1 as test');
    console.log('✅ Database connection successful:', result);
    
    // Check if tables exist
    const [tables] = await db.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'spare_parts_db'
    `);
    console.log('📋 Available tables:', tables.map(t => t.table_name || t.TABLE_NAME));
    
    // Test each table
    const tableNames = ['users', 'spare_part', 'stock_in', 'stock_out'];
    for (const table of tableNames) {
      try {
        const [count] = await db.query(`SELECT COUNT(*) as count FROM ${table}`);
        console.log(`✅ Table ${table}: ${count[0].count || count[0].COUNT} records`);
      } catch (err) {
        console.log(`❌ Table ${table}: ${err.message}`);
      }
    }
    
  } catch (error) {
    console.error('❌ Database test failed:', error.message);
  }
  
  process.exit(0);
}

testConnection();