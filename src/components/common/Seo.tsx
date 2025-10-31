import React, { useEffect } from 'react';

interface SeoProps {
    title: string;
    description: string;
}

const Seo: React.FC<SeoProps> = ({ title, description }) => {
    useEffect(() => {
        const fullTitle = `${title} | SkillBeeAI Studio`;

        // Update document title
        document.title = fullTitle;

        // Helper function to find and set meta tags
        const setMetaTag = (attr: 'name' | 'property', value: string, content: string) => {
            let element = document.querySelector(`meta[${attr}="${value}"]`) as HTMLMetaElement;
            if (!element) {
                element = document.createElement('meta');
                element.setAttribute(attr, value);
                document.head.appendChild(element);
            }
            element.setAttribute('content', content);
        };
        
        // Standard Meta Tags
        setMetaTag('name', 'description', description);

        // Open Graph (Facebook, etc.)
        setMetaTag('property', 'og:title', fullTitle);
        setMetaTag('property', 'og:description', description);
        setMetaTag('property', 'og:url', window.location.href);
        setMetaTag('property', 'og:type', 'website');
        
        // Twitter Card
        setMetaTag('name', 'twitter:card', 'summary');
        setMetaTag('name', 'twitter:title', fullTitle);
        setMetaTag('name', 'twitter:description', description);
        setMetaTag('name', 'twitter:url', window.location.href);

    }, [title, description]);

    return null; // This component doesn't render any visible UI
};

export default Seo;
