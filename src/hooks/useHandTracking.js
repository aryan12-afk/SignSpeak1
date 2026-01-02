import { useEffect, useRef, useState } from 'react';
import { createHandLandmarker } from '../services/mediapipe';
import { DrawingUtils, HandLandmarker } from '@mediapipe/tasks-vision';

export const useHandTracking = (videoRef, canvasRef) => {
    const [loading, setLoading] = useState(true);
    const [results, setResults] = useState(null);
    const requestRef = useRef(null);
    const landmarkerRef = useRef(null);

    useEffect(() => {
        const init = async () => {
            console.log("Initializing HandLandmarker...");
            landmarkerRef.current = await createHandLandmarker();
            console.log("HandLandmarker initialized.");
            setLoading(false);
        };
        init();

        return () => {
            // Cleanup if necessary, though MediaPipe instances are usually kept alive
        };
    }, []);

    const enableCam = async () => {
        if (!landmarkerRef.current) {
            console.warn("HandLandmarker not loaded yet.");
            return;
        }

        if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({
                    video: { width: 1280, height: 720 }
                });

                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                    videoRef.current.addEventListener('loadeddata', predictWebcam);
                }
            } catch (err) {
                console.error("Error accessing webcam:", err);
            }
        }
    };

    const predictWebcam = () => {
        if (!videoRef.current || !canvasRef.current || !landmarkerRef.current) return;

        // Detect
        let startTimeMs = performance.now();
        const detectResults = landmarkerRef.current.detectForVideo(videoRef.current, startTimeMs);

        setResults(detectResults);

        // Draw
        const ctx = canvasRef.current.getContext('2d');
        ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);

        // Resize canvas to match video
        if (videoRef.current.videoWidth && canvasRef.current.width !== videoRef.current.videoWidth) {
            canvasRef.current.width = videoRef.current.videoWidth;
            canvasRef.current.height = videoRef.current.videoHeight;
        }

        const drawingUtils = new DrawingUtils(ctx);
        if (detectResults.landmarks) {
            for (const landmarks of detectResults.landmarks) {
                drawingUtils.drawConnectors(landmarks, HandLandmarker.HAND_CONNECTIONS, {
                    color: "#00FF00",
                    lineWidth: 5
                });
                drawingUtils.drawLandmarks(landmarks, { color: "#FF0000", lineWidth: 2 });
            }
        }

        requestRef.current = requestAnimationFrame(predictWebcam);
    };

    return { loading, enableCam, results };
};
