<script lang="ts">
    import { scrollProgress, phase } from './scroll';

    // x/y: Abstand von der Bildmitte in vw/vh, w: Breite in vw
    const items = [
        { src: '/Photos/Sascha/Mockup Website.jpg', x: -29, y: -24, w: 25, r: -5, label: 'Web' },
        { src: '/Photos/West Amber/Flasche.jpg', x: -37, y: 17, w: 15, r: 7, label: 'Packaging' },
        { src: '/Photos/Mikit/Verpackung.jpg', x: -17, y: 25, w: 17, r: -8, label: '' },
        { src: '/Photos/Mandarfnerhof/Social.jpg', x: 2, y: -33, w: 18, r: 4, label: 'Socials' },
        { src: '/Photos/Herz/Websitelayout.jpg', x: 31, y: -23, w: 22, r: 6, label: '' },
        { src: '/Photos/Nudeiful/Idle.jpg', x: 38, y: 15, w: 15, r: -6, label: 'Branding' },
        { src: '/Photos/Edelmanns/Edelmanns-1.jpg', x: 19, y: 25, w: 18, r: 5, label: '' },
        { src: '/Photos/Sascha/Kaffee.jpg', x: 1, y: 33, w: 13, r: -3, label: 'wichtig' }
    ];

    let p = $state(0);

    const zoom = $derived(phase(p, 0.03, 0.5));
    const clear = $derived(phase(p, 0.66, 0.9));
    const scale = $derived(1.95 - 0.95 * zoom);
</script>

<section class="track" use:scrollProgress={(v) => (p = v)}>
    <div class="stage">
        <div class="world" style="scale: {scale}">
            {#each items as item, i}
                {@const arrive = phase(p, 0.08 + i * 0.035, 0.3 + i * 0.035)}
                {@const out = 1 + (1 - arrive) * 0.9 + clear * 0.42}
                <figure style="width: {item.w}vw; translate: calc(-50% + {item.x * out}vw) calc(-50% + {item.y * out}vh); rotate: {item.r * (1 + (1 - arrive) * 3)}deg; opacity: {arrive}">
                    <img src={item.src} alt="" />
                    {#if item.label}<figcaption>{item.label}</figcaption>{/if}
                </figure>
            {/each}

            <figure class="me" style="translate: -50% calc(-50% + {clear * 90}vh); rotate: {-3 + zoom * 5}deg">
                <img src="/Photos/CK/Profil.jpg" alt="Celina blickt über New York" />
                <figcaption>hi, das bin ich</figcaption>
            </figure>
        </div>

        <p class="hint" style="opacity: {1 - phase(p, 0.02, 0.1)}">scroll, ich räum auf</p>
        <p class="between" style="opacity: {phase(p, 0.45, 0.54) * (1 - phase(p, 0.62, 0.68))}">alles von einem Tisch</p>

        <div class="title" style="opacity: {clear}; scale: {0.85 + 0.15 * clear}">
            <h1>Design with Purpose</h1>
            <h3>by Celina Maria Kammerhofer</h3>
        </div>
    </div>
</section>

<style>
    .track { height: 500vh; }
    .stage { position: sticky; top: 0; height: 100svh; overflow: hidden; }
    .world { position: absolute; inset: 0; }
    figure {
        position: absolute; left: 50%; top: 50%; background: white; padding: 0.6vw;
        box-shadow: 0 10px 30px rgb(0 0 0 / 0.18);
    }
    figure img { width: 100%; height: auto; max-height: 36vh; object-fit: cover; }
    figcaption { font: 600 clamp(8px, 1.4vw, 22px) Caveat, cursive; text-align: center; color: var(--color-black); }
    .me { width: min(18vw, 28vh); z-index: 2; }
    .me img { aspect-ratio: 3 / 4; max-height: none; }
    .hint, .between {
        position: absolute; bottom: 62px; left: 0; right: 0; text-align: center; z-index: 3;
        font: 600 28px Caveat, cursive; color: var(--color-purple);
    }
    .hint { text-shadow: 0 0 10px var(--color-white), 0 0 6px var(--color-white), 0 0 3px var(--color-white); }
    .between { top: 50%; bottom: auto; translate: 0 19vh; text-shadow: 0 0 12px var(--color-white), 0 0 6px var(--color-white); }
    .title {
        position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center;
        text-align: center; z-index: 3; pointer-events: none; padding: 0 20px;
    }
    .title h1 { font-size: clamp(40px, 6.6vw, 104px); line-height: 1.05; max-width: 8em; }
    @media (max-width: 768px) {
        figure { padding: 4px; scale: 1.7; }
        .me { width: 52vw; scale: 1; }
    }
</style>
