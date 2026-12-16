<script lang="ts">
    import PortraitSketch from "$lib/components/PortraitSketch.svelte";
    import Doodle from "$lib/components/Doodle.svelte";
    import { reveal } from "$lib/actions/reveal";

    let { 
        description = "Designerin. Tirolerin. Zu ehrgeizig für ihren eigenen Seelenfrieden. Ich mache Branding, Web und Socials und hab dabei ein Faible für Dinge, die man anfassen will.",
       Text = "Ich denke vom Logo bis zum Newsletter, von der Farbe bis zum Post. Mein Anspruch ist, dass deine Marke überall gleich klingt und gleich aussieht. Und zwar so, dass man sie wiedererkennt.",
        buttonText = "View Projects"
    } = $props();

        function handleScroll(e: MouseEvent) {
      const currentTarget = e.currentTarget as HTMLAnchorElement;
      const href = currentTarget.getAttribute('href');
      
      if (!href) return;

      const isHomePage = window.location.pathname === '/';

      if (href.startsWith('/#')) {
        if (isHomePage) {
          e.preventDefault();
          
          const targetId = href.substring(2); 
          const element = document.getElementById(targetId);

          if (element) {
            const navHeight = 80;
            const extraPadding = -10;
            const offset = navHeight + extraPadding;

            const bodyRect = document.body.getBoundingClientRect().top;
            const elementRect = element.getBoundingClientRect().top;
            const elementPosition = elementRect - bodyRect;
            const offsetPosition = elementPosition - offset;

            window.scrollTo({
              top: offsetPosition,
              behavior: 'smooth'
            });
          }
        } else {
        }
      } 
      else if (href.startsWith('#') && isHomePage) {
      }
    }
</script>

<section class="split-hero">
    <div class="left-content" use:reveal={{ stagger: 160, y: 26 }}>
        <p>{description}</p>
        <p>{Text}</p>
        <span class="hand-note">
            <Doodle variant="spiral" size={42} rotate={-8} />
            kaffee? immer.
        </span>
    </div>
    
    <div class="right-content" use:reveal={{ delay: 150, y: 44 }}>
        <Doodle variant="arrow" size={84} rotate={-16} style="position: absolute; top: 18%; left: 2%; z-index: 2;" />
        <PortraitSketch />
    </div>
</section>


<style lang="scss">
    .split-hero {
        width: 100vw;
        /* Wächst mit, wenn der Text bei niedrigen Fenstern mehr Platz braucht */
        height: auto;
        min-height: 0;
        display: flex;
        align-items: center;
        background-color: var(--color-white);
        overflow: hidden;
        /* Luft zur Bildergalerie darueber */
        padding-top: clamp(60px, 14vh, 160px);
    }

    .left-content {
        width: 45%;
        height: auto;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: flex-start;
        /* Luft oben und unten, damit nichts an der Navbar klebt */
        padding: 90px 0 20px 10vw;
        gap: var(--spacing-40);
        z-index: 1;
    }

    .right-content {
        width: 45%;
        /* Eigene, stabile Höhe statt Mitwachsen mit der Textspalte.
           Sonst verzerrt die Spline-Szene, sobald der Text länger wird. */
        align-self: center;
        /* Nahezu quadratische Bühne, damit die Szene bei jeder
           Fensterbreite gleich proportioniert bleibt */
        aspect-ratio: 1 / 1;
        max-height: 76vh;
        min-height: 360px;
        position: relative;
        /* Center the 3D scene in the available space */
        display: flex;
        justify-content: center;
        align-items: center;
        padding: 20px; /* Prevent touching edges */
        /* Skaliert mit, sonst frisst der Abstand auf schmalen Fenstern
           einen Grossteil der Spaltenbreite */
        padding-left: clamp(16px, 4vw, 100px);
    }

    p {
        font-family: var(--font-reading);
        font-size: 18px;
        line-height: 1.6;
        max-width: 500px;
        margin: 0;
    }

    .hand-note {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        font-family: 'Caveat', cursive;
        font-size: 24px;
        color: var(--color-purple);
    }

    button {
        margin-top: var(--spacing-20);
        background: none;
        border: none;
        cursor: pointer;
        font-size: 24px; 
        color: var(--color-black);
        padding: 0;
        
        &:hover {
             text-decoration: underline;
        }
    }

    /* Mobile Responsive */
    @media (max-width: 768px) {
        .split-hero {
            flex-direction: column;
            height: auto;
            min-height: 0;
        }

        .left-content {
            width: 100%;
            height: auto;
            padding: 48px 20px 32px 20px;
            gap: 20px;
        }

        .right-content {
            width: 100%;
            height: 50vh; 
            min-height: 400px;
            padding: 40px;
        }
    }
</style>