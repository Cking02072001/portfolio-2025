<script lang="ts">
    // Laufzeilen, Statement und Skills auf dunklem Grund
    import { onMount } from 'svelte';
    import { scrollProgress, phase, clamp } from '$lib/hero/scroll';

    const words = 'Ich gestalte Marken, die man anfassen will. Vom ersten Strich bis zum letzten Post.'.split(' ');
    const accent = new Set(['Marken,', 'anfassen', 'Strich', 'Post.']);

    // Strichzeichnungen im Raster 120 x 120
    const skills = [
        ['UI/UX & Webdesign', 'M12 24H108V92H12ZM12 40H108M20 32h2M28 32h2M36 32h2M24 54H62M24 66H52M72 52H96V80H72ZM46 108H74M60 92V108'],
        ['Branding & Logo', 'M60 14C86 14 106 34 106 60S86 106 60 106S14 86 14 60S34 14 60 14ZM60 34L68 52L86 54L72 66L77 85L60 75L43 85L48 66L34 54L52 52Z'],
        ['Social Media & Marketing', 'M36 10H84C90 10 92 14 92 20V100C92 106 90 110 84 110H36C30 110 28 106 28 100V20C28 14 30 10 36 10ZM52 18H68M60 78C34 60 42 40 52 42C57 43 60 48 60 50C60 48 63 43 68 42C78 40 86 60 60 78ZM52 100H68'],
        ['Grafik, Illustration & Print', 'M20 100L28 72L80 20L100 40L48 92ZM28 72L48 92M70 30L90 50M20 100L34 86M62 106C74 94 86 112 100 100'],
        ['3D & 2D Animation', 'M60 14L100 36V84L60 106L20 84V36ZM20 36L60 58L100 36M60 58V106M6 52H14M4 64H12M8 76H16'],
        ['3D Druck', 'M18 20H102V104H18ZM18 34H102M50 34V44H70V34M56 44L60 52L64 44M28 92H92M44 92V72C44 62 76 62 76 72V92M44 78H76M44 85H76']
    ];

    let p = $state(0);

    // Am Handy entfallen die Laufzeilen, es geht direkt mit dem Statement los
    let mobile = $state(false);
    onMount(() => {
        const mq = matchMedia('(max-width: 768px)');
        const set = () => (mobile = mq.matches);
        set();
        mq.addEventListener('change', set);
        return () => mq.removeEventListener('change', set);
    });

    const lead = $derived(mobile ? 0 : 0.22);
    const q = $derived(clamp((p - lead) / (1 - lead)));
    const run = $derived(phase(p, 0, lead));
    const say = $derived(phase(q, 0, 0.3));
    const gallery = $derived(phase(q, 0.36, 0.96));
</script>

<section class="track" use:scrollProgress={(v) => (p = v)}>
    <div class="stage">
        <div class="runners" style="opacity: {1 - phase(p, lead - 0.04, lead)}" aria-hidden="true">
            <p class="serif" style="translate: {10 - run * 110}vw 0">Designerin aus Tirol, Designerin aus Tirol</p>
            <p class="sans" style="translate: {-110 + run * 110}vw 0">ZU EHRGEIZIG ZUM AUFHÖREN, ZU EHRGEIZIG</p>
        </div>

        <p class="statement" style="opacity: {phase(q, 0, 0.04) * (1 - phase(q, 0.31, 0.35))}">
            {#each words as word, i}
                <span class:accent={accent.has(word)} style="opacity: {0.14 + 0.86 * phase(say, (i / words.length) * 0.9, (i / words.length) * 0.9 + 0.1)}">{word}</span>{' '}
            {/each}
        </p>

        <ul class="skills" aria-label="Was ich mache" style="opacity: {phase(q, 0.33, 0.37)}; translate: calc({(1 - gallery) * 40 + gallery * 100}vw - {gallery * 100}%) 0">
            {#each skills as [name, d]}
                <li>
                    <svg viewBox="0 0 120 120" aria-hidden="true"><path {d} /></svg>
                    <h3>{name}</h3>
                </li>
            {/each}
        </ul>
    </div>
</section>

<style>
    .track { height: 380vh; background: var(--color-black); }
    .stage { position: sticky; top: 0; height: 100svh; overflow: hidden; color: var(--color-white); }
    .runners { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: center; }
    .runners p { white-space: nowrap; width: max-content; line-height: 1.1; }
    .serif { font: 12vw var(--font-heading); color: var(--color-pink); }
    .sans { font: 500 italic 9vw var(--font-reading); }
    .statement {
        position: absolute; inset: 0; display: flex; flex-wrap: wrap; align-content: center; justify-content: center; column-gap: 0.28em;
        padding: 0 8vw; text-align: center; font: clamp(34px, 6vw, 92px) / 1.1 var(--font-heading);
    }
    .accent { color: var(--color-pink); }
    .skills { position: absolute; top: 24%; left: 0; display: flex; gap: 3vw; width: max-content; padding: 0 6vw; list-style: none; }
    li {
        width: min(28vw, 42vh); height: 46vh; display: flex; flex-direction: column; justify-content: space-between; padding: 26px;
        background: var(--color-white); color: var(--color-black); border-radius: var(--radius-full);
    }
    li:nth-child(even) { margin-top: 7vh; background: var(--color-purple); color: var(--color-white); }
    svg { width: 62%; align-self: center; margin-top: 6%; fill: none; stroke: var(--color-purple); stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
    li:nth-child(even) svg { stroke: var(--color-white); }
    h3 { font-size: clamp(22px, 2.4vw, 36px); line-height: 1.1; }
    @media (max-width: 768px) {
        .track { height: 300vh; }
        .runners { display: none; }
        li { width: 62vw; height: 40vh; padding: 20px; }
    }
</style>
