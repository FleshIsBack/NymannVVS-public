import Navbar from "@/app/componets/navbar/Navbar";
import Footer from "@/app/componets/footer/Footer";
import ReferenceGallery from "./ReferenceGallery";

type Props = {
    params: Promise<{ id: string }>;
};

export default async function ReferencePage({ params }: Props) {
    const { id } = await params;

    // Fetch reference data from your API
    const res = await fetch(`https://ram-insight.com/api/refrence/${id}`);

    if (!res.ok) {
        console.error("Failed to fetch reference:", res.statusText);
        return <div>Failed to load reference</div>;
    }

    const reference = await res.json();

    if (!reference) {
        return <div>404 - Reference Not Found</div>;
    }

    return (
        <>
            <Navbar />
            <ReferenceGallery reference={reference} />

            <Footer />
        </>
    );
}
