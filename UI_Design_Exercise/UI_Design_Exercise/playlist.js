"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const myPlaylist = [
    { id: 1, title: "Black Helicopters", artist: "NonPhixion", durationInSeconds: 247, genre: "Hip Hop" },
    { id: 2, title: "Cluster", artist: "Tantrum Desire", durationInSeconds: 200, genre: "Drum and Bass" },
    { id: 3, title: "Hand in Hand'", artist: "Beatsteaks", durationInSeconds: 169, genre: "Rock" },
    { id: 4, title: "Heliaktion", artist: "Poebel MC", durationInSeconds: 168, genre: "Deutsch Rap" },
];
// 2. Pure Functions
// Selects tracks by genre
const getTracksByGenre = (tracks, genre) => {
    return tracks.filter(track => track.genre === genre);
};
// Summarize total playlist duration
const getPlaylistDurationSummary = (tracks) => {
    const totalSeconds = tracks.reduce((acc, track) => acc + track.durationInSeconds, 0);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `Total Playtime: ${minutes}m ${seconds}s`;
};
// Example calls
// Example 1: Filtering for Deutsch Rap
const electronicTracks = getTracksByGenre(myPlaylist, 'Deutsch Rap');
console.log("Deutsch Rap Tracks:", electronicTracks);
// Example 2: Getting the total duration summary
const summary = getPlaylistDurationSummary(myPlaylist);
console.log(summary);
//# sourceMappingURL=playlist.js.map