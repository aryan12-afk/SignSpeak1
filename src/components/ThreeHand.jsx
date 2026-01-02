import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const Finger = ({ position, rotation, curl, length = 1.2, width = 0.3 }) => {
    // 3 segments per finger
    const group = useRef();
    const phalanx1 = useRef();
    const phalanx2 = useRef();
    const phalanx3 = useRef();

    useFrame((state, delta) => {
        // Smoothly interpolate current rotation to target curl
        // Target rotation for curling is usually around X axis (local)
        const targetRot = Math.min(Math.max(curl * Math.PI * 0.6, 0), Math.PI); // Max curl ~100 deg per joint

        // Simple lerp
        const speed = 5 * delta;
        if (phalanx1.current) phalanx1.current.rotation.x = THREE.MathUtils.lerp(phalanx1.current.rotation.x, targetRot, speed);
        if (phalanx2.current) phalanx2.current.rotation.x = THREE.MathUtils.lerp(phalanx2.current.rotation.x, targetRot, speed);
        if (phalanx3.current) phalanx3.current.rotation.x = THREE.MathUtils.lerp(phalanx3.current.rotation.x, targetRot, speed);
    });

    return (
        <group position={position} rotation={rotation} ref={group}>
            {/* Knuckle/Base */}
            <mesh position={[0, length / 2, 0]} ref={phalanx1}>
                <cylinderGeometry args={[width, width, length, 16]} />
                <meshStandardMaterial color="#ffdbac" roughness={0.3} metalness={0.1} />

                {/* 2nd Segment */}
                <group position={[0, length / 2, 0]}>
                    <mesh position={[0, length / 2, 0]} ref={phalanx2}>
                        <cylinderGeometry args={[width * 0.9, width * 0.9, length, 16]} />
                        <meshStandardMaterial color="#ffdbac" roughness={0.3} metalness={0.1} />

                        {/* 3rd Segment */}
                        <group position={[0, length / 2, 0]}>
                            <mesh position={[0, length / 2, 0]} ref={phalanx3}>
                                <cylinderGeometry args={[width * 0.8, width * 0.8, length, 16]} />
                                <meshStandardMaterial color="#ffcc99" roughness={0.3} metalness={0.1} />
                            </mesh>
                        </group>
                    </mesh>
                </group>
            </mesh>
        </group>
    );
};

// Thumb is special (2 segments usually, but we can fake with 3 or adjust)
// We'll treat thumb similar but different initial rotation
const ThreeHand = ({ pose = [0, 0, 0, 0, 0] }) => {
    // Pose: [Thumb, Index, Middle, Ring, Pinky]

    return (
        <group position={[0, -2, 0]}>
            {/* Palm */}
            <mesh position={[0, 0, 0]}>
                <boxGeometry args={[3, 3.5, 0.8]} />
                <meshStandardMaterial color="#ffdbac" roughness={0.3} metalness={0.1} />
            </mesh>

            {/* Fingers */}
            {/* Thumb - positioned on side, rotated */}
            <Finger position={[1.8, -0.5, 0]} rotation={[0, 0, -0.8]} curl={pose[0]} length={1.0} width={0.35} />

            {/* Index */}
            <Finger position={[1.1, 1.8, 0]} rotation={[0, 0, 0]} curl={pose[1]} />

            {/* Middle */}
            <Finger position={[0.35, 2.0, 0]} rotation={[0, 0, 0]} curl={pose[2]} length={1.3} />

            {/* Ring */}
            <Finger position={[-0.4, 1.9, 0]} rotation={[0, 0, 0]} curl={pose[3]} length={1.15} />

            {/* Pinky */}
            <Finger position={[-1.15, 1.6, 0]} rotation={[0, 0, 0]} curl={pose[4]} length={0.9} width={0.25} />

            {/* Wrist connection */}
            <mesh position={[0, -2.5, 0]}>
                <cylinderGeometry args={[1.2, 1.4, 2, 32]} />
                <meshStandardMaterial color="#222" />
            </mesh>
        </group>
    );
};

export default ThreeHand;
