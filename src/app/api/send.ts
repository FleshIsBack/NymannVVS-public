// import type { NextApiRequest, NextApiResponse } from 'next';
// import { EmailTemplate } from '../../app/componets/email-template/email-template';
// import { Resend } from 'resend';

// const resend = new Resend(process.env.RESEND_API_KEY);

// const sendEmailHandler = async (req: NextApiRequest, res: NextApiResponse) => {
//     if (req.method !== 'POST') {
//         return res.status(405).json({ message: 'Method Not Allowed' });
//     }

//     try {
//         const { name, email, phone, address, message } = req.body;

//         // 1. Send to Admin
//         const adminEmail = EmailTemplate({
//             name: name,
//             email,
//             phone,
//             address,
//             message,
//             type: 'admin',
//         });

//         const { error: adminError } = await resend.emails.send({
//             from: 'Nymann VVS <no-reply@notifications.nymann-vvs.dk>',
//             to: ['filip.koednymann@gmail.com'], // CHANGE THIS
//             subject: 'Ny besked fra kontaktformular',
//             react: adminEmail,
//         });

//         // 2. Send confirmation to User
//         const userEmail = EmailTemplate({
//             name: name,
//             email,
//             phone,
//             address,
//             message,
//             type: 'user',
//         });

//         const { error: userError } = await resend.emails.send({
//             from: 'Acme <kontakt@yourdomain.com>',
//             to: [email], // the user’s own email
//             subject: 'Tak for din besked',
//             react: userEmail,
//         });

//         // Error handling
//         if (adminError || userError) {
//             return res.status(500).json({ adminError, userError });
//         }

//         return res.status(200).json({ message: 'Emails sent' });
//     } catch (err) {
//         console.error('Email send error:', err);
//         return res.status(500).json({ error: 'Server error' });
//     }
// };

// export default sendEmailHandler;
