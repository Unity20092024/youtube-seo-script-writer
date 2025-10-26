import {
  Bold,
  Italic,
  Underline,
  Strikethrough,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  List,
  ListOrdered,
  CheckSquare,
  Quote,
  Code,
  Indent,
  Outdent,
  Minus,
  Link2,
  Table,
  Image,
  Video,
  Smile,
  Clock,
  Sparkles,
  Wand2,
  Maximize2,
  FileText,
  Copy,
  Download,
  Check,
  Palette,
  Highlighter,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { toast } from "sonner";

interface EditorToolbarProps {
  content: string;
}

export const EditorToolbar = ({ content }: EditorToolbarProps) => {
  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    toast.success("Copied to clipboard!");
  };

  const handleDownload = (format: string) => {
    toast.success(`Downloading as ${format}...`);
  };

  const ToolbarButton = ({
    icon: Icon,
    label,
    onClick,
  }: {
    icon: any;
    label: string;
    onClick?: () => void;
  }) => (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="h-8 w-8 p-0 hover:bg-hover transition-smooth"
          onClick={onClick}
        >
          <Icon className="h-4 w-4" />
        </Button>
      </TooltipTrigger>
      <TooltipContent side="bottom">
        <p className="text-xs">{label}</p>
      </TooltipContent>
    </Tooltip>
  );

  return (
    <div className="sticky top-0 z-50 bg-[hsl(var(--toolbar-bg))] border-b border-border px-4 py-2">
      <div className="flex items-center gap-1 flex-wrap">
        {/* Group 1: Text Formatting */}
        <div className="flex items-center gap-1">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="h-8 gap-1 hover:bg-hover transition-smooth">
                <span className="text-sm">Paragraph</span>
                <ChevronDown className="h-3 w-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-popover">
              <DropdownMenuItem>Paragraph</DropdownMenuItem>
              <DropdownMenuItem>Heading 1</DropdownMenuItem>
              <DropdownMenuItem>Heading 2</DropdownMenuItem>
              <DropdownMenuItem>Heading 3</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <ToolbarButton icon={Bold} label="Bold (Ctrl+B)" />
          <ToolbarButton icon={Italic} label="Italic (Ctrl+I)" />
          <ToolbarButton icon={Underline} label="Underline (Ctrl+U)" />
          <ToolbarButton icon={Strikethrough} label="Strikethrough" />
          <ToolbarButton icon={Palette} label="Text Color" />
          <ToolbarButton icon={Highlighter} label="Highlight" />
        </div>

        <Separator orientation="vertical" className="h-6 mx-1" />

        {/* Group 2: Paragraph & Lists */}
        <div className="flex items-center gap-1">
          <ToolbarButton icon={AlignLeft} label="Align Left" />
          <ToolbarButton icon={AlignCenter} label="Align Center" />
          <ToolbarButton icon={AlignRight} label="Align Right" />
          <ToolbarButton icon={AlignJustify} label="Justify" />
          <ToolbarButton icon={List} label="Bullet List" />
          <ToolbarButton icon={ListOrdered} label="Numbered List" />
          <ToolbarButton icon={CheckSquare} label="Checklist" />
          <ToolbarButton icon={Quote} label="Blockquote" />
          <ToolbarButton icon={Code} label="Code Block" />
          <ToolbarButton icon={Indent} label="Indent" />
          <ToolbarButton icon={Outdent} label="Outdent" />
          <ToolbarButton icon={Minus} label="Divider" />
        </div>

        <Separator orientation="vertical" className="h-6 mx-1" />

        {/* Group 3: Insert Elements */}
        <div className="flex items-center gap-1">
          <ToolbarButton icon={Link2} label="Insert Link" />
          <ToolbarButton icon={Table} label="Insert Table" />
          <ToolbarButton icon={Image} label="Insert Image" />
          <ToolbarButton icon={Video} label="Insert Video" />
          <ToolbarButton icon={Smile} label="Insert Emoji" />
          <ToolbarButton icon={Clock} label="YouTube Timestamp" />
        </div>

        <Separator orientation="vertical" className="h-6 mx-1" />

        {/* Group 4: AI Actions */}
        <div className="flex items-center gap-1">
          <ToolbarButton icon={Sparkles} label="AI Write" />
          <ToolbarButton icon={Wand2} label="Improve Writing" />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="h-8 gap-1 hover:bg-hover transition-smooth">
                <Wand2 className="h-4 w-4" />
                <span className="text-xs">Tone</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-popover">
              <DropdownMenuItem>Casual</DropdownMenuItem>
              <DropdownMenuItem>Professional</DropdownMenuItem>
              <DropdownMenuItem>Witty</DropdownMenuItem>
              <DropdownMenuItem>Informative</DropdownMenuItem>
              <DropdownMenuItem>Entertaining</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <ToolbarButton icon={Maximize2} label="Expand" />
          <ToolbarButton icon={FileText} label="Summarize" />
        </div>

        <div className="flex-1" />

        {/* Group 5: Document Actions */}
        <div className="flex items-center gap-1">
          <span className="text-xs text-muted-foreground flex items-center gap-1 mr-2">
            <Check className="h-3 w-3" />
            Saved
          </span>
          <ToolbarButton icon={Copy} label="Copy to Clipboard" onClick={handleCopy} />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="h-8 gap-1 hover:bg-hover transition-smooth">
                <Download className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-popover">
              <DropdownMenuItem onClick={() => handleDownload("PDF")}>
                Download as PDF
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleDownload("Word")}>
                Download as Word (.docx)
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  );
};
