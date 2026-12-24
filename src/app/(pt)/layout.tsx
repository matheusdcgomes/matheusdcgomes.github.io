import { Archivo, IBM_Plex_Mono } from "next/font/google";
import "../globals.css";

const font = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font", display: "swap" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--mono", display: "swap" });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="pt-BR" className={`${font.variable} ${mono.variable}`}><body>{children}</body></html>;
}
