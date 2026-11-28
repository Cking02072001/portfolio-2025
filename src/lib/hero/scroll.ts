/** Fortschritt 0..1, während eine hohe Section an ihrer sticky Bühne vorbeiscrollt. */
export function scrollProgress(node: HTMLElement, onProgress: (p: number) => void) {
    let frame = 0;
    const update = () => {
        frame = 0;
        const r = node.getBoundingClientRect();
        const range = r.height - window.innerHeight;
        onProgress(range > 0 ? clamp(-r.top / range) : 0);
    };
    const request = () => (frame ||= requestAnimationFrame(update));
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    update();
    return {
        destroy() {
            cancelAnimationFrame(frame);
            window.removeEventListener('scroll', request);
            window.removeEventListener('resize', request);
        }
    };
}

export const clamp = (v: number) => Math.min(1, Math.max(0, v));
/** Wert von 0 auf 1 zwischen a und b, weich beschleunigt und gebremst. */
export const phase = (p: number, a: number, b: number) => {
    const t = clamp((p - a) / (b - a));
    return t * t * (3 - 2 * t);
};
