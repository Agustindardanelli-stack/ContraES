import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Contra Esports - VCL LATAM North",
  description: "Organización colombiana de esports. Valorant VCL LATAM North y CS2.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className={`${inter.className} bg-bg-dark text-text-primary`}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
