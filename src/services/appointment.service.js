const prisma = require("../config/prisma");


// Create Appointment
const createAppointment = async (data) => {

    const { patientId, doctorId, date, time } = data;


    const patient = await prisma.user.findUnique({
        where: {
            id: Number(patientId)
        }
    });


    if (!patient) {
        throw new Error("Patient not found");
    }


    if (patient.role !== "PATIENT") {
        throw new Error("User is not a patient");
    }


    const doctor = await prisma.user.findUnique({
        where: {
            id: Number(doctorId)
        }
    });


    if (!doctor) {
        throw new Error("Doctor not found");
    }


    if (doctor.role !== "DOCTOR") {
        throw new Error("User is not a doctor");
    }


    return await prisma.appointment.create({
        data: {
            patientId: Number(patientId),
            doctorId: Number(doctorId),
            date,
            time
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



// Get all appointments
const getAllAppointments = async () => {

    return await prisma.appointment.findMany({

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
// Update Appointment Status
const updateAppointmentStatus = async (id, status) => {

    return await prisma.appointment.update({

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
// Get appointments by doctor ID
const getDoctorAppointments = async (doctorId) => {

    return await prisma.appointment.findMany({

        where: {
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
        },

        orderBy: {
            createdAt: "desc"
        }
    });

};
// Get appointments by patient ID
const getPatientAppointments = async (patientId) => {

    return await prisma.appointment.findMany({

        where: {
            patientId: Number(patientId)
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
        },

        orderBy: {
            createdAt: "desc"
        }

    });

};
module.exports = {
    createAppointment,
    getAllAppointments,
    updateAppointmentStatus,
    getDoctorAppointments,
    getPatientAppointments
};