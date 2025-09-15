'use client'
import React from "react"
import "./style.scss"
import { GroupForm } from "../../../../components/molecules"

const STP = () => {
  const tankId = "12345"
  const currentReading = 1500

  // 🧠 Step 1: Create dummy form elements manually
  const formElements = [
    {
      name: "date",
      label: "Date",
      type: "date",
      required: true,
    },
    {
      name: "volume",
      label: "Volume (in Liters)",
      type: "number",
      required: true,
    },
    {
      name: "remarks",
      label: "Remarks",
      type: "text",
      required: false,
    },
  ]

  // 🧠 Step 2: Add simple onSubmit
  const onSubmit = (formData: any) => {
    console.log("Form Submitted:", formData, tankId, currentReading)
    alert("Form Submitted!")
  }

  return (
    <div className="homepage-container">
      <h1 className="homepage-title">Welcome to the STP</h1>
      <p className="homepage-text">This is the main homepage of your application.</p>

      <GroupForm
        title="Diesel Log Form"
        formElements={formElements}
        onSubmit={onSubmit}
        submitLabel="Submit Log"
        childElements={[]}
      />
    </div>
  )
}

export default STP
