import type { Metadata } from "next";

export const metadata: Metadata = { title: "AI practice (not checked)" };

export default function TeachingLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
