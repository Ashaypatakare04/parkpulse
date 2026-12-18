import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign In & Register",
  description:
    "Sign in or create a ParkPulse driver or administrator account to reserve parking slots, monitor live billing, and manage facility operations.",
  alternates: {
    canonical: "/auth",
  },
  openGraph: {
    title: "Sign In & Register | ParkPulse",
    description:
      "Access real-time parking slot reservations, live fee tracking, and the ParkPulse facility management portal.",
    url: "/auth",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
