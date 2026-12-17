import React, { useState } from 'react';
import '../styles/Packages.css';
import goldLogo from '../assets/cinereelz-logo-gold.png';
import weddingSample from '../assets/wedding-sample.jpeg';
import config from '../config/siteConfig';

const packageCatalog = [
    {
        name: 'Single Reel',
        price: 'Rs. 1,499',
        unit: '/reel',
        kicker: 'A quick cinematic moment',
        description: 'One polished reel for the moments you want captured, edited, and ready to share fast.',
        idealFor: 'Small celebrations',
        delivery: 'Fast delivery',
        features: [
            'One professionally captured reel',
            'Signature cinematic edit',
            'Social-ready vertical export',
            'Free candid clicks included',
            'Key moments captured on-site',
            'Quick delivery after the event'
        ]
    },
    {
        name: 'Standard',
        price: 'Rs. 5,499',
        unit: '/event',
        kicker: 'Fast and polished',
        description: 'A clean event-day package designed for quick reels, key moments, and fast delivery.',
        idealFor: 'Birthdays and private events',
        delivery: '24-hour delivery',
        features: [
            'One event coverage',
            'Three professionally captured reels',
            'Signature cinematic edit',
            'Free candid clicks included',
            'Raw footage included',
            'Priority social-ready export'
        ]
    },
    {
        name: 'Spotlight',
        price: 'Rs. 21,999',
        unit: '/multi-event story',
        kicker: 'Most requested tier',
        description: 'The sweet spot for clients who want depth, style, and coverage across multiple moments.',
        idealFor: 'Wedding functions',
        delivery: 'Priority turnaround',
        features: [
            'Coverage across three events',
            'Twelve edited reels',
            'Signature cinematic edit',
            'Free candid clicks included',
            'Raw footage included',
            'Instant delivery for key highlights'
        ]
    },
    {
        name: 'Premier',
        price: 'Rs. 27,459',
        unit: '/celebration',
        kicker: 'Expanded coverage',
        description: 'Built for larger celebrations that need continuity, elevated edits, and more content.',
        idealFor: 'Wedding weekends',
        delivery: 'Concierge workflow',
        features: [
            'Coverage across four events',
            'Fifteen edited reels',
            'Signature cinematic edit',
            'Free candid clicks included',
            'Raw footage included',
            'Fast highlight turnaround'
        ]
    },
    {
        name: 'Grand Finale',
        price: 'Rs. 43,999',
        unit: '/signature experience',
        kicker: 'Luxury production tier',
        description: 'Our most premium package for clients who want the full story captured with scale.',
        idealFor: 'Luxury weddings',
        delivery: 'White-glove delivery',
        features: [
            'Coverage across six events',
            'Twenty-four edited reels',
            'Signature cinematic edit',
            'Free candid clicks included',
            'Raw footage included',
            'Fast delivery and premium support'
        ]
    }
];

const tierCollections = [
    {
        id: 'event-day',
        label: 'Single Event',
        description: 'For one occasion, from a single reel to a full event story.',
        packageNames: ['Single Reel', 'Standard']
    },
    {
        id: 'wedding-week',
        label: 'Wedding & Multi-Event',
        description: 'For celebrations unfolding across multiple events.',
        packageNames: ['Spotlight', 'Premier', 'Grand Finale']
    }
];

const packageMap = Object.fromEntries(packageCatalog.map((pkg) => [pkg.name, pkg]));
const getWhatsappLink = (name) =>
    `https://wa.me/${config.whatsapp.number}?text=${encodeURIComponent(`Hi, I want to book the ${name} package from CineReelz`)}`;

