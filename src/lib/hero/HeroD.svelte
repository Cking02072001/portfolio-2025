<script lang="ts">
    // Mischung: der Hover aus "Zwei Seiten" als Auftakt, dann eine Linie
    import { onMount } from 'svelte';
    import LogoSvg from '$lib/svg/LogoSvg.svelte';
    import RevealStage from './RevealStage.svelte';
    import { scrollProgress, phase, clamp } from './scroll';

    // Ein Strich ohne Absetzen: Laptop, Herz, Berge, Switch
    const d = [
        'M 0 260 C 90 250, 130 150, 220 190 S 300 320, 400 292',
        // Laptop
        'L 700 292 L 765 270 L 785 100 L 1045 100 L 1065 270 L 765 270 L 1065 270 L 1125 292 L 700 292 L 1125 292',
        // Herz mit Gefaessen
        'C 1300 292, 1480 360, 1610 335',
        'C 1520 305, 1432 245, 1420 180 C 1410 128, 1442 100, 1485 108',
        'L 1480 42 C 1492 34, 1512 34, 1522 42 L 1524 104',
        'C 1522 64, 1545 34, 1582 30 L 1580 4 L 1604 2 L 1610 28 L 1626 27 L 1634 2 L 1658 8 L 1648 36',
        'C 1682 48, 1698 78, 1688 112 L 1732 74 C 1748 76, 1760 90, 1758 104 L 1710 136',
        'C 1770 145, 1788 195, 1756 244 C 1722 298, 1665 330, 1610 335',
        // Berge
        'C 1720 350, 1900 300, 2030 300',
        'L 2150 300 L 2250 180 L 2280 210 L 2380 70 L 2420 125 L 2440 108 L 2520 215 L 2570 165 L 2690 300',
        // Switch: linker Joy-Con, Gehaeuse, rechter Joy-Con, Bildschirm
        'L 3070 300',
        'C 2975 300, 2950 285, 2950 240 L 2950 140 C 2950 95, 2975 80, 3020 80 L 3070 80 L 3070 300 L 3070 80',
        'L 3480 80 C 3525 80, 3550 95, 3550 140 L 3550 240 C 3550 285, 3525 300, 3480 300 L 3430 300 L 3430 80 L 3430 300',
        'L 3070 300 L 3095 275 L 3095 105 L 3405 105 L 3405 275 L 3095 275 L 3070 300',
        'L 3610 300'
    ].join(' ');

    // Abschnitte, bei denen die Kamera still auf dem Motiv steht: [von, bis, Mitte]
    const scenes = [[700, 1125, 915], [1420, 1788, 1600], [2150, 2690, 2420], [2950, 3620, 3250]];

    const chapters = [
        [0, 'Alles beginnt mit einem Strich.', 'scroll weiter'],
        [550, 'Designerin.', 'Web, Branding, Socials'],
        [1290, 'Herzkind.', 'geborene Kämpferin'],
        [2000, 'Tirolerin.', 'zwischen Bergen aufgewachsen'],
        [2850, 'Cozy Gamerin.', 'Pokémon Connaisseurin'],
        [Infinity, 'Design with Purpose', 'by Celina Maria Kammerhofer']
    ] as const;

    const LEAD = 0.16; // Anteil fuer den Auftakt mit Portraet
    const SAMPLES = 700;

    let scrolled = $state(0);
    let width = $state(1200);
    let height = $state(800);
    let path: SVGPathElement;
    let reach = $state<number[]>([]);

    onMount(() => {
        const length = path.getTotalLength();
        let max = 0;
        reach = Array.from({ length: SAMPLES + 1 }, (_, i) => (max = Math.max(max, path.getPointAtLength((i / SAMPLES) * length).x)));
    });

    const p = $derived(clamp((scrolled - LEAD) / (1 - LEAD)));
    // ohne Scrollen ist keine Linie zu sehen
    const draw = $derived(0.03 * clamp(scrolled / LEAD) + 0.97 * clamp(p / 0.82));
    const viewWidth = $derived(Math.max(680, 445 * (width / height)));

    // weich ueber ein Fenster gemittelt, damit nichts ruckelt
    function smooth(value: (x: number) => number) {
        if (!reach.length) return 200;
        let sum = 0;
        for (let k = -14; k <= 14; k++) sum += value(reach[Math.max(0, Math.min(SAMPLES, Math.round(draw * SAMPLES) + k))]);
        return sum / 29;
    }
    const tip = $derived(smooth((x) => x));
    const camera = $derived(
        smooth((x) => {
            const scene = scenes.find(([from, to]) => x >= from - 60 && x <= to);
            return scene ? scene[2] + viewWidth * 0.12 : x;
        })
    );

    const chapter = $derived(p >= 0.94 ? chapters.length - 1 : chapters.findLastIndex(([at]) => tip >= at));
    const end = $derived(phase(p, 0.94, 0.99));
