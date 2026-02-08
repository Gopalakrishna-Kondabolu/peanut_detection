import React from 'react';

const Hero = ({ onStart }) => {
    return (
        <section className="hero">
            <div className="container">
                <h1>Peanut Disease Detection System</h1>
                <p>Protect your peanut crops with advanced YOLOv8 technology. Simple interface designed for farmers and agricultural professionals.</p>
                <div className="btn-group">
                    <button className="btn btn-white" onClick={onStart}>Get Started</button>
                    <button className="btn btn-outline">Learn More</button>
                </div>
            </div>
        </section>
    );
};

export default Hero;
