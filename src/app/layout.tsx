import "~/styles/globals.css";

import { GeistSans } from "geist/font/sans";
import { type Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";

export const metadata: Metadata = {
  title: "Alexandre Paiva | Agentic Product Engineer",
  description: "Alexandre Paiva’s portfolio of AI products, software projects and experience in product management and engineering.",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
};

import { LanguageProvider } from "~/contexts/LanguageContext";
import { ThemeProvider } from "~/contexts/ThemeContext";
import { Layout } from "~/components/Layout";
import { AmplitudeProvider } from "~/components/AmplitudeProvider";

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${GeistSans.variable} dark`}>
      <body>
        <AmplitudeProvider>
          <ThemeProvider>
            <LanguageProvider>
              <Layout>{children}</Layout>
            </LanguageProvider>
          </ThemeProvider>
        </AmplitudeProvider>
        <Analytics />
      </body>
    </html>
  );
}
