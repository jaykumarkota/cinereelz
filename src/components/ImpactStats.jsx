import { useEffect, useRef } from 'react';
import config from '../config/siteConfig';
import '../styles/ImpactStats.css';

const stats = [
    { label: 'Reels delivered', value: 1200, display: '1,200+', suffix: '+' },
    { label: 'Creative partners', value: 10, display: '10+', suffix: '+' },
    { label: 'Cities covered', value: 10, display: '10+', suffix: '+' },
    { label: 'Average rating', value: 4.9, display: '4.9', decimals: 1 }
];

const ImpactStats = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section || !('IntersectionObserver' in window) ||
            window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

        const numbers = section.querySelectorAll('[data-stat-number]');
        let frame;
        const observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            observer.disconnect();
            const start = performance.now();
            const animate = (now) => {
                const progress = Math.min((now - start) / 1600, 1);
                const eased = 1 - (1 - progress) ** 3;
                numbers.forEach((number, index) => {
                    const stat = stats[index];
                    number.textContent = progress === 1 ? stat.display :
                        (stat.value * eased).toLocaleString('en-IN', {
                            minimumFractionDigits: stat.decimals || 0,
                            maximumFractionDigits: stat.decimals || 0
                        }) + (stat.suffix || '');
                });
                if (progress < 1) frame = requestAnimationFrame(animate);
            };
            frame = requestAnimationFrame(animate);
        }, { threshold: 0.25 });
        observer.observe(section);

        return () => {
            observer.disconnect();
            cancelAnimationFrame(frame);
        };
    }, []);

    return (
    <section ref={sectionRef} className="impact-stats" aria-label="CineReelz in numbers">
        <div className="impact-shell">
            <div className="impact-intro">
                <span className="impact-dot" aria-hidden="true"></span>
                <p>THE STORY SO FAR <span>Our numbers, at a glance.</span></p>
            </div>
            <div className="impact-grid">
                {stats.map((stat) => (
                    <div className="impact-item" key={stat.label}>
                        <strong aria-label={stat.display}>
                            <span aria-hidden="true" data-stat-number>{stat.display}</span>
                        </strong>
                        <span>{stat.label}</span>
                        {stat.label === 'Average rating' && config.reviews.ratingSource && (
                            <small className="impact-rating-source">
                                {config.reviews.ratingSource}
                                {Number.isInteger(config.reviews.reviewCount) && config.reviews.reviewCount > 0 && ` · ${config.reviews.reviewCount} reviews`}
                            </small>
                        )}
                    </div>
                ))}
            </div>
        </div>
    </section>
    );
};

export default ImpactStats;
