import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "HR Business Partner Services in India | Vroutes HR",
  description:
    "Vroutes HR provides HR Business Partner services across India, helping businesses with workforce planning, performance management, leadership advisory, employee relations and organisational effectiveness.",
  keywords: [
    "HR Business Partner Services",
    "HR Business Partnering Services",
    "HRBP Services",
    "Outsourced HR Business Partner",
    "Strategic HR Consulting",
    "HR Consulting Services",
    "Workforce Planning",
    "Employee Relations Support",
    "Performance Management Consulting",
    "Leadership and Manager Advisory",
    "HR Strategy and People Management",
    "HR Support for Growing Businesses",
    "Organisation Development",
    "Talent Management and Succession Planning",
  ],
  alternates: {
    canonical: "/hr-business-partner-services/",
  },
  openGraph: {
    title: "HR Business Partner Services in India | Vroutes HR",
    description:
      "Vroutes HR provides HR Business Partner services across India, helping businesses with workforce planning, performance management, leadership advisory, employee relations and organisational effectiveness.",
    url: "/hr-business-partner-services/",
    siteName: "Vroutes HR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-[#0B1220] font-sans selection:bg-[#0066FF]/15 selection:text-[#0066FF]">
        {children}
      </body>
    </html>
  );
}
