export interface Project {
    id: string;
    tags: string[];
    title: string;
    link?: string;
    shortDescription: string;
    longDescription: string;
    mainImage: string;
    images: string[];
    /**
     * Handschriftliche Randnotizen für die Lightbox.
     * Index 0 gehört zum mainImage, danach folgen die Bilder aus images in gleicher Reihenfolge.
     * Einzelne Einträge dürfen leer bleiben, dann zeigt die Lightbox dort keine Notiz.
     */
    imageNotes?: string[];
    /** Zeigt den "In Arbeit" Stempel auf der Karte in Bits & Pieces. */
    inProgress?: boolean;
    defaultImage: string;
    hoverImage: string;
    projectButtonLink?: string;
    projectButtonLabel?: string;
    pdfLink?: string;
    pdfLabel?: string;
    /** Weitere PDFs, als zusätzliche Buttons neben dem ersten. */
    morePdfs?: { label: string; link: string }[];
}

export interface ProjectsData {
    categories: string[];
    projects: Project[];
}

export const categories = ["Alle", "Webdesign", "Brand & Logo", "Social Media & KI Chatbots", "Grafik & Print"];

export const projects: Project[] = [
    {
        id: "Anger Alm",
        tags: ["Webdesign", "Brand & Logo"],
        title: "Anger Alm",
        shortDescription: "Webdesign, Brand & Logo",
        longDescription: "Manche Orte verdienen mehr als ein Logo. Die Anger Alm bekommt ein vollständiges Erscheinungsbild. Von der Markenidentität über das Corporate Design bis zur Website und animierten Elementen, die das Ganze zum Leben bringen. Alles aus einem Guss.",
        mainImage: "/Photos/Anger Alm/Hero.jpg",
        images: [],
        defaultImage: "/Photos/Anger Alm/Card-Idle.jpg",
        hoverImage: "/Photos/Anger Alm/Card-Hover.jpg",
        pdfLabel: "Screendesign",
        pdfLink: "/PDFs/Anger alm/Screendesign.pdf"
    },
    {
        id: "sascha-lorenz",
        tags: ["Webdesign", "Brand & Logo"],
        title: "Sascha Lorenz",
        shortDescription: "Personal Branding, Logo und Webdesign für einen Software-Entwickler",
        longDescription: "Kompetenz braucht ein Gesicht. Sascha schreibt Code, den niemand sieht. Meine Aufgabe war es, das unsichtbar Gute sichtbar zu machen. Ein reduziertes Branding, das für sich spricht. Die Schlange als Maskottchen war meine Idee. Ich finde sie nach wie vor sehr gut.",
        // Path adjusted: static/Photos/... -> /Photos/...
        mainImage: "/Photos/Sascha/Mockup Website.jpg",
        images: [
            "/Photos/Sascha/Pin.jpg",
            "/Photos/Sascha/Kaffee.jpg",
            "/Photos/Sascha/Websitelayout.jpg",
            "/Photos/Sascha/Maus.jpg",
            "/Photos/Sascha/Web-Mobillayout.jpg",
            "/Photos/Sascha/Wand.jpg",
            "/Photos/Sascha/Notitz.jpg"
        ],
        imageNotes: [
            "", "", "", "", "", "",
            "Das ist so tech mit der Betonwand, weiß man gar nicht ob Gefängnis oder Tech Büro"
        ],
        defaultImage: "/Photos/Sascha/Idle.jpg",
        hoverImage: "/Photos/Sascha/Hovercard.jpg",
        pdfLabel: "Brandlook",
        pdfLink: "/PDFs/Sascha/Brand-Look.pdf"
    },
    {
        id: "Mandarfner Hof",
        tags: ["Webdesign", "Social Media & KI Chatbots", "Grafik & Print"],
        title: "Mandarfner Hof",
        link: "#",
        shortDescription: "Webdesign, In House Marketing, Print und KI Assistent für ein alpines Hotel",
        longDescription: "Der Mandarfner Hof ist kein Projekt, das ich von außen betrachte. Als Teil des Teams gestalte ich alles, was Gäste sehen bevor sie ankommen und nachdem sie weg sind. Social Media, Broschüren, Newsletter, Website. Das Webdesign entstand in Zusammenarbeit mit © Werbezimmer. Dazu kommt Oskar, der digitale KI Assistent des Hauses. Oskar gibt es wirklich, er ist unser Hund und hat jetzt eine digitale Version, die Gästefragen beantwortet und dabei klingt wie das Haus selbst. Der rote Faden zieht sich durch jeden Touchpoint.",
        mainImage: "/Photos/Mandarfnerhof/Main.jpg",
        images: [
            "/Photos/Mandarfnerhof/Card.jpg",
            "/Photos/Mandarfnerhof/Social.jpg",
            "/Photos/Mandarfnerhof/Web.jpg",
            "/Photos/Mandarfnerhof/Newsletter.jpg",
            "/Photos/Mandarfnerhof/Mobil.jpg",
            "/Photos/Mandarfnerhof/Oskar.jpg"
        ],
        imageNotes: [
            "", "",
            "Jeder Post trägt dieselbe Handschrift"
        ],
        defaultImage: "/Photos/Mandarfnerhof/Idle.jpg",
        hoverImage: "/Photos/Mandarfnerhof/Hovercard.jpg",
        projectButtonLabel: "Zur Website",
        projectButtonLink: "#"
    },
    {
        id: "vox-and-arc",
        tags: ["Webdesign", "Brand & Logo", "Grafik & Print"],
        title: "VOX & ARC",
        shortDescription: "Branding und Webdesign für eine fiktive Radiostation mit Nostalgie-Faktor",
        longDescription: "30er Jahre Radio trifft 50er Jahre TV trifft heute. Vox & Arc war ein Experiment in visueller Zeitreise. Das Blog-Modul im Zeitungslayout war das Herzstück. Weil manche Ideen zu gut für die Gegenwart sind.",
        // Path adjusted: static/Photos/... -> /Photos/...
        mainImage: "/Photos/Vox&Arc/V&A-06.jpg",
        images: [
            "/Photos/Vox&Arc/V&A-02.jpg",
            "/Photos/Vox&Arc/V&A-01.jpg",
            "/Photos/Vox&Arc/V&A-07.jpg",
            "/Photos/Vox&Arc/V&A-05.jpg",
            "/Photos/Vox&Arc/V&A-08.jpg",
            "/Photos/Vox&Arc/V&A-04.jpg",
            "/Photos/Vox&Arc/V&A-03.jpg"
        ],
        imageNotes: [
            "Das wär so ein cooles reales Projekt mit den Mediengegenpolen",
            "", "", "", "", "",
            "Look its meee"
        ],
        defaultImage: "/Photos/Vox&Arc/Vox&Arc Card.jpg",
        hoverImage: "/Photos/Vox&Arc/V&A-hover.jpg",
        pdfLabel: "Brandlook & Screendesign",
        pdfLink: "/PDFs/Vox&Arc/Brandlook-Screendesign.pdf",
    },
    {
        id: "WestAmber",
        tags: ["Grafik & Print", "Brand & Logo", "Webdesign"],
        title: "West Amber",
        link: "#",
        shortDescription: "Whisky Branding zwischen Tirol und den schottischen Highlands",
        longDescription: "Zwei Welten, die eigentlich nichts miteinander zu tun haben. Und genau deshalb hat es funktioniert. Tiroler Destillerie trifft schottisches Erbe. Maxi, unser West Highland Terrier aus Kindheitstagen, wurde zum Maskottchen. Das war keine Designentscheidung. Das war einfach klar.",
        mainImage: "/Photos/West Amber/Websitebar.jpg",
        defaultImage: "/Photos/West Amber/Idle.jpg",
        hoverImage: "/Photos/West Amber/Hovercard.jpg",
        images: [
            "/Photos/West Amber/Flasche.jpg",
            "/Photos/West Amber/Glas.jpg",
            "/Photos/West Amber/Websitelayout.jpg",
            "/Photos/West Amber/Mac.jpg",
            "/Photos/West Amber/Glas-Flasche.jpg"],
        imageNotes: [
            "Inspiriert von meiner Liebe zu Whisky und Westies"
        ],
        pdfLabel: "Brandlook & Screendesign",
        pdfLink: "/PDFs/WestAmber/Brandlook_Screendesign.pdf"
    },
    {
        id: "Mikit",
        tags: ["Brand & Logo", "Social Media & KI Chatbots"],
        title: "MIKIT",
        shortDescription: "Schmuck-Branding mit Fokus auf Natur und mentale Gesundheit",
        longDescription: "MIKIT hat als Studienprojekt angefangen. Es ist zu etwas anderem geworden. Schmuckstücke aus Naturelementen, die mehr sein wollen als Accessoires. Das Konzept geht vom Produkt über das Packaging bis zum Social Media Feed. Jedes Detail denkt mit.",
        mainImage: "/Photos/Mikit/Hero.jpg",
        images: [
            "/Photos/Mikit/Ohrringe.jpg",
            "/Photos/Mikit/Kette.jpg",
            "/Photos/Mikit/Verpackung.jpg",
            "/Photos/Mikit/Social Media.jpg",
            "/Photos/Mikit/Ketteverpackt.jpg"
        ],
        imageNotes: [
            "Schick und Edel"
        ],
        defaultImage: "/Photos/Mikit/Idle.jpg",
        hoverImage: "/Photos/Mikit/Hovercard.jpg",
        pdfLabel: "Brandlook & Screendesign",
        pdfLink: "/PDFs/Mikit/Brand-Look.pdf"
    },
    {
        id: "Nudeiful",
        tags: ["Brand & Logo", "Social Media & KI Chatbots", "Webdesign", "Grafik & Print"],
        title: "Nudeiful",
        shortDescription: "Nordischer Minimalismus für nachhaltige Kosmetik",
        longDescription: "Weniger ist hier kein Kompromiss. Nudeiful steht für Lidschatten, die man nachfüllt statt wegwirft. Das Design denkt das konsequent zu Ende. Reduziert, klar, hochwertig. Inklusive Storyboard für einen YouTube-Spot, weil ein gutes Konzept mehr als eine Oberfläche braucht.",
        mainImage: "/Photos/Nudeiful/Hero.jpg",
        images: [
            "/Photos/Nudeiful/Oben.jpg",
            "/Photos/Nudeiful/Obenrechts.jpg",
            "/Photos/Nudeiful/Mitte Links.jpg",
            "/Photos/Nudeiful/Mitte.jpg",
            "/Photos/Nudeiful/Mitte rechts.jpg",
            "/Photos/Nudeiful/Web.jpg",
            "/Photos/Nudeiful/Web-shop.jpg"
        ],
        imageNotes: [
            "Wesentliche Verbesserung gegenüber dem Uni Prototypen von 2023, hihi"
        ],
        defaultImage: "/Photos/Nudeiful/Idle.jpg",
        hoverImage: "/Photos/Nudeiful/Hovercard.jpg",
        pdfLabel: "Brandlook & Screendesign",
        pdfLink: "/PDFs/Nudeiful/Brandlook_Screendesign.pdf"
    },
    {
        id: "Herzstachel",
        tags: ["Social Media & KI Chatbots", "Brand & Logo", "Webdesign"],
        title: "Herzstachel",
        shortDescription: "Branding für eine fiktive Igelzucht mit Herz",
        longDescription: "Igel sind kein Kinderkram. Das war mein Ausgangspunkt. Herzstachel züchtet Afrikanische Weißbauchigel ethisch und mit Sorgfalt. Das Branding sollte genau das ausstrahlen. Niedlich ohne niedlich zu sein. Mit Logo, Website und einem Newsletter, der werdende Igeleltern begleitet.",
        mainImage: "/Photos/Herz/Hero.jpg",
        images: [
            "/Photos/Herz/Obenl.jpg",
            "/Photos/Herz/Obenr.jpg",
            "/Photos/Herz/Mobil.jpg",
            "/Photos/Herz/Mitte.jpg",
            "/Photos/Herz/Websitelayout.jpg"
        ],
        imageNotes: [
            "",
            "So ein KI Schnuggi und der Igel auch :)"
        ],
        defaultImage: "/Photos/Herz/Idle.jpg",
        hoverImage: "/Photos/Herz/Hovercard.jpg",
        pdfLabel: "Brandlook",
        pdfLink: "/PDFs/Herz/Brand-Look.pdf"
    },
    {
        id: "Shake'ins",
        tags: ["Grafik & Print", "Brand & Logo", "Webdesign"],
        title: "Shake'ins",
        shortDescription: "Grunge-Identität für eine Newcomer Rockband",
        longDescription: "Jung, laut, unpoliert. Shake'ins lebt von genau dieser Energie und das Design auch. 90er und 2000er Grunge als visuelle Basis. Entstanden sind Logo, Website und erstes Merchandise. Für eine Band, die gerade anfängt aber schon genau weiß wie sie klingt.",
        mainImage: "/Photos/Shakeins/Hero.jpg",
        images: [
            "/Photos/Shakeins/obenl.jpg",
            "/Photos/Shakeins/obenr.jpg",
            "/Photos/Shakeins/Mobil.jpg",
            "/Photos/Shakeins/Mitte.jpg",
            "/Photos/Shakeins/Web.jpg"
        ],
        defaultImage: "/Photos/Shakeins/Idle.jpg",
        hoverImage: "/Photos/Shakeins/Hovercard.jpg",
        pdfLabel: "Brandlook & Screendesign",
        pdfLink: "/PDFs/Shakeins/Brandlook_Screendesign.pdf"
    },
    {
        id: "Martina",
        tags: ["Brand & Logo", "Webdesign", "Grafik & Print"],
        title: "MeVitality",
        link: "https://www.mevitality.de/",
        shortDescription: "Personal Branding für psychosoziale Beratung und Coaching",
        longDescription: "Martina Nußbaum berät Menschen in sensiblen Lebensphasen. Das Design durfte nicht laut sein. Es sollte Vertrauen schaffen, bevor das erste Gespräch stattfindet. Professionell und warm. Mit Logo, Website, SEO und Printausstattung, die das alles trägt.",
        // Path adjusted: static/Photos/... -> /Photos/...
        mainImage: "/Photos/Martina/Mainimage.jpg",
        defaultImage: "/Photos/Martina/Idle.jpg",
        hoverImage: "/Photos/Martina/Hovercard.jpg",
        images: [
            "/Photos/Martina/Martina-04.jpg",
            "/Photos/Martina/Martina-05.jpg",
            "/Photos/Martina/Martina-01.jpg",
            "/Photos/Martina/Martina-03.jpg",
            "/Photos/Martina/Martina-02.jpg"
        ],
        pdfLabel: "Brandlook",
        pdfLink: "/PDFs/Martina/Brand-Look.pdf"
    },
    {
        id: "Autohaus Heiss",
        tags: ["Webdesign"],
        title: "Autohaus Heiß",
        shortDescription: "Webdesign, UI/UX und Konzept für ein Autohaus mit Werkstatt und Automanager",
        longDescription: "Ein Autohaus ist mehr als der Schauraum. Verkauf, Werkstatt, Beratung und Karosserie müssen online genauso selbstverständlich zusammenfinden wie vor Ort. Für das Autohaus Heiß bin ich den ganzen Weg gegangen. Vom Konzept über das Wireframe und das Screendesign bis zur fertig befüllten Website mit angebundenem Automanager. Konsequent nach dem bestehenden Corporate Design gedacht. Entstanden bei © Werbezimmer.",
        mainImage: "/Photos/Autohaus Heiss/Mainimage.jpg",
        images: [
            "/Photos/Autohaus Heiss/AH-1.jpg",
            "/Photos/Autohaus Heiss/AH-2.jpg",
            "/Photos/Autohaus Heiss/AH-3.jpg",
            "/Photos/Autohaus Heiss/AH-4.jpg",
            "/Photos/Autohaus Heiss/AH-5.jpg"
        ],
        defaultImage: "/Photos/Autohaus Heiss/Idle.jpg",
        hoverImage: "/Photos/Autohaus Heiss/Hovercard.jpg"
    },
    {
        id: "KI Chatbots",
        tags: ["Social Media & KI Chatbots"],
        title: "KI Chatbots",
        shortDescription: "Aufsetzen, Einstellen und Warten von KI Chatbots für mehrere Werbezimmer Kunden",
        longDescription: "Ein guter Chatbot klingt nicht wie ein Chatbot. Ich setze die Bakehouse Assistenten auf, gebe ihnen Wissen, Tonalität und einen Namen und halte sie danach regelmäßig aktuell. Rohrbert bei Sailer, Brandit im Werbezimmer, Quelli bei Quellalpin, Ladi im Laderhof, Ladizia im Ladizium, die Rezeptionsmädels der Post Nauders, Ida bei Mein Edelweiss, Emil im Essigmanngut, Toni am Burgsee und ganz neu Angie im Hotel Angela, die gerade noch trainiert wird. Entstanden bei © Werbezimmer.",
        mainImage: "/Photos/KI Chatbots/Mainimage.jpg",
        images: [
            "/Photos/KI Chatbots/KI-01.jpg",
            "/Photos/KI Chatbots/KI-02.jpg"
        ],
        defaultImage: "/Photos/KI Chatbots/Idle.jpg",
        hoverImage: "/Photos/KI Chatbots/Hovercard.jpg"
    },


];

