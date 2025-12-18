'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { FaChevronDown } from 'react-icons/fa';
import logo from '../../../../public/assets/Logo.webp';

type NavLink = {
    label: string;
    href: string;
};

type ServicePage = {
    id: number;
    iconURL: string;
    title: string;
    subtitle: string;
    tagas: string[];
    content: {
        id: number;
        title: string;
        text: string;
        imageUrl: string;
    };
};

const navLinks: NavLink[] = [
    { label: 'Hjem', href: '/' },
    { label: 'Om os', href: '/om-os' },
    { label: 'Erhverv', href: '/erhverv' },
    { label: 'Referencer', href: '/references' },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [servicesOpen, setServicesOpen] = useState(false);
    const [servicePages, setServicePages] = useState<ServicePage[]>([]);
    const [loading, setLoading] = useState(true);
    const pathname = usePathname();

    const toggleMenu = () => setIsOpen(!isOpen);
    const toggleServices = () => setServicesOpen(!servicesOpen);

    useEffect(() => {
        const fetchServices = async () => {
            try {
                const response = await fetch('https://ram-insight.com/api/ServicePages', {
                    headers: {
                        'accept': '*/*',
                        'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1bmlxdWVfbmFtZSI6IkZpa29ueSIsInJvbGUiOiJBZG1pbiIsIm5iZiI6MTc2MTgyOTAwNSwiZXhwIjoxNzYxODM2MjA1LCJpYXQiOjE3NjE4MjkwMDUsImlzcyI6Ik55bWFublZWUyIsImF1ZCI6IlVzZXJzIn0.9VCh7Hu2MXdyBl_lIdE3Ot0yaK8vHztFXFQdmb4K7NU'
                    }
                });

                if (response.ok) {
                    const data = await response.json();
                    setServicePages(data);
                }
            } catch (error) {
                console.error('Error fetching services:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchServices();
    }, []);


    return (
        <nav className="w-full bg-white fixed top-0 left-0 z-[100] shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20 items-center">
                    {/* Logo */}
                    <Link href="/" className="text-xl font-bold text-gray-800">
                        <Image src={logo} alt="Nymann VVS Logo" className="h-14 w-auto" />
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex space-x-6 items-center relative">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`transition-colors duration-200 ${pathname === link.href
                                    ? 'text-primary font-medium'
                                    : 'text-gray-700 hover:text-primary'
                                    }`}
                            >
                                {link.label}
                            </Link>
                        ))}

                        {/* Vores Services Mega Dropdown */}
                        <div
                            className="relative group"
                            onMouseEnter={() => setServicesOpen(true)}
                            onMouseLeave={() => setServicesOpen(false)}
                        >
                            <button
                                className={`flex items-center gap-1 px-4 py-2 rounded-lg transition-colors duration-200 cursor-pointer ${pathname.startsWith('/services')
                                    ? 'text-primary font-medium bg-primary/5'
                                    : 'text-gray-700 hover:text-primary hover:bg-gray-50'
                                    }`}
                            >
                                Vores Services
                                <FaChevronDown
                                    className={`transition-transform duration-300 ${servicesOpen ? 'rotate-180' : 'rotate-0'
                                        }`}
                                />
                            </button>

                            {servicesOpen && (
                                <div className="absolute top-full left-1/2 -translate-x-2/3 z-[100]">
                                    <div className="bg-white rounded-lg shadow-2xl p-6 w-[720px] max-w-[calc(100vw-2rem)] border border-gray-100 mt-7">
                                        <div className="mb-4">
                                            <h3 className="text-lg font-semibold text-gray-800 mb-1">Vores Services</h3>
                                            <p className="text-sm text-gray-500">Vælg den service der passer til dine behov</p>
                                        </div>

                                        {loading ? (
                                            <div className="text-center py-8 text-gray-500">
                                                Indlæser services...
                                            </div>
                                        ) : (
                                            <div className="grid grid-cols-2 gap-3">
                                                {servicePages.map((service) => {
                                                    const serviceHref = `/services/${service.title}`;

                                                    return (
                                                        <Link
                                                            key={service.id}
                                                            href={serviceHref}
                                                            className={`group/item flex items-start gap-3 p-3 rounded-lg transition-all duration-200 ${pathname === serviceHref
                                                                ? 'bg-primary/10 border border-primary/20'
                                                                : 'hover:bg-gray-50 border border-transparent hover:border-gray-200'
                                                                }`}
                                                        >
                                                            <div className={`flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center transition-colors overflow-hidden ${pathname === serviceHref
                                                                ? 'bg-primary/10'
                                                                : 'bg-gray-100 group-hover/item:bg-primary/10'
                                                                }`}>
                                                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                                                <Image
                                                                    src={service.iconURL.trimEnd()}
                                                                    alt={service.title}
                                                                    width={48}
                                                                    height={48}
                                                                    className="w-12 h-12 object-contain"
                                                                />
                                                            </div>
                                                            <div className="flex-1 min-w-0">
                                                                <h4 className={`font-medium text-sm mb-0.5 transition-colors ${pathname === serviceHref
                                                                    ? 'text-primary'
                                                                    : 'text-gray-800 group-hover/item:text-primary'
                                                                    }`}>
                                                                    {service.content.title}
                                                                </h4>
                                                                <p className="text-xs text-gray-500 line-clamp-1">
                                                                    {service.subtitle.substring(0, 60)}{service.subtitle.length > 60 ? '...' : ''}
                                                                </p>
                                                            </div>
                                                        </Link>
                                                    );
                                                })}
                                            </div>
                                        )}

                                        {/* <div className="mt-4 pt-4 border-t border-gray-100">
                                            <Link
                                                href="/services"
                                                className="text-sm text-primary hover:text-primary/80 font-medium flex items-center gap-1 transition-colors"
                                            >
                                                Se alle services
                                                <span className="text-lg">→</span>
                                            </Link>
                                        </div> */}
                                    </div>
                                </div>
                            )}
                        </div>

                        <Link href="/kontakt">
                            <button className="px-6 py-3 cursor-pointer rounded-full border border-primary text-white font-medium bg-primary hover:bg-white hover:text-primary transition duration-300 shadow-sm hover:shadow-md">
                                Kontakt os
                            </button>
                        </Link>
                    </div>

                    {/* Mobile: Contact + Menu Toggle */}
                    <div className="flex items-center space-x-4 md:hidden">
                        <Link href="/kontakt">
                            <button className="px-6 py-3 rounded-full border border-primary text-white font-medium bg-primary hover:bg-white hover:text-primary transition duration-300 shadow-sm hover:shadow-md">
                                Kontakt
                            </button>
                        </Link>
                        <button onClick={toggleMenu} className="cursor-pointer focus:outline-none">
                            <div className="space-y-1">
                                <span
                                    className={`block w-6 h-0.5 bg-gray-800 transition-transform duration-300 ${isOpen ? 'rotate-45 translate-y-1.5' : ''
                                        }`}
                                ></span>
                                <span
                                    className={`block w-6 h-0.5 bg-gray-800 transition-opacity duration-300 ${isOpen ? 'opacity-0' : 'opacity-100'
                                        }`}
                                ></span>
                                <span
                                    className={`block w-6 h-0.5 bg-gray-800 transition-transform duration-300 ${isOpen ? '-rotate-45 -translate-y-1.5' : ''
                                        }`}
                                ></span>
                            </div>
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isOpen && (
                    <div className="md:hidden flex flex-col space-y-2 pb-4 mt-2 max-h-[calc(100vh-5rem)] overflow-y-auto">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={toggleMenu}
                                className={`transition-colors duration-200 px-4 py-2 ${pathname === link.href
                                    ? 'text-primary font-medium'
                                    : 'text-gray-700 hover:text-primary'
                                    }`}
                            >
                                {link.label}
                            </Link>
                        ))}

                        <div>
                            <button
                                onClick={toggleServices}
                                className="flex items-center justify-between w-full px-4 py-2 text-gray-700 hover:text-primary"
                            >
                                Vores Services
                                <FaChevronDown
                                    className={`ml-2 transition-transform duration-300 ${servicesOpen ? 'rotate-180' : 'rotate-0'
                                        }`}
                                />
                            </button>

                            {servicesOpen && (
                                <div className="pl-4 flex flex-col space-y-1 mt-1 bg-gray-50 rounded-lg p-2">
                                    {loading ? (
                                        <div className="text-center py-4 text-sm text-gray-500">
                                            Indlæser...
                                        </div>
                                    ) : (
                                        servicePages.map((service) => {
                                            const serviceHref = `/services/${service.title}`;

                                            return (
                                                <Link
                                                    key={service.id}
                                                    href={serviceHref}
                                                    onClick={toggleMenu}
                                                    className={`flex items-center gap-3 p-2 rounded transition duration-200 ${pathname === serviceHref
                                                        ? 'text-primary font-medium bg-white'
                                                        : 'text-gray-700 hover:text-primary hover:bg-white'
                                                        }`}
                                                >
                                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                                    <Image
                                                        src={service.iconURL.trimEnd()}
                                                        alt={service.title}
                                                        width={20}
                                                        height={20}
                                                        className="w-5 h-5 object-contain flex-shrink-0"
                                                    />
                                                    <span className="text-sm">{service.content.title}</span>
                                                </Link>
                                            );
                                        })
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
}