// Map characters to finger curls (0 = straight, 1 = full curl)
// Fingers: [Thumb, Index, Middle, Ring, Pinky]

export const ALPHABET_POSES = {
    "default": [0, 0, 0, 0, 0],

    // A: Fist, thumb against side
    "a": [0.2, 1, 1, 1, 1],
    // B: Flat hand, thumb tucked
    "b": [1, 0, 0, 0, 0],
    // C: C-shape
    "c": [0.3, 0.3, 0.3, 0.3, 0.3],
    // D: Index up, others curled, thumb touches middle
    "d": [1, 0, 1, 1, 1],
    // E: Curled fingers, thumb tucked under
    "e": [1, 1, 1, 1, 1],
    // F: OK sign
    "f": [1, 1, 0, 0, 0],
    // G: Pointing side (simulated)
    "g": [0, 0, 1, 1, 1],
    // H: Index+Middle side (simulated)
    "h": [1, 0, 0, 1, 1],
    // I: Pinky up
    "i": [1, 1, 1, 1, 0],
    // J: Pinky swoop (simulated as I for static)
    "j": [1, 1, 1, 1, 0],
    // K: Peace sign with thumb between? (Simulated as V/Peace)
    "k": [0, 0, 0, 1, 1],
    // L: L-shape
    "l": [0, 0, 1, 1, 1],
    // M: Thumb between pinky/ring? (ASL M is thumb under 3 fingers)
    "m": [1, 1, 1, 1, 1], // Hard to distinguish from E/N in low poly without bone transforms
    // N: Thumb under 2 fingers
    "n": [1, 1, 1, 1, 1],
    // O: O-shape
    "o": [0, 1, 1, 1, 1], // Thumb touches index tip
    // P: Pointing down? (Simulated as K)
    "p": [0, 0, 0, 1, 1],
    // Q: Pointing down? (Simulated as G)
    "q": [0, 0, 1, 1, 1],
    // R: Crossed fingers (Simulated as Index+Middle straightish or crossed)
    "r": [1, 0, 0, 1, 1],
    // S: Fist, thumb over fingers
    "s": [1, 1, 1, 1, 1],
    // T: Thumb between index/middle
    "t": [1, 1, 1, 1, 1],
    // U: Index+Middle together
    "u": [1, 0, 0, 1, 1],
    // V: Peace sign
    "v": [1, 0, 0, 1, 1],
    // W: Three fingers up
    "w": [1, 0, 0, 0, 1],
    // X: Hooked index
    "x": [1, 0.5, 1, 1, 1],
    // Y: Thumb + Pinky
    "y": [0, 1, 1, 1, 0],
    // Z: Index trace (simulated as D)
    "z": [1, 0, 1, 1, 1],

    // Uppercase mapping (same)
    "A": [0.2, 1, 1, 1, 1], "B": [1, 0, 0, 0, 0], "C": [0.3, 0.3, 0.3, 0.3, 0.3],
    "D": [1, 0, 1, 1, 1], "E": [1, 1, 1, 1, 1], "F": [1, 1, 0, 0, 0],
    "G": [0, 0, 1, 1, 1], "H": [1, 0, 0, 1, 1], "I": [1, 1, 1, 1, 0],
    "J": [1, 1, 1, 1, 0], "K": [0, 0, 0, 1, 1], "L": [0, 0, 1, 1, 1],
    "M": [1, 1, 1, 1, 1], "N": [1, 1, 1, 1, 1], "O": [0, 1, 1, 1, 1],
    "P": [0, 0, 0, 1, 1], "Q": [0, 0, 1, 1, 1], "R": [1, 0, 0, 1, 1],
    "S": [1, 1, 1, 1, 1], "T": [1, 1, 1, 1, 1], "U": [1, 0, 0, 1, 1],
    "V": [1, 0, 0, 1, 1], "W": [1, 0, 0, 0, 1], "X": [1, 0.5, 1, 1, 1],
    "Y": [0, 1, 1, 1, 0], "Z": [1, 0, 1, 1, 1],

    " ": [0, 0, 0, 0, 0] // Space = Open
};
