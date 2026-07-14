const express = require("express");
const router = express.Router();

const doctorController = require("../controllers/doctor.controller");

// Create Doctor Profile
router.post("/", doctorController.createDoctor);

// Get all doctors
router.get("/", doctorController.getAllDoctors);

// Get doctor by ID
router.get("/:id", doctorController.getDoctorById);

module.exports = router;