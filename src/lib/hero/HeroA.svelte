<script lang="ts">
    import RevealStage from './RevealStage.svelte';
    import { scrollProgress, phase } from './scroll';

    let p = $state(0);

    const words = ['Designerin.', 'Tirolerin.', 'Zu ehrgeizig.'];
    const works = [
        ['/Photos/Sascha/Idle.jpg', 'Sascha Lorenz', -7],
        ['/Photos/West Amber/Idle.jpg', 'West Amber', 3],
        ['/Photos/Mikit/Idle.jpg', 'Mikit', -3],
        ['/Photos/Nudeiful/Idle.jpg', 'Nudeiful', 6]
    ] as const;
</script>

<section class="track" use:scrollProgress={(v) => (p = v)}>
    <div class="stage">
        <RevealStage nameShift={-Math.max(0, p - 0.2) * 40} reveal={1 - phase(p, 0.08, 0.2)} />

        <div class="shade" style="opacity: {phase(p, 0.14, 0.26) * (1 - phase(p, 0.7, 0.8))}"></div>
        {#each words as word, i}
            {@const start = 0.2 + i * 0.17}
            {@const on = phase(p, start, start + 0.06)}
            {@const off = phase(p, start + 0.13, start + 0.17)}
            <p class="word" style="opacity: {on * (1 - off)}; scale: {1.6 - 0.6 * on}; translate: 0 {-off * 60}px">{word}</p>
        {/each}

        <p class="intro" style="opacity: {1 - phase(p, 0.03, 0.12)}">Design with Purpose<br /><span>fahr mir übers Bild</span></p>

        <div class="works" style="visibility: {p > 0.7 ? 'visible' : 'hidden'}">
            {#each works as [src, name, rot], i}
                {@const on = phase(p, 0.73 + i * 0.03, 0.87 + i * 0.03)}
                <figure style="translate: 0 {(1 - on) * 110}vh; rotate: {rot}deg">
                    <img {src} alt={name} />
                    <figcaption>{name}</figcaption>
                </figure>
            {/each}
        </div>
    </div>
</section>

<style>
    .track { height: 450vh; }
    .stage { position: sticky; top: 0; height: 100svh; overflow: hidden; }
    .shade { position: absolute; inset: 0; background: rgb(39 39 39 / 0.72); pointer-events: none; }
    .word {
        position: absolute; inset: 0; display: grid; place-items: center; pointer-events: none;
        font: 11vw/1 var(--font-heading); color: var(--color-white); white-space: nowrap;
    }
    .word:nth-of-type(2) { color: var(--color-pink); }
    .intro { position: absolute; left: 4vw; bottom: 70px; font: 28px/1.2 var(--font-heading); }
    .intro span { font: 600 24px Caveat, cursive; color: var(--color-purple); }
    .works {
        position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; gap: 1.5vw;
        pointer-events: none;
    }
    figure { width: 21vw; background: white; padding: 0.7vw 0.7vw 0; box-shadow: 0 12px 34px rgb(0 0 0 / 0.22); }
    figure img { width: 100%; aspect-ratio: 3 / 4; object-fit: cover; }
    figcaption { font: 600 clamp(16px, 2vw, 28px) Caveat, cursive; text-align: center; padding: 4px 0; }
    @media (max-width: 1024px), (orientation: portrait) {
        .intro { top: 82px; bottom: auto; }
    }
    @media (max-width: 768px) {
        .works { flex-wrap: wrap; align-content: center; gap: 4vw; }
        figure { width: 40vw; }
    }
</style>
