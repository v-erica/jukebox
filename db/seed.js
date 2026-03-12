import db from "#db/client";
import { createTrack } from "./queries/tracks.js";
import { createPlaylist, addTrackToPlaylist } from "./queries/playlists.js";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  const tracks = [];
  const playlists = [];
  const playlist_track_pairs = [];
  const usedPairs = new Set();

  for (let i = 1; i <= 20; i++) {
    const track = await createTrack({
      name: `track${i}`,
      duration_ms: i * 10000,
    });
    tracks.push(track);
  }

  for (let i = 1; i <= 10; i++) {
    const playlist = await createPlaylist({
      name: `playlist${i}`,
      description: `This is a description ${i}`,
    });
    playlists.push(playlist);
  }

  while (playlist_track_pairs.length < 30) {
    const randomPlaylistIndex = Math.floor(Math.random() * playlists.length);
    const randomTrackIndex = Math.floor(Math.random() * tracks.length);

    const playlistId = playlists[randomPlaylistIndex].id;
    const trackId = tracks[randomTrackIndex].id;

    const pairKey = `${playlistId}-${trackId}`;
    if (usedPairs.has(pairKey)) continue;
    // to skip duplicates

    const playlistTrack = await addTrackToPlaylist({
      playlist_id: playlistId,
      track_id: trackId,
    });

    usedPairs.add(pairKey);
    playlist_track_pairs.push(playlistTrack);
  }
}
