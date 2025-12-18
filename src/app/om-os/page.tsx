import { Metadata } from 'next';
import Image from "next/image";
import Navbar from "../componets/navbar/Navbar";
import Footer from "../componets/footer/Footer";
import Contact from "../componets/LandingPage/contact/Contact";
import heroImage from "../../../public/assets/banner_services.webp";
import TextRightImageSection from "../componets/TextRightImageSection/TextRightImageSection";

import varmepumpeVE from '../../../public/assets/ve_logo_varmepumper_lille.png';
import tekniqGaranti from '../../../public/assets/TEKNIQ garanti vvs.jpg';
import tekniqArbejdsgiverne from '../../../public/assets/Medlem af TEKNIQ Arbejdsgiverne.jpg';
import CookieConsentBanner from "../componets/CookieConsentBanner/CookieConsentBanner";
import ContactUsBanner from "../componets/contactUsBanner/ContactUsBanner";
import FQA from '../componets/fqa/FQA';

export const metadata: Metadata = {
  title: 'Om Nymann VVS - Autoriseret VVS-installatør i Svendborg siden 2022',
  description: '30+ års erfaring med VVS på Fyn. Medlem af TEKNIQ, godkendt varmepumpeinstallatør. Læs om vores historie, værdier og hvorfor kunderne vælger Nymann VVS i Svendborg.',
  keywords: 'om Nymann VVS, VVS Svendborg historie, autoriseret VVS Fyn, TEKNIQ medlem, erfaren VVS installatør, varmepumpe godkendelse',
  openGraph: {
    title: 'Om Nymann VVS - Din pålidelige VVS-partner på Fyn',
    description: '30+ års erfaring med kvalitets VVS-arbejde i Svendborg og på Fyn',
    url: 'https://nymann-vvs.dk/om-os',
    siteName: 'Nymann VVS',
    locale: 'da_DK',
    type: 'website',
  },
  alternates: {
    canonical: 'https://nymann-vvs.dk/om-os',
  },
};

