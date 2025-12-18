'use client'
import Working from '../../../../../public/assets/Working.jpg';
import TextLeftImageSection from "../../TextLeftImageSection/TextLeftImageSection";

const features = [
    {
        heading: 'Erfaring og kvalitet i fokus',
        text: 'Hos Nymann VVS forener vi faglig stolthed med moderne løsninger - og vi går aldrig på kompromis med kvaliteten. Uanset om du har brug for hjælp til nybyg, renovering eller service af dine installationer, får du en pålidelig og professionel samarbejdspartner, der forstår dine behov. Vi arbejder på hele Fyn – med udgangspunkt i Svendborg – og leverer skræddersyede løsninger til både private og erhverv. Med vores autorisation,og 30 års erfaring og lokale kendskab er du sikret et VVS-arbejde, der holder i længden.',
    },
];


export default function WhyChooseUs() {
    return (
        <TextLeftImageSection
            image={Working}

            title={
                <>
                    Hvorfor vælge <span className="text-primary">Nymann VVS</span>?
                </>
            } alt="Hvorfor vælge Nymann VVS?"
            description="Nymann VVS er din autoriserede og lokale VVS-partner på hele Fyn. Vi kombinerer mange års erfaring med moderne løsninger og leverer høj kvalitet – hver gang."
            features={features}

        />
    );
}

