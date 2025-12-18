'use client';

import React from 'react';
import Navbar from '../componets/navbar/Navbar';
import Footer from '../componets/footer/Footer';

export default function CookiePolicyPage() {
    return (
        <>
            <Navbar />
            <main className="container mx-auto py-20 px-4">
                <div className="max-w-3xl mx-auto p-6 text-gray-800 leading-relaxed">
                    <h1 className="text-2xl font-bold mb-4">
                        Privatlivs- og Cookiepolitik hos Nymann VVS
                    </h1>

                    <h2 className="text-xl font-semibold mt-6 mb-2">Introduktion</h2>
                    <p>
                        Når du besøger vores hjemmeside, indsamles der oplysninger om dig, som
                        bruges til at tilpasse og forbedre indholdet samt til at øge værdien af
                        de annoncer, du ser. Hvis du ikke ønsker, at vi indsamler oplysninger,
                        kan du slette dine cookies (se vejledning nedenfor) og undlade videre
                        brug af hjemmesiden.
                    </p>
                    <p>
                        Nedenfor kan du læse mere om, hvilke informationer vi indsamler, hvad de
                        bruges til, og hvilke tredjeparter der har adgang til dem.
                    </p>

                    <h2 className="text-xl font-semibold mt-6 mb-2">Cookies</h2>
                    <p>
                        Vores hjemmeside anvender cookies – små tekstfiler, som gemmes på din
                        enhed med det formål at:
                    </p>
                    <ul className="list-disc ml-6">
                        <li>Gøre hjemmesiden brugbar (nødvendige cookies).</li>
                        <li>Måle trafik og brugeradfærd (statistikcookies via Google Analytics).</li>
                        <li>
                            Målrette annoncer via tredjepart (marketingcookies, bl.a. Google Ads og
                            Facebook).
                        </li>
                    </ul>
                    <p>Cookies kan ikke indeholde skadelig kode (som fx virus).</p>

                    <h3 className="text-lg font-semibold mt-4 mb-2">Nødvendige cookies</h3>
                    <p>
                        Disse er påkrævede for, at hjemmesiden kan fungere korrekt. De husker fx
                        om du er logget ind, eller hvad du har lagt i en indsendelsesformular.
                    </p>

                    <h3 className="text-lg font-semibold mt-4 mb-2">Statistikcookies</h3>
                    <p>
                        Vi bruger Google Analytics til at måle besøgstal og brugeradfærd, så vi
                        kan forbedre hjemmesidens indhold. Data behandles anonymt.
                    </p>

                    <h3 className="text-lg font-semibold mt-4 mb-2">Marketingcookies</h3>
                    <p>Vi anvender marketingcookies fra:</p>
                    <ul className="list-disc ml-6">
                        <li>
                            <strong>Google Ads</strong> – bruges til at måle effektiviteten af vores
                            annoncer og vise dig relevante reklamer.
                        </li>
                        <li>
                            <strong>Facebook Pixel</strong> – gør det muligt for os at målrette
                            annoncer til besøgende på hjemmesiden, både på Facebook og Instagram.
                        </li>
                    </ul>

                    <h2 className="text-xl font-semibold mt-6 mb-2">Samtykke til cookies</h2>
                    <p>Når du besøger hjemmesiden første gang, præsenteres du for et cookie-banner. Her kan du:</p>
                    <ul className="list-disc ml-6">
                        <li>Acceptere alle cookies</li>
                        <li>Afvise unødvendige cookies</li>
                        <li>Tilpasse dine indstillinger</li>
                    </ul>
                    <p>
                        Du kan altid ændre dit samtykke eller trække det tilbage via linket
                        “Cookieindstillinger” nederst på siden.
                    </p>
                    <h2 className="text-xl font-semibold mt-6 mb-2">Personoplysninger</h2>
                    <h3 className="text-lg font-semibold mt-4 mb-2">Indsamling</h3>
                    <p>Vi indsamler kun personoplysninger, du selv afgiver – fx når du:</p>
                    <ul className="list-disc ml-6">
                        <li>Kontakter os via kontaktformular eller e-mail.</li>
                        <li>Tilmeldes nyhedsbrev.</li>
                        <li>Giver samtykke til marketing (Google Ads, Facebook).</li>
                    </ul>

                    <h3 className="text-lg font-semibold mt-4 mb-2">Formål</h3>
                    <ul className="list-disc ml-6">
                        <li>At besvare din henvendelse.</li>
                        <li>At udføre og levere aftalte ydelser.</li>
                        <li>At forbedre vores hjemmeside og markedsføring.</li>
                        <li>At målrette relevante annoncer via Google og Facebook.</li>
                    </ul>

                    <h3 className="text-lg font-semibold mt-4 mb-2">Opbevaring</h3>
                    <p>
                        Vi gemmer kun dine oplysninger så længe, det er nødvendigt i forhold til
                        formålet, eller så længe lovgivningen kræver det (fx bogføringsloven).
                    </p>

                    <h3 className="text-lg font-semibold mt-4 mb-2">Videregivelse</h3>
                    <p>
                        Personoplysninger videregives aldrig uden dit samtykke, men vi bruger
                        betroede samarbejdspartnere (databehandlere) til fx hosting, statistik og
                        markedsføring.
                    </p>
                    <p>
                        Alle databehandlere er underlagt databehandleraftaler og behandler kun
                        oplysninger på vores vegne.
                    </p>

                    <h2 className="text-xl font-semibold mt-6 mb-2">Dine rettigheder</h2>
                    <p>
                        Du har ret til at få indsigt i, hvilke personoplysninger vi har
                        registreret om dig. Du kan også bede om at få rettet eller slettet
                        oplysninger. Derudover kan du gøre indsigelse mod vores behandling eller
                        trække dit samtykke tilbage.
                    </p>
                    <p>
                        Ønsker du at gøre brug af dine rettigheder, kan du kontakte os (se info
                        nedenfor).
                    </p>
                    <p>
                        Hvis du vil klage over vores behandling af dine oplysninger, kan du
                        henvende dig til Datatilsynet ({" "}
                        <a
                            href="https://www.datatilsynet.dk"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 underline"
                        >
                            www.datatilsynet.dk
                        </a>
                        ).
                    </p>

                    <h2 className="text-xl font-semibold mt-6 mb-2">Kontakt</h2>
                    <address className="not-italic">
                        <p>Nymann VVS</p>
                        <p>Tlf. 41 33 33 34 44</p>
                        <p>rene@nymann-vvs.dk</p>
                        <p>CVR: 43453718</p>
                    </address>
                </div>
            </main>
            <Footer />
        </>
    );
}