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
    <div className="flex space-x-2">
      {headingTags.map((tag) => {
        return (
          <button
            key={tag}
            type="button"
            onClick={() => onClick(tag as "h1" | "h2" | "h3")}
            className="px-3 py-2 border rounded-md border-gray-94 capitalize"
          >
            {tag}
          </button>
        );
      })}
    </div>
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
    <div className="flex space-x-2">
      {listTags.map((tag) => {
        return (
          <button
            key={tag}
            type="button"
            onClick={() => onClick(tag as "ol" | "ul")}
            className="px-3 py-2 border rounded-md border-gray-94 uppercase"
          >
            {tag}
          </button>
        );
      })}
    </div>
  );
}

function ToolbarPlugin() {
  return (
    <div className="flex flex-row space-x-2">
      <HeadingToolbarPlugin />
      <ListToolbarPlugin />
    </div>
  );
}

export default function Wysiwyg({ label, info }: Props) {
  const initialConfig = {
    namespace: "MyEditor",
    theme,
    onError,
    nodes: [HeadingNode, ListNode, ListItemNode],
  };

  return (
    <div>
      {label && (
        <Label>
          <div className="flex flex-row justify-center">
            {label}
            <Help text={info} />
          </div>
        </Label>
      )}
      <div className="relative border border-gray-84 rounded-lg">
        <LexicalComposer initialConfig={initialConfig}>
          <ListPlugin />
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
          <ToolbarPlugin />
          <HistoryPlugin />
        </LexicalComposer>
      </div>
    </div>
  );
}
