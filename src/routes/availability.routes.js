const express = require("express");
const router = express.Router();

const availabilityController = require("../controllers/availability.controller");


// Add availability
router.post("/", availabilityController.createAvailability);


// Get doctor availability
router.get(
    "/doctor/:doctorId",
    availabilityController.getAvailabilityByDoctor
);


module.exports = router;