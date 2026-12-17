import config from '../config/siteConfig';
import '../styles/FloatingContact.css';

const FloatingContact = () => (
    <aside className="floating-contact" aria-label="Quick booking and contact">
        <button type="button" className="floating-contact-action" aria-label="Book a reel shoot" onClick={() => window.dispatchEvent(new Event('cinereelz:open-booking'))}>
            <span className="floating-contact-icon booking-icon"><i className="fa-solid fa-calendar-check" aria-hidden="true"></i></span>
            <span>Book Now</span>
        </button>
        <a className="floating-contact-action" aria-label="Chat on WhatsApp" href={config.whatsapp.link} target="_blank" rel="noopener noreferrer">
            <span className="floating-contact-icon whatsapp-icon"><i className="fa-brands fa-whatsapp" aria-hidden="true"></i></span>
            <span>Chat on WhatsApp</span>
        </a>
    </aside>
);

export default FloatingContact;
