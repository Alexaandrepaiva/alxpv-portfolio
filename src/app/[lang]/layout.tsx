import "~/styles/globals.css";

import { GeistSans } from "geist/font/sans";
import { dictionaries, languages, languageOf } from "~/lib/locales";
import { pageMetadata } from "~/lib/metadata";
import { Analytics } from "@vercel/analytics/react";

import { LanguageProvider } from "~/contexts/LanguageContext";
import { ThemeProvider } from "~/contexts/ThemeContext";
import { Layout } from "~/components/Layout";
import { AmplitudeProvider } from "~/components/AmplitudeProvider";

type Props = { params: Promise<{ lang: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return languages.map((lang) => ({ lang }));
}
export async function generateMetadata({ params }: Props) {
  const lang = languageOf((await params).lang);
  const t = dictionaries[lang].hero;
  return {
    ...pageMetadata(
      lang,
      "",
      t.title + " | " + t.description,
      t.intro + " " + t.detail,
    ),
    icons: { icon: "/favicon.ico" },
  };
}
export default async function RootLayout({
  params,
  children,
}: Props & Readonly<{ children: React.ReactNode }>) {
  const language = languageOf((await params).lang);
  return (
    <html lang={language} className={`${GeistSans.variable} dark`}>
      <body>
        <AmplitudeProvider>
          <ThemeProvider>
            <LanguageProvider
              language={language}
              translations={dictionaries[language]}
            >
              <Layout>{children}</Layout>
            </LanguageProvider>
          </ThemeProvider>
        </AmplitudeProvider>
        <Analytics />
      </body>
    </html>
  );
}
