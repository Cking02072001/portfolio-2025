<script lang="ts">
    // Walkman mit dem Song des Tages
    import { onMount } from 'svelte';
    import Doodle from '$lib/components/Doodle.svelte';
    import { reveal } from '$lib/actions/reveal';
    import { songs, firstDay } from '$lib/data/songs';
    import { startTape, endTape } from '$lib/audio/walkman';

    let index = $state(0);
    let playing = $state(false);
    let drawn = $state(false);
    // erst nach dem ersten Abspielen steht die Stop-Taste unten
    let stopped = $state(false);

    // Der Walkman zeichnet sich, sobald er ins Bild kommt
    function seen(node: Element) {
        const obs = new IntersectionObserver(([e]) => e.isIntersecting && (drawn = true), { threshold: 0.3 });
        obs.observe(node);
        return { destroy: () => obs.disconnect() };
    }
    const song = $derived(songs[index]);

    // YouTube wird erst nach dem Klick geladen (Datenschutz)
    const src = $derived(
        `https://www.youtube-nocookie.com/embed/${song.youtubeId}?autoplay=1&rel=0&playsinline=1&enablejsapi=1` +
            (song.start ? `&start=${song.start}` : '') +
            (song.end ? `&end=${song.end}` : '')
    );

    // Ist der Ausschnitt vorbei, stoppt die Kassette.
    $effect(() => {
        if (!playing || !song.end) return;
        // Reserve, falls vom Player keine Meldung kommt
        const fallback = setTimeout(() => (playing = false), (song.end - (song.start ?? 0) + 8) * 1000);
        return () => clearTimeout(fallback);
    });

    function listen(e: Event) {
        const frame = e.currentTarget as HTMLIFrameElement;
        frame.contentWindow?.postMessage(JSON.stringify({ event: 'listening' }), 'https://www.youtube-nocookie.com');
    }

    function message(e: MessageEvent) {
        if (e.origin !== 'https://www.youtube-nocookie.com' || typeof e.data !== 'string') return;
        try {
            // Status 0 bedeutet: zu Ende gespielt
            if (JSON.parse(e.data).info?.playerState === 0) playing = false;
        } catch { /* andere Nachrichten ignorieren */ }
    }

    function start() {
        if (playing) return;
        startTape();
        playing = true;
        stopped = true;
    }

    // Rauschen endet mit der Kassette, auch wenn der Ausschnitt von selbst ausläuft
    $effect(() => {
        if (!playing) endTape();
    });

    onMount(() => {
        // Kalendertag vor Ort, unabhängig von Uhrzeit und Sommerzeit
        const [y, m, d] = firstDay.split('-').map(Number);
        const key = (t: number) => new Date(t).toISOString().slice(5, 10);
        const isSpecial = (t: number) => songs.some((s) => s.dates?.includes(key(t)));
        const daily = songs.filter((s) => !s.dates);

        const pick = () => {
            const now = new Date();
            const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
            const special = songs.findIndex((s) => s.dates?.includes(key(today)));
            // Sondertage zählen im Wechsel nicht mit, so geht kein Song verloren
            let days = 0;
            for (let t = Date.UTC(y, m - 1, d); t < today; t += 86400000) if (!isSpecial(t)) days++;
            const next = special >= 0 ? special : songs.indexOf(daily[days % daily.length]);
            if (next !== index && !playing) index = next;
        };
        // Vorschau: ?song=2 zeigt den zweiten Song unabhängig vom Datum
        const preview = Number(new URLSearchParams(location.search).get('song'));
        if (songs[preview - 1]) {
            index = preview - 1;
            return () => endTape();
        }
        pick();
        // wechselt auch, wenn die Seite über Mitternacht offen bleibt
        const timer = setInterval(pick, 60000);
        return () => {
            clearInterval(timer);
            endTape();
        };
    });
</script>

<svelte:window onmessage={message} />

