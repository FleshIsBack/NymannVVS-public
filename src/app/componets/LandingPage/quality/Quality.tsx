'use client';

import tryghed from '../../../../../public/assets/Tryghed.jpg';
import TextRightImageSection from '../../TextRightImageSection/TextRightImageSection';
const features = [
    {
        heading: 'Grundighed i alle detaljer',
        text: 'Når du vælger Nymann VVS, vælger du et firma, der tager hånd om selv de mindste detaljer. Vi går systematisk til værks og udfører alle opgaver med stor omhu – fra første rådgivning til færdigt arbejde. Vores løsninger er gennemtænkte og baseret på mange års erfaring, så du kan føle dig tryg ved, at alt fungerer som det skal – både nu og på lang sigt.',
    },
    {
        heading: 'Kvalitet du kan mærke',
        text: 'Vi mener, at godt VVS-arbejde ikke kun skal ses, men også mærkes i hverdagen. Det betyder stabile installationer, jævn varmefordeling, korrekt afløb og et indeklima i balance. Kvalitet handler for os ikke kun om materialer – men også om god service, faglig stolthed og evnen til at levere løsninger, der skaber værdi for dig som kunde.',
    },
    {
        heading: 'Autoriseret og ansvarlig',
        text: 'Som autoriseret VVS-virksomhed lever vi op til alle gældende krav og lovgivning – og vi tager vores ansvar alvorligt. Vi holder os løbende opdateret på ny teknologi og de mest energieffektive løsninger. Uanset om du står overfor en større renovering, nybyg eller blot en mindre reparation, kan du regne med, at arbejdet udføres korrekt, sikkert og med høj kvalitet fra start til slut.',
    },
];

export default function Quality() {
    return (
        <TextRightImageSection
            image={tryghed}
            alt="Tryghed"
            title="Din tryghed starter med vores kvalitet"
            description="Vi går op i godt håndværk, detaljer og løsninger der holder. Her er, hvad du kan forvente som kunde hos Nymann VVS:"
            features={features}
        />
    );
}
