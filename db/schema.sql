DROP TABLE IF EXISTS playlist_tracks;
DROP TABLE IF EXISTS tracks;
DROP TABLE IF EXISTS playlists;

CREATE TABLE playlists (
    id serial primary key,
    name text not null,
    description text not null
);

CREATE TABLE tracks (
    id serial primary key,
    name text not null,
    duration_ms int not null
);

CREATE TABLE playlist_tracks (
    id serial primary key,
    playlist_id int not null references playlists(id) on delete cascade,
    track_id int not null references tracks(id) on delete cascade,
    unique (playlist_id, track_id)
);
