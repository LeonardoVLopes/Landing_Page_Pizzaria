import type { Metadata } from "next";
import { Playfair_Display_SC, Karla } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display_SC({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const karla = Karla({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-karla",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Emporium Pizzas - A Melhor de Guarulhos",
  description:
    "Pizzaria em Guarulhos com massa fina crocante, sabores exóticos e rodízio completo. Peça agora pelo WhatsApp!",
  keywords: [
    "pizzaria guarulhos",
    "rodizio de pizza",
    "pizza massa fina",
    "emporium pizzas",
    "jardim maria helena",
  ],
  openGraph: {
    title: "Emporium Pizzas - A Melhor de Guarulhos",
    description:
      "Experimente nossa famosa massa fina e o rodízio mais elogiado da região.",
    url: "https://emporiumpizzas.com.br",
    siteName: "Emporium Pizzas",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${playfair.variable} ${karla.variable}`}>
      <body className="font-sans antialiased text-brand-blue bg-slate-50 selection:bg-brand-gold selection:text-white">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Restaurant",
              name: "Emporium Pizzas",
              image: "https://emporiumpizzas.com.br/logo.png",
              description:
                "A melhor pizzaria de Guarulhos com massa fina crocante e rodízio completo.",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Jardim Maria Helena",
                addressLocality: "Guarulhos",
                addressRegion: "SP",
                postalCode: "07000-000",
                addressCountry: "BR",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: -23.4955735,
                longitude: -46.4087113,
              },
              url: "https://emporiumpizzas.com.br",
              telephone: "+5511999999999",
              servesCuisine: "Pizza",
              priceRange: "$$",
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: [
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                    "Saturday",
                    "Sunday",
                  ],
                  opens: "18:00",
                  closes: "23:30",
                },
              ],
              menu: "https://emporiumpizzas.com.br/#menu",
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.0",
                reviewCount: "500",
              },
            }),
          }}
        />
      </body>
    </html>
  );
}
