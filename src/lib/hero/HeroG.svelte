<script lang="ts">
    // Magazin: beim Scrollen blättert sich ein Heft auf
    import LogoSvg from '$lib/svg/LogoSvg.svelte';
    import { scrollProgress, phase } from './scroll';

    let p = $state(0);

    const turn = (i: number) => phase(p, 0.06 + i * 0.28, 0.3 + i * 0.28);
    // geschlossen liegt das Cover mittig, aufgeschlagen die Doppelseite
    const open = $derived(turn(0));
</script>

{#snippet photo(src: string, title: string, note: string)}
    <img class="full" {src} alt={title} />
    <div class="caption"><h3>{title}</h3><span>{note}</span></div>
{/snippet}

<section class="track" use:scrollProgress={(v) => (p = v)}>
    <div class="stage">
        <div class="book" style="--open: {open}">
            {#each [0, 1, 2, 3] as i}
                {@const t = i < 3 ? turn(i) : 0}
                <div class="sheet" style="transform: rotateY({-180 * t}deg); z-index: {t > 0.5 ? i + 1 : 10 - i}">
                    <div class="face front">
                        {#if i === 0}
                            <div class="cover">
                                <div class="mast">CELINA</div>
                                <img src="/Photos/Hero-Prototyp/portrait.png" alt="Celina mit einem Drink" />
                                <p class="line one">Designerin.<br />Tirolerin.</p>
                                <p class="line two">Zu ehrgeizig für den eigenen Seelenfrieden</p>
                                <span class="issue">Ausgabe 01</span>
                            </div>
                        {:else if i === 1}
                            {@render photo('/Photos/West Amber/Flasche.jpg', 'Branding', 'West Amber')}
                        {:else if i === 2}
                            {@render photo('/Photos/Mikit/Verpackung.jpg', 'Packaging', 'Mikit')}
                        {:else}
                            <div class="text end">
                                <LogoSvg size="90px" />
                                <h3>Design with Purpose</h3>
                                <p>by Celina Maria Kammerhofer</p>
                                <a href="/#kontakt">Schreib mir</a>
                            </div>
                        {/if}
                    </div>
                    <div class="face back">
                        {#if i === 0}
                            <div class="text">
                                <h3>Editorial</h3>
                                <p>Ich denke vom Logo bis zum Newsletter, von der Farbe bis zum Post.</p>
                                <span>kaffee? immer.</span>
                            </div>
                        {:else if i === 1}
                            {@render photo('/Photos/Sascha/Mockup Website.jpg', 'Web', 'Sascha Lorenz')}
                        {:else if i === 2}
                            {@render photo('/Photos/Mandarfnerhof/Social.jpg', 'Socials', 'Mandarfnerhof')}
                        {/if}
                    </div>
                </div>
            {/each}
        </div>
        <p class="hint" style="opacity: {1 - phase(p, 0.02, 0.1)}">scroll zum Blättern</p>
    </div>
</section>

<style>
    .track { height: 520vh; }
    .stage { position: sticky; top: 0; height: 100svh; overflow: hidden; display: grid; place-items: center; perspective: 2200px; }
    .book {
        --w: min(42vw, 52vh);
        position: relative; width: var(--w); height: calc(var(--w) * 1.38); transform-style: preserve-3d;
        translate: calc(var(--open) * var(--w) / 2) 0; margin-top: 20px;
    }
    .sheet { position: absolute; inset: 0; transform-origin: left center; transform-style: preserve-3d; }
    .face {
        position: absolute; inset: 0; overflow: hidden; background: var(--color-white); backface-visibility: hidden;
        -webkit-backface-visibility: hidden; box-shadow: 0 14px 40px rgb(0 0 0 / 0.2); container-type: inline-size;
    }
    .back { transform: rotateY(180deg); }
    .cover { position: absolute; inset: 0; background: var(--color-purple); color: var(--color-white); }
    .mast { position: absolute; top: 3cqw; left: 0; right: 0; text-align: center; font: 27cqw / 1 var(--font-heading); }
    .cover img { position: absolute; bottom: 0; left: 50%; height: 82%; width: auto; max-width: none; aspect-ratio: 3 / 4; transform: translateX(-37%); }
    .line { position: absolute; font: 7cqw / 1.1 var(--font-heading); text-shadow: 0 2px 8px rgb(0 0 0 / 0.5); }
    .one { left: 5cqw; top: 46%; }
    .two { right: 5cqw; bottom: 8%; width: 42%; text-align: right; }
    .issue { position: absolute; left: 5cqw; bottom: 4cqw; font: 600 6cqw Caveat, cursive; }
    .full { width: 100%; height: 100%; object-fit: cover; }
    .caption { position: absolute; left: 6cqw; bottom: 5cqw; color: var(--color-white); text-shadow: 0 2px 12px rgb(0 0 0 / 0.7); }
    .caption h3 { font-size: 13cqw; line-height: 1; }
    .caption span, .text span { font: 600 7cqw Caveat, cursive; }
    .text { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: center; gap: 5cqw; padding: 10cqw; }
    .text h3 { font-size: 13cqw; line-height: 1.05; }
    .text p { font-size: 5.5cqw; }
    .text span { color: var(--color-purple); }
    .end { align-items: center; text-align: center; }
    .end a { font: 8cqw var(--font-heading); color: var(--color-purple); }
    .hint { position: absolute; bottom: 62px; font: 600 26px Caveat, cursive; color: var(--color-purple); }
    @media (max-width: 768px) {
        /* Hochformat: eine Seite, umgeblätterte Seiten verschwinden nach links */
        .book { --w: min(86vw, 52vh); translate: 0 0; }
    }
</style>
