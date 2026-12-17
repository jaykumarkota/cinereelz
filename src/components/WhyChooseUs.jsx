import '../styles/WhyChooseUs.css';

const reasons = [
    {
        number: '01',
        icon: 'fa-solid fa-film',
        title: 'The moment, thoughtfully framed.',
        description: 'We capture the people, atmosphere, and details that make your event feel like yours.',
        label: 'CINEMATIC COVERAGE'
    },
    {
        number: '02',
        icon: 'fa-solid fa-bolt',
        title: 'Ready when your story is.',
        description: 'We work for a fast turnaround, with delivery timing confirmed for your package.',
        label: 'FAST TURNAROUND'
    },
    {
        number: '03',
        icon: 'fa-solid fa-mobile-screen',
        title: 'Made to be shared.',
        description: 'Your moments are edited into vertical reels ready for the platforms you love.',
        label: 'SOCIAL-FIRST REELS'
    },
    {
        number: '04',
        icon: 'fa-solid fa-comments',
        title: 'A simple way to create.',
        description: 'From the first WhatsApp message to your shoot, we help you find the right coverage.',
        label: 'EASY BOOKING'
    }
];

const WhyChooseUs = () => (
    <section className="why-choose-us section" id="why-choose-us">
        <div className="why-shell">
            <div className="why-intro">
                <p className="why-eyebrow"><span /> THE CINEREELZ APPROACH</p>
                <h2>Be in the moment.<br /><span>We will make it last.</span></h2>
                <p>A good reel is more than a video. It is the feeling of being there, ready to relive and share.</p>
                <a href="#packages">Find your package <span aria-hidden="true">&#8599;</span></a>
                <div className="why-intro-mark" aria-hidden="true">CR<span>.</span></div>
            </div>
            <div className="why-reasons">
                {reasons.map((reason) => (
                    <article className="why-reason" key={reason.number}>
                        <div className="why-reason-top">
                            <span className="why-reason-number">{reason.number}</span>
                            <span className="why-reason-icon"><i className={reason.icon} aria-hidden="true"></i></span>
                        </div>
                        <p className="why-reason-label">{reason.label}</p>
                        <h3>{reason.title}</h3>
                        <p className="why-reason-description">{reason.description}</p>
                    </article>
                ))}
            </div>
        </div>
    </section>
);

export default WhyChooseUs;
