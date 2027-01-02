import { useCallback, useEffect, useMemo, useState } from "react";
import DOMPurify from "dompurify";
import { BookOpen, FileText, LogOut, Plus, Search, X } from "lucide-react";

import { useAuth } from "../../contexts/AuthContext";
import {
  getNotes,
  createNote,
  updateNote,
  deleteNote,
} from "../../services/note.service";

import type { Note } from "../../types/note.types";
import NoteCard from "../../components/notes/NoteCard";
import NoteForm from "../../components/notes/NoteForm";

const DashboardPage = () => {
  const { user, logout } = useAuth();

  const [notes, setNotes] = useState<Note[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);

  const userName = user?.user_name ?? "User";
  const initials = userName
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const fetchNotes = useCallback(async () => {
    setIsLoading(true);
    setError("");

    try {
      const data = await getNotes();
      setNotes(data);
    } catch {
      setError("Unable to load notes. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchNotes();
  }, [fetchNotes]);

  const filteredNotes = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) return notes;

    return notes.filter((note) => {
      const plainContent = DOMPurify.sanitize(note.content, {
        ALLOWED_TAGS: [],
        ALLOWED_ATTR: [],
      });

      return `${note.title} ${plainContent}`.toLowerCase().includes(query);
    });
  }, [notes, searchQuery]);

  const handleCreate = async (payload: { title: string; content: string }) => {
    setIsSubmitting(true);

    try {
      const newNote = await createNote(payload);
      setNotes((previous) => [newNote, ...previous]);
      setIsFormOpen(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdate = async (payload: { title: string; content: string }) => {
    if (!editingNote) return;

    setIsSubmitting(true);

    try {
      const updatedNote = await updateNote(editingNote.note_id, payload);

      setNotes((previous) =>
        previous
          .map((note) =>
            note.note_id === updatedNote.note_id ? updatedNote : note,
          )
          .sort(
            (a, b) =>
              new Date(b.updated_at).getTime() -
              new Date(a.updated_at).getTime(),
          ),
      );

      setIsFormOpen(false);
      setEditingNote(null);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFormSubmit = async (payload: {
    title: string;
    content: string;
  }) => {
    if (editingNote) {
      await handleUpdate(payload);
    } else {
      await handleCreate(payload);
    }
  };

  const handleDelete = async (noteId: number) => {
    if (!window.confirm("Are you sure you want to delete this note?")) {
      return;
    }

    try {
      await deleteNote(noteId);

      setNotes((previous) =>
        previous.filter((note) => note.note_id !== noteId),
      );

      setError("");
    } catch {
      setError("Unable to delete this note. Please try again.");
    }
  };

  const openCreateForm = () => {
    setEditingNote(null);
    setIsFormOpen(true);
  };

  const openEditForm = (note: Note) => {
    setEditingNote(note);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    if (isSubmitting) return;

    setIsFormOpen(false);
    setEditingNote(null);
  };

  const handleLogout = async () => {
    try {
      await logout();
    } catch {
      setError("Unable to log out. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F7F3] text-[#252A27]">
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 flex-col bg-[#263B35] text-white lg:flex">
        <div className="flex h-20 items-center gap-3 border-b border-white/10 px-7">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
            <BookOpen size={21} />
          </div>

          <div>
            <h2 className="text-lg font-bold tracking-tight">Notes</h2>
            <p className="text-[11px] text-white/60">PERSONAL WORKSPACE</p>
          </div>
        </div>

        <div className="px-4 pt-8">
          <p className="mb-4 px-3 text-[11px] font-semibold tracking-[0.12em] text-white/45">
            WORKSPACE
          </p>

          <div className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/10 px-4 py-3.5 text-sm font-semibold">
            <FileText size={18} />
            <span>All notes</span>
            <span className="ml-auto rounded-md bg-white/15 px-2 py-0.5 text-xs">
              {notes.length}
            </span>
          </div>
        </div>

        <div className="mt-auto border-t border-white/10 p-5">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#547263] text-sm font-semibold">
              {initials}
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{userName}</p>
              <p className="text-xs text-white/55">Personal workspace</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-white/75 transition hover:bg-white/10 hover:text-white"
          >
            <LogOut size={18} />
            Sign out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Header */}
        <header className="sticky top-0 z-10 border-b border-[#E5E7E1] bg-[#F7F7F3]/95 backdrop-blur">
          <div className="flex h-18 items-center justify-between px-5 sm:px-8 lg:px-10">
            <div className="flex items-center gap-3 lg:hidden">
              <BookOpen size={22} className="text-[#263B35]" />
              <span className="font-bold text-[#263B35]">Notes</span>
            </div>

            <p className="hidden text-sm font-medium text-[#547263] lg:block">
              Your personal workspace
            </p>

            <div className="flex items-center gap-3">
              <span className="hidden text-sm font-medium text-[#4B554F] sm:block">
                {userName}
              </span>

              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#DDE7DF] text-sm font-semibold text-[#263B35]">
                {initials}
              </div>

              <button
                type="button"
                onClick={handleLogout}
                aria-label="Sign out"
                className="rounded-lg p-2 text-[#547263] transition hover:bg-[#E9EEE8] lg:hidden"
              >
                <LogOut size={19} />
              </button>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-[1600px] px-5 py-8 sm:px-8 sm:py-10 lg:px-10">
          {/* Page heading */}
          <section className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <p className="mb-2 text-xs font-bold tracking-[0.14em] text-[#547263]">
                YOUR WORKSPACE
              </p>

              <h1 className="text-3xl font-bold tracking-tight text-[#263B35] sm:text-4xl">
                All Notes
              </h1>

              <p className="mt-2 text-sm text-[#69736D] sm:text-base">
                Keep your thoughts, plans and ideas organized.
              </p>
            </div>

            <button
              type="button"
              onClick={openCreateForm}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#263B35] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#354F45] focus:outline-none focus:ring-2 focus:ring-[#547263] focus:ring-offset-2"
            >
              <Plus size={19} />
              New note
            </button>
          </section>

          {/* Statistics and search */}
          <section className="mb-8 grid grid-cols-1 gap-4 rounded-2xl border border-[#E1E4DD] bg-white p-5 shadow-sm sm:grid-cols-[180px_1fr] sm:items-center lg:grid-cols-[180px_1fr]">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF0E9] text-[#315747]">
                <FileText size={22} />
              </div>

              <div>
                <p className="text-2xl font-bold text-[#263B35]">
                  {notes.length}
                </p>
                <p className="text-xs font-medium text-[#737D76]">
                  {notes.length === 1 ? "Total note" : "Total notes"}
                </p>
              </div>
            </div>

            <div className="relative w-full">
              <Search
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#89938D]"
              />

              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search your notes..."
                aria-label="Search notes by title or content"
                className="w-full rounded-xl border border-[#DDE1DA] bg-[#FAFBF9] py-3.5 pl-11 pr-11 text-sm text-[#252A27] outline-none transition placeholder:text-[#929B94] focus:border-[#547263] focus:ring-2 focus:ring-[#547263]/15"
              />

              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#89938D] hover:bg-[#E9EEE8] hover:text-[#263B35]"
                >
                  <X size={17} />
                </button>
              )}
            </div>
          </section>

          {/* Errors */}
          {error && (
            <div
              role="alert"
              className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {error}

              <button
                type="button"
                onClick={() => void fetchNotes()}
                className="font-semibold underline"
              >
                Retry
              </button>
            </div>
          )}

          {/* Note form modal */}
          {isFormOpen && (
            <div
              className="fixed inset-0 z-30 flex items-center justify-center overflow-y-auto bg-[#15251F]/55 p-4 backdrop-blur-sm"
              role="presentation"
              onMouseDown={(event) => {
                if (event.target === event.currentTarget) closeForm();
              }}
            >
              <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="note-form-title"
                className="my-auto w-full max-w-3xl rounded-2xl border border-[#E5E7E1] bg-white p-5 shadow-2xl sm:p-7"
              >
                <div className="sr-only" id="note-form-title">
                  {editingNote ? "Edit note" : "Create note"}
                </div>

                <NoteForm
                  note={editingNote}
                  isSubmitting={isSubmitting}
                  onSubmit={handleFormSubmit}
                  onCancel={closeForm}
                />
              </div>
            </div>
          )}

          {/* Notes section */}
          {isLoading ? (
            <div className="rounded-2xl border border-[#E1E4DD] bg-white py-24 text-center text-sm text-[#737D76] shadow-sm">
              Loading your notes...
            </div>
          ) : filteredNotes.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#CBD3CA] bg-white px-6 py-20 text-center shadow-sm">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF0E9] text-[#547263]">
                <FileText size={25} />
              </div>

              <h2 className="mt-5 text-lg font-bold text-[#263B35]">
                {searchQuery ? "No matching notes" : "Your workspace is empty"}
              </h2>

              <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#737D76]">
                {searchQuery
                  ? "Try a different search term or clear your search."
                  : "Create your first note to keep important information in one place."}
              </p>

              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="mt-5 text-sm font-semibold text-[#315747] underline"
                >
                  Clear search
                </button>
              ) : (
                <button
                  type="button"
                  onClick={openCreateForm}
                  className="mt-5 rounded-xl bg-[#263B35] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#354F45]"
                >
                  Create your first note
                </button>
              )}
            </div>
          ) : (
            <>
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h2 className="text-base font-bold text-[#263B35]">
                    {searchQuery ? "Search results" : "Your notes"}
                  </h2>

                  <p className="mt-1 text-xs text-[#7B857E]">
                    {filteredNotes.length}{" "}
                    {filteredNotes.length === 1 ? "note" : "notes"} found
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {filteredNotes.map((note) => (
                  <NoteCard
                    key={note.note_id}
                    note={note}
                    onEdit={openEditForm}
                    onDelete={handleDelete}
                  />
                ))}
              </div>

              <div className="mt-7 border-t border-[#E1E4DD] pt-5">
                <p className="text-xs text-[#7B857E]">
                  Showing {filteredNotes.length} of {notes.length}{" "}
                  {notes.length === 1 ? "note" : "notes"}
                </p>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
};

export default DashboardPage;