<section id="kassette" class="tape" class:playing>
    <div class="columns">
        <div class="walkman" use:seen class:drawn>
            <svg class="sketch" viewBox="0 0 420 500" role="img" aria-label="Walkman mit Kassette: {song.title} von {song.artist}">
                <!-- Flaechen -->
                <rect class="tint" x="72" y="170" width="290" height="312" rx="30" />
                <rect class="paper" x="96" y="222" width="242" height="170" rx="14" />

                <!-- Kopfhoerer und Kabel -->
                <path class="line" pathLength="1" d="M70 100C70 10 250 10 250 100M82 100C82 28 238 28 238 100" />
                <path class="line" pathLength="1" d="M60 92C38 90 36 146 60 146L78 140C90 130 90 108 78 98ZM260 92C282 90 284 146 260 146L242 140C230 130 230 108 242 98Z" />
                <path class="line" pathLength="1" d="M60 146C40 190 20 230 34 290S78 330 58 370S20 420 40 450S66 440 72 420M260 146C262 168 288 166 292 170" />

                <!-- Gehaeuse -->
                <path class="line" pathLength="1" d="M102 170H332C350 170 362 182 362 200V452C362 470 350 482 332 482H102C84 482 72 470 72 452V200C72 182 84 170 102 170Z" />
                <!-- Seitentasten: oben Play, unten Stop -->
                <path class="line side-key" class:in={playing} pathLength="1" d="M362 220H{playing ? 367 : 376}V262H362" />
                <path class="line side-key" class:in={stopped && !playing} pathLength="1" d="M362 280H{stopped && !playing ? 367 : 376}V322H362" />
                <path class="line" pathLength="1" d="M96 236C96 228 102 222 110 222H324C332 222 338 228 338 236V378C338 386 332 392 324 392H110C102 392 96 386 96 378Z" />
                <path class="thin" pathLength="1" d="M104 194H192M104 204H164M120 416V458M136 416V458M152 416V458M168 416V458M184 416V458M200 416V458M216 416V458" />
                <path class="thin" pathLength="1" d="M254 436a14 14 0 1 0 28 0a14 14 0 1 0 -28 0M300 436a14 14 0 1 0 28 0a14 14 0 1 0 -28 0M268 428v8M314 436l6 -6" />
                <circle class="led" cx="326" cy="196" r="8" />

                <!-- Kassette -->
                <g class="cassette">
                    <rect class="accent" x="120" y="262" width="194" height="16" />
                    <path class="thin" pathLength="1" d="M112 236H322V378H112ZM120 244H314V344H120ZM140 378L150 356H284L294 378" />
                    <path class="thin" pathLength="1" d="M156 292H278C292 292 298 302 298 311S292 330 278 330H156C142 330 136 320 136 311S142 292 156 292ZM190 322H244" />
                    {#each [160, 274] as x}
                        <g class="reel" style="transform-origin: {x}px 311px">
                            <circle cx={x} cy="311" r="13" />
                            <path d="M{x} 298v8M{x} 316v8M{x - 13} 311h8M{x + 5} 311h8" />
                        </g>
                    {/each}
                    <text x="126" y="258" textLength={song.title.length > 22 ? 182 : undefined} lengthAdjust="spacingAndGlyphs">{song.title}</text>
                    <text class="small" x="308" y="342">{song.artist}</text>
                </g>

                <!-- Noten -->
                <g class="notes">
                    <path d="M380 130V96l24-7v34M380 130a8 7 0 1 1-9-7M404 123a8 7 0 1 1-9-7" />
                    <path d="M356 60V34l14 8M356 60a7 6 0 1 1-8-6" />
                </g>
            </svg>

            <div class="keys">
                <button onclick={start} aria-pressed={playing}>
                    <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1l9 5-9 5z" /></svg>Play
                </button>
                <button onclick={() => { playing = false; stopped = true; }} aria-pressed={stopped && !playing}>
                    <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 2h8v8H2z" /></svg>Stop
                </button>
            </div>
            <p class="state" aria-live="polite">{playing ? 'läuft gerade' : 'drück auf Play'}</p>
        </div>

        <div class="info" use:reveal={{ delay: 250, stagger: 110, y: 22 }}>
            <p class="hand-note">Heute auf Kassette</p>
            <h3>{song.title}</h3>
            <Doodle variant="underline" size={170} style="margin: -4px 0 8px 2px;" />
            <p class="artist">{song.artist}</p>
            <!-- YouTube verlangt einen sichtbaren Player ab 200 x 200 Pixel -->
            <div class="screen">
                {#if playing}
                    <iframe {src} onload={listen} title="{song.artist}: {song.title}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>
                {:else}
                    <button class="start" onclick={start}>
                        <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1l9 5-9 5z" /></svg>
                        Musikvideo abspielen
                    </button>
                {/if}
            </div>
            <small>Kopfhörer auf. Beim Abspielen wird eine Verbindung zu YouTube aufgebaut.</small>
        </div>
    </div>

</section>

<style>
    .tape { position: relative; overflow: hidden; padding: 30px 5vw 80px; background: var(--color-white); }
    .columns { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); align-items: center; gap: 6vw; max-width: 1100px; margin: 0 auto; }
    .hand-note { font: 600 34px Caveat, cursive; color: var(--color-purple); margin-bottom: 4px; }
    .state { margin-top: 14px; text-align: center; font: 600 24px Caveat, cursive; color: var(--color-purple); }
    .info h3 { line-height: 1.1; }
    .artist { font-size: 18px; font-weight: 700; margin-bottom: 22px; }
    small { display: block; margin-top: 30px; font-size: 12px; opacity: 0.7; }

    /* Strichzeichnung wie Brief und Hero */
    .walkman { width: min(100%, 420px); justify-self: end; }
    .sketch { display: block; width: 100%; height: auto; overflow: visible; }
    .line, .thin, .reel, .reel circle, .reel path, .notes path {
        fill: none; stroke: var(--color-purple); stroke-linecap: round; stroke-linejoin: round;
    }
    .line { stroke-width: 4; }
    .thin, .reel circle, .reel path, .notes path { stroke-width: 3; }
    .line, .thin { stroke-dasharray: 1; stroke-dashoffset: 1; }
    .drawn .line { stroke-dashoffset: 0; transition: stroke-dashoffset 1.8s ease-in-out; }
    .drawn .thin { stroke-dashoffset: 0; transition: stroke-dashoffset 1.4s 0.8s ease-in-out; }
    .side-key { transition: fill 0.15s; }
    .drawn .side-key { transition: stroke-dashoffset 1.8s ease-in-out, fill 0.15s; }
    .side-key.in { fill: var(--color-purple); }
    .tint { fill: var(--color-pink); fill-opacity: 0.18; }
    .paper { fill: var(--color-white); }
    /* Kassette mit schwarzen Konturen */
    .cassette .thin, .cassette .reel circle, .cassette .reel path { stroke: var(--color-black); }
    .accent { fill: var(--color-pink); fill-opacity: 0.35; }
    .tint, .paper, .accent, .cassette text, .reel, .led, .notes { opacity: 0; }
    .drawn .tint, .drawn .paper, .drawn .accent, .drawn .cassette text, .drawn .reel, .drawn .led { opacity: 1; transition: opacity 0.6s 1.6s; }
    .led { fill: var(--color-white); stroke: var(--color-purple); stroke-width: 3; }
    .playing .led { fill: var(--color-pink); }
    .cassette text { font: 700 19px Caveat, cursive; fill: var(--color-black); }
    .cassette text.small { font-size: 15px; text-anchor: end; fill: var(--color-purple); }
    .playing .reel { animation: spin 2.4s linear infinite; }
    @keyframes spin { to { rotate: 360deg; } }
    .playing .cassette { animation: wobble 0.35s linear infinite; }
    @keyframes wobble { 50% { translate: 0 0.6px; } }
    .playing .notes { opacity: 1; animation: float 1.8s ease-in-out infinite; }
    @keyframes float { 50% { translate: 0 -10px; } }

    /* Tasten */
    .keys { display: flex; justify-content: center; gap: 16px; margin-top: 8px; }
    button {
        display: flex; align-items: center; gap: 8px; padding: 8px 24px; border: 2.5px solid var(--color-purple); color: var(--color-purple);
        border-radius: 255px 18px 225px 18px / 18px 225px 18px 255px; background: none; font: 700 26px Caveat, cursive; transition: rotate 0.2s, background 0.2s, color 0.2s;
    }
    button svg { width: 12px; height: 12px; fill: currentColor; }
    button:hover { text-decoration: none; rotate: -3deg; }
    button[aria-pressed='true'] { background: var(--color-purple); color: var(--color-white); }

    .screen {
        width: 100%; max-width: 520px; aspect-ratio: 16 / 9; min-width: 200px; min-height: 220px; overflow: hidden;
        border: 2.5px solid var(--color-purple); border-radius: var(--radius-full); background: #000000;
    }
    iframe { display: block; width: 100%; height: 100%; min-height: 215px; border: 0; }
    .screen .start { width: 100%; height: 100%; justify-content: center; border: 0; border-radius: 0; color: var(--color-white); }
    .screen .start:hover { rotate: 0deg; background: var(--color-purple); }

    @media (max-width: 800px) {
        .tape { padding: 30px 20px 60px; }
        /* Reihenfolge: Titel, Walkman, Musikvideo */
        .columns { display: flex; flex-direction: column; align-items: center; gap: 0; text-align: center; }
        .info { display: contents; }
        .walkman { order: 1; margin-top: 10px; }
        .screen { order: 2; margin-top: 30px; }
        .info small { order: 3; }
        .walkman { justify-self: center; }
        .info :global(.doodle) { margin-inline: auto !important; }
        .screen { flex: none; }
    }
    @media (prefers-reduced-motion: reduce) {
        .line, .thin { stroke-dashoffset: 0; }
        .playing .reel, .playing .cassette, .playing .notes { animation: none; }
    }
</style>
