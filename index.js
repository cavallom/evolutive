class Evolutive {
    static notes = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
}
Evolutive.Utilities = class {
    constructor(debug = false) {
        this.debug = debug;
    }
    IRange = (min, max) => Array.from({ length: max - min + 1 }, (_, i) => min + i);

    ShuffleArray = (array) => {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }

    NMultiples = (num, count) => Array.from({ length: count }, (_, i) => num * (i + 1));

    // Generate multiples within a range [min, max]
    NMultiplesInRange = (num, min, max) => {
        const start = Math.ceil(min / num) * num;
        const end = Math.floor(max / num) * num;
        const multiples = [];
        for (let i = start; i <= end; i += num) {
            multiples.push(i);
        }
        return multiples;
    } 

    RandomFromArray = (array) => array[Math.floor(Math.random() * array.length)];

    RandomFromMinMax = (min, max) => Math.random() * (max - min) + min;

    Sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

    IMIDIToNoteName = (noteint) => {
        const noteIndex = noteint % 12;
        const octave = Math.floor(noteint / 12) - 1;
        return `${Evolutive.notes[noteIndex]}${octave}`;
    }

    ConsoleDebug = (msg) => { if (this.debug) { console.log(msg); } }
}

exports = Evolutive;