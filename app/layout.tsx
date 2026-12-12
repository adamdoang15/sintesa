import type { Metadata } from "next";
import "./globals.css";
import DashboardShell from "./dashboard-shell";

export const metadata: Metadata = {
  title: "Dashboard LKP Doa Bangsa",
  description: "Dashboard Administrasi LKP Doa Bangsa",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="min-h-full">
        <DashboardShell>{children}</DashboardShell>
      </body>
    </html>
  );
}
