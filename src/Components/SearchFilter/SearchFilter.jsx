import React from "react";
import { FaSearch } from "react-icons/fa";
import "./searchFilter.css";

const SearchFilter = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className="search-wrapper">
      <FaSearch className="search-icon" />
      <input
        type="text"
        placeholder="Search for products..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-input-modern"
      />
    </div>
  );
};

export default SearchFilter;
