const { pool } = require('../config/db');

function mapImageRow(row) {
  if (!row) return null;
  return {
    id: row.id,
    image_name: row.image_name,
    original_name: row.original_name,
    stored_name: row.stored_name,
    file_path: row.file_path,
    file_type: row.file_type,
    file_size: row.file_size,
    uploaded_at: row.uploaded_at,
    url: `/uploads/${row.stored_name}`,
    download_url: `/api/images/${row.id}/download`,
  };
}

async function findAll() {
  const [rows] = await pool.execute(
    `SELECT id, image_name, original_name, stored_name, file_path, file_type, file_size, uploaded_at
     FROM images
     ORDER BY uploaded_at DESC, id DESC`
  );
  return rows.map(mapImageRow);
}

async function findById(id) {
  const [rows] = await pool.execute(
    `SELECT id, image_name, original_name, stored_name, file_path, file_type, file_size, uploaded_at
     FROM images
     WHERE id = ?`,
    [id]
  );
  return mapImageRow(rows[0]);
}

async function create(data) {
  const [result] = await pool.execute(
    `INSERT INTO images (image_name, original_name, stored_name, file_path, file_type, file_size)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [
      data.image_name,
      data.original_name,
      data.stored_name,
      data.file_path,
      data.file_type,
      data.file_size,
    ]
  );
  return findById(result.insertId);
}

async function remove(id) {
  const [result] = await pool.execute('DELETE FROM images WHERE id = ?', [id]);
  return result.affectedRows > 0;
}

module.exports = { findAll, findById, create, remove };
