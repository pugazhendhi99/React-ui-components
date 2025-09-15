"use client"
import React, { useState } from "react";
import { RadioButton } from "../../../../components/atoms"; // Import the optimized RadioButton component
import "./style.scss";

const DieselTank = () => {
  const [selectedOption, setSelectedOption] = useState<string>("");

  // Random radio button options
  const radioOptions = [
    { id: "diesel", label: "Diesel" },
    { id: "petrol", label: "Petrol" },
    { id: "kerosene", label: "Kerosene" },
    { id: "electric", label: "Electric Power" },
    { id: "hydrogen", label: "Hydrogen Fuel" },
  ];

  // Function to handle selection change
  const handleSelect = (id: string) => {
    setSelectedOption(id);
  };

  return (
    <div className="homepage-container">
      <h1 className="homepage-title">Welcome to the Diesel-Tank</h1>
      <p className="homepage-text">Select the fuel type for your vehicle:</p>

      {/* Use the RadioButton Component */}
      <RadioButton
        items={radioOptions}
        onSelectItem={handleSelect}
        radioGroupName="fuel-options"
        darkMode={false} // Change to true if needed
      />

      <p>Selected Fuel Type: {selectedOption || "None"}</p>
    </div>
  );
};

export default DieselTank;