const Packages = () => {
    const [activeTier, setActiveTier] = useState('event-day');
    const selectedTier = tierCollections.find((tier) => tier.id === activeTier) ?? tierCollections[0];
    const visiblePackages = selectedTier.packageNames.map((name) => packageMap[name]);
    const grandFinale = packageMap['Grand Finale'];

    return (
        <section className="pricing-section section" id="packages">
            <div className="pricing-shell">
                <div className="pricing-heading">
                    <div>
                        <p className="pricing-eyebrow"><span /> CINEREELZ PACKAGES</p>
                        <h2>Every story.<br /><span>Its own spotlight.</span></h2>
                    </div>
                    <p>From one unforgettable moment to a celebration across days, find the coverage that feels right for you.</p>
                </div>

                <div className="pricing-toolbar">
                    <div className="pricing-switcher" role="group" aria-label="Choose package collection">
                        {tierCollections.map((tier) => (
                            <button
                                key={tier.id}
                                type="button"
                                className={tier.id === activeTier ? 'is-active' : ''}
                                onClick={() => setActiveTier(tier.id)}
                                aria-pressed={tier.id === activeTier}
                            >
                                {tier.label}
                            </button>
                        ))}
                    </div>
                    <p aria-live="polite">{selectedTier.description}</p>
                </div>

                <div className={`pricing-grid ${visiblePackages.length === 2 ? 'pricing-grid-two' : ''}`}>
                    {visiblePackages.map((pkg, index) => (
                        <article key={pkg.name} className={`pricing-card ${pkg.name === 'Grand Finale' ? 'pricing-card-grand' : ''}`}>
                            <div className="pricing-card-heading">
                                <span className="pricing-index">0{index + 1} / 0{visiblePackages.length}</span>
                                <span className="pricing-kicker">{pkg.kicker}</span>
                            </div>
                            <h3>{pkg.name}</h3>
                            <p className="pricing-description">{pkg.description}</p>
                            <div className="pricing-price"><strong>{pkg.price}</strong><span>{pkg.unit}</span></div>
                            <div className="pricing-divider" />
                            <p className="pricing-includes">WHAT'S INCLUDED</p>
                            <ul className="pricing-features">
                                {pkg.features.map((feature) => (
                                    <li key={feature} className={feature === 'Free candid clicks included' ? 'pricing-candid' : ''}>
                                        <span className="pricing-check" aria-hidden="true">&#10003;</span><span>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                            <div className="pricing-meta">
                                <div><span>IDEAL FOR</span><strong>{pkg.idealFor}</strong></div>
                                <div><span>DELIVERY</span><strong>{pkg.delivery}</strong></div>
                            </div>
                            <a className="pricing-book" href={getWhatsappLink(pkg.name)} target="_blank" rel="noopener noreferrer"
                                aria-label={`Book ${pkg.name} on WhatsApp`}>
                                Book {pkg.name}<span aria-hidden="true">&#8599;</span>
                            </a>
                        </article>
                    ))}
                </div>
                <p className="pricing-note">Availability, delivery schedule and any travel charges are confirmed before booking.</p>

                <article className="finale" aria-labelledby="finale-title">
                    <div className="finale-image">
                        <img src={weddingSample} alt="A wedding celebration captured by CineReelz" loading="lazy" />
                        <span className="finale-image-label">THE SIGNATURE COLLECTION / 01</span>
                    </div>
                    <div className="finale-content">
                        <div className="finale-label"><img src={goldLogo} alt="" /> THE GRAND FINALE</div>
                        <h3 id="finale-title">For the story<br /><em>of a lifetime.</em></h3>
                        <p>For wedding weeks and milestone celebrations that deserve a little more room to unfold.</p>
                        <div className="finale-facts">
                            <div><strong>06</strong><span>events covered</span></div>
                            <div><strong>24</strong><span>edited reels</span></div>
                            <div><strong>{grandFinale.price}</strong><span>signature experience</span></div>
                        </div>
                        <p className="finale-details">Includes cinematic editing, raw footage, and complimentary candid clicks.</p>
                        <div className="finale-actions">
                            <a href={getWhatsappLink(grandFinale.name)} target="_blank" rel="noopener noreferrer">Book Grand Finale <span aria-hidden="true">&#8599;</span></a>
                            <a href="#samples">Explore our work <span aria-hidden="true">&#8599;</span></a>
                        </div>
                    </div>
                </article>

                <div className="pricing-custom" id="custom-package">
                    <div>
                        <p>MADE AROUND YOU</p>
                        <h3>Need a different kind of story?</h3>
                        <span>Discuss reel count, extended coverage, multiple locations, special edits, drone add-ons, or priority delivery.</span>
                    </div>
                    <a href={config.whatsapp.customPackageLink} target="_blank" rel="noopener noreferrer">Discuss a custom package <span aria-hidden="true">&#8599;</span></a>
                </div>
            </div>
        </section>
    );
};

export default Packages;
