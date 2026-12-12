
const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema(
  {
    doctorName: {
      type: String,
      required: true
    },
    appointmentDate: {
      type: Date,
      required: true
    },
    appointmentTime: {
      type: String,
      required: true
    },
    reason: {
      type: String,
      required: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Appointment", appointmentSchema);