export const wipProjects: Project[] = [
    {
        id: "rhinestone-eyes",
        tags: ["Projects", "Musikvisualisierung"],
        title: "Rhinestone Eyes",
        shortDescription: "Interaktive Musikvisualisierung zu „Rhinestone Eyes“ von Gorillaz",
        longDescription: "Ein Auge öffnet sich. In der Iris glitzern dieselben Steine, die später vom Himmel fallen. Für meine interaktive Visualisierung von „Rhinestone Eyes“ habe ich aus dem Schliff eines Strasssteins eine ganze Bildwelt entwickelt. Der Gesang gibt den Wörtern ihren Einsatz, das Schlagzeug bringt die Facetten zum Pulsieren.",
        mainImage: "/Photos/Rhinestone Eyes/Main.jpg",
        // Videos (.mp4) erscheinen in der Galerie als Video, Vorschaubild: gleicher Name mit -Poster.jpg
        images: [
            "/Photos/Rhinestone Eyes/01.jpg",
            "/Photos/Rhinestone Eyes/02.jpg",
            "/Photos/Rhinestone Eyes/03.jpg",
            "/Photos/Rhinestone Eyes/Showreel.mp4",
            "/Photos/Rhinestone Eyes/05.jpg",
            "/Photos/Rhinestone Eyes/06.jpg",
            "/Photos/Rhinestone Eyes/07.jpg"
        ],
        defaultImage: "/Photos/Rhinestone Eyes/Idle.png",
        hoverImage: "/Photos/Rhinestone Eyes/Hover.png",
        projectButtonLabel: "Visualisierung abspielen",
        projectButtonLink: "/rhinestone-eyes/"
    },
    {
        id: "paint-it-black",
        tags: ["Projects", "Musikvisualisierung"],
        title: "Paint It, Black",
        shortDescription: "Interaktive Musikvisualisierung zu „Paint It, Black“ von The Rolling Stones",
        longDescription: "Eine rote Tür, ein zerspringendes Herz und ein Auge, das uns direkt ansieht. In meiner interaktiven Interpretation von „Paint It, Black“ geben die Schlagzeugakzente den Farbwechsel vor. Aus der Wellenform der Musik entstehen das Meer und die Kontur der Iris.",
        mainImage: "/Photos/Paint It Black/Main.jpg",
        images: [
            "/Photos/Paint It Black/01.jpg",
            "/Photos/Paint It Black/02.jpg",
            "/Photos/Paint It Black/03.jpg",
            "/Photos/Paint It Black/Showreel.mp4",
            "/Photos/Paint It Black/05.jpg",
            "/Photos/Paint It Black/06.jpg",
            "/Photos/Paint It Black/07.jpg"
        ],
        defaultImage: "/Photos/Paint It Black/Idle.png",
        hoverImage: "/Photos/Paint It Black/Hover.png",
        projectButtonLabel: "Visualisierung abspielen",
        projectButtonLink: "/paint-it-black/"
    },
    {
        id: "Edelmanns",
        tags: ["Projects", "Webdesign"],
        title: "Edelmanns Villa & Suites",
        shortDescription: "Rebranding und Relaunch der Website",
        longDescription: "Ein Haus mit Charakter braucht einen Auftritt mit Charakter. Für Edelmanns Villa & Suites entstand ein komplett neues Konzept für die Website. Neue Schriften, neue Farben, neuer Aufbau. Entstanden bei © Werbezimmer.",
        mainImage: "/Photos/Edelmanns/Mainimage.jpg",
        images: [
            "/Photos/Edelmanns/Edelmanns-1.jpg",
            "/Photos/Edelmanns/Edelmanns-2.jpg"
        ],
        defaultImage: "/Photos/Edelmanns/Idle.jpg",
        hoverImage: "/Photos/Edelmanns/Hovercard.jpg"
    },
    {
        id: "Sailer",
        inProgress: true,
        tags: ["Projects", "Webdesign"],
        title: "Sailer",
        shortDescription: "Relaunch mit Konzept, Wireframes, Webdesign und KI-Chatbot Rohrbert",
        longDescription: "Vieles bleibt vertraut und wirkt trotzdem völlig neu. Für Sailer wird der Relaunch von Grund auf gedacht. Vom Konzept über die Wireframes bis zum Webdesign, dazu die ersten vier Entwürfe. Mit dabei ist Rohrbert, der KI-Chatbot der Website. Entstanden bei © Werbezimmer. Mehr folgt.",
        mainImage: "/Photos/Sailer/sailer main.jpg",
        images: [
            "/Photos/Sailer/sailer 1.jpg",
            "/Photos/Sailer/sailer 2.png"
        ],
        defaultImage: "/Photos/Sailer/Idle sailer.png",
        hoverImage: "/Photos/Sailer/Hovercard sailer.png",
        pdfLabel: "Screendesign",
        pdfLink: "/PDFs/sailer/Screendesign.pdf",
        morePdfs: [{ label: "Erste Entwürfe", link: "/PDFs/sailer/Entwuerfe.pdf" }]
    },
    {
        id: "Dialps",
        tags: ["Projects", "Webdesign"],
        title: "Dialps",
        shortDescription: "Webdesign und Konzeption",
        longDescription: "Struktur zuerst, dann das Design. Für Dialps habe ich Konzeption und Webdesign übernommen. Entstanden bei © Werbezimmer.",
        mainImage: "/Photos/Dialps/Dialps main.jpg",
        images: [
            "/Photos/Dialps/Dialps 01.png",
            "/Photos/Dialps/Dialps 02.png"
        ],
        defaultImage: "/Photos/Dialps/Dialps idle.png",
        hoverImage: "/Photos/Dialps/Dialps hover.png",
        pdfLabel: "Screendesign-Entwurf",
        pdfLink: "/PDFs/Dialps/Screendesign-Entwurf.pdf"
    },
    {
        id: "SGG",
        tags: ["Projects", "Webdesign"],
        title: "SGG",
        shortDescription: "Konzept und High Fidelity Screendesign für den Relaunch",
        longDescription: "Für den Relaunch von SGG entstanden Konzept und High Fidelity Screendesign. Erst die Struktur, dann jedes Detail. Entstanden bei © Werbezimmer.",
        mainImage: "/Photos/SGG/SGG main.jpg",
        images: [
            "/Photos/SGG/SGG 3.jpg",
            "/Photos/SGG/SGG 4.jpg"
        ],
        defaultImage: "/Photos/SGG/SGG Idle.png",
        hoverImage: "/Photos/SGG/SGG Hovercard.png",
        pdfLabel: "Entwurf",
        pdfLink: "/PDFs/SGG/Entwurf.pdf"
    },
    {
        id: "LWL",
        tags: ["Projects", "Webdesign"],
        title: "LWL",
        shortDescription: "Konzept mit High Fidelity Screendesign für den Relaunch",
        longDescription: "Die Marke stellt sich neu auf und die Website zieht mit. Für den Relaunch von LWL entstanden Konzept und High Fidelity Screendesign. Entstanden bei © Werbezimmer.",
        mainImage: "/Photos/LWL/LWL main.jpg",
        images: [],
        defaultImage: "/Photos/LWL/LWL Idle.png",
        hoverImage: "/Photos/LWL/LWL Hovercard.png",
        pdfLabel: "Screendesign",
        pdfLink: "/PDFs/LWL/Screendesign.pdf"
    },
    {
        id: "TVB Anif",
        tags: ["Projects", "Webdesign"],
        title: "TVB Anif",
        shortDescription: "Konzeption, Wireframes und Screendesign der Übersichts- und Detailseiten",
        longDescription: "Aktivitäten, Unterkünfte, Veranstaltungen. Für den TVB Anif habe ich die drei Übersichtsseiten samt allen Detailseiten konzipiert, als Wireframes aufgebaut und im Screendesign umgesetzt. Struktur, die man nicht sieht, aber sofort merkt. Entstanden bei © Werbezimmer.",
        mainImage: "/Photos/TVB Anif/Anif main.jpg",
        images: [],
        defaultImage: "/Photos/TVB Anif/Anif Idle.png",
        hoverImage: "/Photos/TVB Anif/Anif Hovercard.png",
        pdfLabel: "Screens",
        pdfLink: "/PDFs/anif/Screens.pdf"
    },
    {
        id: "1000 Jahre Prutz",
        tags: ["Projects", "Webdesign"],
        title: "1000 Jahre Prutz",
        shortDescription: "Konzept und Screendesign",
        longDescription: "Tausend Jahre Geschichte wollen erzählt werden. Für das Jubiläum von Prutz entstanden Konzept und Screendesign. Entstanden bei © Werbezimmer.",
        mainImage: "/Photos/1000 Jahre Prutz/Prutz main.jpg",
        images: [
            "/Photos/1000 Jahre Prutz/Prutz 01.png",
            "/Photos/1000 Jahre Prutz/Prutz 02.jpg"
        ],
        defaultImage: "/Photos/1000 Jahre Prutz/Prutz Idle.png",
        hoverImage: "/Photos/1000 Jahre Prutz/Prutz Hovercard.png",
        pdfLabel: "Screendesign",
        pdfLink: "/PDFs/1000/Screendesign.pdf"
    },
    {
        id: "Alpin Camping",
        tags: ["Projects", "Webdesign"],
        title: "Alpin Camping Kaunertal",
        shortDescription: "Screendesign und Newsletter für ein alpines Camping-Areal",
        longDescription: "Vier Unterseiten, eine klare Struktur und ein Newsletter-System, das mitdenkt. Für das Alpin Camping Kaunertal habe ich Screendesign und Menüarchitektur gestaltet. Entstanden 2026 bei © Werbezimmer.",
        mainImage: "/Photos/Alpin Camping/Hero.jpg",
        images: [],
        imageNotes: [
            "Wer braucht schon ein Hotelzimmer, wenn man in der Natur Urlaub machen kann?"
        ],
        defaultImage: "/Photos/Alpin Camping/Card-Idle.jpg",
        hoverImage: "/Photos/Alpin Camping/Card-Hover.jpg"
    },
    {
        id: "Posh Beauty",
        tags: ["Projects", "Webdesign"],
        title: "Posh Beauty",
        link: "#",
        shortDescription: "High End Interface für den Beauty-Sektor",
        longDescription: "Schönheit auf dem Bildschirm braucht Präzision. Für Posh Beauty entstand ein Interface, das Exklusivität nicht behauptet sondern zeigt. Klar, elegant, ohne Kompromiss. Entstanden 2025 bei © Werbezimmer.",
        mainImage: "/Photos/Posh/Hero.jpg",
        images: [
        ],
        defaultImage: "/Photos/Posh/Idle.jpg",
        hoverImage: "/Photos/Posh/Hovercard.jpg"
    },
    {
        id: "Skischule Luis",
        tags: ["Projects", "Webdesign"],
        title: "Skischule Luis",
        link: "#",
        shortDescription: "Screendesign und UX für alpinen Wintersport",
        longDescription: "Wer in Tirol aufwächst, kennt das Gefühl. Skifahren soll leicht sein und das Buchen auch. Für die Skischule Luis habe ich ein Interface gestaltet, das genau das ermöglicht. Intuitive Nutzerführung, starke Bildsprache. Entstanden 2024 bei © Werbezimmer.",
        mainImage: "/Photos/SkiLuis/Hero.jpg",
        images: [
        ],
        defaultImage: "/Photos/SkiLuis/Idle.jpg",
        hoverImage: "/Photos/SkiLuis/Hovercard.jpg",
    },
    /* Derzeit ausgeblendet. Zum Reaktivieren einfach auskommentieren aufheben.
    {
        id: "M...",
        tags: ["Projects", "Webdesign", "Brand & Logo"],
        title: "M...",
        shortDescription: "Sneak Peak für ein alpines Hotelkonzept",
        longDescription: "Mehr verrate ich noch nicht. Ein exklusives alpines Hideaway bekommt ein komplett neues Erscheinungsbild. Moderne Tradition trifft digitale Sichtbarkeit. Details folgen.",
        mainImage: "/Photos/M/Web.jpg",
        images: [
        ],
        defaultImage: "/Photos/M/Idle.jpg",
        hoverImage: "/Photos/M/Hovercard.jpg",
    },
    {
        id: "KOS",
        tags: ["Projects", "Webdesign", "Brand & Logo"],
        title: "KOS",
        shortDescription: "Branding und Webdesign für ein fiktives Designhotel",
        longDescription: "KOS hat eine nordische Seele und Waldtiere im Herzen. Folklore-Illustrationen als Herzstück, radikal klares Layout als Gegenpol. Die Spannung zwischen beiden macht die Marke aus. Skandinavischer Minimalismus trifft lebendige Tradition.",
        mainImage: "/Photos/KOS/Hero.jpg",
        images: [
        ],
        defaultImage: "/Photos/KOS/Idle.jpg",
        hoverImage: "/Photos/KOS/Hovercard.jpg",
    },
    {
        id: "S...",
        tags: ["Projects", "Webdesign", "Brand & Logo", "Grafik & Print"],
        title: "S...",
        shortDescription: "Visuelles Redesign für ein alpines Jahresevent",
        longDescription: "Ein Event mit Geschichte bekommt ein neues Gesicht. Vom Logo über den digitalen Auftritt bis zur Print-Ausstattung vor Ort. Tradition und Eventkultur neu gedacht. Mehr kommt.",
        mainImage: "/Photos/S/Hero.jpg",
        images: [
        ],
        defaultImage: "/Photos/S/Idle.jpg",
        hoverImage: "/Photos/S/Hovercard.jpg",
    },
    */
    {
        id: "Bäckelar Wirt",
        tags: ["Projects", "Webdesign", "Brandi & Logo"],
        title: "Bäckelar Wirt",
        shortDescription: "Konzeptionelles Redesign für ein Tiroler Hotel",
        longDescription: "Das ist meine persönliche Vision für den Bäckelar Wirt. Ein Rebranding von Logo und Website, das zeigt wie ich mir die Marke vorstelle. Nicht beauftragt. Einfach gemacht, weil ich es wollte.",
        mainImage: "/Photos/Backelar/Hero.jpg",
        images: [
        ],
        defaultImage: "/Photos/Backelar/Idle.jpg",
        hoverImage: "/Photos/Backelar/Hovercard.jpg",
        pdfLabel: "Brandlook & Screendesign",
        pdfLink: "/PDFs/Backelar/Brandlook_Screendesign.pdf"
    },
];