import { DepartmentModel } from "../models/departmentModel.js";

export const getAllDepartments = async (req, res) => {
  try {
    const departments = await DepartmentModel.findAll();

    if (departments.length === 0) {
      return res.status(404).json({
        status: "Failed",
        message: "No departments found",
      });
    }
    res.status(200).json({
      status: "Success",
      message: "Departments fetched successfully",
      data: departments,
    });
  } catch (error) {
    console.error("Error fetching departments:", error.message);
    res.status(500).json({
      status: "Failed",
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

export const createDepartments = async (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name || !description) {
      return res.status(404).json({
        status: "Failed",
        message: "Provide required fields (name, description)",
      });
    }

    const nameExist = await DepartmentModel.findByName(name);
    if (nameExist) {
      return res.status(409).json({
        status: "Failed",
        message: "Department Name already exists",
      });
    }
    const newDept = await DepartmentModel.create(name, description);
    res.status(201).json({
      status: "Success",
      message: "Department created successfully",
      data: newDept,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      status: "Failed",
      message: error.message,
    });
  }
};

export const getDepartmentsById = async (req, res) => {
  try {
    const { id } = req.params;
    if (isNaN(id)) {
      return res.status(400).json({
        status: "Failed",
        message: "Invalid department ID",
      });
    }
    const department = await DepartmentModel.findById(id);
    if (!department) {
      return res.status(404).json({
        status: "Failed",
        message: "Department not found",
      });
    }
    return res.status(200).json({
      status: "Success",
      message: "Department fetched successfully",
      data: department,
    });
  } catch (error) {
    console.error("Error fetching department by ID:", error);
    return res.status(500).json({
      status: "Failed",
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

export const getDepartmentsByName = async (req, res) => {
  try {
    const { name } = req.params;
    if (!name || typeof name !== "string") {
      return res.status(400).json({
        status: "Failed",
        message: "Invalid department name",
      });
    }
    const department = await DepartmentModel.findByName(name);
    if (!department) {
      return res.status(404).json({
        status: "Failed",
        message: `Department with name '${name}' not found`,
      });
    }
    return res.status(200).json({
      status: "Success",
      message: "Department fetched successfully",
      data: department,
    });
  } catch (error) {
    console.error("Error fetching department by name:", error);
    return res.status(500).json({
      status: "Failed",
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

export const updateDepartmentsById = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body;

    if (isNaN(id)) {
      return res.status(400).json({
        status: "Failed",
        message: "Invalid department ID",
      });
    }
    const existing = await DepartmentModel.findById(id);
    if (!existing) {
      return res.status(404).json({
        status: "Failed",
        message: `Department with ID ${id} not found`,
      });
    }
    const updateName = name || existing.name;
    const updateDescription = description || existing.description;

    const updatedDepartment = await DepartmentModel.updateById(
      id,
      updateName,
      updateDescription
    );
    return res.status(200).json({
      status: "Success",
      message: "Department updated successfully",
      data: updatedDepartment,
    });
  } catch (error) {
    console.error("Error updating department:", error);
    return res.status(500).json({
      status: "Failed",
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

export const deleteDepartmentsById = async (req, res) => {
  try {
    const { id } = req.params;
    if (isNaN(id)) {
      return res.status(400).json({
        status: "Failed",
        message: "Invalid department ID",
      });
    }
    const deleteDepartment = await DepartmentModel.deleteById(id);

    if (!deleteDepartment) {
      return res.status(404).json({
        status: "Failed",
        message: `Department with ID ${id} not found`,
      });
    }
    return res.status(200).json({
      status: "Success",
      message: "Department deleted successfully",
      data: deleteDepartment,
    });
  } catch (error) {
    console.error("Error deleting department:", error);
    return res.status(500).json({
      status: "Failed",
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

