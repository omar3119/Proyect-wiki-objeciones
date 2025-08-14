import React from "react";
import { useState } from "react";
import "../../styles/Search.scss";

import { IoSearch } from "react-icons/io5";

const Search = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  const handleChange = (e) => {
    const value = e.target.value;
    console.log("value", value);
    setSearchTerm(value);
    onSearch(value); // Actualizar el estado con el valor del input
  };

  return (
    <form className="search" onSubmit={handleSubmit}>
      <IoSearch className="search-icon" />
      <input
        className="search-input"
        type="text"
        placeholder="Buscar tarjeta..."
        value={searchTerm}
        onChange={handleChange}
      />
    </form>
  );
};

export default Search;
