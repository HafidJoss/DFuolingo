import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DFuolingo — Aprende Quechua",
  description: "Plataforma gamificada para aprender Quechua Chanka de forma interactiva, con lecciones, ejercicios y un sistema de progresión inspirado en Duolingo.",
  keywords: ["quechua", "aprender quechua", "idioma quechua", "quechua chanka", "duolingo quechua"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
