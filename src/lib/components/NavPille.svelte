<script module lang="ts">
    // Beim ersten Laden wartet die Zeichnung auf den Ladebildschirm
    let seenOnce = false;
</script>

<script lang="ts">
    // Schmale Leiste in der Mitte, beim Drüberfahren zeichnet sich ein Doodle unter den Link
    import { onMount } from 'svelte';
    import LogoSvg from '$lib/svg/LogoSvg.svelte';
    import StickerRain from './StickerRain.svelte';
    import { links } from '$lib/hero/links';

    let stickers: StickerRain;

    // Auf der Startseite weich scrollen, mit Abstand fuer die Leiste
    function go(e: MouseEvent, href: string) {
        const target = location.pathname === '/' && document.getElementById(href.slice(2));
        if (!target) return;
        e.preventDefault();
        window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 76, behavior: 'smooth' });
    }

    function home(e: MouseEvent) {
        if (location.pathname !== '/') return;
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        stickers.start();
    }

    let width = $state(0);
    let height = $state(0);
    const wait = seenOnce ? 0.1 : 1.7;

    // Liegt unter der Leiste eine dunkle Fläche, wird sie weiss
    let header: HTMLElement;
    let dark = $state(false);

    let progress = $state(0);

    function check() {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
        const box = header.getBoundingClientRect();
        const stack = document.elementsFromPoint(box.left + box.width / 2, box.top + box.height / 2);
        for (const el of stack) {
            if (header.contains(el) || el instanceof SVGElement) continue;
            const style = getComputedStyle(el);
            const [r, g, b, a = 1] = style.backgroundColor.match(/[\d.]+/g)?.map(Number) ?? [0, 0, 0, 0];
            if (a < 0.5 || Number(style.opacity) < 0.5) continue;
            dark = 0.299 * r + 0.587 * g + 0.114 * b < 140;
            return;
        }
        dark = false;
    }

    onMount(() => {
        seenOnce = true;
        check();
        // auch ohne Scrollen nachsehen, falls sich darunter etwas ändert
        const timer = setInterval(check, 300);
        return () => clearInterval(timer);
    });

</script>

<svelte:window onscroll={check} onresize={check} />

<header bind:this={header} class:dark bind:offsetWidth={width} bind:offsetHeight={height} style="--wait: {wait}s">
    <!-- Milchglas, darüber zeichnet sich die Kontur -->
    <div class="glass"></div>
    {#if width}
        <svg class="frame" {width} {height} aria-hidden="true">
            <rect class="stroke" x="2" y="2" width={width - 4} height={height - 4} rx="16" pathLength="1" />
        </svg>
    {/if}
    <a href="/" class="logo" aria-label="Zur Startseite" onclick={home}><LogoSvg size="100%" /></a>
    <nav>
        {#each links as [href, label], n}
            <a {href} style="--n: {n}" onclick={(e) => go(e, href)}>
                {label}
                <svg viewBox="0 0 120 22" preserveAspectRatio="none" aria-hidden="true">
                    <path pathLength="1" d="M4 8 Q 32 2, 60 8 T 116 7" />
                    <path pathLength="1" d="M12 16 Q 42 11, 72 15 T 112 13" />
                </svg>
            </a>
        {/each}
    </nav>
</header>

<div class="progress" style="transform: scaleX({progress})" aria-hidden="true"></div>
<StickerRain bind:this={stickers} />

<style>
    header {
        position: fixed; top: 14px; left: 50%; translate: -50% 0; z-index: 100; display: flex; align-items: center; gap: 18px;
        padding: 8px 10px 8px 22px; white-space: nowrap; color: var(--color-black);
    }
    /* feine Linie am oberen Rand zeigt, wie weit die Seite gelesen ist */
    .progress {
        position: fixed; top: 0; left: 0; right: 0; height: 2px; z-index: 101; background: var(--color-pink);
        transform-origin: 0 50%; pointer-events: none; opacity: 0.8; will-change: transform;
    }
    .glass {
        position: absolute; inset: 2px; z-index: -2; border-radius: 15px; background: rgb(255 255 255 / 0.22);
        -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px); opacity: 0; animation: appear 0.5s var(--wait) forwards;
        transition: background 0.3s;
    }
    .frame { position: absolute; inset: 0; z-index: -1; max-width: none; overflow: visible; }
    header, .logo, nav a, .stroke { transition: color 0.3s, stroke 0.3s; }
    header.dark { color: #fff; }
    header.dark .glass { background: rgb(255 255 255 / 0.08); }
    header.dark .stroke { stroke: #fff; }
    .stroke {
        fill: none; stroke: var(--color-purple); stroke-width: 1.5; stroke-opacity: 0.6; stroke-linecap: round;
        stroke-dasharray: 1; stroke-dashoffset: 1; animation: draw 1.2s var(--wait) ease-in-out forwards;
    }
    /* Logo und Links erscheinen nacheinander, wenn der Rahmen fast fertig ist */
    .logo, nav a { opacity: 0; animation: pop 0.4s cubic-bezier(0.3, 1.4, 0.5, 1) forwards; }
    .logo { animation-delay: calc(var(--wait) + 0.8s); }
    nav a { animation-delay: calc(var(--wait) + 1s + var(--n) * 0.18s); }
    @keyframes draw { to { stroke-dashoffset: 0; } }
    @keyframes appear { to { opacity: 1; } }
    @keyframes pop { from { opacity: 0; translate: 0 6px; scale: 0.9; } to { opacity: 1; translate: 0 0; scale: 1; } }
    .logo { display: block; width: 44px; color: inherit; line-height: 0; }
    nav { position: relative; display: flex; }
    nav a { position: relative; font: 17px var(--font-heading); color: inherit; text-decoration: none; padding: 7px 16px; transition: color 0.25s; }
    nav a svg {
        position: absolute; left: 12px; bottom: -3px; width: calc(100% - 24px); height: 11px; max-width: none; overflow: visible;
        fill: none; stroke: var(--color-purple); stroke-width: 1.8; stroke-linecap: round;
    }
    nav a path { stroke-dasharray: 1; stroke-dashoffset: 1; opacity: 0; transition: stroke-dashoffset 0.35s ease, opacity 0.1s 0.25s; }
    nav a:hover path, nav a:focus-visible path { stroke-dashoffset: 0; opacity: 1; transition: stroke-dashoffset 0.45s ease, opacity 0s; }
    nav a:hover path + path, nav a:focus-visible path + path { transition-delay: 0.12s; }
    header.dark nav a svg { stroke: #fff; }
    @media (prefers-reduced-motion: reduce) {
        .glass, .logo, nav a { opacity: 1; animation: none; }
        .stroke { stroke-dashoffset: 0; animation: none; }
    }
    @media (max-width: 600px) {
        header { gap: 6px; padding-left: 14px; }
        .logo { width: 34px; }
        .logo { padding: 11px 0; margin-block: -5px; width: 34px; }
        nav a { font-size: 14px; padding: 12px 8px; }
        header { padding-block: 4px; }
    }
</style>
