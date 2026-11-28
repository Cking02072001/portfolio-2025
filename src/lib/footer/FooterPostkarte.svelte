<script lang="ts">
    // Postkarte, passend zum Scrapbook
    import LogoSvg from '$lib/svg/LogoSvg.svelte';
    import EmailText from './EmailText.svelte';
    import { email, instagram } from './contact';
</script>

<footer>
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
    <a class="imprint" href="/imprint">Impressum &amp; Datenschutz</a>
</footer>

<style>
    footer { background: var(--color-black); padding: 100px 5vw 30px; display: flex; flex-direction: column; align-items: center; gap: 56px; }
    .card {
        display: grid; grid-template-columns: 1.1fr 1fr; width: min(100%, 940px); background: var(--color-white); color: var(--color-black);
        padding: 36px; border-radius: var(--radius-full); rotate: -2deg; box-shadow: 0 24px 60px rgb(0 0 0 / 0.45); transition: rotate 0.4s;
    }
    .card:hover { rotate: 0deg; }
    .left { padding-right: 34px; border-right: 1.5px solid var(--color-black); display: flex; flex-direction: column; gap: 18px; }
    h2 { font-size: clamp(38px, 5vw, 68px); line-height: 1; }
    .left p { font: 600 28px / 1.25 Caveat, cursive; }
    .left span { font: 700 40px Caveat, cursive; color: var(--color-purple); rotate: -5deg; align-self: flex-start; }
    .right { padding-left: 34px; display: flex; flex-direction: column; justify-content: space-between; gap: 24px; }
    .stamp { align-self: flex-end; width: 104px; padding: 18px 14px; color: var(--color-white); background: var(--color-purple); outline: 5px dotted var(--color-white); outline-offset: -3px; rotate: 5deg; line-height: 0; }
    dt { font-size: 13px; }
    dd { font: 22px var(--font-heading); border-bottom: 1px solid var(--color-black); padding-bottom: 4px; margin-bottom: 14px; overflow-wrap: anywhere; }
    dd a { color: var(--color-black); text-decoration: none; }
    dd a:hover { color: var(--color-purple); }
    .imprint { color: var(--color-white); font: 18px var(--font-heading); }
    @media (max-width: 700px) {
        .card { grid-template-columns: 1fr; padding: 26px; }
        .left { padding: 0 0 26px; border-right: 0; border-bottom: 1.5px solid var(--color-black); }
        .right { padding: 26px 0 0; }
    }
</style>
