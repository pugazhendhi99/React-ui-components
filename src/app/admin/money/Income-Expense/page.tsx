"use client";

import React from "react";
import "./style.scss";
import { DropDown } from "../../../../components/atoms/drop-down"; // Adjust the path as needed
import { useState } from "react";



const IncomeExpense = () => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const options = ["Income", "Expense", "Savings"];

  const handleChange = (value: string | null) => {
    setSelectedOption(value);
    console.log("Selected Option:", value);
  };

  return (
    <div className="homepage-container">
      <h1 className="homepage-title">Welcome to the Income-Expense</h1>
      <p className="homepage-text">This is the main homepage of your application.</p>

      {/* DropDown Component */}
      <div className="dropdown-section">
        <h3>Select Category:</h3>
        <DropDown
          label="Choose a category"
          placeholder="Select..."
          options={options}
          selected={selectedOption}
          onChangeData={handleChange}
        />
      </div>

      {selectedOption && <p className="selected-option">Selected: {selectedOption}</p>}
    </div>
  );
};

export default IncomeExpense;
