'use client';
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import logo from "../../../../public/assets/logo.svg";
import { sidebarSections } from "../../../utils/constants";
import "./style.scss"; // Import SCSS styles

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      {/* Logo Section */}
      <div className="logo-container">
        <Image className="logo" src={logo} alt="logo" width={180} height={35} />
      </div>

      {/* Sidebar Sections */}
      {sidebarSections.map((section) => ( 
        <div key={String(section.title)} className="section">
          <h2 className="section-title">{section.title}</h2>
          <div className="section-items">
            {section.items.map((item) => {
              const isActive = pathname === `/admin${item.path}`;
              return (
                <Link
                  key={item.path}
                  href={`/admin${item.path}`} // Ensure proper routing
                  className={`nav-item ${isActive ? "active" : ""}`}
                  aria-current={isActive ? "page" : undefined}
                >
                  <span className="icon">
                    <Image src={item.icon} width={16} height={16} alt={item.title} />
                  </span>
                  <span className="item-title">{item.title}</span>
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </aside>
  );
}
