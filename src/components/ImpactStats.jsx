import '../styles/ImpactStats.css';

const stats = [
    { label: 'Reels delivered', value: '1,200+' },
    { label: 'Creative partners', value: '10+' },
    { label: 'Cities covered', value: '10+' },
    { label: 'Average rating', value: '4.9' }
];

const ImpactStats = () => (
    <section className="impact-stats" aria-label="CineReelz in numbers">
        <div className="impact-shell">
            <div className="impact-intro">
                <span className="impact-dot" aria-hidden="true"></span>
                <p>THE STORY SO FAR <span>Our numbers, at a glance.</span></p>
            </div>
            <div className="impact-grid">
                {stats.map((stat) => (
                    <div className="impact-item" key={stat.label}>
                        <strong>{stat.value}</strong>
                        <span>{stat.label}</span>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

export default ImpactStats;
