const appointmentService = require("../services/appointment.service");


// POST /appointments
const createAppointment = async (req, res) => {

    try {

        const appointment =
            await appointmentService.createAppointment(req.body);


        res.status(201).json({
            success: true,
            message: "Appointment created successfully",
            appointment
        });


    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }

};



// GET /appointments
const getAllAppointments = async (req, res) => {

    try {

        const appointments =
            await appointmentService.getAllAppointments();


        res.status(200).json({
            success: true,
            count: appointments.length,
            appointments
        });


    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};
// PATCH /appointments/:id/status
const updateAppointmentStatus = async (req, res) => {

    try {

        const { status } = req.body;


        const appointment =
            await appointmentService.updateAppointmentStatus(
                req.params.id,
                status
            );


        res.status(200).json({
            success: true,
            message: "Appointment status updated successfully",
            appointment
        });


    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }

};
// GET /appointments/doctor/:doctorId
const getDoctorAppointments = async (req, res) => {

    try {

        const appointments =
            await appointmentService.getDoctorAppointments(
                req.params.doctorId
            );


        res.status(200).json({

            success: true,

            count: appointments.length,

            appointments

        });


    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};
// GET /appointments/patient/:patientId
const getPatientAppointments = async (req, res) => {

    try {

        const appointments =
            await appointmentService.getPatientAppointments(
                req.params.patientId
            );


        res.status(200).json({

            success: true,

            count: appointments.length,

            appointments

        });


    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};
module.exports = {
    createAppointment,
    getAllAppointments,
    updateAppointmentStatus,
    getDoctorAppointments,
    getPatientAppointments
};