
"use client";

import React, { useState } from "react";
import "./style.scss";
import { Popup } from "../../../../components/atoms";
import { Button } from "../../../../components/atoms";

const Meetings = () => {
  const [showPopup, setShowPopup] = useState(false);

  return (
    <div className="meetings-container">
      <h1 className="meetings-title">Welcome to the Meetings</h1>
      <p className="meetings-text">This is the main homepage of your application.</p>

      <Button onClick={() => setShowPopup(true)}>Open Popup</Button>

      {showPopup && (
        <Popup
          title="Meeting Confirmation"
          message="Do you want to schedule a new meeting?"
          primaryButton="Confirm"
          secondaryButton="Cancel"
          onClickPrimary={() => {
            alert("Meeting scheduled!");
            setShowPopup(false);
          }}
          onClickSecondary={() => setShowPopup(false)}
        />
      )}
    </div>
  );
};

export default Meetings;