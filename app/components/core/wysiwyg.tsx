import lexical from 'lexical';
import LexicalComposer from '@lexical/react/LexicalComposer';
import RichTextPlugin from '@lexical/react/LexicalRichTextPlugin';
import ContentEditable from '@lexical/react/LexicalContentEditable';
import HistoryPlugin from '@lexical/react/LexicalHistoryPlugin';
import LexicalErrorBoundary from '@lexical/react/LexicalErrorBoundary';
import LexicalComposerContext from '@lexical/react/LexicalComposerContext';
import RichText from '@lexical/rich-text';
import { Label } from './label';
import Help from './help';
import Selection from '@lexical/selection';
import LexicalListPlugin from '@lexical/react/LexicalListPlugin';
import List from '@lexical/list';
import { forwardRef, useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { computePosition } from '@floating-ui/dom';

export interface Props {
  defaultValue?: string;
  label?: string;
  name?: string;
  error?: string;
  info?: string | undefined;
  value: string | undefined;
  setValue: React.Dispatch<React.SetStateAction<string | undefined>>;
  required?: boolean;
}

const theme = {
  text: {
    bold: 'text-color-primary',
  },
  heading: {
    h1: 'text-2xl font-bold text-color-primary',
    h2: 'text-xl font-bold text-color-primary',
    h3: 'text-lg font-bold text-color-primary',
  },
  list: {
    ul: 'list-disc list-inside',
    ol: 'list-decimal list-inside',
  },
};

function onError(error: any) {
  console.error(error);
}

function HeadingToolbarPlugin() {
  const [editor] = LexicalComposerContext.useLexicalComposerContext();
  const headingTags = ['h1', 'h2', 'h3'];
  const onClick = (tag: 'h1' | 'h2' | 'h3') => {
    editor.update(() => {
      const selection = lexical.$getSelection();
      if (lexical.$isRangeSelection(selection)) {
        Selection.$setBlocksType(selection, () => RichText.$createHeadingNode(tag));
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
            onClick={() => onClick(tag as 'h1' | 'h2' | 'h3')}
            className="w-8 h-8 text-sm uppercase"
          >
            {tag}
          </button>
        );
      })}
    </>
  );
}

function ListToolbarPlugin() {
  const [editor] = LexicalComposerContext.useLexicalComposerContext();
  const listTags = ['ol', 'ul'];
  const onClick = (tag: 'ol' | 'ul') => {
    editor.update(() => {
      if (tag === 'ol') {
        editor.dispatchCommand(List.INSERT_ORDERED_LIST_COMMAND, undefined);
        return;
      }

      editor.dispatchCommand(List.INSERT_UNORDERED_LIST_COMMAND, undefined);
    });
  };

  return (
    <>
      {listTags.map((tag) => {
        return (
          <button
            key={tag}
            type="button"
            onClick={() => onClick(tag as 'ol' | 'ul')}
            className="w-8 h-8 text-sm uppercase"
          >
            {tag}
          </button>
        );
      })}
    </>
  );
}

function OnChangePlugin({ onChange }: { onChange: any }) {
  const [editor] = LexicalComposerContext.useLexicalComposerContext();
  useEffect(() => {
    return editor.registerUpdateListener(({ editorState }) => {
      onChange(editorState);
    });
  }, [editor, onChange]);

  return null;
}

export type FloatingMenuCoords = { x: number; y: number } | undefined;
type FloatingMenuState = {
  isBold: boolean;
  isCode: boolean;
  isItalic: boolean;
  isStrikethrough: boolean;
  isUnderline: boolean;
};
type FloatingMenuProps = {
  editor: ReturnType<typeof LexicalComposerContext.useLexicalComposerContext>[0];
  coords: FloatingMenuCoords;
};

