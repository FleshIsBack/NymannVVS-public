'use client';
import React from 'react';
import { Navbar1 } from '../componets/navbar1/navbar1';
import { Sidebar } from '../componets/sidebar/sidebar';




export default function DashboardPage() {
    return (
        <div className="flex min-h-screen">
            <Sidebar />
            <div className="flex-1 flex flex-col">
                <Navbar1 />
                <main className="p-6 flex-1">
                    <h1 className="text-3xl font-bold mb-4">Welcome to NymannVVS Dashboard</h1>
                    <p className="text-gray-700">
                        Use the sidebar to navigate to Refrences, Service Pages, and Tags management.
                    </p>
                    {/* Future CRUD tables/components will go here */}
                </main>
            </div>
        </div>
    );
}
