'use client';

import { StaticImageData } from 'next/image';
import ReferenceCard from '../refrencecard/ReferenceCard';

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

type Props = {
    references: Reference[];
};

export default function ReferencesList({ references }: Props) {
    if (!references || references.length === 0) {
        return (
            <section className="container mx-auto px-4 py-16">
                <h2 className="text-3xl font-bold text-center mb-10">Referencer</h2>
                <p className="text-center text-gray-600">Ingen referencer fundet for denne service.</p>
            </section>
        );
    }

    return (
        <section className="container mx-auto px-4 py-16">
            <h2 className="text-3xl font-bold text-center mb-10">Referencer</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {references.map((ref) => (
                    <ReferenceCard key={ref.id} reference={ref} />
                ))}
            </div>
        </section>
    );
}