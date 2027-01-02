export type Note = {
  note_id: number;
  title: string;
  content: string;
  created_at: string;
  updated_at: string;
};

export type CreateNotePayload = {
  title: string;
  content: string;
};

export type UpdateNotePayload = {
  title: string;
  content: string;
};
