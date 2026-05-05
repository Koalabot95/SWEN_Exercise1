// Definiert wie ein Song aussehen muss
interface Song {
    title: string;
    duration: number; // Erzwingt Zahl
}

//Song erwartet genau diese Datentypen
const getTotalDuration = (songs: Song[]): number => {
    return songs.reduce((total: number, song: Song) => total + song.duration, 0);
};

// Fehlerbehebung
const mySongs: Song[] = [
    { title: "Song A", duration: 180 },
    //Fehler -> string und keine Zahl
    // { title: "Song B", duration: "210" } 
    { title: "Song B", duration: 210 } 
];

const totalSeconds = getTotalDuration(mySongs);
console.log(`Gesamtdauer: ${totalSeconds} Sekunden`);
