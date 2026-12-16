/**
 * Songs für die Kassette. Jeden Tag um Mitternacht ist der nächste in der Liste
 * dran, nach dem letzten geht es wieder von vorne los. Gezählt wird ab firstDay.
 * Songs mit "dates" laufen nur an diesen Tagen (jedes Jahr), der Wechsel macht
 * an diesen Tagen Pause.
 *
 * start / end:  Abschnitt im Video in Sekunden (z. B. 3 Min 10 = 190).
 */
export interface Song {
    title: string;
    artist: string;
    youtubeId: string;
    /** Nur an diesen Tagen ('MM-TT'), nicht im täglichen Wechsel */
    dates?: string[];
    start?: number;
    end?: number;
}

/** An diesem Tag läuft der erste Song der Liste. */
export const firstDay = '2026-11-28';

export const songs: Song[] = [
    {
        title: 'Welcome to the Black Parade',
        artist: 'My Chemical Romance',
        youtubeId: 'RRKJiM9Njr8', // offizielles Video
        start: 212, // 3:32
        end: 245 // 4:05
    },
    {
        title: 'Join Me in Death',
        artist: 'HIM',
        youtubeId: '1V4AscLidWg', // offizielles Video (HIMVEVO)
        start: 93, // 1:33
        end: 146 // 2:26
    },
    {
        title: 'Rhinestone Eyes',
        artist: 'Gorillaz',
        youtubeId: 'yYDmaexVHic', // offizielles Video (Storyboard Film)
        start: 134, // 2:14
        end: 197 // 3:17
    },
    {
        title: 'House of Memories',
        artist: 'Panic! At The Disco',
        youtubeId: 'ZG8ehmhLWGs', // vom Kanal der Band (Album Version)
        start: 130, // 2:10
        end: 192 // 3:12
    },
    {
        title: 'i like the way you kiss me',
        artist: 'Artemas',
        youtubeId: 'ecyKfK8HQRE',
        start: 92, // 1:32
        end: 151 // 2:31
    },
    {
        title: 'Teeth',
        artist: '5 Seconds of Summer',
        youtubeId: 'JWeJHN5P-E8',
        start: 142, // 2:22
        end: 183 // 3:03
    },
    {
        title: 'Night Changes',
        artist: 'One Direction',
        youtubeId: 'syFZfO_wfMQ',
        start: 175, // 2:55
        end: 239 // 3:59
    },
    {
        title: 'Let Down',
        artist: 'Radiohead',
        youtubeId: 'gJnvY4lVR1Y', // Fan-Upload, nicht vom Kanal der Band
        start: 231, // 3:51
        end: 280 // 4:40
    },
    {
        title: 'National Park (Pokémon HGSS)',
        artist: 'Go Ichinose',
        youtubeId: '-UA0PYvNHEM' // ganzes Stück, Fan-Upload
    },
    {
        title: 'This December',
        artist: 'Ricky Montgomery',
        youtubeId: 'FpIsc2N0CNw',
        dates: ['12-01', '12-10', '12-17', '12-26'], // Monat-Tag
        start: 96, // 1:36
        end: 150 // 2:30
    },
    {
        title: 'Paint It Black',
        artist: 'The Rolling Stones',
        youtubeId: 'O4irXQhgMqg', // offizielles Lyric Video (ABKCOVEVO)
        start: 62, // 1:02
        end: 86 // 1:26
    }
];
