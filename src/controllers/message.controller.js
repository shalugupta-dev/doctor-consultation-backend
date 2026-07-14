const messageService = require("../services/message.service");


// POST /messages
const createMessage = async (req, res) => {
    try {

        const message = await messageService.createMessage(req.body);

        res.status(201).json({
            success: true,
            message: "Message sent successfully",
            data: message
        });

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }
};


// GET /consultations/:id/messages
const getMessagesByConsultation = async (req, res) => {
    try {

        const messages = await messageService.getMessagesByConsultation(
            req.params.id
        );

        res.status(200).json({
            success: true,
            count: messages.length,
            messages
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};


module.exports = {
    createMessage,
    getMessagesByConsultation
};