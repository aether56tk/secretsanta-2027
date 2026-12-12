import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Secret Santa 2027 | JSS ISH",
  description: "One Name. One Gift. One Secret. JSS Institute of Speech and Hearing, Dharwad.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
