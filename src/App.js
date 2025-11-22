// client/src/App.js
import React from "react";
import "./App.css";
import PatientDashboard from "./components/PatientDashboard";

function App() {
  return (
    <div className="app-root">
      <header className="app-header">
        <h1>Healthcare Patient Management System</h1>
        <p>Manage patients with grid, pagination, CRUD, search, filters & sort.</p>
      </header>
      <main className="app-main">
        <PatientDashboard />
      </main>
    </div>
  );
}

export default App;
