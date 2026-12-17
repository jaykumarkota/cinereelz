import { useEffect, useRef, useState } from 'react';
import logo from '../assets/cinereelz-logo.png';
import config from '../config/siteConfig';
import '../styles/Navbar.css';

const links = [
    ['Work', 'samples'],
    ['What We Cover', 'what-we-cover'],
    ['Packages', 'packages'],
    ['How It Works', 'how-it-works'],
    ['FAQs', 'faq'],
    ['Contact', 'contact']
];

const Navbar = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const menuButton = useRef(null);
    const nav = useRef(null);

    useEffect(() => {
        if (!mobileMenuOpen) return;
        const closeOutside = (event) => {
            if (!nav.current?.contains(event.target)) setMobileMenuOpen(false);
        };
        const closeOnEscape = (event) => {
            if (event.key === 'Escape') {
                setMobileMenuOpen(false);
                menuButton.current?.focus();
            }
        };
        document.addEventListener('pointerdown', closeOutside);
        document.addEventListener('keydown', closeOnEscape);
        return () => {
            document.removeEventListener('pointerdown', closeOutside);
            document.removeEventListener('keydown', closeOnEscape);
        };
    }, [mobileMenuOpen]);

    return (
        <nav className="navbar" aria-label="Main navigation" ref={nav}>
            <div className="navbar-container">
                <a href="#hero" className="navbar-brand" onClick={() => setMobileMenuOpen(false)} aria-label="CineReelz home">
                    <img src={logo} alt="" className="navbar-logo" width="40" height="40" />
                    <span>CineReelz<span className="navbar-brand-dot">.</span></span>
                </a>
                <div className={`navbar-menu ${mobileMenuOpen ? 'is-open' : ''}`} id="primary-navigation">
                    <ul className="navbar-links">
                        {links.map(([label, id]) => (
                            <li key={id}><a href={`#${id}`} onClick={() => setMobileMenuOpen(false)}>{label}</a></li>
                        ))}
                    </ul>
                    <p className="navbar-menu-note">Your next story starts here.</p>
                </div>
                <div className="navbar-actions">
                    <a className="navbar-book" href={config.whatsapp.link} target="_blank" rel="noopener noreferrer">
                        Book now <span aria-hidden="true">&#8599;</span>
                    </a>
                    <button ref={menuButton} className={`navbar-toggle ${mobileMenuOpen ? 'is-open' : ''}`}
                        type="button" aria-label={mobileMenuOpen ? 'Close navigation' : 'Open navigation'}
                        aria-expanded={mobileMenuOpen} aria-controls="primary-navigation"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                        <span /><span />
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
