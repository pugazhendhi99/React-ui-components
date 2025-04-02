"use client";

import React, { useState } from "react";
import { PageContainer } from "../../../../components/atoms";
import "./style.scss";

const Forum = () => {
  const [selectedTab, setSelectedTab] = useState(0);
  const [searchText, setSearchText] = useState("");

  const tabs = ["General", "Announcements", "Support"].map((label) => ({ label }));

  const handleButtonClick = (buttonName: string) => {
    console.log(`Button Clicked: ${buttonName}`);
    alert(`Button Clicked: ${buttonName}`); // Debugging step
  };

  return (
    <PageContainer
      title="Forum"
      showBack
      searchPlaceHolder="Search in Forum"
      searchText={searchText}
      onChangeSearch={setSearchText}
      tabs={tabs}
      selIndex={selectedTab}
      onClickTab={setSelectedTab}
      buttonText="New Post"
      onClickButton={() => handleButtonClick("New Post")}
      buttonChildren={
        <button className="custom-button" onClick={() => handleButtonClick("Extra Action")}>
          Extra Action
        </button>
      }
    >
      <div className="homepage-container">
        <h1 className="homepage-title">Welcome to the Forum</h1>
        <p className="homepage-text">
          {["This is the General Discussion section.", "Here you can find all Announcements.", "Need help? Visit the Support section."][selectedTab]}
        </p>
      </div>
    </PageContainer>
  );
};

export default Forum;
