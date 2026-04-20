import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OptiLens — Premium Eyewear",
  description:
    "India's most loved online optical store. Premium frames, certified lenses & expert eye care.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>

      {/* 🔥 FULL WIDTH APP */}
      <body className="bg-zinc-50 text-gray-800 font-[Inter]">
        {children}
      </body>
    </html>
  );
}