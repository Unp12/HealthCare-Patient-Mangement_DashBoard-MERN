// server/controllers/patientController.js
const Patient = require("../models/Patient");

// GET /api/patients
// ?page=&limit=&search=&gender=&bloodGroup=&status=&sortField=&sortOrder=
const getPatients = async (req, res) => {
  try {
    let {
      page = 1,
      limit = 10,
      search = "",
      gender,
      bloodGroup,
      status,
      sortField = "createdAt",
      sortOrder = "desc"
    } = req.query;

    page = parseInt(page);
    limit = parseInt(limit);

    const query = {};

    // 🔍 Search by MRN, firstName, lastName, patientProblem, email, phone
    if (search) {
      query.$or = [
        { mrn: { $regex: search, $options: "i" } },
        { firstName: { $regex: search, $options: "i" } },
        { lastName: { $regex: search, $options: "i" } },
        { patientProblem: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
        { phone: { $regex: search, $options: "i" } }
      ];
    }

    // Filters
    if (gender) query.gender = gender;
    if (bloodGroup) query.bloodGroup = bloodGroup;
    if (status) query.status = status;

    // Sorting
    const allowedSortFields = ["mrn", "firstName", "lastName", "age", "bloodGroup", "lastVisit", "createdAt"];
    if (!allowedSortFields.includes(sortField)) sortField = "createdAt";

    const sort = {};
    sort[sortField] = sortOrder === "asc" ? 1 : -1;

    const skip = (page - 1) * limit;

    const [items, totalItems] = await Promise.all([
      Patient.find(query).sort(sort).skip(skip).limit(limit),
      Patient.countDocuments(query)
    ]);

    const totalPages = Math.ceil(totalItems / limit);

    res.json({
      data: items,
      page,
      limit,
      totalItems,
      totalPages
    });
  } catch (error) {
    console.error("Error fetching patients:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// GET /api/patients/:id
const getPatientById = async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id);
    if (!patient) return res.status(404).json({ message: "Patient not found" });
    res.json(patient);
  } catch (error) {
    console.error("Error fetching patient:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// POST /api/patients
const createPatient = async (req, res) => {
  try {
    const newPatient = new Patient(req.body);
    const saved = await newPatient.save();
    res.status(201).json(saved);
  } catch (error) {
    console.error("Error creating patient:", error);
    res.status(400).json({ message: "Invalid data", error: error.message });
  }
};

// PUT /api/patients/:id
const updatePatient = async (req, res) => {
  try {
    const updated = await Patient.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!updated) return res.status(404).json({ message: "Patient not found" });
    res.json(updated);
  } catch (error) {
    console.error("Error updating patient:", error);
    res.status(400).json({ message: "Update failed", error: error.message });
  }
};

// DELETE /api/patients/:id
const deletePatient = async (req, res) => {
  try {
    const deleted = await Patient.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Patient not found" });
    res.json({ message: "Patient deleted" });
  } catch (error) {
    console.error("Error deleting patient:", error);
    res.status(500).json({ message: "Delete failed" });
  }
};

module.exports = {
  getPatients,
  getPatientById,
  createPatient,
  updatePatient,
  deletePatient
};
