<script lang="ts">
    import { onMount } from 'svelte';
    import LogoSvg from '$lib/svg/LogoSvg.svelte';
    import { scrollProgress, phase } from './scroll';

    // Ein einziger Strich ohne Absetzen: Auftakt, Berge, Kaffeetasse, Laptop, Auslauf zum Logo
    const d = [
        'M 0 260 C 90 250, 130 150, 220 190 S 300 320, 400 290 S 520 230, 620 260',
        'L 760 150 L 810 195 L 930 70 L 1010 170 L 1050 135 L 1180 270 C 1240 300, 1300 292, 1380 292 L 1680 292',
        'C 1640 292, 1590 275, 1590 200 L 1590 150 L 1640 150',
        'C 1610 125, 1670 90, 1640 50 C 1668 90, 1622 125, 1650 150 L 1700 150',
        'C 1670 125, 1730 90, 1700 50 C 1728 90, 1682 125, 1710 150 L 1770 150 L 1770 170',
        'C 1850 150, 1850 250, 1762 236 C 1745 275, 1720 292, 1680 292',
        'L 2095 292 L 2160 270 L 2180 100 L 2440 100 L 2460 270 L 2160 270 L 2460 270 L 2520 292 L 2095 292 L 2520 292',
        'C 2700 300, 2780 200, 2880 230 S 2960 340, 3100 330 S 3260 300, 3330 305'
    ].join(' ');

    const chapters: readonly (readonly [number, string, string])[] = [
        [0, 'Alles beginnt mit einem Strich.', 'scroll weiter'],
        [560, 'Aufgewachsen zwischen Bergen.', 'Tirol'],
        [1350, 'Angetrieben von Kaffee.', 'kaffee? immer.'],
        [2000, 'Zuhause am Bildschirm.', 'Web, Branding, Socials'],
        [Infinity, 'Design with Purpose', 'by Celina Maria Kammerhofer']
    ];


    let p = $state(0);
    let width = $state(1200);
    let height = $state(800);
    let path: SVGPathElement;
    let length = 0;
    let samples = $state<number[]>([]);

    onMount(() => {
        length = path.getTotalLength();
        // Wie weit rechts ist der Strich bei welcher Länge? Damit folgt die Kamera dem Stift.
        let max = 0;
        samples = Array.from({ length: 401 }, (_, i) => (max = Math.max(max, path.getPointAtLength((i / 400) * length).x)));
    });

    const draw = $derived(0.04 + 0.96 * Math.min(1, p / 0.84));
    const camera = $derived.by(() => {
        if (!samples.length) return 200;
        // geglättet über ein Fenster, damit das Bild nicht ruckelt
        let sum = 0;
        for (let k = -12; k <= 12; k++) sum += samples[Math.max(0, Math.min(400, Math.round(draw * 400) + k))];
        return sum / 25;
    });
    const viewWidth = $derived(Math.max(520, 420 * (width / height)));
    // Kapitel hängen an der Kameraposition, am Ende folgt das Logo
    const chapter = $derived(p >= 0.84 ? chapters.length - 1 : chapters.findLastIndex(([at]) => camera >= at));
    const end = $derived(phase(p, 0.84, 0.95));
</script>

<section class="track" use:scrollProgress={(v) => (p = v)}>
    <div class="stage" bind:clientWidth={width} bind:clientHeight={height}>
        <svg viewBox="{camera - viewWidth * 0.62} -20 {viewWidth} 420" preserveAspectRatio="xMidYMid meet" style="opacity: {1 - end}" aria-hidden="true">
            <path bind:this={path} {d} pathLength="1" style="stroke-dashoffset: {1 - draw}" />
            <g class="notes">
                <text x="935" y="45" style="opacity: {phase(camera, 800, 900)}">Tirol</text>
                <text x="1680" y="345" style="opacity: {phase(camera, 1620, 1700)}">der dritte heute</text>
                <text x="2310" y="195" style="opacity: {phase(camera, 2220, 2320)}">speichern!!</text>
            </g>
        </svg>

        <div class="logo" style="opacity: {end}; scale: {0.6 + 0.4 * end}">
            <div class="mark"><LogoSvg size="100%" /></div>
        </div>

        {#each chapters as [, title, hand], i}
            <div class="caption" class:on={chapter === i} class:final={i === chapters.length - 1}>
                <h2>{title}</h2>
                <span>{hand}</span>
            </div>
        {/each}
    </div>
</section>

<style>
    .track { height: 600vh; }
    .stage { position: sticky; top: 0; height: 100svh; overflow: hidden; }
    svg { position: absolute; inset: 22% 0 4%; width: 100%; height: 74%; max-width: none; overflow: visible; }
    path {
        fill: none; stroke: var(--color-purple); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round;
        stroke-dasharray: 1;
    }
    .notes text { font: 600 28px Caveat, cursive; fill: var(--color-pink); text-anchor: middle; }
    .logo { position: absolute; inset: 0 0 14%; display: grid; place-items: center; pointer-events: none; color: var(--color-black); }
    .mark { width: min(62vw, 440px); aspect-ratio: 137 / 84; }
    .caption {
        position: absolute; left: 0; right: 0; top: 14%; text-align: center; padding: 0 20px;
        opacity: 0; translate: 0 24px; transition: opacity 0.4s, translate 0.4s;
    }
    .caption.on { opacity: 1; translate: 0 0; }
    .caption h2 { font-size: clamp(30px, 5.5vw, 76px); line-height: 1.1; }
    .caption span { font: 600 26px Caveat, cursive; color: var(--color-purple); }
    .caption.final { top: auto; bottom: 70px; }
</style>
