const express = require("express");
const router = express.Router();

const appointmentController = require("../controllers/appointment.controller");
const authMiddleware = require("../middleware/auth.middleware");
const authorize = require("../middleware/role.middleware");


// Create Appointment
// Patient creates appointment
router.post(
    "/",
    authMiddleware,
    authorize("PATIENT"),
    appointmentController.createAppointment
);

// Admin/Doctor/Patient (depending on your project needs)
router.get(
    "/",
    authMiddleware,
    appointmentController.getAllAppointments
);

// Only doctor updates status
router.patch(
    "/:id/status",
    authMiddleware,
    authorize("DOCTOR"),
    appointmentController.updateAppointmentStatus
);

// Doctor history
router.get(
    "/doctor/:doctorId",
    authMiddleware,
    authorize("DOCTOR"),
    appointmentController.getDoctorAppointments
);

// Patient history
router.get(
    "/patient/:patientId",
    authMiddleware,
    authorize("PATIENT"),
    appointmentController.getPatientAppointments
);
module.exports = router;