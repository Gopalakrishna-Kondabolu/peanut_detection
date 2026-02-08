import React, { useRef } from 'react';

function ImageUploader({ onUpload }) {
    const fileInputRef = useRef(null);

    const handleChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            onUpload(e.target.files[0]);
        }
    };

    return (
        <div style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
            <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleChange}
                style={{ display: 'none' }}
            />
            <button
                className="btn"
                style={{ background: '#16a34a', color: 'white', border: 'none', padding: '0.8rem 2rem', borderRadius: '0.375rem', fontWeight: '600', cursor: 'pointer' }}
                onClick={() => fileInputRef.current.click()}
            >
                Choose Image
            </button>
        </div>
    );
}

export default ImageUploader;
