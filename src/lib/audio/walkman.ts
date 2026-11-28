/**
 * Walkman-Geräusche, im Browser erzeugt: Tastenklack, Bandrauschen, Knistern.
 * Der Song selbst kommt von YouTube und lässt sich nicht filtern,
 * diese Geräusche laufen darüber.
 */
let ctx: AudioContext | undefined;
let stopTape: (() => void) | undefined;

function noise(context: AudioContext, seconds: number, fill: (i: number) => number) {
    const buffer = context.createBuffer(1, Math.ceil(context.sampleRate * seconds), context.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = fill(i);
    const source = context.createBufferSource();
    source.buffer = buffer;
    return source;
}

function play(context: AudioContext, source: AudioBufferSourceNode, type: BiquadFilterType, frequency: number, volume: number, at = 0) {
    const filter = context.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = frequency;
    const gain = context.createGain();
    gain.gain.value = volume;
    source.connect(filter).connect(gain).connect(context.destination);
    source.start(context.currentTime + at);
    return gain;
}

/** Mechanische Taste: zwei kurze, dumpfe Schläge */
function clunk(context: AudioContext) {
    for (const [at, frequency, volume] of [[0, 1800, 0.5], [0.07, 600, 0.8]]) {
        const hit = noise(context, 0.05, (i) => (Math.random() * 2 - 1) * Math.exp(-i / (context.sampleRate * 0.006)));
        play(context, hit, 'bandpass', frequency, volume, at);
    }
}

/** Muss aus einem Klick heraus aufgerufen werden. */
export function startTape() {
    ctx ??= new AudioContext();
    ctx.resume();
    stopTape?.();
    clunk(ctx);

    const hiss = noise(ctx, 3, () => (Math.random() * 2 - 1) * 0.5);
    hiss.loop = true;
    const hissGain = play(ctx, hiss, 'highpass', 3500, 0.045, 0.1);

    const crackle = noise(ctx, 4, () => (Math.random() < 0.00012 ? (Math.random() * 2 - 1) * 0.9 : 0));
    crackle.loop = true;
    const crackleGain = play(ctx, crackle, 'lowpass', 5000, 0.35, 0.1);

    const context = ctx;
    stopTape = () => {
        for (const gain of [hissGain, crackleGain]) gain.gain.setTargetAtTime(0, context.currentTime, 0.05);
        hiss.stop(context.currentTime + 0.3);
        crackle.stop(context.currentTime + 0.3);
        stopTape = undefined;
    };
}

export function endTape() {
    if (!stopTape || !ctx) return;
    stopTape();
    clunk(ctx);
}
