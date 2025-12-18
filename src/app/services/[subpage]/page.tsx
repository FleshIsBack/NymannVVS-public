import { Metadata } from 'next';
import Navbar from '@/app/componets/navbar/Navbar';
import Image from 'next/image';
import TextRightImageSection from '@/app/componets/TextRightImageSection/TextRightImageSection';
import Footer from '@/app/componets/footer/Footer';
import Tekniqs from '../../../../public/assets/TEKNIQ garanti vvs.jpg';
import Contact from '@/app/componets/LandingPage/contact/Contact';
import ReferencesList from '@/app/componets/referencesList/referenceList';
import Banner from '../../../../public/assets/banner_services.webp';
import CookieConsentBanner from '@/app/componets/CookieConsentBanner/CookieConsentBanner';
import ContactUsBanner from '@/app/componets/contactUsBanner/ContactUsBanner';

interface Props {
  params: Promise<{ subpage: string }>;
}

interface Feature {
  heading: string;
  text: string;
}

interface Content {
  title: string;
  text: string;
  imageUrl: string;
  features: Feature[];
}

interface Tag {
  id: number;
  name: string;
}

interface ServicePage {
  id: number;
  title: string;
  subtitle: string;
  iconURL: string;
  tagas?: number[] | Tag[];
  tags?: number[] | Tag[];
  content: Content;
}

interface Reference {
  id: number;
  title: string;
  description: string;
  customer: string;
  location: string;
  refrenceDate: string;
  tags?: Tag[] | number[];
  images?: string[];
}

async function getServicePage(slug: string): Promise<ServicePage | null> {
  try {
    const res = await fetch(`https://ram-insight.com/api/ServicePages`, {
      next: { revalidate: 36000 }
    });
    if (!res.ok) return null;

    const pages: ServicePage[] = await res.json();
    return pages.find((p) => p.title === slug) ?? null;
  } catch (error) {
    console.error('Error fetching service page:', error);
    return null;
  }
}

// Fetch references from backend API
async function getReferences(): Promise<Reference[]> {
  try {
    const res = await fetch(`https://ram-insight.com/api/Refrence`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return [];

    const references: Reference[] = await res.json();
    return references;
  } catch (error) {
    console.error('Error fetching references:', error);
    return [];
  }
}

//  Filter references by matching tags
function filterReferencesByTags(references: Reference[], servicePageTags?: number[] | Tag[]): Reference[] {
  if (!servicePageTags || servicePageTags.length === 0) {
    return [];
  }

  const servicePageTagIds = servicePageTags.map(t => {
    if (typeof t === 'number') return t;
    return (t as Tag).id;
  });

  return references.filter(ref => {
    if (!ref.tags || ref.tags.length === 0) return false;

    const refTagIds = ref.tags.map(t => {
      if (typeof t === 'number') return t;
      return (t as Tag).id;
    });

    return refTagIds.some(tagId => servicePageTagIds.includes(tagId));
  });
}

//  Generate static params for all service pages
export async function generateStaticParams() {
  const res = await fetch(`https://ram-insight.com/api/ServicePages`);
  const pages: ServicePage[] = await res.json();
  return pages.map((page) => ({
    subpage: page.title,
  }));
}

//  Generate metadata for SEO
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { subpage } = await params;
  const content = await getServicePage(subpage);

  if (!content) {
    return {
      title: 'Service ikke fundet - Nymann VVS',
      description: 'Den ønskede service side kunne ikke findes.',
    };
  }

  // Create SEO-friendly title and description
  const serviceTitle = content.content.title || content.subtitle || 'VVS Service';
  const title = `${serviceTitle} i Svendborg | Nymann VVS ApS`;

  const description = content.content.text
    ? `${content.content.text.substring(0, 155)}... Kontakt Nymann VVS i Svendborg på 41 33 34 44.`
    : `Professionel ${serviceTitle.toLowerCase()} i Svendborg og på Fyn. Autoriseret VVS-installatør med 30+ års erfaring.`;

  return {
    title,
    description,
    keywords: `${serviceTitle} Svendborg, ${serviceTitle} Fyn, VVS ${serviceTitle}, autoriseret VVS installatør, Nymann VVS`,
    openGraph: {
      title,
      description,
      url: `https://nymann-vvs.dk/services/${subpage}`,
      siteName: 'Nymann VVS',
      images: content.content.imageUrl ? [
        {
          url: content.content.imageUrl,
          alt: `${serviceTitle} - Nymann VVS Svendborg`,
        }
      ] : [],
      locale: 'da_DK',
      type: 'website',
    },
    alternates: {
      canonical: `https://nymann-vvs.dk/services/${subpage}`,
    },
  };
}

