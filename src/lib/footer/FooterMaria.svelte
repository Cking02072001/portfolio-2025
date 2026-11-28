<script lang="ts">
    // Die Zeichenfigur lugt vom Rand und schaut der Maus nach
    import { email, instagram } from './contact';

    let figure: HTMLDivElement;
    let look = $state({ x: 0, y: 0, a: 0 });

    function move(e: PointerEvent) {
        const r = figure.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width * 0.5);
        const dy = e.clientY - (r.top + r.height * 0.47);
        const reach = Math.min(1, Math.hypot(dx, dy) / 200);
        const angle = Math.atan2(dy, dx);
        look = { x: Math.cos(angle) * 15 * reach, y: Math.sin(angle) * 12 * reach, a: Math.max(-1, Math.min(1, dx / 500)) * 3 };
    }
</script>

<svelte:window onpointermove={move} />

<footer>
    <h2>Let’s create</h2>
    <p>schreib mir, ich freu mich wirklich</p>
    <div class="links">
        <a href="mailto:{email}">Email</a>
        <a href={instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
    </div>
    <div class="figure" bind:this={figure}>
        <svg viewBox="0 0 802 800" style="rotate: {look.a}deg" aria-hidden="true">
            <image href="/Photos/Hero-Prototyp/maria-krone.png" width="802" height="969" />
            {#each [330, 463] as x}
                <rect x={x - 13.5} y="439" width="27" height="42" fill="#fff" />
                <rect x={x - 11 + look.x} y={442 + look.y} width="22" height="36" rx="10" fill="#231f20" />
            {/each}
        </svg>
    </div>
    <div class="bar"><a href="/imprint">Impressum &amp; Datenschutz</a></div>
</footer>

<style>
    footer { background: var(--color-white); display: flex; flex-direction: column; align-items: center; text-align: center; padding-top: 90px; overflow: hidden; }
    h2 { font-size: clamp(48px, 10vw, 150px); line-height: 1; padding: 0 16px; }
    p { font: 600 28px Caveat, cursive; color: var(--color-purple); }
    .links { display: flex; gap: 18px; margin-top: 24px; }
    .links a { font: 24px var(--font-heading); text-decoration: none; color: var(--color-black); border: 2px solid var(--color-black); border-radius: 99px; padding: 8px 28px; transition: background 0.2s, color 0.2s; }
    .links a:hover { background: var(--color-black); color: var(--color-white); }
    .figure { width: min(84vw, 430px); margin-top: 10px; }
    svg { width: 100%; height: auto; display: block; transform-origin: 50% 100%; transition: rotate 0.3s ease-out; mix-blend-mode: multiply; }
    .bar { align-self: stretch; background: var(--color-purple); padding: 22px; margin-top: -6px; position: relative; }
    .bar a { color: var(--color-white); font: 18px var(--font-heading); }
</style>
