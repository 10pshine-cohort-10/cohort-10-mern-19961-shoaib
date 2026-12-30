import {
  findAllNotes,
  findNoteById,
  createNote,
  updateNote,
  deleteNote,
} from "../repositories/note.repository.js";
import AppError from "../utils/app-error.js";

const MAX_NOTE_ID = 2147483647;
const MAX_TITLE_LENGTH = 255;

export const getNotes = async (userId: number) => {
  return await findAllNotes(userId);
};

export const getNoteById = async (noteId: number, userId: number) => {
  if (!Number.isInteger(noteId) || noteId <= 0 || noteId > MAX_NOTE_ID) {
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
  const trimmedTitle = title.trim();

  if (trimmedTitle.includes("\0") || content.includes("\0")) {
    throw new AppError("Title and content cannot contain NUL characters.", 400);
  }

  if (!trimmedTitle || !content.trim()) {
    throw new AppError("Title and content are required!", 400);
  }

  if (Array.from(trimmedTitle).length > MAX_TITLE_LENGTH) {
    throw new AppError("Title cannot exceed 255 characters!", 400);
  }

  return await createNote(trimmedTitle, content, userId);
};

export const editNote = async (
  noteId: number,
  title: string,
  content: string,
  userId: number,
) => {
  if (!Number.isInteger(noteId) || noteId <= 0 || noteId > MAX_NOTE_ID) {
    throw new AppError("Invalid note ID!", 400);
  }

  const trimmedTitle = title.trim();

  if (trimmedTitle.includes("\0") || content.includes("\0")) {
    throw new AppError("Title and content cannot contain NUL characters.", 400);
  }

  if (!trimmedTitle || !content.trim()) {
    throw new AppError("Title and content are required!", 400);
  }

  if (Array.from(trimmedTitle).length > MAX_TITLE_LENGTH) {
    throw new AppError("Title cannot exceed 255 characters!", 400);
  }

  const note = await updateNote(noteId, trimmedTitle, content, userId);

  if (!note) {
    throw new AppError("Note not found!", 404);
  }

  return note;
};

export const removeNote = async (noteId: number, userId: number) => {
  if (!Number.isInteger(noteId) || noteId <= 0 || noteId > MAX_NOTE_ID) {
    throw new AppError("Invalid note ID!", 400);
  }

  const deleted = await deleteNote(noteId, userId);

  if (!deleted) {
    throw new AppError("Note not found!", 404);
  }
};
