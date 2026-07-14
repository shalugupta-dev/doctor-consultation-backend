require("dotenv").config();
const doctorRoutes = require("./routes/doctor.routes");
const consultationRoutes = require("./routes/consultation.routes");
const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth.routes");
const userRoutes = require("./routes/user.routes");
const messageRoutes = require("./routes/message.routes");
const availabilityRoutes = require("./routes/availability.routes");
const appointmentRoutes = require("./routes/appointment.routes");


const app = express();


app.use(cors());
app.use(express.json());


app.use("/auth", authRoutes);

app.use("/", userRoutes);
app.use("/doctors", doctorRoutes);
app.use("/consultations", consultationRoutes);
app.use("/messages", messageRoutes);
app.use("/availability", availabilityRoutes);
app.use("/appointments", appointmentRoutes);
app.get("/", (req,res)=>{
    res.json({
        message:"Doctor Consultation API Running"
    });
});


const PORT = process.env.PORT || 5000;


app.listen(PORT,()=>{
    console.log(`Server running on port ${PORT}`);
});