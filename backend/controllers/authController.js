import bcrypt from "bcryptjs";
import { createUser } from "../models/userModel.js";

export const register = async (req, res) => {
  try {
    const {
      employee_id,
      email,
      first_name,
      last_name,
      password,
      role,
      department_id,
      reporting_manager_id,
    } = req.body;

    if (!email || !password || !role || !employee_id) {
      return res.status(400).json({
        status: "Failed",
        message: "Employee ID, Email, and Password are required",
      });
    }
    const existingUser = await findByEmailOrEmployeeId(email, employee_id);
    if (existingUser) {
      return res.status(400).json({
        status: "Failed",
        message: "Email or Employee ID already exists",
      });
    }
    const salt = await bcrypt.genSalt(10);
    const password_hash = await bcrypt.hash(password, salt);
    const newUser = await createUser({
      employee_id,
      email,
      first_name,
      last_name,
      password_hash,
      role,
      department_id,
      reporting_manager_id,
    });
    res.status(201).json({
      status: "Success",
      message: "User registered successfully",
      data: newUser,
    });
  } catch (error) {
    console.error("Error registering user:", error.message);
    res.status(500).json({
      status: "Failed",
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

export const login = async (req, res) => {
  try {
  } catch (error) {
    console.error("Error fetching departments:", error.message);
    res.status(500).json({
      status: "Failed",
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

export const logout = async (req, res) => {
  try {
  } catch (error) {
    console.error("Error fetching departments:", error.message);
    res.status(500).json({
      status: "Failed",
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

export const refreshToken = async (req, res) => {
  try {
  } catch (error) {
    console.error("Error fetching departments:", error.message);
    res.status(500).json({
      status: "Failed",
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

export const getProfile = async (req, res) => {
  try {
  } catch (error) {
    console.error("Error fetching departments:", error.message);
    res.status(500).json({
      status: "Failed",
      message: "Internal Server Error",
      error: error.message,
    });
  }
};
