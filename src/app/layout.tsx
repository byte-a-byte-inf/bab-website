import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { IconProtocolProvider } from "@/components/ui/icons";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Byte-a-Byte | Plataforma de Prática em Python",
  description:
    "Plataforma de exercícios semanais e provas práticas do curso introdutório de Python Byte-a-Byte.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans min-h-screen bg-zinc-50 text-zinc-900`}
      >
        <IconProtocolProvider>{children}</IconProtocolProvider>
      </body>
    </html>
  );
}
