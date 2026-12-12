
const mongoose = require("mongoose");

const pregnancySchema = new mongoose.Schema({
  lmpDate: {
    type: Date,
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model(
  "Pregnancy",
  pregnancySchema
);
