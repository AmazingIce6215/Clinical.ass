import type { Metadata } from "next";

export const metadata: Metadata = { title: "Simulate" };

export default function SimulateLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
