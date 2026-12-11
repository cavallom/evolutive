class Evolutive {
    static debug = true;
    static steps = 64;
    static stepsoff = 12;
    static restvalue = null;
    static loop = false;
    static play = false;
    static notemsg = {
        _msg: null, // Private variable (conventionally prefixed with _)
    
        // Getter: Returns the current msg
        get msg() {
            return this._msg;
        },
    
        // Setter: Updates the score and triggers a change event
        set msg(newMsg) {
            if (newMsg !== this._msg) { // Only trigger if value changed
            const oldMsg = this._msg;
            this._msg = newMsg;
            // Fire a custom event or callback
            this.onChange(newMsg, oldMsg);
            }
        },       
        // Callback to handle changes
        onChange(newMsg, oldMsg) {
            let nm = newMsg ? Object.entries(newMsg).map(([k, v]) => `${k}: ${v}`).join(', ') : "";
            let om = oldMsg ? Object.entries(oldMsg).map(([k, v]) => `${k}: ${v}`).join(', ') : "";
            new Evolutive.Utilities().ConsoleDebug(`EVOLUTIVE | newNoteMsg event > newMsg : { ${nm} }, oldMsg: { ${om} }`);
            //console.log(`notemsg changed from ${oldMsg} to ${newMsg}`);
            // Example: Dispatch a DOM event (if using in a browser)
            const event = new CustomEvent('newNoteMsg', { 
                detail: { newMsg, oldMsg } 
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
        return `${Evolutive.Note.pnotes[noteIndex]}${octave}`;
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
    constructor(notes) {
        this.notes = notes;
    }
    get(restval, min, max) {
        return new Evolutive.Utilities().NMultiplesInRange(restval, min, max)
    }
}
Evolutive.Note = class {
    static pnotes = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];  
    constructor(midinote, notename, channel, velocity, delayon, delayoff, nsleep) {
        this.midinote = midinote;
        this.notename = notename;
        this.channel = channel;
        this.velocity = velocity;
        this.delayon = delayon;
        this.delayoff = delayoff;
        this.nsleep = nsleep;
    }
    get(notes) {
        this.midinote = new Evolutive.Utilities().RandomFromArray(notes);
        this.notename = new Evolutive.Utilities().IMIDIToNoteName(this.midinote);
        this.channel = 1;
        this.velocity = new Evolutive.Utilities().RandomFromMinMax(70, 127);
        this.delayon = 0;
        this.delayoff = new Evolutive.Utilities().RandomFromMinMax(200, 1000); //500
        this.nsleep = new Evolutive.Utilities().RandomFromMinMax(200, 1000); //500
        return this;
    }    
}
Evolutive.Sequence = class {
    // async play(restvalue, min, max) {
    //     let ens = new Evolutive.Notes().get(restvalue, min, max);
    //     let loopsteps = new Evolutive.Utilities().IRange(1, Evolutive.steps);
    //     (async () => {
    //         for (const [index, item] of ens.entries()) {
    //             console.log(index, item);
    //             await new Evolutive.Utilities().Sleep(1000); // pauses only this async function
    //         }
    //     })();
    // }
    async play(restvalue, min, max) {
        const ens = new Evolutive.Notes().get(restvalue, min, max);
        const loopsteps = new Evolutive.Utilities().IRange(1, Evolutive.steps);
        const stepsoff = new Evolutive.Utilities().ShuffleArraySized(loopsteps, Evolutive.stepsoff);
        (async () => {
            for (const [index, item] of loopsteps.entries()) {
                if (!Evolutive.play) break;
                let esmsg = "note off!!!";
                let ns = 1000;
                if (!stepsoff.includes(index)) {
                    const en = new Evolutive.Note().get(ens);
                    ns = en.nsleep;
                    esmsg = Object.entries(en).map(([k, v]) => `${k}: ${v}`).join(', ');
                    Evolutive.notemsg.msg = en;               
                }
                new Evolutive.Utilities().ConsoleDebug(`index: ${index}, item: ${item}, en: ${esmsg}`);
                await new Evolutive.Utilities().Sleep(ns); // pauses only this async function
                if (Evolutive.loop && index == loopsteps.length - 1) { play(restvalue, min, max);};
            }
        })();
    }
}

exports = Evolutive;