import React from 'react';

function PesticideInfo({ data }) {
    const { detection, recommendation } = data;

    if (!recommendation) {
        return (
            <div className="recommendation-card" style={{ borderColor: '#ccc', background: '#f5f5f5' }}>
                <h4>{detection.pest_name} Detected</h4>
                <p>No specific pesticide recommendation found in database.</p>
            </div>
        );
    }

    return (
        <div className="recommendation-card">
            <h4>{detection.pest_name} (Conf: {(detection.confidence * 100).toFixed(1)}%)</h4>
            <div style={{ marginTop: '1rem' }}>
                <p><strong>Recommended Pesticide:</strong> {recommendation.pesticide_name}</p>
                <p><strong>Dosage:</strong> {recommendation.dosage}</p>
                <p><strong>Application:</strong> {recommendation.application_method}</p>
                <p><strong>Toxicity:</strong> <span className={`toxicity-${recommendation.toxicity_level.toLowerCase()}`}>{recommendation.toxicity_level}</span></p>
            </div>
        </div>
    );
}

export default PesticideInfo;
