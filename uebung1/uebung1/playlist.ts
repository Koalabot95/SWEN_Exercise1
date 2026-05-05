// 1. Data Model (interface more readable, type more flexibel (supports tuples & mapped types))
//Tuples -> Array with fixed length and types for each position
//Mapped Types -> creates new types while iterating over existing types & transforms them
interface Track {
    id: number;
    title: string;
    artist: string;
    durationInSeconds: number;
    genre: 'Hip Hop' | 'Drum and Bass' | 'Rock' | 'Deutsch Rap';
}

const myPlaylist: Track[] = [
    { id: 1, title: "Black Helicopters", artist: "NonPhixion", durationInSeconds: 247, genre: "Hip Hop" },
    { id: 2, title: "Cluster", artist: "Tantrum Desire", durationInSeconds: 200, genre: "Drum and Bass" },
    { id: 3, title: "Hand in Hand'", artist: "Beatsteaks", durationInSeconds: 169, genre: "Rock" },
    { id: 4, title: "Heliaktion", artist: "Poebel MC", durationInSeconds: 168, genre: "Deutsch Rap" },
];

// 2. Pure Functions - Functions that return always the same with the same input. They produce no changes on other variables.
// Selects tracks by genre - filter creates a new list
const getTracksByGenre = (tracks: Track[], genre: Track['genre']): Track[] => {
    return tracks.filter(track => track.genre === genre);
};

// Summarize total playlist duration
const getPlaylistDurationSummary = (tracks: Track[]): string => {
    const totalSeconds = tracks.reduce((acc, track) => acc + track.durationInSeconds, 0);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `Total Playtime: ${minutes}m ${seconds}s`;
};


// Example 1: Filtering for Deutsch Rap
const germanRapTracks = getTracksByGenre(myPlaylist, 'Deutsch Rap');
console.log("Deutsch Rap Tracks:", germanRapTracks);

// Example 2: Getting the total duration summary
const summary = getPlaylistDurationSummary(myPlaylist);
console.log(summary);
