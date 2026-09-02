import type { Metadata } from "next";
import { cookies } from "next/headers";
import Nav from "@/components/nav/Nav";
import Footer from "@/components/footer/Footer";
import { LangProvider } from "@/context/LangContext";
import "../styles/globals.scss";

export const metadata: Metadata = {
  title: "Sujin Ryu — UX Engineer",
  description:
    "UX Engineer specializing in accessible, scalable front-end architecture.",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const lang = cookieStore.get("lang")?.value ?? "en";

  return (
    <html lang={lang}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <LangProvider initialLang={lang as "ko" | "en"}>
          <Nav />
          {children}
          <Footer />
        </LangProvider>
      </body>
    </html>
  );
}
