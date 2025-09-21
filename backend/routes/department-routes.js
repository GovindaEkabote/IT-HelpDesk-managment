import express from "express";
import {
  createDepartments,
  deleteDepartmentsById,
  getAllDepartments,
  getDepartmentsById,
  getDepartmentsByName,
  updateDepartmentsById,
} from "../controllers/departmentController.js";
import { authorizeRole } from "../middlewares/authorizeRole.js";

const router = express.Router();

// GET /api-v1/departments
router.get("/", getAllDepartments);

// POST /api-v1/departments
router.post("/new", authorizeRole(["Team_lead"]), createDepartments);

// GET /api-v1/departments/:id
router.get("/:id", getDepartmentsById);

// GET /api-v1/departments/:id
router.get("/name/:name", getDepartmentsByName);

// PUT /api-v1/departments/:id
router.put("/:id", authorizeRole(["Team_lead"]), updateDepartmentsById);

// DELETE /api-v1/departments/:id
router.delete("/:id", authorizeRole(["Team_lead"]), deleteDepartmentsById);

export default router;
