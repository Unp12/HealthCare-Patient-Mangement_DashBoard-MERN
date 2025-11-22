// client/src/api.js
const API_URL = "http://localhost:5000/api/patients";

export async function fetchPatients(params = {}) {
  const searchParams = new URLSearchParams(params).toString();
  const res = await fetch(`${API_URL}?${searchParams}`);
  return res.json();
}

export async function createPatient(data) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return res.json();
}

export async function updatePatient(id, data) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return res.json();
}

export async function deletePatientById(id) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  });
  return res.json();
}
