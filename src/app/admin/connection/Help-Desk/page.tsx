"use client"

import React from "react";
import { Table } from "../../../../components/atoms";
import "./style.scss";

const MAX_ITEMS_PER_PAGE = 10; // Adjust as needed

const HelpDesk = () => {
  const tableHeaders = [
    { title: "Ticket ID", rowKey: "id" },
    { title: "Requester", rowKey: "name" },
    { title: "Subject", rowKey: "subject" },
    { title: "Status", rowKey: "status" },
    { title: "Priority", rowKey: "priority" },
    { title: "Created", rowKey: "created" }
  ];

  // Status badge component
  const StatusBadge = ({ status }: { status: string }) => {
    const statusClass = `status-badge status-badge--${status.toLowerCase()}`;
    return <span className={statusClass}>{status}</span>;
  };

  // Generate mock data
  const generateMockData = () => {
    const statuses = ['Open', 'Closed', 'Pending', 'In Progress', 'Resolved'];
    const priorities = ['Low', 'Medium', 'High', 'Urgent'];
    const names = ['John Doe', 'Jane Smith', 'Alice Johnson', 'Bob Brown', 'Charlie Davis'];
    
    return Array.from({ length: 45 }, (_, i) => ({
      id: `TKT-${1000 + i}`,
      name: names[i % names.length],
      subject: `Issue with ${['login', 'dashboard', 'payment', 'profile', 'settings'][i % 5]}`,
      status: <StatusBadge status={statuses[i % statuses.length]} />,
      priority: priorities[i % priorities.length],
      created: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString()
    }));
  };

  const tableItems = generateMockData();

  return (
    <div className="helpdesk-container">
      <h1 className="helpdesk-title">Help Desk Tickets</h1>
      <p className="helpdesk-description">Manage and track all support tickets</p>
      
      <Table
        tableHeaders={tableHeaders}
        tableItems={tableItems}
        wrapperClass="table-container"
        tableClassName="helpdesk-table"
        paginationWrapperClass="pagination-wrapper"
      />
    </div>
  );
};

export default HelpDesk;