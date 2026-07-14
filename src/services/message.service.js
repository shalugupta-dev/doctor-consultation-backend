const prisma = require("../config/prisma");

// Create Message
const createMessage = async (data) => {

    const { consultationId, senderId, message } = data;

    const consultation = await prisma.consultation.findUnique({
        where: {
            id: Number(consultationId)
        }
    });

    if (!consultation) {
        throw new Error("Consultation not found");
    }

    return await prisma.message.create({
        data: {
            consultationId: Number(consultationId),
            senderId: Number(senderId),
            message
        },
        include: {
            sender: {
                select: {
                    id: true,
                    name: true,
                    email: true
                }
            }
        }
    });
};


// Get messages by consultation
const getMessagesByConsultation = async (consultationId) => {

    return await prisma.message.findMany({
        where: {
            consultationId: Number(consultationId)
        },
        include: {
            sender: {
                select: {
                    id: true,
                    name: true,
                    email: true
                }
            }
        },
        orderBy: {
            createdAt: "asc"
        }
    });

};


module.exports = {
    createMessage,
    getMessagesByConsultation
};