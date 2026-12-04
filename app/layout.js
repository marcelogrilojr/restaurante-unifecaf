// Raiz do site: configuração comum a todas as páginas (spec 005).
import "./globals.css";

// Título e favicon. Nada vem da internet (ADR 0001).
export const metadata = {
  title: "Restaurante Grilos — Comida caseira, mesa de família",
  icons: {
    icon: "/imagens/logo.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
