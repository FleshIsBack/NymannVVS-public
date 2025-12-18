import type { StaticImageData } from "next/image";
import project1a from "../../../../public/assets/Working.jpg";
import project1b from "../../../../public/assets/car_banner.jpeg";
import project2a from "../../../../public/assets/car_banner.jpeg";

export interface Reference {
    id: number;
    title: string;
    description: string;
    images: StaticImageData[];
    customer: string;
    location?: string;
}

export const references: Reference[] = [
    {
        id: 1,
        title: "Komplet badeværelsesrenovering",
        description:
            "Vi hjalp kunden i Roskilde med et helt nyt badeværelse – inkl. VVS-installationer, gulvvarme og moderne armaturer.",
        images: [project1a, project1b, project1a],
        customer: "Privat kunde",
        location: "Roskilde",
    },
    {
        id: 2,
        title: "Installation af ny varmepumpe",
        description:
            "En familie i Næstved fik installeret en energieffektiv varmepumpe, som reducerede varmeregningen betydeligt.",
        images: [project2a],
        customer: "Familiehus",
        location: "Næstved",
    },
];
