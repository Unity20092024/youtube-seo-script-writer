import { useRef, useEffect, useState } from "react";

interface EditorCanvasProps {
  content: string;
  onContentChange: (content: string) => void;
}

export const EditorCanvas = ({ content, onContentChange }: EditorCanvasProps) => {
  const editorRef = useRef<HTMLDivElement>(null);
  const [showPlaceholder, setShowPlaceholder] = useState(true);

  useEffect(() => {
    if (editorRef.current && !content) {
      editorRef.current.innerHTML = "";
    }
  }, [content]);

  const handleInput = () => {
    if (editorRef.current) {
      const text = editorRef.current.innerText;
      setShowPlaceholder(text.trim().length === 0);
      onContentChange(editorRef.current.innerHTML);
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const text = e.clipboardData.getData("text/plain");
    document.execCommand("insertText", false, text);
  };

  return (
    <div className="flex-1 overflow-y-auto bg-[hsl(var(--editor-bg))] py-8 px-4">
      <div className="max-w-[1000px] mx-auto">
        <div className="relative">
          {showPlaceholder && (
            <div className="absolute inset-0 pointer-events-none">
              <p className="text-[hsl(var(--ghost-text))] text-base">
                Start by typing your video title, or type '/' for AI commands...
              </p>
            </div>
          )}
          <div
            ref={editorRef}
            contentEditable
            onInput={handleInput}
            onPaste={handlePaste}
            className="min-h-[calc(100vh-300px)] focus:outline-none text-foreground"
            style={{
              fontSize: "16px",
              lineHeight: "1.75",
              fontFamily: "'Quicksand', sans-serif",
            }}
          />
        </div>
      </div>
    </div>
  );
};
