<script lang="ts">
    // Der Strich vom Anfang kommt zurück und wird zum Brief
    import EmailText from './EmailText.svelte';
    import { email, instagram } from './contact';

    let drawn = $state(false);

    function seen(node: Element) {
        const obs = new IntersectionObserver(([e]) => e.isIntersecting && (drawn = true), { threshold: 0.5 });
        obs.observe(node);
        return { destroy: () => obs.disconnect() };
    }
</script>

<footer>
    <svg use:seen class:drawn viewBox="0 0 1200 260" aria-hidden="true">
        <path pathLength="1" d="M0 190C120 190 160 90 260 110S380 230 480 210L500 210L500 60L700 60L700 210L500 210L500 60L600 140L700 60L700 210C800 215 840 120 920 120C990 120 960 200 920 180C880 150 940 90 1010 130S1100 200 1200 170" />
    </svg>
    <h2>Und jetzt du.</h2>
    <p>schreib mir, ich freu mich wirklich</p>
    <a class="mail" href="mailto:{email}"><EmailText /></a>
    <nav>
        <a href={instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
        <a href="/imprint">Impressum &amp; Datenschutz</a>
    </nav>
</footer>

<style>
    footer { display: flex; flex-direction: column; align-items: center; text-align: center; padding: 60px 20px 30px; background: var(--color-white); overflow: hidden; }
    svg { width: max(100%, 640px); max-width: none; height: auto; }
    path { fill: none; stroke: var(--color-purple); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 1; stroke-dashoffset: 1; }
    .drawn path { stroke-dashoffset: 0; transition: stroke-dashoffset 3s ease-in-out; }
    h2 { font-size: clamp(44px, 8vw, 110px); line-height: 1.1; margin-top: 20px; }
    p { font: 600 28px Caveat, cursive; color: var(--color-purple); }
    .mail { margin: 26px 0 56px; padding: 14px 34px; border-radius: 99px; background: var(--color-purple); color: var(--color-white); font: clamp(22px, 3vw, 34px) var(--font-heading); text-decoration: none; transition: scale 0.25s; }
    .mail:hover { scale: 1.06; }
    nav { display: flex; flex-wrap: wrap; justify-content: center; gap: 30px; }
    nav a { font: 18px var(--font-heading); color: var(--color-black); }
    @media (prefers-reduced-motion: reduce) { path { stroke-dashoffset: 0; } }
</style>
