const prisma = require("../config/prisma");

// Get all doctors
const getAllDoctors = async () => {
    return await prisma.doctor.findMany({
        include: {
            user: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                    role: true
                }
            }
        }
    });
};

// Get doctor by ID
const getDoctorById = async (id) => {
    return await prisma.doctor.findUnique({
        where: {
            id: Number(id)
        },
        include: {
            user: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                    role: true
                }
            }
        }
    });
};
// Create Doctor Profile
const createDoctor = async (data) => {
    const { userId, specialization, experience } = data;

    // Check if user exists
    const user = await prisma.user.findUnique({
        where: {
            id: Number(userId)
        }
    });

    if (!user) {
        throw new Error("User not found");
    }

    // Check role
    if (user.role !== "DOCTOR") {
        throw new Error("Selected user is not a doctor");
    }

    // Check duplicate profile
    const existingDoctor = await prisma.doctor.findUnique({
        where: {
            userId: Number(userId)
        }
    });

    if (existingDoctor) {
        throw new Error("Doctor profile already exists");
    }

    // Create doctor profile
    return await prisma.doctor.create({
        data: {
            userId: Number(userId),
            specialization,
            experience: Number(experience)
        },
       include: {
    user: {
        select: {
            id: true,
            name: true,
            email: true,
            role: true,
            createdAt: true
        }
    }
}
    });
};
module.exports = {
    createDoctor,
    getAllDoctors,
    getDoctorById
};