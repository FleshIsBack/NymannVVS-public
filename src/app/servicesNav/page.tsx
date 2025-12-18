'use client';

import Navbar from "@/app/componets/navbar/Navbar";
import OurSolutions from "../componets/oursolutions/OurSolutions";

export default function ServicesPage() {



    return (
        <>
            <Navbar />
            <main className="py-20">
                <OurSolutions />
            </main>
        </>
    )
}