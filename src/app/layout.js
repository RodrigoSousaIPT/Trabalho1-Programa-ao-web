import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Todo App",
  description: "Uma aplicação de lista de tarefas simples e elegante",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <nav className="navbar">
          <div className="navbar-inner">
            <Link href="/" className="navbar-brand">📋 Todo App</Link>
            <div className="navbar-links">
              <Link href="/" className="navbar-link">Início</Link>
              <Link href="/todos" className="navbar-link">Lista</Link>
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
