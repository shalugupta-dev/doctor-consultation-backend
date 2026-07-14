const availabilityService = require("../services/availability.service");


// POST /availability
const createAvailability = async (req, res) => {

    try {

        const availability = await availabilityService.createAvailability(
            req.body
        );

        res.status(201).json({
            success: true,
            message: "Availability added successfully",
            availability
        });


    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }

};


// GET /availability/:doctorId
const getAvailabilityByDoctor = async (req, res) => {

    try {

        const availability =
            await availabilityService.getAvailabilityByDoctor(
                req.params.doctorId
            );


        res.status(200).json({
            success: true,
            count: availability.length,
            availability
        });


    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


module.exports = {
    createAvailability,
    getAvailabilityByDoctor
};