"use client";

import Image, { StaticImageData } from "next/image";

type Feature = {
    heading: string;
    text: string;
};

type TextImageSectionProps = {
    image: string | StaticImageData; // Accept both types
    title: string;
    alt: string;
    description: string;
    features: Feature[];
    reverse?: boolean;
};
// type TextImageSectionProps = {
//     image: StaticImageData;
//     title: string;
//     alt: string;
//     description: string;
//     features: Feature[];
//     reverse?: boolean;
// };
export default function TextRightImageSection({
    image,
    title,
    description,
    alt,
    features,
    reverse = false,
}: TextImageSectionProps) {
    const renderTextWithLineBreaks = (text: string) =>
        text.split("\n").map((line, index) => (
            <span key={index}>
                {line}
                <br />
            </span>
        ));

    return (
        <section className="container mx-auto px-4 py-10">
            <div
                className={`max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-start ${reverse ? "md:flex-row-reverse" : ""
                    }`}
            >
                {/* Image */}
                <div className="w-full h-full flex justify-center">
                    <div className="relative w-full max-w-md aspect-[4/3] rounded-xl overflow-hidden shadow-lg">
                        <Image src={image} alt={alt} fill className="object-cover shadow-lg" priority />
                    </div>
                </div>

                {/* Text Content */}
                <div className="w-full max-w-2xl mx-auto text-center md:text-left self-center">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">{title}</h2>
                    <p className="text-gray-700 mb-6">{renderTextWithLineBreaks(description)}</p>

                    <div className="space-y-6">
                        {features.map((feature, index) => (
                            <div key={index}>
                                <h3 className="text-lg font-semibold text-gray-900">{feature.heading}</h3>
                                <p className="text-md text-gray-700 mt-2 text-justify">
                                    {renderTextWithLineBreaks(feature.text)}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
