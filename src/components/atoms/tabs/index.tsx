import React from "react";
import { TabProps } from "../../../props"; // Importing TabProps interface
import  "./styles.scss"; // Importing styled Container

export const Tabs: React.FC<TabProps> = ({ tabs, onClickTab, selIndex, wrapperClass }) => {
  const renderTabContent = (tab: { label: string }, index: number) => (
    <li 
      key={index} 
      onClick={() => onClickTab?.(index, tab)} 
      data-selected={index === selIndex} 
      className={index === selIndex ? "active" : ""}
    >
      {tab.label}
    </li>
  );

  return (
    <div className={wrapperClass}>
      <section className="flex">{tabs?.map(renderTabContent)}</section>
      <hr />
    </div>
  );
};