export default function AboutPage() {
  return (
    <>
      <CookieConsentBanner />
      <Navbar />

      {/* Schema.org structured data for Organization */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            "name": "Nymann VVS ApS",
            "image": "https://nymann-vvs.dk/_next/static/media/Logo.56f3f53f.webp",
            "description": "Autoriseret VVS-installatør i Svendborg med over 30 års erfaring. Medlem af TEKNIQ og godkendt varmepumpeinstallatør.",
            "@id": "https://nymann-vvs.dk/om-os",
            "url": "https://nymann-vvs.dk",
            "telephone": "+45 41 33 34 44",
            "email": "rene@nymann-vvs.dk",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Svendborg",
              "addressRegion": "Fyn",
              "addressCountry": "DK"
            },
            "foundingDate": "2022",
            "founder": {
              "@type": "Person",
              "name": "René Nymann"
            },
            "memberOf": [
              {
                "@type": "Organization",
                "name": "TEKNIQ Arbejdsgiverne"
              }
            ],
            "hasCredential": [
              {
                "@type": "EducationalOccupationalCredential",
                "name": "Autoriseret VVS-installatør"
              },
              {
                "@type": "EducationalOccupationalCredential",
                "name": "Godkendt Varmepumpeinstallatør"
              },
              {
                "@type": "EducationalOccupationalCredential",
                "name": "TEKNIQ Garantiordning"
              }
            ],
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
            ]
          })
        }}
      />
      <div className="relative w-full aspect-[3/2] sm:aspect-[16/5] mb-12 overflow-hidden shadow-lg mt-20">
        <Image
          src={heroImage}
          alt="Nymann VVS - Autoriseret VVS-installatør i Svendborg"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/30 text-center px-4">
          <h1 className="mt-20 mb-6 text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white drop-shadow-md">
            Om Nymann VVS
          </h1>
          <h2 className="text-lg sm:text-2xl md:text-3xl text-gray-200 drop-shadow-md">
            Din pålidelige VVS-partner i Svendborg siden 2022
          </h2>
        </div>
      </div>
      <main className="container mx-auto py-20 px-4">
        {/* Hero Image */}


        {/* Introduction -  */}
        <section className="max-w-4xl mx-auto mb-16 px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Hvem er Nymann VVS?
            </h2>
            <p className="text-xl text-gray-700 leading-relaxed">
              <strong>Nymann VVS ApS</strong> er en autoriseret VVS-virksomhed i <strong>Svendborg</strong> med
              over <strong>30 års erfaring</strong> inden for VVS-installation og service på <strong>Fyn</strong>.
              Vi er kendt for høj kvalitet, pålidelighed og professionel rådgivning til både private og erhverv.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-10">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-3 text-gray-900">Vores ekspertise</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="text-primary mr-2">✓</span>
                  <span>Badeværelse og køkkenrenovering</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">✓</span>
                  <span>Varmepumpe installation og service</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">✓</span>
                  <span>VVS til nybyggeri og renovering</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">✓</span>
                  <span>Vandrør og vandinstallationer</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">✓</span>
                  <span>Gulvvarme og radiatorsystemer</span>
                </li>
              </ul>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-3 text-gray-900">Vi betjener</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span><strong>Svendborg</strong> - Vores hovedområde</span>
                </li>
                <li className="flex items-start">
                  <span><strong>Nyborg</strong> - Hurtig service</span>
                </li>
                <li className="flex items-start">
                  <span><strong>Ringe</strong> - Lokal partner</span>
                </li>
                <li className="flex items-start">
                  <span><strong>Faaborg</strong> - Pålidelig service</span>
                </li>
                <li className="flex items-start">
                  <span><strong>Hele Fyn</strong> - Professionelt VVS-arbejde</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Mission Section - Enhanced with keywords */}
        <section className="max-w-3xl mx-auto mb-16 text-center px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Vores <span className="text-primary">Mission og værdier</span>
          </h2>
          <p className="text-gray-700 mb-4 leading-relaxed text-lg">
            Hos <strong>Nymann VVS</strong> går vi op i kvalitet, pålidelighed og professionalisme.
            Vi leverer <strong>VVS-løsninger i Svendborg og på Fyn</strong>, som vores kunder kan stole på – hver gang.
            Vores team kombinerer <strong>mange års erfaring som autoriseret VVS-installatør</strong> med moderne
            teknologier, så vi kan tilbyde effektive og langtidsholdbare løsninger til både private og erhverv.
          </p>
          <p className="text-gray-700 mb-4 leading-relaxed text-lg">
            Vi tror på grundighed, godt håndværk og personlig service. Som <strong>medlem af TEKNIQ Arbejdsgiverne</strong> og
            <strong> godkendt varmepumpeinstallatør</strong> arbejder vi altid for at sikre, at vores kunder er trygge
            og tilfredse. Vores arbejde prioriterer også bæredygtighed og energieffektive løsninger, så vi bidrager til
            både komfort og et grønnere hjem.
          </p>
          <p className="text-gray-700 leading-relaxed text-lg">
            Vores mission handler om mere end VVS-installationer i Svendborg – det handler om at skabe tillid, langvarige
            relationer og løsninger, der virkelig gør en forskel for vores kunder. Vi stræber altid efter at være en af
            branchens mest pålidelige partner på Fyn, hvor kvalitet, innovation og service går hånd i hånd med
            ansvarlighed og professionalisme.
          </p>
        </section>

        {/* Credentials Section - SEO enhanced */}
        <section className="max-w-5xl mx-auto mb-16 px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
            Certificeringer og godkendelser
          </h2>
          <p className="text-center text-gray-700 mb-10 max-w-3xl mx-auto text-lg">
            Som <strong>autoriseret VVS-virksomhed</strong> har vi alle nødvendige certificeringer og godkendelser
            til at udføre professionelt VVS-arbejde i Svendborg og på hele Fyn. Vi er medlem af TEKNIQ Arbejdsgiverne
            og autoriseret under TEKNIQ&apos;s garantiordning.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
            {/* Godkendt Varmepumpeinstallatør */}
            <div className="flex flex-col items-center">
              <div className="w-48 h-48 flex items-center justify-center mb-4">
                <Image
                  src={varmepumpeVE}
                  alt="Godkendt Varmepumpeinstallatør VE - Nymann VVS Svendborg"
                  className="object-contain"
                />
              </div>
              <h3 className="font-bold text-lg text-gray-900 mb-2">Godkendt Varmepumpeinstallatør</h3>
              <p className="text-gray-600 text-center text-sm">
                Vi er certificerede til installation af varmepumper på Fyn
              </p>
            </div>

            {/* TEKNIQ Garantiordning */}
            <div className="flex flex-col items-center">
              <div className="w-48 h-48 flex items-center justify-center mb-4">
                <Image
                  src={tekniqGaranti}
                  alt="TEKNIQ Garantiordning - Autoriseret VVS Svendborg"
                  className="object-contain"
                />
              </div>
              <h3 className="font-bold text-lg text-gray-900 mb-2">TEKNIQ Garantiordning</h3>
              <p className="text-gray-600 text-center text-sm">
                Autoriseret under TEKNIQ&apos;s garantiordning for din tryghed
              </p>
            </div>

            {/* Medlem af TEKNIQ */}
            <div className="flex flex-col items-center">
              <div className="w-48 h-48 flex items-center justify-center mb-4">
                <Image
                  src={tekniqArbejdsgiverne}
                  alt="Medlem af TEKNIQ Arbejdsgiverne - VVS Svendborg"
                  className="object-contain"
                />
              </div>
              <h3 className="font-bold text-lg text-gray-900 mb-2">Medlem af TEKNIQ</h3>
              <p className="text-gray-600 text-center text-sm">
                Stolt medlem af TEKNIQ Arbejdsgiverne
              </p>
            </div>
          </div>
        </section>

        {/* Why Choose Us -  */}
        <section className="max-w-5xl mx-auto mb-16 px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">
            Hvorfor vælge Nymann VVS i Svendborg?
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-bold text-xl mb-3 text-gray-900">30+ års erfaring</h3>
              <p className="text-gray-600 leading-relaxed">
                Siden 2022 har vi leveret kvalitets VVS-arbejde i Svendborg og på Fyn.
                Vores erfaring sikrer professionelle løsninger hver gang.
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-bold text-xl mb-3 text-gray-900">Autoriseret VVS-installatør</h3>
              <p className="text-gray-600 leading-relaxed">
                Vi er fuldt autoriseret og lever op til alle lovkrav. Medlem af TEKNIQ
                og omfattet af garantiordning.
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="font-bold text-xl mb-3 text-gray-900">Lokal og personlig</h3>
              <p className="text-gray-600 leading-relaxed">
                Som lokal VVS-virksomhed i Svendborg kender vi området og kan hurtigt
                være hos dig på hele Fyn.
              </p>
            </div>
          </div>
        </section>

        {/* History Section */}
        <div className="bg-gradient-to-b from-gray-50 to-transparent rounded-2xl mb-16">
          <TextRightImageSection
            title="Vores Historie - VVS i Svendborg siden 2022"
            description={`Nymann VVS blev grundlagt i begyndelsen af 2022'erne med en vision om at levere pålidelige og kvalitetsbevidste VVS-løsninger til kunder i Svendborg og på hele Fyn. Med over 30 års erfaring i branchen har vi opbygget en stærk tradition for godt håndværk, personlig service og langvarige løsninger.

Vi klarer alt VVS-arbejde i forbindelse med renovering af badeværelser og køkkener, men vores ekspertise dækker også alle øvrige VVS-installationer i hjemmet. Som autoriseret VVS-installatør udfører vi både nybyggeri og renoveringsprojekter, og du kan trygt overlade opgaven til os.

Gennem årene har vi udviklet os med markedet og teknologien, men vores kerneværdier om kvalitet, tillid og professionalisme har altid været vores kompas. Vi er medlem af TEKNIQ Arbejdsgiverne, autoriseret under TEKNIQ's garantiordning, og godkendt varmepumpeinstallatør, hvilket sikrer dig som kunde tryghed og garanti for korrekt udført VVS-arbejde i Svendborg og på Fyn.

Vi tror på, at godt VVS-arbejde ikke blot skal ses, men mærkes i hverdagen. Vores løsninger skaber komfort, sikkerhed og effektivitet i hjemmet, og vi arbejder altid for at levere skræddersyede løsninger, der holder i mange år. Kontakt os for at høre mere om, hvad vi kan gøre for dig, og få et uforpligtende tilbud på dine VVS-installationer.`}
            image={heroImage}
            alt="Nymann VVS historie - VVS-installatør i Svendborg siden 2022"
            features={[]}
          />
        </div>

        {/* Service Areas - SEO content */}
        <section className="max-w-4xl mx-auto mb-16 px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-6">
            VVS-service på hele Fyn
          </h2>
          <p className="text-center text-gray-700 mb-8 text-lg leading-relaxed">
            Fra vores base i <strong>Svendborg</strong> betjener vi hele Fyn med professionel VVS-service.
            Vi har hurtig responstid i Svendborg, Nyborg, Ringe og Faaborg, men kører gerne længere ud til
            større projekter eller akutte situationer.
          </p>
          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="font-bold text-xl mb-4 text-gray-900">Vores serviceområde omfatter:</h3>
            <div className="grid sm:grid-cols-2 gap-3 text-gray-700">
              <div className="flex items-center">
                <span className="text-primary mr-2">✓</span>
                <span><strong>VVS Svendborg</strong> - Vores hovedområde</span>
              </div>
              <div className="flex items-center">
                <span className="text-primary mr-2">✓</span>
                <span><strong>VVS Nyborg</strong> - Hurtig service</span>
              </div>
              <div className="flex items-center">
                <span className="text-primary mr-2">✓</span>
                <span><strong>VVS Ringe</strong> - Lokal ekspertise</span>
              </div>
              <div className="flex items-center">
                <span className="text-primary mr-2">✓</span>
                <span><strong>VVS Faaborg</strong> - Pålidelig partner</span>
              </div>
              <div className="flex items-center">
                <span className="text-primary mr-2">✓</span>
                <span><strong>VVS Odense</strong> - Efter aftale</span>
              </div>
              <div className="flex items-center">
                <span className="text-primary mr-2">✓</span>
                <span> <strong>Hele Fyn </strong>- Professionelt VVS-arbejde</span>
              </div>
            </div>
          </div>
        </section>
        <FQA />

        {/* Contact Form */}
        <Contact />
      </main>
      <ContactUsBanner />
      <Footer />
    </>
  );
}