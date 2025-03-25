"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, JSX } from "react";
import "./style.scss"; // Import external SCSS file

interface SidebarItemProps {
  title: string;
  icon: string
  whiteIcon: string
  path: string
  key: string
}

export default function SidebarItem({ title, path, icon }: SidebarItemProps) {
  const pathname = usePathname();
  const [clientPathname, setClientPathname] = useState<string | null>(null);

  useEffect(() => {
    setClientPathname(pathname);
  }, [pathname]);

  const isActive = clientPathname === path;

  return (
    <Link href={path} className={`nav-item ${isActive ? "active" : ""}`} aria-current={isActive ? "page" : undefined}>
      <span className="icon">{icon}</span> {/* Smaller icon */}
      <span className="item-title">{title}</span> {/* Smaller text */}
    </Link>
  );
}
