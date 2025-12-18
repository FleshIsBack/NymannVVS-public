'use client';
import Link from 'next/link';
import React from 'react';

export function Sidebar() {
    return (
        <aside className="w-64 bg-gray-100 p-4 space-y-2">
            <Link href="/dashboard/refrences" className="block p-2 hover:bg-gray-200 rounded">
                Refrences
            </Link>
            <Link href="/dashboard/service-pages" className="block p-2 hover:bg-gray-200 rounded">
                Service Pages
            </Link>
            <Link href="/dashboard/tags" className="block p-2 hover:bg-gray-200 rounded">
                Tags
            </Link>
        </aside>
    );
}
