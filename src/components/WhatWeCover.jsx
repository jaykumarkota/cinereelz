import '../styles/WhatWeCover.css';

const stories = [
    {
        number: '01',
        category: 'PERSONAL MILESTONES',
        title: 'The little moments. The big feelings.',
        description: 'From birthdays to family celebrations, we capture the details you will want to relive.',
        events: 'Birthdays / Baby showers / Anniversaries / Housewarmings',
        image: 'https://images.pexels.com/photos/27175741/pexels-photo-27175741.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'Family celebrating a birthday with cake and confetti'
    },
    {
        number: '02',
        category: 'WEDDINGS & CELEBRATIONS',
        title: 'Your story, beautifully told.',
        description: 'The rituals, the laughter, the people you love. Every chapter deserves its own frame.',
        events: 'Weddings / Engagements / Receptions / Haldi & Mehendi / Sangeet',
        image: 'https://images.pexels.com/photos/6685151/pexels-photo-6685151.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'Couple exchanging wedding garlands at an Indian wedding'
    },
    {
        number: '03',
        category: 'BRANDS & PUBLIC EVENTS',
        title: 'Make the moment impossible to miss.',
        description: 'Bring the energy of your launch, event, or campaign to the screen with reels made to share.',
        events: 'Launches / Conferences / Brand events / Campaigns',
        image: 'https://images.pexels.com/photos/29284284/pexels-photo-29284284.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'Audience attending a conference'
    }
];

const WhatWeCover = () => (
    <section className="what-we-cover section" id="what-we-cover">
        <div className="coverage-shell">
            <div className="coverage-heading">
                <div>
                    <p className="coverage-eyebrow"><span /> THE MOMENTS WE CAPTURE</p>
                    <h2>Whatever the moment,<br /><span>make it a story.</span></h2>
                </div>
                <p>Every occasion has its own energy. We are there to capture yours.</p>
            </div>

            <div className="coverage-stories">
                {stories.map((story) => (
                    <article className="coverage-story" key={story.number}>
                        <div className="coverage-image">
                            <img src={story.image} alt={story.alt} loading="lazy" width="423" height="700" />
                            <span className="coverage-image-number" aria-hidden="true">{story.number}</span>
                            <span className="coverage-image-caption">ILLUSTRATIVE IMAGE / PEXELS</span>
                        </div>
                        <div className="coverage-copy">
                            <p className="coverage-category"><span>{story.number}</span>{story.category}</p>
                            <h3>{story.title}</h3>
                            <p className="coverage-description">{story.description}</p>
                            <p className="coverage-events">{story.events}</p>
                            <a href="#samples" aria-label={`Explore sample reels for ${story.category.toLowerCase()}`}>
                                Explore our work <span aria-hidden="true">&#8599;</span>
                            </a>
                        </div>
                    </article>
                ))}
            </div>
        </div>
    </section>
);

export default WhatWeCover;
