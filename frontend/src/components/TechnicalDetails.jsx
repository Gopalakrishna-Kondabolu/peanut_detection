import React from 'react';

const TechnicalDetails = ({ onBack }) => {
    const details = [
        {
            title: 'YOLOv8 Model',
            desc: 'State-of-the-art object detection for disease identification',
            icon: '🧠'
        },
        {
            title: 'Cloud Infrastructure',
            desc: 'Scalable backend for real-time processing',
            icon: '🌐'
        },
        {
            title: 'Technology Stack',
            desc: 'YOLOv8 Model, Cloud Infrastructure',
            icon: '⚙️'
        }
    ];

    return (
        <section className="section">
            <div className="container">
                <button
                    onClick={onBack}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#6b7280', textTransform: 'uppercase', fontSize: '0.8rem', fontWeight: '700', marginBottom: '2rem' }}
                >
                    <span>⬅️</span> HOME
                </button>

                <h1 style={{ color: '#16a34a', fontWeight: '800', marginBottom: '2rem', letterSpacing: '0.05em' }}>Technical Details</h1>

                <div className="tech-list" style={{ maxWidth: '800px' }}>
                    {details.map((d, i) => (
                        <div key={i} className="card tech-card">
                            <div className="feature-icon" style={{ margin: 0, minWidth: '48px' }}>{d.icon}</div>
                            <div>
                                <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '0.5rem' }}>{d.title}</h3>
                                <p style={{ color: '#6b7280' }}>{d.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TechnicalDetails;
