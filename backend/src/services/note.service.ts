import {
  findAllNotes,
  findNoteById,
  createNote,
  updateNote,
  deleteNote,
} from "../repositories/note.repository.js";
import AppError from "../utils/app-error.js";

export const getNotes = async (userId: number) => {
  return await findAllNotes(userId);
};

export const getNoteById = async (noteId: number, userId: number) => {
  if (!Number.isInteger(noteId) || noteId <= 0) {
    throw new AppError("Invalid note ID!", 400);
  }

  const note = await findNoteById(noteId, userId);

  if (!note) {
    throw new AppError("Note not found!", 404);
  }

  return note;
};

export const addNote = async (
  title: string,
  content: string,
  userId: number,
) => {
  if (!title.trim() || !content.trim()) {
    throw new AppError("Title and content are required!", 400);
  }

  return await createNote(title.trim(), content, userId);
};

export const editNote = async (
  noteId: number,
  title: string,
  content: string,
  userId: number,
) => {
  if (!Number.isInteger(noteId) || noteId <= 0) {
    throw new AppError("Invalid note ID!", 400);
  }

  if (!title.trim() || !content.trim()) {
    throw new AppError("Title and content are required!", 400);
  }

  const note = await updateNote(noteId, title.trim(), content, userId);

  if (!note) {
    throw new AppError("Note not found!", 404);
  }

  return note;
};

export const removeNote = async (noteId: number, userId: number) => {
  if (!Number.isInteger(noteId) || noteId <= 0) {
    throw new AppError("Invalid note ID!", 400);
  }

  const deleted = await deleteNote(noteId, userId);

  if (!deleted) {
    throw new AppError("Note not found!", 404);
  }
};
