const express = require("express");
const router = express.Router();

const consultationController = require("../controllers/consultation.controller");

// Create Consultation
router.post("/", consultationController.createConsultation);
// Get all consultations
router.get("/", consultationController.getAllConsultations);
// Get consultation by ID
router.get("/:id", consultationController.getConsultationById);
// Update consultation status
router.patch("/:id/status", consultationController.updateConsultationStatus);
module.exports = router;