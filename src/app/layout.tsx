import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "Happy Birthday ✨",
  description: "A little universe made with love, just for you."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
