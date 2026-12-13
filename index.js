class Evolutive {
    static debug = true;
    static steps = 64;
    static stepsoff = 12;
    static restvalue = null;
    static loop = false;
    static loopdelay = 3000;
    static play = false;
    static channel = 1;
    static velocitymin = 70;
    static velocitymax = 127;
    static delayonmin = 0;
    static delayonmax = 0;
    static delayoffmin = 500;
    static delayoffmax = 500;
    static nsleepmin = 500;
    static nsleepmax = 500;
    static nskipmin = 500;
    static nskipmax = 500;
    static masternote = "C";
    static min = 36;
    static max = 72;
    static seqnotes() { // static method
        return new Evolutive.Notes().get(Evolutive.min, Evolutive.max, Evolutive.masternote);
    }
    static notemsg = {
        _msg: null, // Private variable (conventionally prefixed with _)
    
        // Getter: Returns the current msg
        get msg() {
            return this._msg;
        },
    
        // Setter: Updates the score and triggers a change event
        set msg(newMsg) {
            if (newMsg !== this._msg) { // Only trigger if value changed
                this._msg = newMsg;
                // Fire a custom event or callback
                this.onChange(newMsg);
            }
        },       
        // Callback to handle changes
        onChange(note) {
            let nm = note ? Object.entries(note).map(([k, v]) => `${k}: ${v}`).join(', ') : "";
            new Evolutive.Utilities().ConsoleDebug(`EVOLUTIVE | newNoteMsg event > note : { ${nm} }`);
            const event = new CustomEvent('newNoteMsg', { 
                detail: { note } 
            });
            document.dispatchEvent(event);
        }
    };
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

    ShuffleArraySized = (array, size) => {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        // Return the first 'count' elements
        return shuffled.slice(0, size);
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

    IMIDIToNoteName = (noteint) => {
        const noteIndex = noteint % 12;
        const octave = Math.floor(noteint / 12) - 1;
        return `${Evolutive.Notes.pnotes[noteIndex].note}${octave}`;
    } 
}
Evolutive.Rest = class {
    constructor(restval) {
        this.restval = restval;
    }
    get(restvalparama) {
        this.restval = restvalparama;
        return this.restval;
    }
}
Evolutive.Notes = class {
    static pnotes = [
        { note: "C", position: 1 }
        , { note: "C#", position: 2}
        , { note: "D", position: 3}
        , { note: "D#", position: 4}
        , { note: "E", position: 5}
        , { note: "F", position: 6}
        , { note: "F#", position: 7}
        , { note: "G", position: 8}
        , { note: "G#", position: 9}
        , { note: "A", position: 10}
        , { note: "A#", position: 11}
        , { note: "B", position: 12}
    ];
    constructor(notes) {
        this.notes = notes;
    }
    pnoteindex(note) {
        const nf = pnotes.find(n => n.note === note);
        return nf.position;
    }  
    get(min, max, masternote) {
        return new Evolutive.Utilities().NMultiplesInRange(this.pnoteindex(masternote), min, max)
    }
}
Evolutive.Note = class {
    constructor(midinote, notename, channel, velocity, delayon, delayoff, nsleep) {
        this.midinote = midinote;
        this.notename = notename;
        this.channel = channel;
        this.velocity = velocity;
        this.delayon = delayon;
        this.delayoff = delayoff;
        this.nsleep = nsleep;
    }
    get(notes, channel) {
        this.midinote = new Evolutive.Utilities().RandomFromArray(notes);
        this.notename = new Evolutive.Utilities().IMIDIToNoteName(this.midinote);
        this.channel = channel;
        this.velocity = new Evolutive.Utilities().RandomFromMinMax(Evolutive.velocitymin, Evolutive.velocitymax);
        this.delayon = new Evolutive.Utilities().RandomFromMinMax(Evolutive.delayonmin, Evolutive.delayonmax);
        this.delayoff = new Evolutive.Utilities().RandomFromMinMax(Evolutive.delayoffmin, Evolutive.delayoffmax); //500
        this.nsleep = new Evolutive.Utilities().RandomFromMinMax(Evolutive.nsleepmin, Evolutive.nsleepmax); //500
        return this;
    }  
}
Evolutive.Sequence = class {
    async play() {
        //const ens = new Evolutive.Notes().get(min, max);
        const loopsteps = new Evolutive.Utilities().IRange(1, Evolutive.steps);
        const stepsoff = new Evolutive.Utilities().ShuffleArraySized(loopsteps, Evolutive.stepsoff);
        (async () => {
            for (const [index, item] of loopsteps.entries()) {
                if (!Evolutive.play) break;
                let esmsg = "note off!!!";
                let ns = new Evolutive.Utilities().RandomFromMinMax(Evolutive.nskipmin, Evolutive.nskipmin);  // sleep on note off
                if (!stepsoff.includes(index)) {
                    const en = new Evolutive.Note().get(Evolutive.seqnotes(), Evolutive.channel);
                    ns = en.nsleep;
                    esmsg = Object.entries(en).map(([k, v]) => `${k}: ${v}`).join(', ');
                    Evolutive.notemsg.msg = en;               
                }
                new Evolutive.Utilities().ConsoleDebug(`index: ${index}, item: ${item}, en: ${esmsg}`);
                if (Evolutive.loop && index == loopsteps.length - 1) {
                    await new Evolutive.Utilities().Sleep(Evolutive.loopdelay);
                    this.play();
                } else {
                    await new Evolutive.Utilities().Sleep(ns); // pauses only this async function
                }
            }
        })();
    }
}

exports = Evolutive;