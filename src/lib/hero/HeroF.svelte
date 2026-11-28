<script lang="ts">
    // Unterschrift, Laufzeilen, Statement, Galerie
    import { scrollProgress, phase } from './scroll';

    const words = 'Ich gestalte Marken, die man anfassen will. Vom ersten Strich bis zum letzten Post.'.split(' ');
    const accent = new Set(['Marken,', 'anfassen', 'Strich', 'Post.']);
    const works = [
        ['/Photos/Sascha/Mockup Website.jpg', 'Sascha Lorenz'],
        ['/Photos/West Amber/Flasche.jpg', 'West Amber'],
        ['/Photos/Mikit/Verpackung.jpg', 'Mikit'],
        ['/Photos/Herz/Websitelayout.jpg', 'Herz'],
        ['/Photos/Mandarfnerhof/Social.jpg', 'Mandarfnerhof']
    ];

    let p = $state(0);

    const leave = $derived(phase(p, 0.04, 0.2));
    const dark = $derived(phase(p, 0.1, 0.2));
    const run = $derived(phase(p, 0.12, 0.46));
    const say = $derived(phase(p, 0.42, 0.68));
    const gallery = $derived(phase(p, 0.74, 1));
</script>

<section class="track" use:scrollProgress={(v) => (p = v)}>
    <div class="stage">
        <div class="night" style="opacity: {dark}"></div>

        <div class="intro" style="translate: 0 {-leave * 110}vh; scale: {1 - leave * 0.25}">
            <img src="/Photos/Hero-Prototyp/portrait.png" alt="Celina mit einem Drink" />
            <span class="signature">Celina</span>
            <p>Design with Purpose</p>
        </div>

        <div class="runners" style="opacity: {phase(p, 0.14, 0.2) * (1 - phase(p, 0.4, 0.45))}">
            <p class="serif" style="translate: {10 - run * 110}vw 0">Designerin aus Tirol, Designerin aus Tirol</p>
            <p class="sans" style="translate: {-110 + run * 110}vw 0">ZU EHRGEIZIG ZUM AUFHÖREN, ZU EHRGEIZIG</p>
        </div>

        <p class="statement" style="opacity: {phase(p, 0.42, 0.46) * (1 - phase(p, 0.72, 0.76))}">
            {#each words as word, i}
                <span class:accent={accent.has(word)} style="opacity: {0.14 + 0.86 * phase(say, (i / words.length) * 0.9, (i / words.length) * 0.9 + 0.1)}">{word}</span>{' '}
            {/each}
        </p>

        <div class="gallery" style="opacity: {phase(p, 0.73, 0.77)}; translate: calc({(1 - gallery) * 40 + gallery * 100}vw - {gallery * 100}%) 0">
            {#each works as [src, name]}
                <figure>
                    <img {src} alt={name} />
                    <figcaption>{name}</figcaption>
                </figure>
            {/each}
        </div>
    </div>
</section>

<style>
    .track { height: 600vh; }
    .stage { position: sticky; top: 0; height: 100svh; overflow: hidden; }
    .night { position: absolute; inset: 0; background: var(--color-black); }
    .intro { position: absolute; inset: 0; }
    .intro img { position: absolute; bottom: -2%; left: 50%; height: 84%; width: auto; max-width: none; aspect-ratio: 3 / 4; transform: translateX(-37%); }
    .signature {
        position: absolute; left: 0; right: 0; top: 52%; text-align: center; rotate: -7deg;
        font: 700 min(24vw, 300px) / 1 Caveat, cursive; color: var(--color-pink); white-space: nowrap;
        clip-path: inset(-20% 100% -20% 0); animation: sign 1.8s 1.7s cubic-bezier(0.6, 0, 0.3, 1) forwards;
    }
    @keyframes sign { to { clip-path: inset(-20% -5% -20% 0); } }
    .intro p { position: absolute; left: 4vw; bottom: 70px; font: 28px var(--font-heading); }
    .runners { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: center; color: var(--color-white); }
    .runners p { white-space: nowrap; width: max-content; line-height: 1.1; }
    .serif { font: 12vw var(--font-heading); color: var(--color-pink) !important; }
    .sans { font: 500 italic 9vw var(--font-reading); }
    .statement {
        position: absolute; inset: 0; display: flex; flex-wrap: wrap; align-content: center; justify-content: center; column-gap: 0.28em;
        padding: 0 8vw; text-align: center; font: clamp(34px, 6vw, 92px) / 1.1 var(--font-heading); color: var(--color-white);
    }
    .accent { color: var(--color-pink); }
    .gallery { position: absolute; top: 18%; left: 0; display: flex; gap: 3vw; width: max-content; padding: 0 6vw; color: var(--color-white); }
    figure { width: min(46vw, 60vh); }
    figure img { width: 100%; height: 56vh; object-fit: cover; }
    figure:nth-child(even) { margin-top: 7vh; }
    figcaption { font: 600 28px Caveat, cursive; padding-top: 6px; }
    @media (max-width: 768px) {
        .intro img { height: 68%; }
        .intro p { top: 90px; bottom: auto; }
        figure { width: 76vw; }
    }
    @media (prefers-reduced-motion: reduce) { .signature { animation: none; clip-path: none; } }
</style>
