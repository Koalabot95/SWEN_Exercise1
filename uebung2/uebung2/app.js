"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * Berechnet die Gesamtdauer der Playlist.
 * @param songs - Ein Array von Song-Objekten
 * @returns Die Gesamtdauer in Sekunden als Zahl
 */
const getTotalDuration = (songs) => {
    // TypeScript würde hier sofort meckern, wenn ein 'duration' Feld 
    // in 'songs' ein String wäre.
    return songs.reduce((total, song) => total + song.duration, 0);
};
// 2. Fehlerbehebung durch Typisierung
const mySongs = [
    { title: "Song A", duration: 180 },
    // { title: "Song B", duration: "210" } // TS-FEHLER: 'string' ist nicht 'number'
    { title: "Song B", duration: 210 } // Fix: Muss eine Zahl sein
];
// Beispiel-Aufruf
const totalSeconds = getTotalDuration(mySongs);
console.log(`Gesamtdauer: ${totalSeconds} Sekunden`);
// Output: 390 (korrekt!)
//# sourceMappingURL=app.js.map