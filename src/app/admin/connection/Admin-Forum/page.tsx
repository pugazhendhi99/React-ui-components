"use client";

import React, { useState } from "react";
import "./style.scss";
import { TextField } from "../../../../components/atoms/text-field";
import { Button } from "../../../../components/atoms/button";

const AdminForm: React.FC = () => {
  const [formData, setFormData] = useState<{ phoneNo: string; errMessage: string }>({
    phoneNo: "",
    errMessage: "",
  });

  const handleInputChange = (data: string | { [key: string]: string }) => {
    setFormData((prev) => ({
      ...prev,
      phoneNo: typeof data === "string" ? data : Object.values(data)[0],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.phoneNo || formData.phoneNo.length < 10) {
      setFormData((prev) => ({ ...prev, errMessage: "Invalid phone number" }));
    } else {
      setFormData((prev) => ({ ...prev, errMessage: "" }));
      console.log("Form submitted with:", formData);
    }
  };

  return (
    <div className="admin-container">
      <h1 className="admin-title">Welcome to the Admin - Forum</h1>
      <p className="admin-text">This is the main homepage of your application.</p>

      <form onSubmit={handleSubmit} className="form-container">
        <TextField
          type="tel"
          placeholder="Enter Your Phone Number"
          wrapperClass="input-phone"
          error={formData.errMessage}
          value={formData.phoneNo}
          autoFocus={true}
          onChangeData={handleInputChange}
          maxLength={10}
        />
        {formData.errMessage && <p className="error-text" aria-live="polite">{formData.errMessage}</p>}
        <Button className="btn" type="submit">SEND OTP</Button>
      </form>
    </div>
  );
};

export default AdminForm;
