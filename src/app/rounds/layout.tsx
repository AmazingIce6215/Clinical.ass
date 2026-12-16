import type { Metadata } from "next";

export const metadata: Metadata = { title: "Rounds" };

export default function RoundsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
