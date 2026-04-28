// 1. Custom Type: Definiert exakt, wie ein Song aussehen muss
interface Song {
    title: string;
    duration: number; // Erzwingt strikt eine Zahl
}

const getTotalDuration = (songs: Song[]): number => {
    // TypeScript würde hier einen Error werfen, wenn ein 'duration' Feld 
    // in 'songs' ein String wäre.
    return songs.reduce((total: number, song: Song) => total + song.duration, 0);
};

// 2. Fehlerbehebung durch Typisierung
const mySongs: Song[] = [
    { title: "Song A", duration: 180 },
    // { title: "Song B", duration: "210" } // TS-FEHLER: 'string' ist nicht 'number'
    { title: "Song B", duration: 210 }    // Fix: Muss eine Zahl sein
];

// Beispiel-Aufruf
const totalSeconds = getTotalDuration(mySongs);
console.log(`Gesamtdauer: ${totalSeconds} Sekunden`);
