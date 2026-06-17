import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// Opcionális: Google font behúzása (ha akarod használni)
const inter = Inter({ subsets: ["latin"] });

// --- A BRUTÁLIS SEO ÉS META BEÁLLÍTÁSOK ---
export const metadata: Metadata = {
  title: "CIN AQUASTOP™ | Végleges Vízszigetelés Bontás Nélkül",
  description: "A CIN AQUASTOP™ rendszer 100% rugalmas, lélegző vízszigetelést biztosít homlokzatokra és tetőkre. Felejtse el a beázást és a penészt egy életre!",
  keywords: [
    "vízszigetelés", 
    "homlokzati vízszigetelés", 
    "CIN AQUASTOP", 
    "bontás nélküli vízszigetelés", 
    "penészedés elleni védelem", 
    "dilatációs repedés", 
    "PSC Hungary",
    "víztaszító festék",
    "homlokzatfelújítás"
  ],
  authors: [{ name: "PSC Hungary Kft." }],
  creator: "GBR",
  publisher: "PSC Hungary",
  
  // --- OPEN GRAPH (Facebook, LinkedIn megosztáshoz) ---
  openGraph: {
    title: "CIN AQUASTOP™ | Áthatolhatatlan Pajzs",
    description: "Végleges vízszigetelés ipari és lakossági épületek bontás nélküli felújításához. Szakmai konzultáció és árajánlat 24 órán belül.",
    url: "https://aquastop.pschungary.hu", // Cseréld ki a végleges domainre!
    siteName: "CIN AQUASTOP",
    images: [
      {
        url: "/og-image.jpg", // Ezt a képet be kell tenni a public mappába!
        width: 1200,
        height: 630,
        alt: "CIN AQUASTOP Vízszigetelő Rendszer",
      },
    ],
    locale: "hu_HU",
    type: "website",
  },

  // --- TWITTER (X) KÁRTYÁK ---
  twitter: {
    card: "summary_large_image",
    title: "CIN AQUASTOP™ | Végleges Vízszigetelés",
    description: "100% rugalmas, lélegző vízszigetelés bontás nélkül.",
    images: ["/og-image.jpg"],
  },

  // --- ROBOTOK (Google Indexelés) ---
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  
  // Böngésző fül ikonja (Favicon)
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hu">
      <body className={`${inter.className} bg-[#050A15] text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}