'use client';

import Image from "next/image";
import contact from '../../../../../public/assets/contactImage.jpg';
import ContactForm from "../../contactform/ContactForm";

export default function Contact() {
    return (
        <section className="mx-auto px-4 py-6">
            {/* Hero with background image - hidden on small & tablets, shown only on lg+ */}
            <div className="relative w-full max-w-7xl mx-auto rounded-2xl overflow-hidden hidden lg:block shadow-lg">
                <div className="absolute inset-0 -z-10 ">
                    <Image
                        src={contact}
                        alt="Kontakt os"
                        fill
                        className="object-cover w-full h-full"
                        // shift the image down a bit so the crop shows a better area; adjust the Y% as needed
                        style={{ objectPosition: '50% 60%' }}
                    />
                </div>
                <div className="relative z-10 flex items-center justify-center p-10 py-40 bg-black/40 text-white">
                    {/* Optional text overlay */}
                </div>
            </div>

            {/* Contact form - always visible */}
            <div className="lg:-mt-20">
                <ContactForm />
            </div>
        </section>
    );
}
