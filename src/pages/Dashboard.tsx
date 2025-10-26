import { useState } from "react";
import Editor from "@/components/editor/Editor";
import { Sidebar } from "@/components/sidebar/Sidebar";
import { AIChat } from "@/components/ai/AIChat";
import { StatusBar } from "@/components/editor/StatusBar";

const Dashboard = () => {
  const [content, setContent] = useState("");
  const [projectTitle, setProjectTitle] = useState("Untitled Script");
  const [seoKeyword, setSeoKeyword] = useState("");
  const [tone, setTone] = useState("Informative");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left Sidebar */}
      <Sidebar
        isOpen={isSidebarOpen}
        onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
        projectTitle={projectTitle}
        onProjectTitleChange={setProjectTitle}
        seoKeyword={seoKeyword}
        onSeoKeywordChange={setSeoKeyword}
        tone={tone}
        onToneChange={setTone}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* TipTap Editor with AI Edit + Grid Cards */}
        <Editor initialContent={content} onContentChange={setContent} />

        {/* Status Bar */}
        <StatusBar content={content} />
      </div>

      {/* Floating AI Chat */}
      <AIChat />
    </div>
  );
};

export default Dashboard;
