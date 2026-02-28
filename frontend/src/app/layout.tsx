import type { Metadata } from "next";
import "./globals.css";
import { Assistant } from "next/font/google";
import LayoutWrapper from "@/components/LayoutWrapper";

const assistant = Assistant({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-assistant", // IMPORTANT
});

export const metadata: Metadata = {
  title: "App",
  description: "App",
};

export default function RootLayout({
  children,

}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={assistant.variable}>
      <body className="antialiased">
        <LayoutWrapper>

          {children}
        </LayoutWrapper>
      </body>
    </html>
  );
}