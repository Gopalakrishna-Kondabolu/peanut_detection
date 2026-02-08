import React from 'react';

const HowToUse = () => {
    const steps = [
        {
            num: 1,
            title: 'Upload Image',
            desc: 'Take a clear photo of the affected peanut leaf and upload it to the system.',
            icon: '📤'
        },
        {
            num: 2,
            title: 'Automatic Analysis',
            desc: 'Our YOLOv8 model analyzes the image to detect diseases and damage patterns.',
            icon: '🔍'
        },
        {
            num: 3,
            title: 'View Results',
            desc: 'Get detailed results including disease name, severity, and confidence level.',
            icon: '📄'
        },
        {
            num: 4,
            title: 'Take Action',
            desc: 'Follow the recommended treatments including cultural, chemical, and biological controls.',
            icon: '✅'
        }
    ];

    return (
        <section className="section" style={{ background: '#f0fdf4' }}>
            <div className="container">
                <div className="section-title">
                    <h2>How to Use</h2>
                </div>
                <div className="grid-4">
                    {steps.map((s, i) => (
                        <div key={i} className="feature-card" style={{ textAlign: 'left', position: 'relative' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                                <div className="feature-icon" style={{ margin: '0 0 1rem 0' }}>{s.icon}</div>
                                <span style={{ fontSize: '3rem', fontWeight: '800', color: '#eee', lineHeight: '1' }}>{s.num}</span>
                            </div>
                            <h3>{s.title}</h3>
                            <p style={{ color: '#666', marginTop: '0.5rem' }}>{s.desc}</p>
                        </div>
                    ))}
                </div>

                <div className="card" style={{ marginTop: '3rem', borderLeft: '4px solid #16a34a' }}>
                    <h4 style={{ marginBottom: '1rem' }}>💡 Tips for Best Results</h4>
                    <ul style={{ listStyle: 'none', color: '#555' }}>
                        <li>• Ensure good lighting when capturing leaf images</li>
                        <li>• Focus on the affected area of the leaf</li>
                        <li>• Avoid blurry or low-resolution images</li>
                        <li>• Include both healthy and affected parts for comparison</li>
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default HowToUse;
