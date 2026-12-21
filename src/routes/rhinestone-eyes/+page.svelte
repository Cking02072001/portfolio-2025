<script lang="ts">
    // Spielt die interaktive Vollversion aus static/rhinestone-eyes/player ab
    const PLAYER = "/rhinestone-eyes/player/index.html";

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
    <title>Rhinestone Eyes — Celina Maria Kammerhofer</title>
    <meta name="description" content="Interaktive Musikvisualisierung zu „Rhinestone Eyes“ von Gorillaz." />
    <link rel="canonical" href="https://celina.design/rhinestone-eyes/" />
</svelte:head>

<div class="player-page">
    <a href="/projects?id=rhinestone-eyes" class="back-link" class:weg={!sichtbar} onpointerenter={zeigen} onfocus={zeigen}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <span>Zurück zum Projekt</span>
    </a>

    <iframe
        bind:this={frame}
        src={PLAYER}
        title="Rhinestone Eyes, interaktive Musikvisualisierung"
        allow="autoplay; fullscreen"
        allowfullscreen
        onload={verbinden}
    ></iframe>
</div>

<style lang="scss">
    .player-page {
        position: fixed;
        inset: 0;
        background: #0c1421;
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
        transition: opacity 0.3s ease;

        &:hover {
            opacity: 0.8;
        }

        &.weg {
            opacity: 0;
        }
    }
</style>
