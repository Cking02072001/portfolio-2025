/**
 * Songs für die Kassette. Jeden Tag ist der nächste in der Liste dran.
 *
 * lines:  kommt aus einer Textdatei im Ordner "lyrics". Dort den Ausschnitt
 *         einfügen, eine Zeile pro Zeile. Leere Datei = kein Text.
 *         Wörter in *Sternchen* werden burgunder hervorgehoben.
 *         Liedtexte sind urheberrechtlich geschützt, vor dem Veröffentlichen
 *         die Nutzung klären.
 * start / end:  Abschnitt im Video in Sekunden (z. B. 3 Min 10 = 190).
 */
import blackParade from './lyrics/black-parade.txt?raw';

/** Eine Zeile pro Absatz. Mitkopierte Links wie [Text](https://...) werden zu reinem Text. */
const toLines = (raw: string) =>
    raw
        .split('\n')
        .map((line) => line.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').trim())
        .filter(Boolean);

export interface Song {
    title: string;
    artist: string;
    youtubeId: string;
    start?: number;
    end?: number;
    lines: string[];
}

export const songs: Song[] = [
    {
        title: 'Welcome to the Black Parade',
        artist: 'My Chemical Romance',
        youtubeId: 'RRKJiM9Njr8', // offizielles Video
        start: 212, // 3:32
        end: 245, // 4:05
        lines: toLines(blackParade)
    }
];
