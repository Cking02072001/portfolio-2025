<script lang="ts">
    // Seitenleiste: Punkte am Rand mit Fortschrittsstrich für die Seite
    import LogoSvg from '$lib/svg/LogoSvg.svelte';
    import { links } from './links';

    let progress = $state(0);

    function scroll() {
        const range = document.documentElement.scrollHeight - window.innerHeight;
        progress = range > 0 ? window.scrollY / range : 0;
    }
</script>

<svelte:window onscroll={scroll} />

<a href="/" class="logo" aria-label="Zur Startseite"><LogoSvg size="100%" /></a>
<nav>
    <div class="line"><i style="scale: 1 {progress}"></i></div>
    {#each links as [href, label]}
        <a {href}><span>{label}</span><b></b></a>
    {/each}
</nav>

<style>
    .logo { position: fixed; top: 18px; left: clamp(18px, 3vw, 44px); z-index: 101; width: 60px; color: #fff; mix-blend-mode: difference; line-height: 0; }
    nav {
        position: fixed; right: 18px; top: 50%; translate: 0 -50%; z-index: 101; display: flex; flex-direction: column; align-items: flex-end; gap: 30px;
        color: #fff; mix-blend-mode: difference; padding: 14px 0;
    }
    .line { position: absolute; right: 22px; top: 0; bottom: 0; width: 1px; background: rgb(255 255 255 / 0.3); }
    .line i { position: absolute; inset: 0; background: #fff; transform-origin: top; }
    nav a { display: flex; align-items: center; gap: 12px; color: #fff; text-decoration: none; font: 18px var(--font-heading); }
    nav span { opacity: 0; translate: 8px 0; transition: opacity 0.25s, translate 0.25s; }
    nav a:hover span, nav a:focus-visible span { opacity: 1; translate: 0 0; }
    b { width: 11px; height: 11px; border-radius: 50%; background: #fff; margin-right: 39px; transition: scale 0.25s; }
    nav a:hover b { scale: 1.7; }
    b { margin-right: 0; }
    nav a { padding-right: 17px; }
    @media (hover: none), (max-width: 768px) {
        /* ohne Maus stehen die Namen senkrecht und sind immer sichtbar */
        nav { right: 4px; gap: 22px; }
        nav a { writing-mode: vertical-rl; padding: 0; font-size: 14px; }
        nav span { opacity: 1; translate: 0 0; }
        b, .line { display: none; }
        .logo { width: 52px; }
    }
</style>
