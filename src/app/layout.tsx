import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: "Kelvin Chow | Ocean Portfolio",
  description: "Full-Stack Developer - Interactive 3D Portfolio",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-[#020b18] overflow-hidden`}>{children}</body>
    </html>
  );
}
