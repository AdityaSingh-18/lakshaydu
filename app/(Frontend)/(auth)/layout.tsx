import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import AuthGuard from "@/app/Component/AuthGuard";
import "./globals.css";


export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (

    <AuthGuard>
      {children}
    </AuthGuard>

  );
}
