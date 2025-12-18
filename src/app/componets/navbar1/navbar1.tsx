'use client';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import React from 'react';

export function Navbar1() {
    const router = useRouter();

    const handleLogout = () => {
        Cookies.remove('token');
        router.push('/nymannvvs-login');
    };

    return (
        <nav className="bg-primary text-white p-4 flex justify-between items-center">
            <span className="font-bold text-xl">NymannVVS Dashboard</span>
            <button
                onClick={handleLogout}
                className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
            >
                Logout
            </button>
        </nav>
    );
}
