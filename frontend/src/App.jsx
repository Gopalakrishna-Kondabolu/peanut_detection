import React, { useState } from 'react';
import './index.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Abstract from './components/Abstract';
import HowToUse from './components/HowToUse';
import Footer from './components/Footer';
import DetectionPage from './components/DetectionPage';
import TechnicalDetails from './components/TechnicalDetails';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [file, setFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Updated to just set the file and preview WITHOUT auto-analyzing
  const handleFileSelect = (selectedFile) => {
    if (!selectedFile) return;
    setFile(selectedFile);
    setImagePreview(URL.createObjectURL(selectedFile));
    setResults([]);
    setError(null);
  };

  const handleAnalyze = async (type = 'comprehensive') => {
    if (!file) return;

    setLoading(true);
    setError(null);
    setResults([]);

    const formData = new FormData();
    formData.append('image', file);
    formData.append('type', type);

    try {
      const response = await fetch('http://localhost:5000/detect', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();
      if (data.success) {
        setResults(data.data);
      } else {
        setError(data.error || 'Detection failed');
      }
    } catch (err) {
      setError('Connection to backend failed. Make sure the server is running.');
    } finally {
      setLoading(false);
    }
  };

  const resetDetection = () => {
    setFile(null);
    setImagePreview(null);
    setResults([]);
    setError(null);
  };

  const renderContent = () => {
    switch (activeSection) {
      case 'home':
        return (
          <>
            <Hero onStart={() => setActiveSection('detection')} />
            <Features />
            <section className="section" style={{ background: 'var(--primary)', color: 'white', textAlign: 'center' }}>
              <div className="container">
                <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Ready to Protect Your Crops?</h2>
                <p style={{ marginBottom: '2rem' }}>Receive detailed treatment recommendations from agricultural experts</p>
                <button className="btn btn-white" onClick={() => setActiveSection('detection')}>Start Detecting Now</button>
              </div>
            </section>
          </>
        );
      case 'abstract':
        return (
          <>
            <Abstract />
            <HowToUse />
          </>
        );
      case 'detection':
        return (
          <DetectionPage
            onFileSelect={handleFileSelect}
            onAnalyze={handleAnalyze}
            loading={loading}
            results={results}
            error={error}
            imagePreview={imagePreview}
            onReset={resetDetection}
            file={file}
          />
        );
      case 'technical':
        return <TechnicalDetails onBack={() => setActiveSection('home')} />;
      default:
        return <Hero onStart={() => setActiveSection('detection')} />;
    }
  };

  return (
    <div className="App">
      <Navbar activeSection={activeSection} onSectionChange={setActiveSection} />
      <main>
        {renderContent()}
      </main>
      <Footer />
    </div>
  );
}

export default App;
