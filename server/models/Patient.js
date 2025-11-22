// server/models/Patient.js
const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema(
  {
    mrn: { type: String, required: true, unique: true }, // Medical Record Number
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    gender: { type: String, enum: ["Male", "Female", "Other"], required: true },
    age: { type: Number },
    phone: { type: String },
    email: { type: String },
    bloodGroup: { type: String },           // A+, B-, etc.
    patientProblem: { type: String },       // Main complaint / diagnosis
    status: { type: String, enum: ["Active", "Inactive"], default: "Active" },
    lastVisit: { type: Date }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Patient", patientSchema);
