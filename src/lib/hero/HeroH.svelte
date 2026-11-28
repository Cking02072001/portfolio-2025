<script lang="ts">
    // Bildspur: die Maus streut Arbeiten, beim Scrollen ordnen sie sich zur Wand
    import { onMount } from 'svelte';
    import { scrollProgress, phase } from './scroll';

    const images = [
        '/Photos/Sascha/Mockup Website.jpg', '/Photos/West Amber/Flasche.jpg', '/Photos/Mikit/Verpackung.jpg',
        '/Photos/Mandarfnerhof/Social.jpg', '/Photos/Herz/Websitelayout.jpg', '/Photos/Nudeiful/Idle.jpg',
        '/Photos/Edelmanns/Edelmanns-1.jpg', '/Photos/Sascha/Kaffee.jpg'
    ];

    type Drop = { id: number; src: string; x: number; y: number; r: number };
    let drops = $state<Drop[]>([]);
    let p = $state(0);
    let stage: HTMLElement;
    let count = 0;
    let last = { x: -999, y: -999 };
    let lastMove = -Infinity;

    function drop(x: number, y: number) {
        drops = [...drops.slice(-9), { id: count, src: images[count % images.length], x, y, r: ((count * 47) % 17) - 8 }];
        count++;
    }

    function move(e: PointerEvent) {
        const box = stage.getBoundingClientRect();
        const x = e.clientX - box.left;
        const y = e.clientY - box.top;
        lastMove = performance.now();
        if (Math.hypot(x - last.x, y - last.y) < 110) return;
        last = { x, y };
        drop(x, y);
    }

    onMount(() => {
        // ohne Maus streut es sich selbst
        const timer = setInterval(() => {
            if (performance.now() - lastMove < 2000 || p > 0.1) return;
            const a = count * 2.4;
            drop(stage.clientWidth * (0.5 + 0.32 * Math.cos(a)), stage.clientHeight * (0.5 + 0.28 * Math.sin(a)));
        }, 700);
        return () => clearInterval(timer);
    });

    const wall = $derived(phase(p, 0.1, 0.65));
    const title = $derived(phase(p, 0.7, 0.9));
</script>

<section class="track" use:scrollProgress={(v) => (p = v)}>
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div class="stage" bind:this={stage} onpointermove={move}>
        <h1 style="opacity: {1 - phase(p, 0.05, 0.2)}">Dinge, die man<br />anfassen will.</h1>

        <div class="trail" style="opacity: {1 - phase(p, 0.05, 0.18)}">
            {#each drops as d (d.id)}
                <img src={d.src} alt="" style="left: {d.x}px; top: {d.y}px; rotate: {d.r}deg" />
            {/each}
        </div>

        <div class="wall">
            {#each images as src, i}
                {@const on = phase(wall, i * 0.06, 0.5 + i * 0.06)}
                <img {src} alt="" style="opacity: {on}; translate: {(i % 2 ? 1 : -1) * (1 - on) * 60}vw {(1 - on) * (i < 4 ? -40 : 40)}vh; rotate: {(1 - on) * (i - 4) * 9}deg" />
            {/each}
        </div>

        <div class="end" style="opacity: {title}; scale: {0.9 + 0.1 * title}">
            <h2>Design with Purpose</h2>
            <span>by Celina Maria Kammerhofer</span>
        </div>
    </div>
</section>

<style>
    .track { height: 400vh; }
    .stage { position: sticky; top: 0; height: 100svh; overflow: hidden; }
    h1 {
        position: absolute; inset: 0; display: grid; place-content: center; text-align: center; z-index: 2;
        font-size: clamp(40px, 8vw, 130px); line-height: 1.05; pointer-events: none; mix-blend-mode: difference; color: var(--color-white);
    }
    .trail img {
        position: absolute; width: min(20vw, 260px); min-width: 140px; aspect-ratio: 4 / 5; object-fit: cover;
        translate: -50% -50%; animation: pop 0.45s cubic-bezier(0.2, 1.4, 0.4, 1);
    }
    @keyframes pop { from { scale: 0.3; opacity: 0; } }
    .wall {
        position: absolute; inset: 90px 20px 64px; display: grid; gap: 14px;
        grid-template-columns: repeat(4, minmax(0, 1fr)); grid-template-rows: repeat(2, minmax(0, 1fr)); pointer-events: none;
    }
    .wall img { width: 100%; height: 100%; object-fit: cover; }
    .end {
        position: absolute; left: 50%; top: 50%; translate: -50% -50%; z-index: 3; text-align: center; white-space: nowrap;
        background: var(--color-white); padding: 28px 44px; pointer-events: none;
    }
    .end h2 { font-size: clamp(28px, 5vw, 72px); }
    .end span { font: 600 26px Caveat, cursive; color: var(--color-purple); }
    @media (max-width: 768px) {
        .wall { grid-template-columns: repeat(2, minmax(0, 1fr)); grid-template-rows: repeat(4, minmax(0, 1fr)); gap: 8px; }
        .end { padding: 18px 20px; }
        .end span { font-size: 20px; }
    }
</style>
