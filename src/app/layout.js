import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollTop from "@/components/ScrollTop";
import AhmadChatbot from "@/components/AhmadChatbot";

export const metadata = {
  metadataBase: new URL("https://ahmad-local-seo-expert.vercel.app"),
  title: "Local SEO Services | Ahmad Local SEO Expert – Premium SEO Agency",
  description: "Local SEO services for small businesses: Google Business Profile optimization, Google Maps ranking, citations and reviews. Packages from $149/month, no setup fee. Get a free local SEO audit.",
  icons: { icon: "/logo-icon.svg" },
  alternates: { canonical: "https://ahmad-local-seo-expert.vercel.app/" },
  openGraph: {
    title: "Local SEO Services | Ahmad Local SEO Expert – Premium SEO Agency",
    description: "Local SEO services for small businesses: Google Business Profile optimization, Google Maps ranking, citations and reviews. Packages from $149/month, no setup fee. Get a free local SEO audit.",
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
    "@id": "https://ahmad-local-seo-expert.vercel.app/#organization",
    "name": "Ahmad Local SEO Expert",
    "description": "Global local SEO agency based in Pakistan, specialising in Local SEO, Google Business Profile optimization and Google Maps ranking for businesses in Pakistan, the USA, UK, Canada and Australia.",
    "url": "https://ahmad-local-seo-expert.vercel.app/",
    "logo": "https://ahmad-local-seo-expert.vercel.app/logo-og.svg",
    "image": "https://ahmad-local-seo-expert.vercel.app/logo-og.svg",
    "telephone": "+92 319 6902479",
    "email": "musk01615@gmail.com",
    "priceRange": "$149-$499",
    "currenciesAccepted": "USD",
    "areaServed": [
      { "@type": "Country", "name": "Pakistan" },
      { "@type": "Country", "name": "United States" },
      { "@type": "Country", "name": "United Kingdom" },
      { "@type": "Country", "name": "Canada" },
      { "@type": "Country", "name": "Australia" }
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+92 319 6902479",
      "email": "musk01615@gmail.com",
      "contactType": "sales",
      "availableLanguage": ["English", "Urdu"]
    },
    "knowsAbout": [
      "Local SEO",
      "Google Business Profile Optimization",
      "Google Maps Ranking",
      "Technical SEO",
      "On-Page SEO",
      "Local Citations",
      "Keyword Research",
      "Web Design",
      "Web Development"
    ],
    "founder": {
      "@type": "Person",
      "@id": "https://ahmad-local-seo-expert.vercel.app/#ahmad",
      "name": "Ahmad",
      "jobTitle": "Local SEO Expert",
      "worksFor": { "@id": "https://ahmad-local-seo-expert.vercel.app/#organization" }
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Local SEO Packages",
      "url": "https://ahmad-local-seo-expert.vercel.app/packages"
    },
    "sameAs": [
      "https://www.facebook.com/profile.php?id=61596952538275",
      "https://www.instagram.com/ahmadlocalseoerpert/",
      "https://www.threads.com/@ahmadlocalseoerpert",
      "https://uk.pinterest.com/ahmadlocalseoexpert/",
      "https://x.com/ahmadlocalseo",
      "https://www.youtube.com/@ahmadlocalseoexpert",
      "https://www.quora.com/profile/Ahmad-Local-SEO-Expert",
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
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        "opens": "00:00",
        "closes": "23:59"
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "@id": "https://ahmad-local-seo-expert.vercel.app/#website",
              name: "Ahmad Local SEO Expert",
              url: "https://ahmad-local-seo-expert.vercel.app/",
              publisher: { "@id": "https://ahmad-local-seo-expert.vercel.app/#organization" },
              inLanguage: "en",
            }),
          }}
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
