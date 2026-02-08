import React from 'react';

const DetectionResults = ({ results }) => {
    if (!results || results.length === 0) return null;

    return (
        <div className="detection-results">
            <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '1.5rem', color: '#111827' }}>Detection Results</h2>

            {results.map((res, index) => {
                const { detection, recommendation } = res;
                const confPercent = Math.round(detection.confidence * 100);

                return (
                    <div key={index} className="result-card" style={{ marginBottom: '2rem' }}>
                        <div className="result-header">
                            <div style={{ flex: 1 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                    <h3 style={{ fontSize: '1.4rem', fontWeight: '700', color: '#111827' }}>{detection.pest_name}</h3>
                                    <div className="badge badge-green">
                                        <span>🛡️</span> {recommendation?.severity || 'Low Severity'}
                                    </div>
                                </div>
                                <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.6rem' }}>
                                    <span style={{
                                        background: '#eff6ff',
                                        color: '#3b82f6',
                                        padding: '0.25rem 0.75rem',
                                        borderRadius: '1rem',
                                        fontSize: '0.8rem',
                                        fontWeight: '600',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.4rem',
                                        border: '1px solid #dbeafe'
                                    }}>
                                        📍 {detection.plant_part || 'Plant Part'} Detected
                                    </span>
                                </div>
                            </div>
                        </div>

                        <p style={{ fontStyle: 'italic', color: '#6b7280', marginTop: '1rem', marginBottom: '0.5rem', fontSize: '0.95rem' }}>
                            Scientific Name: {recommendation?.scientific_name || 'N/A'}
                        </p>

                        <p style={{ color: '#4b5563', marginBottom: '1.5rem', lineHeight: '1.6' }}>
                            {recommendation?.description || 'No detailed description available.'}
                        </p>

                        <div className="confidence-section" style={{ background: '#f8fafc', padding: '1.25rem', borderRadius: '0.8rem', border: '1px solid #e2e8f0' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', fontWeight: '700', color: '#334155' }}>
                                <span>Analysis Confidence</span>
                                <span>{confPercent}%</span>
                            </div>
                            <div className="confidence-bar-container" style={{ height: '10px', background: '#e2e8f0', borderRadius: '5px' }}>
                                <div className="confidence-bar" style={{ width: `${confPercent}%`, height: '100%', background: 'linear-gradient(90deg, #10b981, #34d399)', borderRadius: '5px' }}></div>
                            </div>
                        </div>

                        <div style={{ marginTop: '2rem' }}>
                            <h4 style={{ fontWeight: '800', marginBottom: '1.25rem', fontSize: '1.1rem', color: '#1f2937' }}>Treatment Recommendations</h4>

                            <div className="control-box control-green" style={{ marginBottom: '1rem' }}>
                                <div className="control-title"><span>🍃</span> Cultural Control</div>
                                <p style={{ fontSize: '0.95rem', color: '#15803d', lineHeight: '1.5' }}>{recommendation?.cultural_control}</p>
                            </div>

                            <div className="control-box control-orange" style={{ marginBottom: '1rem' }}>
                                <div className="control-title"><span>🐜</span> Chemical Control</div>
                                <p style={{ fontSize: '0.95rem', color: '#c2410c', lineHeight: '1.5' }}>{recommendation?.chemical_control}</p>
                            </div>

                            <div className="control-box control-blue">
                                <div className="control-title"><span>✔️</span> Biological Control</div>
                                <p style={{ fontSize: '0.95rem', color: '#1d4ed8', lineHeight: '1.5' }}>{recommendation?.biological_control}</p>
                            </div>
                        </div>

                        <div style={{ marginTop: '2rem', padding: '1rem', background: '#f1f5f9', borderRadius: '0.5rem', fontSize: '0.85rem', color: '#64748b', borderLeft: '4px solid #94a3b8' }}>
                            <strong>Smart Detection Technology</strong><br />
                            This result was generated using YOLOv8 neural networks and multi-part plant part heuristic analysis.
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default DetectionResults;
