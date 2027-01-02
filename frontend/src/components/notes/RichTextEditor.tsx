import { useEffect } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import Placeholder from "@tiptap/extension-placeholder";

import {
  Bold,
  Italic as ItalicIcon,
  Underline as UnderlineIcon,
  Strikethrough,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  Minus,
  Undo2,
  Redo2,
} from "lucide-react";

type RichTextEditorProps = {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
};

const RichTextEditor = ({
  value,
  onChange,
  disabled = false,
}: RichTextEditorProps) => {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        underline: false,
      }),
      Underline,
      Placeholder.configure({
        placeholder: "Start writing your thoughts...",
      }),
    ],
    content: value || "<p></p>",
    editable: !disabled,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

  useEffect(() => {
    if (editor && editor.getHTML() !== (value || "<p></p>")) {
      editor.commands.setContent(value || "<p></p>", {
        emitUpdate: false,
      });
    }
  }, [editor, value]);

  useEffect(() => {
    editor?.setEditable(!disabled);
  }, [editor, disabled]);

  if (!editor) return null;

  const toolbarButton = (
    label: string,
    active: boolean,
    action: () => void,
    Icon: typeof Bold,
  ) => (
    <button
      key={label}
      type="button"
      title={label}
      aria-label={label}
      disabled={disabled}
      onMouseDown={(event) => event.preventDefault()}
      onClick={action}
      className={`rounded-lg p-2 transition hover:bg-[#E8EEE8] disabled:cursor-not-allowed disabled:opacity-40 ${
        active
          ? "bg-[#DCE8DE] text-[#263B35]"
          : "text-[#64736A] hover:text-[#263B35]"
      }`}
    >
      <Icon size={17} />
    </button>
  );

  const divider = <span className="mx-1 h-6 w-px bg-[#DDE3DC]" />;

  return (
    <div className="overflow-hidden rounded-xl border border-[#DDE2D9] bg-white transition focus-within:border-[#547263] focus-within:ring-2 focus-within:ring-[#547263]/15">
      <div className="flex flex-wrap items-center gap-1 border-b border-[#E5E9E3] bg-[#F8FAF7] p-2">
        {toolbarButton(
          "Bold",
          editor.isActive("bold"),
          () => editor.chain().focus().toggleBold().run(),
          Bold,
        )}

        {toolbarButton(
          "Italic",
          editor.isActive("italic"),
          () => editor.chain().focus().toggleItalic().run(),
          ItalicIcon,
        )}

        {toolbarButton(
          "Underline",
          editor.isActive("underline"),
          () => editor.chain().focus().toggleUnderline().run(),
          UnderlineIcon,
        )}

        {toolbarButton(
          "Strikethrough",
          editor.isActive("strike"),
          () => editor.chain().focus().toggleStrike().run(),
          Strikethrough,
        )}

        {divider}

        {toolbarButton(
          "Heading 2",
          editor.isActive("heading", { level: 2 }),
          () => editor.chain().focus().toggleHeading({ level: 2 }).run(),
          Heading2,
        )}

        {toolbarButton(
          "Heading 3",
          editor.isActive("heading", { level: 3 }),
          () => editor.chain().focus().toggleHeading({ level: 3 }).run(),
          Heading3,
        )}

        {divider}

        {toolbarButton(
          "Bullet list",
          editor.isActive("bulletList"),
          () => editor.chain().focus().toggleBulletList().run(),
          List,
        )}

        {toolbarButton(
          "Numbered list",
          editor.isActive("orderedList"),
          () => editor.chain().focus().toggleOrderedList().run(),
          ListOrdered,
        )}

        {toolbarButton(
          "Blockquote",
          editor.isActive("blockquote"),
          () => editor.chain().focus().toggleBlockquote().run(),
          Quote,
        )}

        {toolbarButton(
          "Horizontal divider",
          false,
          () => editor.chain().focus().setHorizontalRule().run(),
          Minus,
        )}

        {divider}

        {toolbarButton(
          "Undo",
          false,
          () => editor.chain().focus().undo().run(),
          Undo2,
        )}

        {toolbarButton(
          "Redo",
          false,
          () => editor.chain().focus().redo().run(),
          Redo2,
        )}
      </div>

      <EditorContent
        editor={editor}
        className="rich-editor min-h-64 px-4 py-3"
      />
    </div>
  );
};

export default RichTextEditor;
