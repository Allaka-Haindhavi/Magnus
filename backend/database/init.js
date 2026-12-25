const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

async function initDatabase({ seed = true } = {}) {
  const host = process.env.DB_HOST || '127.0.0.1';
  const port = Number(process.env.DB_PORT) || 3306;
  const user = process.env.DB_USER || 'root';
  const password = process.env.DB_PASSWORD || '';
  const database = process.env.DB_NAME || 'magnus_db';
  if (!/^[a-zA-Z0-9_]+$/.test(database)) {
    throw new Error('Invalid DB_NAME. Use only letters, numbers, and underscores.');
  }

  const connection = await mysql.createConnection({
    host,
    port,
    user,
    password,
    multipleStatements: true,
  });

  try {
    const schemaPath = path.join(__dirname, 'schema.sql');
    let schemaSql = fs.readFileSync(schemaPath, 'utf8');
    if (database !== 'magnus_db') {
      schemaSql = schemaSql.replace(/magnus_db/g, database);
    }
    await connection.query(schemaSql);
    console.log(`Database schema ready (${database}).`);

    if (seed) {
      const [rows] = await connection.query(
        `SELECT COUNT(*) AS count FROM \`${database}\`.employees`
      );
      if (Number(rows[0].count) === 0) {
        const seedPath = path.join(__dirname, 'seed.sql');
        let seedSql = fs.readFileSync(seedPath, 'utf8');
        if (database !== 'magnus_db') {
          seedSql = seedSql.replace(/magnus_db/g, database);
        }
        await connection.query(seedSql);
        console.log('Seeded initial employee records.');
      } else {
        console.log(`Employees table already has ${rows[0].count} record(s); skipping seed.`);
      }
    }
  } finally {
    await connection.end();
  }
}

if (require.main === module) {
  initDatabase({ seed: true })
    .then(() => {
      console.log('Database initialization completed successfully.');
      process.exit(0);
    })
    .catch((err) => {
      console.error('Database initialization failed:', err.message);
      process.exit(1);
    });
}

module.exports = { initDatabase };
