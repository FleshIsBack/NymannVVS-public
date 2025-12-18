import type { StaticImageData } from "next/image";
import image from '../../../public/assets/banner_services.webp';

export interface datatype {
    title: string;
    subtitle: string;
    content: {
        image: StaticImageData;
        title: string;
        text: string;
        features: {
            heading: string;
            text: string;
        }[];
    };
}

export const data: Record<string, datatype> = {
    "VVS-service": {
        title: "VVS-service",
        subtitle: "Building modern web applications",
        content: {
            image: image,
            title: "Custom Web Solutions",
            text: "We create responsive and user-friendly websites tailored to your business needs.",
            features: [
                {
                    heading: "Responsive Design",
                    text: "Our designs work seamlessly across desktop, tablet, and mobile devices.",
                },
                {
                    heading: "Scalable Architecture",
                    text: "Built with modern frameworks that grow as your business grows.",
                },
                {
                    heading: "User-Centered Approach",
                    text: "We focus on usability and accessibility to ensure the best experience for your customers.",
                },
            ],
        },
    },
    "vvs-installation": {
        title: "SEO Optimization",
        subtitle: "Enhancing your online visibility",
        content: {
            image: image,
            title: "Boost Your Rankings",
            text: "Our SEO experts will help you improve your search engine rankings and drive more traffic to your site.",
            features: [
                {
                    heading: "Keyword Research",
                    text: "We analyze your industry and competitors to find the best opportunities.",
                },
                {
                    heading: "On-Page Optimization",
                    text: "From meta tags to content structure, we optimize every detail.",
                },
                {
                    heading: "Technical SEO",
                    text: "Site speed, crawlability, and indexation all handled by our experts.",
                },
            ],
        },
    },
    "bolig-vvs": {
        title: "Content Strategy",
        subtitle: "Engaging your audience with the right message",
        content: {
            image: image,
            title: "Content That Converts",
            text: "We craft targeted content strategies to attract, engage, and convert visitors.",
            features: [
                {
                    heading: "Content Audits",
                    text: "Identify strengths and gaps in your current content.",
                },
                {
                    heading: "Editorial Planning",
                    text: "Structured calendars and campaigns aligned with your goals.",
                },
                {
                    heading: "Copywriting & Storytelling",
                    text: "High-quality writing that resonates with your target audience.",
                },
            ],
        },
    },
};
