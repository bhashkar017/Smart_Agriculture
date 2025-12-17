import React from 'react';

const MotionBackground = () => {
    // Local video from public folder
    const videoSource = "/video.mp4";

    return (
        <div style={{
            position: 'fixed',
            inset: 0,
            inset: 0,
            zIndex: -1,
            overflow: 'hidden',
            overflow: 'hidden',
        }}>

            {/* Gradient Fallback */}
            <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(135deg, #1b5e20 0%, #4caf50 100%)',
            }} />

            {/* Video Background */}
            <video
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transform: 'translate(-50%, -50%)',
                }}
            >
                <source src={videoSource} type="video/mp4" />
                Your browser does not support the video tag.
            </video>

            {/* Dark Overlay */}
            <div style={{
                position: 'absolute',
                inset: 0,
                background: 'rgba(0, 0, 0, 0.4)',
                pointerEvents: 'none'
            }} />

            {/* Scanline Overlay */}
            <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(rgba(18,16,16,0) 50%, rgba(0,0,0,0.1) 50%)',
                backgroundSize: '100% 4px',
                opacity: 0.3,
                pointerEvents: 'none'
            }} />
        </div>
    );
};

export default MotionBackground;
