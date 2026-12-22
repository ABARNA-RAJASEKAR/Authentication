import type { Metadata } from "next";
import { APP_NAME } from "@/lib/constants";
import { Providers } from "@/context/AuthContext";
import "./globals.css";


export const metadata: Metadata = {
  title: APP_NAME,
  description: "Authentication and dynamic role-based access control",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body><Providers>{children}</Providers></body>
    </html>
  );
}
