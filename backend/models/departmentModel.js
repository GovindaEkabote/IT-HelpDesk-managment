import pool from "../config/db.js";

export const DepartmentModel = {
  async findByName(name) {
    const result = await pool.query(
      "SELECT * from departments where name = $1",
      [name]
    );
    return result.rows[0];
  },

  async findById(id) {
    const result = await pool.query("SELECT * from departments where id = $1", [
      id,
    ]);
    return result.rows[0];
  },

  async create(name, description) {
    const result = await pool.query(
      "INSERT INTO departments (name, description) VALUES ($1, $2) RETURNING * ",
      [name, description]
    );
    return result.rows[0];
  },

  async findAll() {
    const result = await pool.query(
      "SELECT * FROM departments ORDER BY id DESC"
    );
    return result.rows;
  },

  async updateById(id, name, description) {
    const result = await pool.query(
      `UPDATE departments 
     SET name = $1, description = $2, updated_at = NOW()
     WHERE id = $3 RETURNING *`,
      [name, description, id] // ✅ parameters go here
    );
    return result.rows[0];
  },

  async deleteById(id) {
    const result = await pool.query(
      "DELETE FROM departments WHERE id = $1 RETURNING *",
      [id]
    );
    return result.rows[0];
  },
};
