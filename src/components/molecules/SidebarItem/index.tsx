"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import "./style.scss";
import { SidebarItems } from "../../../utils/constants";
import Icons from "../../../assets/SvgSidebar/icon"; // Import icons mapping

export default function SidebarItem({ title, path, icon }: SidebarItems) {
  const pathname = usePathname();
  const isActive = pathname === path;
  const IconComponent = Icons[icon] || null;

  return (
    <Link href={path} className={`nav-item ${isActive ? "active" : ""}`} aria-current={isActive ? "page" : undefined}>
      {IconComponent && (
        <span className="sidebar-icon">
          <IconComponent 
            fill={isActive ? "rgb(185, 25, 73)" : "#374151"}
            width={16}
            height={16}
          />
        </span>
      )}
      <span className="item-title">{title}</span>
    </Link>
  );
}

