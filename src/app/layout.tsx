import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GDR — Estratégia para o próximo movimento",
  description:
    "A GDR conecta estratégia, criatividade, tecnologia e execução para transformar oportunidades em crescimento.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
