import React from 'react';
import { Helmet } from 'react-helmet-async';
import '../styles/HyderabadLanding.css';
import config from '../config/siteConfig';
import logo from '../assets/cinereelz-logo.png';
import weddingSample from '../assets/wedding-sample.jpeg';

const hyderabadAreas = config.business.serviceAreas.hyderabad;
const whatsappLink = `https://wa.me/${config.whatsapp.number}?text=${encodeURIComponent('Hi, I want to book a CineReelz reel shoot in Hyderabad.')}`;

const frequentlyAskedQuestions = [
    {
        question: 'Which parts of Hyderabad does CineReelz cover?',
        answer: 'We cover events across Hyderabad, including Secunderabad, Gachibowli, Hitech City, Jubilee Hills, Banjara Hills, Kondapur, Miyapur, Kukatpally, LB Nagar, and nearby areas.'
    },
    {
        question: 'What events can I book a reel shoot for?',
        answer: 'CineReelz covers weddings, engagements, birthdays, corporate events, launches, college events, political campaigns, and private celebrations.'
    },
    {
        question: 'How do I book a Hyderabad reel shoot?',
        answer: 'Send us your event date, location, and the kind of coverage you need on WhatsApp. We will confirm availability, the right package, and any travel details before your booking is locked.'
    }
];

const HyderabadLanding = () => {
    const serviceSchema = {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Event Reel Shooting in Hyderabad',
        description: 'Cinematic, social-ready event reel shooting for weddings, celebrations, brands, and events across Hyderabad.',
        url: `${config.website.url}/reel-shooting-hyderabad`,
        serviceType: 'Event reel shooting and videography',
        provider: {
            '@type': 'LocalBusiness',
            name: config.website.name,
            url: config.website.url,
            telephone: config.contact.phoneLink
        },
        areaServed: [
            { '@type': 'City', name: 'Hyderabad' },
            { '@type': 'City', name: 'Secunderabad' },
            { '@type': 'AdministrativeArea', name: 'Telangana' }
        ],
        offers: {
            '@type': 'Offer',
            priceCurrency: 'INR',
            price: '1499',
            availability: 'https://schema.org/InStock',
            url: `${config.website.url}/#packages`
        }
    };

    const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: frequentlyAskedQuestions.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: {
                '@type': 'Answer',
                text: item.answer
            }
        }))
    };

    return (
        <>
            <Helmet>
                <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
                <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
            </Helmet>

            <div className="hyderabad-page">
                <header className="location-navbar">
                    <a href="/" className="location-brand" aria-label="CineReelz home">
                        <img src={logo} alt="CineReelz" />
                    </a>
                    <nav aria-label="Location page navigation">
                        <a href="/#packages">Packages</a>
                        <a href="/#samples">Sample Reels</a>
                    </nav>
                    <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="location-nav-cta">
                        Book in Hyderabad
                    </a>
                </header>

                <main>
                    <section className="location-hero">
                        <div className="location-hero-copy">
                            <p className="location-eyebrow"><i className="fa-solid fa-location-dot" aria-hidden="true"></i> Hyderabad Event Coverage</p>
                            <h1>Cinematic Reels for <span>Hyderabad</span> Events.</h1>
                            <p>
                                From intimate celebrations to high-energy weddings and brand launches, CineReelz captures the
                                moments worth sharing with a fast, polished, social-ready finish.
                            </p>
                            <div className="location-hero-actions">
                                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="location-primary-cta">
                                    <i className="fa-brands fa-whatsapp" aria-hidden="true"></i> Book Your Shoot
                                </a>
                                <a href="/#samples" className="location-secondary-cta">View Sample Reels</a>
                            </div>
                            <p className="location-hero-note">Availability, package fit, and travel details are confirmed before booking.</p>
                        </div>

                        <div className="location-hero-visual">
                            <img src={weddingSample} alt="Cinematic wedding reel coverage by CineReelz in Hyderabad" />
                            <div className="location-visual-label">
                                <i className="fa-solid fa-film" aria-hidden="true"></i>
                                <span>Weddings, events & brand moments</span>
                            </div>
                        </div>
                    </section>

                    <section className="location-content-block">
                        <div className="location-section-heading">
                            <p className="location-eyebrow">Local Coverage</p>
                            <h2>Reel Shoots Across <span>Hyderabad.</span></h2>
                            <p>Our crew travels across the city for events, celebrations, venues, offices, and private gatherings.</p>
                        </div>
                        <div className="location-chip-list">
                            {hyderabadAreas.map((area) => <span key={area}>{area}</span>)}
                        </div>
                    </section>

                    <section className="location-services">
                        <div className="location-section-heading">
                            <p className="location-eyebrow">Made For The Moment</p>
                            <h2>What We Capture <span>In Hyderabad.</span></h2>
                        </div>
                        <div className="location-service-grid">
                            <article>
                                <i className="fa-solid fa-rings-wedding" aria-hidden="true"></i>
                                <h3>Weddings & Engagements</h3>
                                <p>Emotion-led vertical reels for every function, from intimate ceremonies to multi-day celebrations.</p>
                            </article>
                            <article>
                                <i className="fa-solid fa-cake-candles" aria-hidden="true"></i>
                                <h3>Birthdays & Private Events</h3>
                                <p>Quick, energetic coverage for milestone moments that deserve more than a camera-roll memory.</p>
                            </article>
                            <article>
                                <i className="fa-solid fa-building" aria-hidden="true"></i>
                                <h3>Brands & Corporate Events</h3>
                                <p>Professional reels for launches, office events, conferences, campaigns, and social storytelling.</p>
                            </article>
                        </div>
                    </section>

                    <section className="location-process">
                        <div>
                            <p className="location-eyebrow">Simple Booking</p>
                            <h2>Send the details. <span>We handle the reel.</span></h2>
                        </div>
                        <ol>
                            <li><span>01</span><p>Message your event date, location, and the kind of coverage you need.</p></li>
                            <li><span>02</span><p>We confirm availability, package fit, and any location-specific travel details.</p></li>
                            <li><span>03</span><p>Our team arrives ready to capture, edit, and deliver a reel built for sharing.</p></li>
                        </ol>
                    </section>

                    <section className="location-faq">
                        <div className="location-section-heading">
                            <p className="location-eyebrow">Hyderabad Booking FAQ</p>
                            <h2>Questions, <span>Answered.</span></h2>
                        </div>
                        <div className="location-faq-list">
                            {frequentlyAskedQuestions.map((item) => (
                                <article key={item.question}>
                                    <h3>{item.question}</h3>
                                    <p>{item.answer}</p>
                                </article>
                            ))}
                        </div>
                    </section>

                    <section className="location-final-cta">
                        <p className="location-eyebrow">Let&apos;s Create Something Worth Rewatching</p>
                        <h2>Planning an event in Hyderabad?</h2>
                        <p>Tell us the date, venue, and vision. We&apos;ll help you choose the right coverage.</p>
                        <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="location-primary-cta">
                            <i className="fa-brands fa-whatsapp" aria-hidden="true"></i> Start on WhatsApp
                        </a>
                    </section>
                </main>

                <footer className="location-footer">
                    <img src={logo} alt="CineReelz" />
                    <p>Based in Hyderabad. Available across Telangana, Andhra Pradesh, and major cities in India.</p>
                    <a href="/">Back to CineReelz home</a>
                </footer>
            </div>
        </>
    );
};

export default HyderabadLanding;
