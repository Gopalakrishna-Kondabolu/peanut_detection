import React, { useState } from 'react';
import ImageUploader from './ImageUploader';
import DetectionOverlay from './DetectionOverlay';
import DetectionResults from './DetectionResults';

const DetectionPage = ({ onFileSelect, onAnalyze, loading, results, error, imagePreview, onReset, file }) => {
    const [selectedType, setSelectedType] = useState('comprehensive');

    const types = [
        {
            id: 'insect',
            title: 'Insect Identification',
            desc: 'Detects visible pests: aphids, thrips, caterpillars, etc.',
            icon: '🪲'
        },
        {
            id: 'damage',
            title: 'Damage Symptom Analysis',
            desc: 'Analyzes leaves/stems for rot, rust, and bite marks.',
            icon: '🍃'
        },
        {
            id: 'comprehensive',
            title: 'Comprehensive Analysis',
            desc: 'Full scan for both active pests and damage patterns.',
            icon: '✨'
        }
    ];

    const handleRunAnalysis = () => {
        if (file && !loading) {
            onAnalyze(selectedType);
        }
    };

    return (
        <section className="section">
            <div className="container">
                <h1 style={{ color: '#16a34a', fontWeight: '800', marginBottom: '2rem', letterSpacing: '0.05em' }}>DISEASE DETECTION</h1>

                <div className="detection-layout">
                    <div className="main-panel">
                        {!imagePreview ? (
                            <div className="upload-area">
                                <div style={{ fontSize: '4rem', color: '#d1d5db' }}>📤</div>
                                <p style={{ color: '#6b7280', marginBottom: '1.5rem' }}>Upload a peanut leaf image for analysis</p>
                                <ImageUploader onUpload={onFileSelect} />
                            </div>
                        ) : (
                            <div className="card">
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                                    <h3 style={{ textTransform: 'uppercase', fontSize: '0.9rem', color: '#6b7280' }}>Image Preview</h3>
                                    <button style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#6b7280' }} onClick={onReset}>
                                        <span>🗑️</span> Remove Image
                                    </button>
                                </div>

                                <DetectionOverlay image={imagePreview} results={results} />

                                <div style={{ marginTop: '2rem' }}>
                                    {loading && (
                                        <div style={{ textAlign: 'center', padding: '2.5rem', background: '#f9fafb', borderRadius: '1rem', border: '2px dashed #16a34a' }}>
                                            <div className="loader-spinner" style={{ fontSize: '2rem', marginBottom: '1rem' }}>🔄</div>
                                            <p style={{ color: '#16a34a', fontWeight: '700', fontSize: '1.2rem' }}>Scanning with {types.find(t => t.id === selectedType).title}...</p>
                                            <p style={{ color: '#6b7280', fontSize: '0.9rem', marginTop: '0.5rem' }}>Bypassing system checks for faster inference...</p>
                                        </div>
                                    )}

                                    {error && (
                                        <div style={{ padding: '1.25rem', background: '#fef2f2', color: '#dc2626', borderRadius: '0.5rem', border: '1px solid #fecaca', marginBottom: '1.5rem' }}>
                                            <p style={{ fontWeight: '700', marginBottom: '0.25rem' }}>⚠️ Analysis Error</p>
                                            <p style={{ fontSize: '0.9rem' }}>{error}</p>
                                        </div>
                                    )}

                                    {!loading && results && results.length > 0 && <DetectionResults results={results} />}

                                    {!loading && (!results || results.length === 0) && !error && (
                                        <div style={{ textAlign: 'center', padding: '2rem', color: '#6b7280', border: '1px solid #eee', borderRadius: '0.5rem' }}>
                                            <p>Image ready. Click <b>Analyze Image</b> to start detection.</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    <aside className="sidebar">
                        <div className="card">
                            <h3 style={{ fontSize: '1.3rem', fontWeight: '700', marginBottom: '1.5rem', color: '#1f2937' }}>Analysis Mode</h3>
                            <div className="detection-options">
                                {types.map(type => (
                                    <div
                                        key={type.id}
                                        className={`option-item ${selectedType === type.id ? 'active' : ''}`}
                                        onClick={() => !loading && setSelectedType(type.id)}
                                        style={{
                                            padding: '1.2rem',
                                            cursor: loading ? 'not-allowed' : 'pointer',
                                            borderRadius: '0.8rem',
                                            marginBottom: '0.8rem',
                                            border: '2px solid',
                                            borderColor: selectedType === type.id ? '#16a34a' : '#e5e7eb',
                                            background: selectedType === type.id ? '#f0fdf4' : 'white',
                                            display: 'flex',
                                            alignItems: 'flex-start',
                                            gap: '1rem',
                                            transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                                            boxShadow: selectedType === type.id ? '0 4px 6px -1px rgba(22, 163, 74, 0.1)' : 'none'
                                        }}
                                    >
                                        <div style={{
                                            marginTop: '0.2rem',
                                            width: '18px',
                                            height: '18px',
                                            borderRadius: '50%',
                                            border: '2px solid #16a34a',
                                            background: selectedType === type.id ? '#16a34a' : 'transparent',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center'
                                        }}>
                                            {selectedType === type.id && <div style={{ width: '6px', height: '6px', background: 'white', borderRadius: '50%' }}></div>}
                                        </div>
                                        <div style={{ flex: 1 }}>
                                            <p style={{ fontWeight: '700', fontSize: '1rem', color: selectedType === type.id ? '#15803d' : '#374151', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                                                <span>{type.icon}</span> {type.title}
                                            </p>
                                            <p style={{ fontSize: '0.8rem', color: '#6b7280', marginTop: '0.3rem', lineHeight: '1.4' }}>{type.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <button
                                className="btn"
                                disabled={loading || !imagePreview}
                                style={{
                                    width: '100%',
                                    marginTop: '1.5rem',
                                    background: (loading || !imagePreview) ? '#d1d5db' : '#16a34a',
                                    color: '#fff',
                                    fontSize: '1.1rem',
                                    fontWeight: '800',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '0.75rem',
                                    border: 'none',
                                    padding: '1.25rem',
                                    cursor: (loading || !imagePreview) ? 'not-allowed' : 'pointer',
                                    borderRadius: '0.75rem',
                                    boxShadow: (loading || !imagePreview) ? 'none' : '0 10px 15px -3px rgba(22, 163, 74, 0.3)',
                                    transform: loading ? 'scale(0.98)' : 'none',
                                    transition: 'all 0.2s'
                                }}
                                onClick={handleRunAnalysis}
                            >
                                <span style={{ fontSize: '1.2rem' }}>{loading ? '⌛' : '🛰️'}</span>
                                {loading ? 'Analyzing...' : 'Run Analysis'}
                            </button>

                            {imagePreview && !loading && (
                                <p style={{ fontSize: '0.85rem', color: '#16a34a', textAlign: 'center', marginTop: '1.25rem', fontWeight: '600' }}>
                                    Ready to scan in {selectedType.toUpperCase()} mode
                                </p>
                            )}
                        </div>
                    </aside>
                </div>
            </div>
        </section>
    );
};

export default DetectionPage;
