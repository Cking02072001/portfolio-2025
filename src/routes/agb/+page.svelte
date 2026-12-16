<svelte:head>
  <title>AGB — Celina.Design</title>
  <meta name="description" content="Allgemeine Geschäftsbedingungen von Celina.Design, Celina-Maria Kammerhofer, BA. Branding, Design und Digital." />
  <meta name="robots" content="noindex, follow" />
  <link rel="canonical" href="https://celina.design/agb" />
</svelte:head>

<script lang="ts">
    import Navbar from "$lib/components/NavPille.svelte";
    import Footer from "$lib/footer/FooterBrief.svelte";
    import { agb, agbStand } from "$lib/data/agb";
</script>

<div class="legal-page">
    <div class="nav-header">
        <a href="/" class="back-link">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <span>Zurück zur Startseite</span>
        </a>
    </div>

    <article class="legal-content">
        <h1>Allgemeine Geschäfts&shy;bedingungen</h1>

        <div class="address-block">
            <strong>Celina.Design</strong><br>
            Celina-Maria Kammerhofer, BA<br>
            Branding · Design · Digital<br>
            <a href="https://celina.design">celina.design</a> | <a href="mailto:hi@celina.design">hi@celina.design</a>
        </div>
        <p class="subtitle">Stand: {agbStand}</p>

        <nav class="toc" aria-label="Inhalt">
            <h2>Inhalt</h2>
            <ol>
                {#each agb as s}
                    <li><a href="#agb-{s.n}"><span>{s.n}.</span> {s.title}</a></li>
                {/each}
            </ol>
        </nav>

        {#each agb as s}
            <section id="agb-{s.n}">
                <h3><span class="num">{s.n}.</span> {s.title}</h3>
                {#each s.clauses as c}
                    <div class="clause">
                        <span class="cn">{c.n}.</span>
                        <div>
                            <p>{c.text}</p>
                            {#if c.list}
                                <ul>
                                    {#each c.list as item}<li>{item}</li>{/each}
                                </ul>
                            {/if}
                        </div>
                    </div>
                {/each}
            </section>
        {/each}

        <p class="sign">© Celina.Design<br>Celina-Maria Kammerhofer, BA</p>
    </article>
</div>
<Navbar />
<div id="kontakt">
    <Footer />
</div>

<style lang="scss">
    .legal-page {
        background-color: var(--color-white);
        color: var(--color-black);
        min-height: 100vh;
        padding: 150px 5vw 120px 5vw;
    }

    .nav-header {
        margin: 0 auto var(--spacing-40);
        max-width: 800px;
    }

    .back-link {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        text-decoration: none;
        color: var(--color-black);
        font-family: var(--font-heading);
        font-size: 20px;
        transition: opacity 0.3s ease;
        svg { display: block; }
        &:hover { opacity: 0.7; }
    }

    .legal-content {
        max-width: 800px;
        margin: 0 auto;
    }

    h1 {
        font-family: var(--font-heading);
        font-size: 80px;
        line-height: 1;
        margin-bottom: var(--spacing-40);
        hyphens: manual;
    }

    h2 {
        font-family: var(--font-heading);
        font-size: 32px;
        margin-bottom: var(--spacing-20);
    }

    h3 {
        font-family: var(--font-heading);
        font-size: 32px;
        margin: var(--spacing-80) 0 var(--spacing-20);
        scroll-margin-top: 110px;
        .num { color: var(--color-purple); }
    }

    section { scroll-margin-top: 110px; }

    p, .address-block, li {
        font-family: var(--font-reading);
        font-size: 18px;
        line-height: 1.6;
        color: var(--color-black);
    }

    p { margin-bottom: 14px; opacity: 0.9; }

    .address-block {
        border-left: 2px solid var(--color-purple);
        padding-left: 20px;
        margin-bottom: var(--spacing-20);
    }

    .subtitle {
        font-style: italic;
        opacity: 0.6;
        margin-bottom: var(--spacing-40);
    }

    .toc {
        border: 1.5px solid var(--color-black);
        border-radius: 14px;
        padding: 28px 32px;
        ol {
            list-style: none;
            padding: 0;
            margin: 0;
            columns: 2;
            column-gap: 32px;
        }
        li { break-inside: avoid; font-size: 16px; line-height: 1.4; padding: 4px 0; }
        a { text-decoration: none; color: var(--color-black); }
        a:hover { color: var(--color-purple); }
        span { color: var(--color-purple); display: inline-block; min-width: 1.8em; }
    }

    .clause {
        display: grid;
        grid-template-columns: 52px 1fr;
        gap: 4px;
    }

    .cn {
        font-family: var(--font-reading);
        font-size: 15px;
        line-height: 1.85;
        color: var(--color-purple);
        font-variant-numeric: tabular-nums;
    }

    ul {
        margin: -4px 0 16px;
        padding-left: 20px;
        li { margin-bottom: 2px; opacity: 0.9; }
        li::marker { color: var(--color-purple); }
    }

    .sign {
        margin-top: var(--spacing-80);
        font-style: italic;
        opacity: 0.6;
    }

    .legal-content a {
        color: var(--color-purple);
        &:hover { color: var(--color-black); }
    }

    @media (max-width: 768px) {
        .legal-page { padding: 100px 20px 80px; }
        h1 { font-size: 44px; }
        h3 { font-size: 24px; margin-top: 56px; }
        p, .address-block, li { font-size: 16px; }
        .toc { padding: 22px 20px; ol { columns: 1; } }
        .clause { grid-template-columns: 1fr; gap: 0; }
        .cn { line-height: 1.4; }
    }
</style>
