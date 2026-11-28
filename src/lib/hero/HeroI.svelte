<script lang="ts">
    // Desktop: ein voller Bildschirm mit ziehbaren Fenstern, Scrollen räumt auf
    import { scrollProgress, phase } from './scroll';

    // x/y in Prozent der Bühne, mx/my fürs Handy
    const start = [
        { title: 'logo_final_v38_FINAL', src: '/Photos/CK/ImageWall07.jpg', x: 4, y: 14, w: 24, mx: 2, my: 14 },
        { title: 'west-amber.psd', src: '/Photos/West Amber/Flasche.jpg', x: 71, y: 12, w: 22, mx: 46, my: 20 },
        { title: 'wireframes_neu', src: '/Photos/CK/ImageWall06.jpg', x: 12, y: 52, w: 20, mx: 4, my: 62 },
        { title: 'sascha_web.fig', src: '/Photos/Sascha/Mockup Website.jpg', x: 62, y: 55, w: 28, mx: 40, my: 56 },
        { title: 'urlaub_nicht_oeffnen', src: '/Photos/CK/Profil.jpg', x: 41, y: 46, w: 17, mx: 24, my: 36 }
    ];

    let windows = $state(start.map((w, i) => ({ ...w, dx: 0, dy: 0, z: i + 1, closed: false })));
    let p = $state(0);
    let top = 10;
    let drag: { i: number; x: number; y: number } | null = null;

    function down(e: PointerEvent, i: number) {
        if ((e.target as HTMLElement).closest('button')) return;
        (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
        windows[i].z = ++top;
        drag = { i, x: e.clientX - windows[i].dx, y: e.clientY - windows[i].dy };
    }
    function move(e: PointerEvent) {
        if (!drag) return;
        windows[drag.i].dx = e.clientX - drag.x;
        windows[drag.i].dy = e.clientY - drag.y;
    }

    const end = $derived(phase(p, 0.72, 0.9));
</script>

<section class="track" use:scrollProgress={(v) => (p = v)}>
    <div class="stage">
        <div class="head" style="opacity: {1 - phase(p, 0.5, 0.65)}">
            <h1>CELINA</h1>
            <p>zieh die Fenster herum oder scroll, dann räum ich auf</p>
        </div>

        {#each windows as w, i}
            {@const gone = phase(p, 0.12 + i * 0.11, 0.24 + i * 0.11)}
            {#if !w.closed}
                <!-- svelte-ignore a11y_no_static_element_interactions -->
                <div class="window" onpointerdown={(e) => down(e, i)} onpointermove={move} onpointerup={() => (drag = null)} onpointercancel={() => (drag = null)}
                    style="--x: {w.x}%; --y: {w.y}%; --mx: {w.mx}%; --my: {w.my}%; --w: {w.w}vw; z-index: {w.z}; translate: {w.dx}px calc({w.dy}px + {gone * 20}vh); scale: {1 - gone * 0.9}; opacity: {1 - gone}; visibility: {gone === 1 ? 'hidden' : 'visible'}">
                    <div class="bar">
                        <button aria-label="Fenster schließen" onclick={() => (w.closed = true)}></button>
                        <span>{w.title}</span>
                    </div>
                    <img src={w.src} alt="" draggable="false" />
                </div>
            {/if}
        {/each}

        <div class="end" style="opacity: {end}; translate: 0 {(1 - end) * 40}px">
            <h2>Design with Purpose</h2>
            <p>by Celina Maria Kammerhofer</p>
            <span>endlich aufgeräumt.</span>
        </div>
    </div>
</section>

<style>
    .track { height: 400vh; }
    .stage { position: sticky; top: 0; height: 100svh; overflow: hidden; }
    .head, .end { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; text-align: center; pointer-events: none; padding: 0 20px; }
    .head { justify-content: center; padding-bottom: 14vh; }
    .head h1 { font-size: 17vw; line-height: 1; }
    .head p { font: 600 24px Caveat, cursive; color: var(--color-purple); }
    .end { justify-content: center; }
    .end h2 { font-size: clamp(36px, 7vw, 110px); line-height: 1.1; }
    .end p { font: 26px var(--font-heading); }
    .end span { font: 600 28px Caveat, cursive; color: var(--color-purple); }
    .window {
        position: absolute; left: var(--x); top: var(--y); width: var(--w); background: var(--color-white);
        border: 1.5px solid var(--color-black); box-shadow: 6px 6px 0 rgb(39 39 39 / 0.9); cursor: grab; touch-action: none; user-select: none;
    }
    .bar { display: flex; align-items: center; gap: 8px; padding: 5px 8px; border-bottom: 1.5px solid var(--color-black); }
    .bar button { width: 12px; height: 12px; flex: none; border-radius: 50%; border: 0; background: var(--color-pink); }
    .bar span { font-size: 12px; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
    .window img { width: 100%; height: auto; max-height: 30vh; object-fit: cover; pointer-events: none; }
    @media (max-width: 768px) {
        .window { left: var(--mx); top: var(--my); width: 52vw; }
        .window img { max-height: 18vh; }
        .head { justify-content: flex-end; padding-bottom: 66px; }
        .head h1 { margin-bottom: auto; margin-top: auto; }
    }
</style>
