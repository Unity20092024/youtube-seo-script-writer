import React, { useMemo, useState } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import AIGridCardNode from "./AIGridCardNode";
import { Button } from "@/components/ui/button";
import { Bold, Italic, Sparkles } from "lucide-react";
import { LiquidLoading } from "@/components/ui/liquid-loader";

type Props = {
  initialContent?: string;
  onContentChange?: (html: string) => void;
};

export default function Editor({ initialContent = "", onContentChange }: Props) {
  const [generating, setGenerating] = useState(false);

  const editor = useEditor({
    extensions: [StarterKit.configure({}), AIGridCardNode],
    content: initialContent,
    editorProps: {
      attributes: {
        class:
          "prose prose-invert max-w-none min-h-[calc(100vh-300px)] focus:outline-none text-foreground",
      },
    },
    onUpdate: ({ editor }) => {
      onContentChange?.(editor.getHTML());
    },
  });

  const canBold = !!editor?.can().chain().focus().toggleBold().run();
  const canItalic = !!editor?.can().chain().focus().toggleItalic().run();

  const handleAIEdit = async () => {
    if (!editor) return;
    setGenerating(true);

    try {
      const prompt = editor.getText(); // Use plaintext as prompt
      const usedFreeHeader = localStorage.getItem("usedFree") === "true" ? "true" : "false";
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-used-free": usedFreeHeader,
        },
        body: JSON.stringify({ prompt }),
      });

      if (!res.ok || !res.body) {
        throw new Error("Generation failed");
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder("utf-8");
      let sseBuffer = "";
      let sectionBuffer = "";

      // Stream SSE lines like: "data: <text>"
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        sseBuffer += decoder.decode(value, { stream: true });

        // Split by blank lines (SSE delimiter)
        const events = sseBuffer.split("\n\n");
        sseBuffer = events.pop() || "";

        for (const evt of events) {
          const line = evt.trim();
          if (!line.startsWith("data:")) continue;
          const data = line.slice(5).trim();
          if (data === "[DONE]") {
            sseBuffer = "";
            break;
          }

          // Append content chunk, and when we detect logical breaks, insert as card
          sectionBuffer += data;

          // Split on double newlines to form sections
          const parts = sectionBuffer.split(/\n{2,}/);
          sectionBuffer = parts.pop() || "";

          for (const sec of parts) {
            const clean = sec.trim();
            if (!clean) continue;
            editor
              .chain()
              .focus()
              .insertContent({
                type: "ai_grid_card",
                content: [
                  {
                    type: "paragraph",
                    content: [{ type: "text", text: clean }],
                  },
                ],
              })
              .run();
          }
        }
      }

      // Flush any remaining text to a final card
      const remainder = sectionBuffer.trim();
      if (remainder) {
        editor
          .chain()
          .focus()
          .insertContent({
            type: "ai_grid_card",
            content: [
              {
                type: "paragraph",
                content: [{ type: "text", text: remainder }],
              },
            ],
          })
          .run();
      }

      // Mark free usage consumed
      if (localStorage.getItem("usedFree") !== "true") {
        localStorage.setItem("usedFree", "true");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="flex-1 overflow-y-auto bg-[hsl(var(--editor-bg))]">
      {/* Loader overlay */}
      <LiquidLoading show={generating} label="AI is writing your script..." />

      {/* Toolbar */}
      <div className="sticky top-0 z-40 bg-[hsl(var(--toolbar-bg))] border-b border-border px-4 py-2 flex items-center gap-1">
        <Button
          variant="ghost"
          size="sm"
          className="h-8 w-8 p-0 hover:bg-hover transition-smooth"
          onClick={() => editor?.chain().focus().toggleBold().run()}
          disabled={!canBold}
          title="Bold"
        >
          <Bold className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="h-8 w-8 p-0 hover:bg-hover transition-smooth"
          onClick={() => editor?.chain().focus().toggleItalic().run()}
          disabled={!canItalic}
          title="Italic"
        >
          <Italic className="h-4 w-4" />
        </Button>

        <div className="flex-1" />

        <Button
          variant="default"
          size="sm"
          className="h-8 gap-1"
          onClick={handleAIEdit}
          disabled={generating}
          title="AI Edit"
        >
          <Sparkles className="h-4 w-4" />
          <span className="text-xs">AI Edit</span>
        </Button>
      </div>

      {/* Editor */}
      <div className="py-8 px-4">
        <div className="max-w-[1000px] mx-auto rounded-xl border border-border bg-[hsl(var(--editor-surface))] p-4">
          <EditorContent editor={editor} />
        </div>
      </div>
    </div>
  );
}
