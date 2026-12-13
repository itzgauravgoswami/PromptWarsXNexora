import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import { Toaster } from "sonner";
import { LifeBridgeProvider } from "@/hooks/use-lifebridge-store";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LIFEBridge AI — Crisis Intelligence & Humanitarian Response",
  description:
    "From Crisis to Clarity. From Information to Action. Transform scattered real-world crisis inputs into structured intelligence, action plans, and resource connections.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#F7F8FA] text-[#17212F] flex flex-col">
        <LifeBridgeProvider>
          {children}
          <Toaster position="top-right" richColors closeButton />
        </LifeBridgeProvider>
      </body>
    </html>
  );
}
