// client/src/components/FiltersBar.jsx
import React from "react";

const FiltersBar = ({
  search,
  onSearchChange,
  gender,
  onGenderChange,
  bloodGroup,
  onBloodGroupChange,
  sortField,
  sortOrder,
  onSortFieldChange,
  onSortOrderChange
}) => {
  return (
    <div className="filters-bar">
      <div className="filters-left">
        <input
          className="search-input"
          type="text"
          placeholder="Search by MRN, name, problem..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />

        <select
          value={gender}
          onChange={(e) => onGenderChange(e.target.value)}
        >
          <option value="">All Genders</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>

        <input
          className="blood-input"
          type="text"
          placeholder="Blood group (e.g. B+)"
          value={bloodGroup}
          onChange={(e) => onBloodGroupChange(e.target.value)}
        />
      </div>

      <div className="filters-right">
        <span>Sort:</span>
        <select
          value={sortField}
          onChange={(e) => onSortFieldChange(e.target.value)}
        >
          <option value="createdAt">Created Time</option>
          <option value="mrn">MRN</option>
          <option value="firstName">First Name</option>
          <option value="lastName">Last Name</option>
          <option value="age">Age</option>
          <option value="bloodGroup">Blood Group</option>
          <option value="lastVisit">Last Visit</option>
        </select>

        <select
          value={sortOrder}
          onChange={(e) => onSortOrderChange(e.target.value)}
        >
          <option value="desc">Desc</option>
          <option value="asc">Asc</option>
        </select>
      </div>
    </div>
  );
};

export default FiltersBar;
