// client/src/components/PatientTable.jsx
import React from "react";

const formatDate = (dateStr) => {
  if (!dateStr) return "";
  return new Date(dateStr).toLocaleDateString();
};

const PatientTable = ({ patients, onEdit, onDelete }) => {
  return (
    <div className="table-container">
      <table className="patient-table">
        <thead>
          <tr>
            <th>MRN</th>
            <th>Name</th>
            <th>Gender</th>
            <th>Age</th>
            <th>Blood Group</th>
            <th>Problem</th>
            <th>Status</th>
            <th>Last Visit</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {patients.length === 0 ? (
            <tr>
              <td colSpan="9">No patients found.</td>
            </tr>
          ) : (
            patients.map((p) => (
              <tr key={p._id}>
                <td>{p.mrn}</td>
                <td>
                  {p.firstName} {p.lastName}
                </td>
                <td>{p.gender}</td>
                <td>{p.age || "-"}</td>
                <td>{p.bloodGroup || "-"}</td>
                <td>{p.patientProblem || "-"}</td>
                <td>
                  <span
                    className={
                      "badge " +
                      (p.status === "Active" ? "badge-active" : "badge-inactive")
                    }
                  >
                    {p.status}
                  </span>
                </td>
                <td>{p.lastVisit ? formatDate(p.lastVisit) : "-"}</td>
                <td>
                  <button
                    className="button button-secondary"
                    onClick={() => onEdit(p)}
                  >
                    Edit
                  </button>{" "}
                  <button
                    className="button button-danger"
                    onClick={() => onDelete(p._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default PatientTable;
