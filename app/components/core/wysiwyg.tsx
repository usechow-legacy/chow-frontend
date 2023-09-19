import { $getSelection, $isRangeSelection } from "lexical";
import { LexicalComposer } from "@lexical/react/LexicalComposer";
import { RichTextPlugin } from "@lexical/react/LexicalRichTextPlugin";
import { ContentEditable } from "@lexical/react/LexicalContentEditable";
import { HistoryPlugin } from "@lexical/react/LexicalHistoryPlugin";
import LexicalErrorBoundary from "@lexical/react/LexicalErrorBoundary";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { HeadingNode, $createHeadingNode } from "@lexical/rich-text";
import { Label } from "./label";
import Help from "./help";
import { $setBlocksType } from "@lexical/selection";
import { ListPlugin } from "@lexical/react/LexicalListPlugin";
import {
  INSERT_ORDERED_LIST_COMMAND,
  INSERT_UNORDERED_LIST_COMMAND,
  ListItemNode,
  ListNode,
} from "@lexical/list";
import { useEffect, useState } from "react";

export interface Props {
  defaultValue?: string;
  label?: string;
  name?: string;
  error?: string;
  info?: string | undefined;
}

const theme = {
  text: {
    bold: "text-color-primary",
  },
  heading: {
    h1: "text-2xl font-bold text-color-primary",
    h2: "text-xl font-bold text-color-primary",
    h3: "text-lg font-bold text-color-primary",
  },
  list: {
    ul: "list-disc list-inside",
    ol: "list-decimal list-inside",
  },
};

function onError(error: any) {
  console.error(error);
}

function HeadingToolbarPlugin() {
  const [editor] = useLexicalComposerContext();
  const headingTags = ["h1", "h2", "h3"];
  const onClick = (tag: "h1" | "h2" | "h3") => {
    editor.update(() => {
      const selection = $getSelection();
      if ($isRangeSelection(selection)) {
        $setBlocksType(selection, () => $createHeadingNode(tag));
      }
    });
  };

  return (
    <>
      {headingTags.map((tag) => {
        return (
          <button
            key={tag}
            type="button"
            onClick={() => onClick(tag as "h1" | "h2" | "h3")}
            className="h-8 w-8 text-sm uppercase"
          >
            {tag}
          </button>
        );
      })}
    </>
  );
}

function ListToolbarPlugin() {
  const [editor] = useLexicalComposerContext();
  const listTags = ["ol", "ul"];
  const onClick = (tag: "ol" | "ul") => {
    editor.update(() => {
      if (tag === "ol") {
        editor.dispatchCommand(INSERT_ORDERED_LIST_COMMAND, undefined);
        return;
      }

      editor.dispatchCommand(INSERT_UNORDERED_LIST_COMMAND, undefined);
    });
  };

  return (
    <>
      {listTags.map((tag) => {
        return (
          <button
            key={tag}
            type="button"
            onClick={() => onClick(tag as "ol" | "ul")}
            className="h-8 w-8 text-sm uppercase"
          >
            {tag}
          </button>
        );
      })}
    </>
  );
}

function ToolbarPlugin() {
  return (
    <div className="flex flex-row border-t border-l border-r border-gray-84">
      <HeadingToolbarPlugin />
      <ListToolbarPlugin />
    </div>
  );
}

function OnChangePlugin({ onChange }: { onChange: any }) {
  const [editor] = useLexicalComposerContext();
  useEffect(() => {
    return editor.registerUpdateListener(({ editorState }) => {
      onChange(editorState);
    });
  }, [editor, onChange]);

  return null;
}

export default function Wysiwyg({ label, info }: Props) {
  const initialConfig = {
    namespace: "Editor",
    theme,
    onError,
    nodes: [HeadingNode, ListNode, ListItemNode],
  };

  const [editorState, setEditorState] = useState();
  function onChange(editorState: any) {
    setEditorState(editorState);
  }

  return (
    <div>
      <input
        type="hidden"
        value={JSON.stringify((editorState as any)?.toJSON())}
      />
      {label && (
        <Label>
          <div className="flex flex-row justify-center">
            {label}
            <Help text={info} />
          </div>
        </Label>
      )}
      <div className="relative border border-gray-84 rounded-b-lg mt-8">
        <LexicalComposer initialConfig={initialConfig}>
          <ListPlugin />
          <div className="absolute -top-8 left-0">
            <ToolbarPlugin />
          </div>

          <RichTextPlugin
            contentEditable={
              <ContentEditable className="w-full h-64 px-4 py-3 outline-none bg-transparent text-sm overflow-y-scroll" />
            }
            placeholder={
              <div className="absolute top-0 px-4 pt-3 text-gray-40 text-sm">
                Inserisci il testo
              </div>
            }
            ErrorBoundary={LexicalErrorBoundary}
          />
          <HistoryPlugin />
          <OnChangePlugin onChange={onChange} />
        </LexicalComposer>
      </div>
    </div>
  );
}
