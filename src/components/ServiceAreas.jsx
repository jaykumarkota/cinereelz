import React from 'react';
import '../styles/ServiceAreas.css';
import config from '../config/siteConfig';

const areaGroups = [
    { label: 'Across Hyderabad', cities: config.business.serviceAreas.hyderabad },
    { label: 'Across Telangana', cities: config.business.serviceAreas.telangana },
    { label: 'Across Andhra Pradesh', cities: config.business.serviceAreas.andhraPradesh }
];

const ServiceAreas = () => {
    return (
        <section className="service-areas section" id="service-areas">
            <div className="service-areas-layout">
            <div className="service-areas-heading">
                <p className="section-eyebrow">Where We Travel</p>
                <h2 className="section-title">Your story can happen <span>anywhere.</span></h2>
                <p className="section-subtitle">
                    Based in Hyderabad and ready for celebrations across Telangana, Andhra Pradesh, and major cities
                    throughout India. We travel to your event; availability and travel charges are confirmed when you book.
                </p>
                <a className="service-areas-link" href="/reel-shooting-hyderabad">
                    Explore Hyderabad coverage <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
                </a>
            </div>

            <div className="service-areas-grid">
                {areaGroups.map((group, index) => (
                    <article className="service-area-card" key={group.label}>
                        <div className="service-area-card-heading">
                            <span className="service-area-number">0{index + 1}</span>
                            <h3>{group.label}</h3>
                        </div>
                        <div className="service-area-city-list">
                            {group.cities.map((city) => <span key={city}>{city}</span>)}
                        </div>
                    </article>
                ))}
            </div>
            </div>

            <div className="service-areas-note">
                <i className="fa-solid fa-route" aria-hidden="true"></i>
                <p>Planning an event outside these cities? We also travel for confirmed bookings in major cities across India.</p>
            </div>

        </section>
    );
};

export default ServiceAreas;
