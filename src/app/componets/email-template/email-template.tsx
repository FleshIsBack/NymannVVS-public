import * as React from 'react';

interface EmailTemplateProps {
    name: string;
    email: string;
    phone: string;
    address: string;
    message: string;
    type: 'admin' | 'user';
}

export const EmailTemplate = ({
    name,
    email,
    phone,
    address,
    message,
    type,
}: EmailTemplateProps) => {
    if (type === 'admin') {
        return (
            <div>
                <h1>Ny besked fra kontaktformularen</h1>
                <p><strong>Navn:</strong> {name}</p>
                <p><strong>Email:</strong> {email}</p>
                <p><strong>Telefon:</strong> {phone}</p>
                <p><strong>Addresse:</strong> {address}</p>
                <p><strong>Besked:</strong></p>
                <p>{message}</p>
            </div>
        );
    }

    return (
        <div>
            <h1>Hej {name},</h1>
            <p>Tak for din besked. Vi har modtaget den og vender tilbage hurtigst muligt.</p>
            <p><strong>Din besked:</strong></p>
            <p>{message}</p>
        </div>
    );
};
