"use client";

import React, { useState } from "react";
import { Tabs } from "../../../../components/atoms/tabs"; // Import Tabs component
import "./style.scss";

const tabData = [
  { label: "General" },
  { label: "Updates" },
  { label: "Alerts" }
];

const Announcement = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const handleTabClick = (index: number) => {
    setSelectedIndex(index);
  };

  return (
    <div className="homepage-container">
      <h1 className="homepage-title">Welcome to the Flat</h1>
      <p className="homepage-text">This is the main homepage of your application.</p>

      {/* Tabs inside Announcement */}
      <Tabs tabs={tabData} selIndex={selectedIndex} onClickTab={handleTabClick} />

      {/* Tab Content */}
      <div className="tab-content">
        {selectedIndex === 0 && <p>📢 General Announcements</p>}
        {selectedIndex === 1 && <p>🚀 Latest Updates</p>}
        {selectedIndex === 2 && <p>⚠️ Important Alerts</p>}
      </div>
    </div>
  );
};

export default Announcement;
