<script lang="ts">
    import { onMount } from 'svelte';

    let { nameShift = 0, reveal = 1 }: { nameShift?: number; reveal?: number } = $props();

    let canvas: HTMLCanvasElement;
    let stage: HTMLElement;
    let figure: HTMLImageElement;
    let heading: HTMLHeadingElement;

    onMount(() => {
        const ctx = canvas.getContext('2d')!;
        const hidden = document.createElement('canvas');
        const hctx = hidden.getContext('2d')!;
        const mask = document.createElement('canvas');
        const mctx = mask.getContext('2d')!;
        const maria = new Image();
        maria.src = '/Photos/Hero-Prototyp/maria-krone.png';
        const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

        let trail: { x: number; y: number; born: number }[] = [];
        let lastMove = -Infinity;
        let frame = 0;
        let size = '';

        // Hintergrund der zweiten Ebene: Papier, MARIA und Randnotizen
        function paintHidden(w: number, h: number) {
            const s = stage.getBoundingClientRect();
            hctx.fillStyle = '#fbf9f9';
            hctx.fillRect(0, 0, w, h);

            // MARIA exakt auf der Grundlinie von CELINA
            const size = parseFloat(getComputedStyle(heading).fontSize);
            hctx.font = `700 ${size}px Boska, serif`;
            hctx.textAlign = 'center';
            hctx.fillStyle = '#923c56';
            const m = hctx.measureText('MARIA');
            const baseline = heading.offsetTop + heading.offsetHeight / 2
                + (m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2;
            const shift = new DOMMatrix(getComputedStyle(heading).transform).m42;
            hctx.fillText('MARIA', w / 2, baseline + shift);

            placeFigure();
            const unit = Math.min(s.width / 30, 34);
            const note = (text: string, nx: number, ny: number, rot: number, color = '#923c56') => {
                hctx.save();
                hctx.translate(nx * w, ny * h);
                hctx.rotate(rot);
                hctx.font = `600 ${Math.max(unit, 18)}px Caveat, cursive`;
                hctx.fillStyle = color;
                hctx.textAlign = 'center';
                hctx.fillText(text, 0, 0);
                hctx.restore();
            };
            const narrow = w / h < 0.9;
            note('47 Tabs offen', narrow ? 0.24 : 0.17, narrow ? 0.27 : 0.65, -0.1);
            note('Logo, Version 38_final_FINAL', narrow ? 0.6 : 0.8, narrow ? 0.2 : 0.74, 0.05);
            note('kaffee? immer.', narrow ? 0.8 : 0.74, 0.62, -0.06, '#d3546d');
            note('nur noch kurz ...', narrow ? 0.18 : 0.26, narrow ? 0.68 : 0.77, 0.08);
        }

        // Lage der Zeichnung auf der Buehne
        let face = { x: 0, y: 0, k: 0 };
        const look = { x: 0, y: 0 };
        const head = { x: 0, y: 0, a: 0 };
        let pointer = { x: 0, y: 0 };

        // Umrisse im Raster 803 x 970 der Zeichnung
        const headShape = [
            [215, 722], [170, 680], [170, 630], [138, 580], [160, 490], [198, 330], [201, 281], [185, 227], [189, 208],
            [211, 208], [262, 227], [264, 164], [281, 152], [297, 166], [300, 188], [343, 184], [387, 123], [380, 101],
            [401, 82], [423, 101], [416, 123], [468, 184], [507, 180], [506, 164], [522, 150], [539, 170], [532, 190],
            [556, 228], [593, 217], [609, 211], [618, 229], [603, 239], [609, 288], [590, 330], [632, 350], [682, 372],
            [648, 388], [652, 450], [668, 530], [650, 590], [672, 640], [625, 698], [562, 716], [530, 712], [482, 716],
            [468, 668], [455, 632], [345, 632], [326, 668], [322, 718]
        ];
        const bodyShape = [
            [105, 794], [215, 720], [322, 716], [336, 690], [322, 645], [330, 612], [475, 612], [484, 645], [464, 690],
            [482, 716], [610, 716], [696, 794]
        ];

        function trace(shape: number[][]) {
            ctx.beginPath();
            for (const [px, py] of shape) ctx.lineTo(px, py);
            ctx.closePath();
        }

        function paintPart(shape: number[][]) {
            ctx.save();
            trace(shape);
            ctx.fillStyle = '#fbf9f9';
            ctx.fill();
            ctx.clip();
            ctx.globalCompositeOperation = 'multiply';
            ctx.drawImage(maria, 0, 0, 803, 970);
            ctx.restore();
        }

        // Pupillen uebermalen und versetzt neu setzen
        function paintEyes() {
            for (const ex of [330, 463]) {
                ctx.fillStyle = '#f9f7f7';
                ctx.fillRect(ex - 13.5, 439, 27, 42);
                ctx.fillStyle = '#231f20';
                ctx.beginPath();
                ctx.roundRect(ex - 11 + look.x, 442 + look.y, 22, 36, 10);
                ctx.fill();
                ctx.fillStyle = '#fbf9f9';
                ctx.beginPath();
                ctx.arc(ex + 3 + look.x, 451 + look.y, 3.5, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        // Pullover steht still, Kopf und Augen drehen sich zur Maus
        function paintFigure(stageHeight: number) {
            const { x, y, k } = face;
            const dx = pointer.x - (x + 397 * k);
            const dy = pointer.y - (y + 460 * k);
            const reach = Math.min(1, Math.hypot(dx, dy) / 160);
            const angle = Math.atan2(dy, dx);
            look.x += (Math.cos(angle) * 15 * reach - look.x) * 0.18;
            look.y += (Math.sin(angle) * 12 * reach - look.y) * 0.18;
            // der Kopf folgt etwas traeger als die Augen
            const side = Math.max(-1, Math.min(1, dx / 320));
            const up = Math.max(-1, Math.min(1, dy / 320));
            head.a += (side * 0.055 - head.a) * 0.08;
            head.x += (side * 9 - head.x) * 0.08;
            head.y += (up * 6 - head.y) * 0.08;

            ctx.save();
            ctx.translate(x, y);
            ctx.scale(k, k);

            paintPart(bodyShape);

            // Verlaengerung erst danach, damit keine Naht bleibt
            const floor = (stageHeight - y) / k;
            ctx.fillStyle = '#923c56';
            ctx.beginPath();
            ctx.moveTo(108, 784);
            ctx.lineTo(694, 784);
            ctx.lineTo(724, floor);
            ctx.lineTo(78, floor);
            ctx.fill();

            // Konturen wie in der Zeichnung: Aussenkanten und Arme
            ctx.strokeStyle = '#272727';
            ctx.lineWidth = 10;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(116, 783);
            ctx.quadraticCurveTo(80, 830, 78, floor);
            ctx.moveTo(682, 783);
            ctx.quadraticCurveTo(722, 830, 724, floor);
            ctx.moveTo(215, 850);
            ctx.quadraticCurveTo(195, 950, 205, floor);
            ctx.moveTo(588, 850);
            ctx.quadraticCurveTo(608, 950, 598, floor);
            ctx.stroke();

            // Drehpunkt am Hals
            ctx.translate(400 + head.x, 650 + head.y);
            ctx.rotate(head.a);
            ctx.translate(-400, -650);
            paintPart(headShape);
            paintEyes();
            ctx.restore();
        }

        // Die Zeichnung sitzt mit ihrem Gesicht auf dem Gesicht im Foto
        function placeFigure() {
            const figH = figure.offsetHeight;
            const figLeft = figure.offsetLeft - figure.offsetWidth * 0.37;
            const k = (figH * 0.44) / 520;
            face = {
                x: figLeft + figure.offsetWidth * 0.41 - 403 * k,
                y: figure.offsetTop + figH * 0.3 - 470 * k,
                k
            };
        }

        function resize() {
            const w = stage.clientWidth;
            const h = stage.clientHeight;
            canvas.width = hidden.width = mask.width = w;
            canvas.height = hidden.height = mask.height = h;
            paintHidden(w, h);
        }

        function move(e: PointerEvent) {
            const r = canvas.getBoundingClientRect();
            lastMove = performance.now();
            pointer = { x: e.clientX - r.left, y: e.clientY - r.top };
            trail.push({ x: e.clientX - r.left, y: e.clientY - r.top, born: lastMove });
        }

        function tick(now: number) {
            frame = requestAnimationFrame(tick);
            const w = stage.clientWidth;
            const h = stage.clientHeight;
            const key = `${w}x${h}x${figure.offsetWidth}x${maria.complete}`;
            if (key !== size) { size = key; resize(); }
            if (!w || !maria.complete) return;

            // Ohne Maus (Handy, Leerlauf) wandert der Pinsel selbst, die Augen folgen ihm
            if (!calm && now - lastMove > 1800) {
                pointer = {
                    x: w * (0.5 + 0.2 * Math.sin(now / 900)),
                    y: h * (0.45 + 0.24 * Math.sin(now / 1400))
                };
                trail.push({ ...pointer, born: now });
            }
            trail = trail.filter((t) => now - t.born < 900);

            mctx.clearRect(0, 0, w, h);
            const base = Math.max(Math.min(w, h) * 0.17, 100);
            for (const t of trail) {
                const life = 1 - (now - t.born) / 900;
                const r = base * Math.sqrt(life);
                mctx.beginPath();
                for (let i = 0; i <= 24; i++) {
                    const a = (i / 24) * Math.PI * 2;
                    const wobble = 1 + 0.16 * Math.sin(a * 3 + now / 260) + 0.09 * Math.sin(a * 5 - now / 190);
                    mctx.lineTo(t.x + Math.cos(a) * r * wobble, t.y + Math.sin(a) * r * wobble);
                }
                mctx.fill();
            }
            ctx.clearRect(0, 0, w, h);
            ctx.drawImage(hidden, 0, 0);
            paintFigure(h);
            ctx.globalCompositeOperation = 'destination-in';
            ctx.drawImage(mask, 0, 0);
            ctx.globalCompositeOperation = 'source-over';
        }

        Promise.all([document.fonts.load('600 30px Caveat'), document.fonts.load('700 100px Boska')]).then(() => (size = ''));
        stage.addEventListener('pointermove', move);
        frame = requestAnimationFrame(tick);
        return () => {
            cancelAnimationFrame(frame);
            stage.removeEventListener('pointermove', move);
        };
    });
</script>

<div class="reveal" bind:this={stage}>
    <h1 bind:this={heading} style="translate: {nameShift}vw 0">CELINA</h1>
    <img bind:this={figure} class="figure" src="/Photos/Hero-Prototyp/portrait.png" alt="Celina mit einem Drink, Blick zur Seite" />
    <canvas bind:this={canvas} style="opacity: {reveal}"></canvas>
</div>

<style>
    /* Seitliches Wischen malt, senkrechtes scrollt weiter */
    .reveal { position: absolute; inset: 0; touch-action: pan-y; }
    h1 {
        position: absolute; top: 14%; left: 50%; transform: translateX(-50%);
        font-size: 31vw; line-height: 1; color: var(--color-black); white-space: nowrap;
    }
    /* Die Person sitzt im Foto bei rund 37% Breite, daher der Versatz */
    .figure {
        position: absolute; bottom: -2%; left: 50%; height: 84%; width: auto; max-width: none;
        aspect-ratio: 3 / 4; transform: translateX(-37%);
    }
    canvas { position: absolute; inset: 0; width: 100%; height: 100%; max-width: none; pointer-events: none; }
    /* Tablet und Handy: Name in der Bildmitte, Porträt darunter */
    @media (max-width: 1024px), (orientation: portrait) {
        h1 { top: 45%; transform: translate(-50%, -50%); }
        .figure { height: 60%; }
    }
</style>
