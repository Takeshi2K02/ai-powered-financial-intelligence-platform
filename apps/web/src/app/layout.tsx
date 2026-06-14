import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "@/styles/globals.css";
import { APP_CONFIG } from "@/config/app";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: APP_CONFIG.name,
    template: `%s | ${APP_CONFIG.shortName}`,
  },
  description: APP_CONFIG.description,
  keywords: [
    "financial intelligence",
    "AI",
    "RAG",
    "portfolio analytics",
    "earnings analysis",
  ],
  authors: [{ name: "AI Financial Platform Team" }],
  robots: {
    index: false, // Change to true when ready for production indexing
    follow: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        {/*
         * Future providers go here:
         *   <QueryClientProvider>
         *   <AuthProvider>
         *   <ThemeProvider>
         */}
        {children}
      </body>
    </html>
  );
}
