<script lang="ts">
    // Kreis-Menü: runder Knopf, aus dem ein Vollbild wächst, mit Vorschaubild je Link
    import LogoSvg from '$lib/svg/LogoSvg.svelte';
    import { links } from './links';

    const previews = ['/Photos/CK/Profil.jpg', '/Photos/West Amber/Flasche.jpg', '/Photos/CK/ImageWall01.jpg'];
    let open = $state(false);
    let active = $state(0);
</script>

<svelte:window onkeydown={(e) => e.key === 'Escape' && (open = false)} />

<a href="/" class="logo" class:open aria-label="Zur Startseite"><LogoSvg size="100%" /></a>
<button class="knob" class:open aria-expanded={open} aria-label={open ? 'Menü schließen' : 'Menü öffnen'} onclick={() => (open = !open)}>
    <i></i><i></i>
</button>

<div class="menu" class:open inert={!open}>
    <nav>
        {#each links as [href, label], n}
            <a {href} style="--n: {n}" onpointerenter={() => (active = n)} onfocus={() => (active = n)} onclick={() => (open = false)}>{label}</a>
        {/each}
        <a class="mail" href="mailto:hi@celina.design" style="--n: 3">hi@celina.design</a>
    </nav>
    <div class="preview">
        {#each previews as src, n}
            <img {src} alt="" class:show={active === n} />
        {/each}
    </div>
</div>

<style>
    .logo { position: fixed; top: 18px; left: clamp(18px, 3vw, 44px); z-index: 102; width: 60px; color: #fff; mix-blend-mode: difference; line-height: 0; }
    .logo.open { mix-blend-mode: normal; }
    .knob {
        position: fixed; top: 16px; right: clamp(16px, 3vw, 40px); z-index: 102; width: 58px; height: 58px; border: 0; border-radius: 50%;
        background: var(--color-purple); transition: scale 0.3s, background 0.3s;
    }
    .knob:hover { scale: 1.12; }
    .knob.open { background: var(--color-black); }
    .knob i { position: absolute; left: 18px; right: 18px; height: 2px; background: #fff; top: 24px; transition: rotate 0.35s, top 0.35s; }
    .knob i:last-child { top: 33px; }
    .knob.open i { top: 28px; rotate: 45deg; }
    .knob.open i:last-child { top: 28px; rotate: -45deg; }
    .menu {
        position: fixed; inset: 0; z-index: 101; display: flex; align-items: center; justify-content: space-between; gap: 5vw; padding: 90px 8vw 60px;
        background: var(--color-purple); color: var(--color-white); visibility: hidden;
        clip-path: circle(0 at calc(100% - 60px) 45px); transition: clip-path 0.7s cubic-bezier(0.7, 0, 0.2, 1), visibility 0.7s;
    }
    .menu.open { visibility: visible; clip-path: circle(150% at calc(100% - 60px) 45px); }
    nav { display: flex; flex-direction: column; gap: 10px; }
    nav a { font: clamp(46px, 8vw, 110px) / 1.05 var(--font-heading); color: var(--color-white); text-decoration: none; opacity: 0; translate: 0 30px; transition: opacity 0.4s, translate 0.4s; }
    .open nav a { opacity: 1; translate: 0 0; transition-delay: calc(0.25s + var(--n) * 0.07s); }
    nav a:hover { font-style: italic; }
    nav .mail { font: 600 28px Caveat, cursive; margin-top: 24px; }
    .preview { position: relative; width: min(30vw, 380px); aspect-ratio: 3 / 4; rotate: 4deg; }
    .preview img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; transition: opacity 0.3s; }
    .preview img.show { opacity: 1; }
    @media (max-width: 768px) { .preview { display: none; } .logo { width: 52px; } }
    @media (prefers-reduced-motion: reduce) { .menu, nav a { transition: none; } }
</style>
