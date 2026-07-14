const prisma = require("../config/prisma");

// Create Consultation
const createConsultation = async (patientId, doctorId) => {

    // Check patient
    const patient = await prisma.user.findUnique({
        where: {
            id: Number(patientId)
        }
    });

    if (!patient) {
        throw new Error("Patient not found");
    }

    if (patient.role !== "PATIENT") {
        throw new Error("Only patients can create consultations");
    }

    // Check doctor
    const doctor = await prisma.user.findUnique({
        where: {
            id: Number(doctorId)
        }
    });

    if (!doctor) {
        throw new Error("Doctor not found");
    }

    if (doctor.role !== "DOCTOR") {
        throw new Error("Selected user is not a doctor");
    }

    // Create consultation
    return await prisma.consultation.create({
        data: {
            patientId: Number(patientId),
            doctorId: Number(doctorId)
        },
        include: {
            patient: {
                select: {
                    id: true,
                    name: true,
                    email: true
                }
            },
            doctor: {
                select: {
                    id: true,
                    name: true,
                    email: true
                }
            }
        }
    });
};

// Get all consultations
const getAllConsultations = async () => {
    return await prisma.consultation.findMany({
        include: {
            patient: {
                select: {
                    id: true,
                    name: true,
                    email: true
                }
            },
            doctor: {
                select: {
                    id: true,
                    name: true,
                    email: true
                }
            }
        },
        orderBy: {
            createdAt: "desc"
        }
    });
};
// GET /consultations/:id
// Get consultation by ID
const getConsultationById = async (id) => {
    return await prisma.consultation.findUnique({
        where: {
            id: Number(id)
        },
        include: {
            patient: {
                select: {
                    id: true,
                    name: true,
                    email: true
                }
            },
            doctor: {
                select: {
                    id: true,
                    name: true,
                    email: true
                }
            }
        }
    });
};
// Update consultation status
const updateConsultationStatus = async (id, status) => {

    const consultation = await prisma.consultation.findUnique({
        where: {
            id: Number(id)
        }
    });

    if (!consultation) {
        throw new Error("Consultation not found");
    }

    return await prisma.consultation.update({
        where: {
            id: Number(id)
        },
        data: {
            status
        },
        include: {
            patient: {
                select: {
                    id: true,
                    name: true,
                    email: true
                }
            },
            doctor: {
                select: {
                    id: true,
                    name: true,
                    email: true
                }
            }
        }
    });
};
module.exports = {
    createConsultation,
    getAllConsultations,
    getConsultationById,
    updateConsultationStatus
};