</script>

<section class="track" use:scrollProgress={(v) => (scrolled = v)}>
    <div class="stage" bind:clientWidth={width} bind:clientHeight={height}>
        <svg class="drawing" viewBox="{camera - viewWidth * 0.62} -75 {viewWidth} 445" preserveAspectRatio="xMidYMid meet" style="opacity: {1 - end}" aria-hidden="true">
            <!-- Flaeche und Schattierung des Herzens -->
            <g transform="translate(-1430 0)" style="opacity: {phase(tip, 1720, 1786)}">
                <path class="flesh" d="M3040 335C2950 305 2862 245 2850 180C2840 128 2872 100 2915 108L2954 104C2975 98 3060 100 3118 112L3140 136C3200 145 3218 195 3186 244C3152 298 3095 330 3040 335Z" />
                <path class="shadow" d="M3140 136C3200 145 3218 195 3186 244C3152 298 3095 330 3040 335C3110 290 3160 220 3140 136Z" />
                <path class="detail" d="M2958 118C2990 150 3000 200 2996 235C2994 265 3012 292 3036 312M2990 150C2955 165 2935 190 2900 196M2955 165C2945 195 2925 212 2920 232M2997 215C3035 220 3065 245 3105 238M3050 228C3062 255 3085 262 3095 282M2978 105C2982 68 3008 58 3032 62C3060 66 3072 88 3066 128M3080 122C3105 150 3135 152 3160 180" />
                <path class="hatch" d="M3150 255l22 -14M3138 272l24 -16M3122 288l24 -17M3104 302l22 -16M3162 236l18 -11M2868 150l16 -14M2866 172l24 -20" />
            </g>

            <!-- Knoepfe, Sticks und Spiel auf der Switch -->
            <g transform="translate(2310 0)" style="opacity: {phase(tip, 3490, 3550)}">
                <circle class="stick" cx="700" cy="135" r="23" />
                <circle class="stick" cx="1180" cy="230" r="23" />
                {#each [[700, 200], [700, 244], [678, 222], [722, 222], [1180, 118], [1180, 162], [1158, 140], [1202, 140]] as [cx, cy]}
                    <circle class="knob" {cx} {cy} r="9" />
                {/each}
                <path class="detail" d="M716 102h20M1140 102h20M1150 92v20" />
                <path class="ball" d="M895 190a45 45 0 0 1 90 0Z" />
                <circle class="stick" cx="940" cy="190" r="45" />
                <path class="detail" d="M895 190h90" />
                <circle class="center" cx="940" cy="190" r="13" />
                <path class="hatch" d="M830 140v24M818 152h24M1048 225v18M1039 234h18" />
            </g>

            <!-- Details der Bergwelt -->
            <g transform="translate(730 0)" style="opacity: {phase(tip, 2370, 2560)}">
                <path class="detail" d="M1622 109L1638 123L1650 108L1664 128L1678 108M1499 205L1512 216L1522 202L1534 217L1545 205M1815 190L1828 200L1840 186L1852 201L1862 190" />
                <path class="detail" d="M1650 70V30M1637 43H1663" />
                <path class="hatch" d="M1668 120L1700 190M1682 140L1706 196M1662 135L1682 185M1530 208L1552 250M1855 202L1888 258M1868 215L1892 255" />
                <path class="hatch" d="M1440 300C1500 262 1550 268 1590 285M1760 288C1820 255 1880 262 1925 292" />
                <path class="detail" d="M1590 300V272L1610 256L1632 272V300M1580 279L1610 254L1642 279M1605 300V284H1617V300" />
                {#each [[1446, 1], [1468, 0.72], [1736, 0.85], [1760, 1.15], [1787, 0.8], [1912, 0.7]] as [tx, size]}
                    <path class="detail" transform="translate({tx} 300) scale({size})" d="M0 0V-8M-13 -8L0 -28L13 -8ZM-10 -22L0 -40L10 -22" />
                {/each}
                <circle class="ball" cx="1855" cy="72" r="24" />
                <path class="hatch" d="M1855 36V26M1891 72H1901M1881 46L1888 39M1829 46L1822 39M1819 72H1809" />
                <path class="detail" d="M1450 100C1440 100 1438 82 1456 82C1458 66 1486 64 1492 80C1512 76 1520 100 1500 100ZM1740 52q8 -8 16 0q8 -8 16 0M1770 72q6 -6 12 0q6 -6 12 0" />
            </g>

            <path class="line" bind:this={path} {d} pathLength="1" style="stroke-dashoffset: {1 - draw}; visibility: {draw > 0.001 ? 'visible' : 'hidden'}" />

            <g class="notes">
                <text x="915" y="195" style="opacity: {phase(tip, 985, 1055)}">speichern!!</text>
                <text x="2420" y="345" style="opacity: {phase(tip, 2430, 2550)}">dahoam</text>
                <text x="3250" y="345" style="opacity: {phase(tip, 3410, 3510)}">nur noch ein Level</text>
            </g>
        </svg>

        <div class="logo" style="opacity: {end}; scale: {0.6 + 0.4 * end}">
            <div class="mark"><LogoSvg size="100%" /></div>
        </div>

        {#each chapters as [, title, hand], i}
            <div class="caption" class:on={chapter === i && scrolled > LEAD * 0.9} class:final={i === chapters.length - 1}>
                <h2>{title}</h2>
                <span>{hand}</span>
            </div>
        {/each}

        {#if scrolled < LEAD * 1.2}
            <div class="opening" style="translate: {-phase(scrolled, LEAD * 0.45, LEAD * 1.15) * 110}vw 0">
                <RevealStage reveal={1 - phase(scrolled, LEAD * 0.35, LEAD * 0.65)} />
                <p class="intro" style="opacity: {1 - phase(scrolled, LEAD * 0.15, LEAD * 0.45)}"><span class="mouse">fahr mir übers Bild</span><span class="touch">wisch übers Bild</span></p>
                <div class="cue" style="opacity: {1 - phase(scrolled, 0, LEAD * 0.2)}" aria-hidden="true">
                    <span>scroll</span>
                    <i></i>
                    <svg viewBox="0 0 20 12" width="20" height="12"><path d="M2 2l8 8 8-8" /></svg>
                </div>
            </div>
        {/if}
    </div>
</section>

<style>
    .track { height: 1050vh; }
    .stage { position: sticky; top: 0; height: 100svh; overflow: hidden; }
    .drawing { position: absolute; inset: 22% 0 4%; width: 100%; height: 74%; max-width: none; overflow: visible; }
    .drawing path, .drawing circle { fill: none; stroke: var(--color-purple); stroke-linecap: round; stroke-linejoin: round; }
    .line { stroke-width: 4; stroke-dasharray: 1; }
    .stick { stroke-width: 4; }
    .detail { stroke-width: 3; }
    .hatch { stroke-width: 2; }
    .drawing .knob, .drawing .ball { fill: var(--color-pink); stroke-width: 3; }
    .drawing .center { fill: var(--color-white); stroke-width: 4; }
    .drawing .flesh { fill: var(--color-pink); fill-opacity: 0.28; stroke: none; }
    .drawing .shadow { fill: var(--color-purple); fill-opacity: 0.35; stroke: none; }
    .notes text { font: 600 28px Caveat, cursive; fill: var(--color-pink); text-anchor: middle; }
    .logo { position: absolute; inset: 0 0 14%; display: grid; place-items: center; pointer-events: none; color: var(--color-black); }
    .mark { width: min(62vw, 440px); aspect-ratio: 137 / 84; }
    .caption { position: absolute; left: 0; right: 0; top: 14%; text-align: center; padding: 0 20px; opacity: 0; translate: 0 24px; transition: opacity 0.4s, translate 0.4s; }
    .caption.on { opacity: 1; translate: 0 0; }
    .caption h2 { font-size: clamp(30px, 5.5vw, 76px); line-height: 1.1; }
    .caption span { font: 600 26px Caveat, cursive; color: var(--color-purple); }
    .caption.final { top: auto; bottom: 70px; }
    .opening { position: absolute; inset: 0; }
    .intro { position: absolute; left: 4vw; bottom: 70px; font: 28px/1.2 var(--font-heading); pointer-events: none; }
    /* Scroll-Anzeige: ein Tropfen laeuft die Linie hinunter */
    .cue { position: absolute; right: 4vw; bottom: 64px; display: flex; flex-direction: column; align-items: center; gap: 6px; color: var(--color-purple); pointer-events: none; }
    .cue span { font: 600 26px Caveat, cursive; }
    .cue i { position: relative; width: 2px; height: 56px; overflow: hidden; background: rgb(146 60 86 / 0.25); }
    .cue i::after { content: ''; position: absolute; left: 0; top: 0; width: 100%; height: 45%; background: var(--color-purple); animation: run 1.6s cubic-bezier(0.6, 0, 0.3, 1) infinite; }
    .cue svg { margin-top: -10px; fill: none; stroke: currentColor; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; animation: nudge 1.6s ease-in-out infinite; }
    @keyframes run { from { translate: 0 -100%; } to { translate: 0 230%; } }
    @keyframes nudge { 50% { translate: 0 5px; } }
    @media (prefers-reduced-motion: reduce) { .cue i::after, .cue svg { animation: none; } }
    .intro span { font: 600 24px Caveat, cursive; color: var(--color-purple); }
    .intro .touch { display: none; }
    @media (hover: none) {
        .intro .mouse { display: none; }
        .intro .touch { display: inline; }
    }
    @media (max-width: 1024px), (orientation: portrait) {
        .intro { top: 82px; bottom: auto; }
    }
</style>
