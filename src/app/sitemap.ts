import { MetadataRoute } from 'next';
import { ServicePage } from './componets/oursolutions/OurSolutions';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const baseUrl = 'https://nymann-vvs.dk';

    const staticPages = [
        { route: '', priority: 1.0, changeFrequency: 'weekly' as const },
        { route: '/om-os', priority: 0.8, changeFrequency: 'monthly' as const },
        { route: '/erhverv', priority: 0.9, changeFrequency: 'weekly' as const },
        { route: '/kontakt', priority: 0.7, changeFrequency: 'monthly' as const },
    ];

    const staticUrls = staticPages.map((page) => ({
        url: `${baseUrl}${page.route}`,
        lastModified: new Date(),
        changeFrequency: page.changeFrequency,
        priority: page.priority,
    }));

    // Fetch service pages from API
    let serviceUrls: MetadataRoute.Sitemap = [];

    try {
        const res = await fetch('https://ram-insight.com/api/ServicePages', {
            next: { revalidate: 3600 } // Cache for 1 hour
        });

        if (res.ok) {
            const services = await res.json();

            serviceUrls = services.map((service: ServicePage) => ({
                url: `${baseUrl}/services/${service.title}`,
                lastModified: new Date(),
                changeFrequency: 'monthly' as const,
                priority: 0.7,
            }));
        }
    } catch (error) {
        console.error('Error fetching services for sitemap:', error);

        // Fallback service pages if API fails
        const fallbackServices = [
            'Generel VVS-service',
            'VVS installationer',
            'Installation af varmepumpe',
            'Gulvvarme installation',
            'Service af fjernvarme',
            'Radiatorudskiftning',
            'VVS badeværelser',
            'VVS Nybyg og Renovering',
        ];

        serviceUrls = fallbackServices.map((service) => ({
            url: `${baseUrl}/services/${service}`,
            lastModified: new Date(),
            changeFrequency: 'monthly' as const,
            priority: 0.7,
        }));
    }

    return [...staticUrls, ...serviceUrls];
}