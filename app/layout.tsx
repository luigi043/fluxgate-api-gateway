import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FluxGate",
  description: "API gateway control dashboard demo."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

