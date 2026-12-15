
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)](#)  [![npm](https://img.shields.io/npm/v/evolutive.svg)](https://www.npmjs.com/package/evolutive)  [![unpkg](https://img.shields.io/badge/unpkg-link-blue)](https://unpkg.com/evolutive@latest)  [![jsDelivr CDN](https://data.jsdelivr.com/v1/package/gh/cavallom/evolutive/badge?style=rounded)](https://cdn.jsdelivr.net/gh/cavallom/evolutive/index.js)  [![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)   

# Evolutive

**Evolutive** is a **JavaScript** class module for the random generation of musical notes. All execution parameters are exposed and can be controlled by custom events and functions. It is designed to generate **"evolutive"** sound streams, as it can incorporates relationships to phenomena and events external to the stream itself.

- [Evolutive](#Evolutive)
  - [Point the script](#Point-the-script)  
  - [Usage](#usage)
    - [Evolutive class](#Evolutive-class)
    - [Sequence Class](#Sequence-Class)
    - [Input events](#Input-events)    
    - [Execution logic](#Execution-logic)     
    - [Midimalist integration](#Midimalist-integration)    
  - [License](#License)

## Point the script

Without using **npm**, you can leverage **UNPKG** or **jsDelivr** to point directly to the package's script by specifying the latest version or a previous o### Execution logic

In **Evolutive**, notes are generated based on a **masternote** passed to the class. The position of this note within the chromatic scale (excluding the twelfth semitone) is used to generate multiple positions—and, consequently, multiple notes—within the MIDI range defined by the **min** and **max** parameters. The range of notes applied to the sequence narrows as one moves from the lowest note (C) to the highest (B). Any change to the master note—even while the script is running—triggers a regeneration of the set of notes to be played in the sequence. **IMPORTANT! If the new masternote is the same as the previous one, the sequence playback will stop, even if looping is enabled. This is very useful if you want to control the script execution directly from a MIDI keyboard.**

All parameters passed to the class—defined as minimum and maximum ranges—are used to randomly generate the corresponding values ​​for the properties of the generated note.

It is possible to generate the **masternote** using custom functions—for instance, by taking the results of queries to **REST** services and converting them into values ​​proportional to the note positions within the chromatic scale.
ne. If you prefer, you can still install the npm package locally in the usual way and point to it.

```bash
<script src="https://unpkg.com/evolutive@latest"></script>
```
or

```bash
<script src="https://cdn.jsdelivr.net/gh/cavallom/evolutive/index.js"></script>
```

## Usage

### Evolutive class

Instantiate the class.

| Param | Type | Mandatory | Default | Description |
| ----- | ---- | ----------- | ------- | --------- |
|  |  |  |  | No parameters are required |

```bash
<script type="text/javascript">
    // Instantiate the class
    const e = Evolutive;             
</script>

```

### Class parameters

All **parameters** for class function execution have default values ​​and can be initialized either at the time of declaration or changed **dynamically** during script execution.

| Param | Type | Mandatory | Default | Description |
| ----- | ---- | ----------- | ------- | --------- |
| debug | boolean | false | true | output console message for debug |
| steps | integer | false | 64 | number of steps in the sequence |
| stepsoff | integer | false | 12 | number of steps skipped in the sequence |
| loop | boolean | false | false | sequence loop activation |
| loopdelay | integer | false | 1000 | ms delay between sequences in the loop |
| play | boolean | false | false | execution status |
| channel | integer | false | 1 | MIDI output channel |
| velocitymin | integer | false | 70 | minimum note velocity |
| velocitymax | integer | false | 127 | maximum note velocity |
| delayonmin | integer | false | 0 | ms minimum note execution delay |
| delayonmax | integer | false | 0 | ms maximum note execution delay |
| delayoffmin | integer | false | 500 | ms minimum length note |
| delayoffmax | integer | false | 500 | ms maximum length note |
| nsleepmin | integer | false | 500 | ms minimum interval between notes |
| nsleepmax | integer | false | 500 | ms maximum interval between notes |
| nskipmin | integer | false | 500 | ms minimum interval for skipped notes |
| nskipmax | integer | false | 500 | ms maximum interval for skipped notes |
| masternote | string | false | "C" | Note name to be used for randomization |
| min | integer | false | 36 | minimum value for MIDI note range |
| max | integer | false | 72 | maximum value for MIDI note range |

```bash
      let pnotes = [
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

      let mn = pnotes[Math.floor(Math.random() * pnotes.length)];
      const e = Evolutive;
      e.debug = false;
      e.loop = false;
      e.steps = 60;
      e.stepsoff = 10;
      e.channel = 1;
      e.masternote = mn.note;

```

### Sequence Class

Dynamic creation and execution of the sequence.

| Param | Type | Mandatory | Default | Description |
| ----- | ---- | ----------- | ------- | --------- |
|  |  |  |  | No parameters are required |

```bash
# Implementation example
# JavaScript functions for execution and control
function play(play) {
    e.play = play;
    if(e.play) { const es = new e.Sequence().play(); }
}
function loop(loop) {
    e.loop = loop;
}

# HTML buttons to execute the functions
<input id="play" type="button" value="PLAY" onclick="play(true);">
<input id="stop" type="button" value="STOP" onclick="play(false);">
<input type="checkbox" onchange="loop(this.checked);">

```

### Input events

**Evolutive** allows you to monitor the notes generated. The last generated note is saved in a class variable, and each received note triggers an event that can be intercepted by adding a specific event listener. The event returns an object with the properties of the last generated note. By handling this event, you can implement custom program and flow logic. In the example below, the generated notes are sent to an output MIDI device using the [**Midimalist**](https://www.npmjs.com/package/midimalist) package.

| Param | Type | Mandatory | Default | Description |
| ----- | ---- | ----------- | ------- | --------- |
|  |  |  |  | No parameters are required |

```bash
//listener Evolutive.notemsg.msg
document.addEventListener('newNoteMsg', (e) => {
    let em = e.detail.note ? Object.entries(e.detail.note).map(([k, v]) => `${k}: ${v}`).join(', ') : "";
    new Evolutive.Utilities().ConsoleDebug(`From listener: ${em}`);

    const _Midimalist = Midimalist;

    let notesendresult = new _Midimalist
    .Note(
        MIDI_DEVICES.outputs.find(device => device.name.includes("Port-0"))
        , true
        , e.detail.note.channel
        , e.detail.note.notename
        , e.detail.note.velocity
        , e.detail.note.delayon
        , e.detail.note.delayoff)
    .send();   
});

```
### Execution logic

In **Evolutive**, notes are generated based on a **masternote** passed to the class. The position of this note within the chromatic scale (excluding the twelfth semitone) is used to generate multiple positions—and, consequently, multiple notes—within the MIDI range defined by the **min** and **max** parameters. The range of notes applied to the sequence narrows as one moves from the lowest note (C) to the highest (B). Any change to the master note—even while the script is running—triggers a regeneration of the set of notes to be played in the sequence.

All parameters passed to the class—defined as minimum and maximum ranges—are used to randomly generate the corresponding values ​​for the properties of the generated note.

It is possible to generate the **masternote** using custom functions—for instance, by taking the results of queries to **REST** services and converting them into values ​​proportional to the note positions within the chromatic scale.

### Midimalist integration

The code below provides a detailed example of how **Evolutive** interacts with the **newInputMsg** event from **Midimalist**. Specifically, the Midimalist event is filtered for a particular input device, and the note played on the MIDI peripheral is sent to the Evolutive sequencer as a "master note." Furthermore, if the same note is played twice in succession on the MIDI keyboard, the generation of the Evolutive sequence is interrupted, setting the play state to `false`. Conversely, if Evolutive’s play state is `false`, the sequence is triggered, setting the play state to `true`.

```bash
//listener Midimalist.inputmsg.msg
document.addEventListener('newInputMsg', (ee) => {

if (ee.detail.newMsg[1] === "Note On" && ee.detail.newMsg[0].name === "MPK mini IV MIDI Port") {
    // event.data è un Uint8Array con i byte del messaggio
    const [status, note, velocity] = ee.detail.newMsg[2];
    const noteIndex = note % 12;
    const n = pnotes[noteIndex].note;
    if (n == e.masternote && e.play) {
    e.play = false;
    } else if (e.play == false) {
        e.play = true;
        const es = new e.Sequence().play();
    }
    e.masternote = n;
    let sq = e.seqnotes();
    //_inputmsg = e.detail.newMsg;
    //your logic here
    new Evolutive.Utilities().ConsoleDebug(`masternote: ${e.masternote}, seqnotes: ${sq}`);
}
});

```

## License

[MIT](https://opensource.org/blog/license/mit)

