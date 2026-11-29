import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import HeaderCurso from "@/components/HeaderCurso";
import AsistenteChat from "@/components/AsistenteChat";
import { auth } from "@/auth";

const display = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "900"],
  style: ["normal", "italic"],
});

const body = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://academia.ceni.lat"),
  title: "CENI-035 · Alianza Índigo Neurodivergente A.C.",
  description:
    "Formación en neuroinclusión y NOM-035: curso introductorio y diplomado profesional con enfoque en neurodivergencia.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth();

  return (
    <html lang="es-MX" className={`${display.variable} ${body.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-[#070b2f]">
        <a href="#contenido-principal" className="skip-link">
          Ir al contenido principal
        </a>
        <HeaderCurso usuario={session?.user ?? null} />
        <main id="contenido-principal" className="flex-1">
          {children}
        </main>
        <footer className="border-t border-[#e5def4] bg-[#fbfaff] py-6 text-center text-xs text-[#6c6690]">
          Alianza Índigo Neurodivergente A.C. · CENI-035 v1.0 — 2025 · &quot;No necesitas PARECER para SER&quot;
        </footer>
        {session?.user && <AsistenteChat />}
      </body>
    </html>
  );
}
