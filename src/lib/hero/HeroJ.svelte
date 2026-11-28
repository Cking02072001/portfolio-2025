<script lang="ts">
    // Karussell: die Arbeiten kreisen um den Namen, Scrollen dreht
    import { scrollProgress, phase } from './scroll';

    const works = [
        ['/Photos/Sascha/Mockup Website.jpg', 'Sascha Lorenz'],
        ['/Photos/West Amber/Flasche.jpg', 'West Amber'],
        ['/Photos/Mikit/Verpackung.jpg', 'Mikit'],
        ['/Photos/Herz/Websitelayout.jpg', 'Herz'],
        ['/Photos/Mandarfnerhof/Social.jpg', 'Mandarfnerhof'],
        ['/Photos/Nudeiful/Idle.jpg', 'Nudeiful'],
        ['/Photos/Edelmanns/Edelmanns-1.jpg', 'Edelmanns'],
        ['/Photos/CK/Profil.jpg', 'und ich']
    ];

    let p = $state(0);

    const angle = $derived(-p * 315);
    const active = $derived(Math.round(-angle / 45) % works.length);
    const enter = $derived(phase(p, 0, 0.12));
</script>

<section class="track" use:scrollProgress={(v) => (p = v)}>
    <div class="stage">
        <h1>CELINA</h1>
        <div class="scene">
            <div class="ring" style="transform: translateZ(calc(var(--r) * -1)) rotateX({-10 + enter * 7}deg) rotateY({angle}deg)">
                {#each works as [src, name], i}
                    <figure style="transform: rotateY({i * 45}deg) translateZ(var(--r))">
                        <img {src} alt={name} />
                    </figure>
                {/each}
            </div>
        </div>
        <p class="name">{works[active][1]}</p>
        <p class="claim">Design with Purpose</p>
    </div>
</section>

<style>
    .track { height: 520vh; }
    .stage { position: sticky; top: 0; height: 100svh; overflow: hidden; background: var(--color-black); color: var(--color-white); }
    h1 { position: absolute; top: 13%; left: 0; right: 0; text-align: center; font-size: 24vw; line-height: 1; color: var(--color-purple); }
    .scene { position: absolute; inset: 0; display: grid; place-items: center; perspective: 1500px; }
    .ring { --w: min(24vw, 300px); --r: calc(var(--w) * 1.45); position: relative; width: var(--w); height: calc(var(--w) * 1.25); transform-style: preserve-3d; top: 5vh; }
    figure { position: absolute; inset: 0; backface-visibility: visible; }
    img { width: 100%; height: 100%; object-fit: cover; border-radius: 10px; }
    .name { position: absolute; bottom: 92px; left: 0; right: 0; text-align: center; font: 600 34px Caveat, cursive; color: var(--color-pink); }
    .claim { position: absolute; bottom: 62px; left: 0; right: 0; text-align: center; font: 20px var(--font-heading); }
    @media (max-width: 768px) {
        h1 { top: 20%; }
        .ring { --w: 46vw; }
    }
</style>
