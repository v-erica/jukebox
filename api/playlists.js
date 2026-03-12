import express from "express";
const router = express.Router();
export default router;

import {
  getPlaylists,
  createPlaylist,
  getPlaylist,
  getPlaylistTracks,
  addTrackToPlaylist,
} from "#db/queries/playlists";
import { getTrack } from "#db/queries/tracks";

router.get("/", async (req, res) => {
  const playlists = await getPlaylists();
  res.send(playlists);
});

router.post("/", async (req, res) => {
  if (!req.body) return res.status(400).send("Request body not provided.");

  const { name, description } = req.body;

  if (!name || !description)
    return res
      .status(400)
      .send("Missing required field(s) (name, description)");

  const playlist = await createPlaylist({
    name,
    description,
  });
  res.status(201).send(playlist);
});

router.param("id", async (req, res, next, id) => {
  const parsedId = Number(id);
  if (!Number.isInteger(parsedId)) {
    return res.status(400).send("Playlist ID must be a number.");
  }

  const playlist = await getPlaylist(parsedId);

  if (!playlist) return res.status(404).send("Playlist not found.");

  req.playlist = playlist;
  next();
});

router.get("/:id", (req, res) => {
  res.send(req.playlist);
});

router.post("/:id/tracks", async (req, res) => {
  if (!req.body) return res.status(400).send("Request body not provided.");

  const { trackId } = req.body;

  if (trackId === undefined)
    return res.status(400).send("Missing required field (trackId)");

  const parsedTrackId = Number(trackId);
  if (!Number.isInteger(parsedTrackId)) {
    return res.status(400).send("trackId must be a number.");
  }

  const trackExists = await getTrack(parsedTrackId);
  if (!trackExists) {
    return res.status(400).send("Track not found.");
  }

  const track = await addTrackToPlaylist({
    playlist_id: req.playlist.id,
    track_id: parsedTrackId,
  });

  res.status(201).send(track);
});

router.get("/:id/tracks", async (req, res) => {
  const tracks = await getPlaylistTracks(req.playlist.id);

  res.send(tracks);
});
