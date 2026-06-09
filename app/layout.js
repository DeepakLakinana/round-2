import { Fira_Code } from "next/font/google";
import "./globals.css";

const firaCode = Fira_Code({ subsets: ["latin"] });

export const metadata = {
  title: "Project Hourglass - Round 2",
  description: "Planetarium Spectral Archive - Phase 1",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={firaCode.className}>
        <div className="scan-line"></div>
        {children}
      </body>
    </html>
  );
}