export default async function Subpage({ params }: Props) {
  const { subpage } = await params;
  const content = await getServicePage(subpage);

  if (!content) return <div>404 Not Found</div>;

  const servicePageTags = content.tagas || content.tags;
  const allReferences = await getReferences();
  const filteredReferences = filterReferencesByTags(allReferences, servicePageTags);

  // Prepare service name for SEO
  const serviceName = content.content.title || content.subtitle || 'VVS Service';

  return (
    <>
      <CookieConsentBanner />
      <Navbar />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "serviceType": serviceName,
            "provider": {
              "@type": "Plumber",
              "name": "Nymann VVS ApS",
              "telephone": "+45 41 33 34 44",
              "email": "rene@nymann-vvs.dk",
              "url": "https://nymann-vvs.dk",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Svendborg",
                "addressRegion": "Fyn",
                "addressCountry": "DK"
              },
              "image": content.content.imageUrl || "https://nymann-vvs.dk/_next/static/media/Logo.56f3f53f.webp"
            },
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
            "description": content.content.text?.substring(0, 200) || `Professionel ${serviceName.toLowerCase()} i Svendborg og på Fyn`,
            "image": content.content.imageUrl
          })
        }}
      />
      <div className="relative w-full aspect-[4/2] sm:aspect-[16/5] overflow-hidden mt-20">
        <Image
          src={Banner}
          alt={`${serviceName} - Nymann VVS Svendborg`}
          fill
          className="object-cover"
          priority
          objectFit="cover"  // Ensure the image fills the container without distorting
          objectPosition="center" // Position the image at the center
          placeholder="blur" // Show a low-quality image while it loads
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/30 text-center px-4">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white drop-shadow-md">
            {serviceName}
          </h1>
          <p className="text-lg sm:text-xl text-gray-200 mt-4 drop-shadow-md">
            Professionel VVS-service i Svendborg og på Fyn
          </p>
        </div>
      </div>
      <div className="container mx-auto py-20 px-4">
        {/* Banner */}


        {/* Introduction Section -  */}
        <section className="max-w-4xl mx-auto mb-12 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            {serviceName} i Svendborg
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            Nymann VVS er din <strong>autoriserede VVS-partner</strong> for {serviceName.toLowerCase()} i
            <strong> Svendborg, Nyborg, Ringe, Faaborg</strong> og på hele <strong>Fyn</strong>.
            Med over <strong>30 års erfaring</strong> leverer vi professionelle VVS-løsninger til både
            private og erhverv.
          </p>
        </section>

        {/* Main Content */}
        <TextRightImageSection
          title={serviceName}
          description={content.content.text}
          image={content.content.imageUrl}
          alt={`${serviceName} - Professionel VVS-installatør Svendborg`}
          features={content.content.features}
        />

        {/* Why Choose Us Section*/}
        <section className="max-w-4xl mx-auto my-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
            Hvorfor vælge Nymann VVS til {serviceName.toLowerCase()}?
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white border border-gray-200 rounded-lg p-6 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-bold text-lg mb-2 text-gray-900">Autoriseret VVS</h3>
              <p className="text-gray-600 text-sm">
                Fuldt autoriseret virksomhed med alle certificeringer og forsikringer
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-bold text-lg mb-2 text-gray-900">30+ års erfaring</h3>
              <p className="text-gray-600 text-sm">
                Siden 2022 har vi leveret kvalitets VVS-arbejde på Fyn
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="font-bold text-lg mb-2 text-gray-900">Lokal service</h3>
              <p className="text-gray-600 text-sm">
                Hurtig responstid i Svendborg og hele Fyn
              </p>
            </div>
          </div>
        </section>

        {/* Service Areas */}
        <section className="max-w-4xl mx-auto my-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-6">
            Vi udfører {serviceName.toLowerCase()} på hele Fyn
          </h2>
          <p className="text-center text-gray-700 mb-8 text-lg">
            Fra vores base i Svendborg betjener vi hele Fyn med professionel {serviceName.toLowerCase()}.
            Kontakt os i dag for et uforpligtende tilbud.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-gray-50 border border-gray-200 p-4 rounded-lg text-center">
              <h3 className="font-bold text-gray-900">Svendborg</h3>
              <p className="text-sm text-gray-600 mt-1">Hurtigste service</p>
            </div>
            <div className="bg-gray-50 border border-gray-200 p-4 rounded-lg text-center">
              <h3 className="font-bold text-gray-900">Nyborg</h3>
              <p className="text-sm text-gray-600 mt-1">Lokal ekspert</p>
            </div>
            <div className="bg-gray-50 border border-gray-200 p-4 rounded-lg text-center">
              <h3 className="font-bold text-gray-900">Ringe</h3>
              <p className="text-sm text-gray-600 mt-1">Pålidelig partner</p>
            </div>
            <div className="bg-gray-50 border border-gray-200 p-4 rounded-lg text-center">
              <h3 className="font-bold text-gray-900">Faaborg</h3>
              <p className="text-sm text-gray-600 mt-1">Professionel service</p>
            </div>
          </div>
        </section>

        {/* FAQ Section - Expanded with more questions and detailed answers */}
        <section className="max-w-3xl mx-auto my-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
            Ofte stillede spørgsmål om {serviceName.toLowerCase()}
          </h2>
          <div className="space-y-4">

            {/* Question 1: Price */}
            <details className="bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow group cursor-pointer">
              <summary className="p-6 font-bold text-lg text-gray-900 cursor-pointer flex items-center justify-between list-none">
                <span>Hvad koster {serviceName.toLowerCase()} i Svendborg?</span>
                <span className="text-primary text-2xl group-open:rotate-45 transition-transform flex-shrink-0 ml-4">+</span>
              </summary>
              <div className="px-6 pb-6">
                <p className="text-gray-700 leading-relaxed mb-3">
                  Prisen for {serviceName.toLowerCase()} i Svendborg og på Fyn afhænger af flere faktorer,
                  herunder projektets størrelse, kompleksitet, valg af materialer og den tid, arbejdet tager at udføre.
                  Som autoriseret VVS-virksomhed garanterer vi altid konkurrencedygtige priser kombineret med høj kvalitet.
                </p>
                <p className="text-gray-700 leading-relaxed mb-3">
                  For mindre opgaver kan prisen starte fra 1.500-3.000 kr., mens større projekter naturligvis kræver
                  en mere omfattende vurdering. Vi tilbyder altid en transparent prissætning, hvor du får en klar og
                  detaljeret oversigt over, hvad prisen inkluderer. Der er ingen skjulte omkostninger hos Nymann VVS –
                  hvad vi aftaler, er hvad du betaler.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Vi kommer gerne ud til dig i Svendborg, Nyborg, Ringe, Faaborg eller andre steder på Fyn for at
                  se på opgaven og give dig et præcist, uforpligtende tilbud. Ring til os på <strong>41 33 34 44</strong>,
                  så kan vi aftale en tid, der passer dig. Vi kan ofte give dig et estimat over telefonen baseret på
                  din beskrivelse af projektet.
                </p>
              </div>
            </details>

            {/* Question 2: Response Time */}
            <details className="bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow group cursor-pointer">
              <summary className="p-6 font-bold text-lg text-gray-900 cursor-pointer flex items-center justify-between list-none">
                <span>Hvor hurtigt kan I komme ud til {serviceName.toLowerCase()}?</span>
                <span className="text-primary text-2xl group-open:rotate-45 transition-transform flex-shrink-0 ml-4">+</span>
              </summary>
              <div className="px-6 pb-6">
                <p className="text-gray-700 leading-relaxed mb-3">
                  Som lokal VVS-virksomhed i Svendborg prioriterer vi hurtig service på hele Fyn. For planlagte
                  opgaver tilbyder vi fleksible aftaler, der passer til din tidsplan. Typisk kan vi være hos dig
                  inden for 2-5 arbejdsdage for almindelige opgaver, men det afhænger naturligvis af vores aktuelle
                  bookingsituation og projektets omfang.
                </p>
                <p className="text-gray-700 leading-relaxed mb-3">
                  Ved akutte situationer, hvor der er tale om vandrørsbrud, store lækager eller andre nødsituationer,
                  gør vi vores absolut bedste for at komme ud samme dag eller inden for få timer. Vores normale
                  åbningstid er mandag-fredag 07:00-16:00, men ved alvorlige nødsituationer kan vi i mange tilfælde
                  tilbyde service uden for disse tider.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Med vores base i Svendborg kan vi typisk være hos dig inden for 30-60 minutter i Svendborg og omegn,
                  og inden for 1-2 timer i resten af Fyn, herunder Nyborg, Ringe og Faaborg. Kontakt os på
                  <strong> 41 33 34 44</strong>, så finder vi den hurtigst mulige løsning for dig.
                </p>
              </div>
            </details>

            {/* Question 3: Authorization */}
            <details className="bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow group cursor-pointer">
              <summary className="p-6 font-bold text-lg text-gray-900 cursor-pointer flex items-center justify-between list-none">
                <span>Er I autoriserede til {serviceName.toLowerCase()}?</span>
                <span className="text-primary text-2xl group-open:rotate-45 transition-transform flex-shrink-0 ml-4">+</span>
              </summary>
              <div className="px-6 pb-6">
                <p className="text-gray-700 leading-relaxed mb-3">
                  Ja, Nymann VVS ApS er en fuldt autoriseret VVS-virksomhed med alle nødvendige certificeringer og
                  godkendelser til at udføre professionelt VVS-arbejde i Danmark. Vi er medlem af TEKNIQ Arbejdsgiverne
                  og omfattet af TEKNIQ&apos;s garantiordning, hvilket giver dig som kunde ekstra sikkerhed og tryghed.
                </p>
                <p className="text-gray-700 leading-relaxed mb-3">
                  Som autoriseret VVS-installatør lever vi op til alle gældende lovkrav, sikkerhedsstandarder og
                  brancheregler. Dette betyder, at vi har de nødvendige kompetencer og certificeringer til at arbejde
                  med drikkevandssystemer, afløbssystemer, gasinstallationer, varmepumper og alle andre VVS-relaterede
                  områder. Vi holder os løbende opdateret på ny lovgivning og teknologiske fremskridt gennem
                  efteruddannelse og kurser.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Vores autorisation betyder også, at du er omfattet af TEKNIQ&apos;s garantiordning, som sikrer dig
                  økonomisk dækning, hvis noget skulle gå galt. Du kan altid stole på, at dit VVS-arbejde bliver
                  udført fagligt korrekt og i henhold til alle regler, når du vælger Nymann VVS i Svendborg.
                </p>
              </div>
            </details>

            {/* Question 4: Duration */}
            <details className="bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow group cursor-pointer">
              <summary className="p-6 font-bold text-lg text-gray-900 cursor-pointer flex items-center justify-between list-none">
                <span>Hvor lang tid tager {serviceName.toLowerCase()}?</span>
                <span className="text-primary text-2xl group-open:rotate-45 transition-transform flex-shrink-0 ml-4">+</span>
              </summary>
              <div className="px-6 pb-6">
                <p className="text-gray-700 leading-relaxed mb-3">
                  Tidsrammen for {serviceName.toLowerCase()} varierer betydeligt afhængigt af projektets størrelse
                  og kompleksitet. Mindre opgaver kan ofte udføres på en enkelt dag, typisk inden for 2-6 timer.
                  Større projekter, såsom omfattende renoveringer eller installationer i nybyggeri, kan tage flere
                  dage eller endda uger at gennemføre.
                </p>
                <p className="text-gray-700 leading-relaxed mb-3">
                  Når vi har set på din opgave, giver vi dig altid et klart estimat over, hvor lang tid arbejdet
                  vil tage. Vi lægger stor vægt på at overholde de aftalte tidsfrister og holder dig løbende
                  opdateret om fremdriften. Hvis der skulle opstå uforudsete forhold, der påvirker tidsplanen,
                  informerer vi dig naturligvis med det samme.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Ved akutte opgaver arbejder vi hurtigt for at løse problemet, ofte samme dag. For planlagte
                  projekter planlægger vi arbejdet omhyggeligt, så det passer ind i din hverdag med mindst mulig
                  gene. Kontakt os på <strong>41 33 34 44</strong> for en vurdering af tidsrammen for dit specifikke projekt.
                </p>
              </div>
            </details>

            {/* Question 5: Warranty */}
            <details className="bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow group cursor-pointer">
              <summary className="p-6 font-bold text-lg text-gray-900 cursor-pointer flex items-center justify-between list-none">
                <span>Hvilken garanti får jeg på {serviceName.toLowerCase()}?</span>
                <span className="text-primary text-2xl group-open:rotate-45 transition-transform flex-shrink-0 ml-4">+</span>
              </summary>
              <div className="px-6 pb-6">
                <p className="text-gray-700 leading-relaxed mb-3">
                  Som autoriseret VVS-virksomhed omfattet af TEKNIQ&apos;s garantiordning får du en omfattende sikkerhed
                  på det arbejde, vi udfører. Standard håndværksgarantien dækker fejl og mangler ved vores arbejde
                  i 5 år fra arbejdets aflevering. Dette gælder naturligvis under forudsætning af normal brug og
                  vedligeholdelse.
                </p>
                <p className="text-gray-700 leading-relaxed mb-3">
                  Derudover er du som kunde beskyttet af TEKNIQ&apos;s garantiordning, som sikrer dig økonomisk dækning,
                  hvis vi mod forventning ikke skulle kunne opfylde vores garantiforpligtelser. Producenter af de
                  materialer og komponenter, vi installerer, giver typisk også deres egen produktgaranti, som
                  varierer fra 2 til 10 år afhængigt af produktet.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Vi bruger kun kvalitetsmaterialer fra anerkendte leverandører som Grohe, IFO og andre førende
                  mærker, hvilket sikrer lang levetid og pålidelighed. Ved enhver opgave giver vi dig skriftlig
                  dokumentation for arbejdet og garantierne. Skulle der opstå problemer inden for garantiperioden,
                  står vi naturligvis klar til at løse det hurtigt og professionelt.
                </p>
              </div>
            </details>

            {/* Question 6: Materials */}
            <details className="bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow group cursor-pointer">
              <summary className="p-6 font-bold text-lg text-gray-900 cursor-pointer flex items-center justify-between list-none">
                <span>Hvilke materialer bruger I til {serviceName.toLowerCase()}?</span>
                <span className="text-primary text-2xl group-open:rotate-45 transition-transform flex-shrink-0 ml-4">+</span>
              </summary>
              <div className="px-6 pb-6">
                <p className="text-gray-700 leading-relaxed mb-3">
                  Hos Nymann VVS går vi aldrig på kompromis med kvaliteten af de materialer, vi bruger. Vi arbejder
                  udelukkende med produkter fra anerkendte og pålidelige leverandører som Grohe, IFO, BD, 3A og
                  andre førende mærker inden for VVS-branchen. Disse leverandører er kendt for deres høje
                  kvalitetsstandarder og lange levetid.
                </p>
                <p className="text-gray-700 leading-relaxed mb-3">
                  Valget af materialer afhænger naturligvis af den specifikke opgave og dine ønsker som kunde. Vi
                  rådgiver dig altid om de forskellige muligheder og hjælper dig med at vælge de løsninger, der
                  bedst matcher dine behov og dit budget. Vi kan tilbyde forskellige kvalitetsniveauer, men
                  uanset hvad, sikrer vi os, at materialerne lever op til alle gældende standarder og krav.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Når vi installerer produkter som varmepumper, gulvvarme eller sanitære installationer, sikrer
                  vi os, at alt materiale er certificeret og godkendt til dansk brug. Vi har også fokus på
                  energieffektive og bæredygtige løsninger, der kan hjælpe dig med at spare på energiregningen
                  på lang sigt. Kontakt os for at høre mere om de konkrete materialer til dit projekt.
                </p>
              </div>
            </details>

            {/* Question 7: Service Area */}
            <details className="bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow group cursor-pointer">
              <summary className="p-6 font-bold text-lg text-gray-900 cursor-pointer flex items-center justify-between list-none">
                <span>Kører I ud til hele Fyn med {serviceName.toLowerCase()}?</span>
                <span className="text-primary text-2xl group-open:rotate-45 transition-transform flex-shrink-0 ml-4">+</span>
              </summary>
              <div className="px-6 pb-6">
                <p className="text-gray-700 leading-relaxed mb-3">
                  Ja, med vores base i Svendborg betjener vi hele Fyn med professionel {serviceName.toLowerCase()}.
                  Vores primære serviceområde omfatter Svendborg, Nyborg, Ringe, Faaborg og omkringliggende byer,
                  men vi kører gerne længere ud på Fyn for større projekter eller ved særlige behov.
                </p>
                <p className="text-gray-700 leading-relaxed mb-3">
                  Som lokal VVS-virksomhed kender vi Fyn godt og har kort responstid i hele regionen. I Svendborg
                  og nærmeste omegn kan vi typisk være hos dig inden for 30-60 minutter ved akutte situationer.
                  I resten af Fyn, herunder Nyborg, Ringe, Faaborg og Odense-området, kan vi normalt nå frem
                  inden for 1-2 timer.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Der tilkommer ingen ekstra omkostninger for kørsel inden for vores normale serviceområde på Fyn.
                  For kørsel til mere perifere områder kan der i nogle tilfælde være et mindre kørselsgebyr, men
                  dette aftaler vi altid på forhånd, så der ikke er nogen overraskelser. Ring til os på
                  <strong> 41 33 34 44</strong> for at høre, om vi kan hjælpe dig på din adresse.
                </p>
              </div>
            </details>

            {/* Question 8: What's Included */}
            <details className="bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow group cursor-pointer">
              <summary className="p-6 font-bold text-lg text-gray-900 cursor-pointer flex items-center justify-between list-none">
                <span>Hvad er inkluderet i prisen for {serviceName.toLowerCase()}?</span>
                <span className="text-primary text-2xl group-open:rotate-45 transition-transform flex-shrink-0 ml-4">+</span>
              </summary>
              <div className="px-6 pb-6">
                <p className="text-gray-700 leading-relaxed mb-3">
                  Når vi giver dig et tilbud på {serviceName.toLowerCase()}, får du en komplet oversigt over, hvad
                  prisen inkluderer. Typisk omfatter vores tilbud arbejdsløn, alle nødvendige materialer og
                  komponenter, transport til og fra arbejdsstedet samt oprydning efter arbejdet. Vi tror på
                  transparent prissætning uden skjulte omkostninger.
                </p>
                <p className="text-gray-700 leading-relaxed mb-3">
                  Før vi starter arbejdet, gennemgår vi altid opgaven grundigt med dig, så du ved præcis, hvad
                  der skal laves, hvilke materialer der bruges, og hvad den endelige pris bliver. Hvis der under
                  arbejdet skulle opstå uforudsete forhold, der kræver ekstra arbejde eller materialer, informerer
                  vi dig naturligvis med det samme og aftaler den videre fremgangsmåde.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Efter arbejdets afslutning får du en detaljeret faktura, der viser, hvad du betaler for. Du får
                  også alle relevante garantibeviser og dokumentation for de installerede produkter. Hos Nymann VVS
                  stræber vi efter at skabe en problemfri oplevelse fra start til slut, hvor du ved, hvad du får,
                  og hvad det koster. Kontakt os for et uforpligtende tilbud på dit projekt.
                </p>
              </div>
            </details>

          </div>
        </section>
      </div>

      {/* Tekniq Banner */}
      <div className="w-full flex justify-center items-center py-8 px-4 bg-gray-50">
        <div className="text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Autoriseret under TEKNIQ&apos;s garantiordning
          </h3>
          <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
            Som medlem af TEKNIQ Arbejdsgiverne og omfattet af garantiordningen får du sikkerhed for
            korrekt udført VVS-arbejde i Svendborg og på Fyn.
          </p>
          <Image
            src={Tekniqs}
            alt="TEKNIQ garanti - Autoriseret VVS Svendborg"
            className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg h-auto mx-auto"
          />
        </div>
      </div>

      {/* References filtered by tags */}
      {filteredReferences.length > 0 && (
        <section className="bg-white py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">
              Se vores projekter med {serviceName.toLowerCase()}
            </h2>
            <p className="text-center text-gray-700 mb-10 max-w-2xl mx-auto">
              Vi har mange års erfaring med {serviceName.toLowerCase()} i Svendborg og på Fyn.
              Se nogle af vores tidligere projekter nedenfor.
            </p>
            <ReferencesList references={filteredReferences} />
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="bg-primary/5 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Klar til at komme i gang med dit projekt?
          </h2>
          <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
            Kontakt Nymann VVS i dag for et uforpligtende tilbud på {serviceName.toLowerCase()} i
            Svendborg og på Fyn. Vi står klar til at hjælpe dig.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+4541333444"
              className="inline-flex items-center justify-center bg-primary text-white px-8 py-4 rounded-lg font-bold hover:bg-primary/90 transition-colors text-lg"
            >
              <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Ring 41 33 34 44
            </a>
            <a
              href="/kontakt"
              className="inline-block bg-white text-primary border-2 border-primary px-8 py-4 rounded-lg font-semibold hover:bg-primary hover:text-white transition-colors text-lg"
            >
              Send en besked
            </a>
          </div>
        </div>
      </section>

      <Contact />
      <ContactUsBanner />
      <Footer />
    </>
  );
}