import bcrypt from "bcryptjs";
import { userModel } from "../models/userModel.js";
import { DepartmentModel } from "../models/departmentModel.js";
import jwt from "jsonwebtoken";
import {
  clearRefreshTokenCookie,
  getRefreshTokenFromCookie,
  setRefreshTokenCookie,
} from "../utils/tokenCookie.js";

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
    const existingUser = await userModel.findByEmailOrEmployeeId(
      email,
      employee_id
    );
    if (existingUser) {
      return res.status(400).json({
        status: "Failed",
        message: "Email or Employee ID already exists",
      });
    }
    if (department_id) {
      const department = await DepartmentModel.findById(department_id);
      if (!department) {
        return res.status(400).json({
          status: "Failed",
          message: `Department ID ${department_id} does not exist`,
        });
      }
    }
    let managerName = null;
    if (reporting_manager_id) {
      const manager = await userModel.findById(reporting_manager_id);
      if (!manager) {
        return res.status(400).json({
          status: "Failed",
          message: `Reporting Manager ID ${reporting_manager_id} does not exist`,
        });
      }
      // Optional: check if role === 'team_lead'
      if (manager.role.toLowerCase() === "team_lead") {
        managerName = `${manager.first_name} ${manager.last_name}`;
      }
    }

    const salt = await bcrypt.genSalt(10);
    const password_hash = await bcrypt.hash(password, salt);
    const newUser = await userModel.create({
      employee_id,
      email,
      first_name,
      last_name,
      password_hash,
      role,
      department_id,
      reporting_manager_id,
    });
    // Generate tokens immediately
    const payload = { id: newUser.id, role: newUser.role };
    const accessToken = jwt.sign(payload, process.env.ACCESS_TOKEN_SECRET, {
      expiresIn: process.env.ACCESS_TOKEN_EXPIRES,
    });
    const refreshToken = jwt.sign(payload, process.env.REFRESH_TOKEN_SECRET, {
      expiresIn: process.env.REFRESH_TOKEN_EXPIRES,
    });

    // Save refresh token in DB
    await userModel.saveRefreshToken(newUser.id, refreshToken);

    res.status(201).json({
      status: "Success",
      message: "User registered successfully",
      data: {
        ...newUser,
        team_lead_name: managerName,
        accessToken,
        refreshToken,
      },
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
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({
        status: "Failed",
        message: "Email and password required",
      });
    }
    const user = await userModel.findByEmailOrEmployeeId(email, null);
    if (!user) {
      return res.status(401).json({
        status: "Failed",
        message: "Invalid email or password",
      });
    }
    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.status(401).json({
        status: "Failed",
        message: "Invalid email or password",
      });
    }
    const payload = {
      id: user.id,
      role: user.role,
    };
    const accessToken = jwt.sign(payload, process.env.ACCESS_TOKEN_SECRET, {
      expiresIn: process.env.ACCESS_TOKEN_EXPIRES,
    });
    const refreshToken = jwt.sign(
      { id: user.id, role: user.role },
      process.env.REFRESH_TOKEN_SECRET,
      { expiresIn: process.env.REFRESH_TOKEN_EXPIRES }
    );

    // Save refresh token to database
    await userModel.saveRefreshToken(user.id, refreshToken);

    // Set refresh token in cookie
    setRefreshTokenCookie(res, refreshToken);
    res.status(200).json({
      status: "Success",
      message: "Login successful",
      data: { user, accessToken, refreshToken },
    });
  } catch (error) {
    console.error("Error logging in:", error.message);
    res.status(500).json({
      status: "Failed",
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

export const logout = async (req, res) => {
  const token = getRefreshTokenFromCookie(req); // Correct usage

  if (!token) {
    return res.status(400).json({
      message: "Refresh token required",
    });
  }

  try {
    const user = await userModel.findByRefreshToken(token);

    if (!user) {
      // Token not found in DB
      clearRefreshTokenCookie(res); // Clear cookie anyway
      return res.status(200).json({
        status: "Success",
        message: "Logged out successfully (no active session found)",
      });
    }

    // Remove token from DB
    const result = await userModel.removeRefreshToken(user.id);

    // Clear the cookie
    clearRefreshTokenCookie(res);

    res.status(200).json({
      status: "Success",
      message: "Logged out successfully",
    });
  } catch (error) {
    console.error("Logout error:", error);
    res.status(500).json({
      status: "Failed",
      message: "Internal Server Error",
    });
  }
};

export const refreshToken = async (req, res) => { 
  try {
    const token = getRefreshTokenFromCookie(req);
    if (!token) {
      return res
        .status(401)
        .json({ status: "Failed", message: "No refresh token found" });
    }

    let decoded;
    try {
      decoded = jwt.verify(token, process.env.REFRESH_TOKEN_SECRET);
    } catch (err) {
      return res.status(403).json({
        status: "Failed",
        message: "Invalid or expired refresh token",
      });
    }

    const userByToken = await userModel.findByRefreshToken(token);
    // Use the user from findByRefreshToken since it definitely has the token
    const user = userByToken;

    if (!user) {
      return res
        .status(403)
        .json({ status: "Failed", message: "Invalid refresh token" });
    }
    if (user.refresh_token !== token) {
      return res
        .status(403)
        .json({ status: "Failed", message: "Invalid refresh token" });
    }

    const newAccessToken = jwt.sign(
      { id: user.id, role: user.role },
      process.env.ACCESS_TOKEN_SECRET,
      { expiresIn: process.env.ACCESS_TOKEN_EXPIRES }
    );

    return res
      .status(200)
      .json({ status: "Success", accessToken: newAccessToken });
  } catch (error) {
    console.error("Error refreshing token:", error.message);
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
