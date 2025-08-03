import React from "react";

const SearchBar = ({ value, onChange, placeholder = "Search doctors..." }) => {
  return (
    <input
      type="text"
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full border rounded px-3 py-2 mb-4"
    />
  );
};

export default SearchBar;