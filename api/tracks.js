import express from "express";
const router = express.Router();
export default router;

import { getTracks, getTrack } from "#db/queries/tracks";

router.get("/", async (req, res) => {
  const tracks = await getTracks();
  res.send(tracks);
});

router.param("id", async (req, res, next, id) => {
  const parsedId = Number(id);
  if (!Number.isInteger(parsedId)) {
    return res.status(400).send("Track ID must be a number.");
  }

  const track = await getTrack(parsedId);

  if (!track) return res.status(404).send("Track not found.");

  req.track = track;
  next();
});

router.get("/:id", (req, res) => {
  res.status(200).send(req.track);
});
