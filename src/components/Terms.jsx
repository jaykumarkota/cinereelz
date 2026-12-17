import React from 'react';
import '../styles/Terms.css';

const Terms = () => {
    return (
        <section className="terms section" id="terms">
            <details className="terms-content">
                <summary className="terms-summary">
                    <span><span className="terms-eyebrow">THE FINE PRINT</span><strong>Terms and conditions</strong></span>
                    <span className="terms-toggle" aria-hidden="true"></span>
                </summary>
                <p className="terms-intro">Please review the booking terms below. A 50% advance confirms your booking.</p>
                <ul className="terms-list">
                    <li><strong>Advance Payment:</strong> 50% advance required to confirm booking.</li>
                    <li><strong>Content Sharing:</strong> CineReelz reserves the right to share finished content on our platforms unless the client explicitly requests otherwise.</li>
                    <li><strong>Raw Footage:</strong> Raw footage is included where stated in your package. Delivery details are confirmed when booking.</li>
                    <li><strong>Editing:</strong> One free edit is included. Additional edits will incur extra charges.</li>
                    <li><strong>Delivery Time:</strong> Delivery depends on your package and event scale. Your delivery schedule is confirmed before booking.</li>
                    <li><strong>Client Instructions:</strong> Clients must provide clear instructions regarding content requirements and preferences.</li>
                    <li><strong>Cancellation Policy:</strong> Cancellations made less than 24 hours before the event will result in the advance payment being non-refundable.</li>
                    <li><strong>Location Permissions:</strong> Clients must secure necessary permissions for shooting at event locations. Travel charges apply for locations outside Hyderabad.</li>
                    <li><strong>Backup Responsibility:</strong> Clients are responsible for backing up all delivered files. CineReelz is not liable for data loss after delivery.</li>
                    <li><strong>Equipment:</strong> Videos are shot and edited on iPhone. Drone footage is an add-on, subject to availability and required permissions.</li>
                    <li><strong>Branding:</strong> CineReelz logo will be included on all final videos unless specifically requested to be removed.</li>
                    <li><strong>Agreement:</strong> By booking our services, clients agree to all terms and conditions outlined above.</li>
                </ul>
            </details>
        </section>
    );
};

export default Terms;
