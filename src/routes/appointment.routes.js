const express = require("express");
const router = express.Router();

const appointmentController = require("../controllers/appointment.controller");


// Create Appointment
router.post(
    "/",
    appointmentController.createAppointment
);


// Get all appointments
router.get(
    "/",
    appointmentController.getAllAppointments
);
// Update appointment status
router.patch(
    "/:id/status",
    appointmentController.updateAppointmentStatus
);
// Get doctor appointments
router.get(
    "/doctor/:doctorId",
    appointmentController.getDoctorAppointments
);
// Get patient appointments
router.get(
    "/patient/:patientId",
    appointmentController.getPatientAppointments
);
module.exports = router;