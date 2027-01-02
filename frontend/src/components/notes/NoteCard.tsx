import DOMPurify from "dompurify";
import { CalendarDays, Pencil, Trash2 } from "lucide-react";
import type { Note } from "../../types/note.types";

type NoteCardProps = {
  note: Note;
  onEdit: (note: Note) => void;
  onDelete: (noteId: number) => void;
};

const NoteCard = ({ note, onEdit, onDelete }: NoteCardProps) => {
  const formattedDate = new Date(note.updated_at).toLocaleDateString(
    undefined,
    {
      month: "short",
      day: "numeric",
      year: "numeric",
    },
  );

  const safeContent = DOMPurify.sanitize(note.content);

  return (
    <article className="flex min-h-55 flex-col rounded-2xl border border-[#DDE2D9] bg-white p-5 shadow-[0_2px_8px_rgba(38,59,53,0.07)] transition duration-200 hover:-translate-y-1 hover:border-[#B9C9BA] hover:shadow-[0_8px_24px_rgba(38,59,53,0.12)]">
      <div className="flex-1">
        <h3 className="mb-3 `wrap-break-word text-lg font-bold leading-snug text-[#263B35]">
          {note.title}
        </h3>

        <div
          className="note-preview wrap-break-word text-sm leading-6 text-[#59645D]"
          dangerouslySetInnerHTML={{ __html: safeContent }}
        />
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-[#E9ECE6] pt-4">
        <span className="flex items-center gap-2 text-xs font-medium text-[#737D76]">
          <CalendarDays size={15} className="text-[#547263]" />
          {formattedDate}
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onEdit(note)}
            aria-label={`Edit ${note.title}`}
            className="rounded-lg p-2 text-[#547263] transition hover:bg-[#EAF0E9] hover:text-[#263B35] focus:outline-none focus:ring-2 focus:ring-[#547263]/30"
          >
            <Pencil size={17} />
          </button>

          <button
            type="button"
            onClick={() => onDelete(note.note_id)}
            aria-label={`Delete ${note.title}`}
            className="rounded-lg p-2 text-[#9B6B67] transition hover:bg-[#FCECE9] hover:text-red-700 focus:outline-none focus:ring-2 focus:ring-red-200"
          >
            <Trash2 size={17} />
          </button>
        </div>
      </div>
    </article>
  );
};

export default NoteCard;
