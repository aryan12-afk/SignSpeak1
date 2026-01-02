import React, { useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage } from '@react-three/drei';
import ThreeHand from './ThreeHand';
import { ALPHABET_POSES } from '../config/handPoses';
import './TextToSign.css';
import { Type, Play, Pause, RotateCcw } from 'lucide-react';

const TextToSign = () => {
    const [text, setText] = useState("");
    const [currentIndex, setCurrentIndex] = useState(-1); // -1 = Idle
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentPose, setCurrentPose] = useState(ALPHABET_POSES["default"]);
    const [speed, setSpeed] = useState(1000); // ms per letter

    useEffect(() => {
        let timer;
        if (isPlaying && currentIndex < text.length) {
            const char = text[currentIndex].toLowerCase();
            const pose = ALPHABET_POSES[char] || ALPHABET_POSES["default"];

            // Handle special "WAVE" or similar keywords if strictly defined? 
            // For now assume all are arrays. If string (like "WAVE"), fallback to default or handle.
            if (Array.isArray(pose)) {
                setCurrentPose(pose);
            } else {
                setCurrentPose(ALPHABET_POSES["default"]);
            }

            timer = setTimeout(() => {
                setCurrentIndex(prev => {
                    const next = prev + 1;
                    if (next >= text.length) {
                        setIsPlaying(false);
                        return prev; // Stay on last
                    }
                    return next;
                });
            }, speed);
        } else if (currentIndex >= text.length) {
            setIsPlaying(false);
        }

        return () => clearTimeout(timer);
    }, [currentIndex, isPlaying, text, speed]);

    const handlePlay = () => {
        if (!text) return;
        setCurrentIndex(0);
        setIsPlaying(true);
    };

    const handleStop = () => {
        setIsPlaying(false);
        setCurrentIndex(-1);
        setCurrentPose(ALPHABET_POSES["default"]);
    };

    return (
        <div className="text-to-sign-container">
            <h2 className="title">Text to Sign (3D Avatar)</h2>

            <div className="canvas-wrapper">
                <Canvas shadows camera={{ position: [0, 0, 8], fov: 50 }}>
                    <color attach="background" args={['#111']} />
                    <ambientLight intensity={0.5} />
                    <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
                    <pointLight position={[-10, -10, -10]} intensity={0.5} />

                    <ThreeHand pose={currentPose} />

                    <OrbitControls makeDefault minPolarAngle={0} maxPolarAngle={Math.PI / 1.5} />
                </Canvas>

                <div className="current-char-overlay">
                    {currentIndex >= 0 && currentIndex < text.length ? text[currentIndex].toUpperCase() : "..."}
                </div>
            </div>

            <div className="controls-area">
                <div className="input-group">
                    <Type className="icon" size={20} />
                    <input
                        type="text"
                        value={text}
                        onChange={(e) => {
                            setText(e.target.value);
                            handleStop(); // Reset on type
                        }}
                        placeholder="Type text to sign..."
                        className="text-input"
                    />
                </div>

                <div className="actions">
                    <button className="action-btn play" onClick={handlePlay} disabled={isPlaying || !text}>
                        <Play size={20} fill="currentColor" /> Play
                    </button>
                    <button className="action-btn stop" onClick={handleStop} disabled={!isPlaying && currentIndex === -1}>
                        <RotateCcw size={20} /> Reset
                    </button>
                </div>

                <div className="speed-control">
                    <label>Speed: {speed}ms</label>
                    <input
                        type="range"
                        min="200"
                        max="2000"
                        step="100"
                        value={speed}
                        onChange={(e) => setSpeed(Number(e.target.value))}
                    />
                </div>
            </div>
        </div>
    );
};

export default TextToSign;
