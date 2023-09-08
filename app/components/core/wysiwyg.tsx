// import { $getRoot, $getSelection } from "lexical";
import { LexicalComposer } from "@lexical/react/LexicalComposer";
import { PlainTextPlugin } from "@lexical/react/LexicalPlainTextPlugin";
import { ContentEditable } from "@lexical/react/LexicalContentEditable";
import { HistoryPlugin } from "@lexical/react/LexicalHistoryPlugin";
import LexicalErrorBoundary from "@lexical/react/LexicalErrorBoundary";
import { Label } from "./label";
import Help from "./help";

export interface Props {
  defaultValue?: string;
  label?: string;
  name?: string;
  error?: string;
  info?: string | undefined;
}

function onError(error: any) {
  console.error(error);
}

export default function Wysiwyg({ label, info }: Props) {
  const initialConfig = {
    namespace: "MyEditor",
    onError,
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
          <PlainTextPlugin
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
        </LexicalComposer>
      </div>
    </div>
  );
}
