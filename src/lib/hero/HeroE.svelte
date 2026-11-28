<script lang="ts">
    // Zwei Welten: Designerin und Mensch, dazwischen ein Kachel-Übergang
    import { onMount } from 'svelte';
    import { scrollProgress, phase } from './scroll';

    const worlds = [
        {
            label: 'Die Designerin',
            title: ['MEHR ALS', 'DESIGN'],
            hand: 'Branding, Web, Socials',
            images: ['/Photos/Sascha/Mockup Website.jpg', '/Photos/West Amber/Flasche.jpg', '/Photos/Mikit/Verpackung.jpg']
        },
        {
            label: 'Der Mensch',
            title: ['HINTER DEM', 'BILDSCHIRM'],
            hand: 'Tirolerin, Kaffee, Fernweh',
            images: ['/Photos/CK/Profil.jpg', '/Photos/CK/Profil-2.jpg', '/Photos/CK/268-Polaroid.jpg']
        }
    ];

    let p = $state(0);
    let slide = $state(0);
    let section: HTMLElement;

    const cols = 8;
    const rows = 7;
    // feste Pseudo-Zufallsreihenfolge für die Kacheln
    const tiles = Array.from({ length: cols * rows }, (_, i) => ((i * 37 + 11) % 56) / 56);

    const world = $derived(p < 0.5 ? 0 : 1);
    const cover = $derived(phase(p, 0.32, 0.48));
    const uncover = $derived(phase(p, 0.52, 0.68));

    function jump() {
        const range = section.offsetHeight - window.innerHeight;
        const top = section.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: top + range * (world === 0 ? 0.82 : 0), behavior: 'smooth' });
    }

    onMount(() => {
        const timer = setInterval(() => (slide = (slide + 1) % 3), 2600);
        return () => clearInterval(timer);
    });
</script>

<section class="track" bind:this={section} use:scrollProgress={(v) => (p = v)}>
    <div class="stage">
        {#each worlds as w, n}
            <div class="world" class:dark={n === 1} class:on={world === n}>
                <div class="frame">
                    {#each w.images as src, i}
                        <img {src} alt="" class:show={slide === i} />
                    {/each}
                    <h2>
                        <span style="translate: {(n === 0 ? -1 : 1 - uncover) * (n === 0 ? p : 1) * 30}vw 0">{w.title[0]}</span>
                        <span style="translate: {(n === 0 ? p : uncover - 1) * 30}vw 0">{w.title[1]}</span>
                    </h2>
                    <p>{w.hand}</p>
                </div>
                <strong>{w.label}</strong>
            </div>
        {/each}

        <div class="tiles" aria-hidden="true">
            {#each tiles as delay}
                {@const show = phase(cover, delay * 0.7, delay * 0.7 + 0.3) * (1 - phase(uncover, delay * 0.7, delay * 0.7 + 0.3))}
                <i style="opacity: {show > 0.01 ? 1 : 0}; scale: {show * 1.03}"></i>
            {/each}
        </div>

        <button onclick={jump}>{world === 0 ? '+ Zur Person' : '+ Zur Designerin'}</button>
    </div>
</section>

<style>
    .track { height: 420vh; }
    .stage { position: sticky; top: 0; height: 100svh; overflow: hidden; }
    .world { position: absolute; inset: 0; padding: 90px 16px 62px; visibility: hidden; background: var(--color-white); }
    .world.on { visibility: visible; }
    .world.dark { background: var(--color-black); color: var(--color-white); }
    .frame { position: relative; width: 100%; height: 100%; overflow: hidden; border-radius: 18px; background: var(--color-black); }
    img {
        position: absolute; inset: 0; width: 100%; height: 100%; max-width: none; object-fit: cover;
        opacity: 0; scale: 1.15; transition: opacity 0.9s, scale 4s linear;
    }
    img.show { opacity: 1; scale: 1; }
    h2 {
        position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center;
        font-size: 11vw; line-height: 0.95; color: var(--color-white); white-space: nowrap;
        text-shadow: 0 4px 30px rgb(0 0 0 / 0.45);
    }
    .frame p {
        position: absolute; bottom: 22px; left: 0; right: 0; text-align: center;
        font: 600 28px Caveat, cursive; color: var(--color-white); text-shadow: 0 2px 10px rgb(0 0 0 / 0.7);
    }
    strong { position: absolute; left: 24px; bottom: 20px; font: 22px var(--font-heading); }
    .tiles { position: absolute; inset: 0; display: grid; grid-template-columns: repeat(8, 1fr); grid-template-rows: repeat(7, 1fr); pointer-events: none; }
    .tiles i { background: var(--color-purple); transform: skewX(-8deg); }
    .tiles i:nth-child(7n) { background: var(--color-pink); }
    button {
        position: absolute; right: 28px; bottom: 76px; border: 0; padding: 10px 18px;
        font-size: 22px; background: var(--color-white); color: var(--color-black);
    }
    @media (max-width: 768px) {
        h2 { font-size: 13vw; }
        strong { display: none; }
        button { right: 28px; bottom: 130px; font-size: 18px; }
    }
</style>
