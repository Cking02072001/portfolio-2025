<script lang="ts">
    // Foto im gezeichneten Kreis, drumherum die Dinge als Strichzeichnung
    let drawn = $state(false);

    function seen(node: Element) {
        const obs = new IntersectionObserver(([e]) => e.isIntersecting && (drawn = true), { threshold: 0.3 });
        obs.observe(node);
        return { destroy: () => obs.disconnect() };
    }
</script>

<div class="portrait" use:seen class:drawn>
    <svg viewBox="0 0 520 540" role="img" aria-label="Celina, umgeben von gezeichnetem Tablet, Laptop, Sternen und Pokéball">
        <defs>
            <!-- oben darf der Kopf hinausragen, unten schliesst der Kreis -->
            <clipPath id="portrait-clip">
                <path d="M0 0H520V300H460C460 410.5 370.5 500 260 500S60 410.5 60 300H0Z" />
            </clipPath>
        </defs>

        <circle class="tint" cx="260" cy="300" r="200" />
        <path class="line ring" pathLength="1" d="M60 300C60 189.5 149.5 100 260 100S460 189.5 460 300" />
        <image class="photo" href="/Photos/CK/portrait-frei.png" x="125" y="52" width="288" height="507" clip-path="url(#portrait-clip)" />
        <path class="line ring" pathLength="1" d="M460 300C460 410.5 370.5 500 260 500S60 410.5 60 300" />

        <!-- Tablet mit Stift -->
        <g class="thing one">
            <path class="fill" d="M50 70L128 62L142 178L64 186Z" />
            <path class="line" pathLength="1" d="M50 70L128 62L142 178L64 186ZM61 80L119 74L130 168L72 174Z" />
            <path class="line" pathLength="1" d="M104 138L168 52L180 61L116 147L98 156ZM104 138L116 147M158 66L170 75" />
        </g>

        <!-- Laptop -->
        <g class="thing two">
            <path class="fill" d="M392 372L486 390L470 456L376 438Z" />
            <path class="line" pathLength="1" d="M392 372L486 390L470 456L376 438ZM400 383L475 397L463 444L388 430ZM376 438L336 462L430 482L470 456M356 458L428 472" />
        </g>

        <!-- Sterne -->
        <g class="thing three">
            <path class="fill" d="M452 70L462 94L488 96L468 113L475 138L452 124L430 138L436 113L416 96L442 94Z" />
            <path class="line" pathLength="1" d="M452 70L462 94L488 96L468 113L475 138L452 124L430 138L436 113L416 96L442 94Z" />
        </g>
        <g class="thing two">
            <path class="fill" d="M46 350L55 370L77 372L60 386L66 408L46 396L27 408L32 386L15 372L37 370Z" />
            <path class="line" pathLength="1" d="M46 350L55 370L77 372L60 386L66 408L46 396L27 408L32 386L15 372L37 370Z" />
        </g>

        <!-- Pokeball -->
        <g class="thing one">
            <path class="ball" d="M46 468a42 42 0 0 1 84 0Z" />
            <path class="line" pathLength="1" d="M130 468a42 42 0 1 1 -84 0a42 42 0 1 1 84 0M46 468H76M100 468H130" />
            <path class="line" pathLength="1" d="M100 468a12 12 0 1 1 -24 0a12 12 0 1 1 24 0" />
        </g>
    </svg>
</div>

<style>
    .portrait { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; }
    svg { width: 100%; height: 100%; max-height: 100%; overflow: visible; }
    .line { fill: none; stroke: var(--color-purple); stroke-width: 3.5; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 1; stroke-dashoffset: 1; }
    .ring { stroke-width: 4.5; }
    .drawn .line { stroke-dashoffset: 0; transition: stroke-dashoffset 1.8s ease-in-out; }
    .drawn .thing .line { transition-delay: 0.7s; }
    .tint { fill: #000000; }
    /* deckend, damit die Dinge auch vor dem schwarzen Kreis gut sichtbar bleiben */
    .fill { fill: #f3dee1; }
    .ball { fill: var(--color-pink); }
    .tint, .photo, .fill, .ball { opacity: 0; }
    .drawn .tint, .drawn .photo { opacity: 1; transition: opacity 0.9s 0.4s; }
    .drawn .fill, .drawn .ball { opacity: 1; transition: opacity 0.6s 2s; }
    .drawn .thing { animation: float 5s ease-in-out infinite; }
    .drawn .two { animation-delay: -1.7s; }
    .drawn .three { animation-delay: -3.4s; }
    @keyframes float { 50% { translate: 0 -10px; } }
    @media (prefers-reduced-motion: reduce) {
        .line { stroke-dashoffset: 0; }
        .drawn .thing { animation: none; }
    }
</style>
