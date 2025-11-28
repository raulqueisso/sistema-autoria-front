import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';
import 'primeflex/primeflex.css';
import "./globals.css";
import { Metadata } from "next";
import { PrimeReactProvider } from 'primereact/api';
import { Header } from "@/components/header";
import { ToastProvider } from "@/lib/contexts/ToastContext";
import styles from "./layout.module.css";

export const metadata: Metadata = {
  title: "Sistema de Autoria",
  description: "Sistema de Autoria",
  openGraph: {
    title: "Sistema de Autoria",
    description: "Sistema de Autoria",
  },
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const value = {
    ripple: true,
    // unstyled: true
  };

  return (
    <html lang="pt-br">
      <body suppressHydrationWarning={true} className="m-0">
          <PrimeReactProvider value={value} >
            <div>
              <ToastProvider>
                <Header/>
                <div className={styles.appContainer}>
                  <main className={styles.mainContent}>{children}</main>
                </div>
              </ToastProvider>
            </div>
          </PrimeReactProvider>
      </body>
    </html>
  );
}