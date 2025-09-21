import pool from "../config/db.js";

export const createTables = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS departments (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        description TEXT,
        created_at TIMESTAMP DEFAULT NOW()
      );
    `);
    console.log("Departments table created");

    await pool.query(
      `
      CREATE TABLE IF NOT EXISTS users(
        id SERIAL PRIMARY KEY,
        employee_id VARCHAR(20) UNIQUE,
        email VARCHAR(255) UNIQUE NOT NULL,
        first_name VARCHAR(80),
        last_name VARCHAR(80),
        password_hash VARCHAR(255) NOT NULL,
        role VARCHAR(20) NOT NULL CHECK (role IN ('employee', 'manager', 'Team_lead')),
        department_id INT REFERENCES departments(id) ON DELETE SET NULL,
        reporting_manager_id INT REFERENCES users(id) ON DELETE SET NULL,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW(),
        is_active BOOLEAN DEFAULT true
      );
      `
    );
  } catch (error) {
    console.log("Error creating tables:", error);
  }
};
