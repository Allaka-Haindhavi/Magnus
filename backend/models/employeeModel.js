const { pool } = require('../config/db');

const SORT_COLUMN_MAP = {
  id: 'id',
  first_name: 'first_name',
  last_name: 'last_name',
  email: 'email',
  mobile_number: 'mobile_number',
  date_of_birth: 'date_of_birth',
  gender: 'gender',
  country: 'country',
  city: 'city',
  created_at: 'created_at',
};

function parseSkills(skillsValue) {
  if (!skillsValue) return [];
  if (Array.isArray(skillsValue)) return skillsValue;
  if (typeof skillsValue === 'string') {
    try {
      const parsed = JSON.parse(skillsValue);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return skillsValue
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
    }
  }
  return [];
}

function mapEmployeeRow(row) {
  if (!row) return null;
  return {
    id: row.id,
    first_name: row.first_name,
    last_name: row.last_name,
    email: row.email,
    mobile_number: row.mobile_number,
    date_of_birth: row.date_of_birth || '',
    gender: row.gender,
    address: row.address || '',
    country: row.country || '',
    city: row.city || '',
    is_other_city: Boolean(row.is_other_city),
    skills: parseSkills(row.skills),
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

async function findAll({ name = '', mobile = '', sortBy = 'id', sortOrder = 'desc' } = {}) {
  const conditions = [];
  const params = [];

  if (name && name.trim()) {
    const pattern = `%${name.trim()}%`;
    conditions.push("(first_name LIKE ? OR last_name LIKE ? OR CONCAT(first_name, ' ', last_name) LIKE ?)");
    params.push(pattern, pattern, pattern);
  }

  if (mobile && mobile.trim()) {
    conditions.push('mobile_number LIKE ?');
    params.push(`%${mobile.trim()}%`);
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
  const safeColumn = SORT_COLUMN_MAP[sortBy] || 'id';
  const safeOrder = String(sortOrder).toLowerCase() === 'asc' ? 'ASC' : 'DESC';

  const sql = `
    SELECT id, first_name, last_name, email, mobile_number, date_of_birth,
           gender, address, country, city, is_other_city, skills, created_at, updated_at
    FROM employees
    ${whereClause}
    ORDER BY ${safeColumn} ${safeOrder}
  `;

  const [rows] = await pool.execute(sql, params);
  return rows.map(mapEmployeeRow);
}

async function findById(id) {
  const [rows] = await pool.execute(
    `SELECT id, first_name, last_name, email, mobile_number, date_of_birth,
            gender, address, country, city, is_other_city, skills, created_at, updated_at
     FROM employees
     WHERE id = ?`,
    [id]
  );
  return mapEmployeeRow(rows[0]);
}

async function findByEmail(email, excludeId = null) {
  if (excludeId) {
    const [rows] = await pool.execute(
      'SELECT id FROM employees WHERE email = ? AND id != ? LIMIT 1',
      [email, excludeId]
    );
    return rows[0] || null;
  }
  const [rows] = await pool.execute(
    'SELECT id FROM employees WHERE email = ? LIMIT 1',
    [email]
  );
  return rows[0] || null;
}

async function create(data) {
  const [result] = await pool.execute(
    `INSERT INTO employees
      (first_name, last_name, email, mobile_number, date_of_birth, gender, address, country, city, is_other_city, skills)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      data.first_name,
      data.last_name,
      data.email,
      data.mobile_number,
      data.date_of_birth || null,
      data.gender || 'Male',
      data.address || null,
      data.country || null,
      data.city || null,
      data.is_other_city ? 1 : 0,
      JSON.stringify(data.skills || []),
    ]
  );
  return findById(result.insertId);
}

async function update(id, data) {
  await pool.execute(
    `UPDATE employees
     SET first_name = ?,
         last_name = ?,
         email = ?,
         mobile_number = ?,
         date_of_birth = ?,
         gender = ?,
         address = ?,
         country = ?,
         city = ?,
         is_other_city = ?,
         skills = ?
     WHERE id = ?`,
    [
      data.first_name,
      data.last_name,
      data.email,
      data.mobile_number,
      data.date_of_birth || null,
      data.gender || 'Male',
      data.address || null,
      data.country || null,
      data.city || null,
      data.is_other_city ? 1 : 0,
      JSON.stringify(data.skills || []),
      id,
    ]
  );
  return findById(id);
}

async function remove(id) {
  const [result] = await pool.execute('DELETE FROM employees WHERE id = ?', [id]);
  return result.affectedRows > 0;
}

module.exports = { findAll, findById, findByEmail, create, update, remove };
