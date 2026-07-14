const prisma = require("../config/prisma");


// Add availability
const createAvailability = async (data) => {

    const { doctorId, day, startTime, endTime } = data;


    const doctor = await prisma.doctor.findUnique({
        where: {
            id: Number(doctorId)
        }
    });


    if (!doctor) {
        throw new Error("Doctor not found");
    }


    return await prisma.availability.create({
        data: {
            doctorId: Number(doctorId),
            day,
            startTime,
            endTime
        }
    });
};


// Get doctor availability
const getAvailabilityByDoctor = async (doctorId) => {

    return await prisma.availability.findMany({
        where: {
            doctorId: Number(doctorId)
        },
        orderBy: {
            id: "asc"
        }
    });

};


module.exports = {
    createAvailability,
    getAvailabilityByDoctor
};