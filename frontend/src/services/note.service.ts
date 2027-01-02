import api from "./api";
import type {
  Note,
  CreateNotePayload,
  UpdateNotePayload,
} from "../types/note.types";

type NotesResponse = {
  status: string;
  data: {
    notes: Note[];
  };
};

type NoteResponse = {
  status: string;
  data: {
    note: Note;
  };
};

export const getNotes = async (): Promise<Note[]> => {
  const response = await api.get<NotesResponse>("/notes");
  return response.data.data.notes;
};

export const getNote = async (noteId: number): Promise<Note> => {
  const response = await api.get<NoteResponse>(`/notes/${noteId}`);
  return response.data.data.note;
};

export const createNote = async (payload: CreateNotePayload): Promise<Note> => {
  const response = await api.post<NoteResponse>("/notes", payload);
  return response.data.data.note;
};

export const updateNote = async (
  noteId: number,
  payload: UpdateNotePayload,
): Promise<Note> => {
  const response = await api.put<NoteResponse>(`/notes/${noteId}`, payload);
  return response.data.data.note;
};

export const deleteNote = async (noteId: number): Promise<void> => {
  await api.delete(`/notes/${noteId}`);
};
