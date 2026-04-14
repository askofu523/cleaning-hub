import type { Metadata } from "next";
import { Toaster } from "sonner";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { AuthSessionProvider } from "@/components/providers/session-provider";

export const metadata: Metadata = {
  metadataBase: new URL("https://africleaning-services.vercel.app"),
  title: {
    default: "Africleaning Services | Professional Cleaning in Nairobi",
    template: "%s | Africleaning Services"
  },
  description:
    "Africleaning Services provides professional residential, office, deep cleaning, and fumigation services across Nairobi, Kenya.",
  keywords: [
    "cleaning services Nairobi",
    "office cleaning Kenya",
    "home cleaning Nairobi",
    "deep cleaning Nairobi",
    "Africleaning Services"
  ],
  openGraph: {
    title: "Africleaning Services",
    description:
      "Trusted cleaning services for homes, offices, and businesses in Nairobi, Kenya.",
    type: "website",
    locale: "en_KE"
  },
  twitter: {
    card: "summary_large_image",
    title: "Africleaning Services",
    description:
      "Trusted cleaning services for homes, offices, and businesses in Nairobi, Kenya."
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <AuthSessionProvider>
          <ThemeProvider>
            {children}
            <Toaster position="top-right" richColors />
          </ThemeProvider>
        </AuthSessionProvider>
      </body>
    </html>
  );
}
