'use client';

import Image, { StaticImageData } from "next/image";
import Link from "next/link";

interface Tag {
    id: number;
    name: string;
}

export type Reference = {
    id: number;
    title: string;
    description: string;
    customer: string;
    location: string;
    refrenceDate: string;
    tags?: Tag[] | number[];
    images?: string[] | StaticImageData[]; // Allow both types
    createdAt?: string;
    updatedAt?: string;
};

type ReferenceCardProps = {
    reference: Reference;
};

export default function ReferenceCard({ reference }: ReferenceCardProps) {
    return (
        <Link href={`/references/${reference.id}`}>
            <div className="group bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-2xl transition-all duration-300 h-full flex flex-col">
                {/* Image */}
                <div className="relative w-full aspect-[4/3] overflow-hidden">
                    {reference.images && reference.images.length > 0 ? (
                        <Image
                            src={reference.images[0]}
                            alt={reference.title}
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
                            <span className="text-gray-400 text-sm">Intet billede</span>
                        </div>
                    )}
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300" />
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-2xl font-bold mb-3 text-gray-900 group-hover:text-primary transition-colors duration-300">
                        {reference.title}
                    </h3>

                    {/* Meta Information */}
                    <div className="flex flex-wrap gap-3 mb-4">
                        <div className="flex items-center gap-2 bg-primary/10 px-3 py-1.5 rounded-full">
                            <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                            <span className="text-xs font-medium text-gray-700">{reference.customer}</span>
                        </div>
                        {reference.location && (
                            <div className="flex items-center gap-2 bg-gray-100 px-3 py-1.5 rounded-full">
                                <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                <span className="text-xs font-medium text-gray-700">{reference.location}</span>
                            </div>
                        )}
                        {reference.refrenceDate && (
                            <div className="flex items-center gap-2 bg-gray-100 px-3 py-1.5 rounded-full">
                                <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                                <span className="text-xs font-medium text-gray-700">
                                    {new Date(reference.refrenceDate).toLocaleDateString('da-DK', {
                                        year: 'numeric',
                                        month: 'long'
                                    })}
                                </span>
                            </div>
                        )}
                    </div>

                    <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed flex-grow">
                        {reference.description}
                    </p>

                    <div className="flex items-center gap-2 text-primary font-medium group-hover:gap-3 transition-all duration-300">
                        <span>Læs mere</span>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </div>
                </div>
            </div>
        </Link>
    );
}