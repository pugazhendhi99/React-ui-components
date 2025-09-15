"use client";

import Image from "next/image";
import logo from "../../../../public/assets/logo.svg";
import { SidebarMenu, sidebarSections } from "../../../utils/constants";
import "./style.scss"; // Import SCSS styles
import SidebarItem from "../../molecules/SidebarItem";

export default function Sidebar() {

  const renderSidebarSections = ({ title, items }: SidebarMenu) => (
    <div key={String(title)} className="section">
      <h2 className="section-title">{title}</h2>
      <div className="section-items">
        {items.map((item) => (
          <SidebarItem key={item.path} {...item} />
        ))}
      </div>
    </div>
  );

  return (
    <aside className="sidebar">
      {/* Logo Section */}
      <div className="logo-container">

        
        <Image className="logo" src={logo} alt="logo" width={30} height={35} />
        <p>omefy</p>
      </div>

      {/* Sidebar Sections */}
      <div className="sidebar-items">

        {sidebarSections.map(renderSidebarSections)}

      </div>

    </aside>
  );
}
