// POST    /api-v1/auth/login
// POST    /api-v1/auth/register
// POST    /api-v1/auth/logout
// POST    /api-v1/auth/refresh-token
// GET     /api-v1/auth/me          (get current user)

import express from "express";
import {
  getProfile,
  login,
  logout,
  refreshToken,
  register,
} from "../controllers/authController.js";

const router = express.Router();

// POST /api-v1/auth/login
router.post("/register", register);

// POST /api-v1/auth/register
router.post("/login", login);

// POST /api-v1/auth/logout
router.post("/logout", logout);

// POST /api-v1/auth/refresh-token
router.post("/refresh-token", refreshToken);

// GET /api-v1/auth/me
router.get("/me", getProfile);

export default router;
