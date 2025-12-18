import { Metadata } from 'next';
import { SpeedInsights } from "@vercel/speed-insights/next"
import { Analytics } from "@vercel/analytics/next"
import Navbar from "./componets/navbar/Navbar";
import HeroSection from "./componets/LandingPage/herosection/HeroSection";
import CookieConsentBanner from "./componets/CookieConsentBanner/CookieConsentBanner";
import CustomerReviews from "./componets/LandingPage/customerReviews/CustomerReviews";
import FadeInSection from "./componets/FadeInSection/FadeInSection";
import Quality from "./componets/LandingPage/quality/Quality";
import Destination from "./componets/LandingPage/destination/Destination";
import Contact from "./componets/LandingPage/contact/Contact";
import Footer from "./componets/footer/Footer";
import WhyChooseUs from "./componets/LandingPage/whyChooseUs/WhyChooseUs";
import ContactUsBanner from "./componets/contactUsBanner/ContactUsBanner";
import OurSolutionsServer from "./componets/oursolutions/OutSolutionsServer";
import IntroSection from "./componets/LandingPage/Intro/IntroSection";
import FQA from './componets/fqa/FQA';


export const metadata: Metadata = {
  title: 'Nymann VVS - Autoriseret VVS Installatør i Svendborg | Service på hele Fyn',
  description: 'Nymann VVS ApS er din autoriserede VVS-installatør i Svendborg. Vi leverer kvalitets VVS-arbejde på hele Fyn - Nyborg, Ringe, Faaborg. 30 års erfaring. Akut service. Ring 41 33 34 44.',
  keywords: 'VVS Svendborg, VVS Fyn, blikkenslager Svendborg, VVS installatør Svendborg, akut VVS Svendborg, badeværelse renovering Svendborg, VVS Nyborg, VVS Ringe, VVS Faaborg, autoriseret VVS Fyn',
  openGraph: {
    title: 'Nymann VVS - Autoriseret VVS Installatør i Svendborg',
    description: 'Professionel VVS-service på hele Fyn. 30 års erfaring. Kontakt os i dag!',
    url: 'https://nymann-vvs.dk',
    siteName: 'Nymann VVS',
    locale: 'da_DK',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://nymann-vvs.dk',
  },
};

async function getServices() {
  try {
    const response = await fetch('https://ram-insight.com/api/ServicePages', {
      next: { revalidate: 3600 }
    });

    if (!response.ok) {
      console.error('Failed to fetch services');
      return [];
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching services:', error);
    return [];
  }
}

export default async function Home() {
  const services = await getServices();

  return (
    <div>
      <CookieConsentBanner />
      <Navbar />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Plumber",
            "name": "Nymann VVS ApS",
            "image": "https://nymann-vvs.dk/_next/static/media/Logo.56f3f53f.webp",
            "@id": "https://nymann-vvs.dk",
            "url": "https://nymann-vvs.dk",
            "telephone": "+45 41 33 34 44",
            "email": "rene@nymann-vvs.dk",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "",
              "addressLocality": "Svendborg",
              "addressRegion": "Fyn",
              "postalCode": "5700",
              "addressCountry": "DK"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": 55.0596,
              "longitude": 10.6067
            },
            "openingHoursSpecification": [
              {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                "opens": "07:00",
                "closes": "16:00"
              }
            ],
            "sameAs": [
              "https://www.facebook.com/p/Nymann-VVS-ApS-100085540021190/",
              "https://www.linkedin.com/in/rene-nymann-9a0b7758/"
            ],
            "priceRange": "$$",
            "areaServed": [
              {
                "@type": "City",
                "name": "Svendborg"
              },
              {
                "@type": "City",
                "name": "Nyborg"
              },
              {
                "@type": "City",
                "name": "Ringe"
              },
              {
                "@type": "City",
                "name": "Faaborg"
              },
              {
                "@type": "State",
                "name": "Fyn"
              }
            ],
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "5",
              "reviewCount": "1"
            }
          })
        }}
      />

      <main className="pt-20">
        <FadeInSection>
          <HeroSection />
        </FadeInSection>

        {/* <FadeInSection>
          <IntroSection />
        </FadeInSection> */}
        <IntroSection />

        <FadeInSection>
          <OurSolutionsServer services={services} />
        </FadeInSection>

        <FadeInSection>
          <CustomerReviews />
        </FadeInSection>

        <FadeInSection>
          <Quality />
        </FadeInSection>

        <FadeInSection>
          <WhyChooseUs />
        </FadeInSection>

        <FadeInSection>
          <Destination />
        </FadeInSection>
        <FadeInSection>
          <FQA />
        </FadeInSection>
        <FadeInSection>
          <Contact />
        </FadeInSection>

        <ContactUsBanner />
        <Footer />
        <Analytics />
        <SpeedInsights />
      </main>
    </div>
  );
}