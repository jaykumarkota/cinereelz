import config from '../config/siteConfig';
import '../styles/FAQ.css';

const questions = [
    {
        question: 'How do I book a reel shoot?',
        answer: 'Send us your event date, location, and the coverage you need on WhatsApp. We will confirm availability and help you choose a package. A 50% advance is required to confirm your booking.'
    },
    {
        question: 'How much do packages cost?',
        answer: 'Packages start at Rs. 1,499 for a single reel. Pricing and inclusions vary by package; explore the packages above or message us for a custom quote.'
    },
    {
        question: 'Where do you offer coverage?',
        answer: 'We are based in Hyderabad and travel across Telangana, Andhra Pradesh, and major cities in India. Availability and travel charges are confirmed when you book; travel charges apply outside Hyderabad.'
    },
    {
        question: 'When will I receive my reels?',
        answer: 'Delivery depends on the package and event scale. Reels may be delivered within minutes or hours, and some packages specify a different turnaround. We will confirm your delivery schedule before booking.'
    },
    {
        question: 'Are candid clicks and raw footage included?',
        answer: 'Complimentary candid clicks are included in all listed packages. Raw footage is included in the packages that list it; please confirm any additional footage requirements when booking.'
    },
    {
        question: 'Can I request an edit or a custom package?',
        answer: 'One free edit is included under our current terms; additional edits may cost extra. We can also discuss a custom package for your event and creative needs.'
    },
    {
        question: 'What equipment do you use?',
        answer: 'Our videos are shot and edited on iPhone. Drone footage is available as an add-on; please confirm availability, permissions, and pricing for your event.'
    }
];

const FAQ = () => (
    <section className="faq section" id="faq">
        <div className="faq-layout">
            <div className="faq-intro">
                <p className="section-eyebrow">GOOD TO KNOW</p>
                <h2>Questions?<br /><span>We have answers.</span></h2>
                <p>Everything you need to know before we capture your story.</p>
                <a href={config.whatsapp.link} target="_blank" rel="noopener noreferrer">Ask us on WhatsApp <span aria-hidden="true">&#8599;</span></a>
            </div>
            <div className="faq-list">
                {questions.map((item, index) => (
                    <details className="faq-item" key={item.question}>
                        <summary><span className="faq-number">0{index + 1}</span><span>{item.question}</span><span className="faq-toggle" aria-hidden="true"></span></summary>
                        <p>{item.answer}</p>
                    </details>
                ))}
                <p className="faq-terms-note">For full details, see our <a href="#terms">terms and conditions</a>.</p>
            </div>
        </div>
    </section>
);

export default FAQ;
