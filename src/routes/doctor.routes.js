const express = require("express");
const router = express.Router();

const doctorController = require("../controllers/doctor.controller");
const authMiddleware = require("../middleware/auth.middleware");
const authorize = require("../middleware/role.middleware");

// Only doctors can create profile
router.post(
    "/",
    authMiddleware,
    authorize("DOCTOR"),
    doctorController.createDoctor
);

// Public
router.get("/", doctorController.getAllDoctors);
router.get("/:id", doctorController.getDoctorById);
module.exports = router;