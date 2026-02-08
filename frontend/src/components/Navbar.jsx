import React from 'react';

const Navbar = ({ activeSection, onSectionChange }) => {
    const links = [
        { id: 'home', label: 'Home' },
        { id: 'abstract', label: 'Abstract' },
        { id: 'detection', label: 'Disease Detection' },
        { id: 'technical', label: 'Technical Details' }
    ];

    return (
        <nav>
            <div className="container">
                <div className="logo">
                    <div className="logo-icon">🍃</div>
                    PeanutGuard
                </div>
                <div className="nav-links">
                    {links.map(link => (
                        <a
                            key={link.id}
                            className={activeSection === link.id ? 'active' : ''}
                            onClick={() => onSectionChange(link.id)}
                        >
                            {link.label}
                        </a>
                    ))}
                </div>
                <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                    <span style={{ fontSize: '1.2rem', cursor: 'pointer' }}>🌐</span>
                    <button className="btn btn-outline" style={{ color: '#111827', borderColor: '#e5e7eb', padding: '0.4rem 1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem' }}>
                        <span>➡️</span> Login
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
