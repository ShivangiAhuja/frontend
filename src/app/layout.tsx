import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { ToastProvider } from "@/components/ui/Toast";

export const metadata: Metadata = {
  title: {
    default: "Nav Disha — Lighting the Path of Hope",
    template: "%s | Nav Disha",
  },
  description:
    "Nav Disha is a trusted NGO dedicated to child education, elderly care, animal welfare, women empowerment, and emergency relief. Donate today to make a lasting impact.",
  keywords: [
    "NGO",
    "donation",
    "charity",
    "Nav Disha",
    "child education",
    "animal welfare",
    "women empowerment",
    "elderly care",
    "donate online",
    "India charity",
  ],
  authors: [{ name: "Nav Disha Foundation" }],
  openGraph: {
    title: "Nav Disha — Lighting the Path of Hope",
    description:
      "Join Nav Disha in making a difference. Donate to support education, healthcare, animal welfare, and more.",
    type: "website",
    locale: "en_IN",
    siteName: "Nav Disha",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nav Disha — Lighting the Path of Hope",
    description:
      "Join Nav Disha in making a difference. Donate to support education, healthcare, animal welfare, and more.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-white antialiased">
        <ThemeProvider>
          <AuthProvider>
            <ToastProvider>{children}</ToastProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
