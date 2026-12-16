/**
 * Sanftes Einblenden beim Scrollen: leichter Anstieg, weiches Ausblenden der Transparenz.
 * Mit `stagger` werden die direkten Kinder nacheinander eingeblendet.
 * Bei reduzierter Bewegung bleibt alles sofort sichtbar.
 */
export interface RevealOptions {
    /** Verzögerung in ms (bei stagger: Startverzögerung) */
    delay?: number;
    /** Weg in px, den das Element nach oben wandert */
    y?: number;
    /** Abstand in ms zwischen den Kindern */
    stagger?: number;
}

export function reveal(node: HTMLElement, options: RevealOptions = {}) {
    if (typeof matchMedia === 'undefined' || matchMedia('(prefers-reduced-motion: reduce)').matches) return {};

    const { delay = 0, y = 28, stagger = 0 } = options;
    const targets = (stagger ? Array.from(node.children) : [node]) as HTMLElement[];

    targets.forEach((el, i) => {
        el.style.setProperty('--rv-y', `${y}px`);
        el.style.setProperty('--rv-d', `${delay + i * stagger}ms`);
        el.classList.add('rv');
    });

    // Jedes Ziel einzeln beobachten: klappt auch bei hohen Containern
    // und wenn der Container selbst keine Box hat (display: contents).
    const observer = new IntersectionObserver(
        (entries) => {
            for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                entry.target.classList.add('rv-in');
                observer.unobserve(entry.target);
            }
        },
        { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );
    targets.forEach((el) => observer.observe(el));

    return {
        destroy() {
            observer.disconnect();
            targets.forEach((el) => el.classList.remove('rv', 'rv-in'));
        }
    };
}
