import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "GBUS Cargo | Logistics Operations",
  description: "GBUS Logistics Services cargo management workspace"
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}