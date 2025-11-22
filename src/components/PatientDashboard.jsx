// client/src/components/PatientDashboard.jsx
import React, { useEffect, useState } from "react";
import PatientForm from "./PatientForm";
import PatientTable from "./PatientTable";
import Pagination from "./Pagination";
import FiltersBar from "./FiltersBar";

const API_URL = "http://localhost:5000/api/patients";

const PatientDashboard = () => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(false);

  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);

  const [search, setSearch] = useState("");
  const [genderFilter, setGenderFilter] = useState("");
  const [bloodGroupFilter, setBloodGroupFilter] = useState("");
  const [sortField, setSortField] = useState("createdAt");
  const [sortOrder, setSortOrder] = useState("desc");

  const [editingPatient, setEditingPatient] = useState(null);

  const fetchPatients = async () => {
    try {
      setLoading(true);

      const params = new URLSearchParams({
        page,
        limit,
        search,
        sortField,
        sortOrder
      });

      if (genderFilter) params.append("gender", genderFilter);
      if (bloodGroupFilter) params.append("bloodGroup", bloodGroupFilter);

      const res = await fetch(`${API_URL}?${params.toString()}`);
      const data = await res.json();

      setPatients(data.data || []);
      setTotalPages(data.totalPages || 1);
      setTotalItems(data.totalItems || 0);
    } catch (err) {
      console.error("Error fetching patients:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatients();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, search, genderFilter, bloodGroupFilter, sortField, sortOrder]);

  const handleCreatePatient = async (formData) => {
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      if (!res.ok) {
        console.error("Failed to create patient");
        return;
      }

      setEditingPatient(null);
      setPage(1);
      fetchPatients();
    } catch (err) {
      console.error("Error creating patient:", err);
    }
  };

  const handleUpdatePatient = async (id, formData) => {
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      if (!res.ok) {
        console.error("Failed to update patient");
        return;
      }

      setEditingPatient(null);
      fetchPatients();
    } catch (err) {
      console.error("Error updating patient:", err);
    }
  };

  const handleDeletePatient = async (id) => {
    if (!window.confirm("Are you sure you want to delete this patient?")) return;

    try {
      const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      if (!res.ok) {
        console.error("Failed to delete patient");
        return;
      }
      fetchPatients();
    } catch (err) {
      console.error("Error deleting patient:", err);
    }
  };

  const handleEditClick = (patient) => {
    setEditingPatient(patient);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancelEdit = () => {
    setEditingPatient(null);
  };

  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > totalPages) return;
    setPage(newPage);
  };

  return (
    <div>
      <FiltersBar
        search={search}
        onSearchChange={(value) => {
          setSearch(value);
          setPage(1);
        }}
        gender={genderFilter}
        onGenderChange={(value) => {
          setGenderFilter(value);
          setPage(1);
        }}
        bloodGroup={bloodGroupFilter}
        onBloodGroupChange={(value) => {
          setBloodGroupFilter(value);
          setPage(1);
        }}
        sortField={sortField}
        sortOrder={sortOrder}
        onSortFieldChange={setSortField}
        onSortOrderChange={setSortOrder}
      />

      {loading ? (
        <p>Loading patients...</p>
      ) : (
        <>
          <PatientTable
            patients={patients}
            onEdit={handleEditClick}
            onDelete={handleDeletePatient}
          />
          <Pagination
            page={page}
            totalPages={totalPages}
            totalItems={totalItems}
            limit={limit}
            onPageChange={handlePageChange}
          />
        </>
      )}

      <PatientForm
        initialData={editingPatient}
        onCreate={handleCreatePatient}
        onUpdate={handleUpdatePatient}
        onCancelEdit={handleCancelEdit}
      />
    </div>
  );
};

export default PatientDashboard;
