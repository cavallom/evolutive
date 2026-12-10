class Evolutive {
    debug = true;
    lines = 64;
    restvalue = null;
}
Evolutive.Utilities = class {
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

    ConsoleDebug = (msg) => { if (Evolutive.debug) { console.log(msg); } }
}
Evolutive.Rest = class {
    constructor(restval) {
        this.restval = restval;
    }
}
Evolutive.Notes = class {
    constructor(restval, min, max) {
        this.restval = restval;
        this.min = min;
        this.max = max;
    }
    get() {
        return new Evolutive.Utilities().NMultiplesInRange(this.restval, this.min, this.max)
    }
}
Evolutive.Note = class {
    static pnotes = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
    constructor(midinote, attack, duration, pitchbend, time, nsleep) {
        this.midinote = midinote;
        this.attack = attack;
        this.duration = duration;
        this.pitchbend = pitchbend;
        this.time = time;
        this.nsleep = nsleep;
    } 
    IMIDIToNoteName = (noteint) => {
        const noteIndex = noteint % 12;
        const octave = Math.floor(noteint / 12) - 1;
        return `${Evolutive.Note.pnotes[noteIndex]}${octave}`;
    }
    notetoplay = (midinote, attack, duration, pitchbend, time, nsleep) => {
        this.midinote = midinote;
        this.attack = attack;
        this.duration = duration;
        this.pitchbend = pitchbend;
        this.time = time;
        this.nsleep = nsleep;
    } 
}

exports = Evolutive;