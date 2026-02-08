import React from 'react';

const Abstract = () => {
    return (
        <section className="section">
            <div className="container">
                <div className="section-title">
                    <h2>Abstract</h2>
                </div>
                <div className="card" style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
                    <p style={{ fontSize: '1.1rem', color: '#444' }}>
                        PeanutGuard is an advanced disease detection system that leverages YOLOv8 deep learning technology to identify and diagnose peanut crop diseases and pest infestations. Our system provides farmers with instant, accurate analysis and expert recommendations to protect their crops.
                    </p>
                    <div style={{ marginTop: '2rem', color: '#16a34a', fontWeight: '600', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                        <span>▶️</span> See How It Works
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Abstract;
