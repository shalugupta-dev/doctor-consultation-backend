const consultationService = require("../services/consultation.service");

// POST /consultations
const createConsultation = async (req, res) => {
    try {
        const { patientId, doctorId } = req.body;

        const consultation = await consultationService.createConsultation(
            patientId,
            doctorId
        );

        res.status(201).json({
            success: true,
            message: "Consultation created successfully",
            consultation
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// GET /consultations
const getAllConsultations = async (req, res) => {
    try {
        const consultations = await consultationService.getAllConsultations();

        res.status(200).json({
            success: true,
            count: consultations.length,
            consultations
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// GET /consultations/:id
const getConsultationById = async (req, res) => {
    try {
        const consultation = await consultationService.getConsultationById(
            req.params.id
        );

        if (!consultation) {
            return res.status(404).json({
                success: false,
                message: "Consultation not found"
            });
        }

        res.status(200).json({
            success: true,
            consultation
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
// PATCH /consultations/:id/status
const updateConsultationStatus = async (req, res) => {
    try {
        const { status } = req.body;

        const consultation = await consultationService.updateConsultationStatus(
            req.params.id,
            status
        );

        res.status(200).json({
            success: true,
            message: "Consultation status updated successfully",
            consultation
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};
module.exports = {
    createConsultation,
    getAllConsultations,
    getConsultationById,
    updateConsultationStatus
};