import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import "./globals.css";

export const metadata: Metadata = {
  title: "TS Grewal Class 11 Accountancy • NextSem Interactive Study Hub",
  description: "Split-view PDF reader, page-by-page synchronized notes, journal entry rules, and solved ledger questions for Class 11th Accountancy by TS Grewal.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body className="min-h-screen bg-[#06080d] text-slate-100 antialiased selection:bg-emerald-500 selection:text-white">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
