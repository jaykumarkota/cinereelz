import { useState } from 'react';
import '../styles/Hero.css';
import config from '../config/siteConfig';
import corporateImage from '../assets/corporate-hero.jpg';
import weddingImage from '../assets/wedding-sample.jpeg';
import politicalImage from '../assets/political-hero.jpg';
import birthdayImage from '../assets/birthday-hero.jpg';

const slides = [
    { title: 'Corporate Events', image: corporateImage },
    { title: 'Weddings', image: weddingImage },
    { title: 'Political Campaigns', image: politicalImage },
    { title: 'Birthdays', image: birthdayImage },
];

const Hero = () => {
    const [paused, setPaused] = useState(false);

    return (
        <section className="hero" aria-labelledby="hero-title">
            <div className="hero-layout">
                <div className="hero-copy">
                    <p className="hero-eyebrow"><span /> REAL MOMENTS. REEL STORIES.</p>
                    <h1 id="hero-title" className="hero-title">
                        <span>Your vision.</span>
                        <span>Our lens.</span>
                        <span className="hero-title-accent">Stories unfold.</span>
                    </h1>
                    <p className="hero-description">
                        Cinematic event reels for weddings, celebrations, and brands.
                        Shot at your event and edited for sharing.
                    </p>
                    <div className="hero-actions">
                        <a className="hero-book" href={config.whatsapp.link} target="_blank" rel="noopener noreferrer">
                            Book your shoot <span aria-hidden="true">&#8599;</span>
                        </a>
                        <a href="#samples" className="hero-work"><span className="hero-play" aria-hidden="true">&#9654;</span> Explore our work</a>
                    </div>
                    <p className="hero-availability"><span /> Hyderabad & beyond <span className="hero-availability-divider">/</span> We travel for your story</p>
                </div>
                <div className="hero-gallery">
                    <div className="hero-gallery-heading"><span>THE MOMENTS WE MAKE</span><span aria-hidden="true">01 / 04</span></div>
                    <div className={`hero-film-window ${paused ? 'is-paused' : ''}`}>
                        <div className="hero-film-track" aria-hidden="true">
                            {[0, 1].map((group) => (
                                <div className="hero-film-group" key={group}>
                                    {slides.map((slide, index) => (
                                        <div className="hero-film" key={slide.title}>
                                            <img src={slide.image} alt="" width="360" height="640" decoding="async" loading={group === 0 && index < 2 ? 'eager' : 'lazy'} />
                                            <div className="hero-film-caption"><span>CINEREELZ ORIGINALS</span><strong>{slide.title}</strong></div>
                                        </div>
                                    ))}
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="hero-gallery-footer">
                        <p><span className="hero-record-dot" /> Shot in the moment. Made to replay.</p>
                        <button type="button" onClick={() => setPaused(!paused)} aria-pressed={paused}
                            aria-label={paused ? 'Resume reel animation' : 'Pause reel animation'}>
                            <span aria-hidden="true">{paused ? '\u25b6' : '\u2161'}</span>
                        </button>
                    </div>
                </div>
            </div>
            <div className="hero-bottom">
                <p>CINEMATIC EVENT REELS <span>HYDERABAD / TELANGANA / ANDHRA PRADESH</span></p>
                <a href="#packages">Find your package <span aria-hidden="true">&#8595;</span></a>
            </div>
        </section>
    );
};

export default Hero;
