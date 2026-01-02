import React, { useRef, useState, useEffect } from 'react';
import { useHandTracking } from '../hooks/useHandTracking';
import { classifyGesture } from '../services/gestureClassifier';
import './SignToText.css';

const SignToText = () => {
    const videoRef = useRef(null);
    const canvasRef = useRef(null);
    const { loading, enableCam, results } = useHandTracking(videoRef, canvasRef);
    const [gesture, setGesture] = useState("None");
    const [isCamActive, setIsCamActive] = useState(false);

    useEffect(() => {
        if (results && results.landmarks && results.landmarks.length > 0) {
            const detectedValue = classifyGesture(results.landmarks[0]);
            setGesture(detectedValue || "Unknown");
        }
    }, [results]);

    const handleStart = () => {
        setIsCamActive(true);
        enableCam();
    };

    return (
        <div className="sign-to-text-container">
            <h2 className="title">Sign to Text (Real-Time)</h2>
            <div className="video-wrapper">
                <video ref={videoRef} className="input_video" autoPlay playsInline muted></video>
                <canvas ref={canvasRef} className="output_canvas"></canvas>
                {!isCamActive && (
                    <div className="overlay">
                        <button className="start-btn" onClick={handleStart} disabled={loading}>
                            {loading ? "Loading Model..." : "Start Camera"}
                        </button>
                    </div>
                )}
            </div>
            <div className="prediction-box">
                <h3>Recognized Gesture:</h3>
                <p className="gesture-text">{gesture}</p>
            </div>
        </div>
    );
};

export default SignToText;
