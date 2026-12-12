
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Pregnancy = require("./models/Pregnancy");
const Appointment = require("./models/Appointment");
const authRoutes = require("./routes/authRoutes");
const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected successfully"))
  .catch((error) => console.log("MongoDB error:", error.message));

// Test route
app.get("/", (req, res) => {
  res.send("PregnancyCare backend is running!");
});

// Get pregnancy data
app.get("/api/pregnancy", async (req, res) => {
  try {
    const pregnancy = await Pregnancy.findOne();
    res.json(pregnancy);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Save pregnancy data
app.put("/api/pregnancy", async (req, res) => {
  try {
    const { lmpDate } = req.body;

    if (!lmpDate || isNaN(Date.parse(lmpDate))) {
      return res.status(400).json({
        message: "Please enter a valid LMP date"
      });
    }

    const pregnancy = await Pregnancy.findOneAndUpdate(
      {},
      { lmpDate: new Date(lmpDate) },
      { new: true, upsert: true, runValidators: true }
    );

    res.json(pregnancy);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all appointments
app.get("/api/appointments", async (req, res) => {
  try {
    const appointments = await Appointment.find().sort({
      appointmentDate: 1
    });
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add an appointment
app.post("/api/appointments", async (req, res) => {
  try {
    const appointment = new Appointment(req.body);
    const savedAppointment = await appointment.save();
    res.status(201).json(savedAppointment);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Edit an appointment
app.put("/api/appointments/:id", async (req, res) => {
  try {
    const updatedAppointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedAppointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    res.json(updatedAppointment);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete an appointment
app.delete("/api/appointments/:id", async (req, res) => {
  try {
    const deletedAppointment = await Appointment.findByIdAndDelete(
      req.params.id
    );

    if (!deletedAppointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    res.json({ message: "Appointment deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

const PORT = process.env.PORT || 5000;


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
