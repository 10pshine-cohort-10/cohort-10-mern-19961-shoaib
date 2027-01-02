import { useEffect, useState, type FormEvent } from "react";
import DOMPurify from "dompurify";
import { X } from "lucide-react";
import type { Note } from "../../types/note.types";
import RichTextEditor from "./RichTextEditor";

type NoteFormProps = {
  note: Note | null;
  isSubmitting: boolean;
  onSubmit: (payload: { title: string; content: string }) => Promise<void>;
  onCancel: () => void;
};

const NoteForm = ({
  note,
  isSubmitting,
  onSubmit,
  onCancel,
}: NoteFormProps) => {
  const [title, setTitle] = useState(note?.title ?? "");
  const [content, setContent] = useState(note?.content ?? "");
  const [error, setError] = useState("");

  useEffect(() => {
    setTitle(note?.title ?? "");
    setContent(note?.content ?? "");
    setError("");
  }, [note]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const cleanTitle = title.trim();
    const cleanContent = DOMPurify.sanitize(content, {
      ALLOWED_TAGS: [],
      ALLOWED_ATTR: [],
    }).trim();

    if (!cleanTitle || !cleanContent) {
      setError("Please provide both a title and note content.");
      return;
    }

    if (cleanTitle.length > 255) {
      setError("Title cannot exceed 255 characters.");
      return;
    }

    try {
      setError("");
      await onSubmit({
        title: cleanTitle,
        content,
      });
    } catch {
      setError("Unable to save your note. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Form header */}
      <div className="flex items-start justify-between border-b border-[#EDF0EA] pb-5">
        <div>
          <p className="mb-1 text-[10px] font-semibold tracking-[0.16em] text-[#547263]">
            YOUR WORKSPACE
          </p>

          <h2 className="text-xl font-semibold tracking-tight text-[#263B35]">
            {note ? "Edit note" : "Create a note"}
          </h2>

          <p className="mt-1 text-sm text-[#818A82]">
            Write down your thoughts and ideas.
          </p>
        </div>

        <button
          type="button"
          onClick={onCancel}
          disabled={isSubmitting}
          aria-label="Close editor"
          className="rounded-lg p-2 text-[#89938B] transition hover:bg-[#EAF0EA] hover:text-[#263B35] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <X size={20} />
        </button>
      </div>

      {/* Note title */}
      <div>
        <label
          htmlFor="note-title"
          className="mb-2 block text-sm font-semibold text-[#37443C]"
        >
          Note title
        </label>

        <input
          id="note-title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          maxLength={255}
          required
          placeholder="Give your note a title"
          className="w-full rounded-xl border border-[#E2E6DF] bg-[#FAFBF8] px-4 py-3 text-sm text-[#252A27] outline-none transition placeholder:text-[#A0A79F] focus:border-[#547263] focus:bg-white focus:ring-2 focus:ring-[#547263]/10 disabled:opacity-60"
          disabled={isSubmitting}
        />

        <p className="mt-1.5 text-right text-xs text-[#9AA29B]">
          {title.length}/255
        </p>
      </div>

      {/* Rich text content */}
      <div>
        <label className="mb-2 block text-sm font-semibold text-[#37443C]">
          Content
        </label>

        <div className="overflow-hidden rounded-xl border border-[#E2E6DF] bg-white transition focus-within:border-[#547263] focus-within:ring-2 focus-within:ring-[#547263]/10">
          <RichTextEditor
            value={content}
            onChange={setContent}
            disabled={isSubmitting}
          />
        </div>
      </div>

      {/* Validation error */}
      {error && (
        <p
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {error}
        </p>
      )}

      {/* Form actions */}
      <div className="flex flex-wrap justify-end gap-3 border-t border-[#EDF0EA] pt-5">
        <button
          type="button"
          onClick={onCancel}
          disabled={isSubmitting}
          className="rounded-xl border border-[#DCE2DA] bg-white px-5 py-2.5 text-sm font-semibold text-[#58635B] transition hover:bg-[#F7F8F5] disabled:cursor-not-allowed disabled:opacity-50"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-xl bg-[#263B35] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#344E43] focus:outline-none focus:ring-2 focus:ring-[#547263] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting ? "Saving..." : note ? "Save changes" : "Create note"}
        </button>
      </div>
    </form>
  );
};

export default NoteForm;
