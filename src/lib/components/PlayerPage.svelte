<script lang="ts">
    /**
     * Vollbild-Unterseite für eine interaktive Visualisierung.
     * Der Player liegt als eigenständige HTML-Seite unter static/<slug>/player/.
     */
    let {
        slug,
        title,
        description = "",
        background = "#0c1421"
    }: { slug: string; title: string; description?: string; background?: string } = $props();

    const PLAYER = $derived(`/${slug}/player/index.html`);

    // Der Zurück-Link blendet sich aus, wenn die Maus kurz ruht,
    // und kommt bei Bewegung wieder (wie die Steuerleiste im Player)
    let sichtbar = $state(true);
    let timer: ReturnType<typeof setTimeout>;

    function zeigen() {
        sichtbar = true;
        clearTimeout(timer);
        timer = setTimeout(() => (sichtbar = false), 2200);
    }

    // Mausbewegungen im Player kommen nicht bis zur Seite, darum direkt im iframe lauschen
    let frame: HTMLIFrameElement;

    function verbinden() {
        const win = frame?.contentWindow;
        if (!win) return;
        win.addEventListener("pointermove", zeigen);
        win.addEventListener("keydown", zeigen);
        zeigen();
    }

    // Falls der Player schon geladen war, bevor dieses Script lief
    $effect(() => {
        if (frame?.contentDocument?.readyState === "complete" && frame.contentWindow?.location.href.includes("player")) verbinden();
        return () => clearTimeout(timer);
    });
</script>

<svelte:head>
    <title>{title} — Celina Maria Kammerhofer</title>
    {#if description}<meta name="description" content={description} />{/if}
    <link rel="canonical" href="https://celina.design/{slug}/" />
</svelte:head>

<div class="player-page" style:background>
    <a href="/projects?id={slug}" class="back-link" class:weg={!sichtbar} onpointerenter={zeigen} onfocus={zeigen}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <span>Zurück zum Projekt</span>
    </a>

    <iframe
        bind:this={frame}
        src={PLAYER}
        title="{title}, interaktive Musikvisualisierung"
        allow="autoplay; fullscreen"
        allowfullscreen
        onload={verbinden}
    ></iframe>
</div>

<style lang="scss">
    .player-page {
        position: fixed;
        inset: 0;
    }

    iframe {
        display: block;
        width: 100%;
        height: 100%;
        border: 0;
    }

    .back-link {
        position: absolute;
        top: 16px;
        left: 50%;
        translate: -50% 0;
        z-index: 2;
        display: inline-flex;
        align-items: center;
        gap: 10px;
        padding: 8px 16px;
        border-radius: 999px;
        background: var(--color-white);
        color: var(--color-black);
        font-family: var(--font-heading);
        font-size: 18px;
        text-decoration: none;
        box-shadow: 0 2px 12px rgba(0, 0, 0, 0.18);
        transition: opacity 0.3s ease;

        &:hover {
            opacity: 0.8;
        }

        &.weg {
            opacity: 0;
        }
    }
</style>
