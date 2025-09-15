"use client";
import React, { useState } from 'react';
import './style.scss';
import { TextArea } from '../../../../components/atoms'; // adjust path as needed

const DieselGenerater = () => {
  const [formData, setFormData] = useState<{ description?: string }>({});

  const handleTextAreaChange = (value: any) => {
    setFormData((prev) => ({ ...prev, ...value }));
    console.log("TextArea Value:", value);
  };

  return (
    <div className="homepage-container">
      <h1 className="homepage-title">Welcome to the Diesel-Generator</h1>
      <p className="homepage-text">This is the main homepage of your application.</p>

      <div className="form-section">
        <TextArea
          label="Generator Description"
          name="description"
          maxLength={200}
          onChangeData={handleTextAreaChange}
          wrapperClass="textarea-wrapper"
          error={formData.description?.length > 200 ? "Too many characters!" : ""}
        />
      </div>
    </div>
  );
};

export default DieselGenerater;
