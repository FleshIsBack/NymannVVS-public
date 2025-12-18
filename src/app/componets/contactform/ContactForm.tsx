'use client';

import { useState } from 'react';

export default function ContactForm() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        address: '',
        message: '',
        company: '',
        startTime: Date.now(),
    });


    const [status, setStatus] = useState<string | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('sending');

        if (formData.company.trim() !== '') {
            setStatus('success');
            return;
        }
        const elapsed = Date.now() - formData.startTime;
        if (elapsed < 3000) {
            setStatus('success');
            return;
        }

        try {
            const res = await fetch('/api/send-email', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            if (res.ok) {
                setStatus('success');
                setFormData({
                    name: '',
                    email: '',
                    phone: '',
                    address: '',
                    message: '',
                    company: '',
                    startTime: Date.now(),
                });
            } else {
                console.error('Error response:', data);
                setStatus('error');
            }
        } catch (error) {
            console.error('Failed to send message:', error);
            setStatus('error');
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="bg-white text-black shadow-xl rounded-2xl max-w-5xl mx-auto overflow-hidden z-50 relative grid grid-cols-1 md:grid-cols-3">
                {/* Left: video */}
                <div className="relative w-full aspect-video md:aspect-auto md:h-full col-span-1">
                    <video autoPlay muted loop playsInline className="object-cover w-full h-full">
                        <source src="/video_working.mp4" type="video/mp4" />
                        Your browser does not support the video tag.
                    </video>
                </div>

                {/* Right: content */}
                <div className="md:col-span-2 flex flex-col justify-center p-8">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Kontakt Online</h2>
                    <p className="text-lg mb-6">
                        Kontakt os nemt online – hvis du har spørgsmål eller brug for hjælp, står vi klar til at svare hurtigt.
                    </p>

                    <div className="flex flex-col md:flex-row gap-4 justify-center mb-6">
                        <input
                            name="name"
                            type="text"
                            placeholder="Navn*"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="w-full md:w-80 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                        <input
                            name="email"
                            type="email"
                            placeholder="E-mail*"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="w-full md:w-80 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                    </div>

                    <div className="flex flex-col md:flex-row gap-4 justify-center mb-6">
                        <input
                            name="phone"
                            type="tel"
                            placeholder="Telefonnummer*"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                            className="w-full md:w-80 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                        <input
                            name="address"
                            type="text"
                            placeholder="Addresse*"
                            value={formData.address}
                            onChange={handleChange}
                            required
                            className="w-full md:w-80 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                        <input
                            type="text"
                            name="company"
                            value={formData.company}
                            onChange={handleChange}
                            className="hidden"
                            tabIndex={-1}
                            autoComplete="off"
                        />
                    </div>

                    <textarea
                        name="message"
                        placeholder="Din besked"
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        rows={4}
                        style={{ resize: 'none' }}
                    />

                    <button
                        className="w-full md:w-80 p-3 rounded-xl text-white font-medium bg-primary hover:bg-white hover:text-primary border hover:border-primary transition duration-300 shadow-sm hover:shadow-md cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                        type="submit"
                        disabled={status === 'sending'}
                    >
                        {status === 'sending' ? 'Sender...' : 'Send besked'}
                    </button>

                    {status === 'success' && <p className="text-green-600 mt-4">Besked sendt! Vi vender hurtigts muligt tilbage til dig!</p>}
                    {status === 'error' && <p className="text-red-600 mt-4">Noget gik galt. Prøv igen senere.</p>}
                </div>
            </div>
        </form>
    );
}