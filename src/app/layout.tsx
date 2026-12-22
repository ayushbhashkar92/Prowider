
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Prowider",
  description: "Lead Generation & Automatic Distribution System",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
