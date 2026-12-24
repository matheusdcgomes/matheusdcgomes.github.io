import { Archivo } from "next/font/google";
import "../globals.css";

const font = Archivo({ subsets: ["latin"], variable: "--font", display: "swap" });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="pt-BR" className={font.variable}><body>{children}</body></html>;
}
