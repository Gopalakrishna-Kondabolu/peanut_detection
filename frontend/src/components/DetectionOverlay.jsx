import React, { useRef, useEffect, useState } from 'react';

function DetectionOverlay({ image, results }) {
    const containerRef = useRef(null);
    const [scale, setScale] = useState({ x: 1, y: 1 });

    const updateScale = (e) => {
        const { naturalWidth, naturalHeight, clientWidth, clientHeight } = e.target;
        setScale({
            x: clientWidth / naturalWidth,
            y: clientHeight / naturalHeight
        });
    };

    return (
        <div className="image-preview" ref={containerRef}>
            <img src={image} alt="Crop" onLoad={updateScale} />
            {results.map((res, index) => {
                const { bbox, pest_name } = res.detection;
                // bbox is [x1, y1, x2, y2]
                return (
                    <div
                        key={index}
                        className="bounding-box"
                        style={{
                            left: bbox[0] * scale.x,
                            top: bbox[1] * scale.y,
                            width: (bbox[2] - bbox[0]) * scale.x,
                            height: (bbox[3] - bbox[1]) * scale.y,
                        }}
                    >
                        <span className="pest-label">{pest_name}</span>
                    </div>
                );
            })}
        </div>
    );
}

export default DetectionOverlay;
