import creatorPhoto from '../assets/creator-photo.jpg';
import '../styles/About.css';

const About = () => (
    <section className="about section" id="about">
        <div className="about-shell">
            <div className="about-heading">
                <p className="section-eyebrow">THE PERSON BEHIND THE LENS</p>
                <h2>Meet the <span>visionary.</span></h2>
                <p>Thoughtful storytelling, a cinematic eye, and a love for moments that feel real.</p>
            </div>

            <article className="founder-card">
                <div className="founder-image">
                    <img src={creatorPhoto} alt="Ammireddy Ashok Reddy, founder of CineReelz" loading="lazy" />
                    <div className="founder-image-caption">
                        <span>THE CREATIVE BEHIND CINEREELZ</span>
                        <span>01 / 01</span>
                    </div>
                </div>
                <div className="founder-copy">
                    <p className="founder-label"><span /> FOUNDER &amp; CREATIVE</p>
                    <h3>Ammireddy<br />Ashok Reddy<span>.</span></h3>
                    <p className="founder-role">Founder of CineReelz</p>
                    <div className="founder-rule" />
                    <p className="founder-bio">
                        I started CineReelz with a simple idea: the moments you live deserve to be remembered
                        beautifully. We bring a cinematic eye to every celebration, capturing the energy,
                        emotion, and details that make your story yours.
                    </p>
                    <a className="founder-link" href="#samples">See our work <span aria-hidden="true">&#8599;</span></a>
                </div>
            </article>
        </div>
    </section>
);

export default About;
