import Image from 'next/image';
import Link from 'next/link';
import Logo from '../../../../public/assets/Logo.webp'

export default function Footer() {
    return (
        <footer className="bg-gray-100 mt-16 border-t border-gray-200">
            <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm text-gray-600">

                {/* Company */}
                <div>
                    <Image src={Logo} alt="Nymann VVS Logo" loading='lazy' />
                </div>

                {/* Links */}
                <div>
                    <h4 className="font-medium text-primary mb-2">Links</h4>
                    <ul className="space-y-1">
                        <li><Link href="/" className="hover:underline">Forside</Link></li>
                        <li><Link href="/om-os" className="hover:underline">Om os</Link></li>
                        <li><Link href="/erhverv" className="hover:underline">Erhverv</Link></li>
                        <li><Link href="/references" className="hover:underline">Referencer</Link></li>
                        <li><Link href="/cookies" className="hover:text-gray-300">Privatlivs- og Cookiepolitik</Link></li>
                        <li><Link href="/contact" className="hover:underline">Kontakt</Link></li>
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h4 className="font-medium text-primary mb-2">Kontakt</h4>
                    <ul className="space-y-1">
                        <li>Telefon: <a href="tel:+4512345678" className="hover:underline">+45 41 33 34 44</a></li>
                        <li>Email: <a href="mailto:rene@nymann-vvs.dk" className="hover:underline">rene@nymann-vvs.dk</a></li>
                        <li>CVR: 43453718</li>
                    </ul>
                </div>

                {/* Social (Optional) */}
                <div>
                    <h4 className="font-medium text-primary mb-2">Følg os</h4>
                    <ul className="space-y-1">
                        <li><a href="https://www.facebook.com/p/Nymann-VVS-ApS-100085540021190/" className="hover:underline">Facebook</a></li>
                        <li><a href="https://www.linkedin.com/in/rene-nymann-9a0b7758/?originalSubdomain=dk" className="hover:underline">LinkedIn</a></li>
                    </ul>
                </div>
            </div>

            <div className="text-center text-xs text-gray-500 py-4 border-t border-gray-200">
                &copy; {new Date().getFullYear()} Nymann VVS. Alle rettigheder forbeholdes.
            </div>
        </footer>
    );
}
