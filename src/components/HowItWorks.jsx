import { Helmet } from 'react-helmet-async';
import config from '../config/siteConfig';
import '../styles/HowItWorks.css';

const steps = [
    {
        number: '01',
        title: 'Tell us your story.',
        description: 'Share your event date, location, and vision with us on WhatsApp.',
        label: 'GET IN TOUCH'
    },
    {
        number: '02',
        title: 'Plan the details.',
        description: 'We confirm availability, your package, travel details, and delivery schedule before booking.',
        label: 'MAKE IT YOURS'
    },
    {
        number: '03',
        title: 'Live the moment.',
        description: 'Our team captures your event on-site, so you can stay present for all of it.',
        label: 'THE SHOOT'
    },
    {
        number: '04',
        title: 'Relive and share.',
        description: 'We edit and deliver your reels according to your confirmed package.',
        label: 'YOUR REELS'
    }
];

const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to book a CineReelz shoot',
    step: steps.map((step, index) => ({
        '@type': 'HowToStep',
        position: index + 1,
        name: step.title,
        text: step.description
    }))
};

const HowItWorks = () => (
    <section className="how-it-works section" id="how-it-works">
        <Helmet>
            <script type="application/ld+json">{JSON.stringify(howToSchema)}</script>
        </Helmet>
        <div className="process-shell">
            <div className="process-heading">
                <p className="process-eyebrow"><span /> THE CINEREELZ PROCESS</p>
                <h2>From your plans<br /><span>to your reel.</span></h2>
                <p>Four simple steps, one story worth replaying.</p>
            </div>
            <ol className="process-steps">
                {steps.map((step) => (
                    <li className="process-step" key={step.number}>
                        <div className="process-step-top">
                            <span className="process-number">{step.number}</span>
                            <span className="process-node" aria-hidden="true"></span>
                        </div>
                        <p className="process-label">{step.label}</p>
                        <h3>{step.title}</h3>
                        <p className="process-description">{step.description}</p>
                    </li>
                ))}
            </ol>
            <div className="process-bottom">
                <p><span /> Your moments, beautifully captured.</p>
                <a href={config.whatsapp.link} target="_blank" rel="noopener noreferrer">
                    Start your story <span aria-hidden="true">&#8599;</span>
                </a>
            </div>
        </div>
    </section>
);

export default HowItWorks;
