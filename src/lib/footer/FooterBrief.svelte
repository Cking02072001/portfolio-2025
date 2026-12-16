<script lang="ts">
    // Der Strich vom Anfang zeichnet einen Brief, daraus rutscht die Postkarte
    import LogoSvg from '$lib/svg/LogoSvg.svelte';
    import EmailText from './EmailText.svelte';
    import { email, instagram } from './contact';

    let open = $state(false);

    function seen(node: Element) {
        const obs = new IntersectionObserver(([e]) => e.isIntersecting && (open = true), { threshold: 0.25 });
        obs.observe(node);
        return { destroy: () => obs.disconnect() };
    }
</script>

<footer use:seen class:open>
    <div class="letter">
        <svg viewBox="0 0 1200 210" aria-hidden="true">
            <path class="paper" d="M500 40H700V190H500Z" />
            <path class="line" pathLength="1" d="M0 170C120 170 160 70 260 90S380 210 480 190L500 190L500 40L700 40L700 190L500 190L500 40L600 120L700 40L700 190C800 195 840 100 920 100C990 100 960 180 920 160C880 130 940 70 1010 110S1100 180 1200 150" />
        </svg>
    </div>

    <div class="slot">
        <div class="card">
            <div class="left">
                <h2>Let’s create</h2>
                <p>schreib mir, ich freu mich wirklich. Ob Logo, Website oder eine Idee, die noch keinen Namen hat.</p>
                <span>deine Celina</span>
            </div>
            <div class="right">
                <div class="stamp"><LogoSvg size="100%" /></div>
                <dl>
                    <dt>An</dt>
                    <dd><a href="mailto:{email}"><EmailText /></a></dd>
                    <dt>Instagram</dt>
                    <dd><a href={instagram} target="_blank" rel="noopener noreferrer">cmk.fig</a></dd>
                    <dt>Absender</dt>
                    <dd>Tirol, Österreich</dd>
                </dl>
            </div>
        </div>
    </div>

    <div class="legal-links">
        <a class="imprint" href="/imprint">Impressum &amp; Datenschutz</a>
        <a class="imprint" href="/agb">AGB</a>
    </div>
</footer>

<style>
    footer { display: flex; flex-direction: column; align-items: center; padding: 70px 0 30px; background: var(--color-white); overflow: hidden; }
    .letter { position: relative; z-index: 2; width: 100%; display: flex; justify-content: center; }
    svg { flex: none; width: max(100%, 640px); max-width: none; height: auto; }
    .paper { fill: var(--color-white); opacity: 0; transition: opacity 0.3s 1s; }
    .open .paper { opacity: 1; }
    .line { fill: none; stroke: var(--color-purple); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 1; stroke-dashoffset: 1; }
    .open .line { stroke-dashoffset: 0; transition: stroke-dashoffset 2.4s ease-in-out; }

    /* Die Karte steckt hinter dem Brief und rutscht nach unten heraus */
    .slot { width: 100%; display: flex; justify-content: center; padding: 6px 5vw 50px; }
    .card {
        display: grid; grid-template-columns: 1.1fr 1fr; width: min(100%, 940px); background: #fff; color: var(--color-black);
        padding: 36px; border-radius: var(--radius-full); box-shadow: 0 18px 50px rgb(39 39 39 / 0.18);
        opacity: 0; translate: 0 -140px; scale: 0.3; rotate: 0deg; transform-origin: 50% 0;
    }
    .open .card {
        opacity: 1; translate: 0 0; scale: 1; rotate: -2deg;
        transition: opacity 0.4s 1.7s, translate 0.9s 1.7s cubic-bezier(0.3, 1.2, 0.5, 1), scale 0.9s 1.7s cubic-bezier(0.3, 1.2, 0.5, 1), rotate 0.5s 1.9s;
    }
    .left { padding-right: 34px; border-right: 1.5px solid var(--color-black); display: flex; flex-direction: column; gap: 18px; }
    h2 { font-size: clamp(38px, 5vw, 68px); line-height: 1; }
    .left p { font: 600 28px / 1.25 Caveat, cursive; }
    .left span { font: 700 40px Caveat, cursive; color: var(--color-purple); rotate: -5deg; align-self: flex-start; }
    .right { padding-left: 34px; display: flex; flex-direction: column; justify-content: space-between; gap: 24px; }
    .stamp { align-self: flex-end; width: 104px; padding: 18px 14px; color: #fff; background: var(--color-purple); outline: 5px dotted #fff; outline-offset: -3px; rotate: 5deg; line-height: 0; }
    dt { font-size: 13px; }
    dd { font: 22px var(--font-heading); border-bottom: 1px solid var(--color-black); padding-bottom: 4px; margin-bottom: 14px; overflow-wrap: anywhere; }
    dd a { color: var(--color-black); text-decoration: none; }
    dd a:hover { color: var(--color-purple); }
    .imprint { color: var(--color-black); font: 18px var(--font-heading); }
    .legal-links { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px 28px; }
    @media (max-width: 700px) {
        .card { grid-template-columns: 1fr; padding: 26px; }
        .left { padding: 0 0 26px; border-right: 0; border-bottom: 1.5px solid var(--color-black); }
        .right { padding: 26px 0 0; }
        dd a { display: block; padding: 6px 0; }
        .imprint { padding: 12px 16px; }
        .slot { padding-bottom: 38px; }
    }
    @media (prefers-reduced-motion: reduce) {
        .line { stroke-dashoffset: 0; }
        .card { opacity: 1; translate: 0 0; scale: 1; }
        .open .line, .open .card { transition: none; }
    }
</style>
