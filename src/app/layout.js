import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollTop from "@/components/ScrollTop";
import AhmadChatbot from "@/components/AhmadChatbot";

export const metadata = {
  metadataBase: new URL("https://ahmad-local-seo-expert.vercel.app"),
  title: "Ahmad Local SEO Expert | Premium SEO Agency",
  description: "Ahmad Local SEO Expert - Premium SEO services to help your business dominate local search results and drive more leads.",
  icons: { icon: "/logo-icon.svg" },
  alternates: { canonical: "https://ahmad-local-seo-expert.vercel.app/" },
  openGraph: {
    title: "Ahmad Local SEO Expert | Premium SEO Agency",
    description: "Ahmad Local SEO Expert - Premium SEO services to help your business dominate local search results and drive more leads.",
    images: [{ url: "/logo-og.svg", alt: "Ahmad Local SEO Expert" }],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1.0,
};

export default function RootLayout({ children }) {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "MarketingAgency",
    "name": "Ahmad Local SEO Expert",
    "url": "https://ahmad-local-seo-expert.vercel.app/",
    "logo": "https://ahmad-local-seo-expert.vercel.app/logo-og.svg",
    "telephone": "+92 319 6902479",
    "email": "musk01615@gmail.com",
    "priceRange": "$149-$499",
    "sameAs": [
      "https://www.facebook.com/profile.php?id=61596952538275",
      "https://share.google/dky0iUJ80iS5IvN25"
    ],
    "hasMap": "https://share.google/dky0iUJ80iS5IvN25",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Multan",
      "addressRegion": "Punjab",
      "postalCode": "60000",
      "addressCountry": "Pakistan"
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Saturday", "Sunday"],
        "opens": "08:00",
        "closes": "20:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Friday",
        "opens": "08:00",
        "closes": "19:00"
      }
    ]
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
        />
      </head>
      <body>
        <Navbar />
        {children}
        <Footer />
        <ScrollTop />
        <AhmadChatbot />
      </body>
    </html>
  );
}
