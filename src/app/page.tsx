
'use client';
import "./style.scss";

import { redirect } from "next/navigation";

export default function HomePage() {
  redirect("admin/community/Dashboard"); // Redirect immediately

  return null;
}

