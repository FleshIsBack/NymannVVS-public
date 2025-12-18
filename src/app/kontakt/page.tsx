"use client";

// import Image from "next/image";
import Navbar from "../componets/navbar/Navbar";
import Footer from "../componets/footer/Footer";
import Contact from "../componets/LandingPage/contact/Contact";
// import heroImage from "../../../public/assets/Working.jpg";
import CookieConsentBanner from "../componets/CookieConsentBanner/CookieConsentBanner";
import ContactUsBanner from "../componets/contactUsBanner/ContactUsBanner";

export default function ContactPage() {
    return (
        <>
            <CookieConsentBanner />
            <Navbar />

            <main className="container mx-auto py-20 px-4">
                {/* Hero Image */}
                {/* <div className="relative w-full aspect-[4/2] sm:aspect-[16/5] mb-12 rounded-2xl overflow-hidden">
                    <Image
                        src={heroImage}
                        alt={"Kontakt os"}
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/30 text-center px-4">
                        <h1 className="mt-20 mb-6 text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white drop-shadow-md">
                            Kontakt os
                        </h1>
                        <h2 className="text-lg sm:text-2xl md:text-3xl text-gray-200 drop-shadow-md">
                            Vi står klar til at hjælpe dig med dine VVS-behov
                        </h2>
                    </div>
                </div> */}

                {/* Contact Info */}
                {/* <section className="max-w-3xl mx-auto mb-16 text-center px-4">
                    <h2 className="text-3xl font-bold text-gray-900 mb-6">
                        Kom i <span className="text-primary">kontakt</span>
                    </h2>
                    <p className="text-gray-700 mb-4">
                        Du er altid velkommen til at kontakte os med spørgsmål, for at få et
                        uforpligtende tilbud eller for at høre mere om vores services. Vi
                        bestræber os på at besvare alle henvendelser så hurtigt som muligt.
                    </p>
                </section> */}

                {/* Contact Form */}
                {/* <section className="max-w-3xl mx-auto mb-16 px-4">
                    <Contact />
                </section> */}
                <Contact />

                {/* Optional Google Maps Embed */}
                <section className="mx-auto px-4">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d60551.35009964772!2d10.646991!3d55.029997!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x464d35a2f746ee1d%3A0x486b75c861df558b!2sNymann%20VVS!5e1!3m2!1sda!2sdk!4v1758574992867!5m2!1sda!2sdk"
                        width="100%"
                        height="400"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="rounded-2xl shadow-xl"
                    ></iframe>
                </section>

            </main>
            <ContactUsBanner />
            <Footer />
        </>
    );
}