'use client';

import { useEffect, useState } from 'react';
import Cookies from 'js-cookie';
import { FaCookie, FaTimes } from 'react-icons/fa';

export default function CookieConsentBanner() {
    const [visible, setVisible] = useState(false);
    const [isAnimating, setIsAnimating] = useState(false);

    useEffect(() => {
        const consent = Cookies.get('cookie-consent');
        if (!consent) {
            // Delay showing to allow page to load
            setTimeout(() => {
                setVisible(true);
                setIsAnimating(true);
            }, 500);
        }
    }, []);

    const handleAccept = () => {
        Cookies.set('cookie-consent', 'accepted', { expires: 180 });
        setIsAnimating(false);
        setTimeout(() => setVisible(false), 300);
    };

    const handleDecline = () => {
        Cookies.set('cookie-consent', 'declined', { expires: 180 });
        setIsAnimating(false);
        setTimeout(() => setVisible(false), 300);
    };

    const handleClose = () => {
        setIsAnimating(false);
        setTimeout(() => setVisible(false), 300);
    };

    if (!visible) return null;

    return (
        <>
            {/* Backdrop overlay */}
            <div
                className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-[200] transition-opacity duration-300 ${isAnimating ? 'opacity-100' : 'opacity-0'
                    }`}
                onClick={handleClose}
            />

            {/* Cookie popup */}
            <div className="fixed inset-0 z-[201] flex items-center justify-center p-4 pointer-events-none">
                <div
                    className={`bg-white rounded-2xl shadow-2xl max-w-md w-full pointer-events-auto transform transition-all duration-300 ${isAnimating ? 'scale-100 opacity-100 translate-y-0' : 'scale-95 opacity-0 translate-y-4'
                        }`}
                >
                    {/* Close button */}
                    <button
                        onClick={handleClose}
                        className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-full hover:bg-gray-100"
                        aria-label="Close"
                    >
                        <FaTimes className="w-5 h-5" />
                    </button>

                    {/* Content */}
                    <div className="p-8">
                        {/* Icon header */}
                        <div className="flex items-center justify-center mb-6">
                            <div className="bg-primary/10 p-4 rounded-full">
                                <FaCookie className="w-8 h-8 text-primary" />
                            </div>
                        </div>

                        {/* Title */}
                        <h2 className="text-2xl font-bold text-gray-800 text-center mb-3">
                            Cookie Indstillinger
                        </h2>

                        {/* Description */}
                        <p className="text-sm text-gray-600 text-center mb-6 leading-relaxed">
                            Vi bruger cookies til at forbedre din oplevelse på vores hjemmeside.
                            Cookies hjælper os med at forstå, hvordan du bruger siden, og giver os
                            mulighed for at tilpasse indholdet til dine behov.
                        </p>

                        {/* Additional info */}
                        <div className="bg-gray-50 rounded-lg p-4 mb-6">
                            <h3 className="text-sm font-semibold text-gray-800 mb-2">
                                Hvad bruger vi cookies til?
                            </h3>
                            <ul className="text-xs text-gray-600 space-y-1">
                                <li className="flex items-start">
                                    <span className="text-primary mr-2">•</span>
                                    <span>Forbedre sidens funktionalitet og ydeevne</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-primary mr-2">•</span>
                                    <span>Analysere trafik og brugeradfærd</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-primary mr-2">•</span>
                                    <span>Huske dine præferencer</span>
                                </li>
                            </ul>
                        </div>

                        {/* Action buttons */}
                        <div className="flex flex-col gap-3">
                            <button
                                onClick={handleAccept}
                                className="w-full bg-primary text-white px-6 py-3.5 rounded-xl font-medium hover:bg-primary/90 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                            >
                                Accepter alle cookies
                            </button>
                            <button
                                onClick={handleDecline}
                                className="w-full bg-gray-100 text-gray-700 px-6 py-3.5 rounded-xl font-medium hover:bg-gray-200 transition-all duration-200"
                            >
                                Afvis alle cookies
                            </button>
                        </div>

                        {/* Privacy policy link */}
                        <p className="text-xs text-gray-500 text-center mt-4">
                            Læs mere i vores{' '}
                            <a
                                href="/cookies"
                                className="text-primary hover:underline font-medium"
                            >
                                privatlivspolitik
                            </a>
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}