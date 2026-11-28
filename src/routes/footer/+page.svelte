<script lang="ts">
    // Testseite: Footer-Varianten zum Umschalten
    import NavPille from '$lib/components/NavPille.svelte';
    import Contact from '$lib/sections/Contact.svelte';
    import FooterName from '$lib/footer/FooterName.svelte';
    import FooterLinie from '$lib/footer/FooterLinie.svelte';
    import FooterPostkarte from '$lib/footer/FooterPostkarte.svelte';
    import FooterMaria from '$lib/footer/FooterMaria.svelte';
    import FooterBrief from '$lib/footer/FooterBrief.svelte';

    const variants = [
        ['Jetzt', Contact],
        ['Riesenname', FooterName],
        ['Linie', FooterLinie],
        ['Postkarte', FooterPostkarte],
        ['Maria', FooterMaria],
        ['Linie & Postkarte', FooterBrief]
    ] as const;

    let active = $state(5);
    const Current = $derived(variants[active][1]);

    function pick(n: number) {
        active = n;
        requestAnimationFrame(() => document.getElementById('kontakt')?.scrollIntoView());
    }
</script>

<svelte:head><meta name="robots" content="noindex" /></svelte:head>

<NavPille />
<div class="before">weiter scrollen zum Footer</div>
<div id="kontakt">
    {#key active}<Current />{/key}
</div>

<nav class="switch" aria-label="Footer-Varianten">
    {#each variants as [name], n}
        <button class:active={active === n} aria-pressed={active === n} onclick={() => pick(n)}>{n ? `${n} · ${name}` : name}</button>
    {/each}
</nav>

<style>
    .before { height: 70vh; display: grid; place-items: center; font: 600 28px Caveat, cursive; color: var(--color-purple); }
    .switch {
        position: fixed; right: 12px; bottom: 50%; translate: 0 50%; z-index: 200; display: flex; flex-direction: column; align-items: flex-start; gap: 6px;
        padding: 10px 14px; background: var(--color-white); border: 1px solid var(--color-black); border-radius: var(--radius-full);
    }
    .switch button { border: 0; background: none; font-size: 15px; padding: 0; }
    .switch button.active { color: var(--color-purple); text-decoration: underline; text-underline-offset: 4px; }
    @media (max-width: 700px) {
        .switch { right: 50%; bottom: 8px; translate: 50% 0; flex-direction: row; width: max-content; max-width: 96vw; flex-wrap: wrap; justify-content: center; }
        .switch button { font-size: 12px; }
    }
</style>
