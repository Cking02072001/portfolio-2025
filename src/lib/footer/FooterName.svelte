<script lang="ts">
    // Riesenname: beim Drüberfahren wird aus CELINA wie oben MARIA
    import EmailText from './EmailText.svelte';
    import { email, instagram } from './contact';
</script>

<footer>
    <div class="top">
        <div>
            <h2>Let’s create</h2>
            <p>schreib mir, ich freu mich wirklich</p>
        </div>
        <ul>
            <li><a class="big" href="mailto:{email}"><EmailText /></a></li>
            <li><a class="big" href={instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
        </ul>
    </div>

    <div class="name" aria-hidden="true"><span>CELINA</span><span>MARIA</span></div>

    <div class="base">
        <a href="/imprint">Impressum &amp; Datenschutz</a>
        <button onclick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Nach oben</button>
    </div>
</footer>

<style>
    footer { background: var(--color-purple); color: var(--color-white); padding: 90px 5vw 28px; overflow: hidden; }
    a, button { color: var(--color-white); text-decoration: none; }
    .top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 32px; }
    h2 { font-size: clamp(44px, 7vw, 104px); line-height: 1; }
    p { font: 600 28px Caveat, cursive; }
    ul { list-style: none; display: flex; flex-direction: column; gap: 6px; }
    .big { font: clamp(24px, 3vw, 40px) var(--font-heading); border-bottom: 2px solid currentColor; transition: color 0.2s; }
    .big:hover { color: #f3b6c2; }
    .name { display: grid; margin: 40px 0 10px; font: 29vw / 0.82 var(--font-heading); text-align: center; white-space: nowrap; }
    .name span { grid-area: 1 / 1; transition: clip-path 0.7s cubic-bezier(0.7, 0, 0.2, 1); clip-path: inset(0 0 0 0); }
    .name span + span { color: #f3b6c2; clip-path: inset(0 100% 0 0); }
    .name:hover span { clip-path: inset(0 0 0 100%); }
    .name:hover span + span { clip-path: inset(0 0 0 0); }
    .base { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 12px; border-top: 1px solid rgb(251 249 249 / 0.4); padding-top: 18px; }
    .base a, .base button { font: 18px var(--font-heading); border: 0; background: none; padding: 0; }
</style>
