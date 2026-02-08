import React from 'react';

const Features = () => {
    const features = [
        {
            title: 'Accurate Detection',
            desc: 'YOLOv8-powered system identifies diseases with high precision.',
            icon: '🛡️'
        },
        {
            title: 'Instant Results',
            desc: 'Get real-time analysis and recommendations within seconds.',
            icon: '⚙️'
        },
        {
            title: 'Expert Guidance',
            desc: 'Receive detailed treatment recommendations from agricultural experts.',
            icon: '📈'
        },
        {
            title: 'Easy to Use',
            desc: 'Simple interface designed for farmers and agricultural professionals.',
            icon: '👥'
        }
    ];

    return (
        <section className="section bg-white">
            <div className="container">
                <div className="section-title">
                    <h2>Why Choose PeanutGuard?</h2>
                    <p>Receive detailed treatment recommendations from agricultural experts</p>
                </div>
                <div className="grid-4">
                    {features.map((f, i) => (
                        <div key={i} className="feature-card">
                            <div className="feature-icon">{f.icon}</div>
                            <h3>{f.title}</h3>
                            <p style={{ color: '#666', marginTop: '0.5rem' }}>{f.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
