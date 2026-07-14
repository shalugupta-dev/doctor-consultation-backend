const express = require("express");
const router = express.Router();

const messageController = require("../controllers/message.controller");


// Send message
router.post("/", messageController.createMessage);


// Get messages of consultation
router.get(
    "/consultation/:id",
    messageController.getMessagesByConsultation
);


module.exports = router;