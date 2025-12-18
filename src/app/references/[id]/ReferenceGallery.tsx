'use client';

import ContactForm from "@/app/componets/contactform/ContactForm";
import Image, { StaticImageData } from "next/image";
import { useState, useEffect } from "react";

interface Reference {
    title: string;
    description: string;
    images: (string | StaticImageData)[];
    customer: string;
    location?: string;
    refrenceDate?: string;
}

interface Props {
    reference: Reference;
}

export default function ReferenceGallery({ reference }: Props) {
    const [carouselIndex, setCarouselIndex] = useState(0);
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedImage, setSelectedImage] = useState<string | StaticImageData>("");
    const [fade, setFade] = useState(false);

    useEffect(() => {
        let timeout: NodeJS.Timeout;

        const cycleImage = () => {
            // Fade in
            setFade(true);
            timeout = setTimeout(() => {
                timeout = setTimeout(() => {
                    setFade(false);
                    timeout = setTimeout(() => {
                        setCarouselIndex((prev) => (prev + 1) % reference.images.length);
                        cycleImage();
                    }, 1500);
                }, 5000);
            }, 1500);
        };

        cycleImage();

        return () => clearTimeout(timeout);
    }, [reference.images.length]);

    const openModal = (img: string | StaticImageData) => {
        setSelectedImage(img);
        setModalOpen(true);
    };

    const closeModal = () => {
        setModalOpen(false);
        setSelectedImage("");
    };

    const nextImage = (e: React.MouseEvent) => {
        e.stopPropagation();
        setCarouselIndex((prev) => (prev + 1) % reference.images.length);
    };

    const prevImage = (e: React.MouseEvent) => {
        e.stopPropagation();
        setCarouselIndex((prev) => (prev - 1 + reference.images.length) % reference.images.length);
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-white py-20">
            {/* Hero Carousel Section */}
            <div className="relative w-full bg-gradient-to-b from-gray-200 to-gray-200 py-6 mb-10">
                <div className="container mx-auto px-4 py-4 md:py-6">
                    <div className="relative w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[650px] rounded-2xl overflow-hidden shadow-2xl">
                        <Image
                            src={reference.images[carouselIndex]}
                            alt={`${reference.title} ${carouselIndex + 1}`}
                            fill
                            className={`object-cover transition-opacity duration-[1500ms] ${fade ? 'opacity-100' : 'opacity-0'}`}
                            priority
                        />

                        {/* Carousel Navigation Buttons */}
                        <button
                            onClick={prevImage}
                            className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-all duration-300 backdrop-blur-sm"
                            aria-label="Previous image"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                            </svg>
                        </button>
                        <button
                            onClick={nextImage}
                            className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-all duration-300 backdrop-blur-sm"
                            aria-label="Next image"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </button>

                        {/* Image Counter */}
                        <div className="absolute bottom-4 right-4 bg-black/50 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium">
                            {carouselIndex + 1} / {reference.images.length}
                        </div>
                    </div>
                </div>
            </div>

            {/* Project Information Section */}
            <div className="container mx-auto px-4 py-2 md:py-4">
                <div className="max-w-4xl mx-auto">
                    {/* Title */}
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 text-gray-900 leading-tight">
                        {reference.title}
                    </h1>

                    {/* Meta Information */}
                    <div className="flex flex-wrap gap-4 mb-6">
                        <div className="flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full">
                            <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                            <span className="text-sm font-medium text-gray-700">{reference.customer}</span>
                        </div>
                        {reference.location && (
                            <div className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full">
                                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                <span className="text-sm font-medium text-gray-700">{reference.location}</span>
                            </div>
                        )}
                        {reference.refrenceDate && (
                            <div className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full">
                                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                                <span className="text-sm font-medium text-gray-700">
                                    {new Date(reference.refrenceDate).toLocaleDateString('da-DK', { year: 'numeric', month: 'long' })}
                                </span>
                            </div>
                        )}
                    </div>

                    {/* Description */}
                    <div className="prose prose-lg max-w-none">
                        <p className="text-lg text-gray-700 leading-relaxed">
                            {reference.description}
                        </p>
                    </div>
                </div>
            </div>

            {/* Image Gallery Grid */}
            <div className="container mx-auto px-4 py-10">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Projektbilleder</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                    {reference.images.map((img, i) => (
                        <div
                            key={i}
                            className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer shadow-md hover:shadow-2xl transition-all duration-300"
                            onClick={() => openModal(img)}
                        >
                            <Image
                                src={img}
                                alt={`${reference.title} ${i + 1}`}
                                fill
                                className="object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                            {/* Hover Overlay */}
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
                                <svg
                                    className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
                                </svg>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Lightbox Modal */}
            {modalOpen && (
                <div
                    className="fixed inset-0 bg-black/90 flex items-center justify-center z-[200] p-4"
                    onClick={closeModal}
                >
                    <div className="relative w-full max-w-7xl h-full flex items-center justify-center">
                        {/* Close Button */}
                        <button
                            onClick={closeModal}
                            className="fixed top-4 right-4 sm:top-8 sm:right-8 text-white hover:text-gray-300 transition-colors z-[200] bg-black/50 hover:bg-black/70 rounded-full p-3 backdrop-blur-sm"
                            aria-label="Close modal"
                        >
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>

                        {/* Image */}
                        <div className="relative w-full h-full flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
                            <Image
                                src={selectedImage}
                                alt="Expanded view"
                                width={1600}
                                height={1200}
                                className="max-w-full max-h-full object-contain rounded-lg"
                                onClick={closeModal}
                            />
                        </div>
                    </div>
                </div>
            )}

            {/* Contact Section */}
            <div className="bg-gradient-to-b from-gray-50 to-white py-16 md:py-20">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto text-center mb-10">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                            Interesseret i et lignende projekt?
                        </h2>
                        <p className="text-lg text-gray-600">
                            Kontakt os i dag for et uforpligtende tilbud på dit næste VVS-projekt
                        </p>
                    </div>
                    <ContactForm />
                </div>
            </div>
        </div>
    );
}