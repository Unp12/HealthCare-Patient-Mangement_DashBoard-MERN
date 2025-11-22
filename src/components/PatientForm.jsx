// client/src/components/PatientForm.jsx
import React, { useEffect, useState } from "react";

const emptyForm = {
  mrn: "",
  firstName: "",
  lastName: "",
  gender: "Male",
  age: "",
  phone: "",
  email: "",
  bloodGroup: "",
  patientProblem: "",
  status: "Active",
  lastVisit: ""
};

const PatientForm = ({ initialData, onCreate, onUpdate, onCancelEdit }) => {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (initialData) {
      setForm({
        ...emptyForm,
        ...initialData,
        age: initialData.age || "",
        lastVisit: initialData.lastVisit ? initialData.lastVisit.slice(0, 10) : ""
      });
    } else {
      setForm(emptyForm);
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = { ...form };
    if (payload.age === "") delete payload.age;
    if (!payload.lastVisit) delete payload.lastVisit;

    if (initialData && initialData._id && onUpdate) {
      onUpdate(initialData._id, payload);
    } else if (onCreate) {
      onCreate(payload);
    }
  };

  const handleCancel = () => {
    setForm(emptyForm);
    if (onCancelEdit) onCancelEdit();
  };

  const isEdit = !!initialData;

  return (
    <div className="form-card">
      <h3>{isEdit ? "Edit Patient" : "Add New Patient"}</h3>
      <form onSubmit={handleSubmit} className="patient-form">
        <div className="form-grid">
          <div className="form-field">
            <label>MRN</label>
            <input
              name="mrn"
              value={form.mrn}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-field">
            <label>First Name</label>
            <input
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-field">
            <label>Last Name</label>
            <input
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-field">
            <label>Gender</label>
            <select
              name="gender"
              value={form.gender}
              onChange={handleChange}
              required
            >
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          </div>
          <div className="form-field">
            <label>Age</label>
            <input
              type="number"
              name="age"
              value={form.age}
              onChange={handleChange}
              min="0"
            />
          </div>
          <div className="form-field">
            <label>Phone</label>
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
            />
          </div>
          <div className="form-field">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
            />
          </div>
          <div className="form-field">
            <label>Blood Group</label>
            <input
              name="bloodGroup"
              value={form.bloodGroup}
              onChange={handleChange}
              placeholder="e.g. B+"
            />
          </div>
          <div className="form-field">
            <label>Status</label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
            >
              <option>Active</option>
              <option>Inactive</option>
            </select>
          </div>
          <div className="form-field">
            <label>Last Visit</label>
            <input
              type="date"
              name="lastVisit"
              value={form.lastVisit}
              onChange={handleChange}
            />
          </div>
          <div className="form-field" style={{ gridColumn: "1 / -1" }}>
            <label>Patient Problem</label>
            <textarea
              name="patientProblem"
              rows={3}
              value={form.patientProblem}
              onChange={handleChange}
              placeholder="Describe the patient's issue"
            />
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="button button-primary">
            {isEdit ? "Update Patient" : "Create Patient"}
          </button>
          {isEdit && (
            <button
              type="button"
              className="button button-secondary"
              onClick={handleCancel}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default PatientForm;
