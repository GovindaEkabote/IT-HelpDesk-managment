import pool from "../config/db.js";

export const userModel = {
  // Find user by email or employee_id
  async findByEmailOrEmployeeId(email, employee_id) {
    const result = await pool.query(
      "SELECT * FROM users WHERE email = $1 OR employee_id = $2 LIMIT 1",
      [email, employee_id]
    );
    return result.rows[0]; // returns user if found
  },

  async findById(id) {
    const result = await pool.query(
      "SELECT id, employee_id, email, first_name, last_name, role, department_id, reporting_manager_id, created_at FROM users WHERE id = $1",
      [id]
    );
    return result.rows[0];
  },

  async create(userData) {
    const {
      employee_id,
      email,
      first_name,
      last_name,
      password_hash,
      role,
      department_id,
      reporting_manager_id,
    } = userData;

    const query = `
      INSERT INTO users 
        (employee_id, email, first_name, last_name, password_hash, role, department_id, reporting_manager_id)
      VALUES 
        ($1, $2, $3, $4, $5, $6, $7, $8)
      RETURNING id, employee_id, email, first_name, last_name, role, department_id, reporting_manager_id, created_at;
    `;
    const values = [
      employee_id,
      email,
      first_name,
      last_name,
      password_hash,
      role,
      department_id,
      reporting_manager_id,
    ];

    const result = await pool.query(query, values);
    return result.rows[0];
  },
  async saveRefreshToken(userId, refreshToken) {
    await pool.query("UPDATE users SET refresh_token = $1 WHERE id = $2", [
      refreshToken,
      userId,
    ]);
  },

  async removeRefreshToken(userId) {
    await pool.query("UPDATE users SET refresh_token = NULL WHERE id = $1", [
      userId,
    ]);
  },

  async findByRefreshToken(refreshToken) {
    const result = await pool.query(
      "SELECT * FROM users WHERE refresh_token = $1 LIMIT 1",
      [refreshToken]
    );
    return result.rows[0];
  },

  async findAll() {
    const result = await pool.query(
      "SELECT id, employee_id, email, first_name, last_name, role, department_id, reporting_manager_id, created_at FROM users ORDER BY id DESC"
    );
    return result.rows;
  },
};
