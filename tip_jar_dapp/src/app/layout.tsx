import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SuiProvider } from "../components/SuiProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Simple Tip Jar DApp",
  description: "A simple tip jar built on Sui with Enoki sponsored transactions",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <SuiProvider>
          {/* HEADER */}
          <header className="w-full py-4 px-6 bg-black/20 backdrop-blur-md shadow-md flex items-center justify-between">
            <h1 className="text-2xl font-bold text-emerald-300">
              💰 Simple Tip Jar
            </h1>
            <span className="text-sm text-gray-200">Built on Sui</span>
          </header>

          {/* MAIN CONTENT */}
          <main className="flex-1 flex items-center justify-center p-6">
            {children}
          </main>

          {/* FOOTER */}
          <footer className="w-full py-4 px-6 text-center text-gray-300 bg-black/20 backdrop-blur-md">
            <p>
              🚀 Powered by <span className="text-emerald-400">Sui</span> &{" "}
              <span className="text-cyan-400">Enoki</span>
            </p>
          </footer>
        </SuiProvider>
      </body>
    </html>
  );
}