export function usePointerInteractions() {
  const [isPointerDown, setIsPointerDown] = useState(false);
  const [isPointerReleased, setIsPointerReleased] = useState(true);

  useEffect(() => {
    const handlePointerUp = () => {
      setIsPointerDown(false);
      setIsPointerReleased(true);
      document.removeEventListener('pointerup', handlePointerUp);
    };

    const handlePointerDown = () => {
      setIsPointerDown(true);
      setIsPointerReleased(false);
      document.addEventListener('pointerup', handlePointerUp);
    };

    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, []);

  return { isPointerDown, isPointerReleased };
}

export const FloatingMenu = forwardRef<HTMLDivElement, FloatingMenuProps>(function FloatingMenu(props: any, ref: any) {
  const { editor, coords } = props;
  const shouldShow = coords !== undefined;

  // TODO: usare lo state per modificare gli elementi del menu attivi
  const [state, setState] = useState<FloatingMenuState>({
    isBold: false,
    isCode: false,
    isItalic: false,
    isStrikethrough: false,
    isUnderline: false,
  });

  useEffect(() => {
    const unregisterListener = editor.registerUpdateListener(({ editorState }: { editorState: any }) => {
      editorState.read(() => {
        const selection = lexical.$getSelection();

        if (!lexical.$isRangeSelection(selection)) return;

        setState({
          isBold: selection.hasFormat('bold'),
          isCode: selection.hasFormat('code'),
          isItalic: selection.hasFormat('italic'),
          isStrikethrough: selection.hasFormat('strikethrough'),
          isUnderline: selection.hasFormat('underline'),
        });
      });
    });

    return unregisterListener;
  }, [editor]);

  return (
    <div
      ref={ref}
      className="z-10 flex items-center justify-between gap-1 p-1 bg-white border rounded-md bg-slate-100 border-gray-84"
      aria-hidden={!shouldShow}
      style={{
        position: 'absolute',
        top: coords?.y,
        left: coords?.x,
        visibility: shouldShow ? 'visible' : 'hidden',
        opacity: shouldShow ? 1 : 0,
      }}
    >
      <HeadingToolbarPlugin />
      <ListToolbarPlugin />
    </div>
  );
});

let DOM_ELEMENT: HTMLElement | undefined;
if (typeof document !== 'undefined') {
  DOM_ELEMENT = document?.body;
}

function FloatingMenuPlugin() {
  const ref = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState<FloatingMenuCoords>(undefined);
  const [editor] = LexicalComposerContext.useLexicalComposerContext();

  const { isPointerDown, isPointerReleased } = usePointerInteractions();

  const calculatePosition = useCallback(() => {
    const domSelection = getSelection();

    const domRange = domSelection?.rangeCount !== 0 && domSelection?.getRangeAt(0);

    if (!domRange || !ref.current || isPointerDown) return setCoords(undefined);

    computePosition(domRange, ref.current, { placement: 'top' })
      .then((pos) => {
        setCoords({ x: pos.x, y: pos.y - 10 });
      })
      .catch(() => {
        setCoords(undefined);
      });
  }, [isPointerDown]);

  const $handleSelectionChange = useCallback(() => {
    if (editor.isComposing() || editor.getRootElement() !== document.activeElement) {
      setCoords(undefined);
      return;
    }

    const selection = lexical.$getSelection();

    if (lexical.$isRangeSelection(selection) && !selection.anchor.is(selection.focus)) {
      calculatePosition();
    } else {
      setCoords(undefined);
    }
  }, [editor, calculatePosition]);

  useEffect(() => {
    const unregisterListener = editor.registerUpdateListener(({ editorState }) => {
      editorState.read(() => $handleSelectionChange());
    });
    return unregisterListener;
  }, [editor, $handleSelectionChange]);

  const show = coords !== undefined;
  useEffect(() => {
    if (!show && isPointerReleased) {
      editor.getEditorState().read(() => $handleSelectionChange());
    }
  }, [isPointerReleased, $handleSelectionChange, editor]);

  if (!DOM_ELEMENT) {
    return null;
  }

  return createPortal(<FloatingMenu ref={ref} editor={editor} coords={coords} />, DOM_ELEMENT);
}

export default function Wysiwyg({ label, info, value, setValue, required }: Props) {
  const initialConfig = {
    namespace: 'Editor',
    theme,
    onError,
    nodes: [RichText.HeadingNode, List.ListNode, List.ListItemNode],
  };

  const [editorState, setEditorState] = useState<lexical.EditorState | undefined>();
  function onChange(editorState: lexical.EditorState) {
    setEditorState(editorState);
  }

  useEffect(() => {
    setValue(JSON.stringify((editorState as any)?.toJSON()));
  }, [editorState]);

  return (
    <div className="space-y-6">
      <input type="hidden" value={JSON.stringify((editorState as any)?.toJSON())} />
      {label && (
        <Label>
          <div className="flex flex-row justify-center">
            {label}
            {required && <span className="text-error ml-0.5">*</span>}
            <Help text={info} />
          </div>
        </Label>
      )}
      <div className="relative border rounded-lg border-gray-84">
        <LexicalComposer.LexicalComposer
          initialConfig={{
            ...initialConfig,
            editorState:
              value ??
              '{"root":{"children":[{"children":[],"direction":null,"format":"","indent":0,"type":"paragraph","version":1}],"direction":null,"format":"","indent":0,"type":"root","version":1}}',
          }}
        >
          <LexicalListPlugin.ListPlugin />

          <RichTextPlugin.RichTextPlugin
            contentEditable={
              <ContentEditable.ContentEditable className="aspect-video px-4 py-3 overflow-y-scroll text-sm bg-transparent outline-none w-704" />
            }
            placeholder={<div className="absolute top-0 px-4 pt-3 text-sm text-gray-40">Inserisci il testo</div>}
            ErrorBoundary={LexicalErrorBoundary}
          />
          <HistoryPlugin.HistoryPlugin />
          <OnChangePlugin onChange={onChange} />
          <FloatingMenuPlugin />
        </LexicalComposer.LexicalComposer>
      </div>
    </div>
  );
}
