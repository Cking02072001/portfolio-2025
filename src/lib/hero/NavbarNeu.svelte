<script lang="ts">
    // Schwebende Navbar ohne Fläche: kehrt ihre Farbe je nach Untergrund um,
    // verschwindet beim Runterscrollen und kommt beim Hochscrollen zurück.
    import LogoSvg from '$lib/svg/LogoSvg.svelte';
    import { links } from './links';

    let open = $state(false);
    let hidden = $state(false);
    let last = 0;

    function scroll() {
        const y = window.scrollY;
        if (Math.abs(y - last) < 8) return;
        hidden = y > last && y > 120;
        last = y;
    }
</script>

<svelte:window onscroll={scroll} onkeydown={(e) => e.key === 'Escape' && (open = false)} />

<header class:hidden={hidden && !open} onfocusin={() => (hidden = false)}>
    <a href="/" class="logo" aria-label="Zur Startseite"><LogoSvg size="100%" /></a>

    <nav>
        {#each links as [href, label]}
            <a {href}>{label}</a>
        {/each}
    </nav>

    <button class="toggle" aria-expanded={open} onclick={() => (open = !open)}>{open ? 'Zu' : 'Menü'}</button>
</header>

{#if open}
    <div class="menu">
        {#each links as [href, label]}
            <a {href} onclick={() => (open = false)}>{label}</a>
        {/each}
    </div>
{/if}

<style>
    header {
        position: fixed; top: 0; left: 0; right: 0; z-index: 101;
        display: flex; align-items: center; justify-content: space-between; padding: 18px clamp(18px, 3vw, 44px);
        color: #fff; mix-blend-mode: difference; pointer-events: none;
        transition: translate 0.45s cubic-bezier(0.6, 0, 0.2, 1);
    }
    header.hidden { translate: 0 -110%; }
    header > * { pointer-events: auto; }
    .logo { display: block; width: 66px; color: #fff; line-height: 0; transition: rotate 0.3s; }
    .logo:hover { rotate: -8deg; }
    nav { display: flex; gap: clamp(20px, 3vw, 44px); }
    nav a { font: 20px var(--font-heading); color: #fff; text-decoration: none; padding: 4px 0; position: relative; }
    nav a::after {
        content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 2px; background: currentColor;
        scale: 0 1; transform-origin: right; transition: scale 0.3s;
    }
    nav a:hover::after, nav a:focus-visible::after { scale: 1 1; transform-origin: left; }
    .toggle { display: none; border: 0; background: none; color: #fff; font-size: 22px; }
    .menu {
        position: fixed; inset: 0; z-index: 100; display: flex; flex-direction: column; justify-content: center; gap: 28px;
        padding: 0 28px; background: var(--color-black);
    }
    .menu a { font: 52px var(--font-heading); color: var(--color-white); text-decoration: none; }
    @media (max-width: 768px) {
        nav { display: none; }
        .toggle { display: block; }
        .logo { width: 56px; }
    }
    @media (prefers-reduced-motion: reduce) { header { transition: none; } }
</style>
