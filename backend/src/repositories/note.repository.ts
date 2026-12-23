import pool from "../config/database.js";

export const findAllNotes = async (userId: number) => {
  const result = await pool.query(
    `SELECT note_id, title, content, created_at, updated_at
     FROM notes
     WHERE user_id = $1
     ORDER BY updated_at DESC`,
    [userId],
  );

  return result.rows;
};

export const findNoteById = async (noteId: number, userId: number) => {
  const result = await pool.query(
    `SELECT note_id, title, content, created_at, updated_at
     FROM notes
     WHERE note_id = $1 AND user_id = $2`,
    [noteId, userId],
  );

  return result.rows[0] ?? null;
};

export const createNote = async (
  title: string,
  content: string,
  userId: number,
) => {
  const result = await pool.query(
    `INSERT INTO notes (title, content, user_id)
     VALUES ($1, $2, $3)
     RETURNING note_id, title, content, created_at, updated_at`,
    [title, content, userId],
  );

  return result.rows[0];
};

export const updateNote = async (
  noteId: number,
  title: string,
  content: string,
  userId: number,
) => {
  const result = await pool.query(
    `UPDATE notes
     SET title = $1, content = $2
     WHERE note_id = $3 AND user_id = $4
     RETURNING note_id, title, content, created_at, updated_at`,
    [title, content, noteId, userId],
  );

  return result.rows[0] ?? null;
};

export const deleteNote = async (noteId: number, userId: number) => {
  const result = await pool.query(
    `DELETE FROM notes
     WHERE note_id = $1 AND user_id = $2
     RETURNING note_id`,
    [noteId, userId],
  );

  return result.rowCount !== null && result.rowCount > 0;
};
