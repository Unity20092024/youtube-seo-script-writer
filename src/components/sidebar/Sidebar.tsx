import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  FileText,
  Sparkles,
  Tag,
  Mic,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  projectTitle: string;
  onProjectTitleChange: (title: string) => void;
  seoKeyword: string;
  onSeoKeywordChange: (keyword: string) => void;
  tone: string;
  onToneChange: (tone: string) => void;
}

const scriptTemplates = [
  { id: 1, name: "Introduction Hook", icon: FileText },
  { id: 2, name: "Product Review", icon: FileText },
  { id: 3, name: "Tutorial Script", icon: FileText },
  { id: 4, name: "Vlog Format", icon: FileText },
  { id: 5, name: "Listicle Video", icon: FileText },
];

export const Sidebar = ({
  isOpen,
  onToggle,
  projectTitle,
  onProjectTitleChange,
  seoKeyword,
  onSeoKeywordChange,
  tone,
  onToneChange,
}: SidebarProps) => {
  const handleGenerateScript = () => {
    toast.success("AI script generation started!");
  };

  const handleTemplateClick = (templateName: string) => {
    toast.info(`Loading ${templateName} template...`);
  };

  return (
    <div
      className={`relative bg-[hsl(var(--sidebar-background))] border-r border-sidebar-border transition-all duration-300 ${
        isOpen ? "w-80" : "w-14"
      }`}
    >
      {/* Toggle Button */}
      <Button
        variant="ghost"
        size="sm"
        onClick={onToggle}
        className="absolute -right-3 top-4 z-10 h-6 w-6 rounded-full bg-card border border-border p-0 hover:bg-hover transition-smooth shadow-md"
      >
        {isOpen ? (
          <ChevronLeft className="h-4 w-4" />
        ) : (
          <ChevronRight className="h-4 w-4" />
        )}
      </Button>

      {/* Sidebar Content */}
      <div className="p-4 space-y-6 overflow-y-auto h-screen">
        {isOpen ? (
          <>
            {/* Logo/Brand */}
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center shadow-glow">
                <FileText className="h-5 w-5 text-white" />
              </div>
              <h1 className="text-lg font-semibold">Script Writer</h1>
            </div>

            {/* Project Title */}
            <div className="space-y-2">
              <Label htmlFor="project-title" className="text-xs text-muted-foreground">
                Video Title
              </Label>
              <Input
                id="project-title"
                value={projectTitle}
                onChange={(e) => onProjectTitleChange(e.target.value)}
                placeholder="Enter your video title..."
                className="bg-card border-border focus:border-primary transition-smooth"
              />
            </div>

            {/* SEO Keyword */}
            <div className="space-y-2">
              <Label htmlFor="seo-keyword" className="text-xs text-muted-foreground flex items-center gap-1">
                <Tag className="h-3 w-3" />
                Target SEO Keyword
              </Label>
              <Input
                id="seo-keyword"
                value={seoKeyword}
                onChange={(e) => onSeoKeywordChange(e.target.value)}
                placeholder="e.g., YouTube SEO tips"
                className="bg-card border-border focus:border-primary transition-smooth"
              />
            </div>

            {/* AI Tone */}
            <div className="space-y-2">
              <Label htmlFor="tone" className="text-xs text-muted-foreground flex items-center gap-1">
                <Mic className="h-3 w-3" />
                AI Tone of Voice
              </Label>
              <Select value={tone} onValueChange={onToneChange}>
                <SelectTrigger className="bg-card border-border">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-popover">
                  <SelectItem value="Informative">Informative</SelectItem>
                  <SelectItem value="Entertaining">Entertaining</SelectItem>
                  <SelectItem value="Persuasive">Persuasive</SelectItem>
                  <SelectItem value="Casual">Casual</SelectItem>
                  <SelectItem value="Professional">Professional</SelectItem>
                  <SelectItem value="Witty">Witty</SelectItem>
                  <SelectItem value="Educational">Educational</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Generate Button */}
            <Button
              onClick={handleGenerateScript}
              className="w-full gradient-primary hover:opacity-90 transition-smooth shadow-glow"
            >
              <Sparkles className="h-4 w-4 mr-2" />
              Generate Full Script
            </Button>

            <Separator className="bg-border" />

            {/* Script Templates */}
            <div className="space-y-3">
              <Label className="text-xs text-muted-foreground">
                Script Templates
              </Label>
              <div className="space-y-2">
                {scriptTemplates.map((template) => (
                  <Card
                    key={template.id}
                    className="p-3 cursor-pointer hover:bg-hover transition-smooth border-border bg-card"
                    onClick={() => handleTemplateClick(template.name)}
                  >
                    <div className="flex items-center gap-2">
                      <template.icon className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{template.name}</span>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </>
        ) : (
          // Collapsed view - icons only
          <div className="flex flex-col items-center gap-4 pt-2">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center shadow-glow">
              <FileText className="h-5 w-5 text-white" />
            </div>
            <Separator className="bg-border w-8" />
            {scriptTemplates.map((template) => (
              <Button
                key={template.id}
                variant="ghost"
                size="sm"
                className="h-8 w-8 p-0"
                onClick={() => handleTemplateClick(template.name)}
              >
                <template.icon className="h-4 w-4" />
              </Button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
