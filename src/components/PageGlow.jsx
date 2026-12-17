import { useEffect } from 'react';

// Positions are viewport-relative so the same light can travel behind the page.
const positions = [
    ['.hero, .location-hero', '38vw', '-12vh'],
    ['.impact-stats', '-38vw', '12vh'],
    ['.samples, .location-content-block', '-38vw', '10vh'],
    ['.pricing-section, .location-services', '38vw', '10vh'],
    ['.why-choose-us, .location-process', '-38vw', '8vh'],
    ['.testimonials, .location-faq', '38vw', '-8vh'],
    ['.how-it-works', '-38vw', '12vh'],
    ['.what-we-cover', '38vw', '5vh'],
    ['.service-areas', '-38vw', '10vh'],
    ['.about', '38vw', '-5vh'],
    ['.faq', '-38vw', '8vh'],
    ['.terms', '38vw', '8vh'],
    ['.thank-you, .location-final-cta', '-38vw', '5vh'],
    ['.footer, .location-footer', '38vw', '10vh'],
];

export default function PageGlow() {
    useEffect(() => {
        const glow = document.querySelector('.page-glow');
        const sections = positions.flatMap(([selector, x, y]) =>
            Array.from(document.querySelectorAll(selector), (element) => ({ element, x, y }))
        );
        let frame = 0;
        let active;

        const update = () => {
            frame = 0;
            const anchor = window.innerHeight * 0.45;
            let nearest;
            let distance = Infinity;
            sections.forEach((section) => {
                const rect = section.element.getBoundingClientRect();
                const gap = Math.max(rect.top - anchor, anchor - rect.bottom, 0);
                if (gap < distance) {
                    nearest = section;
                    distance = gap;
                }
            });
            if (nearest && nearest !== active) {
                active = nearest;
                glow.style.setProperty('--glow-x', nearest.x);
                glow.style.setProperty('--glow-y', nearest.y);
            }
        };
        const schedule = () => {
            if (!frame) frame = window.requestAnimationFrame(update);
        };
        update();
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule);
        return () => {
            window.removeEventListener('scroll', schedule);
            window.removeEventListener('resize', schedule);
            window.cancelAnimationFrame(frame);
        };
    }, []);

    return <div className="page-glow" aria-hidden="true" />;
}
