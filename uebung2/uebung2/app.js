"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

const getTotalDuration = (songs) => {
    return songs.reduce((total, song) => total + song.duration, 0);
};
// Fehlerbehebung
const mySongs = [
    { title: "Song A", duration: 180 },
    // { title: "Song B", duration: "210" } //Fehler -> string und keine Zahl
    { title: "Song B", duration: 210 } 
];

const totalSeconds = getTotalDuration(mySongs);
console.log(`Gesamtdauer: ${totalSeconds} Sekunden`);
