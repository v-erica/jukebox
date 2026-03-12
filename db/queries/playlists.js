import db from "#db/client";

export async function createPlaylist({ name, description }) {
  const sql = `
        insert into playlists (name, description)
        values ($1, $2)
        returning *;
    `;

  const {
    rows: [playlist],
  } = await db.query(sql, [name, description]);
  return playlist;
}

export async function addTrackToPlaylist({ playlist_id, track_id }) {
  const sql = `
        insert into playlist_tracks (playlist_id,track_id)
        values ($1,$2)
        returning *;
    `;
  const {
    rows: [playlistTrack],
  } = await db.query(sql, [playlist_id, track_id]);
  return playlistTrack;
}

export async function getPlaylists() {
  const sql = `
        select *
        from playlists;
    `;

  const { rows: playlists } = await db.query(sql);
  return playlists;
}

export async function getPlaylist(id) {
  const sql = `
        select *
        from playlists
        where id = $1;
    `;

  const {
    rows: [playlist],
  } = await db.query(sql, [id]);
  return playlist;
}

export async function getPlaylistTracks(playlistId) {
  const sql = `
        select t.*
        from tracks t
        join playlist_tracks pt
        on t.id = pt.track_id
        where pt.playlist_id = $1;
    `;

  const { rows: tracks } = await db.query(sql, [playlistId]);
  return tracks;
}
