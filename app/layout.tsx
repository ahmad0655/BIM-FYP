import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FA22-15 FYDP",
  description: "Integration of 4D and 5D BIM for Construction Visualization Through Virtual Reality.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
