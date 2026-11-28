<script lang="ts">
    import { onMount } from 'svelte';
    import NavbarNeu from './NavbarNeu.svelte';
    import NavPille from '$lib/components/NavPille.svelte';
    import NavSeite from './NavSeite.svelte';
    import NavKreis from './NavKreis.svelte';
    import Marquee from '$lib/components/Marquee.svelte';

    let { current, children } = $props();
    const versions = [['a', 'Zwei Seiten'], ['b', 'Eine Linie'], ['c', 'Der Schreibtisch'], ['d', 'Seiten & Linie'], ['e', 'Zwei Welten'], ['f', 'Unterschrift'], ['g', 'Magazin'], ['h', 'Bildspur'], ['i', 'Desktop'], ['j', 'Karussell']];

    const navs = [
        ['Schwebend', NavbarNeu],
        ['Pille', NavPille],
        ['Seitenleiste', NavSeite],
        ['Kreis-Menü', NavKreis]
    ] as const;
    let nav = $state(0);
    const Nav = $derived(navs[nav][1]);

    // Auswahl bleibt beim Wechsel zwischen den Heros erhalten
    function pick(n: number) {
        nav = n;
        try { localStorage.setItem('proto-nav', String(n)); } catch { /* privates Fenster */ }
    }
    onMount(() => {
        try {
            const saved = Number(localStorage.getItem('proto-nav'));
            if (navs[saved]) nav = saved;
        } catch { /* privates Fenster */ }
    });
</script>

<svelte:head><meta name="robots" content="noindex" /></svelte:head>

<Nav />
{@render children()}
<Marquee items={['UI/UX & Webdesign', 'Branding & Logo', 'Social Media & Marketing', 'Grafik, Illustration & Print', '3D & 2D Animation']} speed={30} />
<div class="after"><a href="/">Zur jetzigen Startseite</a></div>

<nav class="switch" aria-label="Hero-Prototypen">
    {#each versions as [id, name]}
        <a href="/hero-{id}/" class:active={current === id} data-sveltekit-reload>{id.toUpperCase()}<span> · {name}</span></a>
    {/each}
    <span class="divider">Navbar</span>
    {#each navs as [name], n}
        <button class:active={nav === n} aria-pressed={nav === n} title={name} onclick={() => pick(n)}>{n + 1}</button>
    {/each}
</nav>

<style>
    .after { min-height: 60vh; display: grid; place-items: center; font: 32px var(--font-heading); }
    .after a { color: var(--color-black); }
    .switch {
        position: fixed; bottom: 14px; left: 50%; translate: -50% 0; z-index: 9000;
        display: flex; gap: 18px; padding: 6px 18px; white-space: nowrap;
        background: var(--color-white); border: 1px solid var(--color-black);
    }
    .switch a { font: 15px var(--font-heading); color: var(--color-black); text-decoration: none; }
    .switch a.active { text-decoration: underline; text-underline-offset: 4px; color: var(--color-purple); }
    .switch { align-items: center; }
    .switch .divider { font: 600 16px Caveat, cursive; color: var(--color-purple); border-left: 1px solid var(--color-black); padding-left: 14px; }
    .switch button { border: 0; background: none; padding: 0; font-size: 15px; }
    .switch button.active { text-decoration: underline; text-underline-offset: 4px; color: var(--color-purple); }
    @media (max-width: 600px) { .switch { flex-wrap: wrap; justify-content: center; width: max-content; max-width: 96vw; row-gap: 0; } .switch .divider { border: 0; padding: 0; } }
    @media (max-width: 1600px) { .switch a:not(.active) span { display: none; } }
    @media (max-width: 600px) { .switch { gap: 8px; padding: 6px 8px; } .switch a { font-size: 11px; } }
</style>
