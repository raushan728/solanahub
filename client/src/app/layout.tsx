import type { Metadata } from "next";
import "./globals.css";
import WalletProvider from "@/components/wallet/WalletProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ThemeProvider } from "@/lib/theme-provider";
import FloatingShapes from "@/components/ui/FloatingShapes";
import Toast from "@/components/ui/Toast";

export const metadata: Metadata = {
  title: "SolanaHub - Decentralized Freelance Marketplace",
  description: "Trustless escrow, instant payments, and 0.5% fees. The future of work is on Solana.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased bg-background text-foreground font-sans transition-colors duration-300 relative overflow-x-hidden">
        <ThemeProvider>
          <WalletProvider>
             {children}
             <Toast />
          </WalletProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
