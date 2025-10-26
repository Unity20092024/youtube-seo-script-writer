import { useMemo } from "react";
import { Clock, Type } from "lucide-react";

interface StatusBarProps {
  content: string;
}

export const StatusBar = ({ content }: StatusBarProps) => {
  const wordCount = useMemo(() => {
    const text = content.replace(/<[^>]*>/g, "").trim();
    return text ? text.split(/\s+/).length : 0;
  }, [content]);

  const readTime = useMemo(() => {
    const wordsPerMinute = 200;
    const minutes = Math.ceil(wordCount / wordsPerMinute);
    return minutes || 1;
  }, [wordCount]);

  return (
    <div className="sticky bottom-0 bg-[hsl(var(--toolbar-bg))] border-t border-border px-6 py-2">
      <div className="flex items-center gap-6 text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
          <Type className="h-3 w-3" />
          <span>{wordCount} words</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="h-3 w-3" />
          <span>{readTime} min read</span>
        </div>
      </div>
    </div>
  );
};
