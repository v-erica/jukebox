import db from "#db/client";

export async function createTrack({ name, duration_ms }) {
  const sql = `
        insert into tracks (name, duration_ms)
        values ($1, $2)
        returning *;
    `;

  const {
    rows: [track],
  } = await db.query(sql, [name, duration_ms]);
  return track;
}

export async function getTracks() {
  const sql = `
        select *
        from tracks;
    `;

  const { rows: tracks } = await db.query(sql);
  return tracks;
}

export async function getTrack(id) {
  const sql = `
        select *
        from tracks
        where id = $1;
    `;

  const {
    rows: [track],
  } = await db.query(sql, [id]);
  return track;
}
