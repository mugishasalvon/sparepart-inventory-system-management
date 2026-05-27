const bcrypt = require('bcryptjs');
const db = require('./db');

async function seed() {
  const hash = await bcrypt.hash('phionah', 10);
  await db.query(
    'INSERT INTO users (username, password) VALUES (?, ?) ON DUPLICATE KEY UPDATE password = ?',
    ['phionah', hash, hash]
  );
  console.log('User phionah seeded successfully');
  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });
