// app/layout.tsx

import './globals.css';
import { ReactNode } from 'react';
import { Inter } from 'next/font/google';

const madefor = Inter({
    subsets: ['latin'],
    weight: ['400', '500', '600', '700'],
    variable: '--font-madefor',
    display: 'swap',
});

export const metadata = {
    title: 'Nymann VVS',
    description: 'Nymann VVS hjemmeside',
};

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en" className={madefor.variable}>
            <body>{children}</body>
        </html>
    );
}
