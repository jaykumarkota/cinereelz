import { useRef } from 'react';
import '../styles/Samples.css';
import config from '../config/siteConfig';

const samples = Object.values(config.images.samples);

const Samples = () => {
    const trackRef = useRef(null);
    const move = (direction) => {
        const track = trackRef.current;
        const card = track?.querySelector('.work-card');
        if (!track || !card) return;
        const gap = parseFloat(window.getComputedStyle(track).gap) || 0;
        track.scrollBy({
            left: direction * (card.getBoundingClientRect().width + gap),
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
        });
    };

    return (
        <section className="samples section" id="samples">
            <div className="work-heading">
                <div>
                    <p className="work-eyebrow">THE CINEREELZ SHOWCASE</p>
                    <h2>Moments made <span>to move.</span></h2>
                    <p>Real celebrations, big energy, and stories worth replaying.</p>
                </div>
                <div className="work-controls" aria-label="Showcase controls">
                    <button type="button" onClick={() => move(-1)} aria-label="Scroll to previous reel">&#8592;</button>
                    <button type="button" onClick={() => move(1)} aria-label="Scroll to next reel">&#8594;</button>
                </div>
            </div>
            <div className="work-track" ref={trackRef} tabIndex="0" role="region" aria-label="Sample reels. Scroll or use the previous and next buttons.">
                {samples.map((sample, index) => (
                    <a className="work-card" href={sample.link} target="_blank" rel="noopener noreferrer"
                        key={sample.link} aria-label={`Watch ${sample.title} reel on Instagram`}>
                        <img src={sample.image} alt={sample.alt} loading="lazy" width="360" height="640" />
                        <span className="work-card-number">{String(index + 1).padStart(2, '0')} / {String(samples.length).padStart(2, '0')}</span>
                        <span className="work-card-play" aria-hidden="true">&#9654;</span>
                        <span className="work-card-handle">{config.social.instagramHandle}</span>
                    </a>
                ))}
            </div>
            <div className="work-footer">
                <p><span /> SWIPE TO EXPLORE</p>
                <a href={config.social.instagram} target="_blank" rel="noopener noreferrer">
                    MORE ON INSTAGRAM <span aria-hidden="true">&#8599;</span>
                </a>
            </div>
        </section>
    );
};

export default Samples;
