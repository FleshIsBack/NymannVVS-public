'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { login } from '../api/login';
import Image from 'next/image';
import logo from '../../../public/assets/Logo.webp';

export default function LoginPage() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const router = useRouter();


    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const { token } = await login(username, password, 'admin');
            localStorage.setItem('token', token);
            router.push('/dashboard');
        } catch (err) {
            setError('Invalid username or password: ' + (err instanceof Error ? err.message : String(err)));
        }
    };


    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <form
                onSubmit={onSubmit}
                className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-sm border border-primary"
            >
                <Image src={logo} alt="Logo" width={150} height={150} className="mx-auto mb-6" />
                {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700">Username</label>
                    <input
                        type="text"
                        value={username}
                        onChange={e => setUsername(e.target.value)}
                        required
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
                    />
                </div>
                <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700">Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        required
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
                    />
                </div>
                <p className="text-sm text-gray-600 mb-4">
                    {
                        error ? 'Login failed. Please try again.' : 'Enter your credentials to access the admin dashboard.'
                    }
                </p>
                <button
                    type="submit"
                    className="w-full bg-primary text-white font-semibold py-2 px-4 rounded-lg shadow hover:bg-black transition cursor-pointer"
                >
                    Login
                </button>
            </form>
        </div>
    );
}