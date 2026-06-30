import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ecossistema TCS",
  description: "Comunidade e bem-estar para colaboradores TCS",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="font-cozy bg-cozy-bg min-h-screen">
        {children}
      </body>
    </html>
  );
}
