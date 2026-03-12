import express from "express";
const app = express();
export default app;

import trackRouter from "#api/tracks";
import playlistRouter from "#api/playlists";

app.use(express.json());

app.use("/tracks", trackRouter);
app.use("/playlists", playlistRouter);

app.use((err, req, res, next) => {
  if (err.code === "23505") {
    return res.status(400).send(err.detail);
  }

  console.error(err);
  res.status(500).send("Uh-oh. Something went wrong.");
});
