export const classifyGesture = (landmarks) => {
    if (!landmarks || landmarks.length === 0) return null;

    // Finger Indices
    const THUMB = [1, 2, 3, 4];
    const INDEX = [5, 6, 7, 8];
    const MIDDLE = [9, 10, 11, 12];
    const RING = [13, 14, 15, 16];
    const PINKY = [17, 18, 19, 20];
    const WRIST = 0;

    // Helpers
    const isExtended = (fingerIndices) => {
        const tip = landmarks[fingerIndices[3]];
        const pip = landmarks[fingerIndices[1]];
        const wrist = landmarks[WRIST];
        return Math.hypot(tip.x - wrist.x, tip.y - wrist.y) > Math.hypot(pip.x - wrist.x, pip.y - wrist.y);
    };

    // States
    const thumbExt = isExtended(THUMB);
    const indexExt = isExtended(INDEX);
    const middleExt = isExtended(MIDDLE);
    const ringExt = isExtended(RING);
    const pinkyExt = isExtended(PINKY);

    // Strict Mapping - Only return Alphabets or Numbers
    // Using standard ASL definitions simplified for geometric 2D

    // A: Thumb against side, others curled (Thumb might register as not extended or slightly extended depending on view)
    // Logic: All main fingers curled.
    if (!indexExt && !middleExt && !ringExt && !pinkyExt) {
        if (thumbExt) return "A"; // Thumb up/side
        return "S"; // Closed Fist = S
    }

    // B: 4 fingers up, thumb tucked
    if (indexExt && middleExt && ringExt && pinkyExt && !thumbExt) return "B";

    // C: All fingers partially curled (Hard to distinguish from Open sometimes, but usually c-shape)
    // Skipping C for simple geom, often false positives with open hand.

    // D: Index up only
    if (indexExt && !middleExt && !ringExt && !pinkyExt) return "D";

    // F: Index+Thumb touch, others up (Index curls to touch thumb)
    if (!indexExt && middleExt && ringExt && pinkyExt) return "F";

    // I: Pinky only
    if (!indexExt && !middleExt && !ringExt && pinkyExt) return "I";

    // L: Thumb + Index
    if (thumbExt && indexExt && !middleExt && !ringExt && !pinkyExt) return "L";

    // U: Index + Middle together
    // V: Index + Middle separated
    // Distinguishing U vs V needs distance check between tips.
    if (indexExt && middleExt && !ringExt && !pinkyExt) {
        const indexTip = landmarks[8];
        const middleTip = landmarks[12];
        const dist = Math.hypot(indexTip.x - middleTip.x, indexTip.y - middleTip.y);
        if (dist < 0.05) return "U"; // Very close
        return "V";
    }

    // W: 3 fingers
    if (indexExt && middleExt && ringExt && !pinkyExt) return "W";

    // Y: Thumb + Pinky
    if (thumbExt && !indexExt && !middleExt && !ringExt && pinkyExt) return "Y";

    // 5 / Open Hand -> Display as "5" per request for numbers/alphabets only
    if (indexExt && middleExt && ringExt && pinkyExt && thumbExt) return "5";

    // 4
    if (indexExt && middleExt && ringExt && pinkyExt && !thumbExt) return "4"; // Differs from B by thumb position usually

    // 3 (Thumb, Index, Middle is common in some regions, but ASL is Thumb, Index, Middle? No, ASL 3 is Thumb, Index, Middle)
    // ASL W is Index, Middle, Ring.
    // ASL 3: Thumb, Index, Middle
    if (thumbExt && indexExt && middleExt && !ringExt && !pinkyExt) return "3";

    // 1 same as D usually
    // 2 same as V usually

    return ""; // Return empty string if no match, so UI doesn't show "Unknown"
};
