import React from "react";
import { Node, mergeAttributes } from "@tiptap/core";
import { NodeViewWrapper, NodeViewContent, ReactNodeViewRenderer } from "@tiptap/react";
import DotCard from "@/components/ui/moving-dot-card";

type AIGridCardAttrs = {
  uid: string | null;
};

const AIGridCardView: React.FC<any> = (props) => {
  // props.node.attrs.uid available if needed
  return (
    <NodeViewWrapper as="div" data-type="ai-grid-card" className="my-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-[220px_1fr]">
        <div className="rounded-xl">
          <DotCard />
        </div>
        <div className="rounded-xl border border-border bg-card p-4">
          <div className="text-xs uppercase text-muted-foreground mb-2">AI Section</div>
          <div className="prose prose-invert max-w-none">
            <NodeViewContent as="div" />
          </div>
        </div>
      </div>
    </NodeViewWrapper>
  );
};

const AIGridCardNode = Node.create({
  name: "ai_grid_card",
  group: "block",
  content: "block*",
  draggable: true,
  selectable: true,

  addAttributes() {
    return {
      uid: {
        default: null,
        parseHTML: (el) => (el.getAttribute("data-uid") as string) ?? null,
        renderHTML: (attrs: AIGridCardAttrs) => {
          if (!attrs?.uid) return {};
          return { "data-uid": attrs.uid };
        },
      },
    };
  },

  parseHTML() {
    return [{ tag: 'div[data-type="ai-grid-card"]' }];
  },

  renderHTML({ HTMLAttributes }) {
    return ["div", mergeAttributes(HTMLAttributes, { "data-type": "ai-grid-card" }), 0];
  },

  addNodeView() {
    return ReactNodeViewRenderer(AIGridCardView);
  },
});

export default AIGridCardNode;
