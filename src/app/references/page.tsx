'use client';

import { useState, useEffect } from 'react';
import ReferenceCard, { Reference } from '../componets/refrencecard/ReferenceCard';
import { FaSpinner, FaFilter, FaSearch } from 'react-icons/fa';
import Navbar from '../componets/navbar/Navbar';
import Footer from '../componets/footer/Footer';
import CookieConsentBanner from '../componets/CookieConsentBanner/CookieConsentBanner';
import ContactUsBanner from '../componets/contactUsBanner/ContactUsBanner';

export default function ReferencesPage() {
    const [references, setReferences] = useState<Reference[]>([]);
    const [filteredReferences, setFilteredReferences] = useState<Reference[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedTag, setSelectedTag] = useState<string>('all');

    useEffect(() => {
        const fetchReferences = async () => {
            try {
                const response = await fetch('https://ram-insight.com/api/Refrence');

                if (response.ok) {
                    const data = await response.json();
                    setReferences(data);
                    setFilteredReferences(data);
                } else {
                    setError('Kunne ikke indlæse referencer');
                }
            } catch (err) {
                setError('Der opstod en fejl ved indlæsning af referencer');
                console.error('Error fetching references:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchReferences();
    }, []);

    // Filter references based on search and tag
    useEffect(() => {
        let filtered = [...references];

        // Filter by search query
        if (searchQuery.trim()) {
            const query = searchQuery.toLowerCase();
            filtered = filtered.filter(ref =>
                ref.title.toLowerCase().includes(query) ||
                ref.description.toLowerCase().includes(query) ||
                ref.customer.toLowerCase().includes(query) ||
                ref.location.toLowerCase().includes(query)
            );
        }

        // Filter by tag
        // if (selectedTag !== 'all') {
        //     filtered = filtered.filter(ref =>
        //         ref.tags.includes(selectedTag)
        //     );
        // }

        setFilteredReferences(filtered);
    }, [searchQuery, selectedTag, references]);

    return (
        <>
            <CookieConsentBanner />
            <Navbar />
            <div className="min-h-screen bg-gradient-to-br py-44">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Header Section */}
                    <div className="text-center mb-12">
                        <h1 className="text-4xl md:text-5xl font-bold  mb-4">
                            Vores Referencer
                        </h1>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Se udvalgte projekter og læs hvad vores kunder siger om deres oplevelser med Nymann VVS
                        </p>
                    </div>

                    {/* Loading State */}
                    {loading && (
                        <div className="flex flex-col items-center justify-center py-20">
                            <FaSpinner className="w-12 h-12 text-primary animate-spin mb-4" />
                            <p className="text-gray-600">Indlæser referencer...</p>
                        </div>
                    )}

                    {/* Error State */}
                    {error && (
                        <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center max-w-md mx-auto">
                            <p className="text-red-600 font-medium">{error}</p>
                            <button
                                onClick={() => window.location.reload()}
                                className="mt-4 px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                            >
                                Prøv igen
                            </button>
                        </div>
                    )}

                    {/* References Grid */}
                    {!loading && !error && filteredReferences.length > 0 && (
                        <>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {filteredReferences.map((reference) => (
                                    <ReferenceCard key={reference.id} reference={reference} />
                                ))}
                            </div>

                            {/* Results count */}
                            <div className="text-center mt-8 text-gray-600">
                                Viser {filteredReferences.length} af {references.length} projekter
                            </div>
                        </>
                    )}

                    {/* No results from filter/search */}
                    {!loading && !error && references.length > 0 && filteredReferences.length === 0 && (
                        <div className="text-center py-20">
                            <div className="bg-gray-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                                <FaSearch className="w-10 h-10 text-gray-400" />
                            </div>
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">
                                Ingen resultater fundet
                            </h3>
                            <p className="text-gray-600 mb-4">
                                Prøv at justere dine søgekriterier eller filtre
                            </p>
                            <button
                                onClick={() => {
                                    setSearchQuery('');
                                    setSelectedTag('all');
                                }}
                                className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
                            >
                                Ryd filtre
                            </button>
                        </div>
                    )}

                    {/* Empty State - No references at all */}
                    {!loading && !error && references.length === 0 && (
                        <div className="text-center py-20">
                            <div className="bg-gray-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                                <FaFilter className="w-10 h-10 text-gray-400" />
                            </div>
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">
                                Ingen referencer endnu
                            </h3>
                            <p className="text-gray-600">
                                Der er ingen referencer at vise i øjeblikket.
                            </p>
                        </div>
                    )}
                </div>
            </div>
            <ContactUsBanner />
            <Footer />
        </>
    );
}