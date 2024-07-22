import { createHotContext } from "/build/_shared/chunk-3GCJGP6J.js";
import "/build/_shared/chunk-4LDC6MNX.js";
import { require_dayjs_min } from "/build/_shared/chunk-5SPJNKFU.js";
import "/build/_shared/chunk-73VVEJMQ.js";
import { require_react } from "/build/_shared/chunk-BOXFZXVX.js";
import { FieldSwitch, content_store_default, wyiwyg_store_default } from "/build/_shared/chunk-FU7KXYB4.js";
import { require_react_dom } from "/build/_shared/chunk-GIAAE3CH.js";
import { HiPlus, HiXMark } from "/build/_shared/chunk-HNJHG76H.js";
import { Button, actions_constants_default } from "/build/_shared/chunk-JVB3PO4V.js";
import "/build/_shared/chunk-LLYFTH6F.js";
import { __commonJS, __toESM } from "/build/_shared/chunk-PNG5AS42.js";
import { inputMessage_default } from "/build/_shared/chunk-UPT2TWCH.js";
import "/build/_shared/chunk-UWV35TSL.js";
import { require_session } from "/build/_shared/chunk-V22J52NZ.js";
import { Dialog, Label, _t, qe } from "/build/_shared/chunk-WBSKMFFV.js";
import { media_store_default } from "/build/_shared/chunk-WN5UNEBM.js";
import { useFetcher, useLoaderData, useNavigate, useSearchParams } from "/build/_shared/chunk-WQXRAIMQ.js";
import { Help } from "/build/_shared/chunk-X22ZLMVK.js";
import { require_jsx_dev_runtime } from "/build/_shared/chunk-XU7DNSPJ.js";
import { require_lodash } from "/build/_shared/chunk-Z7H33W4S.js";

// node_modules/lexical/Lexical.dev.js
const require_Lexical_dev = __commonJS({
  "node_modules/lexical/Lexical.dev.js"(exports) {
    function createCommand(type) {
      return {
        type,
      };
    }
    const SELECTION_CHANGE_COMMAND = createCommand("SELECTION_CHANGE_COMMAND");
    const SELECTION_INSERT_CLIPBOARD_NODES_COMMAND = createCommand("SELECTION_INSERT_CLIPBOARD_NODES_COMMAND");
    const CLICK_COMMAND = createCommand("CLICK_COMMAND");
    const DELETE_CHARACTER_COMMAND = createCommand("DELETE_CHARACTER_COMMAND");
    const INSERT_LINE_BREAK_COMMAND = createCommand("INSERT_LINE_BREAK_COMMAND");
    const INSERT_PARAGRAPH_COMMAND = createCommand("INSERT_PARAGRAPH_COMMAND");
    const CONTROLLED_TEXT_INSERTION_COMMAND = createCommand("CONTROLLED_TEXT_INSERTION_COMMAND");
    const PASTE_COMMAND = createCommand("PASTE_COMMAND");
    const REMOVE_TEXT_COMMAND = createCommand("REMOVE_TEXT_COMMAND");
    const DELETE_WORD_COMMAND = createCommand("DELETE_WORD_COMMAND");
    const DELETE_LINE_COMMAND = createCommand("DELETE_LINE_COMMAND");
    const FORMAT_TEXT_COMMAND = createCommand("FORMAT_TEXT_COMMAND");
    const UNDO_COMMAND = createCommand("UNDO_COMMAND");
    const REDO_COMMAND = createCommand("REDO_COMMAND");
    const KEY_DOWN_COMMAND = createCommand("KEYDOWN_COMMAND");
    const KEY_ARROW_RIGHT_COMMAND = createCommand("KEY_ARROW_RIGHT_COMMAND");
    const MOVE_TO_END = createCommand("MOVE_TO_END");
    const KEY_ARROW_LEFT_COMMAND = createCommand("KEY_ARROW_LEFT_COMMAND");
    const MOVE_TO_START = createCommand("MOVE_TO_START");
    const KEY_ARROW_UP_COMMAND = createCommand("KEY_ARROW_UP_COMMAND");
    const KEY_ARROW_DOWN_COMMAND = createCommand("KEY_ARROW_DOWN_COMMAND");
    const KEY_ENTER_COMMAND = createCommand("KEY_ENTER_COMMAND");
    const KEY_SPACE_COMMAND = createCommand("KEY_SPACE_COMMAND");
    const KEY_BACKSPACE_COMMAND = createCommand("KEY_BACKSPACE_COMMAND");
    const KEY_ESCAPE_COMMAND = createCommand("KEY_ESCAPE_COMMAND");
    const KEY_DELETE_COMMAND = createCommand("KEY_DELETE_COMMAND");
    const KEY_TAB_COMMAND = createCommand("KEY_TAB_COMMAND");
    const INSERT_TAB_COMMAND = createCommand("INSERT_TAB_COMMAND");
    const INDENT_CONTENT_COMMAND = createCommand("INDENT_CONTENT_COMMAND");
    const OUTDENT_CONTENT_COMMAND = createCommand("OUTDENT_CONTENT_COMMAND");
    const DROP_COMMAND = createCommand("DROP_COMMAND");
    const FORMAT_ELEMENT_COMMAND = createCommand("FORMAT_ELEMENT_COMMAND");
    const DRAGSTART_COMMAND = createCommand("DRAGSTART_COMMAND");
    const DRAGOVER_COMMAND = createCommand("DRAGOVER_COMMAND");
    const DRAGEND_COMMAND = createCommand("DRAGEND_COMMAND");
    const COPY_COMMAND = createCommand("COPY_COMMAND");
    const CUT_COMMAND = createCommand("CUT_COMMAND");
    const SELECT_ALL_COMMAND = createCommand("SELECT_ALL_COMMAND");
    const CLEAR_EDITOR_COMMAND = createCommand("CLEAR_EDITOR_COMMAND");
    const CLEAR_HISTORY_COMMAND = createCommand("CLEAR_HISTORY_COMMAND");
    const CAN_REDO_COMMAND = createCommand("CAN_REDO_COMMAND");
    const CAN_UNDO_COMMAND = createCommand("CAN_UNDO_COMMAND");
    const FOCUS_COMMAND = createCommand("FOCUS_COMMAND");
    const BLUR_COMMAND = createCommand("BLUR_COMMAND");
    const KEY_MODIFIER_COMMAND = createCommand("KEY_MODIFIER_COMMAND");
    const CAN_USE_DOM =
      typeof window !== "undefined" &&
      typeof window.document !== "undefined" &&
      typeof window.document.createElement !== "undefined";
    const documentMode = CAN_USE_DOM && "documentMode" in document ? document.documentMode : null;
    const IS_APPLE = CAN_USE_DOM && /Mac|iPod|iPhone|iPad/.test(navigator.platform);
    const IS_FIREFOX = CAN_USE_DOM && /^(?!.*Seamonkey)(?=.*Firefox).*/i.test(navigator.userAgent);
    const CAN_USE_BEFORE_INPUT =
      CAN_USE_DOM && "InputEvent" in window && !documentMode
        ? "getTargetRanges" in new window.InputEvent("input")
        : false;
    const IS_SAFARI = CAN_USE_DOM && /Version\/[\d.]+.*Safari/.test(navigator.userAgent);
    const IS_IOS = CAN_USE_DOM && /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
    const IS_ANDROID = CAN_USE_DOM && /Android/.test(navigator.userAgent);
    const IS_CHROME = CAN_USE_DOM && /^(?=.*Chrome).*/i.test(navigator.userAgent);
    const IS_APPLE_WEBKIT = CAN_USE_DOM && /AppleWebKit\/[\d.]+/.test(navigator.userAgent) && !IS_CHROME;
    const DOM_ELEMENT_TYPE = 1;
    const DOM_TEXT_TYPE = 3;
    const NO_DIRTY_NODES = 0;
    const HAS_DIRTY_NODES = 1;
    const FULL_RECONCILE = 2;
    const IS_NORMAL = 0;
    const IS_TOKEN = 1;
    const IS_SEGMENTED = 2;
    const IS_BOLD = 1;
    const IS_ITALIC = 1 << 1;
    const IS_STRIKETHROUGH = 1 << 2;
    const IS_UNDERLINE = 1 << 3;
    const IS_CODE = 1 << 4;
    const IS_SUBSCRIPT = 1 << 5;
    const IS_SUPERSCRIPT = 1 << 6;
    const IS_HIGHLIGHT = 1 << 7;
    const IS_ALL_FORMATTING =
      IS_BOLD | IS_ITALIC | IS_STRIKETHROUGH | IS_UNDERLINE | IS_CODE | IS_SUBSCRIPT | IS_SUPERSCRIPT | IS_HIGHLIGHT;
    const IS_DIRECTIONLESS = 1;
    const IS_UNMERGEABLE = 1 << 1;
    const IS_ALIGN_LEFT = 1;
    const IS_ALIGN_CENTER = 2;
    const IS_ALIGN_RIGHT = 3;
    const IS_ALIGN_JUSTIFY = 4;
    const IS_ALIGN_START = 5;
    const IS_ALIGN_END = 6;
    const NON_BREAKING_SPACE = "\xA0";
    const ZERO_WIDTH_SPACE = "\u200B";
    const COMPOSITION_SUFFIX = IS_SAFARI || IS_IOS || IS_APPLE_WEBKIT ? NON_BREAKING_SPACE : ZERO_WIDTH_SPACE;
    const DOUBLE_LINE_BREAK = "\n\n";
    const COMPOSITION_START_CHAR = IS_FIREFOX ? NON_BREAKING_SPACE : COMPOSITION_SUFFIX;
    const RTL = "\u0591-\u07FF\uFB1D-\uFDFD\uFE70-\uFEFC";
    const LTR =
      "A-Za-z\xC0-\xD6\xD8-\xF6\xF8-\u02B8\u0300-\u0590\u0800-\u1FFF\u200E\u2C00-\uFB1C\uFE00-\uFE6F\uFEFD-\uFFFF";
    const RTL_REGEX = new RegExp(`^[^${LTR}]*[${RTL}]`);
    const LTR_REGEX = new RegExp(`^[^${RTL}]*[${LTR}]`);
    const TEXT_TYPE_TO_FORMAT = {
      bold: IS_BOLD,
      code: IS_CODE,
      highlight: IS_HIGHLIGHT,
      italic: IS_ITALIC,
      strikethrough: IS_STRIKETHROUGH,
      subscript: IS_SUBSCRIPT,
      superscript: IS_SUPERSCRIPT,
      underline: IS_UNDERLINE,
    };
    const DETAIL_TYPE_TO_DETAIL = {
      directionless: IS_DIRECTIONLESS,
      unmergeable: IS_UNMERGEABLE,
    };
    const ELEMENT_TYPE_TO_FORMAT = {
      center: IS_ALIGN_CENTER,
      end: IS_ALIGN_END,
      justify: IS_ALIGN_JUSTIFY,
      left: IS_ALIGN_LEFT,
      right: IS_ALIGN_RIGHT,
      start: IS_ALIGN_START,
    };
    const ELEMENT_FORMAT_TO_TYPE = {
      [IS_ALIGN_CENTER]: "center",
      [IS_ALIGN_END]: "end",
      [IS_ALIGN_JUSTIFY]: "justify",
      [IS_ALIGN_LEFT]: "left",
      [IS_ALIGN_RIGHT]: "right",
      [IS_ALIGN_START]: "start",
    };
    const TEXT_MODE_TO_TYPE = {
      normal: IS_NORMAL,
      segmented: IS_SEGMENTED,
      token: IS_TOKEN,
    };
    const TEXT_TYPE_TO_MODE = {
      [IS_NORMAL]: "normal",
      [IS_SEGMENTED]: "segmented",
      [IS_TOKEN]: "token",
    };
    const TEXT_MUTATION_VARIANCE = 100;
    let isProcessingMutations = false;
    let lastTextEntryTimeStamp = 0;
    function getIsProcessingMutations() {
      return isProcessingMutations;
    }
    function updateTimeStamp(event) {
      lastTextEntryTimeStamp = event.timeStamp;
    }
    function initTextEntryListener(editor) {
      if (lastTextEntryTimeStamp === 0) {
        getWindow2(editor).addEventListener("textInput", updateTimeStamp, true);
      }
    }
    function isManagedLineBreak(dom, target, editor) {
      return (
        // @ts-expect-error: internal field
        target.__lexicalLineBreak === dom || // @ts-ignore We intentionally add this to the Node.
        dom[`__lexicalKey_${editor._key}`] !== void 0
      );
    }
    function getLastSelection(editor) {
      return editor.getEditorState().read(() => {
        const selection = $getSelection();
        return selection !== null ? selection.clone() : null;
      });
    }
    function handleTextMutation(target, node, editor) {
      const domSelection = getDOMSelection(editor._window);
      let anchorOffset = null;
      let focusOffset = null;
      if (domSelection !== null && domSelection.anchorNode === target) {
        anchorOffset = domSelection.anchorOffset;
        focusOffset = domSelection.focusOffset;
      }
      const text2 = target.nodeValue;
      if (text2 !== null) {
        $updateTextNodeFromDOMContent(node, text2, anchorOffset, focusOffset, false);
      }
    }
    function shouldUpdateTextNodeFromMutation(selection, targetDOM, targetNode) {
      if ($isRangeSelection(selection)) {
        const anchorNode = selection.anchor.getNode();
        if (anchorNode.is(targetNode) && selection.format !== anchorNode.getFormat()) {
          return false;
        }
      }
      return targetDOM.nodeType === DOM_TEXT_TYPE && targetNode.isAttached();
    }
    function $flushMutations$1(editor, mutations, observer) {
      isProcessingMutations = true;
      const shouldFlushTextMutations = performance.now() - lastTextEntryTimeStamp > TEXT_MUTATION_VARIANCE;
      try {
        updateEditor(editor, () => {
          const selection = $getSelection() || getLastSelection(editor);
          const badDOMTargets = /* @__PURE__ */ new Map();
          const rootElement = editor.getRootElement();
          const currentEditorState = editor._editorState;
          const blockCursorElement = editor._blockCursorElement;
          let shouldRevertSelection = false;
          let possibleTextForFirefoxPaste = "";
          for (let i = 0; i < mutations.length; i++) {
            const mutation = mutations[i];
            const type = mutation.type;
            const targetDOM = mutation.target;
            let targetNode = $getNearestNodeFromDOMNode(targetDOM, currentEditorState);
            if ((targetNode === null && targetDOM !== rootElement) || $isDecoratorNode(targetNode)) {
              continue;
            }
            if (type === "characterData") {
              if (
                shouldFlushTextMutations &&
                $isTextNode(targetNode) &&
                shouldUpdateTextNodeFromMutation(selection, targetDOM, targetNode)
              ) {
                handleTextMutation(
                  // nodeType === DOM_TEXT_TYPE is a Text DOM node
                  targetDOM,
                  targetNode,
                  editor,
                );
              }
            } else if (type === "childList") {
              shouldRevertSelection = true;
              const addedDOMs = mutation.addedNodes;
              for (let s = 0; s < addedDOMs.length; s++) {
                const addedDOM = addedDOMs[s];
                const node = getNodeFromDOMNode(addedDOM);
                const parentDOM = addedDOM.parentNode;
                if (
                  parentDOM != null &&
                  addedDOM !== blockCursorElement &&
                  node === null &&
                  (addedDOM.nodeName !== "BR" || !isManagedLineBreak(addedDOM, parentDOM, editor))
                ) {
                  if (IS_FIREFOX) {
                    const possibleText = addedDOM.innerText || addedDOM.nodeValue;
                    if (possibleText) {
                      possibleTextForFirefoxPaste += possibleText;
                    }
                  }
                  parentDOM.removeChild(addedDOM);
                }
              }
              const removedDOMs = mutation.removedNodes;
              const removedDOMsLength = removedDOMs.length;
              if (removedDOMsLength > 0) {
                let unremovedBRs = 0;
                for (let s = 0; s < removedDOMsLength; s++) {
                  const removedDOM = removedDOMs[s];
                  if (
                    (removedDOM.nodeName === "BR" && isManagedLineBreak(removedDOM, targetDOM, editor)) ||
                    blockCursorElement === removedDOM
                  ) {
                    targetDOM.appendChild(removedDOM);
                    unremovedBRs++;
                  }
                }
                if (removedDOMsLength !== unremovedBRs) {
                  if (targetDOM === rootElement) {
                    targetNode = internalGetRoot(currentEditorState);
                  }
                  badDOMTargets.set(targetDOM, targetNode);
                }
              }
            }
          }
          if (badDOMTargets.size > 0) {
            for (const [targetDOM, targetNode] of badDOMTargets) {
              if ($isElementNode(targetNode)) {
                const childKeys = targetNode.getChildrenKeys();
                let currentDOM = targetDOM.firstChild;
                for (let s = 0; s < childKeys.length; s++) {
                  const key = childKeys[s];
                  const correctDOM = editor.getElementByKey(key);
                  if (correctDOM === null) {
                    continue;
                  }
                  if (currentDOM == null) {
                    targetDOM.appendChild(correctDOM);
                    currentDOM = correctDOM;
                  } else if (currentDOM !== correctDOM) {
                    targetDOM.replaceChild(correctDOM, currentDOM);
                  }
                  currentDOM = currentDOM.nextSibling;
                }
              } else if ($isTextNode(targetNode)) {
                targetNode.markDirty();
              }
            }
          }
          const records = observer.takeRecords();
          if (records.length > 0) {
            for (let i = 0; i < records.length; i++) {
              const record = records[i];
              const addedNodes = record.addedNodes;
              const target = record.target;
              for (let s = 0; s < addedNodes.length; s++) {
                const addedDOM = addedNodes[s];
                const parentDOM = addedDOM.parentNode;
                if (parentDOM != null && addedDOM.nodeName === "BR" && !isManagedLineBreak(addedDOM, target, editor)) {
                  parentDOM.removeChild(addedDOM);
                }
              }
            }
            observer.takeRecords();
          }
          if (selection !== null) {
            if (shouldRevertSelection) {
              selection.dirty = true;
              $setSelection(selection);
            }
            if (IS_FIREFOX && isFirefoxClipboardEvents(editor)) {
              selection.insertRawText(possibleTextForFirefoxPaste);
            }
          }
        });
      } finally {
        isProcessingMutations = false;
      }
    }
    function flushRootMutations(editor) {
      const observer = editor._observer;
      if (observer !== null) {
        const mutations = observer.takeRecords();
        $flushMutations$1(editor, mutations, observer);
      }
    }
    function initMutationObserver(editor) {
      initTextEntryListener(editor);
      editor._observer = new MutationObserver((mutations, observer) => {
        $flushMutations$1(editor, mutations, observer);
      });
    }
    function $canSimpleTextNodesBeMerged(node1, node2) {
      const node1Mode = node1.__mode;
      const node1Format = node1.__format;
      const node1Style = node1.__style;
      const node2Mode = node2.__mode;
      const node2Format = node2.__format;
      const node2Style = node2.__style;
      return (
        (node1Mode === null || node1Mode === node2Mode) &&
        (node1Format === null || node1Format === node2Format) &&
        (node1Style === null || node1Style === node2Style)
      );
    }
    function $mergeTextNodes(node1, node2) {
      const writableNode1 = node1.mergeWithSibling(node2);
      const normalizedNodes = getActiveEditor()._normalizedNodes;
      normalizedNodes.add(node1.__key);
      normalizedNodes.add(node2.__key);
      return writableNode1;
    }
    function $normalizeTextNode(textNode) {
      let node = textNode;
      if (node.__text === "" && node.isSimpleText() && !node.isUnmergeable()) {
        node.remove();
        return;
      }
      let previousNode;
      while (
        (previousNode = node.getPreviousSibling()) !== null &&
        $isTextNode(previousNode) &&
        previousNode.isSimpleText() &&
        !previousNode.isUnmergeable()
      ) {
        if (previousNode.__text === "") {
          previousNode.remove();
        } else if ($canSimpleTextNodesBeMerged(previousNode, node)) {
          node = $mergeTextNodes(previousNode, node);
          break;
        } else {
          break;
        }
      }
      let nextNode;
      while (
        (nextNode = node.getNextSibling()) !== null &&
        $isTextNode(nextNode) &&
        nextNode.isSimpleText() &&
        !nextNode.isUnmergeable()
      ) {
        if (nextNode.__text === "") {
          nextNode.remove();
        } else if ($canSimpleTextNodesBeMerged(node, nextNode)) {
          node = $mergeTextNodes(node, nextNode);
          break;
        } else {
          break;
        }
      }
    }
    function $normalizeSelection(selection) {
      $normalizePoint(selection.anchor);
      $normalizePoint(selection.focus);
      return selection;
    }
    function $normalizePoint(point) {
      while (point.type === "element") {
        const node = point.getNode();
        const offset = point.offset;
        let nextNode;
        let nextOffsetAtEnd;
        if (offset === node.getChildrenSize()) {
          nextNode = node.getChildAtIndex(offset - 1);
          nextOffsetAtEnd = true;
        } else {
          nextNode = node.getChildAtIndex(offset);
          nextOffsetAtEnd = false;
        }
        if ($isTextNode(nextNode)) {
          point.set(nextNode.__key, nextOffsetAtEnd ? nextNode.getTextContentSize() : 0, "text");
          break;
        }
        if (!$isElementNode(nextNode)) {
          break;
        }
        point.set(nextNode.__key, nextOffsetAtEnd ? nextNode.getChildrenSize() : 0, "element");
      }
    }
    let keyCounter = 1;
    function generateRandomKey() {
      return `${keyCounter++}`;
    }
    function getRegisteredNodeOrThrow(editor, nodeType) {
      const registeredNode = editor._nodes.get(nodeType);
      if (registeredNode === void 0) {
        throw Error(`registeredNode: Type ${nodeType} not found`);
      }
      return registeredNode;
    }
    const scheduleMicroTask =
      typeof queueMicrotask === "function"
        ? queueMicrotask
        : (fn) => {
            Promise.resolve().then(fn);
          };
    function $isSelectionCapturedInDecorator(node) {
      return $isDecoratorNode($getNearestNodeFromDOMNode(node));
    }
    function isSelectionCapturedInDecoratorInput(anchorDOM) {
      const activeElement = document.activeElement;
      if (activeElement === null) {
        return false;
      }
      const nodeName = activeElement.nodeName;
      return (
        $isDecoratorNode($getNearestNodeFromDOMNode(anchorDOM)) &&
        (nodeName === "INPUT" ||
          nodeName === "TEXTAREA" ||
          (activeElement.contentEditable === "true" && // @ts-ignore iternal field
            activeElement.__lexicalEditor == null))
      );
    }
    function isSelectionWithinEditor(editor, anchorDOM, focusDOM) {
      const rootElement = editor.getRootElement();
      try {
        return (
          rootElement?.contains(anchorDOM) &&
          rootElement.contains(focusDOM) && // Ignore if selection is within nested editor
          anchorDOM !== null &&
          !isSelectionCapturedInDecoratorInput(anchorDOM) &&
          getNearestEditorFromDOMNode(anchorDOM) === editor
        );
      } catch (error) {
        return false;
      }
    }
    function getNearestEditorFromDOMNode(node) {
      let currentNode = node;
      while (currentNode != null) {
        const editor = currentNode.__lexicalEditor;
        if (editor != null) {
          return editor;
        }
        currentNode = getParentElement(currentNode);
      }
      return null;
    }
    function getTextDirection(text2) {
      if (RTL_REGEX.test(text2)) {
        return "rtl";
      }
      if (LTR_REGEX.test(text2)) {
        return "ltr";
      }
      return null;
    }
    function $isTokenOrSegmented(node) {
      return node.isToken() || node.isSegmented();
    }
    function isDOMNodeLexicalTextNode(node) {
      return node.nodeType === DOM_TEXT_TYPE;
    }
    function getDOMTextNode(element) {
      let node = element;
      while (node != null) {
        if (isDOMNodeLexicalTextNode(node)) {
          return node;
        }
        node = node.firstChild;
      }
      return null;
    }
    function toggleTextFormatType(format, type, alignWithFormat) {
      const activeFormat = TEXT_TYPE_TO_FORMAT[type];
      if (alignWithFormat !== null && (format & activeFormat) === (alignWithFormat & activeFormat)) {
        return format;
      }
      let newFormat = format ^ activeFormat;
      if (type === "subscript") {
        newFormat &= ~TEXT_TYPE_TO_FORMAT.superscript;
      } else if (type === "superscript") {
        newFormat &= ~TEXT_TYPE_TO_FORMAT.subscript;
      }
      return newFormat;
    }
    function $isLeafNode(node) {
      return $isTextNode(node) || $isLineBreakNode(node) || $isDecoratorNode(node);
    }
    function $setNodeKey(node, existingKey) {
      if (existingKey != null) {
        node.__key = existingKey;
        return;
      }
      errorOnReadOnly();
      errorOnInfiniteTransforms();
      const editor = getActiveEditor();
      const editorState = getActiveEditorState();
      const key = generateRandomKey();
      editorState._nodeMap.set(key, node);
      if ($isElementNode(node)) {
        editor._dirtyElements.set(key, true);
      } else {
        editor._dirtyLeaves.add(key);
      }
      editor._cloneNotNeeded.add(key);
      editor._dirtyType = HAS_DIRTY_NODES;
      node.__key = key;
    }
    function internalMarkParentElementsAsDirty(parentKey, nodeMap, dirtyElements) {
      let nextParentKey = parentKey;
      while (nextParentKey !== null) {
        if (dirtyElements.has(nextParentKey)) {
          return;
        }
        const node = nodeMap.get(nextParentKey);
        if (node === void 0) {
          break;
        }
        dirtyElements.set(nextParentKey, false);
        nextParentKey = node.__parent;
      }
    }
    function removeFromParent(node) {
      const oldParent = node.getParent();
      if (oldParent !== null) {
        const writableNode = node.getWritable();
        const writableParent = oldParent.getWritable();
        const prevSibling = node.getPreviousSibling();
        const nextSibling = node.getNextSibling();
        if (prevSibling === null) {
          if (nextSibling !== null) {
            const writableNextSibling = nextSibling.getWritable();
            writableParent.__first = nextSibling.__key;
            writableNextSibling.__prev = null;
          } else {
            writableParent.__first = null;
          }
        } else {
          const writablePrevSibling = prevSibling.getWritable();
          if (nextSibling !== null) {
            const writableNextSibling = nextSibling.getWritable();
            writableNextSibling.__prev = writablePrevSibling.__key;
            writablePrevSibling.__next = writableNextSibling.__key;
          } else {
            writablePrevSibling.__next = null;
          }
          writableNode.__prev = null;
        }
        if (nextSibling === null) {
          if (prevSibling !== null) {
            const writablePrevSibling = prevSibling.getWritable();
            writableParent.__last = prevSibling.__key;
            writablePrevSibling.__next = null;
          } else {
            writableParent.__last = null;
          }
        } else {
          const writableNextSibling = nextSibling.getWritable();
          if (prevSibling !== null) {
            const writablePrevSibling = prevSibling.getWritable();
            writablePrevSibling.__next = writableNextSibling.__key;
            writableNextSibling.__prev = writablePrevSibling.__key;
          } else {
            writableNextSibling.__prev = null;
          }
          writableNode.__next = null;
        }
        writableParent.__size--;
        writableNode.__parent = null;
      }
    }
    function internalMarkNodeAsDirty(node) {
      errorOnInfiniteTransforms();
      const latest = node.getLatest();
      const parent = latest.__parent;
      const editorState = getActiveEditorState();
      const editor = getActiveEditor();
      const nodeMap = editorState._nodeMap;
      const dirtyElements = editor._dirtyElements;
      if (parent !== null) {
        internalMarkParentElementsAsDirty(parent, nodeMap, dirtyElements);
      }
      const key = latest.__key;
      editor._dirtyType = HAS_DIRTY_NODES;
      if ($isElementNode(node)) {
        dirtyElements.set(key, true);
      } else {
        editor._dirtyLeaves.add(key);
      }
    }
    function internalMarkSiblingsAsDirty(node) {
      const previousNode = node.getPreviousSibling();
      const nextNode = node.getNextSibling();
      if (previousNode !== null) {
        internalMarkNodeAsDirty(previousNode);
      }
      if (nextNode !== null) {
        internalMarkNodeAsDirty(nextNode);
      }
    }
    function $setCompositionKey(compositionKey) {
      errorOnReadOnly();
      const editor = getActiveEditor();
      const previousCompositionKey = editor._compositionKey;
      if (compositionKey !== previousCompositionKey) {
        editor._compositionKey = compositionKey;
        if (previousCompositionKey !== null) {
          const node = $getNodeByKey(previousCompositionKey);
          if (node !== null) {
            node.getWritable();
          }
        }
        if (compositionKey !== null) {
          const node = $getNodeByKey(compositionKey);
          if (node !== null) {
            node.getWritable();
          }
        }
      }
    }
    function $getCompositionKey() {
      if (isCurrentlyReadOnlyMode()) {
        return null;
      }
      const editor = getActiveEditor();
      return editor._compositionKey;
    }
    function $getNodeByKey(key, _editorState) {
      const editorState = _editorState || getActiveEditorState();
      const node = editorState._nodeMap.get(key);
      if (node === void 0) {
        return null;
      }
      return node;
    }
    function getNodeFromDOMNode(dom, editorState) {
      const editor = getActiveEditor();
      const key = dom[`__lexicalKey_${editor._key}`];
      if (key !== void 0) {
        return $getNodeByKey(key, editorState);
      }
      return null;
    }
    function $getNearestNodeFromDOMNode(startingDOM, editorState) {
      let dom = startingDOM;
      while (dom != null) {
        const node = getNodeFromDOMNode(dom, editorState);
        if (node !== null) {
          return node;
        }
        dom = getParentElement(dom);
      }
      return null;
    }
    function cloneDecorators(editor) {
      const currentDecorators = editor._decorators;
      const pendingDecorators = Object.assign({}, currentDecorators);
      editor._pendingDecorators = pendingDecorators;
      return pendingDecorators;
    }
    function getEditorStateTextContent(editorState) {
      return editorState.read(() => $getRoot().getTextContent());
    }
    function markAllNodesAsDirty(editor, type) {
      updateEditor(
        editor,
        () => {
          const editorState = getActiveEditorState();
          if (editorState.isEmpty()) {
            return;
          }
          if (type === "root") {
            $getRoot().markDirty();
            return;
          }
          const nodeMap = editorState._nodeMap;
          for (const [, node] of nodeMap) {
            node.markDirty();
          }
        },
        editor._pendingEditorState === null
          ? {
              tag: "history-merge",
            }
          : void 0,
      );
    }
    function $getRoot() {
      return internalGetRoot(getActiveEditorState());
    }
    function internalGetRoot(editorState) {
      return editorState._nodeMap.get("root");
    }
    function $setSelection(selection) {
      errorOnReadOnly();
      const editorState = getActiveEditorState();
      if (selection !== null) {
        if (Object.isFrozen(selection)) {
          throw Error("$setSelection called on frozen selection object. Ensure selection is cloned before passing in.");
        }
        selection.dirty = true;
        selection.setCachedNodes(null);
      }
      editorState._selection = selection;
    }
    function $flushMutations() {
      errorOnReadOnly();
      const editor = getActiveEditor();
      flushRootMutations(editor);
    }
    function getNodeFromDOM(dom) {
      const editor = getActiveEditor();
      const nodeKey = getNodeKeyFromDOM(dom, editor);
      if (nodeKey === null) {
        const rootElement = editor.getRootElement();
        if (dom === rootElement) {
          return $getNodeByKey("root");
        }
        return null;
      }
      return $getNodeByKey(nodeKey);
    }
    function getTextNodeOffset(node, moveSelectionToEnd) {
      return moveSelectionToEnd ? node.getTextContentSize() : 0;
    }
    function getNodeKeyFromDOM(dom, editor) {
      let node = dom;
      while (node != null) {
        const key = node[`__lexicalKey_${editor._key}`];
        if (key !== void 0) {
          return key;
        }
        node = getParentElement(node);
      }
      return null;
    }
    function doesContainGrapheme(str) {
      return /[\uD800-\uDBFF][\uDC00-\uDFFF]/g.test(str);
    }
    function getEditorsToPropagate(editor) {
      const editorsToPropagate = [];
      let currentEditor = editor;
      while (currentEditor !== null) {
        editorsToPropagate.push(currentEditor);
        currentEditor = currentEditor._parentEditor;
      }
      return editorsToPropagate;
    }
    function createUID() {
      return Math.random()
        .toString(36)
        .replace(/[^a-z]+/g, "")
        .substr(0, 5);
    }
    function getAnchorTextFromDOM(anchorNode) {
      if (anchorNode.nodeType === DOM_TEXT_TYPE) {
        return anchorNode.nodeValue;
      }
      return null;
    }
    function $updateSelectedTextFromDOM(isCompositionEnd, editor, data) {
      const domSelection = getDOMSelection(editor._window);
      if (domSelection === null) {
        return;
      }
      const anchorNode = domSelection.anchorNode;
      let { anchorOffset, focusOffset } = domSelection;
      if (anchorNode !== null) {
        let textContent = getAnchorTextFromDOM(anchorNode);
        const node = $getNearestNodeFromDOMNode(anchorNode);
        if (textContent !== null && $isTextNode(node)) {
          if (textContent === COMPOSITION_SUFFIX && data) {
            const offset = data.length;
            textContent = data;
            anchorOffset = offset;
            focusOffset = offset;
          }
          if (textContent !== null) {
            $updateTextNodeFromDOMContent(node, textContent, anchorOffset, focusOffset, isCompositionEnd);
          }
        }
      }
    }
    function $updateTextNodeFromDOMContent(textNode, textContent, anchorOffset, focusOffset, compositionEnd) {
      let node = textNode;
      if (node.isAttached() && (compositionEnd || !node.isDirty())) {
        const isComposing = node.isComposing();
        let normalizedTextContent = textContent;
        if ((isComposing || compositionEnd) && textContent[textContent.length - 1] === COMPOSITION_SUFFIX) {
          normalizedTextContent = textContent.slice(0, -1);
        }
        const prevTextContent = node.getTextContent();
        if (compositionEnd || normalizedTextContent !== prevTextContent) {
          if (normalizedTextContent === "") {
            $setCompositionKey(null);
            if (!IS_SAFARI && !IS_IOS && !IS_APPLE_WEBKIT) {
              const editor = getActiveEditor();
              setTimeout(() => {
                editor.update(() => {
                  if (node.isAttached()) {
                    node.remove();
                  }
                });
              }, 20);
            } else {
              node.remove();
            }
            return;
          }
          const parent = node.getParent();
          const prevSelection = $getPreviousSelection();
          const prevTextContentSize = node.getTextContentSize();
          const compositionKey = $getCompositionKey();
          const nodeKey = node.getKey();
          if (
            node.isToken() ||
            (compositionKey !== null && nodeKey === compositionKey && !isComposing) || // Check if character was added at the start or boundaries when not insertable, and we need
            // to clear this input from occurring as that action wasn't permitted.
            ($isRangeSelection(prevSelection) &&
              ((parent !== null && !parent.canInsertTextBefore() && prevSelection.anchor.offset === 0) ||
                (prevSelection.anchor.key === textNode.__key &&
                  prevSelection.anchor.offset === 0 &&
                  !node.canInsertTextBefore() &&
                  !isComposing) ||
                (prevSelection.focus.key === textNode.__key &&
                  prevSelection.focus.offset === prevTextContentSize &&
                  !node.canInsertTextAfter() &&
                  !isComposing)))
          ) {
            node.markDirty();
            return;
          }
          const selection = $getSelection();
          if (!$isRangeSelection(selection) || anchorOffset === null || focusOffset === null) {
            node.setTextContent(normalizedTextContent);
            return;
          }
          selection.setTextNodeRange(node, anchorOffset, node, focusOffset);
          if (node.isSegmented()) {
            const originalTextContent = node.getTextContent();
            const replacement = $createTextNode(originalTextContent);
            node.replace(replacement);
            node = replacement;
          }
          node.setTextContent(normalizedTextContent);
        }
      }
    }
    function $previousSiblingDoesNotAcceptText(node) {
      const previousSibling = node.getPreviousSibling();
      return (
        ($isTextNode(previousSibling) || ($isElementNode(previousSibling) && previousSibling.isInline())) &&
        !previousSibling.canInsertTextAfter()
      );
    }
    function $shouldInsertTextAfterOrBeforeTextNode(selection, node) {
      if (node.isSegmented()) {
        return true;
      }
      if (!selection.isCollapsed()) {
        return false;
      }
      const offset = selection.anchor.offset;
      const parent = node.getParentOrThrow();
      const isToken = node.isToken();
      if (offset === 0) {
        return (
          !node.canInsertTextBefore() ||
          !parent.canInsertTextBefore() ||
          isToken ||
          $previousSiblingDoesNotAcceptText(node)
        );
      }
      if (offset === node.getTextContentSize()) {
        return !node.canInsertTextAfter() || !parent.canInsertTextAfter() || isToken;
      }
      return false;
    }
    function isTab(keyCode, altKey, ctrlKey, metaKey) {
      return keyCode === 9 && !altKey && !ctrlKey && !metaKey;
    }
    function isBold(keyCode, altKey, metaKey, ctrlKey) {
      return keyCode === 66 && !altKey && controlOrMeta(metaKey, ctrlKey);
    }
    function isItalic(keyCode, altKey, metaKey, ctrlKey) {
      return keyCode === 73 && !altKey && controlOrMeta(metaKey, ctrlKey);
    }
    function isUnderline(keyCode, altKey, metaKey, ctrlKey) {
      return keyCode === 85 && !altKey && controlOrMeta(metaKey, ctrlKey);
    }
    function isParagraph(keyCode, shiftKey) {
      return isReturn(keyCode) && !shiftKey;
    }
    function isLineBreak(keyCode, shiftKey) {
      return isReturn(keyCode) && shiftKey;
    }
    function isOpenLineBreak(keyCode, ctrlKey) {
      return IS_APPLE && ctrlKey && keyCode === 79;
    }
    function isDeleteWordBackward(keyCode, altKey, ctrlKey) {
      return isBackspace(keyCode) && (IS_APPLE ? altKey : ctrlKey);
    }
    function isDeleteWordForward(keyCode, altKey, ctrlKey) {
      return isDelete(keyCode) && (IS_APPLE ? altKey : ctrlKey);
    }
    function isDeleteLineBackward(keyCode, metaKey) {
      return IS_APPLE && metaKey && isBackspace(keyCode);
    }
    function isDeleteLineForward(keyCode, metaKey) {
      return IS_APPLE && metaKey && isDelete(keyCode);
    }
    function isDeleteBackward(keyCode, altKey, metaKey, ctrlKey) {
      if (IS_APPLE) {
        if (altKey || metaKey) {
          return false;
        }
        return isBackspace(keyCode) || (keyCode === 72 && ctrlKey);
      }
      if (ctrlKey || altKey || metaKey) {
        return false;
      }
      return isBackspace(keyCode);
    }
    function isDeleteForward(keyCode, ctrlKey, shiftKey, altKey, metaKey) {
      if (IS_APPLE) {
        if (shiftKey || altKey || metaKey) {
          return false;
        }
        return isDelete(keyCode) || (keyCode === 68 && ctrlKey);
      }
      if (ctrlKey || altKey || metaKey) {
        return false;
      }
      return isDelete(keyCode);
    }
    function isUndo(keyCode, shiftKey, metaKey, ctrlKey) {
      return keyCode === 90 && !shiftKey && controlOrMeta(metaKey, ctrlKey);
    }
    function isRedo(keyCode, shiftKey, metaKey, ctrlKey) {
      if (IS_APPLE) {
        return keyCode === 90 && metaKey && shiftKey;
      }
      return (keyCode === 89 && ctrlKey) || (keyCode === 90 && ctrlKey && shiftKey);
    }
    function isCopy(keyCode, shiftKey, metaKey, ctrlKey) {
      if (shiftKey) {
        return false;
      }
      if (keyCode === 67) {
        return IS_APPLE ? metaKey : ctrlKey;
      }
      return false;
    }
    function isCut(keyCode, shiftKey, metaKey, ctrlKey) {
      if (shiftKey) {
        return false;
      }
      if (keyCode === 88) {
        return IS_APPLE ? metaKey : ctrlKey;
      }
      return false;
    }
    function isArrowLeft(keyCode) {
      return keyCode === 37;
    }
    function isArrowRight(keyCode) {
      return keyCode === 39;
    }
    function isArrowUp(keyCode) {
      return keyCode === 38;
    }
    function isArrowDown(keyCode) {
      return keyCode === 40;
    }
    function isMoveBackward(keyCode, ctrlKey, altKey, metaKey) {
      return isArrowLeft(keyCode) && !ctrlKey && !metaKey && !altKey;
    }
    function isMoveToStart(keyCode, ctrlKey, shiftKey, altKey, metaKey) {
      return isArrowLeft(keyCode) && !altKey && !shiftKey && (ctrlKey || metaKey);
    }
    function isMoveForward(keyCode, ctrlKey, altKey, metaKey) {
      return isArrowRight(keyCode) && !ctrlKey && !metaKey && !altKey;
    }
    function isMoveToEnd(keyCode, ctrlKey, shiftKey, altKey, metaKey) {
      return isArrowRight(keyCode) && !altKey && !shiftKey && (ctrlKey || metaKey);
    }
    function isMoveUp(keyCode, ctrlKey, metaKey) {
      return isArrowUp(keyCode) && !ctrlKey && !metaKey;
    }
    function isMoveDown(keyCode, ctrlKey, metaKey) {
      return isArrowDown(keyCode) && !ctrlKey && !metaKey;
    }
    function isModifier(ctrlKey, shiftKey, altKey, metaKey) {
      return ctrlKey || shiftKey || altKey || metaKey;
    }
    function isSpace(keyCode) {
      return keyCode === 32;
    }
    function controlOrMeta(metaKey, ctrlKey) {
      if (IS_APPLE) {
        return metaKey;
      }
      return ctrlKey;
    }
    function isReturn(keyCode) {
      return keyCode === 13;
    }
    function isBackspace(keyCode) {
      return keyCode === 8;
    }
    function isEscape(keyCode) {
      return keyCode === 27;
    }
    function isDelete(keyCode) {
      return keyCode === 46;
    }
    function isSelectAll(keyCode, metaKey, ctrlKey) {
      return keyCode === 65 && controlOrMeta(metaKey, ctrlKey);
    }
    function $selectAll() {
      const root = $getRoot();
      const selection = root.select(0, root.getChildrenSize());
      $setSelection($normalizeSelection(selection));
    }
    function getCachedClassNameArray(classNamesTheme, classNameThemeType) {
      if (classNamesTheme.__lexicalClassNameCache === void 0) {
        classNamesTheme.__lexicalClassNameCache = {};
      }
      const classNamesCache = classNamesTheme.__lexicalClassNameCache;
      const cachedClassNames = classNamesCache[classNameThemeType];
      if (cachedClassNames !== void 0) {
        return cachedClassNames;
      }
      const classNames = classNamesTheme[classNameThemeType];
      if (typeof classNames === "string") {
        const classNamesArr = classNames.split(" ");
        classNamesCache[classNameThemeType] = classNamesArr;
        return classNamesArr;
      }
      return classNames;
    }
    function setMutatedNode(mutatedNodes2, registeredNodes, mutationListeners, node, mutation) {
      if (mutationListeners.size === 0) {
        return;
      }
      const nodeType = node.__type;
      const nodeKey = node.__key;
      const registeredNode = registeredNodes.get(nodeType);
      if (registeredNode === void 0) {
        throw Error(`Type ${nodeType} not in registeredNodes`);
      }
      const klass = registeredNode.klass;
      let mutatedNodesByType = mutatedNodes2.get(klass);
      if (mutatedNodesByType === void 0) {
        mutatedNodesByType = /* @__PURE__ */ new Map();
        mutatedNodes2.set(klass, mutatedNodesByType);
      }
      const prevMutation = mutatedNodesByType.get(nodeKey);
      const isMove = prevMutation === "destroyed" && mutation === "created";
      if (prevMutation === void 0 || isMove) {
        mutatedNodesByType.set(nodeKey, isMove ? "updated" : mutation);
      }
    }
    function $nodesOfType(klass) {
      const editorState = getActiveEditorState();
      const readOnly = editorState._readOnly;
      const klassType = klass.getType();
      const nodes = editorState._nodeMap;
      const nodesOfType = [];
      for (const [, node] of nodes) {
        if (node instanceof klass && node.__type === klassType && (readOnly || node.isAttached())) {
          nodesOfType.push(node);
        }
      }
      return nodesOfType;
    }
    function resolveElement(element, isBackward, focusOffset) {
      const parent = element.getParent();
      let offset = focusOffset;
      let block = element;
      if (parent !== null) {
        if (isBackward && focusOffset === 0) {
          offset = block.getIndexWithinParent();
          block = parent;
        } else if (!isBackward && focusOffset === block.getChildrenSize()) {
          offset = block.getIndexWithinParent() + 1;
          block = parent;
        }
      }
      return block.getChildAtIndex(isBackward ? offset - 1 : offset);
    }
    function $getAdjacentNode(focus, isBackward) {
      const focusOffset = focus.offset;
      if (focus.type === "element") {
        const block = focus.getNode();
        return resolveElement(block, isBackward, focusOffset);
      }
      const focusNode = focus.getNode();
      if ((isBackward && focusOffset === 0) || (!isBackward && focusOffset === focusNode.getTextContentSize())) {
        const possibleNode = isBackward ? focusNode.getPreviousSibling() : focusNode.getNextSibling();
        if (possibleNode === null) {
          return resolveElement(
            focusNode.getParentOrThrow(),
            isBackward,
            focusNode.getIndexWithinParent() + (isBackward ? 0 : 1),
          );
        }
        return possibleNode;
      }
      return null;
    }
    function isFirefoxClipboardEvents(editor) {
      const event = getWindow2(editor).event;
      const inputType = event?.inputType;
      return inputType === "insertFromPaste" || inputType === "insertFromPasteAsQuotation";
    }
    function dispatchCommand(editor, command, payload) {
      return triggerCommandListeners(editor, command, payload);
    }
    function $textContentRequiresDoubleLinebreakAtEnd(node) {
      return !$isRootNode(node) && !node.isLastChild() && !node.isInline();
    }
    function getElementByKeyOrThrow(editor, key) {
      const element = editor._keyToDOMMap.get(key);
      if (element === void 0) {
        throw Error(`Reconciliation: could not find DOM element for node key ${key}`);
      }
      return element;
    }
    function getParentElement(node) {
      const parentElement = node.assignedSlot || node.parentElement;
      return parentElement !== null && parentElement.nodeType === 11 ? parentElement.host : parentElement;
    }
    function scrollIntoViewIfNeeded(editor, selectionRect, rootElement) {
      const doc = rootElement.ownerDocument;
      const defaultView = doc.defaultView;
      if (defaultView === null) {
        return;
      }
      let { top: currentTop, bottom: currentBottom } = selectionRect;
      let targetTop = 0;
      let targetBottom = 0;
      let element = rootElement;
      while (element !== null) {
        const isBodyElement = element === doc.body;
        if (isBodyElement) {
          targetTop = 0;
          targetBottom = getWindow2(editor).innerHeight;
        } else {
          const targetRect = element.getBoundingClientRect();
          targetTop = targetRect.top;
          targetBottom = targetRect.bottom;
        }
        let diff = 0;
        if (currentTop < targetTop) {
          diff = -(targetTop - currentTop);
        } else if (currentBottom > targetBottom) {
          diff = currentBottom - targetBottom;
        }
        if (diff !== 0) {
          if (isBodyElement) {
            defaultView.scrollBy(0, diff);
          } else {
            const scrollTop = element.scrollTop;
            element.scrollTop += diff;
            const yOffset = element.scrollTop - scrollTop;
            currentTop -= yOffset;
            currentBottom -= yOffset;
          }
        }
        if (isBodyElement) {
          break;
        }
        element = getParentElement(element);
      }
    }
    function $hasUpdateTag(tag) {
      const editor = getActiveEditor();
      return editor._updateTags.has(tag);
    }
    function $addUpdateTag(tag) {
      errorOnReadOnly();
      const editor = getActiveEditor();
      editor._updateTags.add(tag);
    }
    function $maybeMoveChildrenSelectionToParent(parentNode) {
      const selection = $getSelection();
      if (!$isRangeSelection(selection) || !$isElementNode(parentNode)) {
        return selection;
      }
      const { anchor, focus } = selection;
      const anchorNode = anchor.getNode();
      const focusNode = focus.getNode();
      if ($hasAncestor(anchorNode, parentNode)) {
        anchor.set(parentNode.__key, 0, "element");
      }
      if ($hasAncestor(focusNode, parentNode)) {
        focus.set(parentNode.__key, 0, "element");
      }
      return selection;
    }
    function $hasAncestor(child, targetNode) {
      let parent = child.getParent();
      while (parent !== null) {
        if (parent.is(targetNode)) {
          return true;
        }
        parent = parent.getParent();
      }
      return false;
    }
    function getDefaultView(domElem) {
      const ownerDoc = domElem.ownerDocument;
      return ownerDoc?.defaultView || null;
    }
    function getWindow2(editor) {
      const windowObj = editor._window;
      if (windowObj === null) {
        throw Error("window object not found");
      }
      return windowObj;
    }
    function $isInlineElementOrDecoratorNode(node) {
      return ($isElementNode(node) && node.isInline()) || ($isDecoratorNode(node) && node.isInline());
    }
    function $getNearestRootOrShadowRoot(node) {
      let parent = node.getParentOrThrow();
      while (parent !== null) {
        if ($isRootOrShadowRoot(parent)) {
          return parent;
        }
        parent = parent.getParentOrThrow();
      }
      return parent;
    }
    function $isRootOrShadowRoot(node) {
      return $isRootNode(node) || ($isElementNode(node) && node.isShadowRoot());
    }
    function $copyNode(node) {
      const copy = node.constructor.clone(node);
      $setNodeKey(copy, null);
      return copy;
    }
    function $applyNodeReplacement(node) {
      const editor = getActiveEditor();
      const nodeType = node.constructor.getType();
      const registeredNode = editor._nodes.get(nodeType);
      if (registeredNode === void 0) {
        throw Error(
          `$initializeNode failed. Ensure node has been registered to the editor. You can do this by passing the node class via the "nodes" array in the editor config.`,
        );
      }
      const replaceFunc = registeredNode.replace;
      if (replaceFunc !== null) {
        const replacementNode = replaceFunc(node);
        if (!(replacementNode instanceof node.constructor)) {
          throw Error("$initializeNode failed. Ensure replacement node is a subclass of the original node.");
        }
        return replacementNode;
      }
      return node;
    }
    function errorOnInsertTextNodeOnRoot(node, insertNode) {
      const parentNode = node.getParent();
      if ($isRootNode(parentNode) && !$isElementNode(insertNode) && !$isDecoratorNode(insertNode)) {
        throw Error("Only element or decorator nodes can be inserted in to the root node");
      }
    }
    function createBlockCursorElement(editorConfig) {
      const theme2 = editorConfig.theme;
      const element = document.createElement("div");
      element.contentEditable = "false";
      element.setAttribute("data-lexical-cursor", "true");
      let blockCursorTheme = theme2.blockCursor;
      if (blockCursorTheme !== void 0) {
        if (typeof blockCursorTheme === "string") {
          const classNamesArr = blockCursorTheme.split(" ");
          blockCursorTheme = theme2.blockCursor = classNamesArr;
        }
        if (blockCursorTheme !== void 0) {
          element.classList.add(...blockCursorTheme);
        }
      }
      return element;
    }
    function needsBlockCursor(node) {
      return ($isDecoratorNode(node) || ($isElementNode(node) && !node.canBeEmpty())) && !node.isInline();
    }
    function removeDOMBlockCursorElement(blockCursorElement, editor, rootElement) {
      rootElement.style.removeProperty("caret-color");
      editor._blockCursorElement = null;
      const parentElement = blockCursorElement.parentElement;
      if (parentElement !== null) {
        parentElement.removeChild(blockCursorElement);
      }
    }
    function updateDOMBlockCursorElement(editor, rootElement, nextSelection) {
      let blockCursorElement = editor._blockCursorElement;
      if (
        $isRangeSelection(nextSelection) &&
        nextSelection.isCollapsed() &&
        nextSelection.anchor.type === "element" &&
        rootElement.contains(document.activeElement)
      ) {
        const anchor = nextSelection.anchor;
        const elementNode = anchor.getNode();
        const offset = anchor.offset;
        const elementNodeSize = elementNode.getChildrenSize();
        let isBlockCursor = false;
        let insertBeforeElement = null;
        if (offset === elementNodeSize) {
          const child = elementNode.getChildAtIndex(offset - 1);
          if (needsBlockCursor(child)) {
            isBlockCursor = true;
          }
        } else {
          const child = elementNode.getChildAtIndex(offset);
          if (needsBlockCursor(child)) {
            const sibling = child.getPreviousSibling();
            if (sibling === null || needsBlockCursor(sibling)) {
              isBlockCursor = true;
              insertBeforeElement = editor.getElementByKey(child.__key);
            }
          }
        }
        if (isBlockCursor) {
          const elementDOM = editor.getElementByKey(elementNode.__key);
          if (blockCursorElement === null) {
            editor._blockCursorElement = blockCursorElement = createBlockCursorElement(editor._config);
          }
          rootElement.style.caretColor = "transparent";
          if (insertBeforeElement === null) {
            elementDOM.appendChild(blockCursorElement);
          } else {
            elementDOM.insertBefore(blockCursorElement, insertBeforeElement);
          }
          return;
        }
      }
      if (blockCursorElement !== null) {
        removeDOMBlockCursorElement(blockCursorElement, editor, rootElement);
      }
    }
    function getDOMSelection(targetWindow) {
      return !CAN_USE_DOM ? null : (targetWindow || window).getSelection();
    }
    function $splitNode(node, offset) {
      let startNode = node.getChildAtIndex(offset);
      if (startNode == null) {
        startNode = node;
      }
      if ($isRootOrShadowRoot(node)) {
        throw Error("Can not call $splitNode() on root element");
      }
      const recurse = (currentNode) => {
        const parent = currentNode.getParentOrThrow();
        const isParentRoot = $isRootOrShadowRoot(parent);
        const nodeToMove = currentNode === startNode && !isParentRoot ? currentNode : $copyNode(currentNode);
        if (isParentRoot) {
          if (!($isElementNode(currentNode) && $isElementNode(nodeToMove))) {
            throw Error("Children of a root must be ElementNode");
          }
          currentNode.insertAfter(nodeToMove);
          return [currentNode, nodeToMove, nodeToMove];
        }
        const [leftTree2, rightTree2, newParent] = recurse(parent);
        const nextSiblings = currentNode.getNextSiblings();
        newParent.append(nodeToMove, ...nextSiblings);
        return [leftTree2, rightTree2, nodeToMove];
      };
      const [leftTree, rightTree] = recurse(startNode);
      return [leftTree, rightTree];
    }
    function $findMatchingParent(startingNode, findFn) {
      let curr = startingNode;
      while (curr !== $getRoot() && curr != null) {
        if (findFn(curr)) {
          return curr;
        }
        curr = curr.getParent();
      }
      return null;
    }
    function isHTMLAnchorElement(x) {
      return isHTMLElement2(x) && x.tagName === "A";
    }
    function isHTMLElement2(x) {
      return x.nodeType === 1;
    }
    function INTERNAL_$isBlock(node) {
      if ($isDecoratorNode(node) && !node.isInline()) {
        return true;
      }
      if (!$isElementNode(node) || $isRootOrShadowRoot(node)) {
        return false;
      }
      const firstChild = node.getFirstChild();
      const isLeafElement =
        firstChild === null || $isLineBreakNode(firstChild) || $isTextNode(firstChild) || firstChild.isInline();
      return !node.isInline() && node.canBeEmpty() !== false && isLeafElement;
    }
    function $getAncestor(node, predicate) {
      let parent = node;
      while (parent !== null && parent.getParent() !== null && !predicate(parent)) {
        parent = parent.getParentOrThrow();
      }
      return predicate(parent) ? parent : null;
    }
    function $garbageCollectDetachedDecorators(editor, pendingEditorState) {
      const currentDecorators = editor._decorators;
      const pendingDecorators = editor._pendingDecorators;
      let decorators = pendingDecorators || currentDecorators;
      const nodeMap = pendingEditorState._nodeMap;
      let key;
      for (key in decorators) {
        if (!nodeMap.has(key)) {
          if (decorators === currentDecorators) {
            decorators = cloneDecorators(editor);
          }
          delete decorators[key];
        }
      }
    }
    function $garbageCollectDetachedDeepChildNodes(node, parentKey, prevNodeMap, nodeMap, nodeMapDelete, dirtyNodes) {
      let child = node.getFirstChild();
      while (child !== null) {
        const childKey = child.__key;
        if (child.__parent === parentKey) {
          if ($isElementNode(child)) {
            $garbageCollectDetachedDeepChildNodes(child, childKey, prevNodeMap, nodeMap, nodeMapDelete, dirtyNodes);
          }
          if (!prevNodeMap.has(childKey)) {
            dirtyNodes.delete(childKey);
          }
          nodeMapDelete.push(childKey);
        }
        child = child.getNextSibling();
      }
    }
    function $garbageCollectDetachedNodes(prevEditorState, editorState, dirtyLeaves, dirtyElements) {
      const prevNodeMap = prevEditorState._nodeMap;
      const nodeMap = editorState._nodeMap;
      const nodeMapDelete = [];
      for (const [nodeKey] of dirtyElements) {
        const node = nodeMap.get(nodeKey);
        if (node !== void 0) {
          if (!node.isAttached()) {
            if ($isElementNode(node)) {
              $garbageCollectDetachedDeepChildNodes(node, nodeKey, prevNodeMap, nodeMap, nodeMapDelete, dirtyElements);
            }
            if (!prevNodeMap.has(nodeKey)) {
              dirtyElements.delete(nodeKey);
            }
            nodeMapDelete.push(nodeKey);
          }
        }
      }
      for (const nodeKey of nodeMapDelete) {
        nodeMap.delete(nodeKey);
      }
      for (const nodeKey of dirtyLeaves) {
        const node = nodeMap.get(nodeKey);
        if (node !== void 0 && !node.isAttached()) {
          if (!prevNodeMap.has(nodeKey)) {
            dirtyLeaves.delete(nodeKey);
          }
          nodeMap.delete(nodeKey);
        }
      }
    }
    let subTreeTextContent = "";
    let subTreeDirectionedTextContent = "";
    let editorTextContent = "";
    let activeEditorConfig;
    let activeEditor$1;
    let activeEditorNodes;
    let treatAllNodesAsDirty = false;
    let activeEditorStateReadOnly = false;
    let activeMutationListeners;
    let activeTextDirection = null;
    let activeDirtyElements;
    let activeDirtyLeaves;
    let activePrevNodeMap;
    let activeNextNodeMap;
    let activePrevKeyToDOMMap;
    let mutatedNodes;
    function destroyNode(key, parentDOM) {
      const node = activePrevNodeMap.get(key);
      if (parentDOM !== null) {
        const dom = getPrevElementByKeyOrThrow(key);
        if (dom.parentNode === parentDOM) {
          parentDOM.removeChild(dom);
        }
      }
      if (!activeNextNodeMap.has(key)) {
        activeEditor$1._keyToDOMMap.delete(key);
      }
      if ($isElementNode(node)) {
        const children = createChildrenArray(node, activePrevNodeMap);
        destroyChildren(children, 0, children.length - 1, null);
      }
      if (node !== void 0) {
        setMutatedNode(mutatedNodes, activeEditorNodes, activeMutationListeners, node, "destroyed");
      }
    }
    function destroyChildren(children, _startIndex, endIndex, dom) {
      let startIndex = _startIndex;
      for (; startIndex <= endIndex; ++startIndex) {
        const child = children[startIndex];
        if (child !== void 0) {
          destroyNode(child, dom);
        }
      }
    }
    function setTextAlign(domStyle, value) {
      domStyle.setProperty("text-align", value);
    }
    const DEFAULT_INDENT_VALUE = "40px";
    function setElementIndent(dom, indent) {
      const indentClassName = activeEditorConfig.theme.indent;
      if (typeof indentClassName === "string") {
        const elementHasClassName = dom.classList.contains(indentClassName);
        if (indent > 0 && !elementHasClassName) {
          dom.classList.add(indentClassName);
        } else if (indent < 1 && elementHasClassName) {
          dom.classList.remove(indentClassName);
        }
      }
      const indentationBaseValue =
        getComputedStyle(dom).getPropertyValue("--lexical-indent-base-value") || DEFAULT_INDENT_VALUE;
      dom.style.setProperty("padding-inline-start", indent === 0 ? "" : `calc(${indent} * ${indentationBaseValue})`);
    }
    function setElementFormat(dom, format) {
      const domStyle = dom.style;
      if (format === 0) {
        setTextAlign(domStyle, "");
      } else if (format === IS_ALIGN_LEFT) {
        setTextAlign(domStyle, "left");
      } else if (format === IS_ALIGN_CENTER) {
        setTextAlign(domStyle, "center");
      } else if (format === IS_ALIGN_RIGHT) {
        setTextAlign(domStyle, "right");
      } else if (format === IS_ALIGN_JUSTIFY) {
        setTextAlign(domStyle, "justify");
      } else if (format === IS_ALIGN_START) {
        setTextAlign(domStyle, "start");
      } else if (format === IS_ALIGN_END) {
        setTextAlign(domStyle, "end");
      }
    }
    function createNode(key, parentDOM, insertDOM) {
      const node = activeNextNodeMap.get(key);
      if (node === void 0) {
        throw Error("createNode: node does not exist in nodeMap");
      }
      const dom = node.createDOM(activeEditorConfig, activeEditor$1);
      storeDOMWithKey(key, dom, activeEditor$1);
      if ($isTextNode(node)) {
        dom.setAttribute("data-lexical-text", "true");
      } else if ($isDecoratorNode(node)) {
        dom.setAttribute("data-lexical-decorator", "true");
      }
      if ($isElementNode(node)) {
        const indent = node.__indent;
        const childrenSize = node.__size;
        if (indent !== 0) {
          setElementIndent(dom, indent);
        }
        if (childrenSize !== 0) {
          const endIndex = childrenSize - 1;
          const children = createChildrenArray(node, activeNextNodeMap);
          createChildrenWithDirection(children, endIndex, node, dom);
        }
        const format = node.__format;
        if (format !== 0) {
          setElementFormat(dom, format);
        }
        if (!node.isInline()) {
          reconcileElementTerminatingLineBreak(null, node, dom);
        }
        if ($textContentRequiresDoubleLinebreakAtEnd(node)) {
          subTreeTextContent += DOUBLE_LINE_BREAK;
          editorTextContent += DOUBLE_LINE_BREAK;
        }
      } else {
        const text2 = node.getTextContent();
        if ($isDecoratorNode(node)) {
          const decorator = node.decorate(activeEditor$1, activeEditorConfig);
          if (decorator !== null) {
            reconcileDecorator(key, decorator);
          }
          dom.contentEditable = "false";
        } else if ($isTextNode(node)) {
          if (!node.isDirectionless()) {
            subTreeDirectionedTextContent += text2;
          }
        }
        subTreeTextContent += text2;
        editorTextContent += text2;
      }
      if (parentDOM !== null) {
        if (insertDOM != null) {
          parentDOM.insertBefore(dom, insertDOM);
        } else {
          const possibleLineBreak = parentDOM.__lexicalLineBreak;
          if (possibleLineBreak != null) {
            parentDOM.insertBefore(dom, possibleLineBreak);
          } else {
            parentDOM.appendChild(dom);
          }
        }
      }
      Object.freeze(node);
      setMutatedNode(mutatedNodes, activeEditorNodes, activeMutationListeners, node, "created");
      return dom;
    }
    function createChildrenWithDirection(children, endIndex, element, dom) {
      const previousSubTreeDirectionedTextContent = subTreeDirectionedTextContent;
      subTreeDirectionedTextContent = "";
      createChildren(children, element, 0, endIndex, dom, null);
      reconcileBlockDirection(element, dom);
      subTreeDirectionedTextContent = previousSubTreeDirectionedTextContent;
    }
    function createChildren(children, element, _startIndex, endIndex, dom, insertDOM) {
      const previousSubTreeTextContent = subTreeTextContent;
      subTreeTextContent = "";
      let startIndex = _startIndex;
      for (; startIndex <= endIndex; ++startIndex) {
        createNode(children[startIndex], dom, insertDOM);
      }
      if ($textContentRequiresDoubleLinebreakAtEnd(element)) {
        subTreeTextContent += DOUBLE_LINE_BREAK;
      }
      dom.__lexicalTextContent = subTreeTextContent;
      subTreeTextContent = previousSubTreeTextContent + subTreeTextContent;
    }
    function isLastChildLineBreakOrDecorator(childKey, nodeMap) {
      const node = nodeMap.get(childKey);
      return $isLineBreakNode(node) || ($isDecoratorNode(node) && node.isInline());
    }
    function reconcileElementTerminatingLineBreak(prevElement, nextElement, dom) {
      const prevLineBreak =
        prevElement !== null &&
        (prevElement.__size === 0 || isLastChildLineBreakOrDecorator(prevElement.__last, activePrevNodeMap));
      const nextLineBreak =
        nextElement.__size === 0 || isLastChildLineBreakOrDecorator(nextElement.__last, activeNextNodeMap);
      if (prevLineBreak) {
        if (!nextLineBreak) {
          const element = dom.__lexicalLineBreak;
          if (element != null) {
            dom.removeChild(element);
          }
          dom.__lexicalLineBreak = null;
        }
      } else if (nextLineBreak) {
        const element = document.createElement("br");
        dom.__lexicalLineBreak = element;
        dom.appendChild(element);
      }
    }
    function reconcileBlockDirection(element, dom) {
      const previousSubTreeDirectionTextContent =
        // @ts-expect-error: internal field
        dom.__lexicalDirTextContent;
      const previousDirection = dom.__lexicalDir;
      if (
        previousSubTreeDirectionTextContent !== subTreeDirectionedTextContent ||
        previousDirection !== activeTextDirection
      ) {
        const hasEmptyDirectionedTextContent = subTreeDirectionedTextContent === "";
        const direction = hasEmptyDirectionedTextContent
          ? activeTextDirection
          : getTextDirection(subTreeDirectionedTextContent);
        if (direction !== previousDirection) {
          const classList = dom.classList;
          const theme2 = activeEditorConfig.theme;
          let previousDirectionTheme = previousDirection !== null ? theme2[previousDirection] : void 0;
          let nextDirectionTheme = direction !== null ? theme2[direction] : void 0;
          if (previousDirectionTheme !== void 0) {
            if (typeof previousDirectionTheme === "string") {
              const classNamesArr = previousDirectionTheme.split(" ");
              previousDirectionTheme = theme2[previousDirection] = classNamesArr;
            }
            classList.remove(...previousDirectionTheme);
          }
          if (direction === null || (hasEmptyDirectionedTextContent && direction === "ltr")) {
            dom.removeAttribute("dir");
          } else {
            if (nextDirectionTheme !== void 0) {
              if (typeof nextDirectionTheme === "string") {
                const classNamesArr = nextDirectionTheme.split(" ");
                nextDirectionTheme = theme2[direction] = classNamesArr;
              }
              if (nextDirectionTheme !== void 0) {
                classList.add(...nextDirectionTheme);
              }
            }
            dom.dir = direction;
          }
          if (!activeEditorStateReadOnly) {
            const writableNode = element.getWritable();
            writableNode.__dir = direction;
          }
        }
        activeTextDirection = direction;
        dom.__lexicalDirTextContent = subTreeDirectionedTextContent;
        dom.__lexicalDir = direction;
      }
    }
    function reconcileChildrenWithDirection(prevElement, nextElement, dom) {
      const previousSubTreeDirectionTextContent = subTreeDirectionedTextContent;
      subTreeDirectionedTextContent = "";
      reconcileChildren(prevElement, nextElement, dom);
      reconcileBlockDirection(nextElement, dom);
      subTreeDirectionedTextContent = previousSubTreeDirectionTextContent;
    }
    function createChildrenArray(element, nodeMap) {
      const children = [];
      let nodeKey = element.__first;
      while (nodeKey !== null) {
        const node = nodeMap.get(nodeKey);
        if (node === void 0) {
          throw Error("createChildrenArray: node does not exist in nodeMap");
        }
        children.push(nodeKey);
        nodeKey = node.__next;
      }
      return children;
    }
    function reconcileChildren(prevElement, nextElement, dom) {
      const previousSubTreeTextContent = subTreeTextContent;
      const prevChildrenSize = prevElement.__size;
      const nextChildrenSize = nextElement.__size;
      subTreeTextContent = "";
      if (prevChildrenSize === 1 && nextChildrenSize === 1) {
        const prevFirstChildKey = prevElement.__first;
        const nextFrstChildKey = nextElement.__first;
        if (prevFirstChildKey === nextFrstChildKey) {
          reconcileNode(prevFirstChildKey, dom);
        } else {
          const lastDOM = getPrevElementByKeyOrThrow(prevFirstChildKey);
          const replacementDOM = createNode(nextFrstChildKey, null, null);
          dom.replaceChild(replacementDOM, lastDOM);
          destroyNode(prevFirstChildKey, null);
        }
      } else {
        const prevChildren = createChildrenArray(prevElement, activePrevNodeMap);
        const nextChildren = createChildrenArray(nextElement, activeNextNodeMap);
        if (prevChildrenSize === 0) {
          if (nextChildrenSize !== 0) {
            createChildren(nextChildren, nextElement, 0, nextChildrenSize - 1, dom, null);
          }
        } else if (nextChildrenSize === 0) {
          if (prevChildrenSize !== 0) {
            const lexicalLineBreak = dom.__lexicalLineBreak;
            const canUseFastPath = lexicalLineBreak == null;
            destroyChildren(prevChildren, 0, prevChildrenSize - 1, canUseFastPath ? null : dom);
            if (canUseFastPath) {
              dom.textContent = "";
            }
          }
        } else {
          reconcileNodeChildren(nextElement, prevChildren, nextChildren, prevChildrenSize, nextChildrenSize, dom);
        }
      }
      if ($textContentRequiresDoubleLinebreakAtEnd(nextElement)) {
        subTreeTextContent += DOUBLE_LINE_BREAK;
      }
      dom.__lexicalTextContent = subTreeTextContent;
      subTreeTextContent = previousSubTreeTextContent + subTreeTextContent;
    }
    function reconcileNode(key, parentDOM) {
      const prevNode = activePrevNodeMap.get(key);
      let nextNode = activeNextNodeMap.get(key);
      if (prevNode === void 0 || nextNode === void 0) {
        throw Error("reconcileNode: prevNode or nextNode does not exist in nodeMap");
      }
      const isDirty = treatAllNodesAsDirty || activeDirtyLeaves.has(key) || activeDirtyElements.has(key);
      const dom = getElementByKeyOrThrow(activeEditor$1, key);
      if (prevNode === nextNode && !isDirty) {
        if ($isElementNode(prevNode)) {
          const previousSubTreeTextContent = dom.__lexicalTextContent;
          if (previousSubTreeTextContent !== void 0) {
            subTreeTextContent += previousSubTreeTextContent;
            editorTextContent += previousSubTreeTextContent;
          }
          const previousSubTreeDirectionTextContent = dom.__lexicalDirTextContent;
          if (previousSubTreeDirectionTextContent !== void 0) {
            subTreeDirectionedTextContent += previousSubTreeDirectionTextContent;
          }
        } else {
          const text2 = prevNode.getTextContent();
          if ($isTextNode(prevNode) && !prevNode.isDirectionless()) {
            subTreeDirectionedTextContent += text2;
          }
          editorTextContent += text2;
          subTreeTextContent += text2;
        }
        return dom;
      }
      if (prevNode !== nextNode && isDirty) {
        setMutatedNode(mutatedNodes, activeEditorNodes, activeMutationListeners, nextNode, "updated");
      }
      if (nextNode.updateDOM(prevNode, dom, activeEditorConfig)) {
        const replacementDOM = createNode(key, null, null);
        if (parentDOM === null) {
          throw Error("reconcileNode: parentDOM is null");
        }
        parentDOM.replaceChild(replacementDOM, dom);
        destroyNode(key, null);
        return replacementDOM;
      }
      if ($isElementNode(prevNode) && $isElementNode(nextNode)) {
        const nextIndent = nextNode.__indent;
        if (nextIndent !== prevNode.__indent) {
          setElementIndent(dom, nextIndent);
        }
        const nextFormat = nextNode.__format;
        if (nextFormat !== prevNode.__format) {
          setElementFormat(dom, nextFormat);
        }
        if (isDirty) {
          reconcileChildrenWithDirection(prevNode, nextNode, dom);
          if (!$isRootNode(nextNode) && !nextNode.isInline()) {
            reconcileElementTerminatingLineBreak(prevNode, nextNode, dom);
          }
        }
        if ($textContentRequiresDoubleLinebreakAtEnd(nextNode)) {
          subTreeTextContent += DOUBLE_LINE_BREAK;
          editorTextContent += DOUBLE_LINE_BREAK;
        }
      } else {
        const text2 = nextNode.getTextContent();
        if ($isDecoratorNode(nextNode)) {
          const decorator = nextNode.decorate(activeEditor$1, activeEditorConfig);
          if (decorator !== null) {
            reconcileDecorator(key, decorator);
          }
        } else if ($isTextNode(nextNode) && !nextNode.isDirectionless()) {
          subTreeDirectionedTextContent += text2;
        }
        subTreeTextContent += text2;
        editorTextContent += text2;
      }
      if (!activeEditorStateReadOnly && $isRootNode(nextNode) && nextNode.__cachedText !== editorTextContent) {
        const nextRootNode = nextNode.getWritable();
        nextRootNode.__cachedText = editorTextContent;
        nextNode = nextRootNode;
      }
      Object.freeze(nextNode);
      return dom;
    }
    function reconcileDecorator(key, decorator) {
      let pendingDecorators = activeEditor$1._pendingDecorators;
      const currentDecorators = activeEditor$1._decorators;
      if (pendingDecorators === null) {
        if (currentDecorators[key] === decorator) {
          return;
        }
        pendingDecorators = cloneDecorators(activeEditor$1);
      }
      pendingDecorators[key] = decorator;
    }
    function getFirstChild(element) {
      return element.firstChild;
    }
    function getNextSibling(element) {
      let nextSibling = element.nextSibling;
      if (nextSibling !== null && nextSibling === activeEditor$1._blockCursorElement) {
        nextSibling = nextSibling.nextSibling;
      }
      return nextSibling;
    }
    function reconcileNodeChildren(
      nextElement,
      prevChildren,
      nextChildren,
      prevChildrenLength,
      nextChildrenLength,
      dom,
    ) {
      const prevEndIndex = prevChildrenLength - 1;
      const nextEndIndex = nextChildrenLength - 1;
      let prevChildrenSet;
      let nextChildrenSet;
      let siblingDOM = getFirstChild(dom);
      let prevIndex = 0;
      let nextIndex = 0;
      while (prevIndex <= prevEndIndex && nextIndex <= nextEndIndex) {
        const prevKey = prevChildren[prevIndex];
        const nextKey = nextChildren[nextIndex];
        if (prevKey === nextKey) {
          siblingDOM = getNextSibling(reconcileNode(nextKey, dom));
          prevIndex++;
          nextIndex++;
        } else {
          if (prevChildrenSet === void 0) {
            prevChildrenSet = new Set(prevChildren);
          }
          if (nextChildrenSet === void 0) {
            nextChildrenSet = new Set(nextChildren);
          }
          const nextHasPrevKey = nextChildrenSet.has(prevKey);
          const prevHasNextKey = prevChildrenSet.has(nextKey);
          if (!nextHasPrevKey) {
            siblingDOM = getNextSibling(getPrevElementByKeyOrThrow(prevKey));
            destroyNode(prevKey, dom);
            prevIndex++;
          } else if (!prevHasNextKey) {
            createNode(nextKey, dom, siblingDOM);
            nextIndex++;
          } else {
            const childDOM = getElementByKeyOrThrow(activeEditor$1, nextKey);
            if (childDOM === siblingDOM) {
              siblingDOM = getNextSibling(reconcileNode(nextKey, dom));
            } else {
              if (siblingDOM != null) {
                dom.insertBefore(childDOM, siblingDOM);
              } else {
                dom.appendChild(childDOM);
              }
              reconcileNode(nextKey, dom);
            }
            prevIndex++;
            nextIndex++;
          }
        }
      }
      const appendNewChildren = prevIndex > prevEndIndex;
      const removeOldChildren = nextIndex > nextEndIndex;
      if (appendNewChildren && !removeOldChildren) {
        const previousNode = nextChildren[nextEndIndex + 1];
        const insertDOM = previousNode === void 0 ? null : activeEditor$1.getElementByKey(previousNode);
        createChildren(nextChildren, nextElement, nextIndex, nextEndIndex, dom, insertDOM);
      } else if (removeOldChildren && !appendNewChildren) {
        destroyChildren(prevChildren, prevIndex, prevEndIndex, dom);
      }
    }
    function reconcileRoot(prevEditorState, nextEditorState, editor, dirtyType, dirtyElements, dirtyLeaves) {
      subTreeTextContent = "";
      editorTextContent = "";
      subTreeDirectionedTextContent = "";
      treatAllNodesAsDirty = dirtyType === FULL_RECONCILE;
      activeTextDirection = null;
      activeEditor$1 = editor;
      activeEditorConfig = editor._config;
      activeEditorNodes = editor._nodes;
      activeMutationListeners = activeEditor$1._listeners.mutation;
      activeDirtyElements = dirtyElements;
      activeDirtyLeaves = dirtyLeaves;
      activePrevNodeMap = prevEditorState._nodeMap;
      activeNextNodeMap = nextEditorState._nodeMap;
      activeEditorStateReadOnly = nextEditorState._readOnly;
      activePrevKeyToDOMMap = new Map(editor._keyToDOMMap);
      const currentMutatedNodes = /* @__PURE__ */ new Map();
      mutatedNodes = currentMutatedNodes;
      reconcileNode("root", null);
      activeEditor$1 = void 0;
      activeEditorNodes = void 0;
      activeDirtyElements = void 0;
      activeDirtyLeaves = void 0;
      activePrevNodeMap = void 0;
      activeNextNodeMap = void 0;
      activeEditorConfig = void 0;
      activePrevKeyToDOMMap = void 0;
      mutatedNodes = void 0;
      return currentMutatedNodes;
    }
    function storeDOMWithKey(key, dom, editor) {
      const keyToDOMMap = editor._keyToDOMMap;
      dom[`__lexicalKey_${editor._key}`] = key;
      keyToDOMMap.set(key, dom);
    }
    function getPrevElementByKeyOrThrow(key) {
      const element = activePrevKeyToDOMMap.get(key);
      if (element === void 0) {
        throw Error(`Reconciliation: could not find DOM element for node key ${key}`);
      }
      return element;
    }
    const PASS_THROUGH_COMMAND = Object.freeze({});
    const ANDROID_COMPOSITION_LATENCY = 30;
    const rootElementEvents = [
      ["keydown", onKeyDown],
      ["pointerdown", onPointerDown],
      ["compositionstart", onCompositionStart],
      ["compositionend", onCompositionEnd],
      ["input", onInput],
      ["click", onClick],
      ["cut", PASS_THROUGH_COMMAND],
      ["copy", PASS_THROUGH_COMMAND],
      ["dragstart", PASS_THROUGH_COMMAND],
      ["dragover", PASS_THROUGH_COMMAND],
      ["dragend", PASS_THROUGH_COMMAND],
      ["paste", PASS_THROUGH_COMMAND],
      ["focus", PASS_THROUGH_COMMAND],
      ["blur", PASS_THROUGH_COMMAND],
      ["drop", PASS_THROUGH_COMMAND],
    ];
    if (CAN_USE_BEFORE_INPUT) {
      rootElementEvents.push(["beforeinput", (event, editor) => onBeforeInput(event, editor)]);
    }
    let lastKeyDownTimeStamp = 0;
    let lastKeyCode = 0;
    let lastBeforeInputInsertTextTimeStamp = 0;
    let unprocessedBeforeInputData = null;
    let rootElementsRegistered = 0;
    let isSelectionChangeFromDOMUpdate = false;
    let isSelectionChangeFromMouseDown = false;
    let isInsertLineBreak = false;
    let isFirefoxEndingComposition = false;
    let collapsedSelectionFormat = [0, "", 0, "root", 0];
    function $shouldPreventDefaultAndInsertText(selection, domTargetRange, text2, timeStamp, isBeforeInput) {
      const anchor = selection.anchor;
      const focus = selection.focus;
      const anchorNode = anchor.getNode();
      const editor = getActiveEditor();
      const domSelection = getDOMSelection(editor._window);
      const domAnchorNode = domSelection !== null ? domSelection.anchorNode : null;
      const anchorKey = anchor.key;
      const backingAnchorElement = editor.getElementByKey(anchorKey);
      const textLength = text2.length;
      return (
        anchorKey !== focus.key || // If we're working with a non-text node.
        !$isTextNode(anchorNode) || // If we are replacing a range with a single character or grapheme, and not composing.
        (((!isBeforeInput &&
          (!CAN_USE_BEFORE_INPUT || // We check to see if there has been
            // a recent beforeinput event for "textInput". If there has been one in the last
            // 50ms then we proceed as normal. However, if there is not, then this is likely
            // a dangling `input` event caused by execCommand('insertText').
            lastBeforeInputInsertTextTimeStamp < timeStamp + 50)) ||
          (anchorNode.isDirty() && textLength < 2) ||
          doesContainGrapheme(text2)) &&
          anchor.offset !== focus.offset &&
          !anchorNode.isComposing()) || // Any non standard text node.
        $isTokenOrSegmented(anchorNode) || // If the text length is more than a single character and we're either
        // dealing with this in "beforeinput" or where the node has already recently
        // been changed (thus is dirty).
        (anchorNode.isDirty() && textLength > 1) || // If the DOM selection element is not the same as the backing node during beforeinput.
        ((isBeforeInput || !CAN_USE_BEFORE_INPUT) &&
          backingAnchorElement !== null &&
          !anchorNode.isComposing() &&
          domAnchorNode !== getDOMTextNode(backingAnchorElement)) || // If TargetRange is not the same as the DOM selection; browser trying to edit random parts
        // of the editor.
        (domSelection !== null &&
          domTargetRange !== null &&
          (!domTargetRange.collapsed ||
            domTargetRange.startContainer !== domSelection.anchorNode ||
            domTargetRange.startOffset !== domSelection.anchorOffset)) || // Check if we're changing from bold to italics, or some other format.
        anchorNode.getFormat() !== selection.format ||
        anchorNode.getStyle() !== selection.style || // One last set of heuristics to check against.
        $shouldInsertTextAfterOrBeforeTextNode(selection, anchorNode)
      );
    }
    function shouldSkipSelectionChange(domNode, offset) {
      return (
        domNode !== null &&
        domNode.nodeValue !== null &&
        domNode.nodeType === DOM_TEXT_TYPE &&
        offset !== 0 &&
        offset !== domNode.nodeValue.length
      );
    }
    function onSelectionChange(domSelection, editor, isActive) {
      const { anchorNode: anchorDOM, anchorOffset, focusNode: focusDOM, focusOffset } = domSelection;
      if (isSelectionChangeFromDOMUpdate) {
        isSelectionChangeFromDOMUpdate = false;
        if (shouldSkipSelectionChange(anchorDOM, anchorOffset) && shouldSkipSelectionChange(focusDOM, focusOffset)) {
          return;
        }
      }
      updateEditor(editor, () => {
        if (!isActive) {
          $setSelection(null);
          return;
        }
        if (!isSelectionWithinEditor(editor, anchorDOM, focusDOM)) {
          return;
        }
        const selection = $getSelection();
        if ($isRangeSelection(selection)) {
          const anchor = selection.anchor;
          const anchorNode = anchor.getNode();
          if (selection.isCollapsed()) {
            if (domSelection.type === "Range" && domSelection.anchorNode === domSelection.focusNode) {
              selection.dirty = true;
            }
            const windowEvent = getWindow2(editor).event;
            const currentTimeStamp = windowEvent ? windowEvent.timeStamp : performance.now();
            const [lastFormat, lastStyle, lastOffset, lastKey, timeStamp] = collapsedSelectionFormat;
            const root = $getRoot();
            const isRootTextContentEmpty = editor.isComposing() === false && root.getTextContent() === "";
            if (currentTimeStamp < timeStamp + 200 && anchor.offset === lastOffset && anchor.key === lastKey) {
              selection.format = lastFormat;
              selection.style = lastStyle;
            } else {
              if (anchor.type === "text") {
                if (!$isTextNode(anchorNode)) {
                  throw Error("Point.getNode() must return TextNode when type is text");
                }
                selection.format = anchorNode.getFormat();
                selection.style = anchorNode.getStyle();
              } else if (anchor.type === "element" && !isRootTextContentEmpty) {
                selection.format = 0;
                selection.style = "";
              }
            }
          } else {
            let combinedFormat = IS_ALL_FORMATTING;
            let hasTextNodes = false;
            const nodes = selection.getNodes();
            const nodesLength = nodes.length;
            for (let i = 0; i < nodesLength; i++) {
              const node = nodes[i];
              if ($isTextNode(node)) {
                hasTextNodes = true;
                combinedFormat &= node.getFormat();
                if (combinedFormat === 0) {
                  break;
                }
              }
            }
            selection.format = hasTextNodes ? combinedFormat : 0;
          }
        }
        dispatchCommand(editor, SELECTION_CHANGE_COMMAND, void 0);
      });
    }
    function onClick(event, editor) {
      updateEditor(editor, () => {
        const selection = $getSelection();
        const domSelection = getDOMSelection(editor._window);
        const lastSelection = $getPreviousSelection();
        if (domSelection) {
          if ($isRangeSelection(selection)) {
            const anchor = selection.anchor;
            const anchorNode = anchor.getNode();
            if (
              anchor.type === "element" &&
              anchor.offset === 0 &&
              selection.isCollapsed() &&
              !$isRootNode(anchorNode) &&
              $getRoot().getChildrenSize() === 1 &&
              anchorNode.getTopLevelElementOrThrow().isEmpty() &&
              lastSelection !== null &&
              selection.is(lastSelection)
            ) {
              domSelection.removeAllRanges();
              selection.dirty = true;
            } else if (event.detail === 3 && !selection.isCollapsed()) {
              const focus = selection.focus;
              const focusNode = focus.getNode();
              if (anchorNode !== focusNode) {
                if ($isElementNode(anchorNode)) {
                  anchorNode.select(0);
                } else {
                  anchorNode.getParentOrThrow().select(0);
                }
              }
            }
          } else if (event.pointerType === "touch") {
            const domAnchorNode = domSelection.anchorNode;
            if (domAnchorNode !== null) {
              const nodeType = domAnchorNode.nodeType;
              if (nodeType === DOM_ELEMENT_TYPE || nodeType === DOM_TEXT_TYPE) {
                const newSelection = internalCreateRangeSelection(lastSelection, domSelection, editor, event);
                $setSelection(newSelection);
              }
            }
          }
        }
        dispatchCommand(editor, CLICK_COMMAND, event);
      });
    }
    function onPointerDown(event, editor) {
      const target = event.target;
      const pointerType = event.pointerType;
      if (target instanceof Node && pointerType !== "touch") {
        updateEditor(editor, () => {
          if (!$isSelectionCapturedInDecorator(target)) {
            isSelectionChangeFromMouseDown = true;
          }
        });
      }
    }
    function getTargetRange(event) {
      if (!event.getTargetRanges) {
        return null;
      }
      const targetRanges = event.getTargetRanges();
      if (targetRanges.length === 0) {
        return null;
      }
      return targetRanges[0];
    }
    function $canRemoveText(anchorNode, focusNode) {
      return (
        anchorNode !== focusNode ||
        $isElementNode(anchorNode) ||
        $isElementNode(focusNode) ||
        !anchorNode.isToken() ||
        !focusNode.isToken()
      );
    }
    function isPossiblyAndroidKeyPress(timeStamp) {
      return lastKeyCode === 229 && timeStamp < lastKeyDownTimeStamp + ANDROID_COMPOSITION_LATENCY;
    }
    function onBeforeInput(event, editor) {
      const inputType = event.inputType;
      const targetRange = getTargetRange(event);
      if (
        inputType === "deleteCompositionText" || // If we're pasting in FF, we shouldn't get this event
        // as the `paste` event should have triggered, unless the
        // user has dom.event.clipboardevents.enabled disabled in
        // about:config. In that case, we need to process the
        // pasted content in the DOM mutation phase.
        (IS_FIREFOX && isFirefoxClipboardEvents(editor))
      ) {
        return;
      }
      if (inputType === "insertCompositionText") {
        return;
      }
      updateEditor(editor, () => {
        const selection = $getSelection();
        if (inputType === "deleteContentBackward") {
          if (selection === null) {
            const prevSelection = $getPreviousSelection();
            if (!$isRangeSelection(prevSelection)) {
              return;
            }
            $setSelection(prevSelection.clone());
          }
          if ($isRangeSelection(selection)) {
            if (IS_ANDROID) {
              $setCompositionKey(selection.anchor.key);
            }
            if (
              isPossiblyAndroidKeyPress(event.timeStamp) &&
              editor.isComposing() &&
              selection.anchor.key === selection.focus.key
            ) {
              $setCompositionKey(null);
              lastKeyDownTimeStamp = 0;
              setTimeout(() => {
                updateEditor(editor, () => {
                  $setCompositionKey(null);
                });
              }, ANDROID_COMPOSITION_LATENCY);
              if ($isRangeSelection(selection)) {
                const anchorNode2 = selection.anchor.getNode();
                anchorNode2.markDirty();
                selection.format = anchorNode2.getFormat();
                if (!$isTextNode(anchorNode2)) {
                  throw Error("Anchor node must be a TextNode");
                }
                selection.style = anchorNode2.getStyle();
              }
              const selectedText = selection.anchor.getNode().getTextContent();
              if (selectedText.length <= 1) {
                event.preventDefault();
                dispatchCommand(editor, DELETE_CHARACTER_COMMAND, true);
              }
            } else {
              $setCompositionKey(null);
              event.preventDefault();
              dispatchCommand(editor, DELETE_CHARACTER_COMMAND, true);
            }
            return;
          }
        }
        if (!$isRangeSelection(selection)) {
          return;
        }
        const data = event.data;
        if (unprocessedBeforeInputData !== null) {
          $updateSelectedTextFromDOM(false, editor, unprocessedBeforeInputData);
        }
        if (
          (!selection.dirty || unprocessedBeforeInputData !== null) &&
          selection.isCollapsed() &&
          !$isRootNode(selection.anchor.getNode()) &&
          targetRange !== null
        ) {
          selection.applyDOMRange(targetRange);
        }
        unprocessedBeforeInputData = null;
        const anchor = selection.anchor;
        const focus = selection.focus;
        const anchorNode = anchor.getNode();
        const focusNode = focus.getNode();
        if (inputType === "insertText" || inputType === "insertTranspose") {
          if (data === "\n") {
            event.preventDefault();
            dispatchCommand(editor, INSERT_LINE_BREAK_COMMAND, false);
          } else if (data === DOUBLE_LINE_BREAK) {
            event.preventDefault();
            dispatchCommand(editor, INSERT_PARAGRAPH_COMMAND, void 0);
          } else if (data == null && event.dataTransfer) {
            const text2 = event.dataTransfer.getData("text/plain");
            event.preventDefault();
            selection.insertRawText(text2);
          } else if (
            data != null &&
            $shouldPreventDefaultAndInsertText(selection, targetRange, data, event.timeStamp, true)
          ) {
            event.preventDefault();
            dispatchCommand(editor, CONTROLLED_TEXT_INSERTION_COMMAND, data);
          } else {
            unprocessedBeforeInputData = data;
          }
          lastBeforeInputInsertTextTimeStamp = event.timeStamp;
          return;
        }
        event.preventDefault();
        switch (inputType) {
          case "insertFromYank":
          case "insertFromDrop":
          case "insertReplacementText": {
            dispatchCommand(editor, CONTROLLED_TEXT_INSERTION_COMMAND, event);
            break;
          }
          case "insertFromComposition": {
            $setCompositionKey(null);
            dispatchCommand(editor, CONTROLLED_TEXT_INSERTION_COMMAND, event);
            break;
          }
          case "insertLineBreak": {
            $setCompositionKey(null);
            dispatchCommand(editor, INSERT_LINE_BREAK_COMMAND, false);
            break;
          }
          case "insertParagraph": {
            $setCompositionKey(null);
            if (isInsertLineBreak && !IS_IOS) {
              isInsertLineBreak = false;
              dispatchCommand(editor, INSERT_LINE_BREAK_COMMAND, false);
            } else {
              dispatchCommand(editor, INSERT_PARAGRAPH_COMMAND, void 0);
            }
            break;
          }
          case "insertFromPaste":
          case "insertFromPasteAsQuotation": {
            dispatchCommand(editor, PASTE_COMMAND, event);
            break;
          }
          case "deleteByComposition": {
            if ($canRemoveText(anchorNode, focusNode)) {
              dispatchCommand(editor, REMOVE_TEXT_COMMAND, event);
            }
            break;
          }
          case "deleteByDrag":
          case "deleteByCut": {
            dispatchCommand(editor, REMOVE_TEXT_COMMAND, event);
            break;
          }
          case "deleteContent": {
            dispatchCommand(editor, DELETE_CHARACTER_COMMAND, false);
            break;
          }
          case "deleteWordBackward": {
            dispatchCommand(editor, DELETE_WORD_COMMAND, true);
            break;
          }
          case "deleteWordForward": {
            dispatchCommand(editor, DELETE_WORD_COMMAND, false);
            break;
          }
          case "deleteHardLineBackward":
          case "deleteSoftLineBackward": {
            dispatchCommand(editor, DELETE_LINE_COMMAND, true);
            break;
          }
          case "deleteContentForward":
          case "deleteHardLineForward":
          case "deleteSoftLineForward": {
            dispatchCommand(editor, DELETE_LINE_COMMAND, false);
            break;
          }
          case "formatStrikeThrough": {
            dispatchCommand(editor, FORMAT_TEXT_COMMAND, "strikethrough");
            break;
          }
          case "formatBold": {
            dispatchCommand(editor, FORMAT_TEXT_COMMAND, "bold");
            break;
          }
          case "formatItalic": {
            dispatchCommand(editor, FORMAT_TEXT_COMMAND, "italic");
            break;
          }
          case "formatUnderline": {
            dispatchCommand(editor, FORMAT_TEXT_COMMAND, "underline");
            break;
          }
          case "historyUndo": {
            dispatchCommand(editor, UNDO_COMMAND, void 0);
            break;
          }
          case "historyRedo": {
            dispatchCommand(editor, REDO_COMMAND, void 0);
            break;
          }
        }
      });
    }
    function onInput(event, editor) {
      event.stopPropagation();
      updateEditor(editor, () => {
        const selection = $getSelection();
        const data = event.data;
        const targetRange = getTargetRange(event);
        if (
          data != null &&
          $isRangeSelection(selection) &&
          $shouldPreventDefaultAndInsertText(selection, targetRange, data, event.timeStamp, false)
        ) {
          if (isFirefoxEndingComposition) {
            onCompositionEndImpl(editor, data);
            isFirefoxEndingComposition = false;
          }
          const anchor = selection.anchor;
          const anchorNode = anchor.getNode();
          const domSelection = getDOMSelection(editor._window);
          if (domSelection === null) {
            return;
          }
          const offset = anchor.offset;
          if (
            !CAN_USE_BEFORE_INPUT ||
            selection.isCollapsed() ||
            !$isTextNode(anchorNode) ||
            domSelection.anchorNode === null ||
            anchorNode.getTextContent().slice(0, offset) +
              data +
              anchorNode.getTextContent().slice(offset + selection.focus.offset) !==
              getAnchorTextFromDOM(domSelection.anchorNode)
          ) {
            dispatchCommand(editor, CONTROLLED_TEXT_INSERTION_COMMAND, data);
          }
          const textLength = data.length;
          if (IS_FIREFOX && textLength > 1 && event.inputType === "insertCompositionText" && !editor.isComposing()) {
            selection.anchor.offset -= textLength;
          }
          if (!IS_SAFARI && !IS_IOS && !IS_APPLE_WEBKIT && editor.isComposing()) {
            lastKeyDownTimeStamp = 0;
            $setCompositionKey(null);
          }
        } else {
          const characterData = data !== null ? data : void 0;
          $updateSelectedTextFromDOM(false, editor, characterData);
          if (isFirefoxEndingComposition) {
            onCompositionEndImpl(editor, data || void 0);
            isFirefoxEndingComposition = false;
          }
        }
        $flushMutations();
      });
      unprocessedBeforeInputData = null;
    }
    function onCompositionStart(event, editor) {
      updateEditor(editor, () => {
        const selection = $getSelection();
        if ($isRangeSelection(selection) && !editor.isComposing()) {
          const anchor = selection.anchor;
          const node = selection.anchor.getNode();
          $setCompositionKey(anchor.key);
          if (
            // If it has been 30ms since the last keydown, then we should
            // apply the empty space heuristic. We can't do this for Safari,
            // as the keydown fires after composition start.
            event.timeStamp < lastKeyDownTimeStamp + ANDROID_COMPOSITION_LATENCY || // FF has issues around composing multibyte characters, so we also
            // need to invoke the empty space heuristic below.
            anchor.type === "element" ||
            !selection.isCollapsed() ||
            node.getFormat() !== selection.format ||
            ($isTextNode(node) && node.getStyle() !== selection.style)
          ) {
            dispatchCommand(editor, CONTROLLED_TEXT_INSERTION_COMMAND, COMPOSITION_START_CHAR);
          }
        }
      });
    }
    function onCompositionEndImpl(editor, data) {
      const compositionKey = editor._compositionKey;
      $setCompositionKey(null);
      if (compositionKey !== null && data != null) {
        if (data === "") {
          const node = $getNodeByKey(compositionKey);
          const textNode = getDOMTextNode(editor.getElementByKey(compositionKey));
          if (textNode !== null && textNode.nodeValue !== null && $isTextNode(node)) {
            $updateTextNodeFromDOMContent(node, textNode.nodeValue, null, null, true);
          }
          return;
        }
        if (data[data.length - 1] === "\n") {
          const selection = $getSelection();
          if ($isRangeSelection(selection)) {
            const focus = selection.focus;
            selection.anchor.set(focus.key, focus.offset, focus.type);
            dispatchCommand(editor, KEY_ENTER_COMMAND, null);
            return;
          }
        }
      }
      $updateSelectedTextFromDOM(true, editor, data);
    }
    function onCompositionEnd(event, editor) {
      if (IS_FIREFOX) {
        isFirefoxEndingComposition = true;
      } else {
        updateEditor(editor, () => {
          onCompositionEndImpl(editor, event.data);
        });
      }
    }
    function onKeyDown(event, editor) {
      lastKeyDownTimeStamp = event.timeStamp;
      lastKeyCode = event.keyCode;
      if (editor.isComposing()) {
        return;
      }
      const { keyCode, shiftKey, ctrlKey, metaKey, altKey } = event;
      if (dispatchCommand(editor, KEY_DOWN_COMMAND, event)) {
        return;
      }
      if (isMoveForward(keyCode, ctrlKey, altKey, metaKey)) {
        dispatchCommand(editor, KEY_ARROW_RIGHT_COMMAND, event);
      } else if (isMoveToEnd(keyCode, ctrlKey, shiftKey, altKey, metaKey)) {
        dispatchCommand(editor, MOVE_TO_END, event);
      } else if (isMoveBackward(keyCode, ctrlKey, altKey, metaKey)) {
        dispatchCommand(editor, KEY_ARROW_LEFT_COMMAND, event);
      } else if (isMoveToStart(keyCode, ctrlKey, shiftKey, altKey, metaKey)) {
        dispatchCommand(editor, MOVE_TO_START, event);
      } else if (isMoveUp(keyCode, ctrlKey, metaKey)) {
        dispatchCommand(editor, KEY_ARROW_UP_COMMAND, event);
      } else if (isMoveDown(keyCode, ctrlKey, metaKey)) {
        dispatchCommand(editor, KEY_ARROW_DOWN_COMMAND, event);
      } else if (isLineBreak(keyCode, shiftKey)) {
        isInsertLineBreak = true;
        dispatchCommand(editor, KEY_ENTER_COMMAND, event);
      } else if (isSpace(keyCode)) {
        dispatchCommand(editor, KEY_SPACE_COMMAND, event);
      } else if (isOpenLineBreak(keyCode, ctrlKey)) {
        event.preventDefault();
        isInsertLineBreak = true;
        dispatchCommand(editor, INSERT_LINE_BREAK_COMMAND, true);
      } else if (isParagraph(keyCode, shiftKey)) {
        isInsertLineBreak = false;
        dispatchCommand(editor, KEY_ENTER_COMMAND, event);
      } else if (isDeleteBackward(keyCode, altKey, metaKey, ctrlKey)) {
        if (isBackspace(keyCode)) {
          dispatchCommand(editor, KEY_BACKSPACE_COMMAND, event);
        } else {
          event.preventDefault();
          dispatchCommand(editor, DELETE_CHARACTER_COMMAND, true);
        }
      } else if (isEscape(keyCode)) {
        dispatchCommand(editor, KEY_ESCAPE_COMMAND, event);
      } else if (isDeleteForward(keyCode, ctrlKey, shiftKey, altKey, metaKey)) {
        if (isDelete(keyCode)) {
          dispatchCommand(editor, KEY_DELETE_COMMAND, event);
        } else {
          event.preventDefault();
          dispatchCommand(editor, DELETE_CHARACTER_COMMAND, false);
        }
      } else if (isDeleteWordBackward(keyCode, altKey, ctrlKey)) {
        event.preventDefault();
        dispatchCommand(editor, DELETE_WORD_COMMAND, true);
      } else if (isDeleteWordForward(keyCode, altKey, ctrlKey)) {
        event.preventDefault();
        dispatchCommand(editor, DELETE_WORD_COMMAND, false);
      } else if (isDeleteLineBackward(keyCode, metaKey)) {
        event.preventDefault();
        dispatchCommand(editor, DELETE_LINE_COMMAND, true);
      } else if (isDeleteLineForward(keyCode, metaKey)) {
        event.preventDefault();
        dispatchCommand(editor, DELETE_LINE_COMMAND, false);
      } else if (isBold(keyCode, altKey, metaKey, ctrlKey)) {
        event.preventDefault();
        dispatchCommand(editor, FORMAT_TEXT_COMMAND, "bold");
      } else if (isUnderline(keyCode, altKey, metaKey, ctrlKey)) {
        event.preventDefault();
        dispatchCommand(editor, FORMAT_TEXT_COMMAND, "underline");
      } else if (isItalic(keyCode, altKey, metaKey, ctrlKey)) {
        event.preventDefault();
        dispatchCommand(editor, FORMAT_TEXT_COMMAND, "italic");
      } else if (isTab(keyCode, altKey, ctrlKey, metaKey)) {
        dispatchCommand(editor, KEY_TAB_COMMAND, event);
      } else if (isUndo(keyCode, shiftKey, metaKey, ctrlKey)) {
        event.preventDefault();
        dispatchCommand(editor, UNDO_COMMAND, void 0);
      } else if (isRedo(keyCode, shiftKey, metaKey, ctrlKey)) {
        event.preventDefault();
        dispatchCommand(editor, REDO_COMMAND, void 0);
      } else {
        const prevSelection = editor._editorState._selection;
        if ($isNodeSelection(prevSelection)) {
          if (isCopy(keyCode, shiftKey, metaKey, ctrlKey)) {
            event.preventDefault();
            dispatchCommand(editor, COPY_COMMAND, event);
          } else if (isCut(keyCode, shiftKey, metaKey, ctrlKey)) {
            event.preventDefault();
            dispatchCommand(editor, CUT_COMMAND, event);
          } else if (isSelectAll(keyCode, metaKey, ctrlKey)) {
            event.preventDefault();
            dispatchCommand(editor, SELECT_ALL_COMMAND, event);
          }
        } else if (!IS_FIREFOX && isSelectAll(keyCode, metaKey, ctrlKey)) {
          event.preventDefault();
          dispatchCommand(editor, SELECT_ALL_COMMAND, event);
        }
      }
      if (isModifier(ctrlKey, shiftKey, altKey, metaKey)) {
        dispatchCommand(editor, KEY_MODIFIER_COMMAND, event);
      }
    }
    function getRootElementRemoveHandles(rootElement) {
      let eventHandles = rootElement.__lexicalEventHandles;
      if (eventHandles === void 0) {
        eventHandles = [];
        rootElement.__lexicalEventHandles = eventHandles;
      }
      return eventHandles;
    }
    const activeNestedEditorsMap = /* @__PURE__ */ new Map();
    function onDocumentSelectionChange(event) {
      const target = event.target;
      const targetWindow =
        target == null ? null : target.nodeType === 9 ? target.defaultView : target.ownerDocument.defaultView;
      const domSelection = getDOMSelection(targetWindow);
      if (domSelection === null) {
        return;
      }
      const nextActiveEditor = getNearestEditorFromDOMNode(domSelection.anchorNode);
      if (nextActiveEditor === null) {
        return;
      }
      if (isSelectionChangeFromMouseDown) {
        isSelectionChangeFromMouseDown = false;
        updateEditor(nextActiveEditor, () => {
          const lastSelection = $getPreviousSelection();
          const domAnchorNode = domSelection.anchorNode;
          if (domAnchorNode === null) {
            return;
          }
          const nodeType = domAnchorNode.nodeType;
          if (nodeType !== DOM_ELEMENT_TYPE && nodeType !== DOM_TEXT_TYPE) {
            return;
          }
          const newSelection = internalCreateRangeSelection(lastSelection, domSelection, nextActiveEditor, event);
          $setSelection(newSelection);
        });
      }
      const editors = getEditorsToPropagate(nextActiveEditor);
      const rootEditor = editors[editors.length - 1];
      const rootEditorKey = rootEditor._key;
      const activeNestedEditor = activeNestedEditorsMap.get(rootEditorKey);
      const prevActiveEditor = activeNestedEditor || rootEditor;
      if (prevActiveEditor !== nextActiveEditor) {
        onSelectionChange(domSelection, prevActiveEditor, false);
      }
      onSelectionChange(domSelection, nextActiveEditor, true);
      if (nextActiveEditor !== rootEditor) {
        activeNestedEditorsMap.set(rootEditorKey, nextActiveEditor);
      } else if (activeNestedEditor) {
        activeNestedEditorsMap.delete(rootEditorKey);
      }
    }
    function stopLexicalPropagation(event) {
      event._lexicalHandled = true;
    }
    function hasStoppedLexicalPropagation(event) {
      const stopped = event._lexicalHandled === true;
      return stopped;
    }
    function addRootElementEvents(rootElement, editor) {
      if (rootElementsRegistered === 0) {
        const doc = rootElement.ownerDocument;
        doc.addEventListener("selectionchange", onDocumentSelectionChange);
      }
      rootElementsRegistered++;
      rootElement.__lexicalEditor = editor;
      const removeHandles = getRootElementRemoveHandles(rootElement);
      for (let i = 0; i < rootElementEvents.length; i++) {
        const [eventName, onEvent] = rootElementEvents[i];
        const eventHandler =
          typeof onEvent === "function"
            ? (event) => {
                if (hasStoppedLexicalPropagation(event)) {
                  return;
                }
                stopLexicalPropagation(event);
                if (editor.isEditable()) {
                  onEvent(event, editor);
                }
              }
            : (event) => {
                if (hasStoppedLexicalPropagation(event)) {
                  return;
                }
                stopLexicalPropagation(event);
                if (editor.isEditable()) {
                  switch (eventName) {
                    case "cut":
                      return dispatchCommand(editor, CUT_COMMAND, event);
                    case "copy":
                      return dispatchCommand(editor, COPY_COMMAND, event);
                    case "paste":
                      return dispatchCommand(editor, PASTE_COMMAND, event);
                    case "dragstart":
                      return dispatchCommand(editor, DRAGSTART_COMMAND, event);
                    case "dragover":
                      return dispatchCommand(editor, DRAGOVER_COMMAND, event);
                    case "dragend":
                      return dispatchCommand(editor, DRAGEND_COMMAND, event);
                    case "focus":
                      return dispatchCommand(editor, FOCUS_COMMAND, event);
                    case "blur": {
                      return dispatchCommand(editor, BLUR_COMMAND, event);
                    }
                    case "drop":
                      return dispatchCommand(editor, DROP_COMMAND, event);
                  }
                }
              };
        rootElement.addEventListener(eventName, eventHandler);
        removeHandles.push(() => {
          rootElement.removeEventListener(eventName, eventHandler);
        });
      }
    }
    function removeRootElementEvents(rootElement) {
      if (rootElementsRegistered !== 0) {
        rootElementsRegistered--;
        if (rootElementsRegistered === 0) {
          const doc = rootElement.ownerDocument;
          doc.removeEventListener("selectionchange", onDocumentSelectionChange);
        }
      }
      const editor = rootElement.__lexicalEditor;
      if (editor !== null && editor !== void 0) {
        cleanActiveNestedEditorsMap(editor);
        rootElement.__lexicalEditor = null;
      }
      const removeHandles = getRootElementRemoveHandles(rootElement);
      for (let i = 0; i < removeHandles.length; i++) {
        removeHandles[i]();
      }
      rootElement.__lexicalEventHandles = [];
    }
    function cleanActiveNestedEditorsMap(editor) {
      if (editor._parentEditor !== null) {
        const editors = getEditorsToPropagate(editor);
        const rootEditor = editors[editors.length - 1];
        const rootEditorKey = rootEditor._key;
        if (activeNestedEditorsMap.get(rootEditorKey) === editor) {
          activeNestedEditorsMap.delete(rootEditorKey);
        }
      } else {
        activeNestedEditorsMap.delete(editor._key);
      }
    }
    function markSelectionChangeFromDOMUpdate() {
      isSelectionChangeFromDOMUpdate = true;
    }
    function markCollapsedSelectionFormat(format, style, offset, key, timeStamp) {
      collapsedSelectionFormat = [format, style, offset, key, timeStamp];
    }
    function removeNode(nodeToRemove, restoreSelection, preserveEmptyParent) {
      errorOnReadOnly();
      const key = nodeToRemove.__key;
      const parent = nodeToRemove.getParent();
      if (parent === null) {
        return;
      }
      const selection = $maybeMoveChildrenSelectionToParent(nodeToRemove);
      let selectionMoved = false;
      if ($isRangeSelection(selection) && restoreSelection) {
        const anchor = selection.anchor;
        const focus = selection.focus;
        if (anchor.key === key) {
          moveSelectionPointToSibling(
            anchor,
            nodeToRemove,
            parent,
            nodeToRemove.getPreviousSibling(),
            nodeToRemove.getNextSibling(),
          );
          selectionMoved = true;
        }
        if (focus.key === key) {
          moveSelectionPointToSibling(
            focus,
            nodeToRemove,
            parent,
            nodeToRemove.getPreviousSibling(),
            nodeToRemove.getNextSibling(),
          );
          selectionMoved = true;
        }
      } else if ($isNodeSelection(selection) && restoreSelection && nodeToRemove.isSelected()) {
        nodeToRemove.selectPrevious();
      }
      if ($isRangeSelection(selection) && restoreSelection && !selectionMoved) {
        const index = nodeToRemove.getIndexWithinParent();
        removeFromParent(nodeToRemove);
        $updateElementSelectionOnCreateDeleteNode(selection, parent, index, -1);
      } else {
        removeFromParent(nodeToRemove);
      }
      if (!preserveEmptyParent && !$isRootOrShadowRoot(parent) && !parent.canBeEmpty() && parent.isEmpty()) {
        removeNode(parent, restoreSelection);
      }
      if (restoreSelection && $isRootNode(parent) && parent.isEmpty()) {
        parent.selectEnd();
      }
    }
    const LexicalNode = class {
      // Allow us to look up the type including static props
      /** @internal */
      /** @internal */
      //@ts-ignore We set the key in the constructor.
      /** @internal */
      /** @internal */
      /** @internal */
      // Flow doesn't support abstract classes unfortunately, so we can't _force_
      // subclasses of Node to implement statics. All subclasses of Node should have
      // a static getType and clone method though. We define getType and clone here so we can call it
      // on any  Node, and we throw this error by default since the subclass should provide
      // their own implementation.
      /**
       * Returns the string type of this node. Every node must
       * implement this and it MUST BE UNIQUE amongst nodes registered
       * on the editor.
       *
       */
      static getType() {
        throw Error(`LexicalNode: Node ${this.name} does not implement .getType().`);
      }
      /**
       * Clones this node, creating a new node with a different key
       * and adding it to the EditorState (but not attaching it anywhere!). All nodes must
       * implement this method.
       *
       */
      static clone(_data) {
        throw Error(`LexicalNode: Node ${this.name} does not implement .clone().`);
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      constructor(key) {
        this.__type = this.constructor.getType();
        this.__parent = null;
        this.__prev = null;
        this.__next = null;
        $setNodeKey(this, key);
        if (this.__type !== "root") {
          errorOnReadOnly();
          errorOnTypeKlassMismatch(this.__type, this.constructor);
        }
      }
      // Getters and Traversers
      /**
       * Returns the string type of this node.
       */
      getType() {
        return this.__type;
      }
      isInline() {
        throw Error(`LexicalNode: Node ${this.constructor.name} does not implement .isInline().`);
      }
      /**
       * Returns true if there is a path between this node and the RootNode, false otherwise.
       * This is a way of determining if the node is "attached" EditorState. Unattached nodes
       * won't be reconciled and will ultimatelt be cleaned up by the Lexical GC.
       */
      isAttached() {
        let nodeKey = this.__key;
        while (nodeKey !== null) {
          if (nodeKey === "root") {
            return true;
          }
          const node = $getNodeByKey(nodeKey);
          if (node === null) {
            break;
          }
          nodeKey = node.__parent;
        }
        return false;
      }
      /**
       * Returns true if this node is contained within the provided Selection., false otherwise.
       * Relies on the algorithms implemented in {@link BaseSelection.getNodes} to determine
       * what's included.
       *
       * @param selection - The selection that we want to determine if the node is in.
       */
      isSelected(selection) {
        const targetSelection = selection || $getSelection();
        if (targetSelection == null) {
          return false;
        }
        const isSelected = targetSelection.getNodes().some((n) => n.__key === this.__key);
        if ($isTextNode(this)) {
          return isSelected;
        }
        if (
          $isRangeSelection(targetSelection) &&
          targetSelection.anchor.type === "element" &&
          targetSelection.focus.type === "element" &&
          targetSelection.anchor.key === targetSelection.focus.key &&
          targetSelection.anchor.offset === targetSelection.focus.offset
        ) {
          return false;
        }
        return isSelected;
      }
      /**
       * Returns this nodes key.
       */
      getKey() {
        return this.__key;
      }
      /**
       * Returns the zero-based index of this node within the parent.
       */
      getIndexWithinParent() {
        const parent = this.getParent();
        if (parent === null) {
          return -1;
        }
        let node = parent.getFirstChild();
        let index = 0;
        while (node !== null) {
          if (this.is(node)) {
            return index;
          }
          index++;
          node = node.getNextSibling();
        }
        return -1;
      }
      /**
       * Returns the parent of this node, or null if none is found.
       */
      getParent() {
        const parent = this.getLatest().__parent;
        if (parent === null) {
          return null;
        }
        return $getNodeByKey(parent);
      }
      /**
       * Returns the parent of this node, or throws if none is found.
       */
      getParentOrThrow() {
        const parent = this.getParent();
        if (parent === null) {
          throw Error(`Expected node ${this.__key} to have a parent.`);
        }
        return parent;
      }
      /**
       * Returns the highest (in the EditorState tree)
       * non-root ancestor of this node, or null if none is found. See {@link lexical!$isRootOrShadowRoot}
       * for more information on which Elements comprise "roots".
       */
      getTopLevelElement() {
        let node = this;
        while (node !== null) {
          const parent = node.getParent();
          if ($isRootOrShadowRoot(parent)) {
            if (!$isElementNode(node)) {
              throw Error("Children of root nodes must be elements");
            }
            return node;
          }
          node = parent;
        }
        return null;
      }
      /**
       * Returns the highest (in the EditorState tree)
       * non-root ancestor of this node, or throws if none is found. See {@link lexical!$isRootOrShadowRoot}
       * for more information on which Elements comprise "roots".
       */
      getTopLevelElementOrThrow() {
        const parent = this.getTopLevelElement();
        if (parent === null) {
          throw Error(`Expected node ${this.__key} to have a top parent element.`);
        }
        return parent;
      }
      /**
       * Returns a list of the every ancestor of this node,
       * all the way up to the RootNode.
       *
       */
      getParents() {
        const parents = [];
        let node = this.getParent();
        while (node !== null) {
          parents.push(node);
          node = node.getParent();
        }
        return parents;
      }
      /**
       * Returns a list of the keys of every ancestor of this node,
       * all the way up to the RootNode.
       *
       */
      getParentKeys() {
        const parents = [];
        let node = this.getParent();
        while (node !== null) {
          parents.push(node.__key);
          node = node.getParent();
        }
        return parents;
      }
      /**
       * Returns the "previous" siblings - that is, the node that comes
       * before this one in the same parent.
       *
       */
      getPreviousSibling() {
        const self = this.getLatest();
        const prevKey = self.__prev;
        return prevKey === null ? null : $getNodeByKey(prevKey);
      }
      /**
       * Returns the "previous" siblings - that is, the nodes that come between
       * this one and the first child of it's parent, inclusive.
       *
       */
      getPreviousSiblings() {
        const siblings = [];
        const parent = this.getParent();
        if (parent === null) {
          return siblings;
        }
        let node = parent.getFirstChild();
        while (node !== null) {
          if (node.is(this)) {
            break;
          }
          siblings.push(node);
          node = node.getNextSibling();
        }
        return siblings;
      }
      /**
       * Returns the "next" siblings - that is, the node that comes
       * after this one in the same parent
       *
       */
      getNextSibling() {
        const self = this.getLatest();
        const nextKey = self.__next;
        return nextKey === null ? null : $getNodeByKey(nextKey);
      }
      /**
       * Returns all "next" siblings - that is, the nodes that come between this
       * one and the last child of it's parent, inclusive.
       *
       */
      getNextSiblings() {
        const siblings = [];
        let node = this.getNextSibling();
        while (node !== null) {
          siblings.push(node);
          node = node.getNextSibling();
        }
        return siblings;
      }
      /**
       * Returns the closest common ancestor of this node and the provided one or null
       * if one cannot be found.
       *
       * @param node - the other node to find the common ancestor of.
       */
      getCommonAncestor(node) {
        const a = this.getParents();
        const b = node.getParents();
        if ($isElementNode(this)) {
          a.unshift(this);
        }
        if ($isElementNode(node)) {
          b.unshift(node);
        }
        const aLength = a.length;
        const bLength = b.length;
        if (aLength === 0 || bLength === 0 || a[aLength - 1] !== b[bLength - 1]) {
          return null;
        }
        const bSet = new Set(b);
        for (let i = 0; i < aLength; i++) {
          const ancestor = a[i];
          if (bSet.has(ancestor)) {
            return ancestor;
          }
        }
        return null;
      }
      /**
       * Returns true if the provided node is the exact same one as this node, from Lexical's perspective.
       * Always use this instead of referential equality.
       *
       * @param object - the node to perform the equality comparison on.
       */
      is(object) {
        if (object == null) {
          return false;
        }
        return this.__key === object.__key;
      }
      /**
       * Returns true if this node logical precedes the target node in the editor state.
       *
       * @param targetNode - the node we're testing to see if it's after this one.
       */
      isBefore(targetNode) {
        if (this === targetNode) {
          return false;
        }
        if (targetNode.isParentOf(this)) {
          return true;
        }
        if (this.isParentOf(targetNode)) {
          return false;
        }
        const commonAncestor = this.getCommonAncestor(targetNode);
        let indexA = 0;
        let indexB = 0;
        let node = this;
        while (true) {
          const parent = node.getParentOrThrow();
          if (parent === commonAncestor) {
            indexA = node.getIndexWithinParent();
            break;
          }
          node = parent;
        }
        node = targetNode;
        while (true) {
          const parent = node.getParentOrThrow();
          if (parent === commonAncestor) {
            indexB = node.getIndexWithinParent();
            break;
          }
          node = parent;
        }
        return indexA < indexB;
      }
      /**
       * Returns true if this node is the parent of the target node, false otherwise.
       *
       * @param targetNode - the would-be child node.
       */
      isParentOf(targetNode) {
        const key = this.__key;
        if (key === targetNode.__key) {
          return false;
        }
        let node = targetNode;
        while (node !== null) {
          if (node.__key === key) {
            return true;
          }
          node = node.getParent();
        }
        return false;
      }
      // TO-DO: this function can be simplified a lot
      /**
       * Returns a list of nodes that are between this node and
       * the target node in the EditorState.
       *
       * @param targetNode - the node that marks the other end of the range of nodes to be returned.
       */
      getNodesBetween(targetNode) {
        const isBefore = this.isBefore(targetNode);
        const nodes = [];
        const visited = /* @__PURE__ */ new Set();
        let node = this;
        while (true) {
          const key = node.__key;
          if (!visited.has(key)) {
            visited.add(key);
            nodes.push(node);
          }
          if (node === targetNode) {
            break;
          }
          const child = $isElementNode(node) ? (isBefore ? node.getFirstChild() : node.getLastChild()) : null;
          if (child !== null) {
            node = child;
            continue;
          }
          const nextSibling = isBefore ? node.getNextSibling() : node.getPreviousSibling();
          if (nextSibling !== null) {
            node = nextSibling;
            continue;
          }
          const parent = node.getParentOrThrow();
          if (!visited.has(parent.__key)) {
            nodes.push(parent);
          }
          if (parent === targetNode) {
            break;
          }
          let parentSibling = null;
          let ancestor = parent;
          do {
            if (ancestor === null) {
              throw Error("getNodesBetween: ancestor is null");
            }
            parentSibling = isBefore ? ancestor.getNextSibling() : ancestor.getPreviousSibling();
            ancestor = ancestor.getParent();
            if (ancestor !== null) {
              if (parentSibling === null && !visited.has(ancestor.__key)) {
                nodes.push(ancestor);
              }
            }
          } while (parentSibling === null);
          node = parentSibling;
        }
        if (!isBefore) {
          nodes.reverse();
        }
        return nodes;
      }
      /**
       * Returns true if this node has been marked dirty during this update cycle.
       *
       */
      isDirty() {
        const editor = getActiveEditor();
        const dirtyLeaves = editor._dirtyLeaves;
        return dirtyLeaves?.has(this.__key);
      }
      /**
       * Returns the latest version of the node from the active EditorState.
       * This is used to avoid getting values from stale node references.
       *
       */
      getLatest() {
        const latest = $getNodeByKey(this.__key);
        if (latest === null) {
          throw Error(
            "Lexical node does not exist in active editor state. Avoid using the same node references between nested closures from editorState.read/editor.update.",
          );
        }
        return latest;
      }
      /**
       * Returns a mutable version of the node. Will throw an error if
       * called outside of a Lexical Editor {@link LexicalEditor.update} callback.
       *
       */
      getWritable() {
        errorOnReadOnly();
        const editorState = getActiveEditorState();
        const editor = getActiveEditor();
        const nodeMap = editorState._nodeMap;
        const key = this.__key;
        const latestNode = this.getLatest();
        const parent = latestNode.__parent;
        const cloneNotNeeded = editor._cloneNotNeeded;
        const selection = $getSelection();
        if ($INTERNAL_isPointSelection(selection)) {
          selection.setCachedNodes(null);
        }
        if (cloneNotNeeded.has(key)) {
          internalMarkNodeAsDirty(latestNode);
          return latestNode;
        }
        const constructor = latestNode.constructor;
        const mutableNode = constructor.clone(latestNode);
        mutableNode.__parent = parent;
        mutableNode.__next = latestNode.__next;
        mutableNode.__prev = latestNode.__prev;
        if ($isElementNode(latestNode) && $isElementNode(mutableNode)) {
          mutableNode.__first = latestNode.__first;
          mutableNode.__last = latestNode.__last;
          mutableNode.__size = latestNode.__size;
          mutableNode.__indent = latestNode.__indent;
          mutableNode.__format = latestNode.__format;
          mutableNode.__dir = latestNode.__dir;
        } else if ($isTextNode(latestNode) && $isTextNode(mutableNode)) {
          mutableNode.__format = latestNode.__format;
          mutableNode.__style = latestNode.__style;
          mutableNode.__mode = latestNode.__mode;
          mutableNode.__detail = latestNode.__detail;
        }
        cloneNotNeeded.add(key);
        mutableNode.__key = key;
        internalMarkNodeAsDirty(mutableNode);
        nodeMap.set(key, mutableNode);
        return mutableNode;
      }
      /**
       * Returns the text content of the node. Override this for
       * custom nodes that should have a representation in plain text
       * format (for copy + paste, for example)
       *
       */
      getTextContent() {
        return "";
      }
      /**
       * Returns the length of the string produced by calling getTextContent on this node.
       *
       */
      getTextContentSize() {
        return this.getTextContent().length;
      }
      // View
      /**
       * Called during the reconciliation process to determine which nodes
       * to insert into the DOM for this Lexical Node.
       *
       * This method must return exactly one HTMLElement. Nested elements are not supported.
       *
       * Do not attempt to update the Lexical EditorState during this phase of the update lifecyle.
       *
       * @param _config - allows access to things like the EditorTheme (to apply classes) during reconciliation.
       * @param _editor - allows access to the editor for context during reconciliation.
       *
       * */
      createDOM(_config, _editor) {
        throw Error("createDOM: base method not extended");
      }
      /**
       * Called when a node changes and should update the DOM
       * in whatever way is necessary to make it align with any changes that might
       * have happened during the update.
       *
       * Returning "true" here will cause lexical to unmount and recreate the DOM node
       * (by calling createDOM). You would need to do this if the element tag changes,
       * for instance.
       *
       * */
      updateDOM(_prevNode, _dom, _config) {
        throw Error("updateDOM: base method not extended");
      }
      /**
       * Controls how the this node is serialized to HTML. This is important for
       * copy and paste between Lexical and non-Lexical editors, or Lexical editors with different namespaces,
       * in which case the primary transfer format is HTML. It's also important if you're serializing
       * to HTML for any other reason via {@link @lexical/html!$generateHtmlFromNodes}. You could
       * also use this method to build your own HTML renderer.
       *
       * */
      exportDOM(editor) {
        const element = this.createDOM(editor._config, editor);
        return {
          element,
        };
      }
      /**
       * Controls how the this node is serialized to JSON. This is important for
       * copy and paste between Lexical editors sharing the same namespace. It's also important
       * if you're serializing to JSON for persistent storage somewhere.
       * See [Serialization & Deserialization](https://lexical.dev/docs/concepts/serialization#lexical---html).
       *
       * */
      exportJSON() {
        throw Error("exportJSON: base method not extended");
      }
      /**
       * Controls how the this node is deserialized from JSON. This is usually boilerplate,
       * but provides an abstraction between the node implementation and serialized interface that can
       * be important if you ever make breaking changes to a node schema (by adding or removing properties).
       * See [Serialization & Deserialization](https://lexical.dev/docs/concepts/serialization#lexical---html).
       *
       * */
      static importJSON(_serializedNode) {
        throw Error(`LexicalNode: Node ${this.name} does not implement .importJSON().`);
      }
      /**
       * @experimental
       *
       * Registers the returned function as a transform on the node during
       * Editor initialization. Most such use cases should be addressed via
       * the {@link LexicalEditor.registerNodeTransform} API.
       *
       * Experimental - use at your own risk.
       */
      static transform() {
        return null;
      }
      // Setters and mutators
      /**
       * Removes this LexicalNode from the EditorState. If the node isn't re-inserted
       * somewhere, the Lexical garbage collector will eventually clean it up.
       *
       * @param preserveEmptyParent - If falsy, the node's parent will be removed if
       * it's empty after the removal operation. This is the default behavior, subject to
       * other node heuristics such as {@link ElementNode#canBeEmpty}
       * */
      remove(preserveEmptyParent) {
        removeNode(this, true, preserveEmptyParent);
      }
      /**
       * Replaces this LexicalNode with the provided node, optionally transferring the children
       * of the replaced node to the replacing node.
       *
       * @param replaceWith - The node to replace this one with.
       * @param includeChildren - Whether or not to transfer the children of this node to the replacing node.
       * */
      replace(replaceWith, includeChildren) {
        errorOnReadOnly();
        let selection = $getSelection();
        if (selection !== null) selection = selection.clone();
        errorOnInsertTextNodeOnRoot(this, replaceWith);
        const self = this.getLatest();
        const toReplaceKey = this.__key;
        const key = replaceWith.__key;
        const writableReplaceWith = replaceWith.getWritable();
        const writableParent = this.getParentOrThrow().getWritable();
        const size2 = writableParent.__size;
        removeFromParent(writableReplaceWith);
        const prevSibling = self.getPreviousSibling();
        const nextSibling = self.getNextSibling();
        const prevKey = self.__prev;
        const nextKey = self.__next;
        const parentKey = self.__parent;
        removeNode(self, false, true);
        if (prevSibling === null) {
          writableParent.__first = key;
        } else {
          const writablePrevSibling = prevSibling.getWritable();
          writablePrevSibling.__next = key;
        }
        writableReplaceWith.__prev = prevKey;
        if (nextSibling === null) {
          writableParent.__last = key;
        } else {
          const writableNextSibling = nextSibling.getWritable();
          writableNextSibling.__prev = key;
        }
        writableReplaceWith.__next = nextKey;
        writableReplaceWith.__parent = parentKey;
        writableParent.__size = size2;
        if (includeChildren) {
          if (!($isElementNode(this) && $isElementNode(writableReplaceWith))) {
            throw Error("includeChildren should only be true for ElementNodes");
          }
          this.getChildren().forEach((child) => {
            writableReplaceWith.append(child);
          });
        }
        if ($isRangeSelection(selection)) {
          $setSelection(selection);
          const anchor = selection.anchor;
          const focus = selection.focus;
          if (anchor.key === toReplaceKey) {
            $moveSelectionPointToEnd(anchor, writableReplaceWith);
          }
          if (focus.key === toReplaceKey) {
            $moveSelectionPointToEnd(focus, writableReplaceWith);
          }
        }
        if ($getCompositionKey() === toReplaceKey) {
          $setCompositionKey(key);
        }
        return writableReplaceWith;
      }
      /**
       * Inserts a node after this LexicalNode (as the next sibling).
       *
       * @param nodeToInsert - The node to insert after this one.
       * @param restoreSelection - Whether or not to attempt to resolve the
       * selection to the appropriate place after the operation is complete.
       * */
      insertAfter(nodeToInsert, restoreSelection = true) {
        errorOnReadOnly();
        errorOnInsertTextNodeOnRoot(this, nodeToInsert);
        const writableSelf = this.getWritable();
        const writableNodeToInsert = nodeToInsert.getWritable();
        const oldParent = writableNodeToInsert.getParent();
        const selection = $getSelection();
        let elementAnchorSelectionOnNode = false;
        let elementFocusSelectionOnNode = false;
        if (oldParent !== null) {
          const oldIndex = nodeToInsert.getIndexWithinParent();
          removeFromParent(writableNodeToInsert);
          if ($isRangeSelection(selection)) {
            const oldParentKey = oldParent.__key;
            const anchor = selection.anchor;
            const focus = selection.focus;
            elementAnchorSelectionOnNode =
              anchor.type === "element" && anchor.key === oldParentKey && anchor.offset === oldIndex + 1;
            elementFocusSelectionOnNode =
              focus.type === "element" && focus.key === oldParentKey && focus.offset === oldIndex + 1;
          }
        }
        const nextSibling = this.getNextSibling();
        const writableParent = this.getParentOrThrow().getWritable();
        const insertKey = writableNodeToInsert.__key;
        const nextKey = writableSelf.__next;
        if (nextSibling === null) {
          writableParent.__last = insertKey;
        } else {
          const writableNextSibling = nextSibling.getWritable();
          writableNextSibling.__prev = insertKey;
        }
        writableParent.__size++;
        writableSelf.__next = insertKey;
        writableNodeToInsert.__next = nextKey;
        writableNodeToInsert.__prev = writableSelf.__key;
        writableNodeToInsert.__parent = writableSelf.__parent;
        if (restoreSelection && $isRangeSelection(selection)) {
          const index = this.getIndexWithinParent();
          $updateElementSelectionOnCreateDeleteNode(selection, writableParent, index + 1);
          const writableParentKey = writableParent.__key;
          if (elementAnchorSelectionOnNode) {
            selection.anchor.set(writableParentKey, index + 2, "element");
          }
          if (elementFocusSelectionOnNode) {
            selection.focus.set(writableParentKey, index + 2, "element");
          }
        }
        return nodeToInsert;
      }
      /**
       * Inserts a node before this LexicalNode (as the previous sibling).
       *
       * @param nodeToInsert - The node to insert before this one.
       * @param restoreSelection - Whether or not to attempt to resolve the
       * selection to the appropriate place after the operation is complete.
       * */
      insertBefore(nodeToInsert, restoreSelection = true) {
        errorOnReadOnly();
        errorOnInsertTextNodeOnRoot(this, nodeToInsert);
        const writableSelf = this.getWritable();
        const writableNodeToInsert = nodeToInsert.getWritable();
        const insertKey = writableNodeToInsert.__key;
        removeFromParent(writableNodeToInsert);
        const prevSibling = this.getPreviousSibling();
        const writableParent = this.getParentOrThrow().getWritable();
        const prevKey = writableSelf.__prev;
        const index = this.getIndexWithinParent();
        if (prevSibling === null) {
          writableParent.__first = insertKey;
        } else {
          const writablePrevSibling = prevSibling.getWritable();
          writablePrevSibling.__next = insertKey;
        }
        writableParent.__size++;
        writableSelf.__prev = insertKey;
        writableNodeToInsert.__prev = prevKey;
        writableNodeToInsert.__next = writableSelf.__key;
        writableNodeToInsert.__parent = writableSelf.__parent;
        const selection = $getSelection();
        if (restoreSelection && $isRangeSelection(selection)) {
          const parent = this.getParentOrThrow();
          $updateElementSelectionOnCreateDeleteNode(selection, parent, index);
        }
        return nodeToInsert;
      }
      /**
       * Whether or not this node has a required parent. Used during copy + paste operations
       * to normalize nodes that would otherwise be orphaned. For example, ListItemNodes without
       * a ListNode parent or TextNodes with a ParagraphNode parent.
       *
       * */
      isParentRequired() {
        return false;
      }
      /**
       * The creation logic for any required parent. Should be implemented if {@link isParentRequired} returns true.
       *
       * */
      createParentElementNode() {
        return $createParagraphNode();
      }
      selectStart() {
        return this.selectPrevious();
      }
      selectEnd() {
        return this.selectNext(0, 0);
      }
      /**
       * Moves selection to the previous sibling of this node, at the specified offsets.
       *
       * @param anchorOffset - The anchor offset for selection.
       * @param focusOffset -  The focus offset for selection
       * */
      selectPrevious(anchorOffset, focusOffset) {
        errorOnReadOnly();
        const prevSibling = this.getPreviousSibling();
        const parent = this.getParentOrThrow();
        if (prevSibling === null) {
          return parent.select(0, 0);
        }
        if ($isElementNode(prevSibling)) {
          return prevSibling.select();
        }
        if (!$isTextNode(prevSibling)) {
          const index = prevSibling.getIndexWithinParent() + 1;
          return parent.select(index, index);
        }
        return prevSibling.select(anchorOffset, focusOffset);
      }
      /**
       * Moves selection to the next sibling of this node, at the specified offsets.
       *
       * @param anchorOffset - The anchor offset for selection.
       * @param focusOffset -  The focus offset for selection
       * */
      selectNext(anchorOffset, focusOffset) {
        errorOnReadOnly();
        const nextSibling = this.getNextSibling();
        const parent = this.getParentOrThrow();
        if (nextSibling === null) {
          return parent.select();
        }
        if ($isElementNode(nextSibling)) {
          return nextSibling.select(0, 0);
        }
        if (!$isTextNode(nextSibling)) {
          const index = nextSibling.getIndexWithinParent();
          return parent.select(index, index);
        }
        return nextSibling.select(anchorOffset, focusOffset);
      }
      /**
       * Marks a node dirty, triggering transforms and
       * forcing it to be reconciled during the update cycle.
       *
       * */
      markDirty() {
        this.getWritable();
      }
    };
    function errorOnTypeKlassMismatch(type, klass) {
      const registeredNode = getActiveEditor()._nodes.get(type);
      if (registeredNode === void 0) {
        throw Error(
          `Create node: Attempted to create node ${klass.name} that was not configured to be used on the editor.`,
        );
      }
      const editorKlass = registeredNode.klass;
      if (editorKlass !== klass) {
        throw Error(
          `Create node: Type ${type} in node ${klass.name} does not match registered node ${editorKlass.name} with the same type`,
        );
      }
    }
    function insertRangeAfter(node, firstToInsert, lastToInsert) {
      const lastToInsert2 = lastToInsert || firstToInsert.getParentOrThrow().getLastChild();
      let current = firstToInsert;
      const nodesToInsert = [firstToInsert];
      while (current !== lastToInsert2) {
        if (!current.getNextSibling()) {
          throw Error("insertRangeAfter: lastToInsert must be a later sibling of firstToInsert");
        }
        current = current.getNextSibling();
        nodesToInsert.push(current);
      }
      let currentNode = node;
      for (const nodeToInsert of nodesToInsert) {
        currentNode = currentNode.insertAfter(nodeToInsert);
      }
    }
    const LineBreakNode = class extends LexicalNode {
      static getType() {
        return "linebreak";
      }
      static clone(node) {
        return new LineBreakNode(node.__key);
      }
      getTextContent() {
        return "\n";
      }
      createDOM() {
        return document.createElement("br");
      }
      updateDOM() {
        return false;
      }
      static importDOM() {
        return {
          br: (node) => {
            const parentElement = node.parentElement;
            let firstChild;
            let lastChild;
            if (
              parentElement !== null &&
              ((firstChild = parentElement.firstChild) === node ||
                (firstChild.nextSibling === node &&
                  firstChild.nodeType === DOM_TEXT_TYPE &&
                  (firstChild.textContent || "").match(/^( |\t|\r?\n)+$/) !== null)) &&
              ((lastChild = parentElement.lastChild) === node ||
                (lastChild.previousSibling === node &&
                  lastChild.nodeType === DOM_TEXT_TYPE &&
                  (lastChild.textContent || "").match(/^( |\t|\r?\n)+$/) !== null))
            ) {
              return null;
            }
            return {
              conversion: convertLineBreakElement,
              priority: 0,
            };
          },
        };
      }
      static importJSON(serializedLineBreakNode) {
        return $createLineBreakNode();
      }
      exportJSON() {
        return {
          type: "linebreak",
          version: 1,
        };
      }
    };
    function convertLineBreakElement(node) {
      return {
        node: $createLineBreakNode(),
      };
    }
    function $createLineBreakNode() {
      return $applyNodeReplacement(new LineBreakNode());
    }
    function $isLineBreakNode(node) {
      return node instanceof LineBreakNode;
    }
    function getElementOuterTag(node, format) {
      if (format & IS_CODE) {
        return "code";
      }
      if (format & IS_HIGHLIGHT) {
        return "mark";
      }
      if (format & IS_SUBSCRIPT) {
        return "sub";
      }
      if (format & IS_SUPERSCRIPT) {
        return "sup";
      }
      return null;
    }
    function getElementInnerTag(node, format) {
      if (format & IS_BOLD) {
        return "strong";
      }
      if (format & IS_ITALIC) {
        return "em";
      }
      return "span";
    }
    function setTextThemeClassNames(tag, prevFormat, nextFormat, dom, textClassNames) {
      const domClassList = dom.classList;
      let classNames = getCachedClassNameArray(textClassNames, "base");
      if (classNames !== void 0) {
        domClassList.add(...classNames);
      }
      classNames = getCachedClassNameArray(textClassNames, "underlineStrikethrough");
      let hasUnderlineStrikethrough = false;
      const prevUnderlineStrikethrough = prevFormat & IS_UNDERLINE && prevFormat & IS_STRIKETHROUGH;
      const nextUnderlineStrikethrough = nextFormat & IS_UNDERLINE && nextFormat & IS_STRIKETHROUGH;
      if (classNames !== void 0) {
        if (nextUnderlineStrikethrough) {
          hasUnderlineStrikethrough = true;
          if (!prevUnderlineStrikethrough) {
            domClassList.add(...classNames);
          }
        } else if (prevUnderlineStrikethrough) {
          domClassList.remove(...classNames);
        }
      }
      for (const key in TEXT_TYPE_TO_FORMAT) {
        const format = key;
        const flag = TEXT_TYPE_TO_FORMAT[format];
        classNames = getCachedClassNameArray(textClassNames, key);
        if (classNames !== void 0) {
          if (nextFormat & flag) {
            if (hasUnderlineStrikethrough && (key === "underline" || key === "strikethrough")) {
              if (prevFormat & flag) {
                domClassList.remove(...classNames);
              }
              continue;
            }
            if (
              (prevFormat & flag) === 0 ||
              (prevUnderlineStrikethrough && key === "underline") ||
              key === "strikethrough"
            ) {
              domClassList.add(...classNames);
            }
          } else if (prevFormat & flag) {
            domClassList.remove(...classNames);
          }
        }
      }
    }
    function diffComposedText(a, b) {
      const aLength = a.length;
      const bLength = b.length;
      let left = 0;
      let right = 0;
      while (left < aLength && left < bLength && a[left] === b[left]) {
        left++;
      }
      while (right + left < aLength && right + left < bLength && a[aLength - right - 1] === b[bLength - right - 1]) {
        right++;
      }
      return [left, aLength - left - right, b.slice(left, bLength - right)];
    }
    function setTextContent(nextText, dom, node) {
      const firstChild = dom.firstChild;
      const isComposing = node.isComposing();
      const suffix = isComposing ? COMPOSITION_SUFFIX : "";
      const text2 = nextText + suffix;
      if (firstChild == null) {
        dom.textContent = text2;
      } else {
        const nodeValue = firstChild.nodeValue;
        if (nodeValue !== text2) {
          if (isComposing || IS_FIREFOX) {
            const [index, remove, insert] = diffComposedText(nodeValue, text2);
            if (remove !== 0) {
              firstChild.deleteData(index, remove);
            }
            firstChild.insertData(index, insert);
          } else {
            firstChild.nodeValue = text2;
          }
        }
      }
    }
    function createTextInnerDOM(innerDOM, node, innerTag, format, text2, config) {
      setTextContent(text2, innerDOM, node);
      const theme2 = config.theme;
      const textClassNames = theme2.text;
      if (textClassNames !== void 0) {
        setTextThemeClassNames(innerTag, 0, format, innerDOM, textClassNames);
      }
    }
    function wrapElementWith(element, tag) {
      const el = document.createElement(tag);
      el.appendChild(element);
      return el;
    }
    const TextNode = class extends LexicalNode {
      /** @internal */
      /** @internal */
      /** @internal */
      /** @internal */
      static getType() {
        return "text";
      }
      static clone(node) {
        return new TextNode(node.__text, node.__key);
      }
      constructor(text2, key) {
        super(key);
        this.__text = text2;
        this.__format = 0;
        this.__style = "";
        this.__mode = 0;
        this.__detail = 0;
      }
      /**
       * Returns a 32-bit integer that represents the TextFormatTypes currently applied to the
       * TextNode. You probably don't want to use this method directly - consider using TextNode.hasFormat instead.
       *
       * @returns a number representing the format of the text node.
       */
      getFormat() {
        const self = this.getLatest();
        return self.__format;
      }
      /**
       * Returns a 32-bit integer that represents the TextDetailTypes currently applied to the
       * TextNode. You probably don't want to use this method directly - consider using TextNode.isDirectionless
       * or TextNode.isUnmergeable instead.
       *
       * @returns a number representing the detail of the text node.
       */
      getDetail() {
        const self = this.getLatest();
        return self.__detail;
      }
      /**
       * Returns the mode (TextModeType) of the TextNode, which may be "normal", "token", or "segmented"
       *
       * @returns TextModeType.
       */
      getMode() {
        const self = this.getLatest();
        return TEXT_TYPE_TO_MODE[self.__mode];
      }
      /**
       * Returns the styles currently applied to the node. This is analogous to CSSText in the DOM.
       *
       * @returns CSSText-like string of styles applied to the underlying DOM node.
       */
      getStyle() {
        const self = this.getLatest();
        return self.__style;
      }
      /**
       * Returns whether or not the node is in "token" mode. TextNodes in token mode can be navigated through character-by-character
       * with a RangeSelection, but are deleted as a single entity (not invdividually by character).
       *
       * @returns true if the node is in token mode, false otherwise.
       */
      isToken() {
        const self = this.getLatest();
        return self.__mode === IS_TOKEN;
      }
      /**
       *
       * @returns true if Lexical detects that an IME or other 3rd-party script is attempting to
       * mutate the TextNode, false otherwise.
       */
      isComposing() {
        return this.__key === $getCompositionKey();
      }
      /**
       * Returns whether or not the node is in "segemented" mode. TextNodes in segemented mode can be navigated through character-by-character
       * with a RangeSelection, but are deleted in space-delimited "segments".
       *
       * @returns true if the node is in segmented mode, false otherwise.
       */
      isSegmented() {
        const self = this.getLatest();
        return self.__mode === IS_SEGMENTED;
      }
      /**
       * Returns whether or not the node is "directionless". Directionless nodes don't respect changes between RTL and LTR modes.
       *
       * @returns true if the node is directionless, false otherwise.
       */
      isDirectionless() {
        const self = this.getLatest();
        return (self.__detail & IS_DIRECTIONLESS) !== 0;
      }
      /**
       * Returns whether or not the node is unmergeable. In some scenarios, Lexical tries to merge
       * adjacent TextNodes into a single TextNode. If a TextNode is unmergeable, this won't happen.
       *
       * @returns true if the node is unmergeable, false otherwise.
       */
      isUnmergeable() {
        const self = this.getLatest();
        return (self.__detail & IS_UNMERGEABLE) !== 0;
      }
      /**
       * Returns whether or not the node has the provided format applied. Use this with the human-readable TextFormatType
       * string values to get the format of a TextNode.
       *
       * @param type - the TextFormatType to check for.
       *
       * @returns true if the node has the provided format, false otherwise.
       */
      hasFormat(type) {
        const formatFlag = TEXT_TYPE_TO_FORMAT[type];
        return (this.getFormat() & formatFlag) !== 0;
      }
      /**
       * Returns whether or not the node is simple text. Simple text is defined as a TextNode that has the string type "text"
       * (i.e., not a subclass) and has no mode applied to it (i.e., not segmented or token).
       *
       * @returns true if the node is simple text, false otherwise.
       */
      isSimpleText() {
        return this.__type === "text" && this.__mode === 0;
      }
      /**
       * Returns the text content of the node as a string.
       *
       * @returns a string representing the text content of the node.
       */
      getTextContent() {
        const self = this.getLatest();
        return self.__text;
      }
      /**
       * Returns the format flags applied to the node as a 32-bit integer.
       *
       * @returns a number representing the TextFormatTypes applied to the node.
       */
      getFormatFlags(type, alignWithFormat) {
        const self = this.getLatest();
        const format = self.__format;
        return toggleTextFormatType(format, type, alignWithFormat);
      }
      // View
      createDOM(config, editor) {
        const format = this.__format;
        const outerTag = getElementOuterTag(this, format);
        const innerTag = getElementInnerTag(this, format);
        const tag = outerTag === null ? innerTag : outerTag;
        const dom = document.createElement(tag);
        let innerDOM = dom;
        if (this.hasFormat("code")) {
          dom.setAttribute("spellcheck", "false");
        }
        if (outerTag !== null) {
          innerDOM = document.createElement(innerTag);
          dom.appendChild(innerDOM);
        }
        const text2 = this.__text;
        createTextInnerDOM(innerDOM, this, innerTag, format, text2, config);
        const style = this.__style;
        if (style !== "") {
          dom.style.cssText = style;
        }
        return dom;
      }
      updateDOM(prevNode, dom, config) {
        const nextText = this.__text;
        const prevFormat = prevNode.__format;
        const nextFormat = this.__format;
        const prevOuterTag = getElementOuterTag(this, prevFormat);
        const nextOuterTag = getElementOuterTag(this, nextFormat);
        const prevInnerTag = getElementInnerTag(this, prevFormat);
        const nextInnerTag = getElementInnerTag(this, nextFormat);
        const prevTag = prevOuterTag === null ? prevInnerTag : prevOuterTag;
        const nextTag = nextOuterTag === null ? nextInnerTag : nextOuterTag;
        if (prevTag !== nextTag) {
          return true;
        }
        if (prevOuterTag === nextOuterTag && prevInnerTag !== nextInnerTag) {
          const prevInnerDOM = dom.firstChild;
          if (prevInnerDOM == null) {
            throw Error("updateDOM: prevInnerDOM is null or undefined");
          }
          const nextInnerDOM = document.createElement(nextInnerTag);
          createTextInnerDOM(nextInnerDOM, this, nextInnerTag, nextFormat, nextText, config);
          dom.replaceChild(nextInnerDOM, prevInnerDOM);
          return false;
        }
        let innerDOM = dom;
        if (nextOuterTag !== null) {
          if (prevOuterTag !== null) {
            innerDOM = dom.firstChild;
            if (innerDOM == null) {
              throw Error("updateDOM: innerDOM is null or undefined");
            }
          }
        }
        setTextContent(nextText, innerDOM, this);
        const theme2 = config.theme;
        const textClassNames = theme2.text;
        if (textClassNames !== void 0 && prevFormat !== nextFormat) {
          setTextThemeClassNames(nextInnerTag, prevFormat, nextFormat, innerDOM, textClassNames);
        }
        const prevStyle = prevNode.__style;
        const nextStyle = this.__style;
        if (prevStyle !== nextStyle) {
          dom.style.cssText = nextStyle;
        }
        return false;
      }
      static importDOM() {
        return {
          "#text": () => ({
            conversion: convertTextDOMNode,
            priority: 0,
          }),
          b: () => ({
            conversion: convertBringAttentionToElement,
            priority: 0,
          }),
          code: () => ({
            conversion: convertTextFormatElement,
            priority: 0,
          }),
          em: () => ({
            conversion: convertTextFormatElement,
            priority: 0,
          }),
          i: () => ({
            conversion: convertTextFormatElement,
            priority: 0,
          }),
          s: () => ({
            conversion: convertTextFormatElement,
            priority: 0,
          }),
          span: () => ({
            conversion: convertSpanElement,
            priority: 0,
          }),
          strong: () => ({
            conversion: convertTextFormatElement,
            priority: 0,
          }),
          sub: () => ({
            conversion: convertTextFormatElement,
            priority: 0,
          }),
          sup: () => ({
            conversion: convertTextFormatElement,
            priority: 0,
          }),
          u: () => ({
            conversion: convertTextFormatElement,
            priority: 0,
          }),
        };
      }
      static importJSON(serializedNode) {
        const node = $createTextNode(serializedNode.text);
        node.setFormat(serializedNode.format);
        node.setDetail(serializedNode.detail);
        node.setMode(serializedNode.mode);
        node.setStyle(serializedNode.style);
        return node;
      }
      // This improves Lexical's basic text output in copy+paste plus
      // for headless mode where people might use Lexical to generate
      // HTML content and not have the ability to use CSS classes.
      exportDOM(editor) {
        let { element } = super.exportDOM(editor);
        if (!(element !== null && isHTMLElement2(element))) {
          throw Error("Expected TextNode createDOM to always return a HTMLElement");
        }
        element.style.whiteSpace = "pre-wrap";
        if (this.hasFormat("bold")) {
          element = wrapElementWith(element, "b");
        }
        if (this.hasFormat("italic")) {
          element = wrapElementWith(element, "i");
        }
        if (this.hasFormat("strikethrough")) {
          element = wrapElementWith(element, "s");
        }
        if (this.hasFormat("underline")) {
          element = wrapElementWith(element, "u");
        }
        return {
          element,
        };
      }
      exportJSON() {
        return {
          detail: this.getDetail(),
          format: this.getFormat(),
          mode: this.getMode(),
          style: this.getStyle(),
          text: this.getTextContent(),
          type: "text",
          version: 1,
        };
      }
      // Mutators
      selectionTransform(prevSelection, nextSelection) {
        return;
      }
      /**
       * Sets the node format to the provided TextFormatType or 32-bit integer. Note that the TextFormatType
       * version of the argument can only specify one format and doing so will remove all other formats that
       * may be applied to the node. For toggling behavior, consider using {@link TextNode.toggleFormat}
       *
       * @param format - TextFormatType or 32-bit integer representing the node format.
       *
       * @returns this TextNode.
       * // TODO 0.12 This should just be a `string`.
       */
      setFormat(format) {
        const self = this.getWritable();
        self.__format = typeof format === "string" ? TEXT_TYPE_TO_FORMAT[format] : format;
        return self;
      }
      /**
       * Sets the node detail to the provided TextDetailType or 32-bit integer. Note that the TextDetailType
       * version of the argument can only specify one detail value and doing so will remove all other detail values that
       * may be applied to the node. For toggling behavior, consider using {@link TextNode.toggleDirectionless}
       * or {@link TextNode.togglerUnmergeable}
       *
       * @param detail - TextDetailType or 32-bit integer representing the node detail.
       *
       * @returns this TextNode.
       * // TODO 0.12 This should just be a `string`.
       */
      setDetail(detail) {
        const self = this.getWritable();
        self.__detail = typeof detail === "string" ? DETAIL_TYPE_TO_DETAIL[detail] : detail;
        return self;
      }
      /**
       * Sets the node style to the provided CSSText-like string. Set this property as you
       * would an HTMLElement style attribute to apply inline styles to the underlying DOM Element.
       *
       * @param style - CSSText to be applied to the underlying HTMLElement.
       *
       * @returns this TextNode.
       */
      setStyle(style) {
        const self = this.getWritable();
        self.__style = style;
        return self;
      }
      /**
       * Applies the provided format to this TextNode if it's not present. Removes it if it's present.
       * The subscript and superscript formats are mutually exclusive.
       * Prefer using this method to turn specific formats on and off.
       *
       * @param type - TextFormatType to toggle.
       *
       * @returns this TextNode.
       */
      toggleFormat(type) {
        const format = this.getFormat();
        const newFormat = toggleTextFormatType(format, type, null);
        return this.setFormat(newFormat);
      }
      /**
       * Toggles the directionless detail value of the node. Prefer using this method over setDetail.
       *
       * @returns this TextNode.
       */
      toggleDirectionless() {
        const self = this.getWritable();
        self.__detail ^= IS_DIRECTIONLESS;
        return self;
      }
      /**
       * Toggles the unmergeable detail value of the node. Prefer using this method over setDetail.
       *
       * @returns this TextNode.
       */
      toggleUnmergeable() {
        const self = this.getWritable();
        self.__detail ^= IS_UNMERGEABLE;
        return self;
      }
      /**
       * Sets the mode of the node.
       *
       * @returns this TextNode.
       */
      setMode(type) {
        const mode = TEXT_MODE_TO_TYPE[type];
        if (this.__mode === mode) {
          return this;
        }
        const self = this.getWritable();
        self.__mode = mode;
        return self;
      }
      /**
       * Sets the text content of the node.
       *
       * @param text - the string to set as the text value of the node.
       *
       * @returns this TextNode.
       */
      setTextContent(text2) {
        if (this.__text === text2) {
          return this;
        }
        const self = this.getWritable();
        self.__text = text2;
        return self;
      }
      /**
       * Sets the current Lexical selection to be a RangeSelection with anchor and focus on this TextNode at the provided offsets.
       *
       * @param _anchorOffset - the offset at which the Selection anchor will be placed.
       * @param _focusOffset - the offset at which the Selection focus will be placed.
       *
       * @returns the new RangeSelection.
       */
      select(_anchorOffset, _focusOffset) {
        errorOnReadOnly();
        let anchorOffset = _anchorOffset;
        let focusOffset = _focusOffset;
        const selection = $getSelection();
        const text2 = this.getTextContent();
        const key = this.__key;
        if (typeof text2 === "string") {
          const lastOffset = text2.length;
          if (anchorOffset === void 0) {
            anchorOffset = lastOffset;
          }
          if (focusOffset === void 0) {
            focusOffset = lastOffset;
          }
        } else {
          anchorOffset = 0;
          focusOffset = 0;
        }
        if (!$isRangeSelection(selection)) {
          return internalMakeRangeSelection(key, anchorOffset, key, focusOffset, "text", "text");
        }
        const compositionKey = $getCompositionKey();
        if (compositionKey === selection.anchor.key || compositionKey === selection.focus.key) {
          $setCompositionKey(key);
        }
        selection.setTextNodeRange(this, anchorOffset, this, focusOffset);
        return selection;
      }
      selectStart() {
        return this.select(0, 0);
      }
      selectEnd() {
        const size2 = this.getTextContentSize();
        return this.select(size2, size2);
      }
      /**
       * Inserts the provided text into this TextNode at the provided offset, deleting the number of characters
       * specified. Can optionally calculate a new selection after the operation is complete.
       *
       * @param offset - the offset at which the splice operation should begin.
       * @param delCount - the number of characters to delete, starting from the offset.
       * @param newText - the text to insert into the TextNode at the offset.
       * @param moveSelection - optional, whether or not to move selection to the end of the inserted substring.
       *
       * @returns this TextNode.
       */
      spliceText(offset, delCount, newText, moveSelection) {
        const writableSelf = this.getWritable();
        const text2 = writableSelf.__text;
        const handledTextLength = newText.length;
        let index = offset;
        if (index < 0) {
          index = handledTextLength + index;
          if (index < 0) {
            index = 0;
          }
        }
        const selection = $getSelection();
        if (moveSelection && $isRangeSelection(selection)) {
          const newOffset = offset + handledTextLength;
          selection.setTextNodeRange(writableSelf, newOffset, writableSelf, newOffset);
        }
        const updatedText = text2.slice(0, index) + newText + text2.slice(index + delCount);
        writableSelf.__text = updatedText;
        return writableSelf;
      }
      /**
       * This method is meant to be overriden by TextNode subclasses to control the behavior of those nodes
       * when a user event would cause text to be inserted before them in the editor. If true, Lexical will attempt
       * to insert text into this node. If false, it will insert the text in a new sibling node.
       *
       * @returns true if text can be inserted before the node, false otherwise.
       */
      canInsertTextBefore() {
        return true;
      }
      /**
       * This method is meant to be overriden by TextNode subclasses to control the behavior of those nodes
       * when a user event would cause text to be inserted after them in the editor. If true, Lexical will attempt
       * to insert text into this node. If false, it will insert the text in a new sibling node.
       *
       * @returns true if text can be inserted after the node, false otherwise.
       */
      canInsertTextAfter() {
        return true;
      }
      /**
       * Splits this TextNode at the provided character offsets, forming new TextNodes from the substrings
       * formed by the split, and inserting those new TextNodes into the editor, replacing the one that was split.
       *
       * @param splitOffsets - rest param of the text content character offsets at which this node should be split.
       *
       * @returns an Array containing the newly-created TextNodes.
       */
      splitText(...splitOffsets) {
        errorOnReadOnly();
        const self = this.getLatest();
        const textContent = self.getTextContent();
        const key = self.__key;
        const compositionKey = $getCompositionKey();
        const offsetsSet = new Set(splitOffsets);
        const parts = [];
        const textLength = textContent.length;
        let string = "";
        for (let i = 0; i < textLength; i++) {
          if (string !== "" && offsetsSet.has(i)) {
            parts.push(string);
            string = "";
          }
          string += textContent[i];
        }
        if (string !== "") {
          parts.push(string);
        }
        const partsLength = parts.length;
        if (partsLength === 0) {
          return [];
        }
        if (parts[0] === textContent) {
          return [self];
        }
        const firstPart = parts[0];
        const parent = self.getParentOrThrow();
        let writableNode;
        const format = self.getFormat();
        const style = self.getStyle();
        const detail = self.__detail;
        let hasReplacedSelf = false;
        if (self.isSegmented()) {
          writableNode = $createTextNode(firstPart);
          writableNode.__format = format;
          writableNode.__style = style;
          writableNode.__detail = detail;
          hasReplacedSelf = true;
        } else {
          writableNode = self.getWritable();
          writableNode.__text = firstPart;
        }
        const selection = $getSelection();
        const splitNodes = [writableNode];
        let textSize = firstPart.length;
        for (let i = 1; i < partsLength; i++) {
          const part = parts[i];
          const partSize = part.length;
          const sibling = $createTextNode(part).getWritable();
          sibling.__format = format;
          sibling.__style = style;
          sibling.__detail = detail;
          const siblingKey = sibling.__key;
          const nextTextSize = textSize + partSize;
          if ($isRangeSelection(selection)) {
            const anchor = selection.anchor;
            const focus = selection.focus;
            if (
              anchor.key === key &&
              anchor.type === "text" &&
              anchor.offset > textSize &&
              anchor.offset <= nextTextSize
            ) {
              anchor.key = siblingKey;
              anchor.offset -= textSize;
              selection.dirty = true;
            }
            if (focus.key === key && focus.type === "text" && focus.offset > textSize && focus.offset <= nextTextSize) {
              focus.key = siblingKey;
              focus.offset -= textSize;
              selection.dirty = true;
            }
          }
          if (compositionKey === key) {
            $setCompositionKey(siblingKey);
          }
          textSize = nextTextSize;
          splitNodes.push(sibling);
        }
        internalMarkSiblingsAsDirty(this);
        const writableParent = parent.getWritable();
        const insertionIndex = this.getIndexWithinParent();
        if (hasReplacedSelf) {
          writableParent.splice(insertionIndex, 0, splitNodes);
          this.remove();
        } else {
          writableParent.splice(insertionIndex, 1, splitNodes);
        }
        if ($isRangeSelection(selection)) {
          $updateElementSelectionOnCreateDeleteNode(selection, parent, insertionIndex, partsLength - 1);
        }
        return splitNodes;
      }
      /**
       * Merges the target TextNode into this TextNode, removing the target node.
       *
       * @param target - the TextNode to merge into this one.
       *
       * @returns this TextNode.
       */
      mergeWithSibling(target) {
        const isBefore = target === this.getPreviousSibling();
        if (!isBefore && target !== this.getNextSibling()) {
          throw Error("mergeWithSibling: sibling must be a previous or next sibling");
        }
        const key = this.__key;
        const targetKey = target.__key;
        const text2 = this.__text;
        const textLength = text2.length;
        const compositionKey = $getCompositionKey();
        if (compositionKey === targetKey) {
          $setCompositionKey(key);
        }
        const selection = $getSelection();
        if ($isRangeSelection(selection)) {
          const anchor = selection.anchor;
          const focus = selection.focus;
          if (anchor !== null && anchor.key === targetKey) {
            adjustPointOffsetForMergedSibling(anchor, isBefore, key, target, textLength);
            selection.dirty = true;
          }
          if (focus !== null && focus.key === targetKey) {
            adjustPointOffsetForMergedSibling(focus, isBefore, key, target, textLength);
            selection.dirty = true;
          }
        }
        const targetText = target.__text;
        const newText = isBefore ? targetText + text2 : text2 + targetText;
        this.setTextContent(newText);
        const writableSelf = this.getWritable();
        target.remove();
        return writableSelf;
      }
      /**
       * This method is meant to be overriden by TextNode subclasses to control the behavior of those nodes
       * when used with the registerLexicalTextEntity function. If you're using registerLexicalTextEntity, the
       * node class that you create and replace matched text with should return true from this method.
       *
       * @returns true if the node is to be treated as a "text entity", false otherwise.
       */
      isTextEntity() {
        return false;
      }
    };
    function convertSpanElement(domNode) {
      const span = domNode;
      const hasBoldFontWeight = span.style.fontWeight === "700";
      const hasLinethroughTextDecoration = span.style.textDecoration === "line-through";
      const hasItalicFontStyle = span.style.fontStyle === "italic";
      const hasUnderlineTextDecoration = span.style.textDecoration === "underline";
      const verticalAlign = span.style.verticalAlign;
      return {
        forChild: (lexicalNode) => {
          if (!$isTextNode(lexicalNode)) {
            return lexicalNode;
          }
          if (hasBoldFontWeight) {
            lexicalNode.toggleFormat("bold");
          }
          if (hasLinethroughTextDecoration) {
            lexicalNode.toggleFormat("strikethrough");
          }
          if (hasItalicFontStyle) {
            lexicalNode.toggleFormat("italic");
          }
          if (hasUnderlineTextDecoration) {
            lexicalNode.toggleFormat("underline");
          }
          if (verticalAlign === "sub") {
            lexicalNode.toggleFormat("subscript");
          }
          if (verticalAlign === "super") {
            lexicalNode.toggleFormat("superscript");
          }
          return lexicalNode;
        },
        node: null,
      };
    }
    function convertBringAttentionToElement(domNode) {
      const b = domNode;
      const hasNormalFontWeight = b.style.fontWeight === "normal";
      return {
        forChild: (lexicalNode) => {
          if ($isTextNode(lexicalNode) && !hasNormalFontWeight) {
            lexicalNode.toggleFormat("bold");
          }
          return lexicalNode;
        },
        node: null,
      };
    }
    const preParentCache = /* @__PURE__ */ new WeakMap();
    function isNodePre(node) {
      return (
        node.nodeName === "PRE" ||
        (node.nodeType === DOM_ELEMENT_TYPE &&
          node.style !== void 0 &&
          node.style.whiteSpace !== void 0 &&
          node.style.whiteSpace.startsWith("pre"))
      );
    }
    function findParentPreDOMNode(node) {
      let cached;
      let parent = node.parentNode;
      const visited = [node];
      while (parent !== null && (cached = preParentCache.get(parent)) === void 0 && !isNodePre(parent)) {
        visited.push(parent);
        parent = parent.parentNode;
      }
      const resultNode = cached === void 0 ? parent : cached;
      for (let i = 0; i < visited.length; i++) {
        preParentCache.set(visited[i], resultNode);
      }
      return resultNode;
    }
    function convertTextDOMNode(domNode) {
      const domNode_ = domNode;
      const parentDom = domNode.parentElement;
      if (!(parentDom !== null)) {
        throw Error("Expected parentElement of Text not to be null");
      }
      let textContent = domNode_.textContent || "";
      if (findParentPreDOMNode(domNode_) !== null) {
        const parts = textContent.split(/(\r?\n|\t)/);
        const nodes = [];
        const length = parts.length;
        for (let i = 0; i < length; i++) {
          const part = parts[i];
          if (part === "\n" || part === "\r\n") {
            nodes.push($createLineBreakNode());
          } else if (part === "	") {
            nodes.push($createTabNode());
          } else if (part !== "") {
            nodes.push($createTextNode(part));
          }
        }
        return {
          node: nodes,
        };
      }
      textContent = textContent.replace(/\r/g, "").replace(/[ \t\n]+/g, " ");
      if (textContent === "") {
        return {
          node: null,
        };
      }
      if (textContent[0] === " ") {
        let previousText = domNode_;
        let isStartOfLine = true;
        while (previousText !== null && (previousText = findTextInLine(previousText, false)) !== null) {
          const previousTextContent = previousText.textContent || "";
          if (previousTextContent.length > 0) {
            if (/[ \t\n]$/.test(previousTextContent)) {
              textContent = textContent.slice(1);
            }
            isStartOfLine = false;
            break;
          }
        }
        if (isStartOfLine) {
          textContent = textContent.slice(1);
        }
      }
      if (textContent[textContent.length - 1] === " ") {
        let nextText = domNode_;
        let isEndOfLine = true;
        while (nextText !== null && (nextText = findTextInLine(nextText, true)) !== null) {
          const nextTextContent = (nextText.textContent || "").replace(/^( |\t|\r?\n)+/, "");
          if (nextTextContent.length > 0) {
            isEndOfLine = false;
            break;
          }
        }
        if (isEndOfLine) {
          textContent = textContent.slice(0, textContent.length - 1);
        }
      }
      if (textContent === "") {
        return {
          node: null,
        };
      }
      return {
        node: $createTextNode(textContent),
      };
    }
    const inlineParents = new RegExp(
      /^(a|abbr|acronym|b|cite|code|del|em|i|ins|kbd|label|output|q|ruby|s|samp|span|strong|sub|sup|time|u|tt|var)$/,
      "i",
    );
    function findTextInLine(text2, forward) {
      let node = text2;
      while (true) {
        let sibling;
        while ((sibling = forward ? node.nextSibling : node.previousSibling) === null) {
          const parentElement = node.parentElement;
          if (parentElement === null) {
            return null;
          }
          node = parentElement;
        }
        node = sibling;
        if (node.nodeType === DOM_ELEMENT_TYPE) {
          const display = node.style.display;
          if (
            (display === "" && node.nodeName.match(inlineParents) === null) ||
            (display !== "" && !display.startsWith("inline"))
          ) {
            return null;
          }
        }
        let descendant = node;
        while ((descendant = forward ? node.firstChild : node.lastChild) !== null) {
          node = descendant;
        }
        if (node.nodeType === DOM_TEXT_TYPE) {
          return node;
        }
        if (node.nodeName === "BR") {
          return null;
        }
      }
    }
    const nodeNameToTextFormat = {
      code: "code",
      em: "italic",
      i: "italic",
      s: "strikethrough",
      strong: "bold",
      sub: "subscript",
      sup: "superscript",
      u: "underline",
    };
    function convertTextFormatElement(domNode) {
      const format = nodeNameToTextFormat[domNode.nodeName.toLowerCase()];
      if (format === void 0) {
        return {
          node: null,
        };
      }
      return {
        forChild: (lexicalNode) => {
          if ($isTextNode(lexicalNode) && !lexicalNode.hasFormat(format)) {
            lexicalNode.toggleFormat(format);
          }
          return lexicalNode;
        },
        node: null,
      };
    }
    function $createTextNode(text2 = "") {
      return $applyNodeReplacement(new TextNode(text2));
    }
    function $isTextNode(node) {
      return node instanceof TextNode;
    }
    const TabNode = class extends TextNode {
      static getType() {
        return "tab";
      }
      static clone(node) {
        const newNode = new TabNode(node.__key);
        newNode.__text = node.__text;
        newNode.__format = node.__format;
        newNode.__style = node.__style;
        return newNode;
      }
      constructor(key) {
        super("	", key);
        this.__detail = IS_UNMERGEABLE;
      }
      static importDOM() {
        return null;
      }
      static importJSON(serializedTabNode) {
        const node = $createTabNode();
        node.setFormat(serializedTabNode.format);
        node.setStyle(serializedTabNode.style);
        return node;
      }
      exportJSON() {
        return {
          ...super.exportJSON(),
          type: "tab",
          version: 1,
        };
      }
      setTextContent(_text) {
        throw Error("TabNode does not support setTextContent");
      }
      setDetail(_detail) {
        throw Error("TabNode does not support setDetail");
      }
      setMode(_type) {
        throw Error("TabNode does not support setMode");
      }
      canInsertTextBefore() {
        return false;
      }
      canInsertTextAfter() {
        return false;
      }
    };
    function $createTabNode() {
      return $applyNodeReplacement(new TabNode());
    }
    function $isTabNode(node) {
      return node instanceof TabNode;
    }
    const Point = class {
      constructor(key, offset, type) {
        this._selection = null;
        this.key = key;
        this.offset = offset;
        this.type = type;
      }
      is(point) {
        return this.key === point.key && this.offset === point.offset && this.type === point.type;
      }
      isBefore(b) {
        let aNode = this.getNode();
        let bNode = b.getNode();
        const aOffset = this.offset;
        const bOffset = b.offset;
        if ($isElementNode(aNode)) {
          const aNodeDescendant = aNode.getDescendantByIndex(aOffset);
          aNode = aNodeDescendant != null ? aNodeDescendant : aNode;
        }
        if ($isElementNode(bNode)) {
          const bNodeDescendant = bNode.getDescendantByIndex(bOffset);
          bNode = bNodeDescendant != null ? bNodeDescendant : bNode;
        }
        if (aNode === bNode) {
          return aOffset < bOffset;
        }
        return aNode.isBefore(bNode);
      }
      getNode() {
        const key = this.key;
        const node = $getNodeByKey(key);
        if (node === null) {
          throw Error("Point.getNode: node not found");
        }
        return node;
      }
      set(key, offset, type) {
        const selection = this._selection;
        const oldKey = this.key;
        this.key = key;
        this.offset = offset;
        this.type = type;
        if (!isCurrentlyReadOnlyMode()) {
          if ($getCompositionKey() === oldKey) {
            $setCompositionKey(key);
          }
          if (selection !== null) {
            selection.setCachedNodes(null);
            selection.dirty = true;
          }
        }
      }
    };
    function $createPoint(key, offset, type) {
      return new Point(key, offset, type);
    }
    function selectPointOnNode(point, node) {
      let key = node.__key;
      let offset = point.offset;
      let type = "element";
      if ($isTextNode(node)) {
        type = "text";
        const textContentLength = node.getTextContentSize();
        if (offset > textContentLength) {
          offset = textContentLength;
        }
      } else if (!$isElementNode(node)) {
        const nextSibling = node.getNextSibling();
        if ($isTextNode(nextSibling)) {
          key = nextSibling.__key;
          offset = 0;
          type = "text";
        } else {
          const parentNode = node.getParent();
          if (parentNode) {
            key = parentNode.__key;
            offset = node.getIndexWithinParent() + 1;
          }
        }
      }
      point.set(key, offset, type);
    }
    function $moveSelectionPointToEnd(point, node) {
      if ($isElementNode(node)) {
        const lastNode = node.getLastDescendant();
        if ($isElementNode(lastNode) || $isTextNode(lastNode)) {
          selectPointOnNode(point, lastNode);
        } else {
          selectPointOnNode(point, node);
        }
      } else {
        selectPointOnNode(point, node);
      }
    }
    function $transferStartingElementPointToTextPoint(start, end, format, style) {
      const element = start.getNode();
      const placementNode = element.getChildAtIndex(start.offset);
      const textNode = $createTextNode();
      const target = $isRootNode(element) ? $createParagraphNode().append(textNode) : textNode;
      textNode.setFormat(format);
      textNode.setStyle(style);
      if (placementNode === null) {
        element.append(target);
      } else {
        placementNode.insertBefore(target);
      }
      if (start.is(end)) {
        end.set(textNode.__key, 0, "text");
      }
      start.set(textNode.__key, 0, "text");
    }
    function $setPointValues(point, key, offset, type) {
      point.key = key;
      point.offset = offset;
      point.type = type;
    }
    const INTERNAL_PointSelection = class {
      constructor(anchor, focus) {
        this.anchor = anchor;
        this.focus = focus;
        anchor._selection = this;
        focus._selection = this;
        this._cachedNodes = null;
        this.dirty = false;
      }
      getCachedNodes() {
        return this._cachedNodes;
      }
      setCachedNodes(nodes) {
        this._cachedNodes = nodes;
      }
      is(selection) {
        if (!$INTERNAL_isPointSelection(selection)) {
          return false;
        }
        return this.anchor.is(selection.anchor) && this.focus.is(selection.focus);
      }
      isCollapsed() {
        return false;
      }
      extract() {
        return this.getNodes();
      }
      /**
       * Returns whether the Selection is "backwards", meaning the focus
       * logically precedes the anchor in the EditorState.
       * @returns true if the Selection is backwards, false otherwise.
       */
      isBackward() {
        return this.focus.isBefore(this.anchor);
      }
      /**
       * Returns the character-based offsets of the Selection, accounting for non-text Points
       * by using the children size or text content.
       *
       * @returns the character offsets for the Selection
       */
      getCharacterOffsets() {
        return getCharacterOffsets(this);
      }
    };
    const NodeSelection = class {
      constructor(objects) {
        this.dirty = false;
        this._nodes = objects;
        this._cachedNodes = null;
      }
      getCachedNodes() {
        return this._cachedNodes;
      }
      setCachedNodes(nodes) {
        this._cachedNodes = nodes;
      }
      is(selection) {
        if (!$isNodeSelection(selection)) {
          return false;
        }
        const a = this._nodes;
        const b = selection._nodes;
        return a.size === b.size && Array.from(a).every((key) => b.has(key));
      }
      add(key) {
        this.dirty = true;
        this._nodes.add(key);
        this._cachedNodes = null;
      }
      delete(key) {
        this.dirty = true;
        this._nodes.delete(key);
        this._cachedNodes = null;
      }
      clear() {
        this.dirty = true;
        this._nodes.clear();
        this._cachedNodes = null;
      }
      has(key) {
        return this._nodes.has(key);
      }
      clone() {
        return new NodeSelection(new Set(this._nodes));
      }
      extract() {
        return this.getNodes();
      }
      insertRawText(text2) {}
      insertText() {}
      insertNodes(nodes) {
        const selectedNodes = this.getNodes();
        const selectedNodesLength = selectedNodes.length;
        const lastSelectedNode = selectedNodes[selectedNodesLength - 1];
        let selectionAtEnd;
        if ($isTextNode(lastSelectedNode)) {
          selectionAtEnd = lastSelectedNode.select();
        } else {
          const index = lastSelectedNode.getIndexWithinParent() + 1;
          selectionAtEnd = lastSelectedNode.getParentOrThrow().select(index, index);
        }
        selectionAtEnd.insertNodes(nodes);
        for (let i = 0; i < selectedNodesLength; i++) {
          selectedNodes[i].remove();
        }
      }
      getNodes() {
        const cachedNodes = this._cachedNodes;
        if (cachedNodes !== null) {
          return cachedNodes;
        }
        const objects = this._nodes;
        const nodes = [];
        for (const object of objects) {
          const node = $getNodeByKey(object);
          if (node !== null) {
            nodes.push(node);
          }
        }
        if (!isCurrentlyReadOnlyMode()) {
          this._cachedNodes = nodes;
        }
        return nodes;
      }
      getTextContent() {
        const nodes = this.getNodes();
        let textContent = "";
        for (let i = 0; i < nodes.length; i++) {
          textContent += nodes[i].getTextContent();
        }
        return textContent;
      }
    };
    function $isRangeSelection(x) {
      return x instanceof RangeSelection;
    }
    function $INTERNAL_isPointSelection(x) {
      return x instanceof INTERNAL_PointSelection;
    }
    function DEPRECATED_$getGridCellNodeRect(GridCellNode) {
      const [CellNode, , GridNode] = DEPRECATED_$getNodeTriplet(GridCellNode);
      const rows = GridNode.getChildren();
      const rowCount = rows.length;
      const columnCount = rows[0].getChildren().length;
      const cellMatrix = new Array(rowCount);
      for (let i = 0; i < rowCount; i++) {
        cellMatrix[i] = new Array(columnCount);
      }
      for (let rowIndex = 0; rowIndex < rowCount; rowIndex++) {
        const row = rows[rowIndex];
        const cells = row.getChildren();
        let columnIndex = 0;
        for (let cellIndex = 0; cellIndex < cells.length; cellIndex++) {
          while (cellMatrix[rowIndex][columnIndex]) {
            columnIndex++;
          }
          const cell = cells[cellIndex];
          const rowSpan = cell.__rowSpan || 1;
          const colSpan = cell.__colSpan || 1;
          for (let i = 0; i < rowSpan; i++) {
            for (let j = 0; j < colSpan; j++) {
              cellMatrix[rowIndex + i][columnIndex + j] = cell;
            }
          }
          if (CellNode === cell) {
            return {
              colSpan,
              columnIndex,
              rowIndex,
              rowSpan,
            };
          }
          columnIndex += colSpan;
        }
      }
      return null;
    }
    const RangeSelection = class extends INTERNAL_PointSelection {
      constructor(anchor, focus, format, style) {
        super(anchor, focus);
        this.format = format;
        this.style = style;
      }
      /**
       * Used to check if the provided selections is equal to this one by value,
       * inluding anchor, focus, format, and style properties.
       * @param selection - the Selection to compare this one to.
       * @returns true if the Selections are equal, false otherwise.
       */
      is(selection) {
        if (!$isRangeSelection(selection)) {
          return false;
        }
        return (
          this.anchor.is(selection.anchor) &&
          this.focus.is(selection.focus) &&
          this.format === selection.format &&
          this.style === selection.style
        );
      }
      /**
       * Returns whether the Selection is "collapsed", meaning the anchor and focus are
       * the same node and have the same offset.
       *
       * @returns true if the Selection is collapsed, false otherwise.
       */
      isCollapsed() {
        return this.anchor.is(this.focus);
      }
      /**
       * Gets all the nodes in the Selection. Uses caching to make it generally suitable
       * for use in hot paths.
       *
       * @returns an Array containing all the nodes in the Selection
       */
      getNodes() {
        const cachedNodes = this._cachedNodes;
        if (cachedNodes !== null) {
          return cachedNodes;
        }
        const anchor = this.anchor;
        const focus = this.focus;
        const isBefore = anchor.isBefore(focus);
        const firstPoint = isBefore ? anchor : focus;
        const lastPoint = isBefore ? focus : anchor;
        let firstNode = firstPoint.getNode();
        let lastNode = lastPoint.getNode();
        const startOffset = firstPoint.offset;
        const endOffset = lastPoint.offset;
        if ($isElementNode(firstNode)) {
          const firstNodeDescendant = firstNode.getDescendantByIndex(startOffset);
          firstNode = firstNodeDescendant != null ? firstNodeDescendant : firstNode;
        }
        if ($isElementNode(lastNode)) {
          let lastNodeDescendant = lastNode.getDescendantByIndex(endOffset);
          if (
            lastNodeDescendant !== null &&
            lastNodeDescendant !== firstNode &&
            lastNode.getChildAtIndex(endOffset) === lastNodeDescendant
          ) {
            lastNodeDescendant = lastNodeDescendant.getPreviousSibling();
          }
          lastNode = lastNodeDescendant != null ? lastNodeDescendant : lastNode;
        }
        let nodes;
        if (firstNode.is(lastNode)) {
          if ($isElementNode(firstNode) && firstNode.getChildrenSize() > 0) {
            nodes = [];
          } else {
            nodes = [firstNode];
          }
        } else {
          nodes = firstNode.getNodesBetween(lastNode);
        }
        if (!isCurrentlyReadOnlyMode()) {
          this._cachedNodes = nodes;
        }
        return nodes;
      }
      /**
       * Sets this Selection to be of type "text" at the provided anchor and focus values.
       *
       * @param anchorNode - the anchor node to set on the Selection
       * @param anchorOffset - the offset to set on the Selection
       * @param focusNode - the focus node to set on the Selection
       * @param focusOffset - the focus offset to set on the Selection
       */
      setTextNodeRange(anchorNode, anchorOffset, focusNode, focusOffset) {
        $setPointValues(this.anchor, anchorNode.__key, anchorOffset, "text");
        $setPointValues(this.focus, focusNode.__key, focusOffset, "text");
        this._cachedNodes = null;
        this.dirty = true;
      }
      /**
       * Gets the (plain) text content of all the nodes in the selection.
       *
       * @returns a string representing the text content of all the nodes in the Selection
       */
      getTextContent() {
        const nodes = this.getNodes();
        if (nodes.length === 0) {
          return "";
        }
        const firstNode = nodes[0];
        const lastNode = nodes[nodes.length - 1];
        const anchor = this.anchor;
        const focus = this.focus;
        const isBefore = anchor.isBefore(focus);
        const [anchorOffset, focusOffset] = getCharacterOffsets(this);
        let textContent = "";
        let prevWasElement = true;
        for (let i = 0; i < nodes.length; i++) {
          const node = nodes[i];
          if ($isElementNode(node) && !node.isInline()) {
            if (!prevWasElement) {
              textContent += "\n";
            }
            if (node.isEmpty()) {
              prevWasElement = false;
            } else {
              prevWasElement = true;
            }
          } else {
            prevWasElement = false;
            if ($isTextNode(node)) {
              let text2 = node.getTextContent();
              if (node === firstNode) {
                if (node === lastNode) {
                  if (anchor.type !== "element" || focus.type !== "element" || focus.offset === anchor.offset) {
                    text2 =
                      anchorOffset < focusOffset
                        ? text2.slice(anchorOffset, focusOffset)
                        : text2.slice(focusOffset, anchorOffset);
                  }
                } else {
                  text2 = isBefore ? text2.slice(anchorOffset) : text2.slice(focusOffset);
                }
              } else if (node === lastNode) {
                text2 = isBefore ? text2.slice(0, focusOffset) : text2.slice(0, anchorOffset);
              }
              textContent += text2;
            } else if (
              ($isDecoratorNode(node) || $isLineBreakNode(node)) &&
              (node !== lastNode || !this.isCollapsed())
            ) {
              textContent += node.getTextContent();
            }
          }
        }
        return textContent;
      }
      /**
       * Attempts to map a DOM selection range onto this Lexical Selection,
       * setting the anchor, focus, and type accordingly
       *
       * @param range a DOM Selection range conforming to the StaticRange interface.
       */
      applyDOMRange(range) {
        const editor = getActiveEditor();
        const currentEditorState = editor.getEditorState();
        const lastSelection = currentEditorState._selection;
        const resolvedSelectionPoints = internalResolveSelectionPoints(
          range.startContainer,
          range.startOffset,
          range.endContainer,
          range.endOffset,
          editor,
          lastSelection,
        );
        if (resolvedSelectionPoints === null) {
          return;
        }
        const [anchorPoint, focusPoint] = resolvedSelectionPoints;
        $setPointValues(this.anchor, anchorPoint.key, anchorPoint.offset, anchorPoint.type);
        $setPointValues(this.focus, focusPoint.key, focusPoint.offset, focusPoint.type);
        this._cachedNodes = null;
      }
      /**
       * Creates a new RangeSelection, copying over all the property values from this one.
       *
       * @returns a new RangeSelection with the same property values as this one.
       */
      clone() {
        const anchor = this.anchor;
        const focus = this.focus;
        const selection = new RangeSelection(
          $createPoint(anchor.key, anchor.offset, anchor.type),
          $createPoint(focus.key, focus.offset, focus.type),
          this.format,
          this.style,
        );
        return selection;
      }
      /**
       * Toggles the provided format on all the TextNodes in the Selection.
       *
       * @param format a string TextFormatType to toggle on the TextNodes in the selection
       */
      toggleFormat(format) {
        this.format = toggleTextFormatType(this.format, format, null);
        this.dirty = true;
      }
      /**
       * Sets the value of the style property on the Selection
       *
       * @param style - the style to set at the value of the style property.
       */
      setStyle(style) {
        this.style = style;
        this.dirty = true;
      }
      /**
       * Returns whether the provided TextFormatType is present on the Selection. This will be true if any node in the Selection
       * has the specified format.
       *
       * @param type the TextFormatType to check for.
       * @returns true if the provided format is currently toggled on on the Selection, false otherwise.
       */
      hasFormat(type) {
        const formatFlag = TEXT_TYPE_TO_FORMAT[type];
        return (this.format & formatFlag) !== 0;
      }
      /**
       * Attempts to insert the provided text into the EditorState at the current Selection.
       * converts tabs, newlines, and carriage returns into LexicalNodes.
       *
       * @param text the text to insert into the Selection
       */
      insertRawText(text2) {
        const parts = text2.split(/(\r?\n|\t)/);
        const nodes = [];
        const length = parts.length;
        for (let i = 0; i < length; i++) {
          const part = parts[i];
          if (part === "\n" || part === "\r\n") {
            nodes.push($createLineBreakNode());
          } else if (part === "	") {
            nodes.push($createTabNode());
          } else {
            nodes.push($createTextNode(part));
          }
        }
        this.insertNodes(nodes);
      }
      /**
       * Attempts to insert the provided text into the EditorState at the current Selection as a new
       * Lexical TextNode, according to a series of insertion heuristics based on the selection type and position.
       *
       * @param text the text to insert into the Selection
       */
      insertText(text2) {
        const anchor = this.anchor;
        const focus = this.focus;
        const isBefore = this.isCollapsed() || anchor.isBefore(focus);
        const format = this.format;
        const style = this.style;
        if (isBefore && anchor.type === "element") {
          $transferStartingElementPointToTextPoint(anchor, focus, format, style);
        } else if (!isBefore && focus.type === "element") {
          $transferStartingElementPointToTextPoint(focus, anchor, format, style);
        }
        const selectedNodes = this.getNodes();
        const selectedNodesLength = selectedNodes.length;
        const firstPoint = isBefore ? anchor : focus;
        const endPoint = isBefore ? focus : anchor;
        const startOffset = firstPoint.offset;
        const endOffset = endPoint.offset;
        let firstNode = selectedNodes[0];
        if (!$isTextNode(firstNode)) {
          throw Error("insertText: first node is not a text node");
        }
        const firstNodeText = firstNode.getTextContent();
        const firstNodeTextLength = firstNodeText.length;
        const firstNodeParent = firstNode.getParentOrThrow();
        const lastIndex = selectedNodesLength - 1;
        let lastNode = selectedNodes[lastIndex];
        if (
          this.isCollapsed() &&
          startOffset === firstNodeTextLength &&
          (firstNode.isSegmented() ||
            firstNode.isToken() ||
            !firstNode.canInsertTextAfter() ||
            (!firstNodeParent.canInsertTextAfter() && firstNode.getNextSibling() === null))
        ) {
          let nextSibling = firstNode.getNextSibling();
          if (!$isTextNode(nextSibling) || !nextSibling.canInsertTextBefore() || $isTokenOrSegmented(nextSibling)) {
            nextSibling = $createTextNode();
            nextSibling.setFormat(format);
            if (!firstNodeParent.canInsertTextAfter()) {
              firstNodeParent.insertAfter(nextSibling);
            } else {
              firstNode.insertAfter(nextSibling);
            }
          }
          nextSibling.select(0, 0);
          firstNode = nextSibling;
          if (text2 !== "") {
            this.insertText(text2);
            return;
          }
        } else if (
          this.isCollapsed() &&
          startOffset === 0 &&
          (firstNode.isSegmented() ||
            firstNode.isToken() ||
            !firstNode.canInsertTextBefore() ||
            (!firstNodeParent.canInsertTextBefore() && firstNode.getPreviousSibling() === null))
        ) {
          let prevSibling = firstNode.getPreviousSibling();
          if (!$isTextNode(prevSibling) || $isTokenOrSegmented(prevSibling)) {
            prevSibling = $createTextNode();
            prevSibling.setFormat(format);
            if (!firstNodeParent.canInsertTextBefore()) {
              firstNodeParent.insertBefore(prevSibling);
            } else {
              firstNode.insertBefore(prevSibling);
            }
          }
          prevSibling.select();
          firstNode = prevSibling;
          if (text2 !== "") {
            this.insertText(text2);
            return;
          }
        } else if (firstNode.isSegmented() && startOffset !== firstNodeTextLength) {
          const textNode = $createTextNode(firstNode.getTextContent());
          textNode.setFormat(format);
          firstNode.replace(textNode);
          firstNode = textNode;
        } else if (!this.isCollapsed() && text2 !== "") {
          const lastNodeParent = lastNode.getParent();
          if (
            !firstNodeParent.canInsertTextBefore() ||
            !firstNodeParent.canInsertTextAfter() ||
            ($isElementNode(lastNodeParent) &&
              (!lastNodeParent.canInsertTextBefore() || !lastNodeParent.canInsertTextAfter()))
          ) {
            this.insertText("");
            normalizeSelectionPointsForBoundaries(this.anchor, this.focus, null);
            this.insertText(text2);
            return;
          }
        }
        if (selectedNodesLength === 1) {
          if (firstNode.isToken()) {
            const textNode = $createTextNode(text2);
            textNode.select();
            firstNode.replace(textNode);
            return;
          }
          const firstNodeFormat = firstNode.getFormat();
          const firstNodeStyle = firstNode.getStyle();
          if (startOffset === endOffset && (firstNodeFormat !== format || firstNodeStyle !== style)) {
            if (firstNode.getTextContent() === "") {
              firstNode.setFormat(format);
              firstNode.setStyle(style);
            } else {
              const textNode = $createTextNode(text2);
              textNode.setFormat(format);
              textNode.setStyle(style);
              textNode.select();
              if (startOffset === 0) {
                firstNode.insertBefore(textNode, false);
              } else {
                const [targetNode] = firstNode.splitText(startOffset);
                targetNode.insertAfter(textNode, false);
              }
              if (textNode.isComposing() && this.anchor.type === "text") {
                this.anchor.offset -= text2.length;
              }
              return;
            }
          } else if ($isTabNode(firstNode)) {
            const textNode = $createTextNode(text2);
            textNode.setFormat(format);
            textNode.setStyle(style);
            textNode.select();
            firstNode.replace(textNode);
            return;
          }
          const delCount = endOffset - startOffset;
          firstNode = firstNode.spliceText(startOffset, delCount, text2, true);
          if (firstNode.getTextContent() === "") {
            firstNode.remove();
          } else if (this.anchor.type === "text") {
            if (firstNode.isComposing()) {
              this.anchor.offset -= text2.length;
            } else {
              this.format = firstNodeFormat;
              this.style = firstNodeStyle;
            }
          }
        } else {
          const markedNodeKeysForKeep = /* @__PURE__ */ new Set([
            ...firstNode.getParentKeys(),
            ...lastNode.getParentKeys(),
          ]);
          const firstElement = $isElementNode(firstNode) ? firstNode : firstNode.getParentOrThrow();
          let lastElement = $isElementNode(lastNode) ? lastNode : lastNode.getParentOrThrow();
          let lastElementChild = lastNode;
          if (!firstElement.is(lastElement) && lastElement.isInline()) {
            do {
              lastElementChild = lastElement;
              lastElement = lastElement.getParentOrThrow();
            } while (lastElement.isInline());
          }
          if (
            (endPoint.type === "text" && (endOffset !== 0 || lastNode.getTextContent() === "")) ||
            (endPoint.type === "element" && lastNode.getIndexWithinParent() < endOffset)
          ) {
            if ($isTextNode(lastNode) && !lastNode.isToken() && endOffset !== lastNode.getTextContentSize()) {
              if (lastNode.isSegmented()) {
                const textNode = $createTextNode(lastNode.getTextContent());
                lastNode.replace(textNode);
                lastNode = textNode;
              }
              if (!$isRootNode(endPoint.getNode()) && endPoint.type === "text") {
                lastNode = lastNode.spliceText(0, endOffset, "");
              }
              markedNodeKeysForKeep.add(lastNode.__key);
            } else {
              const lastNodeParent = lastNode.getParentOrThrow();
              if (!lastNodeParent.canBeEmpty() && lastNodeParent.getChildrenSize() === 1) {
                lastNodeParent.remove();
              } else {
                lastNode.remove();
              }
            }
          } else {
            markedNodeKeysForKeep.add(lastNode.__key);
          }
          const lastNodeChildren = lastElement.getChildren();
          const selectedNodesSet = new Set(selectedNodes);
          const firstAndLastElementsAreEqual = firstElement.is(lastElement);
          const insertionTarget =
            firstElement.isInline() && firstNode.getNextSibling() === null ? firstElement : firstNode;
          for (let i = lastNodeChildren.length - 1; i >= 0; i--) {
            const lastNodeChild = lastNodeChildren[i];
            if (lastNodeChild.is(firstNode) || ($isElementNode(lastNodeChild) && lastNodeChild.isParentOf(firstNode))) {
              break;
            }
            if (lastNodeChild.isAttached()) {
              if (!selectedNodesSet.has(lastNodeChild) || lastNodeChild.is(lastElementChild)) {
                if (!firstAndLastElementsAreEqual) {
                  insertionTarget.insertAfter(lastNodeChild, false);
                }
              } else {
                lastNodeChild.remove();
              }
            }
          }
          if (!firstAndLastElementsAreEqual) {
            let parent = lastElement;
            let lastRemovedParent = null;
            while (parent !== null) {
              const children = parent.getChildren();
              const childrenLength = children.length;
              if (childrenLength === 0 || children[childrenLength - 1].is(lastRemovedParent)) {
                markedNodeKeysForKeep.delete(parent.__key);
                lastRemovedParent = parent;
              }
              parent = parent.getParent();
            }
          }
          if (!firstNode.isToken()) {
            firstNode = firstNode.spliceText(startOffset, firstNodeTextLength - startOffset, text2, true);
            if (firstNode.getTextContent() === "") {
              firstNode.remove();
            } else if (firstNode.isComposing() && this.anchor.type === "text") {
              this.anchor.offset -= text2.length;
            }
          } else if (startOffset === firstNodeTextLength) {
            firstNode.select();
          } else {
            const textNode = $createTextNode(text2);
            textNode.select();
            firstNode.replace(textNode);
          }
          for (let i = 1; i < selectedNodesLength; i++) {
            const selectedNode = selectedNodes[i];
            const key = selectedNode.__key;
            if (!markedNodeKeysForKeep.has(key)) {
              selectedNode.remove();
            }
          }
        }
      }
      /**
       * Removes the text in the Selection, adjusting the EditorState accordingly.
       */
      removeText() {
        this.insertText("");
      }
      /**
       * Applies the provided format to the TextNodes in the Selection, splitting or
       * merging nodes as necessary.
       *
       * @param formatType the format type to apply to the nodes in the Selection.
       */
      formatText(formatType) {
        if (this.isCollapsed()) {
          this.toggleFormat(formatType);
          $setCompositionKey(null);
          return;
        }
        const selectedNodes = this.getNodes();
        const selectedTextNodes = [];
        for (const selectedNode of selectedNodes) {
          if ($isTextNode(selectedNode)) {
            selectedTextNodes.push(selectedNode);
          }
        }
        const selectedTextNodesLength = selectedTextNodes.length;
        if (selectedTextNodesLength === 0) {
          this.toggleFormat(formatType);
          $setCompositionKey(null);
          return;
        }
        const anchor = this.anchor;
        const focus = this.focus;
        const isBackward = this.isBackward();
        const startPoint = isBackward ? focus : anchor;
        const endPoint = isBackward ? anchor : focus;
        let firstIndex = 0;
        let firstNode = selectedTextNodes[0];
        let startOffset = startPoint.type === "element" ? 0 : startPoint.offset;
        if (startPoint.type === "text" && startOffset === firstNode.getTextContentSize()) {
          firstIndex = 1;
          firstNode = selectedTextNodes[1];
          startOffset = 0;
        }
        if (firstNode == null) {
          return;
        }
        const firstNextFormat = firstNode.getFormatFlags(formatType, null);
        const lastIndex = selectedTextNodesLength - 1;
        let lastNode = selectedTextNodes[lastIndex];
        const endOffset = endPoint.type === "text" ? endPoint.offset : lastNode.getTextContentSize();
        if (firstNode.is(lastNode)) {
          if (startOffset === endOffset) {
            return;
          }
          if (startOffset === 0 && endOffset === firstNode.getTextContentSize()) {
            firstNode.setFormat(firstNextFormat);
          } else {
            const splitNodes = firstNode.splitText(startOffset, endOffset);
            const replacement = startOffset === 0 ? splitNodes[0] : splitNodes[1];
            replacement.setFormat(firstNextFormat);
            if (startPoint.type === "text") {
              startPoint.set(replacement.__key, 0, "text");
            }
            if (endPoint.type === "text") {
              endPoint.set(replacement.__key, endOffset - startOffset, "text");
            }
          }
          this.format = firstNextFormat;
          return;
        }
        if (startOffset !== 0) {
          [, firstNode] = firstNode.splitText(startOffset);
          startOffset = 0;
        }
        firstNode.setFormat(firstNextFormat);
        const lastNextFormat = lastNode.getFormatFlags(formatType, firstNextFormat);
        if (endOffset > 0) {
          if (endOffset !== lastNode.getTextContentSize()) {
            [lastNode] = lastNode.splitText(endOffset);
          }
          lastNode.setFormat(lastNextFormat);
        }
        for (let i = firstIndex + 1; i < lastIndex; i++) {
          const textNode = selectedTextNodes[i];
          if (!textNode.isToken()) {
            const nextFormat = textNode.getFormatFlags(formatType, lastNextFormat);
            textNode.setFormat(nextFormat);
          }
        }
        if (startPoint.type === "text") {
          startPoint.set(firstNode.__key, startOffset, "text");
        }
        if (endPoint.type === "text") {
          endPoint.set(lastNode.__key, endOffset, "text");
        }
        this.format = firstNextFormat | lastNextFormat;
      }
      /**
       * Attempts to "intelligently" insert an arbitrary list of Lexical nodes into the EditorState at the
       * current Selection according to a set of heuristics that determine how surrounding nodes
       * should be changed, replaced, or moved to accomodate the incoming ones.
       *
       * @param nodes - the nodes to insert
       */
      insertNodes(nodes) {
        if (nodes.length === 0) {
          return;
        }
        if (this.anchor.key === "root") {
          this.insertParagraph();
          const selection = $getSelection();
          if (!$isRangeSelection(selection)) {
            throw Error("Expected RangeSelection after insertParagraph");
          }
          return selection.insertNodes(nodes);
        }
        const firstBlock = $getAncestor(this.anchor.getNode(), INTERNAL_$isBlock);
        const last = nodes[nodes.length - 1];
        if ("__language" in firstBlock && $isElementNode(firstBlock)) {
          if ("__language" in nodes[0]) {
            this.insertText(nodes[0].getTextContent());
          } else {
            const index = removeTextAndSplitBlock(this);
            firstBlock.splice(index, 0, nodes);
            last.selectEnd();
          }
          return;
        }
        const notInline = (node) => ($isElementNode(node) || $isDecoratorNode(node)) && !node.isInline();
        if (!nodes.some(notInline)) {
          if (!$isElementNode(firstBlock)) {
            throw Error(`Expected 'firstBlock' to be an ElementNode`);
          }
          const index = removeTextAndSplitBlock(this);
          firstBlock.splice(index, 0, nodes);
          last.selectEnd();
          return;
        }
        const blocksParent = $wrapInlineNodes(nodes);
        const nodeToSelect = blocksParent.getLastDescendant();
        const blocks = blocksParent.getChildren();
        const isLI = (node) => "__value" in node && "__checked" in node;
        const isMergeable = (node) =>
          $isElementNode(node) &&
          INTERNAL_$isBlock(node) &&
          !node.isEmpty() &&
          $isElementNode(firstBlock) &&
          (!firstBlock.isEmpty() || isLI(firstBlock));
        const shouldInsert = !$isElementNode(firstBlock) || !firstBlock.isEmpty();
        const insertedParagraph = shouldInsert ? this.insertParagraph() : null;
        const lastToInsert = blocks[blocks.length - 1];
        let firstToInsert = blocks[0];
        if (isMergeable(firstToInsert)) {
          if (!$isElementNode(firstBlock)) {
            throw Error(`Expected 'firstBlock' to be an ElementNode`);
          }
          firstBlock.append(...firstToInsert.getChildren());
          firstToInsert = blocks[1];
        }
        if (firstToInsert) {
          insertRangeAfter(firstBlock, firstToInsert);
        }
        const lastInsertedBlock = $getAncestor(nodeToSelect, INTERNAL_$isBlock);
        if (
          insertedParagraph &&
          $isElementNode(lastInsertedBlock) &&
          (isLI(insertedParagraph) || INTERNAL_$isBlock(lastToInsert))
        ) {
          lastInsertedBlock.append(...insertedParagraph.getChildren());
          insertedParagraph.remove();
        }
        if ($isElementNode(firstBlock) && firstBlock.isEmpty()) {
          firstBlock.remove();
        }
        nodeToSelect.selectEnd();
        const lastChild = $isElementNode(firstBlock) ? firstBlock.getLastChild() : null;
        if ($isLineBreakNode(lastChild) && lastInsertedBlock !== firstBlock) {
          lastChild.remove();
        }
      }
      /**
       * Inserts a new ParagraphNode into the EditorState at the current Selection
       *
       * @returns the newly inserted node.
       */
      insertParagraph() {
        if (this.anchor.key === "root") {
          const paragraph = $createParagraphNode();
          $getRoot().splice(this.anchor.offset, 0, [paragraph]);
          paragraph.select();
          return paragraph;
        }
        const index = removeTextAndSplitBlock(this);
        const block = $getAncestor(this.anchor.getNode(), INTERNAL_$isBlock);
        if (!$isElementNode(block)) {
          throw Error("Expected ancestor to be an ElementNode");
        }
        const firstToAppend = block.getChildAtIndex(index);
        const nodesToInsert = firstToAppend ? [firstToAppend, ...firstToAppend.getNextSiblings()] : [];
        const newBlock = block.insertNewAfter(this, false);
        if (newBlock) {
          newBlock.append(...nodesToInsert);
          newBlock.selectStart();
          return newBlock;
        }
        return null;
      }
      /**
       * Inserts a logical linebreak, which may be a new LineBreakNode or a new ParagraphNode, into the EditorState at the
       * current Selection.
       */
      insertLineBreak(selectStart) {
        const lineBreak = $createLineBreakNode();
        this.insertNodes([lineBreak]);
        if (selectStart) {
          const parent = lineBreak.getParentOrThrow();
          const index = lineBreak.getIndexWithinParent();
          parent.select(index, index);
        }
      }
      /**
       * Extracts the nodes in the Selection, splitting nodes where necessary
       * to get offset-level precision.
       *
       * @returns The nodes in the Selection
       */
      extract() {
        const selectedNodes = this.getNodes();
        const selectedNodesLength = selectedNodes.length;
        const lastIndex = selectedNodesLength - 1;
        const anchor = this.anchor;
        const focus = this.focus;
        let firstNode = selectedNodes[0];
        let lastNode = selectedNodes[lastIndex];
        const [anchorOffset, focusOffset] = getCharacterOffsets(this);
        if (selectedNodesLength === 0) {
          return [];
        }
        if (selectedNodesLength === 1) {
          if ($isTextNode(firstNode) && !this.isCollapsed()) {
            const startOffset = anchorOffset > focusOffset ? focusOffset : anchorOffset;
            const endOffset = anchorOffset > focusOffset ? anchorOffset : focusOffset;
            const splitNodes = firstNode.splitText(startOffset, endOffset);
            const node = startOffset === 0 ? splitNodes[0] : splitNodes[1];
            return node != null ? [node] : [];
          }
          return [firstNode];
        }
        const isBefore = anchor.isBefore(focus);
        if ($isTextNode(firstNode)) {
          const startOffset = isBefore ? anchorOffset : focusOffset;
          if (startOffset === firstNode.getTextContentSize()) {
            selectedNodes.shift();
          } else if (startOffset !== 0) {
            [, firstNode] = firstNode.splitText(startOffset);
            selectedNodes[0] = firstNode;
          }
        }
        if ($isTextNode(lastNode)) {
          const lastNodeText = lastNode.getTextContent();
          const lastNodeTextLength = lastNodeText.length;
          const endOffset = isBefore ? focusOffset : anchorOffset;
          if (endOffset === 0) {
            selectedNodes.pop();
          } else if (endOffset !== lastNodeTextLength) {
            [lastNode] = lastNode.splitText(endOffset);
            selectedNodes[lastIndex] = lastNode;
          }
        }
        return selectedNodes;
      }
      /**
       * Modifies the Selection according to the parameters and a set of heuristics that account for
       * various node types. Can be used to safely move or extend selection by one logical "unit" without
       * dealing explicitly with all the possible node types.
       *
       * @param alter the type of modification to perform
       * @param isBackward whether or not selection is backwards
       * @param granularity the granularity at which to apply the modification
       */
      modify(alter, isBackward, granularity) {
        const focus = this.focus;
        const anchor = this.anchor;
        const collapse = alter === "move";
        const possibleNode = $getAdjacentNode(focus, isBackward);
        if ($isDecoratorNode(possibleNode) && !possibleNode.isIsolated()) {
          if (collapse && possibleNode.isKeyboardSelectable()) {
            const nodeSelection = $createNodeSelection();
            nodeSelection.add(possibleNode.__key);
            $setSelection(nodeSelection);
            return;
          }
          const sibling = isBackward ? possibleNode.getPreviousSibling() : possibleNode.getNextSibling();
          if (!$isTextNode(sibling)) {
            const parent = possibleNode.getParentOrThrow();
            let offset;
            let elementKey;
            if ($isElementNode(sibling)) {
              elementKey = sibling.__key;
              offset = isBackward ? sibling.getChildrenSize() : 0;
            } else {
              offset = possibleNode.getIndexWithinParent();
              elementKey = parent.__key;
              if (!isBackward) {
                offset++;
              }
            }
            focus.set(elementKey, offset, "element");
            if (collapse) {
              anchor.set(elementKey, offset, "element");
            }
            return;
          }
          const siblingKey = sibling.__key;
          const offset = isBackward ? sibling.getTextContent().length : 0;
          focus.set(siblingKey, offset, "text");
          if (collapse) {
            anchor.set(siblingKey, offset, "text");
          }
          return;
        }
        const editor = getActiveEditor();
        const domSelection = getDOMSelection(editor._window);
        if (!domSelection) {
          return;
        }
        const blockCursorElement = editor._blockCursorElement;
        const rootElement = editor._rootElement;
        if (
          rootElement !== null &&
          blockCursorElement !== null &&
          $isElementNode(possibleNode) &&
          !possibleNode.isInline() &&
          !possibleNode.canBeEmpty()
        ) {
          removeDOMBlockCursorElement(blockCursorElement, editor, rootElement);
        }
        moveNativeSelection(domSelection, alter, isBackward ? "backward" : "forward", granularity);
        if (domSelection.rangeCount > 0) {
          const range = domSelection.getRangeAt(0);
          const anchorNode = this.anchor.getNode();
          const root = $isRootNode(anchorNode) ? anchorNode : $getNearestRootOrShadowRoot(anchorNode);
          this.applyDOMRange(range);
          this.dirty = true;
          if (!collapse) {
            const nodes = this.getNodes();
            const validNodes = [];
            let shrinkSelection = false;
            for (let i = 0; i < nodes.length; i++) {
              const nextNode = nodes[i];
              if ($hasAncestor(nextNode, root)) {
                validNodes.push(nextNode);
              } else {
                shrinkSelection = true;
              }
            }
            if (shrinkSelection && validNodes.length > 0) {
              if (isBackward) {
                const firstValidNode = validNodes[0];
                if ($isElementNode(firstValidNode)) {
                  firstValidNode.selectStart();
                } else {
                  firstValidNode.getParentOrThrow().selectStart();
                }
              } else {
                const lastValidNode = validNodes[validNodes.length - 1];
                if ($isElementNode(lastValidNode)) {
                  lastValidNode.selectEnd();
                } else {
                  lastValidNode.getParentOrThrow().selectEnd();
                }
              }
            }
            if (domSelection.anchorNode !== range.startContainer || domSelection.anchorOffset !== range.startOffset) {
              $swapPoints(this);
            }
          }
        }
      }
      /**
       * Performs one logical character deletion operation on the EditorState based on the current Selection.
       * Handles different node types.
       *
       * @param isBackward whether or not the selection is backwards.
       */
      deleteCharacter(isBackward) {
        const wasCollapsed = this.isCollapsed();
        if (this.isCollapsed()) {
          const anchor = this.anchor;
          const focus = this.focus;
          let anchorNode = anchor.getNode();
          if (
            !isBackward && // Delete forward handle case
            ((anchor.type === "element" &&
              $isElementNode(anchorNode) &&
              anchor.offset === anchorNode.getChildrenSize()) ||
              (anchor.type === "text" && anchor.offset === anchorNode.getTextContentSize()))
          ) {
            const parent = anchorNode.getParent();
            const nextSibling = anchorNode.getNextSibling() || (parent === null ? null : parent.getNextSibling());
            if ($isElementNode(nextSibling) && nextSibling.isShadowRoot()) {
              return;
            }
          }
          const possibleNode = $getAdjacentNode(focus, isBackward);
          if ($isDecoratorNode(possibleNode) && !possibleNode.isIsolated()) {
            if (
              possibleNode.isKeyboardSelectable() &&
              $isElementNode(anchorNode) &&
              anchorNode.getChildrenSize() === 0
            ) {
              anchorNode.remove();
              const nodeSelection = $createNodeSelection();
              nodeSelection.add(possibleNode.__key);
              $setSelection(nodeSelection);
            } else {
              possibleNode.remove();
              const editor = getActiveEditor();
              editor.dispatchCommand(SELECTION_CHANGE_COMMAND, void 0);
            }
            return;
          }
          if (!isBackward && $isElementNode(possibleNode) && $isElementNode(anchorNode) && anchorNode.isEmpty()) {
            anchorNode.remove();
            possibleNode.selectStart();
            return;
          }
          this.modify("extend", isBackward, "character");
          if (!this.isCollapsed()) {
            const focusNode = focus.type === "text" ? focus.getNode() : null;
            anchorNode = anchor.type === "text" ? anchor.getNode() : null;
            if (focusNode?.isSegmented()) {
              const offset = focus.offset;
              const textContentSize = focusNode.getTextContentSize();
              if (
                focusNode.is(anchorNode) ||
                (isBackward && offset !== textContentSize) ||
                (!isBackward && offset !== 0)
              ) {
                $removeSegment(focusNode, isBackward, offset);
                return;
              }
            } else if (anchorNode?.isSegmented()) {
              const offset = anchor.offset;
              const textContentSize = anchorNode.getTextContentSize();
              if (
                anchorNode.is(focusNode) ||
                (isBackward && offset !== 0) ||
                (!isBackward && offset !== textContentSize)
              ) {
                $removeSegment(anchorNode, isBackward, offset);
                return;
              }
            }
            $updateCaretSelectionForUnicodeCharacter(this, isBackward);
          } else if (isBackward && anchor.offset === 0) {
            const element = anchor.type === "element" ? anchor.getNode() : anchor.getNode().getParentOrThrow();
            if (element.collapseAtStart(this)) {
              return;
            }
          }
        }
        this.removeText();
        if (
          isBackward &&
          !wasCollapsed &&
          this.isCollapsed() &&
          this.anchor.type === "element" &&
          this.anchor.offset === 0
        ) {
          const anchorNode = this.anchor.getNode();
          if (anchorNode.isEmpty() && $isRootNode(anchorNode.getParent()) && anchorNode.getIndexWithinParent() === 0) {
            anchorNode.collapseAtStart(this);
          }
        }
      }
      /**
       * Performs one logical line deletion operation on the EditorState based on the current Selection.
       * Handles different node types.
       *
       * @param isBackward whether or not the selection is backwards.
       */
      deleteLine(isBackward) {
        if (this.isCollapsed()) {
          if (this.anchor.type === "text") {
            this.modify("extend", isBackward, "lineboundary");
          }
          const endPoint = isBackward ? this.focus : this.anchor;
          if (endPoint.offset === 0) {
            this.modify("extend", isBackward, "character");
          }
        }
        this.removeText();
      }
      /**
       * Performs one logical word deletion operation on the EditorState based on the current Selection.
       * Handles different node types.
       *
       * @param isBackward whether or not the selection is backwards.
       */
      deleteWord(isBackward) {
        if (this.isCollapsed()) {
          this.modify("extend", isBackward, "word");
        }
        this.removeText();
      }
    };
    function $isNodeSelection(x) {
      return x instanceof NodeSelection;
    }
    function getCharacterOffset(point) {
      const offset = point.offset;
      if (point.type === "text") {
        return offset;
      }
      const parent = point.getNode();
      return offset === parent.getChildrenSize() ? parent.getTextContent().length : 0;
    }
    function getCharacterOffsets(selection) {
      const anchor = selection.anchor;
      const focus = selection.focus;
      if (
        anchor.type === "element" &&
        focus.type === "element" &&
        anchor.key === focus.key &&
        anchor.offset === focus.offset
      ) {
        return [0, 0];
      }
      return [getCharacterOffset(anchor), getCharacterOffset(focus)];
    }
    function $swapPoints(selection) {
      const focus = selection.focus;
      const anchor = selection.anchor;
      const anchorKey = anchor.key;
      const anchorOffset = anchor.offset;
      const anchorType = anchor.type;
      $setPointValues(anchor, focus.key, focus.offset, focus.type);
      $setPointValues(focus, anchorKey, anchorOffset, anchorType);
      selection._cachedNodes = null;
    }
    function moveNativeSelection(domSelection, alter, direction, granularity) {
      domSelection.modify(alter, direction, granularity);
    }
    function $updateCaretSelectionForUnicodeCharacter(selection, isBackward) {
      const anchor = selection.anchor;
      const focus = selection.focus;
      const anchorNode = anchor.getNode();
      const focusNode = focus.getNode();
      if (anchorNode === focusNode && anchor.type === "text" && focus.type === "text") {
        const anchorOffset = anchor.offset;
        const focusOffset = focus.offset;
        const isBefore = anchorOffset < focusOffset;
        const startOffset = isBefore ? anchorOffset : focusOffset;
        const endOffset = isBefore ? focusOffset : anchorOffset;
        const characterOffset = endOffset - 1;
        if (startOffset !== characterOffset) {
          const text2 = anchorNode.getTextContent().slice(startOffset, endOffset);
          if (!doesContainGrapheme(text2)) {
            if (isBackward) {
              focus.offset = characterOffset;
            } else {
              anchor.offset = characterOffset;
            }
          }
        }
      }
    }
    function $removeSegment(node, isBackward, offset) {
      const textNode = node;
      const textContent = textNode.getTextContent();
      const split = textContent.split(/(?=\s)/g);
      const splitLength = split.length;
      let segmentOffset = 0;
      let restoreOffset = 0;
      for (let i = 0; i < splitLength; i++) {
        const text2 = split[i];
        const isLast = i === splitLength - 1;
        restoreOffset = segmentOffset;
        segmentOffset += text2.length;
        if ((isBackward && segmentOffset === offset) || segmentOffset > offset || isLast) {
          split.splice(i, 1);
          if (isLast) {
            restoreOffset = void 0;
          }
          break;
        }
      }
      const nextTextContent = split.join("").trim();
      if (nextTextContent === "") {
        textNode.remove();
      } else {
        textNode.setTextContent(nextTextContent);
        textNode.select(restoreOffset, restoreOffset);
      }
    }
    function shouldResolveAncestor(resolvedElement, resolvedOffset, lastPoint) {
      const parent = resolvedElement.getParent();
      return lastPoint === null || parent === null || !parent.canBeEmpty() || parent !== lastPoint.getNode();
    }
    function internalResolveSelectionPoint(dom, offset, lastPoint, editor) {
      let resolvedOffset = offset;
      let resolvedNode;
      if (dom.nodeType === DOM_ELEMENT_TYPE) {
        let moveSelectionToEnd = false;
        const childNodes = dom.childNodes;
        const childNodesLength = childNodes.length;
        if (resolvedOffset === childNodesLength) {
          moveSelectionToEnd = true;
          resolvedOffset = childNodesLength - 1;
        }
        let childDOM = childNodes[resolvedOffset];
        let hasBlockCursor = false;
        if (childDOM === editor._blockCursorElement) {
          childDOM = childNodes[resolvedOffset + 1];
          hasBlockCursor = true;
        } else if (editor._blockCursorElement !== null) {
          resolvedOffset--;
        }
        resolvedNode = getNodeFromDOM(childDOM);
        if ($isTextNode(resolvedNode)) {
          resolvedOffset = getTextNodeOffset(resolvedNode, moveSelectionToEnd);
        } else {
          let resolvedElement = getNodeFromDOM(dom);
          if (resolvedElement === null) {
            return null;
          }
          if ($isElementNode(resolvedElement)) {
            let child = resolvedElement.getChildAtIndex(resolvedOffset);
            if ($isElementNode(child) && shouldResolveAncestor(child, resolvedOffset, lastPoint)) {
              const descendant = moveSelectionToEnd ? child.getLastDescendant() : child.getFirstDescendant();
              if (descendant === null) {
                resolvedElement = child;
                resolvedOffset = 0;
              } else {
                child = descendant;
                resolvedElement = $isElementNode(child) ? child : child.getParentOrThrow();
              }
            }
            if ($isTextNode(child)) {
              resolvedNode = child;
              resolvedElement = null;
              resolvedOffset = getTextNodeOffset(child, moveSelectionToEnd);
            } else if (child !== resolvedElement && moveSelectionToEnd && !hasBlockCursor) {
              resolvedOffset++;
            }
          } else {
            const index = resolvedElement.getIndexWithinParent();
            if (offset === 0 && $isDecoratorNode(resolvedElement) && getNodeFromDOM(dom) === resolvedElement) {
              resolvedOffset = index;
            } else {
              resolvedOffset = index + 1;
            }
            resolvedElement = resolvedElement.getParentOrThrow();
          }
          if ($isElementNode(resolvedElement)) {
            return $createPoint(resolvedElement.__key, resolvedOffset, "element");
          }
        }
      } else {
        resolvedNode = getNodeFromDOM(dom);
      }
      if (!$isTextNode(resolvedNode)) {
        return null;
      }
      return $createPoint(resolvedNode.__key, resolvedOffset, "text");
    }
    function resolveSelectionPointOnBoundary(point, isBackward, isCollapsed) {
      const offset = point.offset;
      const node = point.getNode();
      if (offset === 0) {
        const prevSibling = node.getPreviousSibling();
        const parent = node.getParent();
        if (!isBackward) {
          if ($isElementNode(prevSibling) && !isCollapsed && prevSibling.isInline()) {
            point.key = prevSibling.__key;
            point.offset = prevSibling.getChildrenSize();
            point.type = "element";
          } else if ($isTextNode(prevSibling)) {
            point.key = prevSibling.__key;
            point.offset = prevSibling.getTextContent().length;
          }
        } else if (
          (isCollapsed || !isBackward) &&
          prevSibling === null &&
          $isElementNode(parent) &&
          parent.isInline()
        ) {
          const parentSibling = parent.getPreviousSibling();
          if ($isTextNode(parentSibling)) {
            point.key = parentSibling.__key;
            point.offset = parentSibling.getTextContent().length;
          }
        }
      } else if (offset === node.getTextContent().length) {
        const nextSibling = node.getNextSibling();
        const parent = node.getParent();
        if (isBackward && $isElementNode(nextSibling) && nextSibling.isInline()) {
          point.key = nextSibling.__key;
          point.offset = 0;
          point.type = "element";
        } else if (
          (isCollapsed || isBackward) &&
          nextSibling === null &&
          $isElementNode(parent) &&
          parent.isInline() &&
          !parent.canInsertTextAfter()
        ) {
          const parentSibling = parent.getNextSibling();
          if ($isTextNode(parentSibling)) {
            point.key = parentSibling.__key;
            point.offset = 0;
          }
        }
      }
    }
    function normalizeSelectionPointsForBoundaries(anchor, focus, lastSelection) {
      if (anchor.type === "text" && focus.type === "text") {
        const isBackward = anchor.isBefore(focus);
        const isCollapsed = anchor.is(focus);
        resolveSelectionPointOnBoundary(anchor, isBackward, isCollapsed);
        resolveSelectionPointOnBoundary(focus, !isBackward, isCollapsed);
        if (isCollapsed) {
          focus.key = anchor.key;
          focus.offset = anchor.offset;
          focus.type = anchor.type;
        }
        const editor = getActiveEditor();
        if (editor.isComposing() && editor._compositionKey !== anchor.key && $isRangeSelection(lastSelection)) {
          const lastAnchor = lastSelection.anchor;
          const lastFocus = lastSelection.focus;
          $setPointValues(anchor, lastAnchor.key, lastAnchor.offset, lastAnchor.type);
          $setPointValues(focus, lastFocus.key, lastFocus.offset, lastFocus.type);
        }
      }
    }
    function internalResolveSelectionPoints(anchorDOM, anchorOffset, focusDOM, focusOffset, editor, lastSelection) {
      if (anchorDOM === null || focusDOM === null || !isSelectionWithinEditor(editor, anchorDOM, focusDOM)) {
        return null;
      }
      const resolvedAnchorPoint = internalResolveSelectionPoint(
        anchorDOM,
        anchorOffset,
        $isRangeSelection(lastSelection) ? lastSelection.anchor : null,
        editor,
      );
      if (resolvedAnchorPoint === null) {
        return null;
      }
      const resolvedFocusPoint = internalResolveSelectionPoint(
        focusDOM,
        focusOffset,
        $isRangeSelection(lastSelection) ? lastSelection.focus : null,
        editor,
      );
      if (resolvedFocusPoint === null) {
        return null;
      }
      if (resolvedAnchorPoint.type === "element" && resolvedFocusPoint.type === "element") {
        const anchorNode = getNodeFromDOM(anchorDOM);
        const focusNode = getNodeFromDOM(focusDOM);
        if ($isDecoratorNode(anchorNode) && $isDecoratorNode(focusNode)) {
          return null;
        }
      }
      normalizeSelectionPointsForBoundaries(resolvedAnchorPoint, resolvedFocusPoint, lastSelection);
      return [resolvedAnchorPoint, resolvedFocusPoint];
    }
    function $isBlockElementNode(node) {
      return $isElementNode(node) && !node.isInline();
    }
    function internalMakeRangeSelection(anchorKey, anchorOffset, focusKey, focusOffset, anchorType, focusType) {
      const editorState = getActiveEditorState();
      const selection = new RangeSelection(
        $createPoint(anchorKey, anchorOffset, anchorType),
        $createPoint(focusKey, focusOffset, focusType),
        0,
        "",
      );
      selection.dirty = true;
      editorState._selection = selection;
      return selection;
    }
    function $createRangeSelection() {
      const anchor = $createPoint("root", 0, "element");
      const focus = $createPoint("root", 0, "element");
      return new RangeSelection(anchor, focus, 0, "");
    }
    function $createNodeSelection() {
      return new NodeSelection(/* @__PURE__ */ new Set());
    }
    function internalCreateSelection(editor) {
      const currentEditorState = editor.getEditorState();
      const lastSelection = currentEditorState._selection;
      const domSelection = getDOMSelection(editor._window);
      if ($isRangeSelection(lastSelection) || lastSelection == null) {
        return internalCreateRangeSelection(lastSelection, domSelection, editor, null);
      }
      return lastSelection.clone();
    }
    function internalCreateRangeSelection(lastSelection, domSelection, editor, event) {
      const windowObj = editor._window;
      if (windowObj === null) {
        return null;
      }
      const windowEvent = event || windowObj.event;
      const eventType = windowEvent ? windowEvent.type : void 0;
      const isSelectionChange = eventType === "selectionchange";
      const useDOMSelection =
        !getIsProcessingMutations() &&
        (isSelectionChange ||
          eventType === "beforeinput" ||
          eventType === "compositionstart" ||
          eventType === "compositionend" ||
          (eventType === "click" && windowEvent && windowEvent.detail === 3) ||
          eventType === "drop" ||
          eventType === void 0);
      let anchorDOM;
      let focusDOM;
      let anchorOffset;
      let focusOffset;
      if (!$isRangeSelection(lastSelection) || useDOMSelection) {
        if (domSelection === null) {
          return null;
        }
        anchorDOM = domSelection.anchorNode;
        focusDOM = domSelection.focusNode;
        anchorOffset = domSelection.anchorOffset;
        focusOffset = domSelection.focusOffset;
        if (
          isSelectionChange &&
          $isRangeSelection(lastSelection) &&
          !isSelectionWithinEditor(editor, anchorDOM, focusDOM)
        ) {
          return lastSelection.clone();
        }
      } else {
        return lastSelection.clone();
      }
      const resolvedSelectionPoints = internalResolveSelectionPoints(
        anchorDOM,
        anchorOffset,
        focusDOM,
        focusOffset,
        editor,
        lastSelection,
      );
      if (resolvedSelectionPoints === null) {
        return null;
      }
      const [resolvedAnchorPoint, resolvedFocusPoint] = resolvedSelectionPoints;
      return new RangeSelection(
        resolvedAnchorPoint,
        resolvedFocusPoint,
        !$isRangeSelection(lastSelection) ? 0 : lastSelection.format,
        !$isRangeSelection(lastSelection) ? "" : lastSelection.style,
      );
    }
    function $getSelection() {
      const editorState = getActiveEditorState();
      return editorState._selection;
    }
    function $getPreviousSelection() {
      const editor = getActiveEditor();
      return editor._editorState._selection;
    }
    function $updateElementSelectionOnCreateDeleteNode(selection, parentNode, nodeOffset, times = 1) {
      const anchor = selection.anchor;
      const focus = selection.focus;
      const anchorNode = anchor.getNode();
      const focusNode = focus.getNode();
      if (!parentNode.is(anchorNode) && !parentNode.is(focusNode)) {
        return;
      }
      const parentKey = parentNode.__key;
      if (selection.isCollapsed()) {
        const selectionOffset = anchor.offset;
        if ((nodeOffset <= selectionOffset && times > 0) || (nodeOffset < selectionOffset && times < 0)) {
          const newSelectionOffset = Math.max(0, selectionOffset + times);
          anchor.set(parentKey, newSelectionOffset, "element");
          focus.set(parentKey, newSelectionOffset, "element");
          $updateSelectionResolveTextNodes(selection);
        }
      } else {
        const isBackward = selection.isBackward();
        const firstPoint = isBackward ? focus : anchor;
        const firstPointNode = firstPoint.getNode();
        const lastPoint = isBackward ? anchor : focus;
        const lastPointNode = lastPoint.getNode();
        if (parentNode.is(firstPointNode)) {
          const firstPointOffset = firstPoint.offset;
          if ((nodeOffset <= firstPointOffset && times > 0) || (nodeOffset < firstPointOffset && times < 0)) {
            firstPoint.set(parentKey, Math.max(0, firstPointOffset + times), "element");
          }
        }
        if (parentNode.is(lastPointNode)) {
          const lastPointOffset = lastPoint.offset;
          if ((nodeOffset <= lastPointOffset && times > 0) || (nodeOffset < lastPointOffset && times < 0)) {
            lastPoint.set(parentKey, Math.max(0, lastPointOffset + times), "element");
          }
        }
      }
      $updateSelectionResolveTextNodes(selection);
    }
    function $updateSelectionResolveTextNodes(selection) {
      const anchor = selection.anchor;
      const anchorOffset = anchor.offset;
      const focus = selection.focus;
      const focusOffset = focus.offset;
      const anchorNode = anchor.getNode();
      const focusNode = focus.getNode();
      if (selection.isCollapsed()) {
        if (!$isElementNode(anchorNode)) {
          return;
        }
        const childSize = anchorNode.getChildrenSize();
        const anchorOffsetAtEnd = anchorOffset >= childSize;
        const child = anchorOffsetAtEnd
          ? anchorNode.getChildAtIndex(childSize - 1)
          : anchorNode.getChildAtIndex(anchorOffset);
        if ($isTextNode(child)) {
          let newOffset = 0;
          if (anchorOffsetAtEnd) {
            newOffset = child.getTextContentSize();
          }
          anchor.set(child.__key, newOffset, "text");
          focus.set(child.__key, newOffset, "text");
        }
        return;
      }
      if ($isElementNode(anchorNode)) {
        const childSize = anchorNode.getChildrenSize();
        const anchorOffsetAtEnd = anchorOffset >= childSize;
        const child = anchorOffsetAtEnd
          ? anchorNode.getChildAtIndex(childSize - 1)
          : anchorNode.getChildAtIndex(anchorOffset);
        if ($isTextNode(child)) {
          let newOffset = 0;
          if (anchorOffsetAtEnd) {
            newOffset = child.getTextContentSize();
          }
          anchor.set(child.__key, newOffset, "text");
        }
      }
      if ($isElementNode(focusNode)) {
        const childSize = focusNode.getChildrenSize();
        const focusOffsetAtEnd = focusOffset >= childSize;
        const child = focusOffsetAtEnd
          ? focusNode.getChildAtIndex(childSize - 1)
          : focusNode.getChildAtIndex(focusOffset);
        if ($isTextNode(child)) {
          let newOffset = 0;
          if (focusOffsetAtEnd) {
            newOffset = child.getTextContentSize();
          }
          focus.set(child.__key, newOffset, "text");
        }
      }
    }
    function applySelectionTransforms(nextEditorState, editor) {
      const prevEditorState = editor.getEditorState();
      const prevSelection = prevEditorState._selection;
      const nextSelection = nextEditorState._selection;
      if ($isRangeSelection(nextSelection)) {
        const anchor = nextSelection.anchor;
        const focus = nextSelection.focus;
        let anchorNode;
        if (anchor.type === "text") {
          anchorNode = anchor.getNode();
          anchorNode.selectionTransform(prevSelection, nextSelection);
        }
        if (focus.type === "text") {
          const focusNode = focus.getNode();
          if (anchorNode !== focusNode) {
            focusNode.selectionTransform(prevSelection, nextSelection);
          }
        }
      }
    }
    function moveSelectionPointToSibling(point, node, parent, prevSibling, nextSibling) {
      let siblingKey = null;
      let offset = 0;
      let type = null;
      if (prevSibling !== null) {
        siblingKey = prevSibling.__key;
        if ($isTextNode(prevSibling)) {
          offset = prevSibling.getTextContentSize();
          type = "text";
        } else if ($isElementNode(prevSibling)) {
          offset = prevSibling.getChildrenSize();
          type = "element";
        }
      } else {
        if (nextSibling !== null) {
          siblingKey = nextSibling.__key;
          if ($isTextNode(nextSibling)) {
            type = "text";
          } else if ($isElementNode(nextSibling)) {
            type = "element";
          }
        }
      }
      if (siblingKey !== null && type !== null) {
        point.set(siblingKey, offset, type);
      } else {
        offset = node.getIndexWithinParent();
        if (offset === -1) {
          offset = parent.getChildrenSize();
        }
        point.set(parent.__key, offset, "element");
      }
    }
    function adjustPointOffsetForMergedSibling(point, isBefore, key, target, textLength) {
      if (point.type === "text") {
        point.key = key;
        if (!isBefore) {
          point.offset += textLength;
        }
      } else if (point.offset > target.getIndexWithinParent()) {
        point.offset -= 1;
      }
    }
    function updateDOMSelection(prevSelection, nextSelection, editor, domSelection, tags, rootElement, nodeCount) {
      const anchorDOMNode = domSelection.anchorNode;
      const focusDOMNode = domSelection.focusNode;
      const anchorOffset = domSelection.anchorOffset;
      const focusOffset = domSelection.focusOffset;
      const activeElement = document.activeElement;
      if (
        (tags.has("collaboration") && activeElement !== rootElement) ||
        (activeElement !== null && isSelectionCapturedInDecoratorInput(activeElement))
      ) {
        return;
      }
      if (!$isRangeSelection(nextSelection)) {
        if (prevSelection !== null && isSelectionWithinEditor(editor, anchorDOMNode, focusDOMNode)) {
          domSelection.removeAllRanges();
        }
        return;
      }
      const anchor = nextSelection.anchor;
      const focus = nextSelection.focus;
      const anchorKey = anchor.key;
      const focusKey = focus.key;
      const anchorDOM = getElementByKeyOrThrow(editor, anchorKey);
      const focusDOM = getElementByKeyOrThrow(editor, focusKey);
      const nextAnchorOffset = anchor.offset;
      const nextFocusOffset = focus.offset;
      const nextFormat = nextSelection.format;
      const nextStyle = nextSelection.style;
      const isCollapsed = nextSelection.isCollapsed();
      let nextAnchorNode = anchorDOM;
      let nextFocusNode = focusDOM;
      let anchorFormatOrStyleChanged = false;
      if (anchor.type === "text") {
        nextAnchorNode = getDOMTextNode(anchorDOM);
        const anchorNode = anchor.getNode();
        anchorFormatOrStyleChanged = anchorNode.getFormat() !== nextFormat || anchorNode.getStyle() !== nextStyle;
      } else if ($isRangeSelection(prevSelection) && prevSelection.anchor.type === "text") {
        anchorFormatOrStyleChanged = true;
      }
      if (focus.type === "text") {
        nextFocusNode = getDOMTextNode(focusDOM);
      }
      if (nextAnchorNode === null || nextFocusNode === null) {
        return;
      }
      if (
        isCollapsed &&
        (prevSelection === null ||
          anchorFormatOrStyleChanged ||
          ($isRangeSelection(prevSelection) &&
            (prevSelection.format !== nextFormat || prevSelection.style !== nextStyle)))
      ) {
        markCollapsedSelectionFormat(nextFormat, nextStyle, nextAnchorOffset, anchorKey, performance.now());
      }
      if (
        anchorOffset === nextAnchorOffset &&
        focusOffset === nextFocusOffset &&
        anchorDOMNode === nextAnchorNode &&
        focusDOMNode === nextFocusNode && // Badly interpreted range selection when collapsed - #1482
        !(domSelection.type === "Range" && isCollapsed)
      ) {
        if (activeElement === null || !rootElement.contains(activeElement)) {
          rootElement.focus({
            preventScroll: true,
          });
        }
        if (anchor.type !== "element") {
          return;
        }
      }
      try {
        domSelection.setBaseAndExtent(nextAnchorNode, nextAnchorOffset, nextFocusNode, nextFocusOffset);
      } catch (error) {}
      if (
        !tags.has("skip-scroll-into-view") &&
        nextSelection.isCollapsed() &&
        rootElement !== null &&
        rootElement === document.activeElement
      ) {
        const selectionTarget =
          nextSelection instanceof RangeSelection && nextSelection.anchor.type === "element"
            ? nextAnchorNode.childNodes[nextAnchorOffset] || null
            : domSelection.rangeCount > 0
              ? domSelection.getRangeAt(0)
              : null;
        if (selectionTarget !== null) {
          let selectionRect;
          if (selectionTarget instanceof Text) {
            const range = document.createRange();
            range.selectNode(selectionTarget);
            selectionRect = range.getBoundingClientRect();
          } else {
            selectionRect = selectionTarget.getBoundingClientRect();
          }
          scrollIntoViewIfNeeded(editor, selectionRect, rootElement);
        }
      }
      markSelectionChangeFromDOMUpdate();
    }
    function $insertNodes(nodes) {
      let selection = $getSelection() || $getPreviousSelection();
      if (selection === null) {
        selection = $getRoot().selectEnd();
      }
      selection.insertNodes(nodes);
    }
    function $getTextContent() {
      const selection = $getSelection();
      if (selection === null) {
        return "";
      }
      return selection.getTextContent();
    }
    function DEPRECATED_$computeGridMap(grid, cellA, cellB) {
      const tableMap = [];
      let cellAValue = null;
      let cellBValue = null;
      function write(startRow, startColumn, cell) {
        const value = {
          cell,
          startColumn,
          startRow,
        };
        const rowSpan = cell.__rowSpan;
        const colSpan = cell.__colSpan;
        for (let i = 0; i < rowSpan; i++) {
          if (tableMap[startRow + i] === void 0) {
            tableMap[startRow + i] = [];
          }
          for (let j = 0; j < colSpan; j++) {
            tableMap[startRow + i][startColumn + j] = value;
          }
        }
        if (cellA.is(cell)) {
          cellAValue = value;
        }
        if (cellB.is(cell)) {
          cellBValue = value;
        }
      }
      function isEmpty(row, column) {
        return tableMap[row] === void 0 || tableMap[row][column] === void 0;
      }
      const gridChildren = grid.getChildren();
      for (let i = 0; i < gridChildren.length; i++) {
        const row = gridChildren[i];
        if (!DEPRECATED_$isGridRowNode(row)) {
          throw Error("Expected GridNode children to be GridRowNode");
        }
        const rowChildren = row.getChildren();
        let j = 0;
        for (const cell of rowChildren) {
          if (!DEPRECATED_$isGridCellNode(cell)) {
            throw Error("Expected GridRowNode children to be GridCellNode");
          }
          while (!isEmpty(i, j)) {
            j++;
          }
          write(i, j, cell);
          j += cell.__colSpan;
        }
      }
      if (!(cellAValue !== null)) {
        throw Error("Anchor not found in Grid");
      }
      if (!(cellBValue !== null)) {
        throw Error("Focus not found in Grid");
      }
      return [tableMap, cellAValue, cellBValue];
    }
    function DEPRECATED_$getNodeTriplet(source) {
      let cell;
      if (source instanceof DEPRECATED_GridCellNode) {
        cell = source;
      } else if (source instanceof LexicalNode) {
        const cell_ = $findMatchingParent(source, DEPRECATED_$isGridCellNode);
        if (!DEPRECATED_$isGridCellNode(cell_)) {
          throw Error("Expected to find a parent GridCellNode");
        }
        cell = cell_;
      } else {
        const cell_ = $findMatchingParent(source.getNode(), DEPRECATED_$isGridCellNode);
        if (!DEPRECATED_$isGridCellNode(cell_)) {
          throw Error("Expected to find a parent GridCellNode");
        }
        cell = cell_;
      }
      const row = cell.getParent();
      if (!DEPRECATED_$isGridRowNode(row)) {
        throw Error("Expected GridCellNode to have a parent GridRowNode");
      }
      const grid = row.getParent();
      if (!DEPRECATED_$isGridNode(grid)) {
        throw Error("Expected GridRowNode to have a parent GridNode");
      }
      return [cell, row, grid];
    }
    function removeTextAndSplitBlock(selection) {
      if (!selection.isCollapsed()) {
        selection.removeText();
      }
      const anchor = selection.anchor;
      let node = anchor.getNode();
      let offset = anchor.offset;
      while (!INTERNAL_$isBlock(node)) {
        [node, offset] = splitNodeAtPoint(node, offset);
      }
      return offset;
    }
    function splitNodeAtPoint(node, offset) {
      const parent = node.getParent();
      if (!parent) {
        const paragraph = $createParagraphNode();
        $getRoot().append(paragraph);
        paragraph.select();
        return [$getRoot(), 0];
      }
      if ($isTextNode(node)) {
        const split = node.splitText(offset);
        if (split.length === 0) {
          return [parent, node.getIndexWithinParent()];
        }
        const x = offset === 0 ? 0 : 1;
        const index = split[0].getIndexWithinParent() + x;
        return [parent, index];
      }
      if (!$isElementNode(node) || offset === 0) {
        return [parent, node.getIndexWithinParent()];
      }
      const firstToAppend = node.getChildAtIndex(offset);
      if (firstToAppend) {
        const insertPoint = new RangeSelection(
          $createPoint(node.__key, offset, "element"),
          $createPoint(node.__key, offset, "element"),
          0,
          "",
        );
        const newElement = node.insertNewAfter(insertPoint);
        if (newElement) {
          newElement.append(firstToAppend, ...firstToAppend.getNextSiblings());
        }
      }
      return [parent, node.getIndexWithinParent() + 1];
    }
    function $wrapInlineNodes(nodes) {
      const virtualRoot = $createParagraphNode();
      let currentBlock = null;
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        const isLineBreakNode = $isLineBreakNode(node);
        if (
          isLineBreakNode ||
          ($isDecoratorNode(node) && node.isInline()) ||
          ($isElementNode(node) && node.isInline()) ||
          $isTextNode(node) ||
          node.isParentRequired()
        ) {
          if (currentBlock === null) {
            currentBlock = node.createParentElementNode();
            virtualRoot.append(currentBlock);
            if (isLineBreakNode) {
              continue;
            }
          }
          if (currentBlock !== null) {
            currentBlock.append(node);
          }
        } else {
          virtualRoot.append(node);
          currentBlock = null;
        }
      }
      return virtualRoot;
    }
    let activeEditorState = null;
    let activeEditor = null;
    let isReadOnlyMode = false;
    let isAttemptingToRecoverFromReconcilerError = false;
    let infiniteTransformCount = 0;
    const observerOptions = {
      characterData: true,
      childList: true,
      subtree: true,
    };
    function isCurrentlyReadOnlyMode() {
      return isReadOnlyMode || activeEditorState?._readOnly;
    }
    function errorOnReadOnly() {
      if (isReadOnlyMode) {
        throw Error("Cannot use method in read-only mode.");
      }
    }
    function errorOnInfiniteTransforms() {
      if (infiniteTransformCount > 99) {
        throw Error(
          "One or more transforms are endlessly triggering additional transforms. May have encountered infinite recursion caused by transforms that have their preconditions too lose and/or conflict with each other.",
        );
      }
    }
    function getActiveEditorState() {
      if (activeEditorState === null) {
        throw Error(
          "Unable to find an active editor state. State helpers or node methods can only be used synchronously during the callback of editor.update() or editorState.read().",
        );
      }
      return activeEditorState;
    }
    function getActiveEditor() {
      if (activeEditor === null) {
        throw Error(
          "Unable to find an active editor. This method can only be used synchronously during the callback of editor.update().",
        );
      }
      return activeEditor;
    }
    function internalGetActiveEditor() {
      return activeEditor;
    }
    function $applyTransforms(editor, node, transformsCache) {
      const type = node.__type;
      const registeredNode = getRegisteredNodeOrThrow(editor, type);
      let transformsArr = transformsCache.get(type);
      if (transformsArr === void 0) {
        transformsArr = Array.from(registeredNode.transforms);
        transformsCache.set(type, transformsArr);
      }
      const transformsArrLength = transformsArr.length;
      for (let i = 0; i < transformsArrLength; i++) {
        transformsArr[i](node);
        if (!node.isAttached()) {
          break;
        }
      }
    }
    function $isNodeValidForTransform(node, compositionKey) {
      return (
        node !== void 0 && // We don't want to transform nodes being composed
        node.__key !== compositionKey &&
        node.isAttached()
      );
    }
    function $normalizeAllDirtyTextNodes(editorState, editor) {
      const dirtyLeaves = editor._dirtyLeaves;
      const nodeMap = editorState._nodeMap;
      for (const nodeKey of dirtyLeaves) {
        const node = nodeMap.get(nodeKey);
        if ($isTextNode(node) && node.isAttached() && node.isSimpleText() && !node.isUnmergeable()) {
          $normalizeTextNode(node);
        }
      }
    }
    function $applyAllTransforms(editorState, editor) {
      const dirtyLeaves = editor._dirtyLeaves;
      const dirtyElements = editor._dirtyElements;
      const nodeMap = editorState._nodeMap;
      const compositionKey = $getCompositionKey();
      const transformsCache = /* @__PURE__ */ new Map();
      let untransformedDirtyLeaves = dirtyLeaves;
      let untransformedDirtyLeavesLength = untransformedDirtyLeaves.size;
      let untransformedDirtyElements = dirtyElements;
      let untransformedDirtyElementsLength = untransformedDirtyElements.size;
      while (untransformedDirtyLeavesLength > 0 || untransformedDirtyElementsLength > 0) {
        if (untransformedDirtyLeavesLength > 0) {
          editor._dirtyLeaves = /* @__PURE__ */ new Set();
          for (const nodeKey of untransformedDirtyLeaves) {
            const node = nodeMap.get(nodeKey);
            if ($isTextNode(node) && node.isAttached() && node.isSimpleText() && !node.isUnmergeable()) {
              $normalizeTextNode(node);
            }
            if (node !== void 0 && $isNodeValidForTransform(node, compositionKey)) {
              $applyTransforms(editor, node, transformsCache);
            }
            dirtyLeaves.add(nodeKey);
          }
          untransformedDirtyLeaves = editor._dirtyLeaves;
          untransformedDirtyLeavesLength = untransformedDirtyLeaves.size;
          if (untransformedDirtyLeavesLength > 0) {
            infiniteTransformCount++;
            continue;
          }
        }
        editor._dirtyLeaves = /* @__PURE__ */ new Set();
        editor._dirtyElements = /* @__PURE__ */ new Map();
        for (const currentUntransformedDirtyElement of untransformedDirtyElements) {
          const nodeKey = currentUntransformedDirtyElement[0];
          const intentionallyMarkedAsDirty = currentUntransformedDirtyElement[1];
          if (nodeKey !== "root" && !intentionallyMarkedAsDirty) {
            continue;
          }
          const node = nodeMap.get(nodeKey);
          if (node !== void 0 && $isNodeValidForTransform(node, compositionKey)) {
            $applyTransforms(editor, node, transformsCache);
          }
          dirtyElements.set(nodeKey, intentionallyMarkedAsDirty);
        }
        untransformedDirtyLeaves = editor._dirtyLeaves;
        untransformedDirtyLeavesLength = untransformedDirtyLeaves.size;
        untransformedDirtyElements = editor._dirtyElements;
        untransformedDirtyElementsLength = untransformedDirtyElements.size;
        infiniteTransformCount++;
      }
      editor._dirtyLeaves = dirtyLeaves;
      editor._dirtyElements = dirtyElements;
    }
    function $parseSerializedNode(serializedNode) {
      const internalSerializedNode = serializedNode;
      return $parseSerializedNodeImpl(internalSerializedNode, getActiveEditor()._nodes);
    }
    function $parseSerializedNodeImpl(serializedNode, registeredNodes) {
      const type = serializedNode.type;
      const registeredNode = registeredNodes.get(type);
      if (registeredNode === void 0) {
        throw Error(`parseEditorState: type "${type}" + not found`);
      }
      const nodeClass = registeredNode.klass;
      if (serializedNode.type !== nodeClass.getType()) {
        throw Error(`LexicalNode: Node ${nodeClass.name} does not implement .importJSON().`);
      }
      const node = nodeClass.importJSON(serializedNode);
      const children = serializedNode.children;
      if ($isElementNode(node) && Array.isArray(children)) {
        for (let i = 0; i < children.length; i++) {
          const serializedJSONChildNode = children[i];
          const childNode = $parseSerializedNodeImpl(serializedJSONChildNode, registeredNodes);
          node.append(childNode);
        }
      }
      return node;
    }
    function parseEditorState(serializedEditorState, editor, updateFn) {
      const editorState = createEmptyEditorState();
      const previousActiveEditorState = activeEditorState;
      const previousReadOnlyMode = isReadOnlyMode;
      const previousActiveEditor = activeEditor;
      const previousDirtyElements = editor._dirtyElements;
      const previousDirtyLeaves = editor._dirtyLeaves;
      const previousCloneNotNeeded = editor._cloneNotNeeded;
      const previousDirtyType = editor._dirtyType;
      editor._dirtyElements = /* @__PURE__ */ new Map();
      editor._dirtyLeaves = /* @__PURE__ */ new Set();
      editor._cloneNotNeeded = /* @__PURE__ */ new Set();
      editor._dirtyType = 0;
      activeEditorState = editorState;
      isReadOnlyMode = false;
      activeEditor = editor;
      try {
        const registeredNodes = editor._nodes;
        const serializedNode = serializedEditorState.root;
        $parseSerializedNodeImpl(serializedNode, registeredNodes);
        if (updateFn) {
          updateFn();
        }
        editorState._readOnly = true;
        handleDEVOnlyPendingUpdateGuarantees(editorState);
      } catch (error) {
        if (error instanceof Error) {
          editor._onError(error);
        }
      } finally {
        editor._dirtyElements = previousDirtyElements;
        editor._dirtyLeaves = previousDirtyLeaves;
        editor._cloneNotNeeded = previousCloneNotNeeded;
        editor._dirtyType = previousDirtyType;
        activeEditorState = previousActiveEditorState;
        isReadOnlyMode = previousReadOnlyMode;
        activeEditor = previousActiveEditor;
      }
      return editorState;
    }
    function readEditorState(editorState, callbackFn) {
      const previousActiveEditorState = activeEditorState;
      const previousReadOnlyMode = isReadOnlyMode;
      const previousActiveEditor = activeEditor;
      activeEditorState = editorState;
      isReadOnlyMode = true;
      activeEditor = null;
      try {
        return callbackFn();
      } finally {
        activeEditorState = previousActiveEditorState;
        isReadOnlyMode = previousReadOnlyMode;
        activeEditor = previousActiveEditor;
      }
    }
    function handleDEVOnlyPendingUpdateGuarantees(pendingEditorState) {
      const nodeMap = pendingEditorState._nodeMap;
      nodeMap.set = () => {
        throw new Error("Cannot call set() on a frozen Lexical node map");
      };
      nodeMap.clear = () => {
        throw new Error("Cannot call clear() on a frozen Lexical node map");
      };
      nodeMap.delete = () => {
        throw new Error("Cannot call delete() on a frozen Lexical node map");
      };
    }
    function commitPendingUpdates(editor, recoveryEditorState) {
      const pendingEditorState = editor._pendingEditorState;
      const rootElement = editor._rootElement;
      const shouldSkipDOM = editor._headless || rootElement === null;
      if (pendingEditorState === null) {
        return;
      }
      const currentEditorState = editor._editorState;
      const currentSelection = currentEditorState._selection;
      const pendingSelection = pendingEditorState._selection;
      const needsUpdate = editor._dirtyType !== NO_DIRTY_NODES;
      const previousActiveEditorState = activeEditorState;
      const previousReadOnlyMode = isReadOnlyMode;
      const previousActiveEditor = activeEditor;
      const previouslyUpdating = editor._updating;
      const observer = editor._observer;
      let mutatedNodes2 = null;
      editor._pendingEditorState = null;
      editor._editorState = pendingEditorState;
      if (!shouldSkipDOM && needsUpdate && observer !== null) {
        activeEditor = editor;
        activeEditorState = pendingEditorState;
        isReadOnlyMode = false;
        editor._updating = true;
        try {
          const dirtyType = editor._dirtyType;
          const dirtyElements2 = editor._dirtyElements;
          const dirtyLeaves2 = editor._dirtyLeaves;
          observer.disconnect();
          mutatedNodes2 = reconcileRoot(
            currentEditorState,
            pendingEditorState,
            editor,
            dirtyType,
            dirtyElements2,
            dirtyLeaves2,
          );
        } catch (error) {
          if (error instanceof Error) {
            editor._onError(error);
          }
          if (!isAttemptingToRecoverFromReconcilerError) {
            resetEditor(editor, null, rootElement, pendingEditorState);
            initMutationObserver(editor);
            editor._dirtyType = FULL_RECONCILE;
            isAttemptingToRecoverFromReconcilerError = true;
            commitPendingUpdates(editor, currentEditorState);
            isAttemptingToRecoverFromReconcilerError = false;
          } else {
            throw error;
          }
          return;
        } finally {
          observer.observe(rootElement, observerOptions);
          editor._updating = previouslyUpdating;
          activeEditorState = previousActiveEditorState;
          isReadOnlyMode = previousReadOnlyMode;
          activeEditor = previousActiveEditor;
        }
      }
      if (!pendingEditorState._readOnly) {
        pendingEditorState._readOnly = true;
        handleDEVOnlyPendingUpdateGuarantees(pendingEditorState);
        if ($isRangeSelection(pendingSelection)) {
          Object.freeze(pendingSelection.anchor);
          Object.freeze(pendingSelection.focus);
        }
        Object.freeze(pendingSelection);
      }
      const dirtyLeaves = editor._dirtyLeaves;
      const dirtyElements = editor._dirtyElements;
      const normalizedNodes = editor._normalizedNodes;
      const tags = editor._updateTags;
      const deferred = editor._deferred;
      if (needsUpdate) {
        editor._dirtyType = NO_DIRTY_NODES;
        editor._cloneNotNeeded.clear();
        editor._dirtyLeaves = /* @__PURE__ */ new Set();
        editor._dirtyElements = /* @__PURE__ */ new Map();
        editor._normalizedNodes = /* @__PURE__ */ new Set();
        editor._updateTags = /* @__PURE__ */ new Set();
      }
      $garbageCollectDetachedDecorators(editor, pendingEditorState);
      const domSelection = shouldSkipDOM ? null : getDOMSelection(editor._window);
      if (
        editor._editable && // domSelection will be null in headless
        domSelection !== null &&
        (needsUpdate || pendingSelection === null || pendingSelection.dirty)
      ) {
        activeEditor = editor;
        activeEditorState = pendingEditorState;
        try {
          if (observer !== null) {
            observer.disconnect();
          }
          if (needsUpdate || pendingSelection === null || pendingSelection.dirty) {
            const blockCursorElement = editor._blockCursorElement;
            if (blockCursorElement !== null) {
              removeDOMBlockCursorElement(blockCursorElement, editor, rootElement);
            }
            updateDOMSelection(currentSelection, pendingSelection, editor, domSelection, tags, rootElement);
          }
          updateDOMBlockCursorElement(editor, rootElement, pendingSelection);
          if (observer !== null) {
            observer.observe(rootElement, observerOptions);
          }
        } finally {
          activeEditor = previousActiveEditor;
          activeEditorState = previousActiveEditorState;
        }
      }
      if (mutatedNodes2 !== null) {
        triggerMutationListeners(editor, mutatedNodes2, tags, dirtyLeaves, currentEditorState);
      }
      if (
        !$isRangeSelection(pendingSelection) &&
        pendingSelection !== null &&
        (currentSelection === null || !currentSelection.is(pendingSelection))
      ) {
        editor.dispatchCommand(SELECTION_CHANGE_COMMAND, void 0);
      }
      const pendingDecorators = editor._pendingDecorators;
      if (pendingDecorators !== null) {
        editor._decorators = pendingDecorators;
        editor._pendingDecorators = null;
        triggerListeners("decorator", editor, true, pendingDecorators);
      }
      triggerTextContentListeners(editor, recoveryEditorState || currentEditorState, pendingEditorState);
      triggerListeners("update", editor, true, {
        dirtyElements,
        dirtyLeaves,
        editorState: pendingEditorState,
        normalizedNodes,
        prevEditorState: recoveryEditorState || currentEditorState,
        tags,
      });
      triggerDeferredUpdateCallbacks(editor, deferred);
      triggerEnqueuedUpdates(editor);
    }
    function triggerTextContentListeners(editor, currentEditorState, pendingEditorState) {
      const currentTextContent = getEditorStateTextContent(currentEditorState);
      const latestTextContent = getEditorStateTextContent(pendingEditorState);
      if (currentTextContent !== latestTextContent) {
        triggerListeners("textcontent", editor, true, latestTextContent);
      }
    }
    function triggerMutationListeners(editor, mutatedNodes2, updateTags, dirtyLeaves, prevEditorState) {
      const listeners = Array.from(editor._listeners.mutation);
      const listenersLength = listeners.length;
      for (let i = 0; i < listenersLength; i++) {
        const [listener, klass] = listeners[i];
        const mutatedNodesByType = mutatedNodes2.get(klass);
        if (mutatedNodesByType !== void 0) {
          listener(mutatedNodesByType, {
            dirtyLeaves,
            prevEditorState,
            updateTags,
          });
        }
      }
    }
    function triggerListeners(type, editor, isCurrentlyEnqueuingUpdates, ...payload) {
      const previouslyUpdating = editor._updating;
      editor._updating = isCurrentlyEnqueuingUpdates;
      try {
        const listeners = Array.from(editor._listeners[type]);
        for (let i = 0; i < listeners.length; i++) {
          listeners[i].apply(null, payload);
        }
      } finally {
        editor._updating = previouslyUpdating;
      }
    }
    function triggerCommandListeners(editor, type, payload) {
      if (editor._updating === false || activeEditor !== editor) {
        let returnVal = false;
        editor.update(() => {
          returnVal = triggerCommandListeners(editor, type, payload);
        });
        return returnVal;
      }
      const editors = getEditorsToPropagate(editor);
      for (let i = 4; i >= 0; i--) {
        for (let e = 0; e < editors.length; e++) {
          const currentEditor = editors[e];
          const commandListeners = currentEditor._commands;
          const listenerInPriorityOrder = commandListeners.get(type);
          if (listenerInPriorityOrder !== void 0) {
            const listenersSet = listenerInPriorityOrder[i];
            if (listenersSet !== void 0) {
              const listeners = Array.from(listenersSet);
              const listenersLength = listeners.length;
              for (let j = 0; j < listenersLength; j++) {
                if (listeners[j](payload, editor) === true) {
                  return true;
                }
              }
            }
          }
        }
      }
      return false;
    }
    function triggerEnqueuedUpdates(editor) {
      const queuedUpdates = editor._updates;
      if (queuedUpdates.length !== 0) {
        const queuedUpdate = queuedUpdates.shift();
        if (queuedUpdate) {
          const [updateFn, options] = queuedUpdate;
          beginUpdate(editor, updateFn, options);
        }
      }
    }
    function triggerDeferredUpdateCallbacks(editor, deferred) {
      editor._deferred = [];
      if (deferred.length !== 0) {
        const previouslyUpdating = editor._updating;
        editor._updating = true;
        try {
          for (let i = 0; i < deferred.length; i++) {
            deferred[i]();
          }
        } finally {
          editor._updating = previouslyUpdating;
        }
      }
    }
    function processNestedUpdates(editor, initialSkipTransforms) {
      const queuedUpdates = editor._updates;
      let skipTransforms = initialSkipTransforms || false;
      while (queuedUpdates.length !== 0) {
        const queuedUpdate = queuedUpdates.shift();
        if (queuedUpdate) {
          const [nextUpdateFn, options] = queuedUpdate;
          let onUpdate;
          let tag;
          if (options !== void 0) {
            onUpdate = options.onUpdate;
            tag = options.tag;
            if (options.skipTransforms) {
              skipTransforms = true;
            }
            if (onUpdate) {
              editor._deferred.push(onUpdate);
            }
            if (tag) {
              editor._updateTags.add(tag);
            }
          }
          nextUpdateFn();
        }
      }
      return skipTransforms;
    }
    function beginUpdate(editor, updateFn, options) {
      const updateTags = editor._updateTags;
      let onUpdate;
      let tag;
      let skipTransforms = false;
      let discrete = false;
      if (options !== void 0) {
        onUpdate = options.onUpdate;
        tag = options.tag;
        if (tag != null) {
          updateTags.add(tag);
        }
        skipTransforms = options.skipTransforms || false;
        discrete = options.discrete || false;
      }
      if (onUpdate) {
        editor._deferred.push(onUpdate);
      }
      const currentEditorState = editor._editorState;
      let pendingEditorState = editor._pendingEditorState;
      let editorStateWasCloned = false;
      if (pendingEditorState === null || pendingEditorState._readOnly) {
        pendingEditorState = editor._pendingEditorState = cloneEditorState(pendingEditorState || currentEditorState);
        editorStateWasCloned = true;
      }
      pendingEditorState._flushSync = discrete;
      const previousActiveEditorState = activeEditorState;
      const previousReadOnlyMode = isReadOnlyMode;
      const previousActiveEditor = activeEditor;
      const previouslyUpdating = editor._updating;
      activeEditorState = pendingEditorState;
      isReadOnlyMode = false;
      editor._updating = true;
      activeEditor = editor;
      try {
        if (editorStateWasCloned) {
          if (editor._headless) {
            if (currentEditorState._selection != null) {
              pendingEditorState._selection = currentEditorState._selection.clone();
            }
          } else {
            pendingEditorState._selection = internalCreateSelection(editor);
          }
        }
        const startingCompositionKey = editor._compositionKey;
        updateFn();
        skipTransforms = processNestedUpdates(editor, skipTransforms);
        applySelectionTransforms(pendingEditorState, editor);
        if (editor._dirtyType !== NO_DIRTY_NODES) {
          if (skipTransforms) {
            $normalizeAllDirtyTextNodes(pendingEditorState, editor);
          } else {
            $applyAllTransforms(pendingEditorState, editor);
          }
          processNestedUpdates(editor);
          $garbageCollectDetachedNodes(
            currentEditorState,
            pendingEditorState,
            editor._dirtyLeaves,
            editor._dirtyElements,
          );
        }
        const endingCompositionKey = editor._compositionKey;
        if (startingCompositionKey !== endingCompositionKey) {
          pendingEditorState._flushSync = true;
        }
        const pendingSelection = pendingEditorState._selection;
        if ($isRangeSelection(pendingSelection)) {
          const pendingNodeMap = pendingEditorState._nodeMap;
          const anchorKey = pendingSelection.anchor.key;
          const focusKey = pendingSelection.focus.key;
          if (pendingNodeMap.get(anchorKey) === void 0 || pendingNodeMap.get(focusKey) === void 0) {
            throw Error(
              `updateEditor: selection has been lost because the previously selected nodes have been removed and selection wasn't moved to another node. Ensure selection changes after removing/replacing a selected node.`,
            );
          }
        } else if ($isNodeSelection(pendingSelection)) {
          if (pendingSelection._nodes.size === 0) {
            pendingEditorState._selection = null;
          }
        }
      } catch (error) {
        if (error instanceof Error) {
          editor._onError(error);
        }
        editor._pendingEditorState = currentEditorState;
        editor._dirtyType = FULL_RECONCILE;
        editor._cloneNotNeeded.clear();
        editor._dirtyLeaves = /* @__PURE__ */ new Set();
        editor._dirtyElements.clear();
        commitPendingUpdates(editor);
        return;
      } finally {
        activeEditorState = previousActiveEditorState;
        isReadOnlyMode = previousReadOnlyMode;
        activeEditor = previousActiveEditor;
        editor._updating = previouslyUpdating;
        infiniteTransformCount = 0;
      }
      const shouldUpdate =
        editor._dirtyType !== NO_DIRTY_NODES || editorStateHasDirtySelection(pendingEditorState, editor);
      if (shouldUpdate) {
        if (pendingEditorState._flushSync) {
          pendingEditorState._flushSync = false;
          commitPendingUpdates(editor);
        } else if (editorStateWasCloned) {
          scheduleMicroTask(() => {
            commitPendingUpdates(editor);
          });
        }
      } else {
        pendingEditorState._flushSync = false;
        if (editorStateWasCloned) {
          updateTags.clear();
          editor._deferred = [];
          editor._pendingEditorState = null;
        }
      }
    }
    function updateEditor(editor, updateFn, options) {
      if (editor._updating) {
        editor._updates.push([updateFn, options]);
      } else {
        beginUpdate(editor, updateFn, options);
      }
    }
    const DecoratorNode = class extends LexicalNode {
      /**
       * The returned value is added to the LexicalEditor._decorators
       */
      decorate(editor, config) {
        throw Error("decorate: base method not extended");
      }
      isIsolated() {
        return false;
      }
      isInline() {
        return true;
      }
      isKeyboardSelectable() {
        return true;
      }
    };
    function $isDecoratorNode(node) {
      return node instanceof DecoratorNode;
    }
    const ElementNode = class extends LexicalNode {
      /** @internal */
      /** @internal */
      /** @internal */
      /** @internal */
      /** @internal */
      /** @internal */
      constructor(key) {
        super(key);
        this.__first = null;
        this.__last = null;
        this.__size = 0;
        this.__format = 0;
        this.__indent = 0;
        this.__dir = null;
      }
      getFormat() {
        const self = this.getLatest();
        return self.__format;
      }
      getFormatType() {
        const format = this.getFormat();
        return ELEMENT_FORMAT_TO_TYPE[format] || "";
      }
      getIndent() {
        const self = this.getLatest();
        return self.__indent;
      }
      getChildren() {
        const children = [];
        let child = this.getFirstChild();
        while (child !== null) {
          children.push(child);
          child = child.getNextSibling();
        }
        return children;
      }
      getChildrenKeys() {
        const children = [];
        let child = this.getFirstChild();
        while (child !== null) {
          children.push(child.__key);
          child = child.getNextSibling();
        }
        return children;
      }
      getChildrenSize() {
        const self = this.getLatest();
        return self.__size;
      }
      isEmpty() {
        return this.getChildrenSize() === 0;
      }
      isDirty() {
        const editor = getActiveEditor();
        const dirtyElements = editor._dirtyElements;
        return dirtyElements?.has(this.__key);
      }
      isLastChild() {
        const self = this.getLatest();
        const parentLastChild = this.getParentOrThrow().getLastChild();
        return parentLastChild?.is(self);
      }
      getAllTextNodes() {
        const textNodes = [];
        let child = this.getFirstChild();
        while (child !== null) {
          if ($isTextNode(child)) {
            textNodes.push(child);
          }
          if ($isElementNode(child)) {
            const subChildrenNodes = child.getAllTextNodes();
            textNodes.push(...subChildrenNodes);
          }
          child = child.getNextSibling();
        }
        return textNodes;
      }
      getFirstDescendant() {
        let node = this.getFirstChild();
        while (node !== null) {
          if ($isElementNode(node)) {
            const child = node.getFirstChild();
            if (child !== null) {
              node = child;
              continue;
            }
          }
          break;
        }
        return node;
      }
      getLastDescendant() {
        let node = this.getLastChild();
        while (node !== null) {
          if ($isElementNode(node)) {
            const child = node.getLastChild();
            if (child !== null) {
              node = child;
              continue;
            }
          }
          break;
        }
        return node;
      }
      getDescendantByIndex(index) {
        const children = this.getChildren();
        const childrenLength = children.length;
        if (index >= childrenLength) {
          const resolvedNode2 = children[childrenLength - 1];
          return ($isElementNode(resolvedNode2) && resolvedNode2.getLastDescendant()) || resolvedNode2 || null;
        }
        const resolvedNode = children[index];
        return ($isElementNode(resolvedNode) && resolvedNode.getFirstDescendant()) || resolvedNode || null;
      }
      getFirstChild() {
        const self = this.getLatest();
        const firstKey = self.__first;
        return firstKey === null ? null : $getNodeByKey(firstKey);
      }
      getFirstChildOrThrow() {
        const firstChild = this.getFirstChild();
        if (firstChild === null) {
          throw Error(`Expected node ${this.__key} to have a first child.`);
        }
        return firstChild;
      }
      getLastChild() {
        const self = this.getLatest();
        const lastKey = self.__last;
        return lastKey === null ? null : $getNodeByKey(lastKey);
      }
      getLastChildOrThrow() {
        const lastChild = this.getLastChild();
        if (lastChild === null) {
          throw Error(`Expected node ${this.__key} to have a last child.`);
        }
        return lastChild;
      }
      getChildAtIndex(index) {
        const size2 = this.getChildrenSize();
        let node;
        let i;
        if (index < size2 / 2) {
          node = this.getFirstChild();
          i = 0;
          while (node !== null && i <= index) {
            if (i === index) {
              return node;
            }
            node = node.getNextSibling();
            i++;
          }
          return null;
        }
        node = this.getLastChild();
        i = size2 - 1;
        while (node !== null && i >= index) {
          if (i === index) {
            return node;
          }
          node = node.getPreviousSibling();
          i--;
        }
        return null;
      }
      getTextContent() {
        let textContent = "";
        const children = this.getChildren();
        const childrenLength = children.length;
        for (let i = 0; i < childrenLength; i++) {
          const child = children[i];
          textContent += child.getTextContent();
          if ($isElementNode(child) && i !== childrenLength - 1 && !child.isInline()) {
            textContent += DOUBLE_LINE_BREAK;
          }
        }
        return textContent;
      }
      getTextContentSize() {
        let textContentSize = 0;
        const children = this.getChildren();
        const childrenLength = children.length;
        for (let i = 0; i < childrenLength; i++) {
          const child = children[i];
          textContentSize += child.getTextContentSize();
          if ($isElementNode(child) && i !== childrenLength - 1 && !child.isInline()) {
            textContentSize += DOUBLE_LINE_BREAK.length;
          }
        }
        return textContentSize;
      }
      getDirection() {
        const self = this.getLatest();
        return self.__dir;
      }
      hasFormat(type) {
        if (type !== "") {
          const formatFlag = ELEMENT_TYPE_TO_FORMAT[type];
          return (this.getFormat() & formatFlag) !== 0;
        }
        return false;
      }
      // Mutators
      select(_anchorOffset, _focusOffset) {
        errorOnReadOnly();
        const selection = $getSelection();
        let anchorOffset = _anchorOffset;
        let focusOffset = _focusOffset;
        const childrenCount = this.getChildrenSize();
        if (!this.canBeEmpty()) {
          if (_anchorOffset === 0 && _focusOffset === 0) {
            const firstChild = this.getFirstChild();
            if ($isTextNode(firstChild) || $isElementNode(firstChild)) {
              return firstChild.select(0, 0);
            }
          } else if (
            (_anchorOffset === void 0 || _anchorOffset === childrenCount) &&
            (_focusOffset === void 0 || _focusOffset === childrenCount)
          ) {
            const lastChild = this.getLastChild();
            if ($isTextNode(lastChild) || $isElementNode(lastChild)) {
              return lastChild.select();
            }
          }
        }
        if (anchorOffset === void 0) {
          anchorOffset = childrenCount;
        }
        if (focusOffset === void 0) {
          focusOffset = childrenCount;
        }
        const key = this.__key;
        if (!$isRangeSelection(selection)) {
          return internalMakeRangeSelection(key, anchorOffset, key, focusOffset, "element", "element");
        }
        selection.anchor.set(key, anchorOffset, "element");
        selection.focus.set(key, focusOffset, "element");
        selection.dirty = true;
        return selection;
      }
      selectStart() {
        const firstNode = this.getFirstDescendant();
        return firstNode ? firstNode.selectStart() : this.select();
      }
      selectEnd() {
        const lastNode = this.getLastDescendant();
        return lastNode ? lastNode.selectEnd() : this.select();
      }
      clear() {
        const writableSelf = this.getWritable();
        const children = this.getChildren();
        children.forEach((child) => child.remove());
        return writableSelf;
      }
      append(...nodesToAppend) {
        return this.splice(this.getChildrenSize(), 0, nodesToAppend);
      }
      setDirection(direction) {
        const self = this.getWritable();
        self.__dir = direction;
        return self;
      }
      setFormat(type) {
        const self = this.getWritable();
        self.__format = type !== "" ? ELEMENT_TYPE_TO_FORMAT[type] : 0;
        return this;
      }
      setIndent(indentLevel) {
        const self = this.getWritable();
        self.__indent = indentLevel;
        return this;
      }
      splice(start, deleteCount, nodesToInsert) {
        const nodesToInsertLength = nodesToInsert.length;
        const oldSize = this.getChildrenSize();
        const writableSelf = this.getWritable();
        const writableSelfKey = writableSelf.__key;
        const nodesToInsertKeys = [];
        const nodesToRemoveKeys = [];
        const nodeAfterRange = this.getChildAtIndex(start + deleteCount);
        let nodeBeforeRange = null;
        let newSize = oldSize - deleteCount + nodesToInsertLength;
        if (start !== 0) {
          if (start === oldSize) {
            nodeBeforeRange = this.getLastChild();
          } else {
            const node = this.getChildAtIndex(start);
            if (node !== null) {
              nodeBeforeRange = node.getPreviousSibling();
            }
          }
        }
        if (deleteCount > 0) {
          let nodeToDelete = nodeBeforeRange === null ? this.getFirstChild() : nodeBeforeRange.getNextSibling();
          for (let i = 0; i < deleteCount; i++) {
            if (nodeToDelete === null) {
              throw Error("splice: sibling not found");
            }
            const nextSibling = nodeToDelete.getNextSibling();
            const nodeKeyToDelete = nodeToDelete.__key;
            const writableNodeToDelete = nodeToDelete.getWritable();
            removeFromParent(writableNodeToDelete);
            nodesToRemoveKeys.push(nodeKeyToDelete);
            nodeToDelete = nextSibling;
          }
        }
        let prevNode = nodeBeforeRange;
        for (let i = 0; i < nodesToInsertLength; i++) {
          const nodeToInsert = nodesToInsert[i];
          if (prevNode !== null && nodeToInsert.is(prevNode)) {
            nodeBeforeRange = prevNode = prevNode.getPreviousSibling();
          }
          const writableNodeToInsert = nodeToInsert.getWritable();
          if (writableNodeToInsert.__parent === writableSelfKey) {
            newSize--;
          }
          removeFromParent(writableNodeToInsert);
          const nodeKeyToInsert = nodeToInsert.__key;
          if (prevNode === null) {
            writableSelf.__first = nodeKeyToInsert;
            writableNodeToInsert.__prev = null;
          } else {
            const writablePrevNode = prevNode.getWritable();
            writablePrevNode.__next = nodeKeyToInsert;
            writableNodeToInsert.__prev = writablePrevNode.__key;
          }
          if (nodeToInsert.__key === writableSelfKey) {
            throw Error("append: attempting to append self");
          }
          writableNodeToInsert.__parent = writableSelfKey;
          nodesToInsertKeys.push(nodeKeyToInsert);
          prevNode = nodeToInsert;
        }
        if (start + deleteCount === oldSize) {
          if (prevNode !== null) {
            const writablePrevNode = prevNode.getWritable();
            writablePrevNode.__next = null;
            writableSelf.__last = prevNode.__key;
          }
        } else if (nodeAfterRange !== null) {
          const writableNodeAfterRange = nodeAfterRange.getWritable();
          if (prevNode !== null) {
            const writablePrevNode = prevNode.getWritable();
            writableNodeAfterRange.__prev = prevNode.__key;
            writablePrevNode.__next = nodeAfterRange.__key;
          } else {
            writableNodeAfterRange.__prev = null;
          }
        }
        writableSelf.__size = newSize;
        if (nodesToRemoveKeys.length) {
          const selection = $getSelection();
          if ($isRangeSelection(selection)) {
            const nodesToRemoveKeySet = new Set(nodesToRemoveKeys);
            const nodesToInsertKeySet = new Set(nodesToInsertKeys);
            const { anchor, focus } = selection;
            if (isPointRemoved(anchor, nodesToRemoveKeySet, nodesToInsertKeySet)) {
              moveSelectionPointToSibling(anchor, anchor.getNode(), this, nodeBeforeRange, nodeAfterRange);
            }
            if (isPointRemoved(focus, nodesToRemoveKeySet, nodesToInsertKeySet)) {
              moveSelectionPointToSibling(focus, focus.getNode(), this, nodeBeforeRange, nodeAfterRange);
            }
            if (newSize === 0 && !this.canBeEmpty() && !$isRootOrShadowRoot(this)) {
              this.remove();
            }
          }
        }
        return writableSelf;
      }
      // JSON serialization
      exportJSON() {
        return {
          children: [],
          direction: this.getDirection(),
          format: this.getFormatType(),
          indent: this.getIndent(),
          type: "element",
          version: 1,
        };
      }
      // These are intended to be extends for specific element heuristics.
      insertNewAfter(selection, restoreSelection) {
        return null;
      }
      canIndent() {
        return true;
      }
      /*
       * This method controls the behavior of a the node during backwards
       * deletion (i.e., backspace) when selection is at the beginning of
       * the node (offset 0)
       */
      collapseAtStart(selection) {
        return false;
      }
      excludeFromCopy(destination) {
        return false;
      }
      // TODO 0.10 deprecate
      canExtractContents() {
        return true;
      }
      canReplaceWith(replacement) {
        return true;
      }
      canInsertAfter(node) {
        return true;
      }
      canBeEmpty() {
        return true;
      }
      canInsertTextBefore() {
        return true;
      }
      canInsertTextAfter() {
        return true;
      }
      isInline() {
        return false;
      }
      // A shadow root is a Node that behaves like RootNode. The shadow root (and RootNode) mark the
      // end of the hiercharchy, most implementations should treat it as there's nothing (upwards)
      // beyond this point. For example, node.getTopLevelElement(), when performed inside a TableCellNode
      // will return the immediate first child underneath TableCellNode instead of RootNode.
      isShadowRoot() {
        return false;
      }
      canMergeWith(node) {
        return false;
      }
      extractWithChild(child, selection, destination) {
        return false;
      }
    };
    function $isElementNode(node) {
      return node instanceof ElementNode;
    }
    function isPointRemoved(point, nodesToRemoveKeySet, nodesToInsertKeySet) {
      let node = point.getNode();
      while (node) {
        const nodeKey = node.__key;
        if (nodesToRemoveKeySet.has(nodeKey) && !nodesToInsertKeySet.has(nodeKey)) {
          return true;
        }
        node = node.getParent();
      }
      return false;
    }
    const RootNode = class extends ElementNode {
      /** @internal */
      static getType() {
        return "root";
      }
      static clone() {
        return new RootNode();
      }
      constructor() {
        super("root");
        this.__cachedText = null;
      }
      getTopLevelElementOrThrow() {
        throw Error("getTopLevelElementOrThrow: root nodes are not top level elements");
      }
      getTextContent() {
        const cachedText = this.__cachedText;
        if (isCurrentlyReadOnlyMode() || getActiveEditor()._dirtyType === NO_DIRTY_NODES) {
          if (cachedText !== null) {
            return cachedText;
          }
        }
        return super.getTextContent();
      }
      remove() {
        throw Error("remove: cannot be called on root nodes");
      }
      replace(node) {
        throw Error("replace: cannot be called on root nodes");
      }
      insertBefore(nodeToInsert) {
        throw Error("insertBefore: cannot be called on root nodes");
      }
      insertAfter(nodeToInsert) {
        throw Error("insertAfter: cannot be called on root nodes");
      }
      // View
      updateDOM(prevNode, dom) {
        return false;
      }
      // Mutate
      append(...nodesToAppend) {
        for (let i = 0; i < nodesToAppend.length; i++) {
          const node = nodesToAppend[i];
          if (!$isElementNode(node) && !$isDecoratorNode(node)) {
            throw Error("rootNode.append: Only element or decorator nodes can be appended to the root node");
          }
        }
        return super.append(...nodesToAppend);
      }
      static importJSON(serializedNode) {
        const node = $getRoot();
        node.setFormat(serializedNode.format);
        node.setIndent(serializedNode.indent);
        node.setDirection(serializedNode.direction);
        return node;
      }
      exportJSON() {
        return {
          children: [],
          direction: this.getDirection(),
          format: this.getFormatType(),
          indent: this.getIndent(),
          type: "root",
          version: 1,
        };
      }
      collapseAtStart() {
        return true;
      }
    };
    function $createRootNode() {
      return new RootNode();
    }
    function $isRootNode(node) {
      return node instanceof RootNode;
    }
    function editorStateHasDirtySelection(editorState, editor) {
      const currentSelection = editor.getEditorState()._selection;
      const pendingSelection = editorState._selection;
      if (pendingSelection !== null) {
        if (pendingSelection.dirty || !pendingSelection.is(currentSelection)) {
          return true;
        }
      } else if (currentSelection !== null) {
        return true;
      }
      return false;
    }
    function cloneEditorState(current) {
      return new EditorState(new Map(current._nodeMap));
    }
    function createEmptyEditorState() {
      return new EditorState(/* @__PURE__ */ new Map([["root", $createRootNode()]]));
    }
    function exportNodeToJSON(node) {
      const serializedNode = node.exportJSON();
      const nodeClass = node.constructor;
      if (serializedNode.type !== nodeClass.getType()) {
        throw Error(
          `LexicalNode: Node ${nodeClass.name} does not match the serialized type. Check if .exportJSON() is implemented and it is returning the correct type.`,
        );
      }
      if ($isElementNode(node)) {
        const serializedChildren = serializedNode.children;
        if (!Array.isArray(serializedChildren)) {
          throw Error(
            `LexicalNode: Node ${nodeClass.name} is an element but .exportJSON() does not have a children array.`,
          );
        }
        const children = node.getChildren();
        for (let i = 0; i < children.length; i++) {
          const child = children[i];
          const serializedChildNode = exportNodeToJSON(child);
          serializedChildren.push(serializedChildNode);
        }
      }
      return serializedNode;
    }
    const EditorState = class {
      constructor(nodeMap, selection) {
        this._nodeMap = nodeMap;
        this._selection = selection || null;
        this._flushSync = false;
        this._readOnly = false;
      }
      isEmpty() {
        return this._nodeMap.size === 1 && this._selection === null;
      }
      read(callbackFn) {
        return readEditorState(this, callbackFn);
      }
      clone(selection) {
        const editorState = new EditorState(this._nodeMap, selection === void 0 ? this._selection : selection);
        editorState._readOnly = true;
        return editorState;
      }
      toJSON() {
        return readEditorState(this, () => ({
          root: exportNodeToJSON($getRoot()),
        }));
      }
    };
    const ParagraphNode = class extends ElementNode {
      static getType() {
        return "paragraph";
      }
      static clone(node) {
        return new ParagraphNode(node.__key);
      }
      // View
      createDOM(config) {
        const dom = document.createElement("p");
        const classNames = getCachedClassNameArray(config.theme, "paragraph");
        if (classNames !== void 0) {
          const domClassList = dom.classList;
          domClassList.add(...classNames);
        }
        return dom;
      }
      updateDOM(prevNode, dom, config) {
        return false;
      }
      static importDOM() {
        return {
          p: (node) => ({
            conversion: convertParagraphElement,
            priority: 0,
          }),
        };
      }
      exportDOM(editor) {
        const { element } = super.exportDOM(editor);
        if (element && isHTMLElement2(element)) {
          if (this.isEmpty()) element.append(document.createElement("br"));
          const formatType = this.getFormatType();
          element.style.textAlign = formatType;
          const direction = this.getDirection();
          if (direction) {
            element.dir = direction;
          }
          const indent = this.getIndent();
          if (indent > 0) {
            element.style.textIndent = `${indent * 20}px`;
          }
        }
        return {
          element,
        };
      }
      static importJSON(serializedNode) {
        const node = $createParagraphNode();
        node.setFormat(serializedNode.format);
        node.setIndent(serializedNode.indent);
        node.setDirection(serializedNode.direction);
        return node;
      }
      exportJSON() {
        return {
          ...super.exportJSON(),
          type: "paragraph",
          version: 1,
        };
      }
      // Mutation
      insertNewAfter(_2, restoreSelection) {
        const newElement = $createParagraphNode();
        const direction = this.getDirection();
        newElement.setDirection(direction);
        this.insertAfter(newElement, restoreSelection);
        return newElement;
      }
      collapseAtStart() {
        const children = this.getChildren();
        if (children.length === 0 || ($isTextNode(children[0]) && children[0].getTextContent().trim() === "")) {
          const nextSibling = this.getNextSibling();
          if (nextSibling !== null) {
            this.selectNext();
            this.remove();
            return true;
          }
          const prevSibling = this.getPreviousSibling();
          if (prevSibling !== null) {
            this.selectPrevious();
            this.remove();
            return true;
          }
        }
        return false;
      }
    };
    function convertParagraphElement(element) {
      const node = $createParagraphNode();
      if (element.style) {
        node.setFormat(element.style.textAlign);
        const indent = Number.parseInt(element.style.textIndent, 10) / 20;
        if (indent > 0) {
          node.setIndent(indent);
        }
      }
      return {
        node,
      };
    }
    function $createParagraphNode() {
      return $applyNodeReplacement(new ParagraphNode());
    }
    function $isParagraphNode(node) {
      return node instanceof ParagraphNode;
    }
    const COMMAND_PRIORITY_EDITOR = 0;
    const COMMAND_PRIORITY_LOW = 1;
    const COMMAND_PRIORITY_NORMAL = 2;
    const COMMAND_PRIORITY_HIGH = 3;
    const COMMAND_PRIORITY_CRITICAL = 4;
    function resetEditor(editor, prevRootElement, nextRootElement, pendingEditorState) {
      const keyNodeMap = editor._keyToDOMMap;
      keyNodeMap.clear();
      editor._editorState = createEmptyEditorState();
      editor._pendingEditorState = pendingEditorState;
      editor._compositionKey = null;
      editor._dirtyType = NO_DIRTY_NODES;
      editor._cloneNotNeeded.clear();
      editor._dirtyLeaves = /* @__PURE__ */ new Set();
      editor._dirtyElements.clear();
      editor._normalizedNodes = /* @__PURE__ */ new Set();
      editor._updateTags = /* @__PURE__ */ new Set();
      editor._updates = [];
      editor._blockCursorElement = null;
      const observer = editor._observer;
      if (observer !== null) {
        observer.disconnect();
        editor._observer = null;
      }
      if (prevRootElement !== null) {
        prevRootElement.textContent = "";
      }
      if (nextRootElement !== null) {
        nextRootElement.textContent = "";
        keyNodeMap.set("root", nextRootElement);
      }
    }
    function initializeConversionCache(nodes, additionalConversions) {
      const conversionCache = /* @__PURE__ */ new Map();
      const handledConversions = /* @__PURE__ */ new Set();
      const addConversionsToCache = (map) => {
        Object.keys(map).forEach((key) => {
          let currentCache = conversionCache.get(key);
          if (currentCache === void 0) {
            currentCache = [];
            conversionCache.set(key, currentCache);
          }
          currentCache.push(map[key]);
        });
      };
      nodes.forEach((node) => {
        const importDOM = node.klass.importDOM != null ? node.klass.importDOM.bind(node.klass) : null;
        if (importDOM == null || handledConversions.has(importDOM)) {
          return;
        }
        handledConversions.add(importDOM);
        const map = importDOM();
        if (map !== null) {
          addConversionsToCache(map);
        }
      });
      if (additionalConversions) {
        addConversionsToCache(additionalConversions);
      }
      return conversionCache;
    }
    function createEditor(editorConfig) {
      const config = editorConfig || {};
      const activeEditor2 = internalGetActiveEditor();
      const theme2 = config.theme || {};
      const parentEditor = editorConfig === void 0 ? activeEditor2 : config.parentEditor || null;
      const disableEvents = config.disableEvents || false;
      const editorState = createEmptyEditorState();
      const namespace = config.namespace || (parentEditor !== null ? parentEditor._config.namespace : createUID());
      const initialEditorState = config.editorState;
      const nodes = [RootNode, TextNode, LineBreakNode, TabNode, ParagraphNode, ...(config.nodes || [])];
      const { onError: onError2, html } = config;
      const isEditable = config.editable !== void 0 ? config.editable : true;
      let registeredNodes;
      if (editorConfig === void 0 && activeEditor2 !== null) {
        registeredNodes = activeEditor2._nodes;
      } else {
        registeredNodes = /* @__PURE__ */ new Map();
        for (let i = 0; i < nodes.length; i++) {
          let klass = nodes[i];
          let replace = null;
          let replaceWithKlass = null;
          if (typeof klass !== "function") {
            const options = klass;
            klass = options.replace;
            replace = options.with;
            replaceWithKlass = options.withKlass || null;
          }
          {
            const name = klass.name;
            if (name !== "RootNode") {
              const proto = klass.prototype;
              ["getType", "clone"].forEach((method) => {
                if (!klass.hasOwnProperty(method)) {
                  console.warn(`${name} must implement static "${method}" method`);
                }
              });
              if (
                // eslint-disable-next-line no-prototype-builtins
                !klass.hasOwnProperty("importDOM") && // eslint-disable-next-line no-prototype-builtins
                klass.hasOwnProperty("exportDOM")
              ) {
                console.warn(
                  `${name} should implement "importDOM" if using a custom "exportDOM" method to ensure HTML serialization (important for copy & paste) works as expected`,
                );
              }
              if (proto instanceof DecoratorNode) {
                if (!proto.hasOwnProperty("decorate")) {
                  console.warn(`${proto.constructor.name} must implement "decorate" method`);
                }
              }
              if (
                // eslint-disable-next-line no-prototype-builtins
                !klass.hasOwnProperty("importJSON")
              ) {
                console.warn(
                  `${name} should implement "importJSON" method to ensure JSON and default HTML serialization works as expected`,
                );
              }
              if (
                // eslint-disable-next-line no-prototype-builtins
                !proto.hasOwnProperty("exportJSON")
              ) {
                console.warn(
                  `${name} should implement "exportJSON" method to ensure JSON and default HTML serialization works as expected`,
                );
              }
            }
          }
          const type = klass.getType();
          const transform = klass.transform();
          const transforms = /* @__PURE__ */ new Set();
          if (transform !== null) {
            transforms.add(transform);
          }
          registeredNodes.set(type, {
            exportDOM: html?.export ? html.export.get(klass) : void 0,
            klass,
            replace,
            replaceWithKlass,
            transforms,
          });
        }
      }
      const editor = new LexicalEditor(
        editorState,
        parentEditor,
        registeredNodes,
        {
          disableEvents,
          namespace,
          theme: theme2,
        },
        onError2 ? onError2 : console.error,
        initializeConversionCache(registeredNodes, html ? html.import : void 0),
        isEditable,
      );
      if (initialEditorState !== void 0) {
        editor._pendingEditorState = initialEditorState;
        editor._dirtyType = FULL_RECONCILE;
      }
      return editor;
    }
    const LexicalEditor = class {
      /** @internal */
      /** @internal */
      /** @internal */
      /** @internal */
      /** @internal */
      /** @internal */
      /** @internal */
      /** @internal */
      /** @internal */
      /** @internal */
      /** @internal */
      /** @internal */
      /** @internal */
      /** @internal */
      /** @internal */
      /** @internal */
      /** @internal */
      /** @internal */
      /** @internal */
      /** @internal */
      /** @internal */
      /** @internal */
      /** @internal */
      /** @internal */
      /** @internal */
      /** @internal */
      /** @internal */
      /** @internal */
      /** @internal */
      /** @internal */
      constructor(editorState, parentEditor, nodes, config, onError2, htmlConversions, editable) {
        this._parentEditor = parentEditor;
        this._rootElement = null;
        this._editorState = editorState;
        this._pendingEditorState = null;
        this._compositionKey = null;
        this._deferred = [];
        this._keyToDOMMap = /* @__PURE__ */ new Map();
        this._updates = [];
        this._updating = false;
        this._listeners = {
          decorator: /* @__PURE__ */ new Set(),
          editable: /* @__PURE__ */ new Set(),
          mutation: /* @__PURE__ */ new Map(),
          root: /* @__PURE__ */ new Set(),
          textcontent: /* @__PURE__ */ new Set(),
          update: /* @__PURE__ */ new Set(),
        };
        this._commands = /* @__PURE__ */ new Map();
        this._config = config;
        this._nodes = nodes;
        this._decorators = {};
        this._pendingDecorators = null;
        this._dirtyType = NO_DIRTY_NODES;
        this._cloneNotNeeded = /* @__PURE__ */ new Set();
        this._dirtyLeaves = /* @__PURE__ */ new Set();
        this._dirtyElements = /* @__PURE__ */ new Map();
        this._normalizedNodes = /* @__PURE__ */ new Set();
        this._updateTags = /* @__PURE__ */ new Set();
        this._observer = null;
        this._key = createUID();
        this._onError = onError2;
        this._htmlConversions = htmlConversions;
        this._editable = editable;
        this._headless = parentEditor?._headless;
        this._window = null;
        this._blockCursorElement = null;
      }
      /**
       *
       * @returns true if the editor is currently in "composition" mode due to receiving input
       * through an IME, or 3P extension, for example. Returns false otherwise.
       */
      isComposing() {
        return this._compositionKey != null;
      }
      /**
       * Registers a listener for Editor update event. Will trigger the provided callback
       * each time the editor goes through an update (via {@link LexicalEditor.update}) until the
       * teardown function is called.
       *
       * @returns a teardown function that can be used to cleanup the listener.
       */
      registerUpdateListener(listener) {
        const listenerSetOrMap = this._listeners.update;
        listenerSetOrMap.add(listener);
        return () => {
          listenerSetOrMap.delete(listener);
        };
      }
      /**
       * Registers a listener for for when the editor changes between editable and non-editable states.
       * Will trigger the provided callback each time the editor transitions between these states until the
       * teardown function is called.
       *
       * @returns a teardown function that can be used to cleanup the listener.
       */
      registerEditableListener(listener) {
        const listenerSetOrMap = this._listeners.editable;
        listenerSetOrMap.add(listener);
        return () => {
          listenerSetOrMap.delete(listener);
        };
      }
      /**
       * Registers a listener for when the editor's decorator object changes. The decorator object contains
       * all DecoratorNode keys -> their decorated value. This is primarily used with external UI frameworks.
       *
       * Will trigger the provided callback each time the editor transitions between these states until the
       * teardown function is called.
       *
       * @returns a teardown function that can be used to cleanup the listener.
       */
      registerDecoratorListener(listener) {
        const listenerSetOrMap = this._listeners.decorator;
        listenerSetOrMap.add(listener);
        return () => {
          listenerSetOrMap.delete(listener);
        };
      }
      /**
       * Registers a listener for when Lexical commits an update to the DOM and the text content of
       * the editor changes from the previous state of the editor. If the text content is the
       * same between updates, no notifications to the listeners will happen.
       *
       * Will trigger the provided callback each time the editor transitions between these states until the
       * teardown function is called.
       *
       * @returns a teardown function that can be used to cleanup the listener.
       */
      registerTextContentListener(listener) {
        const listenerSetOrMap = this._listeners.textcontent;
        listenerSetOrMap.add(listener);
        return () => {
          listenerSetOrMap.delete(listener);
        };
      }
      /**
       * Registers a listener for when the editor's root DOM element (the content editable
       * Lexical attaches to) changes. This is primarily used to attach event listeners to the root
       *  element. The root listener function is executed directly upon registration and then on
       * any subsequent update.
       *
       * Will trigger the provided callback each time the editor transitions between these states until the
       * teardown function is called.
       *
       * @returns a teardown function that can be used to cleanup the listener.
       */
      registerRootListener(listener) {
        const listenerSetOrMap = this._listeners.root;
        listener(this._rootElement, null);
        listenerSetOrMap.add(listener);
        return () => {
          listener(null, this._rootElement);
          listenerSetOrMap.delete(listener);
        };
      }
      /**
       * Registers a listener that will trigger anytime the provided command
       * is dispatched, subject to priority. Listeners that run at a higher priority can "intercept"
       * commands and prevent them from propagating to other handlers by returning true.
       *
       * Listeners registered at the same priority level will run deterministically in the order of registration.
       *
       * @param command - the command that will trigger the callback.
       * @param listener - the function that will execute when the command is dispatched.
       * @param priority - the relative priority of the listener. 0 | 1 | 2 | 3 | 4
       * @returns a teardown function that can be used to cleanup the listener.
       */
      registerCommand(command, listener, priority) {
        if (priority === void 0) {
          throw Error(`Listener for type "command" requires a "priority".`);
        }
        const commandsMap = this._commands;
        if (!commandsMap.has(command)) {
          commandsMap.set(command, [
            /* @__PURE__ */ new Set(),
            /* @__PURE__ */ new Set(),
            /* @__PURE__ */ new Set(),
            /* @__PURE__ */ new Set(),
            /* @__PURE__ */ new Set(),
          ]);
        }
        const listenersInPriorityOrder = commandsMap.get(command);
        if (listenersInPriorityOrder === void 0) {
          throw Error(`registerCommand: Command ${String(command)} not found in command map`);
        }
        const listeners = listenersInPriorityOrder[priority];
        listeners.add(listener);
        return () => {
          listeners.delete(listener);
          if (listenersInPriorityOrder.every((listenersSet) => listenersSet.size === 0)) {
            commandsMap.delete(command);
          }
        };
      }
      /**
       * Registers a listener that will run when a Lexical node of the provided class is
       * mutated. The listener will receive a list of nodes along with the type of mutation
       * that was performed on each: created, destroyed, or updated.
       *
       * One common use case for this is to attach DOM event listeners to the underlying DOM nodes as Lexical nodes are created.
       * {@link LexicalEditor.getElementByKey} can be used for this.
       *
       * @param klass - The class of the node that you want to listen to mutations on.
       * @param listener - The logic you want to run when the node is mutated.
       * @returns a teardown function that can be used to cleanup the listener.
       */
      registerMutationListener(klass, listener) {
        const registeredNode = this._nodes.get(klass.getType());
        if (registeredNode === void 0) {
          throw Error(`Node ${klass.name} has not been registered. Ensure node has been passed to createEditor.`);
        }
        const mutations = this._listeners.mutation;
        mutations.set(listener, klass);
        return () => {
          mutations.delete(listener);
        };
      }
      /** @internal */
      registerNodeTransformToKlass(klass, listener) {
        const type = klass.getType();
        const registeredNode = this._nodes.get(type);
        if (registeredNode === void 0) {
          throw Error(`Node ${klass.name} has not been registered. Ensure node has been passed to createEditor.`);
        }
        const transforms = registeredNode.transforms;
        transforms.add(listener);
        return registeredNode;
      }
      /**
       * Registers a listener that will run when a Lexical node of the provided class is
       * marked dirty during an update. The listener will continue to run as long as the node
       * is marked dirty. There are no guarantees around the order of transform execution!
       *
       * Watch out for infinite loops. See [Node Transforms](https://lexical.dev/docs/concepts/transforms)
       * @param klass - The class of the node that you want to run transforms on.
       * @param listener - The logic you want to run when the node is updated.
       * @returns a teardown function that can be used to cleanup the listener.
       */
      registerNodeTransform(klass, listener) {
        const registeredNode = this.registerNodeTransformToKlass(klass, listener);
        const registeredNodes = [registeredNode];
        const replaceWithKlass = registeredNode.replaceWithKlass;
        if (replaceWithKlass != null) {
          const registeredReplaceWithNode = this.registerNodeTransformToKlass(replaceWithKlass, listener);
          registeredNodes.push(registeredReplaceWithNode);
        }
        markAllNodesAsDirty(this, klass.getType());
        return () => {
          registeredNodes.forEach((node) => node.transforms.delete(listener));
        };
      }
      /**
       * Used to assert that a certain node is registered, usually by plugins to ensure nodes that they
       * depend on have been registered.
       * @returns True if the editor has registered the provided node type, false otherwise.
       */
      hasNode(node) {
        return this._nodes.has(node.getType());
      }
      /**
       * Used to assert that certain nodes are registered, usually by plugins to ensure nodes that they
       * depend on have been registered.
       * @returns True if the editor has registered all of the provided node types, false otherwise.
       */
      hasNodes(nodes) {
        return nodes.every(this.hasNode.bind(this));
      }
      /**
       * Dispatches a command of the specified type with the specified payload.
       * This triggers all command listeners (set by {@link LexicalEditor.registerCommand})
       * for this type, passing them the provided payload.
       * @param type - the type of command listeners to trigger.
       * @param payload - the data to pass as an argument to the command listeners.
       */
      dispatchCommand(type, payload) {
        return dispatchCommand(this, type, payload);
      }
      /**
       * Gets a map of all decorators in the editor.
       * @returns A mapping of call decorator keys to their decorated content
       */
      getDecorators() {
        return this._decorators;
      }
      /**
       *
       * @returns the current root element of the editor. If you want to register
       * an event listener, do it via {@link LexicalEditor.registerRootListener}, since
       * this reference may not be stable.
       */
      getRootElement() {
        return this._rootElement;
      }
      /**
       * Gets the key of the editor
       * @returns The editor key
       */
      getKey() {
        return this._key;
      }
      /**
       * Imperatively set the root contenteditable element that Lexical listens
       * for events on.
       */
      setRootElement(nextRootElement) {
        const prevRootElement = this._rootElement;
        if (nextRootElement !== prevRootElement) {
          const classNames = getCachedClassNameArray(this._config.theme, "root");
          const pendingEditorState = this._pendingEditorState || this._editorState;
          this._rootElement = nextRootElement;
          resetEditor(this, prevRootElement, nextRootElement, pendingEditorState);
          if (prevRootElement !== null) {
            if (!this._config.disableEvents) {
              removeRootElementEvents(prevRootElement);
            }
            if (classNames != null) {
              prevRootElement.classList.remove(...classNames);
            }
          }
          if (nextRootElement !== null) {
            const windowObj = getDefaultView(nextRootElement);
            const style = nextRootElement.style;
            style.userSelect = "text";
            style.whiteSpace = "pre-wrap";
            style.wordBreak = "break-word";
            nextRootElement.setAttribute("data-lexical-editor", "true");
            this._window = windowObj;
            this._dirtyType = FULL_RECONCILE;
            initMutationObserver(this);
            this._updateTags.add("history-merge");
            commitPendingUpdates(this);
            if (!this._config.disableEvents) {
              addRootElementEvents(nextRootElement, this);
            }
            if (classNames != null) {
              nextRootElement.classList.add(...classNames);
            }
          } else {
            this._editorState = pendingEditorState;
            this._pendingEditorState = null;
            this._window = null;
          }
          triggerListeners("root", this, false, nextRootElement, prevRootElement);
        }
      }
      /**
       * Gets the underlying HTMLElement associated with the LexicalNode for the given key.
       * @returns the HTMLElement rendered by the LexicalNode associated with the key.
       * @param key - the key of the LexicalNode.
       */
      getElementByKey(key) {
        return this._keyToDOMMap.get(key) || null;
      }
      /**
       * Gets the active editor state.
       * @returns The editor state
       */
      getEditorState() {
        return this._editorState;
      }
      /**
       * Imperatively set the EditorState. Triggers reconciliation like an update.
       * @param editorState - the state to set the editor
       * @param options - options for the update.
       */
      setEditorState(editorState, options) {
        if (editorState.isEmpty()) {
          throw Error(
            `setEditorState: the editor state is empty. Ensure the editor state's root node never becomes empty.`,
          );
        }
        flushRootMutations(this);
        const pendingEditorState = this._pendingEditorState;
        const tags = this._updateTags;
        const tag = options !== void 0 ? options.tag : null;
        if (pendingEditorState !== null && !pendingEditorState.isEmpty()) {
          if (tag != null) {
            tags.add(tag);
          }
          commitPendingUpdates(this);
        }
        this._pendingEditorState = editorState;
        this._dirtyType = FULL_RECONCILE;
        this._dirtyElements.set("root", false);
        this._compositionKey = null;
        if (tag != null) {
          tags.add(tag);
        }
        commitPendingUpdates(this);
      }
      /**
       * Parses a SerializedEditorState (usually produced by {@link EditorState.toJSON}) and returns
       * and EditorState object that can be, for example, passed to {@link LexicalEditor.setEditorState}. Typically,
       * deserliazation from JSON stored in a database uses this method.
       * @param maybeStringifiedEditorState
       * @param updateFn
       * @returns
       */
      parseEditorState(maybeStringifiedEditorState, updateFn) {
        const serializedEditorState =
          typeof maybeStringifiedEditorState === "string"
            ? JSON.parse(maybeStringifiedEditorState)
            : maybeStringifiedEditorState;
        return parseEditorState(serializedEditorState, this, updateFn);
      }
      /**
       * Executes an update to the editor state. The updateFn callback is the ONLY place
       * where Lexical editor state can be safely mutated.
       * @param updateFn - A function that has access to writable editor state.
       * @param options - A bag of options to control the behavior of the update.
       * @param options.onUpdate - A function to run once the update is complete.
       * Useful for synchronizing updates in some cases.
       * @param options.skipTransforms - Setting this to true will suppress all node
       * transforms for this update cycle.
       * @param options.tag - A tag to identify this update, in an update listener, for instance.
       * Some tags are reserved by the core and control update behavior in different ways.
       * @param options.discrete - If true, prevents this update from being batched, forcing it to
       * run synchronously.
       */
      update(updateFn, options) {
        updateEditor(this, updateFn, options);
      }
      /**
       * Focuses the editor
       * @param callbackFn - A function to run after the editor is focused.
       * @param options - A bag of options
       * @param options.defaultSelection - Where to move selection when the editor is
       * focused. Can be rootStart, rootEnd, or undefined. Defaults to rootEnd.
       */
      focus(callbackFn, options = {}) {
        const rootElement = this._rootElement;
        if (rootElement !== null) {
          rootElement.setAttribute("autocapitalize", "off");
          updateEditor(
            this,
            () => {
              const selection = $getSelection();
              const root = $getRoot();
              if (selection !== null) {
                selection.dirty = true;
              } else if (root.getChildrenSize() !== 0) {
                if (options.defaultSelection === "rootStart") {
                  root.selectStart();
                } else {
                  root.selectEnd();
                }
              }
            },
            {
              onUpdate: () => {
                rootElement.removeAttribute("autocapitalize");
                if (callbackFn) {
                  callbackFn();
                }
              },
              tag: "focus",
            },
          );
          if (this._pendingEditorState === null) {
            rootElement.removeAttribute("autocapitalize");
          }
        }
      }
      /**
       * Removes focus from the editor.
       */
      blur() {
        const rootElement = this._rootElement;
        if (rootElement !== null) {
          rootElement.blur();
        }
        const domSelection = getDOMSelection(this._window);
        if (domSelection !== null) {
          domSelection.removeAllRanges();
        }
      }
      /**
       * Returns true if the editor is editable, false otherwise.
       * @returns True if the editor is editable, false otherwise.
       */
      isEditable() {
        return this._editable;
      }
      /**
       * Sets the editable property of the editor. When false, the
       * editor will not listen for user events on the underling contenteditable.
       * @param editable - the value to set the editable mode to.
       */
      setEditable(editable) {
        if (this._editable !== editable) {
          this._editable = editable;
          triggerListeners("editable", this, true, editable);
        }
      }
      /**
       * Returns a JSON-serializable javascript object NOT a JSON string.
       * You still must call JSON.stringify (or something else) to turn the
       * state into a string you can transfer over the wire and store in a database.
       *
       * See {@link LexicalNode.exportJSON}
       *
       * @returns A JSON-serializable javascript object
       */
      toJSON() {
        return {
          editorState: this._editorState.toJSON(),
        };
      }
    };
    const DEPRECATED_GridCellNode = class extends ElementNode {
      /** @internal */
      constructor(colSpan, key) {
        super(key);
        this.__colSpan = colSpan;
        this.__rowSpan = 1;
      }
      exportJSON() {
        return {
          ...super.exportJSON(),
          colSpan: this.__colSpan,
          rowSpan: this.__rowSpan,
        };
      }
      getColSpan() {
        return this.__colSpan;
      }
      setColSpan(colSpan) {
        this.getWritable().__colSpan = colSpan;
        return this;
      }
      getRowSpan() {
        return this.__rowSpan;
      }
      setRowSpan(rowSpan) {
        this.getWritable().__rowSpan = rowSpan;
        return this;
      }
    };
    function DEPRECATED_$isGridCellNode(node) {
      return node instanceof DEPRECATED_GridCellNode;
    }
    const DEPRECATED_GridNode = class extends ElementNode {};
    function DEPRECATED_$isGridNode(node) {
      return node instanceof DEPRECATED_GridNode;
    }
    const DEPRECATED_GridRowNode = class extends ElementNode {};
    function DEPRECATED_$isGridRowNode(node) {
      return node instanceof DEPRECATED_GridRowNode;
    }
    exports.$INTERNAL_isPointSelection = $INTERNAL_isPointSelection;
    exports.$addUpdateTag = $addUpdateTag;
    exports.$applyNodeReplacement = $applyNodeReplacement;
    exports.$copyNode = $copyNode;
    exports.$createLineBreakNode = $createLineBreakNode;
    exports.$createNodeSelection = $createNodeSelection;
    exports.$createParagraphNode = $createParagraphNode;
    exports.$createPoint = $createPoint;
    exports.$createRangeSelection = $createRangeSelection;
    exports.$createTabNode = $createTabNode;
    exports.$createTextNode = $createTextNode;
    exports.$getAdjacentNode = $getAdjacentNode;
    exports.$getNearestNodeFromDOMNode = $getNearestNodeFromDOMNode;
    exports.$getNearestRootOrShadowRoot = $getNearestRootOrShadowRoot;
    exports.$getNodeByKey = $getNodeByKey;
    exports.$getPreviousSelection = $getPreviousSelection;
    exports.$getRoot = $getRoot;
    exports.$getSelection = $getSelection;
    exports.$getTextContent = $getTextContent;
    exports.$hasAncestor = $hasAncestor;
    exports.$hasUpdateTag = $hasUpdateTag;
    exports.$insertNodes = $insertNodes;
    exports.$isBlockElementNode = $isBlockElementNode;
    exports.$isDecoratorNode = $isDecoratorNode;
    exports.$isElementNode = $isElementNode;
    exports.$isInlineElementOrDecoratorNode = $isInlineElementOrDecoratorNode;
    exports.$isLeafNode = $isLeafNode;
    exports.$isLineBreakNode = $isLineBreakNode;
    exports.$isNodeSelection = $isNodeSelection;
    exports.$isParagraphNode = $isParagraphNode;
    exports.$isRangeSelection = $isRangeSelection;
    exports.$isRootNode = $isRootNode;
    exports.$isRootOrShadowRoot = $isRootOrShadowRoot;
    exports.$isTabNode = $isTabNode;
    exports.$isTextNode = $isTextNode;
    exports.$nodesOfType = $nodesOfType;
    exports.$normalizeSelection__EXPERIMENTAL = $normalizeSelection;
    exports.$parseSerializedNode = $parseSerializedNode;
    exports.$selectAll = $selectAll;
    exports.$setCompositionKey = $setCompositionKey;
    exports.$setSelection = $setSelection;
    exports.$splitNode = $splitNode;
    exports.BLUR_COMMAND = BLUR_COMMAND;
    exports.CAN_REDO_COMMAND = CAN_REDO_COMMAND;
    exports.CAN_UNDO_COMMAND = CAN_UNDO_COMMAND;
    exports.CLEAR_EDITOR_COMMAND = CLEAR_EDITOR_COMMAND;
    exports.CLEAR_HISTORY_COMMAND = CLEAR_HISTORY_COMMAND;
    exports.CLICK_COMMAND = CLICK_COMMAND;
    exports.COMMAND_PRIORITY_CRITICAL = COMMAND_PRIORITY_CRITICAL;
    exports.COMMAND_PRIORITY_EDITOR = COMMAND_PRIORITY_EDITOR;
    exports.COMMAND_PRIORITY_HIGH = COMMAND_PRIORITY_HIGH;
    exports.COMMAND_PRIORITY_LOW = COMMAND_PRIORITY_LOW;
    exports.COMMAND_PRIORITY_NORMAL = COMMAND_PRIORITY_NORMAL;
    exports.CONTROLLED_TEXT_INSERTION_COMMAND = CONTROLLED_TEXT_INSERTION_COMMAND;
    exports.COPY_COMMAND = COPY_COMMAND;
    exports.CUT_COMMAND = CUT_COMMAND;
    exports.DELETE_CHARACTER_COMMAND = DELETE_CHARACTER_COMMAND;
    exports.DELETE_LINE_COMMAND = DELETE_LINE_COMMAND;
    exports.DELETE_WORD_COMMAND = DELETE_WORD_COMMAND;
    exports.DEPRECATED_$computeGridMap = DEPRECATED_$computeGridMap;
    exports.DEPRECATED_$getGridCellNodeRect = DEPRECATED_$getGridCellNodeRect;
    exports.DEPRECATED_$getNodeTriplet = DEPRECATED_$getNodeTriplet;
    exports.DEPRECATED_$isGridCellNode = DEPRECATED_$isGridCellNode;
    exports.DEPRECATED_$isGridNode = DEPRECATED_$isGridNode;
    exports.DEPRECATED_$isGridRowNode = DEPRECATED_$isGridRowNode;
    exports.DEPRECATED_GridCellNode = DEPRECATED_GridCellNode;
    exports.DEPRECATED_GridNode = DEPRECATED_GridNode;
    exports.DEPRECATED_GridRowNode = DEPRECATED_GridRowNode;
    exports.DRAGEND_COMMAND = DRAGEND_COMMAND;
    exports.DRAGOVER_COMMAND = DRAGOVER_COMMAND;
    exports.DRAGSTART_COMMAND = DRAGSTART_COMMAND;
    exports.DROP_COMMAND = DROP_COMMAND;
    exports.DecoratorNode = DecoratorNode;
    exports.ElementNode = ElementNode;
    exports.FOCUS_COMMAND = FOCUS_COMMAND;
    exports.FORMAT_ELEMENT_COMMAND = FORMAT_ELEMENT_COMMAND;
    exports.FORMAT_TEXT_COMMAND = FORMAT_TEXT_COMMAND;
    exports.INDENT_CONTENT_COMMAND = INDENT_CONTENT_COMMAND;
    exports.INSERT_LINE_BREAK_COMMAND = INSERT_LINE_BREAK_COMMAND;
    exports.INSERT_PARAGRAPH_COMMAND = INSERT_PARAGRAPH_COMMAND;
    exports.INSERT_TAB_COMMAND = INSERT_TAB_COMMAND;
    exports.INTERNAL_PointSelection = INTERNAL_PointSelection;
    exports.KEY_ARROW_DOWN_COMMAND = KEY_ARROW_DOWN_COMMAND;
    exports.KEY_ARROW_LEFT_COMMAND = KEY_ARROW_LEFT_COMMAND;
    exports.KEY_ARROW_RIGHT_COMMAND = KEY_ARROW_RIGHT_COMMAND;
    exports.KEY_ARROW_UP_COMMAND = KEY_ARROW_UP_COMMAND;
    exports.KEY_BACKSPACE_COMMAND = KEY_BACKSPACE_COMMAND;
    exports.KEY_DELETE_COMMAND = KEY_DELETE_COMMAND;
    exports.KEY_DOWN_COMMAND = KEY_DOWN_COMMAND;
    exports.KEY_ENTER_COMMAND = KEY_ENTER_COMMAND;
    exports.KEY_ESCAPE_COMMAND = KEY_ESCAPE_COMMAND;
    exports.KEY_MODIFIER_COMMAND = KEY_MODIFIER_COMMAND;
    exports.KEY_SPACE_COMMAND = KEY_SPACE_COMMAND;
    exports.KEY_TAB_COMMAND = KEY_TAB_COMMAND;
    exports.LineBreakNode = LineBreakNode;
    exports.MOVE_TO_END = MOVE_TO_END;
    exports.MOVE_TO_START = MOVE_TO_START;
    exports.OUTDENT_CONTENT_COMMAND = OUTDENT_CONTENT_COMMAND;
    exports.PASTE_COMMAND = PASTE_COMMAND;
    exports.ParagraphNode = ParagraphNode;
    exports.REDO_COMMAND = REDO_COMMAND;
    exports.REMOVE_TEXT_COMMAND = REMOVE_TEXT_COMMAND;
    exports.RootNode = RootNode;
    exports.SELECTION_CHANGE_COMMAND = SELECTION_CHANGE_COMMAND;
    exports.SELECTION_INSERT_CLIPBOARD_NODES_COMMAND = SELECTION_INSERT_CLIPBOARD_NODES_COMMAND;
    exports.SELECT_ALL_COMMAND = SELECT_ALL_COMMAND;
    exports.TabNode = TabNode;
    exports.TextNode = TextNode;
    exports.UNDO_COMMAND = UNDO_COMMAND;
    exports.createCommand = createCommand;
    exports.createEditor = createEditor;
    exports.getNearestEditorFromDOMNode = getNearestEditorFromDOMNode;
    exports.isCurrentlyReadOnlyMode = isCurrentlyReadOnlyMode;
    exports.isHTMLAnchorElement = isHTMLAnchorElement;
    exports.isHTMLElement = isHTMLElement2;
    exports.isSelectionCapturedInDecoratorInput = isSelectionCapturedInDecoratorInput;
    exports.isSelectionWithinEditor = isSelectionWithinEditor;
  },
});

// node_modules/lexical/Lexical.js
const require_Lexical = __commonJS({
  "node_modules/lexical/Lexical.js"(exports, module) {
    const Lexical = true ? require_Lexical_dev() : null;
    module.exports = Lexical;
  },
});

// node_modules/@lexical/react/LexicalComposerContext.dev.js
const require_LexicalComposerContext_dev = __commonJS({
  "node_modules/@lexical/react/LexicalComposerContext.dev.js"(exports) {
    const react = require_react();
    const LexicalComposerContext2 = /* @__PURE__ */ react.createContext(null);
    function createLexicalComposerContext(parent, theme2) {
      let parentContext = null;
      if (parent != null) {
        parentContext = parent[1];
      }
      function getTheme() {
        if (theme2 != null) {
          return theme2;
        }
        return parentContext != null ? parentContext.getTheme() : null;
      }
      return {
        getTheme,
      };
    }
    function useLexicalComposerContext() {
      const composerContext = react.useContext(LexicalComposerContext2);
      if (composerContext == null) {
        throw Error("LexicalComposerContext.useLexicalComposerContext: cannot find a LexicalComposerContext");
      }
      return composerContext;
    }
    exports.LexicalComposerContext = LexicalComposerContext2;
    exports.createLexicalComposerContext = createLexicalComposerContext;
    exports.useLexicalComposerContext = useLexicalComposerContext;
  },
});

// node_modules/@lexical/react/LexicalComposerContext.js
const require_LexicalComposerContext = __commonJS({
  "node_modules/@lexical/react/LexicalComposerContext.js"(exports, module) {
    const LexicalComposerContext2 = true ? require_LexicalComposerContext_dev() : null;
    module.exports = LexicalComposerContext2;
  },
});

// node_modules/@lexical/react/LexicalComposer.dev.js
const require_LexicalComposer_dev = __commonJS({
  "node_modules/@lexical/react/LexicalComposer.dev.js"(exports) {
    const LexicalComposerContext2 = require_LexicalComposerContext();
    const lexical2 = require_Lexical();
    const React2 = require_react();
    const CAN_USE_DOM =
      typeof window !== "undefined" &&
      typeof window.document !== "undefined" &&
      typeof window.document.createElement !== "undefined";
    const useLayoutEffectImpl = CAN_USE_DOM ? React2.useLayoutEffect : React2.useEffect;
    const useLayoutEffect = useLayoutEffectImpl;
    const HISTORY_MERGE_OPTIONS = {
      tag: "history-merge",
    };
    function LexicalComposer2({ initialConfig, children }) {
      const composerContext = React2.useMemo(
        () => {
          const {
            theme: theme2,
            namespace,
            editor__DEPRECATED: initialEditor,
            nodes,
            onError: onError2,
            editorState: initialEditorState,
            html,
          } = initialConfig;
          const context = LexicalComposerContext2.createLexicalComposerContext(null, theme2);
          let editor = initialEditor || null;
          if (editor === null) {
            const newEditor = lexical2.createEditor({
              editable: initialConfig.editable,
              html,
              namespace,
              nodes,
              onError: (error) => onError2(error, newEditor),
              theme: theme2,
            });
            initializeEditor(newEditor, initialEditorState);
            editor = newEditor;
          }
          return [editor, context];
        },
        // We only do this for init
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [],
      );
      useLayoutEffect(() => {
        const isEditable = initialConfig.editable;
        const [editor] = composerContext;
        editor.setEditable(isEditable !== void 0 ? isEditable : true);
      }, []);
      return /* @__PURE__ */ React2.createElement(
        LexicalComposerContext2.LexicalComposerContext.Provider,
        {
          value: composerContext,
        },
        children,
      );
    }
    function initializeEditor(editor, initialEditorState) {
      if (initialEditorState === null) {
        return;
      }
      if (initialEditorState === void 0) {
        editor.update(() => {
          const root = lexical2.$getRoot();
          if (root.isEmpty()) {
            const paragraph = lexical2.$createParagraphNode();
            root.append(paragraph);
            const activeElement = CAN_USE_DOM ? document.activeElement : null;
            if (
              lexical2.$getSelection() !== null ||
              (activeElement !== null && activeElement === editor.getRootElement())
            ) {
              paragraph.select();
            }
          }
        }, HISTORY_MERGE_OPTIONS);
      } else if (initialEditorState !== null) {
        switch (typeof initialEditorState) {
          case "string": {
            const parsedEditorState = editor.parseEditorState(initialEditorState);
            editor.setEditorState(parsedEditorState, HISTORY_MERGE_OPTIONS);
            break;
          }
          case "object": {
            editor.setEditorState(initialEditorState, HISTORY_MERGE_OPTIONS);
            break;
          }
          case "function": {
            editor.update(() => {
              const root = lexical2.$getRoot();
              if (root.isEmpty()) {
                initialEditorState(editor);
              }
            }, HISTORY_MERGE_OPTIONS);
            break;
          }
        }
      }
    }
    exports.LexicalComposer = LexicalComposer2;
  },
});

// node_modules/@lexical/react/LexicalComposer.js
const require_LexicalComposer = __commonJS({
  "node_modules/@lexical/react/LexicalComposer.js"(exports, module) {
    const LexicalComposer2 = true ? require_LexicalComposer_dev() : null;
    module.exports = LexicalComposer2;
  },
});

// node_modules/@lexical/react/useLexicalEditable.dev.js
const require_useLexicalEditable_dev = __commonJS({
  "node_modules/@lexical/react/useLexicalEditable.dev.js"(exports, module) {
    const LexicalComposerContext2 = require_LexicalComposerContext();
    const react = require_react();
    const CAN_USE_DOM =
      typeof window !== "undefined" &&
      typeof window.document !== "undefined" &&
      typeof window.document.createElement !== "undefined";
    const useLayoutEffectImpl = CAN_USE_DOM ? react.useLayoutEffect : react.useEffect;
    const useLayoutEffect = useLayoutEffectImpl;
    function useLexicalSubscription(subscription2) {
      const [editor] = LexicalComposerContext2.useLexicalComposerContext();
      const initializedSubscription = react.useMemo(() => subscription2(editor), [editor, subscription2]);
      const valueRef = react.useRef(initializedSubscription.initialValueFn());
      const [value, setValue] = react.useState(valueRef.current);
      useLayoutEffect(() => {
        const { initialValueFn, subscribe } = initializedSubscription;
        const currentValue = initialValueFn();
        if (valueRef.current !== currentValue) {
          valueRef.current = currentValue;
          setValue(currentValue);
        }
        return subscribe((newValue) => {
          valueRef.current = newValue;
          setValue(newValue);
        });
      }, [initializedSubscription, subscription2]);
      return value;
    }
    function subscription(editor) {
      return {
        initialValueFn: () => editor.isEditable(),
        subscribe: (callback) => {
          return editor.registerEditableListener(callback);
        },
      };
    }
    function useLexicalEditable() {
      return useLexicalSubscription(subscription);
    }
    module.exports = useLexicalEditable;
  },
});

// node_modules/@lexical/react/useLexicalEditable.js
const require_useLexicalEditable = __commonJS({
  "node_modules/@lexical/react/useLexicalEditable.js"(exports, module) {
    const useLexicalEditable = true ? require_useLexicalEditable_dev() : null;
    module.exports = useLexicalEditable;
  },
});

// node_modules/@lexical/text/LexicalText.dev.js
const require_LexicalText_dev = __commonJS({
  "node_modules/@lexical/text/LexicalText.dev.js"(exports) {
    const lexical2 = require_Lexical();
    function $findTextIntersectionFromCharacters(root, targetCharacters) {
      let node = root.getFirstChild();
      let currentCharacters = 0;
      mainLoop: while (node !== null) {
        if (lexical2.$isElementNode(node)) {
          const child = node.getFirstChild();
          if (child !== null) {
            node = child;
            continue;
          }
        } else if (lexical2.$isTextNode(node)) {
          const characters = node.getTextContentSize();
          if (currentCharacters + characters > targetCharacters) {
            return {
              node,
              offset: targetCharacters - currentCharacters,
            };
          }
          currentCharacters += characters;
        }
        const sibling = node.getNextSibling();
        if (sibling !== null) {
          node = sibling;
          continue;
        }
        let parent = node.getParent();
        while (parent !== null) {
          const parentSibling = parent.getNextSibling();
          if (parentSibling !== null) {
            node = parentSibling;
            continue mainLoop;
          }
          parent = parent.getParent();
        }
        break;
      }
      return null;
    }
    function $isRootTextContentEmpty(isEditorComposing, trim = true) {
      if (isEditorComposing) {
        return false;
      }
      let text2 = $rootTextContent();
      if (trim) {
        text2 = text2.trim();
      }
      return text2 === "";
    }
    function $isRootTextContentEmptyCurry(isEditorComposing, trim) {
      return () => $isRootTextContentEmpty(isEditorComposing, trim);
    }
    function $rootTextContent() {
      const root = lexical2.$getRoot();
      return root.getTextContent();
    }
    function $canShowPlaceholder(isComposing) {
      if (!$isRootTextContentEmpty(isComposing, false)) {
        return false;
      }
      const root = lexical2.$getRoot();
      const children = root.getChildren();
      const childrenLength = children.length;
      if (childrenLength > 1) {
        return false;
      }
      for (let i = 0; i < childrenLength; i++) {
        const topBlock = children[i];
        if (lexical2.$isDecoratorNode(topBlock)) {
          return false;
        }
        if (lexical2.$isElementNode(topBlock)) {
          if (!lexical2.$isParagraphNode(topBlock)) {
            return false;
          }
          if (topBlock.__indent !== 0) {
            return false;
          }
          const topBlockChildren = topBlock.getChildren();
          const topBlockChildrenLength = topBlockChildren.length;
          for (let s = 0; s < topBlockChildrenLength; s++) {
            const child = topBlockChildren[i];
            if (!lexical2.$isTextNode(child)) {
              return false;
            }
          }
        }
      }
      return true;
    }
    function $canShowPlaceholderCurry(isEditorComposing) {
      return () => $canShowPlaceholder(isEditorComposing);
    }
    function registerLexicalTextEntity(editor, getMatch, targetNode, createNode) {
      const isTargetNode = (node) => {
        return node instanceof targetNode;
      };
      const replaceWithSimpleText = (node) => {
        const textNode = lexical2.$createTextNode(node.getTextContent());
        textNode.setFormat(node.getFormat());
        node.replace(textNode);
      };
      const getMode = (node) => {
        return node.getLatest().__mode;
      };
      const textNodeTransform = (node) => {
        if (!node.isSimpleText()) {
          return;
        }
        const prevSibling = node.getPreviousSibling();
        let text2 = node.getTextContent();
        let currentNode = node;
        let match;
        if (lexical2.$isTextNode(prevSibling)) {
          const previousText = prevSibling.getTextContent();
          const combinedText = previousText + text2;
          const prevMatch = getMatch(combinedText);
          if (isTargetNode(prevSibling)) {
            if (prevMatch === null || getMode(prevSibling) !== 0) {
              replaceWithSimpleText(prevSibling);
              return;
            }
            const diff = prevMatch.end - previousText.length;
            if (diff > 0) {
              const concatText = text2.slice(0, diff);
              const newTextContent = previousText + concatText;
              prevSibling.select();
              prevSibling.setTextContent(newTextContent);
              if (diff === text2.length) {
                node.remove();
              } else {
                const remainingText = text2.slice(diff);
                node.setTextContent(remainingText);
              }
              return;
            }
          } else if (prevMatch === null || prevMatch.start < previousText.length) {
            return;
          }
        }
        while (true) {
          match = getMatch(text2);
          let nextText = match === null ? "" : text2.slice(match.end);
          text2 = nextText;
          if (nextText === "") {
            const nextSibling = currentNode.getNextSibling();
            if (lexical2.$isTextNode(nextSibling)) {
              nextText = currentNode.getTextContent() + nextSibling.getTextContent();
              const nextMatch = getMatch(nextText);
              if (nextMatch === null) {
                if (isTargetNode(nextSibling)) {
                  replaceWithSimpleText(nextSibling);
                } else {
                  nextSibling.markDirty();
                }
                return;
              }
              if (nextMatch.start !== 0) {
                return;
              }
            }
          } else {
            const nextMatch = getMatch(nextText);
            if (nextMatch !== null && nextMatch.start === 0) {
              return;
            }
          }
          if (match === null) {
            return;
          }
          if (match.start === 0 && lexical2.$isTextNode(prevSibling) && prevSibling.isTextEntity()) {
            continue;
          }
          let nodeToReplace;
          if (match.start === 0) {
            [nodeToReplace, currentNode] = currentNode.splitText(match.end);
          } else {
            [, nodeToReplace, currentNode] = currentNode.splitText(match.start, match.end);
          }
          const replacementNode = createNode(nodeToReplace);
          replacementNode.setFormat(nodeToReplace.getFormat());
          nodeToReplace.replace(replacementNode);
          if (currentNode == null) {
            return;
          }
        }
      };
      const reverseNodeTransform = (node) => {
        const text2 = node.getTextContent();
        const match = getMatch(text2);
        if (match === null || match.start !== 0) {
          replaceWithSimpleText(node);
          return;
        }
        if (text2.length > match.end) {
          node.splitText(match.end);
          return;
        }
        const prevSibling = node.getPreviousSibling();
        if (lexical2.$isTextNode(prevSibling) && prevSibling.isTextEntity()) {
          replaceWithSimpleText(prevSibling);
          replaceWithSimpleText(node);
        }
        const nextSibling = node.getNextSibling();
        if (lexical2.$isTextNode(nextSibling) && nextSibling.isTextEntity()) {
          replaceWithSimpleText(nextSibling);
          if (isTargetNode(node)) {
            replaceWithSimpleText(node);
          }
        }
      };
      const removePlainTextTransform = editor.registerNodeTransform(lexical2.TextNode, textNodeTransform);
      const removeReverseNodeTransform = editor.registerNodeTransform(targetNode, reverseNodeTransform);
      return [removePlainTextTransform, removeReverseNodeTransform];
    }
    exports.$canShowPlaceholder = $canShowPlaceholder;
    exports.$canShowPlaceholderCurry = $canShowPlaceholderCurry;
    exports.$findTextIntersectionFromCharacters = $findTextIntersectionFromCharacters;
    exports.$isRootTextContentEmpty = $isRootTextContentEmpty;
    exports.$isRootTextContentEmptyCurry = $isRootTextContentEmptyCurry;
    exports.$rootTextContent = $rootTextContent;
    exports.registerLexicalTextEntity = registerLexicalTextEntity;
  },
});

// node_modules/@lexical/text/LexicalText.js
const require_LexicalText = __commonJS({
  "node_modules/@lexical/text/LexicalText.js"(exports, module) {
    const LexicalText = true ? require_LexicalText_dev() : null;
    module.exports = LexicalText;
  },
});

// node_modules/@lexical/selection/LexicalSelection.dev.js
const require_LexicalSelection_dev = __commonJS({
  "node_modules/@lexical/selection/LexicalSelection.dev.js"(exports) {
    const lexical2 = require_Lexical();
    const CSS_TO_STYLES = /* @__PURE__ */ new Map();
    function getDOMTextNode(element) {
      let node = element;
      while (node != null) {
        if (node.nodeType === Node.TEXT_NODE) {
          return node;
        }
        node = node.firstChild;
      }
      return null;
    }
    function getDOMIndexWithinParent(node) {
      const parent = node.parentNode;
      if (parent == null) {
        throw new Error("Should never happen");
      }
      return [parent, Array.from(parent.childNodes).indexOf(node)];
    }
    function createDOMRange(editor, anchorNode, _anchorOffset, focusNode, _focusOffset) {
      const anchorKey = anchorNode.getKey();
      const focusKey = focusNode.getKey();
      const range = document.createRange();
      let anchorDOM = editor.getElementByKey(anchorKey);
      let focusDOM = editor.getElementByKey(focusKey);
      let anchorOffset = _anchorOffset;
      let focusOffset = _focusOffset;
      if (lexical2.$isTextNode(anchorNode)) {
        anchorDOM = getDOMTextNode(anchorDOM);
      }
      if (lexical2.$isTextNode(focusNode)) {
        focusDOM = getDOMTextNode(focusDOM);
      }
      if (anchorNode === void 0 || focusNode === void 0 || anchorDOM === null || focusDOM === null) {
        return null;
      }
      if (anchorDOM.nodeName === "BR") {
        [anchorDOM, anchorOffset] = getDOMIndexWithinParent(anchorDOM);
      }
      if (focusDOM.nodeName === "BR") {
        [focusDOM, focusOffset] = getDOMIndexWithinParent(focusDOM);
      }
      const firstChild = anchorDOM.firstChild;
      if (
        anchorDOM === focusDOM &&
        firstChild != null &&
        firstChild.nodeName === "BR" &&
        anchorOffset === 0 &&
        focusOffset === 0
      ) {
        focusOffset = 1;
      }
      try {
        range.setStart(anchorDOM, anchorOffset);
        range.setEnd(focusDOM, focusOffset);
      } catch (e) {
        return null;
      }
      if (range.collapsed && (anchorOffset !== focusOffset || anchorKey !== focusKey)) {
        range.setStart(focusDOM, focusOffset);
        range.setEnd(anchorDOM, anchorOffset);
      }
      return range;
    }
    function createRectsFromDOMRange(editor, range) {
      const rootElement = editor.getRootElement();
      if (rootElement === null) {
        return [];
      }
      const rootRect = rootElement.getBoundingClientRect();
      const computedStyle = getComputedStyle(rootElement);
      const rootPadding = Number.parseFloat(computedStyle.paddingLeft) + Number.parseFloat(computedStyle.paddingRight);
      const selectionRects = Array.from(range.getClientRects());
      let selectionRectsLength = selectionRects.length;
      selectionRects.sort((a, b) => {
        const top = a.top - b.top;
        if (Math.abs(top) <= 3) {
          return a.left - b.left;
        }
        return top;
      });
      let prevRect;
      for (let i = 0; i < selectionRectsLength; i++) {
        const selectionRect = selectionRects[i];
        const isOverlappingRect =
          prevRect &&
          prevRect.top <= selectionRect.top &&
          prevRect.top + prevRect.height > selectionRect.top &&
          prevRect.left + prevRect.width > selectionRect.left;
        const selectionSpansElement = selectionRect.width + rootPadding === rootRect.width;
        if (isOverlappingRect || selectionSpansElement) {
          selectionRects.splice(i--, 1);
          selectionRectsLength--;
          continue;
        }
        prevRect = selectionRect;
      }
      return selectionRects;
    }
    function getStyleObjectFromRawCSS(css) {
      const styleObject = {};
      const styles = css.split(";");
      for (const style of styles) {
        if (style !== "") {
          const [key, value] = style.split(/:([^]+)/);
          if (key && value) {
            styleObject[key.trim()] = value.trim();
          }
        }
      }
      return styleObject;
    }
    function getStyleObjectFromCSS(css) {
      let value = CSS_TO_STYLES.get(css);
      if (value === void 0) {
        value = getStyleObjectFromRawCSS(css);
        CSS_TO_STYLES.set(css, value);
      }
      Object.freeze(value);
      return value;
    }
    function getCSSFromStyleObject(styles) {
      let css = "";
      for (const style in styles) {
        if (style) {
          css += `${style}: ${styles[style]};`;
        }
      }
      return css;
    }
    function $updateElementNodeProperties(target, source) {
      target.__first = source.__first;
      target.__last = source.__last;
      target.__size = source.__size;
      target.__format = source.__format;
      target.__indent = source.__indent;
      target.__dir = source.__dir;
      return target;
    }
    function $updateTextNodeProperties(target, source) {
      target.__format = source.__format;
      target.__style = source.__style;
      target.__mode = source.__mode;
      target.__detail = source.__detail;
      return target;
    }
    function $cloneWithProperties(node) {
      const constructor = node.constructor;
      const clone = constructor.clone(node);
      clone.__parent = node.__parent;
      clone.__next = node.__next;
      clone.__prev = node.__prev;
      if (lexical2.$isElementNode(node) && lexical2.$isElementNode(clone)) {
        return $updateElementNodeProperties(clone, node);
      }
      if (lexical2.$isTextNode(node) && lexical2.$isTextNode(clone)) {
        return $updateTextNodeProperties(clone, node);
      }
      return clone;
    }
    function $sliceSelectedTextNodeContent(selection, textNode) {
      if (
        textNode.isSelected(selection) &&
        !textNode.isSegmented() &&
        !textNode.isToken() &&
        lexical2.$INTERNAL_isPointSelection(selection)
      ) {
        const anchorNode = selection.anchor.getNode();
        const focusNode = selection.focus.getNode();
        const isAnchor = textNode.is(anchorNode);
        const isFocus = textNode.is(focusNode);
        if (isAnchor || isFocus) {
          const isBackward = selection.isBackward();
          const [anchorOffset, focusOffset] = selection.getCharacterOffsets();
          const isSame = anchorNode.is(focusNode);
          const isFirst = textNode.is(isBackward ? focusNode : anchorNode);
          const isLast = textNode.is(isBackward ? anchorNode : focusNode);
          let startOffset = 0;
          let endOffset = void 0;
          if (isSame) {
            startOffset = anchorOffset > focusOffset ? focusOffset : anchorOffset;
            endOffset = anchorOffset > focusOffset ? anchorOffset : focusOffset;
          } else if (isFirst) {
            const offset = isBackward ? focusOffset : anchorOffset;
            startOffset = offset;
            endOffset = void 0;
          } else if (isLast) {
            const offset = isBackward ? anchorOffset : focusOffset;
            startOffset = 0;
            endOffset = offset;
          }
          textNode.__text = textNode.__text.slice(startOffset, endOffset);
          return textNode;
        }
      }
      return textNode;
    }
    function $isAtNodeEnd(point) {
      if (point.type === "text") {
        return point.offset === point.getNode().getTextContentSize();
      }
      const node = point.getNode();
      if (!lexical2.$isElementNode(node)) {
        throw Error("isAtNodeEnd: node must be a TextNode or ElementNode");
      }
      return point.offset === node.getChildrenSize();
    }
    function trimTextContentFromAnchor(editor, anchor, delCount) {
      let currentNode = anchor.getNode();
      let remaining = delCount;
      if (lexical2.$isElementNode(currentNode)) {
        const descendantNode = currentNode.getDescendantByIndex(anchor.offset);
        if (descendantNode !== null) {
          currentNode = descendantNode;
        }
      }
      while (remaining > 0 && currentNode !== null) {
        if (lexical2.$isElementNode(currentNode)) {
          const lastDescendant = currentNode.getLastDescendant();
          if (lastDescendant !== null) {
            currentNode = lastDescendant;
          }
        }
        let nextNode = currentNode.getPreviousSibling();
        let additionalElementWhitespace = 0;
        if (nextNode === null) {
          let parent = currentNode.getParentOrThrow();
          let parentSibling = parent.getPreviousSibling();
          while (parentSibling === null) {
            parent = parent.getParent();
            if (parent === null) {
              nextNode = null;
              break;
            }
            parentSibling = parent.getPreviousSibling();
          }
          if (parent !== null) {
            additionalElementWhitespace = parent.isInline() ? 0 : 2;
            nextNode = parentSibling;
          }
        }
        let text2 = currentNode.getTextContent();
        if (text2 === "" && lexical2.$isElementNode(currentNode) && !currentNode.isInline()) {
          text2 = "\n\n";
        }
        const currentNodeSize = text2.length;
        if (!lexical2.$isTextNode(currentNode) || remaining >= currentNodeSize) {
          const parent = currentNode.getParent();
          currentNode.remove();
          if (parent != null && parent.getChildrenSize() === 0 && !lexical2.$isRootNode(parent)) {
            parent.remove();
          }
          remaining -= currentNodeSize + additionalElementWhitespace;
          currentNode = nextNode;
        } else {
          const key = currentNode.getKey();
          const prevTextContent = editor.getEditorState().read(() => {
            const prevNode = lexical2.$getNodeByKey(key);
            if (lexical2.$isTextNode(prevNode) && prevNode.isSimpleText()) {
              return prevNode.getTextContent();
            }
            return null;
          });
          const offset = currentNodeSize - remaining;
          const slicedText = text2.slice(0, offset);
          if (prevTextContent !== null && prevTextContent !== text2) {
            const prevSelection = lexical2.$getPreviousSelection();
            let target = currentNode;
            if (!currentNode.isSimpleText()) {
              const textNode = lexical2.$createTextNode(prevTextContent);
              currentNode.replace(textNode);
              target = textNode;
            } else {
              currentNode.setTextContent(prevTextContent);
            }
            if (lexical2.$isRangeSelection(prevSelection) && prevSelection.isCollapsed()) {
              const prevOffset = prevSelection.anchor.offset;
              target.select(prevOffset, prevOffset);
            }
          } else if (currentNode.isSimpleText()) {
            const isSelected = anchor.key === key;
            let anchorOffset = anchor.offset;
            if (anchorOffset < remaining) {
              anchorOffset = currentNodeSize;
            }
            const splitStart = isSelected ? anchorOffset - remaining : 0;
            const splitEnd = isSelected ? anchorOffset : offset;
            if (isSelected && splitStart === 0) {
              const [excessNode] = currentNode.splitText(splitStart, splitEnd);
              excessNode.remove();
            } else {
              const [, excessNode] = currentNode.splitText(splitStart, splitEnd);
              excessNode.remove();
            }
          } else {
            const textNode = lexical2.$createTextNode(slicedText);
            currentNode.replace(textNode);
          }
          remaining = 0;
        }
      }
    }
    function $addNodeStyle(node) {
      const CSSText = node.getStyle();
      const styles = getStyleObjectFromRawCSS(CSSText);
      CSS_TO_STYLES.set(CSSText, styles);
    }
    function $patchStyle(target, patch) {
      const prevStyles = getStyleObjectFromCSS("getStyle" in target ? target.getStyle() : target.style);
      const newStyles = Object.entries(patch).reduce(
        (styles, [key, value]) => {
          if (value === null) {
            delete styles[key];
          } else {
            styles[key] = value;
          }
          return styles;
        },
        {
          ...prevStyles,
        },
      );
      const newCSSText = getCSSFromStyleObject(newStyles);
      target.setStyle(newCSSText);
      CSS_TO_STYLES.set(newCSSText, newStyles);
    }
    function $patchStyleText(selection, patch) {
      const selectedNodes = selection.getNodes();
      const selectedNodesLength = selectedNodes.length;
      if (!lexical2.$isRangeSelection(selection)) {
        const cellSelection = lexical2.$createRangeSelection();
        const cellSelectionAnchor = cellSelection.anchor;
        const cellSelectionFocus = cellSelection.focus;
        for (let i = 0; i < selectedNodesLength; i++) {
          const node = selectedNodes[i];
          if (lexical2.DEPRECATED_$isGridCellNode(node)) {
            cellSelectionAnchor.set(node.getKey(), 0, "element");
            cellSelectionFocus.set(node.getKey(), node.getChildrenSize(), "element");
            $patchStyleText(lexical2.$normalizeSelection__EXPERIMENTAL(cellSelection), patch);
          }
        }
        lexical2.$setSelection(selection);
        return;
      }
      const lastIndex = selectedNodesLength - 1;
      let firstNode = selectedNodes[0];
      let lastNode = selectedNodes[lastIndex];
      if (selection.isCollapsed() && lexical2.$isRangeSelection(selection)) {
        $patchStyle(selection, patch);
        return;
      }
      const anchor = selection.anchor;
      const focus = selection.focus;
      const firstNodeText = firstNode.getTextContent();
      const firstNodeTextLength = firstNodeText.length;
      const focusOffset = focus.offset;
      let anchorOffset = anchor.offset;
      const isBefore = anchor.isBefore(focus);
      let startOffset = isBefore ? anchorOffset : focusOffset;
      let endOffset = isBefore ? focusOffset : anchorOffset;
      const startType = isBefore ? anchor.type : focus.type;
      const endType = isBefore ? focus.type : anchor.type;
      const endKey = isBefore ? focus.key : anchor.key;
      if (lexical2.$isTextNode(firstNode) && startOffset === firstNodeTextLength) {
        const nextSibling = firstNode.getNextSibling();
        if (lexical2.$isTextNode(nextSibling)) {
          anchorOffset = 0;
          startOffset = 0;
          firstNode = nextSibling;
        }
      }
      if (selectedNodes.length === 1) {
        if (lexical2.$isTextNode(firstNode)) {
          startOffset = startType === "element" ? 0 : anchorOffset > focusOffset ? focusOffset : anchorOffset;
          endOffset =
            endType === "element" ? firstNodeTextLength : anchorOffset > focusOffset ? anchorOffset : focusOffset;
          if (startOffset === endOffset) {
            return;
          }
          if (startOffset === 0 && endOffset === firstNodeTextLength) {
            $patchStyle(firstNode, patch);
            firstNode.select(startOffset, endOffset);
          } else {
            const splitNodes = firstNode.splitText(startOffset, endOffset);
            const replacement = startOffset === 0 ? splitNodes[0] : splitNodes[1];
            $patchStyle(replacement, patch);
            replacement.select(0, endOffset - startOffset);
          }
        }
      } else {
        if (lexical2.$isTextNode(firstNode) && startOffset < firstNode.getTextContentSize()) {
          if (startOffset !== 0) {
            firstNode = firstNode.splitText(startOffset)[1];
            startOffset = 0;
            anchor.set(firstNode.getKey(), startOffset, "text");
          }
          $patchStyle(firstNode, patch);
        }
        if (lexical2.$isTextNode(lastNode)) {
          const lastNodeText = lastNode.getTextContent();
          const lastNodeTextLength = lastNodeText.length;
          if (lastNode.__key !== endKey && endOffset !== 0) {
            endOffset = lastNodeTextLength;
          }
          if (endOffset !== lastNodeTextLength) {
            [lastNode] = lastNode.splitText(endOffset);
          }
          if (endOffset !== 0) {
            $patchStyle(lastNode, patch);
          }
        }
        for (let i = 1; i < lastIndex; i++) {
          const selectedNode = selectedNodes[i];
          const selectedNodeKey = selectedNode.getKey();
          if (
            lexical2.$isTextNode(selectedNode) &&
            selectedNodeKey !== firstNode.getKey() &&
            selectedNodeKey !== lastNode.getKey() &&
            !selectedNode.isToken()
          ) {
            $patchStyle(selectedNode, patch);
          }
        }
      }
    }
    function $setBlocksType(selection, createElement2) {
      if (selection.anchor.key === "root") {
        const element = createElement2();
        const root = lexical2.$getRoot();
        const firstChild = root.getFirstChild();
        if (firstChild) {
          firstChild.replace(element, true);
        } else {
          root.append(element);
        }
        return;
      }
      const nodes = selection.getNodes();
      const firstSelectedBlock = $getAncestor(selection.anchor.getNode(), INTERNAL_$isBlock);
      if (firstSelectedBlock && nodes.indexOf(firstSelectedBlock) === -1) {
        nodes.push(firstSelectedBlock);
      }
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        if (!INTERNAL_$isBlock(node)) {
          continue;
        }
        if (!lexical2.$isElementNode(node)) {
          throw Error("Expected block node to be an ElementNode");
        }
        const targetElement = createElement2();
        targetElement.setFormat(node.getFormatType());
        targetElement.setIndent(node.getIndent());
        node.replace(targetElement, true);
      }
    }
    function isPointAttached(point) {
      return point.getNode().isAttached();
    }
    function $removeParentEmptyElements(startingNode) {
      let node = startingNode;
      while (node !== null && !lexical2.$isRootOrShadowRoot(node)) {
        const latest = node.getLatest();
        const parentNode = node.getParent();
        if (latest.getChildrenSize() === 0) {
          node.remove(true);
        }
        node = parentNode;
      }
    }
    function $wrapNodes(selection, createElement2, wrappingElement = null) {
      const nodes = selection.getNodes();
      const nodesLength = nodes.length;
      const anchor = selection.anchor;
      if (
        nodesLength === 0 ||
        (nodesLength === 1 && anchor.type === "element" && anchor.getNode().getChildrenSize() === 0)
      ) {
        const target = anchor.type === "text" ? anchor.getNode().getParentOrThrow() : anchor.getNode();
        const children = target.getChildren();
        let element = createElement2();
        element.setFormat(target.getFormatType());
        element.setIndent(target.getIndent());
        children.forEach((child) => element.append(child));
        if (wrappingElement) {
          element = wrappingElement.append(element);
        }
        target.replace(element);
        return;
      }
      let topLevelNode = null;
      let descendants = [];
      for (let i = 0; i < nodesLength; i++) {
        const node = nodes[i];
        if (lexical2.$isRootOrShadowRoot(node)) {
          $wrapNodesImpl(selection, descendants, descendants.length, createElement2, wrappingElement);
          descendants = [];
          topLevelNode = node;
        } else if (topLevelNode === null || (topLevelNode !== null && lexical2.$hasAncestor(node, topLevelNode))) {
          descendants.push(node);
        } else {
          $wrapNodesImpl(selection, descendants, descendants.length, createElement2, wrappingElement);
          descendants = [node];
        }
      }
      $wrapNodesImpl(selection, descendants, descendants.length, createElement2, wrappingElement);
    }
    function $wrapNodesImpl(selection, nodes, nodesLength, createElement2, wrappingElement = null) {
      if (nodes.length === 0) {
        return;
      }
      const firstNode = nodes[0];
      const elementMapping = /* @__PURE__ */ new Map();
      const elements = [];
      let target = lexical2.$isElementNode(firstNode) ? firstNode : firstNode.getParentOrThrow();
      if (target.isInline()) {
        target = target.getParentOrThrow();
      }
      let targetIsPrevSibling = false;
      while (target !== null) {
        const prevSibling = target.getPreviousSibling();
        if (prevSibling !== null) {
          target = prevSibling;
          targetIsPrevSibling = true;
          break;
        }
        target = target.getParentOrThrow();
        if (lexical2.$isRootOrShadowRoot(target)) {
          break;
        }
      }
      const emptyElements = /* @__PURE__ */ new Set();
      for (let i = 0; i < nodesLength; i++) {
        const node = nodes[i];
        if (lexical2.$isElementNode(node) && node.getChildrenSize() === 0) {
          emptyElements.add(node.getKey());
        }
      }
      const movedNodes = /* @__PURE__ */ new Set();
      for (let i = 0; i < nodesLength; i++) {
        const node = nodes[i];
        let parent = node.getParent();
        if (parent?.isInline()) {
          parent = parent.getParent();
        }
        if (parent !== null && lexical2.$isLeafNode(node) && !movedNodes.has(node.getKey())) {
          const parentKey = parent.getKey();
          if (elementMapping.get(parentKey) === void 0) {
            const targetElement = createElement2();
            targetElement.setFormat(parent.getFormatType());
            targetElement.setIndent(parent.getIndent());
            elements.push(targetElement);
            elementMapping.set(parentKey, targetElement);
            parent.getChildren().forEach((child) => {
              targetElement.append(child);
              movedNodes.add(child.getKey());
              if (lexical2.$isElementNode(child)) {
                child.getChildrenKeys().forEach((key) => movedNodes.add(key));
              }
            });
            $removeParentEmptyElements(parent);
          }
        } else if (emptyElements.has(node.getKey())) {
          if (!lexical2.$isElementNode(node)) {
            throw Error("Expected node in emptyElements to be an ElementNode");
          }
          const targetElement = createElement2();
          targetElement.setFormat(node.getFormatType());
          targetElement.setIndent(node.getIndent());
          elements.push(targetElement);
          node.remove(true);
        }
      }
      if (wrappingElement !== null) {
        for (let i = 0; i < elements.length; i++) {
          const element = elements[i];
          wrappingElement.append(element);
        }
      }
      let lastElement = null;
      if (lexical2.$isRootOrShadowRoot(target)) {
        if (targetIsPrevSibling) {
          if (wrappingElement !== null) {
            target.insertAfter(wrappingElement);
          } else {
            for (let i = elements.length - 1; i >= 0; i--) {
              const element = elements[i];
              target.insertAfter(element);
            }
          }
        } else {
          const firstChild = target.getFirstChild();
          if (lexical2.$isElementNode(firstChild)) {
            target = firstChild;
          }
          if (firstChild === null) {
            if (wrappingElement) {
              target.append(wrappingElement);
            } else {
              for (let i = 0; i < elements.length; i++) {
                const element = elements[i];
                target.append(element);
                lastElement = element;
              }
            }
          } else {
            if (wrappingElement !== null) {
              firstChild.insertBefore(wrappingElement);
            } else {
              for (let i = 0; i < elements.length; i++) {
                const element = elements[i];
                firstChild.insertBefore(element);
                lastElement = element;
              }
            }
          }
        }
      } else {
        if (wrappingElement) {
          target.insertAfter(wrappingElement);
        } else {
          for (let i = elements.length - 1; i >= 0; i--) {
            const element = elements[i];
            target.insertAfter(element);
            lastElement = element;
          }
        }
      }
      const prevSelection = lexical2.$getPreviousSelection();
      if (
        lexical2.$isRangeSelection(prevSelection) &&
        isPointAttached(prevSelection.anchor) &&
        isPointAttached(prevSelection.focus)
      ) {
        lexical2.$setSelection(prevSelection.clone());
      } else if (lastElement !== null) {
        lastElement.selectEnd();
      } else {
        selection.dirty = true;
      }
    }
    function $shouldOverrideDefaultCharacterSelection(selection, isBackward) {
      const possibleNode = lexical2.$getAdjacentNode(selection.focus, isBackward);
      return (
        (lexical2.$isDecoratorNode(possibleNode) && !possibleNode.isIsolated()) ||
        (lexical2.$isElementNode(possibleNode) && !possibleNode.isInline() && !possibleNode.canBeEmpty())
      );
    }
    function $moveCaretSelection(selection, isHoldingShift, isBackward, granularity) {
      selection.modify(isHoldingShift ? "extend" : "move", isBackward, granularity);
    }
    function $isParentElementRTL(selection) {
      const anchorNode = selection.anchor.getNode();
      const parent = lexical2.$isRootNode(anchorNode) ? anchorNode : anchorNode.getParentOrThrow();
      return parent.getDirection() === "rtl";
    }
    function $moveCharacter(selection, isHoldingShift, isBackward) {
      const isRTL2 = $isParentElementRTL(selection);
      $moveCaretSelection(selection, isHoldingShift, isBackward ? !isRTL2 : isRTL2, "character");
    }
    function $selectAll(selection) {
      const anchor = selection.anchor;
      const focus = selection.focus;
      const anchorNode = anchor.getNode();
      const topParent = anchorNode.getTopLevelElementOrThrow();
      const root = topParent.getParentOrThrow();
      let firstNode = root.getFirstDescendant();
      let lastNode = root.getLastDescendant();
      let firstType = "element";
      let lastType = "element";
      let lastOffset = 0;
      if (lexical2.$isTextNode(firstNode)) {
        firstType = "text";
      } else if (!lexical2.$isElementNode(firstNode) && firstNode !== null) {
        firstNode = firstNode.getParentOrThrow();
      }
      if (lexical2.$isTextNode(lastNode)) {
        lastType = "text";
        lastOffset = lastNode.getTextContentSize();
      } else if (!lexical2.$isElementNode(lastNode) && lastNode !== null) {
        lastNode = lastNode.getParentOrThrow();
      }
      if (firstNode && lastNode) {
        anchor.set(firstNode.getKey(), 0, firstType);
        focus.set(lastNode.getKey(), lastOffset, lastType);
      }
    }
    function $getNodeStyleValueForProperty(node, styleProperty, defaultValue) {
      const css = node.getStyle();
      const styleObject = getStyleObjectFromCSS(css);
      if (styleObject !== null) {
        return styleObject[styleProperty] || defaultValue;
      }
      return defaultValue;
    }
    function $getSelectionStyleValueForProperty(selection, styleProperty, defaultValue = "") {
      let styleValue = null;
      const nodes = selection.getNodes();
      const anchor = selection.anchor;
      const focus = selection.focus;
      const isBackward = selection.isBackward();
      const endOffset = isBackward ? focus.offset : anchor.offset;
      const endNode = isBackward ? focus.getNode() : anchor.getNode();
      if (selection.isCollapsed() && selection.style !== "") {
        const css = selection.style;
        const styleObject = getStyleObjectFromCSS(css);
        if (styleObject !== null && styleProperty in styleObject) {
          return styleObject[styleProperty];
        }
      }
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        if (i !== 0 && endOffset === 0 && node.is(endNode)) {
          continue;
        }
        if (lexical2.$isTextNode(node)) {
          const nodeStyleValue = $getNodeStyleValueForProperty(node, styleProperty, defaultValue);
          if (styleValue === null) {
            styleValue = nodeStyleValue;
          } else if (styleValue !== nodeStyleValue) {
            styleValue = "";
            break;
          }
        }
      }
      return styleValue === null ? defaultValue : styleValue;
    }
    function INTERNAL_$isBlock(node) {
      if (lexical2.$isDecoratorNode(node) && !node.isInline()) {
        return true;
      }
      if (!lexical2.$isElementNode(node) || lexical2.$isRootOrShadowRoot(node)) {
        return false;
      }
      const firstChild = node.getFirstChild();
      const isLeafElement =
        firstChild === null ||
        lexical2.$isLineBreakNode(firstChild) ||
        lexical2.$isTextNode(firstChild) ||
        firstChild.isInline();
      return !node.isInline() && node.canBeEmpty() !== false && isLeafElement;
    }
    function $getAncestor(node, predicate) {
      let parent = node;
      while (parent !== null && parent.getParent() !== null && !predicate(parent)) {
        parent = parent.getParentOrThrow();
      }
      return predicate(parent) ? parent : null;
    }
    exports.$addNodeStyle = $addNodeStyle;
    exports.$cloneWithProperties = $cloneWithProperties;
    exports.$getSelectionStyleValueForProperty = $getSelectionStyleValueForProperty;
    exports.$isAtNodeEnd = $isAtNodeEnd;
    exports.$isParentElementRTL = $isParentElementRTL;
    exports.$moveCaretSelection = $moveCaretSelection;
    exports.$moveCharacter = $moveCharacter;
    exports.$patchStyleText = $patchStyleText;
    exports.$selectAll = $selectAll;
    exports.$setBlocksType = $setBlocksType;
    exports.$shouldOverrideDefaultCharacterSelection = $shouldOverrideDefaultCharacterSelection;
    exports.$sliceSelectedTextNodeContent = $sliceSelectedTextNodeContent;
    exports.$wrapNodes = $wrapNodes;
    exports.createDOMRange = createDOMRange;
    exports.createRectsFromDOMRange = createRectsFromDOMRange;
    exports.getStyleObjectFromCSS = getStyleObjectFromCSS;
    exports.trimTextContentFromAnchor = trimTextContentFromAnchor;
  },
});

// node_modules/@lexical/selection/LexicalSelection.js
const require_LexicalSelection = __commonJS({
  "node_modules/@lexical/selection/LexicalSelection.js"(exports, module) {
    const LexicalSelection = true ? require_LexicalSelection_dev() : null;
    module.exports = LexicalSelection;
  },
});

// node_modules/@lexical/utils/LexicalUtils.dev.js
const require_LexicalUtils_dev = __commonJS({
  "node_modules/@lexical/utils/LexicalUtils.dev.js"(exports) {
    const selection = require_LexicalSelection();
    const lexical2 = require_Lexical();
    function mergeRegister(...func) {
      return () => {
        func.forEach((f) => f());
      };
    }
    function px(value) {
      return `${value}px`;
    }
    const mutationObserverConfig = {
      attributes: true,
      characterData: true,
      childList: true,
      subtree: true,
    };
    function positionNodeOnRange(editor, range, onReposition) {
      let rootDOMNode = null;
      let parentDOMNode = null;
      let observer = null;
      let lastNodes = [];
      const wrapperNode = document.createElement("div");
      function position() {
        if (!(rootDOMNode !== null)) {
          throw Error("Unexpected null rootDOMNode");
        }
        if (!(parentDOMNode !== null)) {
          throw Error("Unexpected null parentDOMNode");
        }
        const { left: rootLeft, top: rootTop } = rootDOMNode.getBoundingClientRect();
        const parentDOMNode_ = parentDOMNode;
        const rects = selection.createRectsFromDOMRange(editor, range);
        if (!wrapperNode.isConnected) {
          parentDOMNode_.append(wrapperNode);
        }
        let hasRepositioned = false;
        for (let i = 0; i < rects.length; i++) {
          const rect = rects[i];
          const rectNode = lastNodes[i] || document.createElement("div");
          const rectNodeStyle = rectNode.style;
          if (rectNodeStyle.position !== "absolute") {
            rectNodeStyle.position = "absolute";
            hasRepositioned = true;
          }
          const left = px(rect.left - rootLeft);
          if (rectNodeStyle.left !== left) {
            rectNodeStyle.left = left;
            hasRepositioned = true;
          }
          const top = px(rect.top - rootTop);
          if (rectNodeStyle.top !== top) {
            rectNode.style.top = top;
            hasRepositioned = true;
          }
          const width = px(rect.width);
          if (rectNodeStyle.width !== width) {
            rectNode.style.width = width;
            hasRepositioned = true;
          }
          const height = px(rect.height);
          if (rectNodeStyle.height !== height) {
            rectNode.style.height = height;
            hasRepositioned = true;
          }
          if (rectNode.parentNode !== wrapperNode) {
            wrapperNode.append(rectNode);
            hasRepositioned = true;
          }
          lastNodes[i] = rectNode;
        }
        while (lastNodes.length > rects.length) {
          lastNodes.pop();
        }
        if (hasRepositioned) {
          onReposition(lastNodes);
        }
      }
      function stop() {
        parentDOMNode = null;
        rootDOMNode = null;
        if (observer !== null) {
          observer.disconnect();
        }
        observer = null;
        wrapperNode.remove();
        for (const node of lastNodes) {
          node.remove();
        }
        lastNodes = [];
      }
      function restart() {
        const currentRootDOMNode = editor.getRootElement();
        if (currentRootDOMNode === null) {
          return stop();
        }
        const currentParentDOMNode = currentRootDOMNode.parentElement;
        if (!(currentParentDOMNode instanceof HTMLElement)) {
          return stop();
        }
        stop();
        rootDOMNode = currentRootDOMNode;
        parentDOMNode = currentParentDOMNode;
        observer = new MutationObserver((mutations) => {
          const nextRootDOMNode = editor.getRootElement();
          const nextParentDOMNode = nextRootDOMNode?.parentElement;
          if (nextRootDOMNode !== rootDOMNode || nextParentDOMNode !== parentDOMNode) {
            return restart();
          }
          for (const mutation of mutations) {
            if (!wrapperNode.contains(mutation.target)) {
              return position();
            }
          }
        });
        observer.observe(currentParentDOMNode, mutationObserverConfig);
        position();
      }
      const removeRootListener = editor.registerRootListener(restart);
      return () => {
        removeRootListener();
        stop();
      };
    }
    function markSelection(editor, onReposition) {
      let previousAnchorNode = null;
      let previousAnchorOffset = null;
      let previousFocusNode = null;
      let previousFocusOffset = null;
      let removeRangeListener = () => {};
      function compute(editorState) {
        editorState.read(() => {
          const selection2 = lexical2.$getSelection();
          if (!lexical2.$isRangeSelection(selection2)) {
            previousAnchorNode = null;
            previousAnchorOffset = null;
            previousFocusNode = null;
            previousFocusOffset = null;
            removeRangeListener();
            removeRangeListener = () => {};
            return;
          }
          const { anchor, focus } = selection2;
          const currentAnchorNode = anchor.getNode();
          const currentAnchorNodeKey = currentAnchorNode.getKey();
          const currentAnchorOffset = anchor.offset;
          const currentFocusNode = focus.getNode();
          const currentFocusNodeKey = currentFocusNode.getKey();
          const currentFocusOffset = focus.offset;
          const currentAnchorNodeDOM = editor.getElementByKey(currentAnchorNodeKey);
          const currentFocusNodeDOM = editor.getElementByKey(currentFocusNodeKey);
          const differentAnchorDOM =
            previousAnchorNode === null ||
            currentAnchorNodeDOM === null ||
            currentAnchorOffset !== previousAnchorOffset ||
            currentAnchorNodeKey !== previousAnchorNode.getKey() ||
            (currentAnchorNode !== previousAnchorNode &&
              (!(previousAnchorNode instanceof lexical2.TextNode) ||
                currentAnchorNode.updateDOM(previousAnchorNode, currentAnchorNodeDOM, editor._config)));
          const differentFocusDOM =
            previousFocusNode === null ||
            currentFocusNodeDOM === null ||
            currentFocusOffset !== previousFocusOffset ||
            currentFocusNodeKey !== previousFocusNode.getKey() ||
            (currentFocusNode !== previousFocusNode &&
              (!(previousFocusNode instanceof lexical2.TextNode) ||
                currentFocusNode.updateDOM(previousFocusNode, currentFocusNodeDOM, editor._config)));
          if (differentAnchorDOM || differentFocusDOM) {
            const anchorHTMLElement = editor.getElementByKey(anchor.getNode().getKey());
            const focusHTMLElement = editor.getElementByKey(focus.getNode().getKey());
            if (
              anchorHTMLElement !== null &&
              focusHTMLElement !== null &&
              anchorHTMLElement.tagName === "SPAN" &&
              focusHTMLElement.tagName === "SPAN"
            ) {
              const range = document.createRange();
              let firstHTMLElement;
              let firstOffset;
              let lastHTMLElement;
              let lastOffset;
              if (focus.isBefore(anchor)) {
                firstHTMLElement = focusHTMLElement;
                firstOffset = focus.offset;
                lastHTMLElement = anchorHTMLElement;
                lastOffset = anchor.offset;
              } else {
                firstHTMLElement = anchorHTMLElement;
                firstOffset = anchor.offset;
                lastHTMLElement = focusHTMLElement;
                lastOffset = focus.offset;
              }
              const firstTextNode = firstHTMLElement.firstChild;
              if (!(firstTextNode !== null)) {
                throw Error("Expected text node to be first child of span");
              }
              const lastTextNode = lastHTMLElement.firstChild;
              if (!(lastTextNode !== null)) {
                throw Error("Expected text node to be first child of span");
              }
              range.setStart(firstTextNode, firstOffset);
              range.setEnd(lastTextNode, lastOffset);
              removeRangeListener();
              removeRangeListener = positionNodeOnRange(editor, range, (domNodes) => {
                for (const domNode of domNodes) {
                  const domNodeStyle = domNode.style;
                  if (domNodeStyle.background !== "Highlight") {
                    domNodeStyle.background = "Highlight";
                  }
                  if (domNodeStyle.color !== "HighlightText") {
                    domNodeStyle.color = "HighlightText";
                  }
                  if (domNodeStyle.zIndex !== "-1") {
                    domNodeStyle.zIndex = "-1";
                  }
                  if (domNodeStyle.pointerEvents !== "none") {
                    domNodeStyle.pointerEvents = "none";
                  }
                  if (domNodeStyle.marginTop !== px(-1.5)) {
                    domNodeStyle.marginTop = px(-1.5);
                  }
                  if (domNodeStyle.paddingTop !== px(4)) {
                    domNodeStyle.paddingTop = px(4);
                  }
                  if (domNodeStyle.paddingBottom !== px(0)) {
                    domNodeStyle.paddingBottom = px(0);
                  }
                }
                if (onReposition !== void 0) {
                  onReposition(domNodes);
                }
              });
            }
          }
          previousAnchorNode = currentAnchorNode;
          previousAnchorOffset = currentAnchorOffset;
          previousFocusNode = currentFocusNode;
          previousFocusOffset = currentFocusOffset;
        });
      }
      compute(editor.getEditorState());
      return mergeRegister(
        editor.registerUpdateListener(({ editorState }) => compute(editorState)),
        removeRangeListener,
        () => {
          removeRangeListener();
        },
      );
    }
    function addClassNamesToElement(element, ...classNames) {
      classNames.forEach((className) => {
        if (typeof className === "string") {
          const classesToAdd = className.split(" ").filter((n) => n !== "");
          element.classList.add(...classesToAdd);
        }
      });
    }
    function removeClassNamesFromElement(element, ...classNames) {
      classNames.forEach((className) => {
        if (typeof className === "string") {
          element.classList.remove(...className.split(" "));
        }
      });
    }
    function isMimeType(file, acceptableMimeTypes) {
      for (const acceptableType of acceptableMimeTypes) {
        if (file.type.startsWith(acceptableType)) {
          return true;
        }
      }
      return false;
    }
    function mediaFileReader(files, acceptableMimeTypes) {
      const filesIterator = files[Symbol.iterator]();
      return new Promise((resolve, reject) => {
        const processed = [];
        const handleNextFile = () => {
          const { done, value: file } = filesIterator.next();
          if (done) {
            return resolve(processed);
          }
          const fileReader = new FileReader();
          fileReader.addEventListener("error", reject);
          fileReader.addEventListener("load", () => {
            const result = fileReader.result;
            if (typeof result === "string") {
              processed.push({
                file,
                result,
              });
            }
            handleNextFile();
          });
          if (isMimeType(file, acceptableMimeTypes)) {
            fileReader.readAsDataURL(file);
          } else {
            handleNextFile();
          }
        };
        handleNextFile();
      });
    }
    function $dfs(startingNode, endingNode) {
      const nodes = [];
      const start = (startingNode || lexical2.$getRoot()).getLatest();
      const end = endingNode || (lexical2.$isElementNode(start) ? start.getLastDescendant() : start);
      let node = start;
      let depth = $getDepth(node);
      while (node !== null && !node.is(end)) {
        nodes.push({
          depth,
          node,
        });
        if (lexical2.$isElementNode(node) && node.getChildrenSize() > 0) {
          node = node.getFirstChild();
          depth++;
        } else {
          let sibling = null;
          while (sibling === null && node !== null) {
            sibling = node.getNextSibling();
            if (sibling === null) {
              node = node.getParent();
              depth--;
            } else {
              node = sibling;
            }
          }
        }
      }
      if (node?.is(end)) {
        nodes.push({
          depth,
          node,
        });
      }
      return nodes;
    }
    function $getDepth(node) {
      let innerNode = node;
      let depth = 0;
      while ((innerNode = innerNode.getParent()) !== null) {
        depth++;
      }
      return depth;
    }
    function $getNearestNodeOfType(node, klass) {
      let parent = node;
      while (parent != null) {
        if (parent instanceof klass) {
          return parent;
        }
        parent = parent.getParent();
      }
      return null;
    }
    function $getNearestBlockElementAncestorOrThrow(startNode) {
      const blockNode = $findMatchingParent(startNode, (node) => lexical2.$isElementNode(node) && !node.isInline());
      if (!lexical2.$isElementNode(blockNode)) {
        throw Error(`Expected node ${startNode.__key} to have closest block element node.`);
      }
      return blockNode;
    }
    const $findMatchingParent = (startingNode, findFn) => {
      let curr = startingNode;
      while (curr !== lexical2.$getRoot() && curr != null) {
        if (findFn(curr)) {
          return curr;
        }
        curr = curr.getParent();
      }
      return null;
    };
    function registerNestedElementResolver(editor, targetNode, cloneNode, handleOverlap) {
      const $isTargetNode = (node) => {
        return node instanceof targetNode;
      };
      const $findMatch = (node) => {
        const children = node.getChildren();
        for (let i = 0; i < children.length; i++) {
          const child = children[i];
          if ($isTargetNode(child)) {
            return null;
          }
        }
        let parentNode = node;
        let childNode = node;
        while (parentNode !== null) {
          childNode = parentNode;
          parentNode = parentNode.getParent();
          if ($isTargetNode(parentNode)) {
            return {
              child: childNode,
              parent: parentNode,
            };
          }
        }
        return null;
      };
      const elementNodeTransform = (node) => {
        const match = $findMatch(node);
        if (match !== null) {
          const { child, parent } = match;
          if (child.is(node)) {
            handleOverlap(parent, node);
            const nextSiblings = child.getNextSiblings();
            const nextSiblingsLength = nextSiblings.length;
            parent.insertAfter(child);
            if (nextSiblingsLength !== 0) {
              const newParent = cloneNode(parent);
              child.insertAfter(newParent);
              for (let i = 0; i < nextSiblingsLength; i++) {
                newParent.append(nextSiblings[i]);
              }
            }
            if (!parent.canBeEmpty() && parent.getChildrenSize() === 0) {
              parent.remove();
            }
          }
        }
      };
      return editor.registerNodeTransform(targetNode, elementNodeTransform);
    }
    function $restoreEditorState(editor, editorState) {
      const FULL_RECONCILE = 2;
      const nodeMap = /* @__PURE__ */ new Map();
      const activeEditorState = editor._pendingEditorState;
      for (const [key, node] of editorState._nodeMap) {
        const clone = selection.$cloneWithProperties(node);
        if (lexical2.$isTextNode(clone)) {
          if (!lexical2.$isTextNode(node)) {
            throw Error("Expected node be a TextNode");
          }
          clone.__text = node.__text;
        }
        nodeMap.set(key, clone);
      }
      if (activeEditorState) {
        activeEditorState._nodeMap = nodeMap;
      }
      editor._dirtyType = FULL_RECONCILE;
      const selection$1 = editorState._selection;
      lexical2.$setSelection(selection$1 === null ? null : selection$1.clone());
    }
    function $insertNodeToNearestRoot(node) {
      const selection2 = lexical2.$getSelection() || lexical2.$getPreviousSelection();
      if (lexical2.$isRangeSelection(selection2)) {
        const { focus } = selection2;
        const focusNode = focus.getNode();
        const focusOffset = focus.offset;
        if (lexical2.$isRootOrShadowRoot(focusNode)) {
          const focusChild = focusNode.getChildAtIndex(focusOffset);
          if (focusChild == null) {
            focusNode.append(node);
          } else {
            focusChild.insertBefore(node);
          }
          node.selectNext();
        } else {
          let splitNode;
          let splitOffset;
          if (lexical2.$isTextNode(focusNode)) {
            splitNode = focusNode.getParentOrThrow();
            splitOffset = focusNode.getIndexWithinParent();
            if (focusOffset > 0) {
              splitOffset += 1;
              focusNode.splitText(focusOffset);
            }
          } else {
            splitNode = focusNode;
            splitOffset = focusOffset;
          }
          const [, rightTree] = lexical2.$splitNode(splitNode, splitOffset);
          rightTree.insertBefore(node);
          rightTree.selectStart();
        }
      } else {
        if (selection2 != null) {
          const nodes = selection2.getNodes();
          nodes[nodes.length - 1].getTopLevelElementOrThrow().insertAfter(node);
        } else {
          const root = lexical2.$getRoot();
          root.append(node);
        }
        const paragraphNode = lexical2.$createParagraphNode();
        node.insertAfter(paragraphNode);
        paragraphNode.select();
      }
      return node.getLatest();
    }
    function $wrapNodeInElement(node, createElementNode) {
      const elementNode = createElementNode();
      node.replace(elementNode);
      elementNode.append(node);
      return elementNode;
    }
    function objectKlassEquals(object, objectClass) {
      return object !== null ? Object.getPrototypeOf(object).constructor.name === objectClass.name : false;
    }
    function $filter(nodes, filterFn) {
      const result = [];
      for (let i = 0; i < nodes.length; i++) {
        const node = filterFn(nodes[i]);
        if (node !== null) {
          result.push(node);
        }
      }
      return result;
    }
    function $insertFirst(parent, node) {
      const firstChild = parent.getFirstChild();
      if (firstChild !== null) {
        firstChild.insertBefore(node);
      } else {
        parent.append(node);
      }
    }
    exports.$splitNode = lexical2.$splitNode;
    exports.isHTMLAnchorElement = lexical2.isHTMLAnchorElement;
    exports.isHTMLElement = lexical2.isHTMLElement;
    exports.$dfs = $dfs;
    exports.$filter = $filter;
    exports.$findMatchingParent = $findMatchingParent;
    exports.$getNearestBlockElementAncestorOrThrow = $getNearestBlockElementAncestorOrThrow;
    exports.$getNearestNodeOfType = $getNearestNodeOfType;
    exports.$insertFirst = $insertFirst;
    exports.$insertNodeToNearestRoot = $insertNodeToNearestRoot;
    exports.$restoreEditorState = $restoreEditorState;
    exports.$wrapNodeInElement = $wrapNodeInElement;
    exports.addClassNamesToElement = addClassNamesToElement;
    exports.isMimeType = isMimeType;
    exports.markSelection = markSelection;
    exports.mediaFileReader = mediaFileReader;
    exports.mergeRegister = mergeRegister;
    exports.objectKlassEquals = objectKlassEquals;
    exports.positionNodeOnRange = positionNodeOnRange;
    exports.registerNestedElementResolver = registerNestedElementResolver;
    exports.removeClassNamesFromElement = removeClassNamesFromElement;
  },
});

// node_modules/@lexical/utils/LexicalUtils.js
const require_LexicalUtils = __commonJS({
  "node_modules/@lexical/utils/LexicalUtils.js"(exports, module) {
    const LexicalUtils = true ? require_LexicalUtils_dev() : null;
    module.exports = LexicalUtils;
  },
});

// node_modules/@lexical/dragon/LexicalDragon.dev.js
const require_LexicalDragon_dev = __commonJS({
  "node_modules/@lexical/dragon/LexicalDragon.dev.js"(exports) {
    const lexical2 = require_Lexical();
    function registerDragonSupport(editor) {
      const origin = window.location.origin;
      const handler = (event) => {
        if (event.origin !== origin) {
          return;
        }
        const rootElement = editor.getRootElement();
        if (document.activeElement !== rootElement) {
          return;
        }
        const data = event.data;
        if (typeof data === "string") {
          let parsedData;
          try {
            parsedData = JSON.parse(data);
          } catch (e) {
            return;
          }
          if (parsedData && parsedData.protocol === "nuanria_messaging" && parsedData.type === "request") {
            const payload = parsedData.payload;
            if (payload && payload.functionId === "makeChanges") {
              const args = payload.args;
              if (args) {
                const [elementStart, elementLength, text2, selStart, selLength, formatCommand] = args;
                editor.update(() => {
                  const selection = lexical2.$getSelection();
                  if (lexical2.$isRangeSelection(selection)) {
                    const anchor = selection.anchor;
                    let anchorNode = anchor.getNode();
                    let setSelStart = 0;
                    let setSelEnd = 0;
                    if (lexical2.$isTextNode(anchorNode)) {
                      if (elementStart >= 0 && elementLength >= 0) {
                        setSelStart = elementStart;
                        setSelEnd = elementStart + elementLength;
                        selection.setTextNodeRange(anchorNode, setSelStart, anchorNode, setSelEnd);
                      }
                    }
                    if (setSelStart !== setSelEnd || text2 !== "") {
                      selection.insertRawText(text2);
                      anchorNode = anchor.getNode();
                    }
                    if (lexical2.$isTextNode(anchorNode)) {
                      setSelStart = selStart;
                      setSelEnd = selStart + selLength;
                      const anchorNodeTextLength = anchorNode.getTextContentSize();
                      setSelStart = setSelStart > anchorNodeTextLength ? anchorNodeTextLength : setSelStart;
                      setSelEnd = setSelEnd > anchorNodeTextLength ? anchorNodeTextLength : setSelEnd;
                      selection.setTextNodeRange(anchorNode, setSelStart, anchorNode, setSelEnd);
                    }
                    event.stopImmediatePropagation();
                  }
                });
              }
            }
          }
        }
      };
      window.addEventListener("message", handler, true);
      return () => {
        window.removeEventListener("message", handler, true);
      };
    }
    exports.registerDragonSupport = registerDragonSupport;
  },
});

// node_modules/@lexical/dragon/LexicalDragon.js
const require_LexicalDragon = __commonJS({
  "node_modules/@lexical/dragon/LexicalDragon.js"(exports, module) {
    const LexicalDragon = true ? require_LexicalDragon_dev() : null;
    module.exports = LexicalDragon;
  },
});

// node_modules/@lexical/html/LexicalHtml.dev.js
const require_LexicalHtml_dev = __commonJS({
  "node_modules/@lexical/html/LexicalHtml.dev.js"(exports) {
    const selection = require_LexicalSelection();
    const utils = require_LexicalUtils();
    const lexical2 = require_Lexical();
    function $generateNodesFromDOM(editor, dom) {
      const elements = dom.body ? dom.body.childNodes : [];
      let lexicalNodes = [];
      for (let i = 0; i < elements.length; i++) {
        const element = elements[i];
        if (!IGNORE_TAGS.has(element.nodeName)) {
          const lexicalNode = $createNodesFromDOM(element, editor);
          if (lexicalNode !== null) {
            lexicalNodes = lexicalNodes.concat(lexicalNode);
          }
        }
      }
      return lexicalNodes;
    }
    function $generateHtmlFromNodes(editor, selection2) {
      if (typeof document === "undefined" || typeof window === "undefined") {
        throw new Error(
          "To use $generateHtmlFromNodes in headless mode please initialize a headless browser implementation such as JSDom before calling this function.",
        );
      }
      const container = document.createElement("div");
      const root = lexical2.$getRoot();
      const topLevelChildren = root.getChildren();
      for (let i = 0; i < topLevelChildren.length; i++) {
        const topLevelNode = topLevelChildren[i];
        $appendNodesToHTML(editor, topLevelNode, container, selection2);
      }
      return container.innerHTML;
    }
    function $appendNodesToHTML(editor, currentNode, parentElement, selection$1 = null) {
      let shouldInclude = selection$1 != null ? currentNode.isSelected(selection$1) : true;
      const shouldExclude = lexical2.$isElementNode(currentNode) && currentNode.excludeFromCopy("html");
      let target = currentNode;
      if (selection$1 !== null) {
        let clone = selection.$cloneWithProperties(currentNode);
        clone =
          lexical2.$isTextNode(clone) && selection$1 != null
            ? selection.$sliceSelectedTextNodeContent(selection$1, clone)
            : clone;
        target = clone;
      }
      const children = lexical2.$isElementNode(target) ? target.getChildren() : [];
      const registeredNode = editor._nodes.get(target.getType());
      let exportOutput;
      if (registeredNode && registeredNode.exportDOM !== void 0) {
        exportOutput = registeredNode.exportDOM(editor, target);
      } else {
        exportOutput = target.exportDOM(editor);
      }
      const { element, after } = exportOutput;
      if (!element) {
        return false;
      }
      const fragment = document.createDocumentFragment();
      for (let i = 0; i < children.length; i++) {
        const childNode = children[i];
        const shouldIncludeChild = $appendNodesToHTML(editor, childNode, fragment, selection$1);
        if (
          !shouldInclude &&
          lexical2.$isElementNode(currentNode) &&
          shouldIncludeChild &&
          currentNode.extractWithChild(childNode, selection$1, "html")
        ) {
          shouldInclude = true;
        }
      }
      if (shouldInclude && !shouldExclude) {
        if (utils.isHTMLElement(element)) {
          element.append(fragment);
        }
        parentElement.append(element);
        if (after) {
          const newElement = after.call(target, element);
          if (newElement) element.replaceWith(newElement);
        }
      } else {
        parentElement.append(fragment);
      }
      return shouldInclude;
    }
    function getConversionFunction(domNode, editor) {
      const { nodeName } = domNode;
      const cachedConversions = editor._htmlConversions.get(nodeName.toLowerCase());
      let currentConversion = null;
      if (cachedConversions !== void 0) {
        for (const cachedConversion of cachedConversions) {
          const domConversion = cachedConversion(domNode);
          if (
            domConversion !== null &&
            (currentConversion === null || (currentConversion.priority || 0) < (domConversion.priority || 0))
          ) {
            currentConversion = domConversion;
          }
        }
      }
      return currentConversion !== null ? currentConversion.conversion : null;
    }
    const IGNORE_TAGS = /* @__PURE__ */ new Set(["STYLE", "SCRIPT"]);
    function $createNodesFromDOM(node, editor, forChildMap, parentLexicalNode) {
      let lexicalNodes = [];
      if (IGNORE_TAGS.has(node.nodeName)) {
        return lexicalNodes;
      }
      let currentLexicalNode = null;
      const transformFunction = getConversionFunction(node, editor);
      const transformOutput = transformFunction ? transformFunction(node) : null;
      let postTransform = null;
      if (transformOutput !== null) {
        postTransform = transformOutput.after;
        const transformNodes = transformOutput.node;
        currentLexicalNode = Array.isArray(transformNodes) ? transformNodes[transformNodes.length - 1] : transformNodes;
        if (currentLexicalNode !== null) {
          for (const [, forChildFunction] of forChildMap) {
            currentLexicalNode = forChildFunction(currentLexicalNode, parentLexicalNode);
            if (!currentLexicalNode) {
              break;
            }
          }
          if (currentLexicalNode) {
            lexicalNodes.push(...(Array.isArray(transformNodes) ? transformNodes : [currentLexicalNode]));
          }
        }
        if (transformOutput.forChild != null) {
          forChildMap.set(node.nodeName, transformOutput.forChild);
        }
      }
      const children = node.childNodes;
      let childLexicalNodes = [];
      for (let i = 0; i < children.length; i++) {
        childLexicalNodes.push(...$createNodesFromDOM(children[i], editor, new Map(forChildMap), currentLexicalNode));
      }
      if (postTransform != null) {
        childLexicalNodes = postTransform(childLexicalNodes);
      }
      if (currentLexicalNode == null) {
        lexicalNodes = lexicalNodes.concat(childLexicalNodes);
      } else {
        if (lexical2.$isElementNode(currentLexicalNode)) {
          currentLexicalNode.append(...childLexicalNodes);
        }
      }
      return lexicalNodes;
    }
    exports.$generateHtmlFromNodes = $generateHtmlFromNodes;
    exports.$generateNodesFromDOM = $generateNodesFromDOM;
  },
});

// node_modules/@lexical/html/LexicalHtml.js
const require_LexicalHtml = __commonJS({
  "node_modules/@lexical/html/LexicalHtml.js"(exports, module) {
    const LexicalHtml = true ? require_LexicalHtml_dev() : null;
    module.exports = LexicalHtml;
  },
});

// node_modules/@lexical/clipboard/LexicalClipboard.dev.js
const require_LexicalClipboard_dev = __commonJS({
  "node_modules/@lexical/clipboard/LexicalClipboard.dev.js"(exports) {
    const html = require_LexicalHtml();
    const selection = require_LexicalSelection();
    const utils = require_LexicalUtils();
    const lexical2 = require_Lexical();
    const CAN_USE_DOM =
      typeof window !== "undefined" &&
      typeof window.document !== "undefined" &&
      typeof window.document.createElement !== "undefined";
    const getDOMSelection = (targetWindow) => (CAN_USE_DOM ? (targetWindow || window).getSelection() : null);
    function $getHtmlContent(editor) {
      const selection2 = lexical2.$getSelection();
      if (selection2 == null) {
        throw Error("Expected valid LexicalSelection");
      }
      if ((lexical2.$isRangeSelection(selection2) && selection2.isCollapsed()) || selection2.getNodes().length === 0) {
        return "";
      }
      return html.$generateHtmlFromNodes(editor, selection2);
    }
    function $getLexicalContent(editor) {
      const selection2 = lexical2.$getSelection();
      if (selection2 == null) {
        throw Error("Expected valid LexicalSelection");
      }
      if ((lexical2.$isRangeSelection(selection2) && selection2.isCollapsed()) || selection2.getNodes().length === 0) {
        return null;
      }
      return JSON.stringify($generateJSONFromSelectedNodes(editor, selection2));
    }
    function $insertDataTransferForPlainText(dataTransfer, selection2) {
      const text2 = dataTransfer.getData("text/plain") || dataTransfer.getData("text/uri-list");
      if (text2 != null) {
        selection2.insertRawText(text2);
      }
    }
    function $insertDataTransferForRichText(dataTransfer, selection2, editor) {
      const lexicalString = dataTransfer.getData("application/x-lexical-editor");
      if (lexicalString) {
        try {
          const payload = JSON.parse(lexicalString);
          if (payload.namespace === editor._config.namespace && Array.isArray(payload.nodes)) {
            const nodes = $generateNodesFromSerializedNodes(payload.nodes);
            return $insertGeneratedNodes(editor, nodes, selection2);
          }
        } catch (_unused) {}
      }
      const htmlString = dataTransfer.getData("text/html");
      if (htmlString) {
        try {
          const parser = new DOMParser();
          const dom = parser.parseFromString(htmlString, "text/html");
          const nodes = html.$generateNodesFromDOM(editor, dom);
          return $insertGeneratedNodes(editor, nodes, selection2);
        } catch (_unused2) {}
      }
      const text2 = dataTransfer.getData("text/plain") || dataTransfer.getData("text/uri-list");
      if (text2 != null) {
        if (lexical2.$isRangeSelection(selection2)) {
          const parts = text2.split(/(\r?\n|\t)/);
          if (parts[parts.length - 1] === "") {
            parts.pop();
          }
          for (let i = 0; i < parts.length; i++) {
            const part = parts[i];
            if (part === "\n" || part === "\r\n") {
              selection2.insertParagraph();
            } else if (part === "	") {
              selection2.insertNodes([lexical2.$createTabNode()]);
            } else {
              selection2.insertText(part);
            }
          }
        } else {
          selection2.insertRawText(text2);
        }
      }
    }
    function $insertGeneratedNodes(editor, nodes, selection2) {
      if (
        !editor.dispatchCommand(lexical2.SELECTION_INSERT_CLIPBOARD_NODES_COMMAND, {
          nodes,
          selection: selection2,
        })
      ) {
        selection2.insertNodes(nodes);
      }
      return;
    }
    function exportNodeToJSON(node) {
      const serializedNode = node.exportJSON();
      const nodeClass = node.constructor;
      if (serializedNode.type !== nodeClass.getType()) {
        throw Error(`LexicalNode: Node ${nodeClass.name} does not implement .exportJSON().`);
      }
      if (lexical2.$isElementNode(node)) {
        const serializedChildren = serializedNode.children;
        if (!Array.isArray(serializedChildren)) {
          throw Error(
            `LexicalNode: Node ${nodeClass.name} is an element but .exportJSON() does not have a children array.`,
          );
        }
      }
      return serializedNode;
    }
    function $appendNodesToJSON(editor, selection$1, currentNode, targetArray = []) {
      let shouldInclude = selection$1 != null ? currentNode.isSelected(selection$1) : true;
      const shouldExclude = lexical2.$isElementNode(currentNode) && currentNode.excludeFromCopy("html");
      let target = currentNode;
      if (selection$1 !== null) {
        let clone = selection.$cloneWithProperties(currentNode);
        clone =
          lexical2.$isTextNode(clone) && selection$1 != null
            ? selection.$sliceSelectedTextNodeContent(selection$1, clone)
            : clone;
        target = clone;
      }
      const children = lexical2.$isElementNode(target) ? target.getChildren() : [];
      const serializedNode = exportNodeToJSON(target);
      if (lexical2.$isTextNode(target)) {
        const text2 = target.__text;
        if (text2.length > 0) {
          serializedNode.text = text2;
        } else {
          shouldInclude = false;
        }
      }
      for (let i = 0; i < children.length; i++) {
        const childNode = children[i];
        const shouldIncludeChild = $appendNodesToJSON(editor, selection$1, childNode, serializedNode.children);
        if (
          !shouldInclude &&
          lexical2.$isElementNode(currentNode) &&
          shouldIncludeChild &&
          currentNode.extractWithChild(childNode, selection$1, "clone")
        ) {
          shouldInclude = true;
        }
      }
      if (shouldInclude && !shouldExclude) {
        targetArray.push(serializedNode);
      } else if (Array.isArray(serializedNode.children)) {
        for (let i = 0; i < serializedNode.children.length; i++) {
          const serializedChildNode = serializedNode.children[i];
          targetArray.push(serializedChildNode);
        }
      }
      return shouldInclude;
    }
    function $generateJSONFromSelectedNodes(editor, selection2) {
      const nodes = [];
      const root = lexical2.$getRoot();
      const topLevelChildren = root.getChildren();
      for (let i = 0; i < topLevelChildren.length; i++) {
        const topLevelNode = topLevelChildren[i];
        $appendNodesToJSON(editor, selection2, topLevelNode, nodes);
      }
      return {
        namespace: editor._config.namespace,
        nodes,
      };
    }
    function $generateNodesFromSerializedNodes(serializedNodes) {
      const nodes = [];
      for (let i = 0; i < serializedNodes.length; i++) {
        const serializedNode = serializedNodes[i];
        const node = lexical2.$parseSerializedNode(serializedNode);
        if (lexical2.$isTextNode(node)) {
          selection.$addNodeStyle(node);
        }
        nodes.push(node);
      }
      return nodes;
    }
    const EVENT_LATENCY = 50;
    let clipboardEventTimeout = null;
    async function copyToClipboard(editor, event) {
      if (clipboardEventTimeout !== null) {
        return false;
      }
      if (event !== null) {
        return new Promise((resolve, reject) => {
          editor.update(() => {
            resolve($copyToClipboardEvent(editor, event));
          });
        });
      }
      const rootElement = editor.getRootElement();
      const windowDocument = editor._window == null ? window.document : editor._window.document;
      const domSelection = getDOMSelection(editor._window);
      if (rootElement === null || domSelection === null) {
        return false;
      }
      const element = windowDocument.createElement("span");
      element.style.cssText = "position: fixed; top: -1000px;";
      element.append(windowDocument.createTextNode("#"));
      rootElement.append(element);
      const range = new Range();
      range.setStart(element, 0);
      range.setEnd(element, 1);
      domSelection.removeAllRanges();
      domSelection.addRange(range);
      return new Promise((resolve, reject) => {
        const removeListener = editor.registerCommand(
          lexical2.COPY_COMMAND,
          (secondEvent) => {
            if (utils.objectKlassEquals(secondEvent, ClipboardEvent)) {
              removeListener();
              if (clipboardEventTimeout !== null) {
                window.clearTimeout(clipboardEventTimeout);
                clipboardEventTimeout = null;
              }
              resolve($copyToClipboardEvent(editor, secondEvent));
            }
            return true;
          },
          lexical2.COMMAND_PRIORITY_CRITICAL,
        );
        clipboardEventTimeout = window.setTimeout(() => {
          removeListener();
          clipboardEventTimeout = null;
          resolve(false);
        }, EVENT_LATENCY);
        windowDocument.execCommand("copy");
        element.remove();
      });
    }
    function $copyToClipboardEvent(editor, event) {
      const domSelection = getDOMSelection(editor._window);
      if (!domSelection) {
        return false;
      }
      const anchorDOM = domSelection.anchorNode;
      const focusDOM = domSelection.focusNode;
      if (anchorDOM !== null && focusDOM !== null && !lexical2.isSelectionWithinEditor(editor, anchorDOM, focusDOM)) {
        return false;
      }
      event.preventDefault();
      const clipboardData = event.clipboardData;
      const selection2 = lexical2.$getSelection();
      if (clipboardData === null || selection2 === null) {
        return false;
      }
      const htmlString = $getHtmlContent(editor);
      const lexicalString = $getLexicalContent(editor);
      let plainString = "";
      if (selection2 !== null) {
        plainString = selection2.getTextContent();
      }
      if (htmlString !== null) {
        clipboardData.setData("text/html", htmlString);
      }
      if (lexicalString !== null) {
        clipboardData.setData("application/x-lexical-editor", lexicalString);
      }
      clipboardData.setData("text/plain", plainString);
      return true;
    }
    exports.$generateJSONFromSelectedNodes = $generateJSONFromSelectedNodes;
    exports.$generateNodesFromSerializedNodes = $generateNodesFromSerializedNodes;
    exports.$getHtmlContent = $getHtmlContent;
    exports.$getLexicalContent = $getLexicalContent;
    exports.$insertDataTransferForPlainText = $insertDataTransferForPlainText;
    exports.$insertDataTransferForRichText = $insertDataTransferForRichText;
    exports.$insertGeneratedNodes = $insertGeneratedNodes;
    exports.copyToClipboard = copyToClipboard;
  },
});

// node_modules/@lexical/clipboard/LexicalClipboard.js
const require_LexicalClipboard = __commonJS({
  "node_modules/@lexical/clipboard/LexicalClipboard.js"(exports, module) {
    const LexicalClipboard = true ? require_LexicalClipboard_dev() : null;
    module.exports = LexicalClipboard;
  },
});

// node_modules/@lexical/rich-text/LexicalRichText.dev.js
const require_LexicalRichText_dev = __commonJS({
  "node_modules/@lexical/rich-text/LexicalRichText.dev.js"(exports) {
    const clipboard = require_LexicalClipboard();
    const selection = require_LexicalSelection();
    const utils = require_LexicalUtils();
    const lexical2 = require_Lexical();
    function caretFromPoint(x, y) {
      if (typeof document.caretRangeFromPoint !== "undefined") {
        const range = document.caretRangeFromPoint(x, y);
        if (range === null) {
          return null;
        }
        return {
          node: range.startContainer,
          offset: range.startOffset,
        };
      }
      if (document.caretPositionFromPoint !== "undefined") {
        const range = document.caretPositionFromPoint(x, y);
        if (range === null) {
          return null;
        }
        return {
          node: range.offsetNode,
          offset: range.offset,
        };
      }
      return null;
    }
    const CAN_USE_DOM =
      typeof window !== "undefined" &&
      typeof window.document !== "undefined" &&
      typeof window.document.createElement !== "undefined";
    const documentMode = CAN_USE_DOM && "documentMode" in document ? document.documentMode : null;
    CAN_USE_DOM && /Mac|iPod|iPhone|iPad/.test(navigator.platform);
    CAN_USE_DOM && /^(?!.*Seamonkey)(?=.*Firefox).*/i.test(navigator.userAgent);
    const CAN_USE_BEFORE_INPUT =
      CAN_USE_DOM && "InputEvent" in window && !documentMode
        ? "getTargetRanges" in new window.InputEvent("input")
        : false;
    const IS_SAFARI = CAN_USE_DOM && /Version\/[\d.]+.*Safari/.test(navigator.userAgent);
    const IS_IOS = CAN_USE_DOM && /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
    CAN_USE_DOM && /Android/.test(navigator.userAgent);
    const IS_CHROME = CAN_USE_DOM && /^(?=.*Chrome).*/i.test(navigator.userAgent);
    const IS_APPLE_WEBKIT = CAN_USE_DOM && /AppleWebKit\/[\d.]+/.test(navigator.userAgent) && !IS_CHROME;
    const DRAG_DROP_PASTE = lexical2.createCommand("DRAG_DROP_PASTE_FILE");
    const QuoteNode = class extends lexical2.ElementNode {
      static getType() {
        return "quote";
      }
      static clone(node) {
        return new QuoteNode(node.__key);
      }
      // View
      createDOM(config) {
        const element = document.createElement("blockquote");
        utils.addClassNamesToElement(element, config.theme.quote);
        return element;
      }
      updateDOM(prevNode, dom) {
        return false;
      }
      static importDOM() {
        return {
          blockquote: (node) => ({
            conversion: convertBlockquoteElement,
            priority: 0,
          }),
        };
      }
      exportDOM(editor) {
        const { element } = super.exportDOM(editor);
        if (element && utils.isHTMLElement(element)) {
          if (this.isEmpty()) element.append(document.createElement("br"));
          const formatType = this.getFormatType();
          element.style.textAlign = formatType;
          const direction = this.getDirection();
          if (direction) {
            element.dir = direction;
          }
        }
        return {
          element,
        };
      }
      static importJSON(serializedNode) {
        const node = $createQuoteNode();
        node.setFormat(serializedNode.format);
        node.setIndent(serializedNode.indent);
        node.setDirection(serializedNode.direction);
        return node;
      }
      exportJSON() {
        return {
          ...super.exportJSON(),
          type: "quote",
        };
      }
      // Mutation
      insertNewAfter(_2, restoreSelection) {
        const newBlock = lexical2.$createParagraphNode();
        const direction = this.getDirection();
        newBlock.setDirection(direction);
        this.insertAfter(newBlock, restoreSelection);
        return newBlock;
      }
      collapseAtStart() {
        const paragraph = lexical2.$createParagraphNode();
        const children = this.getChildren();
        children.forEach((child) => paragraph.append(child));
        this.replace(paragraph);
        return true;
      }
    };
    function $createQuoteNode() {
      return lexical2.$applyNodeReplacement(new QuoteNode());
    }
    function $isQuoteNode(node) {
      return node instanceof QuoteNode;
    }
    const HeadingNode = class extends lexical2.ElementNode {
      /** @internal */
      static getType() {
        return "heading";
      }
      static clone(node) {
        return new HeadingNode(node.__tag, node.__key);
      }
      constructor(tag, key) {
        super(key);
        this.__tag = tag;
      }
      getTag() {
        return this.__tag;
      }
      // View
      createDOM(config) {
        const tag = this.__tag;
        const element = document.createElement(tag);
        const theme2 = config.theme;
        const classNames = theme2.heading;
        if (classNames !== void 0) {
          const className = classNames[tag];
          utils.addClassNamesToElement(element, className);
        }
        return element;
      }
      updateDOM(prevNode, dom) {
        return false;
      }
      static importDOM() {
        return {
          h1: (node) => ({
            conversion: convertHeadingElement,
            priority: 0,
          }),
          h2: (node) => ({
            conversion: convertHeadingElement,
            priority: 0,
          }),
          h3: (node) => ({
            conversion: convertHeadingElement,
            priority: 0,
          }),
          h4: (node) => ({
            conversion: convertHeadingElement,
            priority: 0,
          }),
          h5: (node) => ({
            conversion: convertHeadingElement,
            priority: 0,
          }),
          h6: (node) => ({
            conversion: convertHeadingElement,
            priority: 0,
          }),
          p: (node) => {
            const paragraph = node;
            const firstChild = paragraph.firstChild;
            if (firstChild !== null && isGoogleDocsTitle(firstChild)) {
              return {
                conversion: () => ({
                  node: null,
                }),
                priority: 3,
              };
            }
            return null;
          },
          span: (node) => {
            if (isGoogleDocsTitle(node)) {
              return {
                conversion: (domNode) => {
                  return {
                    node: $createHeadingNode("h1"),
                  };
                },
                priority: 3,
              };
            }
            return null;
          },
        };
      }
      exportDOM(editor) {
        const { element } = super.exportDOM(editor);
        if (element && utils.isHTMLElement(element)) {
          if (this.isEmpty()) element.append(document.createElement("br"));
          const formatType = this.getFormatType();
          element.style.textAlign = formatType;
          const direction = this.getDirection();
          if (direction) {
            element.dir = direction;
          }
        }
        return {
          element,
        };
      }
      static importJSON(serializedNode) {
        const node = $createHeadingNode(serializedNode.tag);
        node.setFormat(serializedNode.format);
        node.setIndent(serializedNode.indent);
        node.setDirection(serializedNode.direction);
        return node;
      }
      exportJSON() {
        return {
          ...super.exportJSON(),
          tag: this.getTag(),
          type: "heading",
          version: 1,
        };
      }
      // Mutation
      insertNewAfter(selection2, restoreSelection = true) {
        const anchorOffet = selection2 ? selection2.anchor.offset : 0;
        const newElement =
          anchorOffet === this.getTextContentSize() || !selection2
            ? lexical2.$createParagraphNode()
            : $createHeadingNode(this.getTag());
        const direction = this.getDirection();
        newElement.setDirection(direction);
        this.insertAfter(newElement, restoreSelection);
        if (anchorOffet === 0 && !this.isEmpty() && selection2) {
          const paragraph = lexical2.$createParagraphNode();
          paragraph.select();
          this.replace(paragraph, true);
        }
        return newElement;
      }
      collapseAtStart() {
        const newElement = !this.isEmpty() ? $createHeadingNode(this.getTag()) : lexical2.$createParagraphNode();
        const children = this.getChildren();
        children.forEach((child) => newElement.append(child));
        this.replace(newElement);
        return true;
      }
      extractWithChild() {
        return true;
      }
    };
    function isGoogleDocsTitle(domNode) {
      if (domNode.nodeName.toLowerCase() === "span") {
        return domNode.style.fontSize === "26pt";
      }
      return false;
    }
    function convertHeadingElement(element) {
      const nodeName = element.nodeName.toLowerCase();
      let node = null;
      if (
        nodeName === "h1" ||
        nodeName === "h2" ||
        nodeName === "h3" ||
        nodeName === "h4" ||
        nodeName === "h5" ||
        nodeName === "h6"
      ) {
        node = $createHeadingNode(nodeName);
        if (element.style !== null) {
          node.setFormat(element.style.textAlign);
        }
      }
      return {
        node,
      };
    }
    function convertBlockquoteElement(element) {
      const node = $createQuoteNode();
      if (element.style !== null) {
        node.setFormat(element.style.textAlign);
      }
      return {
        node,
      };
    }
    function $createHeadingNode(headingTag) {
      return lexical2.$applyNodeReplacement(new HeadingNode(headingTag));
    }
    function $isHeadingNode(node) {
      return node instanceof HeadingNode;
    }
    function onPasteForRichText(event, editor) {
      event.preventDefault();
      editor.update(
        () => {
          const selection2 = lexical2.$getSelection();
          const clipboardData =
            event instanceof InputEvent || event instanceof KeyboardEvent ? null : event.clipboardData;
          if (clipboardData != null && lexical2.$INTERNAL_isPointSelection(selection2)) {
            clipboard.$insertDataTransferForRichText(clipboardData, selection2, editor);
          }
        },
        {
          tag: "paste",
        },
      );
    }
    async function onCutForRichText(event, editor) {
      await clipboard.copyToClipboard(editor, utils.objectKlassEquals(event, ClipboardEvent) ? event : null);
      editor.update(() => {
        const selection2 = lexical2.$getSelection();
        if (lexical2.$isRangeSelection(selection2)) {
          selection2.removeText();
        } else if (lexical2.$isNodeSelection(selection2)) {
          selection2.getNodes().forEach((node) => node.remove());
        }
      });
    }
    function eventFiles(event) {
      let dataTransfer = null;
      if (event instanceof DragEvent) {
        dataTransfer = event.dataTransfer;
      } else if (event instanceof ClipboardEvent) {
        dataTransfer = event.clipboardData;
      }
      if (dataTransfer === null) {
        return [false, [], false];
      }
      const types = dataTransfer.types;
      const hasFiles = types.includes("Files");
      const hasContent = types.includes("text/html") || types.includes("text/plain");
      return [hasFiles, Array.from(dataTransfer.files), hasContent];
    }
    function handleIndentAndOutdent(indentOrOutdent) {
      const selection2 = lexical2.$getSelection();
      if (!lexical2.$isRangeSelection(selection2)) {
        return false;
      }
      const alreadyHandled = /* @__PURE__ */ new Set();
      const nodes = selection2.getNodes();
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        const key = node.getKey();
        if (alreadyHandled.has(key)) {
          continue;
        }
        const parentBlock = utils.$getNearestBlockElementAncestorOrThrow(node);
        const parentKey = parentBlock.getKey();
        if (parentBlock.canIndent() && !alreadyHandled.has(parentKey)) {
          alreadyHandled.add(parentKey);
          indentOrOutdent(parentBlock);
        }
      }
      return alreadyHandled.size > 0;
    }
    function $isTargetWithinDecorator(target) {
      const node = lexical2.$getNearestNodeFromDOMNode(target);
      return lexical2.$isDecoratorNode(node);
    }
    function $isSelectionAtEndOfRoot(selection2) {
      const focus = selection2.focus;
      return focus.key === "root" && focus.offset === lexical2.$getRoot().getChildrenSize();
    }
    function registerRichText(editor) {
      const removeListener = utils.mergeRegister(
        editor.registerCommand(
          lexical2.CLICK_COMMAND,
          (payload) => {
            const selection2 = lexical2.$getSelection();
            if (lexical2.$isNodeSelection(selection2)) {
              selection2.clear();
              return true;
            }
            return false;
          },
          0,
        ),
        editor.registerCommand(
          lexical2.DELETE_CHARACTER_COMMAND,
          (isBackward) => {
            const selection2 = lexical2.$getSelection();
            if (!lexical2.$isRangeSelection(selection2)) {
              return false;
            }
            selection2.deleteCharacter(isBackward);
            return true;
          },
          lexical2.COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          lexical2.DELETE_WORD_COMMAND,
          (isBackward) => {
            const selection2 = lexical2.$getSelection();
            if (!lexical2.$isRangeSelection(selection2)) {
              return false;
            }
            selection2.deleteWord(isBackward);
            return true;
          },
          lexical2.COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          lexical2.DELETE_LINE_COMMAND,
          (isBackward) => {
            const selection2 = lexical2.$getSelection();
            if (!lexical2.$isRangeSelection(selection2)) {
              return false;
            }
            selection2.deleteLine(isBackward);
            return true;
          },
          lexical2.COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          lexical2.CONTROLLED_TEXT_INSERTION_COMMAND,
          (eventOrText) => {
            const selection2 = lexical2.$getSelection();
            if (typeof eventOrText === "string") {
              if (lexical2.$INTERNAL_isPointSelection(selection2)) {
                selection2.insertText(eventOrText);
              }
            } else {
              if (!lexical2.$INTERNAL_isPointSelection(selection2)) {
                return false;
              }
              const dataTransfer = eventOrText.dataTransfer;
              if (dataTransfer != null) {
                clipboard.$insertDataTransferForRichText(dataTransfer, selection2, editor);
              } else if (lexical2.$isRangeSelection(selection2)) {
                const data = eventOrText.data;
                if (data) {
                  selection2.insertText(data);
                }
                return true;
              }
            }
            return true;
          },
          lexical2.COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          lexical2.REMOVE_TEXT_COMMAND,
          () => {
            const selection2 = lexical2.$getSelection();
            if (!lexical2.$isRangeSelection(selection2)) {
              return false;
            }
            selection2.removeText();
            return true;
          },
          lexical2.COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          lexical2.FORMAT_TEXT_COMMAND,
          (format) => {
            const selection2 = lexical2.$getSelection();
            if (!lexical2.$isRangeSelection(selection2)) {
              return false;
            }
            selection2.formatText(format);
            return true;
          },
          lexical2.COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          lexical2.FORMAT_ELEMENT_COMMAND,
          (format) => {
            const selection2 = lexical2.$getSelection();
            if (!lexical2.$isRangeSelection(selection2) && !lexical2.$isNodeSelection(selection2)) {
              return false;
            }
            const nodes = selection2.getNodes();
            for (const node of nodes) {
              const element = utils.$findMatchingParent(
                node,
                (parentNode) => lexical2.$isElementNode(parentNode) && !parentNode.isInline(),
              );
              if (element !== null) {
                element.setFormat(format);
              }
            }
            return true;
          },
          lexical2.COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          lexical2.INSERT_LINE_BREAK_COMMAND,
          (selectStart) => {
            const selection2 = lexical2.$getSelection();
            if (!lexical2.$isRangeSelection(selection2)) {
              return false;
            }
            selection2.insertLineBreak(selectStart);
            return true;
          },
          lexical2.COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          lexical2.INSERT_PARAGRAPH_COMMAND,
          () => {
            const selection2 = lexical2.$getSelection();
            if (!lexical2.$isRangeSelection(selection2)) {
              return false;
            }
            selection2.insertParagraph();
            return true;
          },
          lexical2.COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          lexical2.INSERT_TAB_COMMAND,
          () => {
            lexical2.$insertNodes([lexical2.$createTabNode()]);
            return true;
          },
          lexical2.COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          lexical2.INDENT_CONTENT_COMMAND,
          () => {
            return handleIndentAndOutdent((block) => {
              const indent = block.getIndent();
              block.setIndent(indent + 1);
            });
          },
          lexical2.COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          lexical2.OUTDENT_CONTENT_COMMAND,
          () => {
            return handleIndentAndOutdent((block) => {
              const indent = block.getIndent();
              if (indent > 0) {
                block.setIndent(indent - 1);
              }
            });
          },
          lexical2.COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          lexical2.KEY_ARROW_UP_COMMAND,
          (event) => {
            const selection2 = lexical2.$getSelection();
            if (lexical2.$isNodeSelection(selection2) && !$isTargetWithinDecorator(event.target)) {
              const nodes = selection2.getNodes();
              if (nodes.length > 0) {
                nodes[0].selectPrevious();
                return true;
              }
            } else if (lexical2.$isRangeSelection(selection2)) {
              const possibleNode = lexical2.$getAdjacentNode(selection2.focus, true);
              if (
                !event.shiftKey &&
                lexical2.$isDecoratorNode(possibleNode) &&
                !possibleNode.isIsolated() &&
                !possibleNode.isInline()
              ) {
                possibleNode.selectPrevious();
                event.preventDefault();
                return true;
              }
            }
            return false;
          },
          lexical2.COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          lexical2.KEY_ARROW_DOWN_COMMAND,
          (event) => {
            const selection2 = lexical2.$getSelection();
            if (lexical2.$isNodeSelection(selection2)) {
              const nodes = selection2.getNodes();
              if (nodes.length > 0) {
                nodes[0].selectNext(0, 0);
                return true;
              }
            } else if (lexical2.$isRangeSelection(selection2)) {
              if ($isSelectionAtEndOfRoot(selection2)) {
                event.preventDefault();
                return true;
              }
              const possibleNode = lexical2.$getAdjacentNode(selection2.focus, false);
              if (
                !event.shiftKey &&
                lexical2.$isDecoratorNode(possibleNode) &&
                !possibleNode.isIsolated() &&
                !possibleNode.isInline()
              ) {
                possibleNode.selectNext();
                event.preventDefault();
                return true;
              }
            }
            return false;
          },
          lexical2.COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          lexical2.KEY_ARROW_LEFT_COMMAND,
          (event) => {
            const selection$1 = lexical2.$getSelection();
            if (lexical2.$isNodeSelection(selection$1)) {
              const nodes = selection$1.getNodes();
              if (nodes.length > 0) {
                event.preventDefault();
                nodes[0].selectPrevious();
                return true;
              }
            }
            if (!lexical2.$isRangeSelection(selection$1)) {
              return false;
            }
            if (selection.$shouldOverrideDefaultCharacterSelection(selection$1, true)) {
              const isHoldingShift = event.shiftKey;
              event.preventDefault();
              selection.$moveCharacter(selection$1, isHoldingShift, true);
              return true;
            }
            return false;
          },
          lexical2.COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          lexical2.KEY_ARROW_RIGHT_COMMAND,
          (event) => {
            const selection$1 = lexical2.$getSelection();
            if (lexical2.$isNodeSelection(selection$1) && !$isTargetWithinDecorator(event.target)) {
              const nodes = selection$1.getNodes();
              if (nodes.length > 0) {
                event.preventDefault();
                nodes[0].selectNext(0, 0);
                return true;
              }
            }
            if (!lexical2.$isRangeSelection(selection$1)) {
              return false;
            }
            const isHoldingShift = event.shiftKey;
            if (selection.$shouldOverrideDefaultCharacterSelection(selection$1, false)) {
              event.preventDefault();
              selection.$moveCharacter(selection$1, isHoldingShift, false);
              return true;
            }
            return false;
          },
          lexical2.COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          lexical2.KEY_BACKSPACE_COMMAND,
          (event) => {
            if ($isTargetWithinDecorator(event.target)) {
              return false;
            }
            const selection2 = lexical2.$getSelection();
            if (!lexical2.$isRangeSelection(selection2)) {
              return false;
            }
            event.preventDefault();
            const { anchor } = selection2;
            const anchorNode = anchor.getNode();
            if (selection2.isCollapsed() && anchor.offset === 0 && !lexical2.$isRootNode(anchorNode)) {
              const element = utils.$getNearestBlockElementAncestorOrThrow(anchorNode);
              if (element.getIndent() > 0) {
                return editor.dispatchCommand(lexical2.OUTDENT_CONTENT_COMMAND, void 0);
              }
            }
            return editor.dispatchCommand(lexical2.DELETE_CHARACTER_COMMAND, true);
          },
          lexical2.COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          lexical2.KEY_DELETE_COMMAND,
          (event) => {
            if ($isTargetWithinDecorator(event.target)) {
              return false;
            }
            const selection2 = lexical2.$getSelection();
            if (!lexical2.$isRangeSelection(selection2)) {
              return false;
            }
            event.preventDefault();
            return editor.dispatchCommand(lexical2.DELETE_CHARACTER_COMMAND, false);
          },
          lexical2.COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          lexical2.KEY_ENTER_COMMAND,
          (event) => {
            const selection2 = lexical2.$getSelection();
            if (!lexical2.$isRangeSelection(selection2)) {
              return false;
            }
            if (event !== null) {
              if ((IS_IOS || IS_SAFARI || IS_APPLE_WEBKIT) && CAN_USE_BEFORE_INPUT) {
                return false;
              }
              event.preventDefault();
              if (event.shiftKey) {
                return editor.dispatchCommand(lexical2.INSERT_LINE_BREAK_COMMAND, false);
              }
            }
            return editor.dispatchCommand(lexical2.INSERT_PARAGRAPH_COMMAND, void 0);
          },
          lexical2.COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          lexical2.KEY_ESCAPE_COMMAND,
          () => {
            const selection2 = lexical2.$getSelection();
            if (!lexical2.$isRangeSelection(selection2)) {
              return false;
            }
            editor.blur();
            return true;
          },
          lexical2.COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          lexical2.DROP_COMMAND,
          (event) => {
            const [, files] = eventFiles(event);
            if (files.length > 0) {
              const x = event.clientX;
              const y = event.clientY;
              const eventRange = caretFromPoint(x, y);
              if (eventRange !== null) {
                const { offset: domOffset, node: domNode } = eventRange;
                const node = lexical2.$getNearestNodeFromDOMNode(domNode);
                if (node !== null) {
                  const selection3 = lexical2.$createRangeSelection();
                  if (lexical2.$isTextNode(node)) {
                    selection3.anchor.set(node.getKey(), domOffset, "text");
                    selection3.focus.set(node.getKey(), domOffset, "text");
                  } else {
                    const parentKey = node.getParentOrThrow().getKey();
                    const offset = node.getIndexWithinParent() + 1;
                    selection3.anchor.set(parentKey, offset, "element");
                    selection3.focus.set(parentKey, offset, "element");
                  }
                  const normalizedSelection = lexical2.$normalizeSelection__EXPERIMENTAL(selection3);
                  lexical2.$setSelection(normalizedSelection);
                }
                editor.dispatchCommand(DRAG_DROP_PASTE, files);
              }
              event.preventDefault();
              return true;
            }
            const selection2 = lexical2.$getSelection();
            if (lexical2.$isRangeSelection(selection2)) {
              return true;
            }
            return false;
          },
          lexical2.COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          lexical2.DRAGSTART_COMMAND,
          (event) => {
            const [isFileTransfer] = eventFiles(event);
            const selection2 = lexical2.$getSelection();
            if (isFileTransfer && !lexical2.$isRangeSelection(selection2)) {
              return false;
            }
            return true;
          },
          lexical2.COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          lexical2.DRAGOVER_COMMAND,
          (event) => {
            const [isFileTransfer] = eventFiles(event);
            const selection2 = lexical2.$getSelection();
            if (isFileTransfer && !lexical2.$isRangeSelection(selection2)) {
              return false;
            }
            const x = event.clientX;
            const y = event.clientY;
            const eventRange = caretFromPoint(x, y);
            if (eventRange !== null) {
              const node = lexical2.$getNearestNodeFromDOMNode(eventRange.node);
              if (lexical2.$isDecoratorNode(node)) {
                event.preventDefault();
              }
            }
            return true;
          },
          lexical2.COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          lexical2.SELECT_ALL_COMMAND,
          () => {
            lexical2.$selectAll();
            return true;
          },
          lexical2.COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          lexical2.COPY_COMMAND,
          (event) => {
            clipboard.copyToClipboard(editor, utils.objectKlassEquals(event, ClipboardEvent) ? event : null);
            return true;
          },
          lexical2.COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          lexical2.CUT_COMMAND,
          (event) => {
            onCutForRichText(event, editor);
            return true;
          },
          lexical2.COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          lexical2.PASTE_COMMAND,
          (event) => {
            const [, files, hasTextContent] = eventFiles(event);
            if (files.length > 0 && !hasTextContent) {
              editor.dispatchCommand(DRAG_DROP_PASTE, files);
              return true;
            }
            if (lexical2.isSelectionCapturedInDecoratorInput(event.target)) {
              return false;
            }
            const selection2 = lexical2.$getSelection();
            if (lexical2.$INTERNAL_isPointSelection(selection2)) {
              onPasteForRichText(event, editor);
              return true;
            }
            return false;
          },
          lexical2.COMMAND_PRIORITY_EDITOR,
        ),
      );
      return removeListener;
    }
    exports.$createHeadingNode = $createHeadingNode;
    exports.$createQuoteNode = $createQuoteNode;
    exports.$isHeadingNode = $isHeadingNode;
    exports.$isQuoteNode = $isQuoteNode;
    exports.DRAG_DROP_PASTE = DRAG_DROP_PASTE;
    exports.HeadingNode = HeadingNode;
    exports.QuoteNode = QuoteNode;
    exports.eventFiles = eventFiles;
    exports.registerRichText = registerRichText;
  },
});

// node_modules/@lexical/rich-text/LexicalRichText.js
const require_LexicalRichText = __commonJS({
  "node_modules/@lexical/rich-text/LexicalRichText.js"(exports, module) {
    const LexicalRichText = true ? require_LexicalRichText_dev() : null;
    module.exports = LexicalRichText;
  },
});

// node_modules/@lexical/react/LexicalRichTextPlugin.dev.js
const require_LexicalRichTextPlugin_dev = __commonJS({
  "node_modules/@lexical/react/LexicalRichTextPlugin.dev.js"(exports) {
    const LexicalComposerContext2 = require_LexicalComposerContext();
    const useLexicalEditable = require_useLexicalEditable();
    const React2 = require_react();
    const text2 = require_LexicalText();
    const utils = require_LexicalUtils();
    const reactDom = require_react_dom();
    const dragon = require_LexicalDragon();
    const richText = require_LexicalRichText();
    const CAN_USE_DOM =
      typeof window !== "undefined" &&
      typeof window.document !== "undefined" &&
      typeof window.document.createElement !== "undefined";
    const useLayoutEffectImpl = CAN_USE_DOM ? React2.useLayoutEffect : React2.useEffect;
    const useLayoutEffect = useLayoutEffectImpl;
    function canShowPlaceholderFromCurrentEditorState(editor) {
      const currentCanShowPlaceholder = editor
        .getEditorState()
        .read(text2.$canShowPlaceholderCurry(editor.isComposing()));
      return currentCanShowPlaceholder;
    }
    function useCanShowPlaceholder(editor) {
      const [canShowPlaceholder, setCanShowPlaceholder] = React2.useState(() =>
        canShowPlaceholderFromCurrentEditorState(editor),
      );
      useLayoutEffect(() => {
        function resetCanShowPlaceholder() {
          const currentCanShowPlaceholder = canShowPlaceholderFromCurrentEditorState(editor);
          setCanShowPlaceholder(currentCanShowPlaceholder);
        }
        resetCanShowPlaceholder();
        return utils.mergeRegister(
          editor.registerUpdateListener(() => {
            resetCanShowPlaceholder();
          }),
          editor.registerEditableListener(() => {
            resetCanShowPlaceholder();
          }),
        );
      }, [editor]);
      return canShowPlaceholder;
    }
    function useDecorators(editor, ErrorBoundary) {
      const [decorators, setDecorators] = React2.useState(() => editor.getDecorators());
      useLayoutEffect(() => {
        return editor.registerDecoratorListener((nextDecorators) => {
          reactDom.flushSync(() => {
            setDecorators(nextDecorators);
          });
        });
      }, [editor]);
      React2.useEffect(() => {
        setDecorators(editor.getDecorators());
      }, [editor]);
      return React2.useMemo(() => {
        const decoratedPortals = [];
        const decoratorKeys = Object.keys(decorators);
        for (let i = 0; i < decoratorKeys.length; i++) {
          const nodeKey = decoratorKeys[i];
          const reactDecorator = /* @__PURE__ */ React2.createElement(
            ErrorBoundary,
            {
              onError: (e) => editor._onError(e),
            },
            /* @__PURE__ */ React2.createElement(
              React2.Suspense,
              {
                fallback: null,
              },
              decorators[nodeKey],
            ),
          );
          const element = editor.getElementByKey(nodeKey);
          if (element !== null) {
            decoratedPortals.push(/* @__PURE__ */ reactDom.createPortal(reactDecorator, element, nodeKey));
          }
        }
        return decoratedPortals;
      }, [ErrorBoundary, decorators, editor]);
    }
    function useRichTextSetup(editor) {
      useLayoutEffect(() => {
        return utils.mergeRegister(richText.registerRichText(editor), dragon.registerDragonSupport(editor));
      }, [editor]);
    }
    function RichTextPlugin2({ contentEditable, placeholder, ErrorBoundary }) {
      const [editor] = LexicalComposerContext2.useLexicalComposerContext();
      const decorators = useDecorators(editor, ErrorBoundary);
      useRichTextSetup(editor);
      return /* @__PURE__ */ React2.createElement(
        React2.Fragment,
        null,
        contentEditable,
        /* @__PURE__ */ React2.createElement(Placeholder, {
          content: placeholder,
        }),
        decorators,
      );
    }
    function Placeholder({ content }) {
      const [editor] = LexicalComposerContext2.useLexicalComposerContext();
      const showPlaceholder = useCanShowPlaceholder(editor);
      const editable = useLexicalEditable();
      if (!showPlaceholder) {
        return null;
      }
      if (typeof content === "function") {
        return content(editable);
      }
      return content;
    }
    exports.RichTextPlugin = RichTextPlugin2;
  },
});

// node_modules/@lexical/react/LexicalRichTextPlugin.js
const require_LexicalRichTextPlugin = __commonJS({
  "node_modules/@lexical/react/LexicalRichTextPlugin.js"(exports, module) {
    const LexicalRichTextPlugin = true ? require_LexicalRichTextPlugin_dev() : null;
    module.exports = LexicalRichTextPlugin;
  },
});

// node_modules/@lexical/react/LexicalContentEditable.dev.js
const require_LexicalContentEditable_dev = __commonJS({
  "node_modules/@lexical/react/LexicalContentEditable.dev.js"(exports) {
    const LexicalComposerContext2 = require_LexicalComposerContext();
    const React2 = require_react();
    function _extends() {
      _extends = Object.assign
        ? Object.assign.bind()
        : (target) => {
            for (let i = 1; i < arguments.length; i++) {
              const source = arguments[i];
              for (const key in source) {
                if (Object.prototype.hasOwnProperty.call(source, key)) {
                  target[key] = source[key];
                }
              }
            }
            return target;
          };
      return _extends.apply(this, arguments);
    }
    const CAN_USE_DOM =
      typeof window !== "undefined" &&
      typeof window.document !== "undefined" &&
      typeof window.document.createElement !== "undefined";
    const useLayoutEffectImpl = CAN_USE_DOM ? React2.useLayoutEffect : React2.useEffect;
    const useLayoutEffect = useLayoutEffectImpl;
    function ContentEditable2({
      ariaActiveDescendant,
      ariaAutoComplete,
      ariaControls,
      ariaDescribedBy,
      ariaExpanded,
      ariaLabel,
      ariaLabelledBy,
      ariaMultiline,
      ariaOwns,
      ariaRequired,
      autoCapitalize,
      className,
      id,
      role = "textbox",
      spellCheck = true,
      style,
      tabIndex,
      "data-testid": testid,
      ...rest
    }) {
      const [editor] = LexicalComposerContext2.useLexicalComposerContext();
      const [isEditable, setEditable] = React2.useState(false);
      const ref = React2.useCallback(
        (rootElement) => {
          editor.setRootElement(rootElement);
        },
        [editor],
      );
      useLayoutEffect(() => {
        setEditable(editor.isEditable());
        return editor.registerEditableListener((currentIsEditable) => {
          setEditable(currentIsEditable);
        });
      }, [editor]);
      return /* @__PURE__ */ React2.createElement(
        "div",
        _extends({}, rest, {
          "aria-activedescendant": !isEditable ? void 0 : ariaActiveDescendant,
          "aria-autocomplete": !isEditable ? "none" : ariaAutoComplete,
          "aria-controls": !isEditable ? void 0 : ariaControls,
          "aria-describedby": ariaDescribedBy,
          "aria-expanded": !isEditable ? void 0 : role === "combobox" ? !!ariaExpanded : void 0,
          "aria-label": ariaLabel,
          "aria-labelledby": ariaLabelledBy,
          "aria-multiline": ariaMultiline,
          "aria-owns": !isEditable ? void 0 : ariaOwns,
          "aria-readonly": !isEditable ? true : void 0,
          "aria-required": ariaRequired,
          autoCapitalize,
          className,
          contentEditable: isEditable,
          "data-testid": testid,
          id,
          ref,
          role,
          spellCheck,
          style,
          tabIndex,
        }),
      );
    }
    exports.ContentEditable = ContentEditable2;
  },
});

// node_modules/@lexical/react/LexicalContentEditable.js
const require_LexicalContentEditable = __commonJS({
  "node_modules/@lexical/react/LexicalContentEditable.js"(exports, module) {
    const LexicalContentEditable = true ? require_LexicalContentEditable_dev() : null;
    module.exports = LexicalContentEditable;
  },
});

// node_modules/@lexical/history/LexicalHistory.dev.js
const require_LexicalHistory_dev = __commonJS({
  "node_modules/@lexical/history/LexicalHistory.dev.js"(exports) {
    const utils = require_LexicalUtils();
    const lexical2 = require_Lexical();
    const HISTORY_MERGE = 0;
    const HISTORY_PUSH = 1;
    const DISCARD_HISTORY_CANDIDATE = 2;
    const OTHER = 0;
    const COMPOSING_CHARACTER = 1;
    const INSERT_CHARACTER_AFTER_SELECTION = 2;
    const DELETE_CHARACTER_BEFORE_SELECTION = 3;
    const DELETE_CHARACTER_AFTER_SELECTION = 4;
    function getDirtyNodes(editorState, dirtyLeaves, dirtyElements) {
      const nodeMap = editorState._nodeMap;
      const nodes = [];
      for (const dirtyLeafKey of dirtyLeaves) {
        const dirtyLeaf = nodeMap.get(dirtyLeafKey);
        if (dirtyLeaf !== void 0) {
          nodes.push(dirtyLeaf);
        }
      }
      for (const [dirtyElementKey, intentionallyMarkedAsDirty] of dirtyElements) {
        if (!intentionallyMarkedAsDirty) {
          continue;
        }
        const dirtyElement = nodeMap.get(dirtyElementKey);
        if (dirtyElement !== void 0 && !lexical2.$isRootNode(dirtyElement)) {
          nodes.push(dirtyElement);
        }
      }
      return nodes;
    }
    function getChangeType(prevEditorState, nextEditorState, dirtyLeavesSet, dirtyElementsSet, isComposing) {
      if (prevEditorState === null || (dirtyLeavesSet.size === 0 && dirtyElementsSet.size === 0 && !isComposing)) {
        return OTHER;
      }
      const nextSelection = nextEditorState._selection;
      const prevSelection = prevEditorState._selection;
      if (isComposing) {
        return COMPOSING_CHARACTER;
      }
      if (
        !lexical2.$isRangeSelection(nextSelection) ||
        !lexical2.$isRangeSelection(prevSelection) ||
        !prevSelection.isCollapsed() ||
        !nextSelection.isCollapsed()
      ) {
        return OTHER;
      }
      const dirtyNodes = getDirtyNodes(nextEditorState, dirtyLeavesSet, dirtyElementsSet);
      if (dirtyNodes.length === 0) {
        return OTHER;
      }
      if (dirtyNodes.length > 1) {
        const nextNodeMap = nextEditorState._nodeMap;
        const nextAnchorNode = nextNodeMap.get(nextSelection.anchor.key);
        const prevAnchorNode = nextNodeMap.get(prevSelection.anchor.key);
        if (
          nextAnchorNode &&
          prevAnchorNode &&
          !prevEditorState._nodeMap.has(nextAnchorNode.__key) &&
          lexical2.$isTextNode(nextAnchorNode) &&
          nextAnchorNode.__text.length === 1 &&
          nextSelection.anchor.offset === 1
        ) {
          return INSERT_CHARACTER_AFTER_SELECTION;
        }
        return OTHER;
      }
      const nextDirtyNode = dirtyNodes[0];
      const prevDirtyNode = prevEditorState._nodeMap.get(nextDirtyNode.__key);
      if (
        !lexical2.$isTextNode(prevDirtyNode) ||
        !lexical2.$isTextNode(nextDirtyNode) ||
        prevDirtyNode.__mode !== nextDirtyNode.__mode
      ) {
        return OTHER;
      }
      const prevText = prevDirtyNode.__text;
      const nextText = nextDirtyNode.__text;
      if (prevText === nextText) {
        return OTHER;
      }
      const nextAnchor = nextSelection.anchor;
      const prevAnchor = prevSelection.anchor;
      if (nextAnchor.key !== prevAnchor.key || nextAnchor.type !== "text") {
        return OTHER;
      }
      const nextAnchorOffset = nextAnchor.offset;
      const prevAnchorOffset = prevAnchor.offset;
      const textDiff = nextText.length - prevText.length;
      if (textDiff === 1 && prevAnchorOffset === nextAnchorOffset - 1) {
        return INSERT_CHARACTER_AFTER_SELECTION;
      }
      if (textDiff === -1 && prevAnchorOffset === nextAnchorOffset + 1) {
        return DELETE_CHARACTER_BEFORE_SELECTION;
      }
      if (textDiff === -1 && prevAnchorOffset === nextAnchorOffset) {
        return DELETE_CHARACTER_AFTER_SELECTION;
      }
      return OTHER;
    }
    function isTextNodeUnchanged(key, prevEditorState, nextEditorState) {
      const prevNode = prevEditorState._nodeMap.get(key);
      const nextNode = nextEditorState._nodeMap.get(key);
      const prevSelection = prevEditorState._selection;
      const nextSelection = nextEditorState._selection;
      let isDeletingLine = false;
      if (lexical2.$isRangeSelection(prevSelection) && lexical2.$isRangeSelection(nextSelection)) {
        isDeletingLine =
          prevSelection.anchor.type === "element" &&
          prevSelection.focus.type === "element" &&
          nextSelection.anchor.type === "text" &&
          nextSelection.focus.type === "text";
      }
      if (!isDeletingLine && lexical2.$isTextNode(prevNode) && lexical2.$isTextNode(nextNode)) {
        return (
          prevNode.__type === nextNode.__type &&
          prevNode.__text === nextNode.__text &&
          prevNode.__mode === nextNode.__mode &&
          prevNode.__detail === nextNode.__detail &&
          prevNode.__style === nextNode.__style &&
          prevNode.__format === nextNode.__format &&
          prevNode.__parent === nextNode.__parent
        );
      }
      return false;
    }
    function createMergeActionGetter(editor, delay) {
      let prevChangeTime = Date.now();
      let prevChangeType = OTHER;
      return (prevEditorState, nextEditorState, currentHistoryEntry, dirtyLeaves, dirtyElements, tags) => {
        const changeTime = Date.now();
        if (tags.has("historic")) {
          prevChangeType = OTHER;
          prevChangeTime = changeTime;
          return DISCARD_HISTORY_CANDIDATE;
        }
        const changeType = getChangeType(
          prevEditorState,
          nextEditorState,
          dirtyLeaves,
          dirtyElements,
          editor.isComposing(),
        );
        const mergeAction = (() => {
          const isSameEditor = currentHistoryEntry === null || currentHistoryEntry.editor === editor;
          const shouldPushHistory = tags.has("history-push");
          const shouldMergeHistory = !shouldPushHistory && isSameEditor && tags.has("history-merge");
          if (shouldMergeHistory) {
            return HISTORY_MERGE;
          }
          if (prevEditorState === null) {
            return HISTORY_PUSH;
          }
          const selection = nextEditorState._selection;
          const hasDirtyNodes = dirtyLeaves.size > 0 || dirtyElements.size > 0;
          if (!hasDirtyNodes) {
            if (selection !== null) {
              return HISTORY_MERGE;
            }
            return DISCARD_HISTORY_CANDIDATE;
          }
          if (
            shouldPushHistory === false &&
            changeType !== OTHER &&
            changeType === prevChangeType &&
            changeTime < prevChangeTime + delay &&
            isSameEditor
          ) {
            return HISTORY_MERGE;
          }
          if (dirtyLeaves.size === 1) {
            const dirtyLeafKey = Array.from(dirtyLeaves)[0];
            if (isTextNodeUnchanged(dirtyLeafKey, prevEditorState, nextEditorState)) {
              return HISTORY_MERGE;
            }
          }
          return HISTORY_PUSH;
        })();
        prevChangeTime = changeTime;
        prevChangeType = changeType;
        return mergeAction;
      };
    }
    function redo(editor, historyState) {
      const redoStack = historyState.redoStack;
      const undoStack = historyState.undoStack;
      if (redoStack.length !== 0) {
        const current = historyState.current;
        if (current !== null) {
          undoStack.push(current);
          editor.dispatchCommand(lexical2.CAN_UNDO_COMMAND, true);
        }
        const historyStateEntry = redoStack.pop();
        if (redoStack.length === 0) {
          editor.dispatchCommand(lexical2.CAN_REDO_COMMAND, false);
        }
        historyState.current = historyStateEntry || null;
        if (historyStateEntry) {
          historyStateEntry.editor.setEditorState(historyStateEntry.editorState, {
            tag: "historic",
          });
        }
      }
    }
    function undo(editor, historyState) {
      const redoStack = historyState.redoStack;
      const undoStack = historyState.undoStack;
      const undoStackLength = undoStack.length;
      if (undoStackLength !== 0) {
        const current = historyState.current;
        const historyStateEntry = undoStack.pop();
        if (current !== null) {
          redoStack.push(current);
          editor.dispatchCommand(lexical2.CAN_REDO_COMMAND, true);
        }
        if (undoStack.length === 0) {
          editor.dispatchCommand(lexical2.CAN_UNDO_COMMAND, false);
        }
        historyState.current = historyStateEntry || null;
        if (historyStateEntry) {
          historyStateEntry.editor.setEditorState(historyStateEntry.editorState, {
            tag: "historic",
          });
        }
      }
    }
    function clearHistory(historyState) {
      historyState.undoStack = [];
      historyState.redoStack = [];
      historyState.current = null;
    }
    function registerHistory(editor, historyState, delay) {
      const getMergeAction = createMergeActionGetter(editor, delay);
      const applyChange = ({ editorState, prevEditorState, dirtyLeaves, dirtyElements, tags }) => {
        const current = historyState.current;
        const redoStack = historyState.redoStack;
        const undoStack = historyState.undoStack;
        const currentEditorState = current === null ? null : current.editorState;
        if (current !== null && editorState === currentEditorState) {
          return;
        }
        const mergeAction = getMergeAction(prevEditorState, editorState, current, dirtyLeaves, dirtyElements, tags);
        if (mergeAction === HISTORY_PUSH) {
          if (redoStack.length !== 0) {
            historyState.redoStack = [];
            editor.dispatchCommand(lexical2.CAN_REDO_COMMAND, false);
          }
          if (current !== null) {
            undoStack.push({
              ...current,
            });
            editor.dispatchCommand(lexical2.CAN_UNDO_COMMAND, true);
          }
        } else if (mergeAction === DISCARD_HISTORY_CANDIDATE) {
          return;
        }
        historyState.current = {
          editor,
          editorState,
        };
      };
      const unregisterCommandListener = utils.mergeRegister(
        editor.registerCommand(
          lexical2.UNDO_COMMAND,
          () => {
            undo(editor, historyState);
            return true;
          },
          lexical2.COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          lexical2.REDO_COMMAND,
          () => {
            redo(editor, historyState);
            return true;
          },
          lexical2.COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          lexical2.CLEAR_EDITOR_COMMAND,
          () => {
            clearHistory(historyState);
            return false;
          },
          lexical2.COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          lexical2.CLEAR_HISTORY_COMMAND,
          () => {
            clearHistory(historyState);
            editor.dispatchCommand(lexical2.CAN_REDO_COMMAND, false);
            editor.dispatchCommand(lexical2.CAN_UNDO_COMMAND, false);
            return true;
          },
          lexical2.COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerUpdateListener(applyChange),
      );
      const unregisterUpdateListener = editor.registerUpdateListener(applyChange);
      return () => {
        unregisterCommandListener();
        unregisterUpdateListener();
      };
    }
    function createEmptyHistoryState() {
      return {
        current: null,
        redoStack: [],
        undoStack: [],
      };
    }
    exports.createEmptyHistoryState = createEmptyHistoryState;
    exports.registerHistory = registerHistory;
  },
});

// node_modules/@lexical/history/LexicalHistory.js
const require_LexicalHistory = __commonJS({
  "node_modules/@lexical/history/LexicalHistory.js"(exports, module) {
    const LexicalHistory = true ? require_LexicalHistory_dev() : null;
    module.exports = LexicalHistory;
  },
});

// node_modules/@lexical/react/LexicalHistoryPlugin.dev.js
const require_LexicalHistoryPlugin_dev = __commonJS({
  "node_modules/@lexical/react/LexicalHistoryPlugin.dev.js"(exports) {
    const LexicalComposerContext2 = require_LexicalComposerContext();
    const history = require_LexicalHistory();
    const react = require_react();
    function useHistory(editor, externalHistoryState, delay = 1e3) {
      const historyState = react.useMemo(
        () => externalHistoryState || history.createEmptyHistoryState(),
        [externalHistoryState],
      );
      react.useEffect(() => {
        return history.registerHistory(editor, historyState, delay);
      }, [delay, editor, historyState]);
    }
    function HistoryPlugin2({ externalHistoryState }) {
      const [editor] = LexicalComposerContext2.useLexicalComposerContext();
      useHistory(editor, externalHistoryState);
      return null;
    }
    exports.createEmptyHistoryState = history.createEmptyHistoryState;
    exports.HistoryPlugin = HistoryPlugin2;
  },
});

// node_modules/@lexical/react/LexicalHistoryPlugin.js
const require_LexicalHistoryPlugin = __commonJS({
  "node_modules/@lexical/react/LexicalHistoryPlugin.js"(exports, module) {
    const LexicalHistoryPlugin = true ? require_LexicalHistoryPlugin_dev() : null;
    module.exports = LexicalHistoryPlugin;
  },
});

// node_modules/@lexical/react/LexicalErrorBoundary.dev.js
const require_LexicalErrorBoundary_dev = __commonJS({
  "node_modules/@lexical/react/LexicalErrorBoundary.dev.js"(exports, module) {
    const React2 = require_react();
    function _setPrototypeOf(o, p) {
      _setPrototypeOf = Object.setPrototypeOf
        ? Object.setPrototypeOf.bind()
        : function _setPrototypeOf2(o2, p2) {
            o2.__proto__ = p2;
            return o2;
          };
      return _setPrototypeOf(o, p);
    }
    function _inheritsLoose(subClass, superClass) {
      subClass.prototype = Object.create(superClass.prototype);
      subClass.prototype.constructor = subClass;
      _setPrototypeOf(subClass, superClass);
    }
    const changedArray = function changedArray2(a, b) {
      if (a === void 0) {
        a = [];
      }
      if (b === void 0) {
        b = [];
      }
      return a.length !== b.length || a.some((item, index) => !Object.is(item, b[index]));
    };
    const initialState = {
      error: null,
    };
    const ErrorBoundary = /* @__PURE__ */ ((_React$Component) => {
      _inheritsLoose(ErrorBoundary2, _React$Component);
      function ErrorBoundary2() {
        let _this;
        for (let _len = arguments.length, _args = new Array(_len), _key = 0; _key < _len; _key++) {
          _args[_key] = arguments[_key];
        }
        _this = _React$Component.call.apply(_React$Component, [this].concat(_args)) || this;
        _this.state = initialState;
        _this.resetErrorBoundary = () => {
          let _this$props;
          for (let _len2 = arguments.length, args = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
            args[_key2] = arguments[_key2];
          }
          _this.props.onReset == null ? void 0 : (_this$props = _this.props).onReset.apply(_this$props, args);
          _this.reset();
        };
        return _this;
      }
      ErrorBoundary2.getDerivedStateFromError = function getDerivedStateFromError(error) {
        return {
          error,
        };
      };
      const _proto = ErrorBoundary2.prototype;
      _proto.reset = function reset() {
        this.setState(initialState);
      };
      _proto.componentDidCatch = function componentDidCatch(error, info) {
        let _this$props$onError;
        let _this$props2;
        (_this$props$onError = (_this$props2 = this.props).onError) == null
          ? void 0
          : _this$props$onError.call(_this$props2, error, info);
      };
      _proto.componentDidUpdate = function componentDidUpdate(prevProps, prevState) {
        const error = this.state.error;
        const resetKeys = this.props.resetKeys;
        if (error !== null && prevState.error !== null && changedArray(prevProps.resetKeys, resetKeys)) {
          let _this$props$onResetKe;
          let _this$props3;
          (_this$props$onResetKe = (_this$props3 = this.props).onResetKeysChange) == null
            ? void 0
            : _this$props$onResetKe.call(_this$props3, prevProps.resetKeys, resetKeys);
          this.reset();
        }
      };
      _proto.render = function render() {
        const error = this.state.error;
        const _this$props4 = this.props;
        const fallbackRender = _this$props4.fallbackRender;
        const FallbackComponent = _this$props4.FallbackComponent;
        const fallback = _this$props4.fallback;
        if (error !== null) {
          const _props = {
            error,
            resetErrorBoundary: this.resetErrorBoundary,
          };
          if (/* @__PURE__ */ React2.isValidElement(fallback)) {
            return fallback;
          }
          if (typeof fallbackRender === "function") {
            return fallbackRender(_props);
          }
          if (FallbackComponent) {
            return /* @__PURE__ */ React2.createElement(FallbackComponent, _props);
          }
          throw new Error("react-error-boundary requires either a fallback, fallbackRender, or FallbackComponent prop");
        }
        return this.props.children;
      };
      return ErrorBoundary2;
    })(React2.Component);
    function LexicalErrorBoundary2({ children, onError: onError2 }) {
      return /* @__PURE__ */ React2.createElement(
        ErrorBoundary,
        {
          fallback: /* @__PURE__ */ React2.createElement(
            "div",
            {
              style: {
                border: "1px solid #f00",
                color: "#f00",
                padding: "8px",
              },
            },
            "An error was thrown.",
          ),
          onError: onError2,
        },
        children,
      );
    }
    module.exports = LexicalErrorBoundary2;
  },
});

// node_modules/@lexical/react/LexicalErrorBoundary.js
const require_LexicalErrorBoundary = __commonJS({
  "node_modules/@lexical/react/LexicalErrorBoundary.js"(exports, module) {
    const LexicalErrorBoundary2 = true ? require_LexicalErrorBoundary_dev() : null;
    module.exports = LexicalErrorBoundary2;
  },
});

// node_modules/@lexical/list/LexicalList.dev.js
const require_LexicalList_dev = __commonJS({
  "node_modules/@lexical/list/LexicalList.dev.js"(exports) {
    const lexical2 = require_Lexical();
    const utils = require_LexicalUtils();
    function $getListDepth(listNode) {
      let depth = 1;
      let parent = listNode.getParent();
      while (parent != null) {
        if ($isListItemNode(parent)) {
          const parentList = parent.getParent();
          if ($isListNode(parentList)) {
            depth++;
            parent = parentList.getParent();
            continue;
          }
          throw Error("A ListItemNode must have a ListNode for a parent.");
        }
        return depth;
      }
      return depth;
    }
    function $getTopListNode(listItem) {
      let list = listItem.getParent();
      if (!$isListNode(list)) {
        throw Error("A ListItemNode must have a ListNode for a parent.");
      }
      let parent = list;
      while (parent !== null) {
        parent = parent.getParent();
        if ($isListNode(parent)) {
          list = parent;
        }
      }
      return list;
    }
    function $getAllListItems(node) {
      let listItemNodes = [];
      const listChildren = node.getChildren().filter($isListItemNode);
      for (let i = 0; i < listChildren.length; i++) {
        const listItemNode = listChildren[i];
        const firstChild = listItemNode.getFirstChild();
        if ($isListNode(firstChild)) {
          listItemNodes = listItemNodes.concat($getAllListItems(firstChild));
        } else {
          listItemNodes.push(listItemNode);
        }
      }
      return listItemNodes;
    }
    function isNestedListNode(node) {
      return $isListItemNode(node) && $isListNode(node.getFirstChild());
    }
    function $removeHighestEmptyListParent(sublist) {
      let emptyListPtr = sublist;
      while (emptyListPtr.getNextSibling() == null && emptyListPtr.getPreviousSibling() == null) {
        const parent = emptyListPtr.getParent();
        if (parent == null || !($isListItemNode(emptyListPtr) || $isListNode(emptyListPtr))) {
          break;
        }
        emptyListPtr = parent;
      }
      emptyListPtr.remove();
    }
    function wrapInListItem(node) {
      const listItemWrapper = $createListItemNode();
      return listItemWrapper.append(node);
    }
    function $isSelectingEmptyListItem(anchorNode, nodes) {
      return (
        $isListItemNode(anchorNode) &&
        (nodes.length === 0 || (nodes.length === 1 && anchorNode.is(nodes[0]) && anchorNode.getChildrenSize() === 0))
      );
    }
    function $getListItemValue(listItem) {
      const list = listItem.getParent();
      let value = 1;
      if (list != null) {
        if (!$isListNode(list)) {
          throw Error("$getListItemValue: list node is not parent of list item node");
        }
        value = list.getStart();
      }
      const siblings = listItem.getPreviousSiblings();
      for (let i = 0; i < siblings.length; i++) {
        const sibling = siblings[i];
        if ($isListItemNode(sibling) && !$isListNode(sibling.getFirstChild())) {
          value++;
        }
      }
      return value;
    }
    function insertList(editor, listType) {
      editor.update(() => {
        const selection = lexical2.$getSelection();
        if (lexical2.$INTERNAL_isPointSelection(selection)) {
          const nodes = selection.getNodes();
          const anchor = selection.anchor;
          const anchorNode = anchor.getNode();
          const anchorNodeParent = anchorNode.getParent();
          if ($isSelectingEmptyListItem(anchorNode, nodes)) {
            const list = $createListNode(listType);
            if (lexical2.$isRootOrShadowRoot(anchorNodeParent)) {
              anchorNode.replace(list);
              const listItem = $createListItemNode();
              if (lexical2.$isElementNode(anchorNode)) {
                listItem.setFormat(anchorNode.getFormatType());
                listItem.setIndent(anchorNode.getIndent());
              }
              list.append(listItem);
            } else if ($isListItemNode(anchorNode)) {
              const parent = anchorNode.getParentOrThrow();
              append(list, parent.getChildren());
              parent.replace(list);
            }
            return;
          }
          const handled = /* @__PURE__ */ new Set();
          for (let i = 0; i < nodes.length; i++) {
            const node = nodes[i];
            if (
              lexical2.$isElementNode(node) &&
              node.isEmpty() &&
              !$isListItemNode(node) &&
              !handled.has(node.getKey())
            ) {
              createListOrMerge(node, listType);
              continue;
            }
            if (lexical2.$isLeafNode(node)) {
              let parent = node.getParent();
              while (parent != null) {
                const parentKey = parent.getKey();
                if ($isListNode(parent)) {
                  if (!handled.has(parentKey)) {
                    const newListNode = $createListNode(listType);
                    append(newListNode, parent.getChildren());
                    parent.replace(newListNode);
                    updateChildrenListItemValue(newListNode);
                    handled.add(parentKey);
                  }
                  break;
                }
                const nextParent = parent.getParent();
                if (lexical2.$isRootOrShadowRoot(nextParent) && !handled.has(parentKey)) {
                  handled.add(parentKey);
                  createListOrMerge(parent, listType);
                  break;
                }
                parent = nextParent;
              }
            }
          }
        }
      });
    }
    function append(node, nodesToAppend) {
      node.splice(node.getChildrenSize(), 0, nodesToAppend);
    }
    function createListOrMerge(node, listType) {
      if ($isListNode(node)) {
        return node;
      }
      const previousSibling = node.getPreviousSibling();
      const nextSibling = node.getNextSibling();
      const listItem = $createListItemNode();
      listItem.setFormat(node.getFormatType());
      listItem.setIndent(node.getIndent());
      append(listItem, node.getChildren());
      if ($isListNode(previousSibling) && listType === previousSibling.getListType()) {
        previousSibling.append(listItem);
        node.remove();
        if ($isListNode(nextSibling) && listType === nextSibling.getListType()) {
          append(previousSibling, nextSibling.getChildren());
          nextSibling.remove();
        }
        return previousSibling;
      }
      if ($isListNode(nextSibling) && listType === nextSibling.getListType()) {
        nextSibling.getFirstChildOrThrow().insertBefore(listItem);
        node.remove();
        return nextSibling;
      }
      const list = $createListNode(listType);
      list.append(listItem);
      node.replace(list);
      updateChildrenListItemValue(list);
      return list;
    }
    function mergeLists(list1, list2) {
      const listItem1 = list1.getLastChild();
      const listItem2 = list2.getFirstChild();
      if (listItem1 && listItem2 && isNestedListNode(listItem1) && isNestedListNode(listItem2)) {
        mergeLists(listItem1.getFirstChild(), listItem2.getFirstChild());
        listItem2.remove();
      }
      const toMerge = list2.getChildren();
      if (toMerge.length > 0) {
        list1.append(...toMerge);
        updateChildrenListItemValue(list1);
      }
      list2.remove();
    }
    function removeList(editor) {
      editor.update(() => {
        const selection = lexical2.$getSelection();
        if (lexical2.$isRangeSelection(selection)) {
          const listNodes = /* @__PURE__ */ new Set();
          const nodes = selection.getNodes();
          const anchorNode = selection.anchor.getNode();
          if ($isSelectingEmptyListItem(anchorNode, nodes)) {
            listNodes.add($getTopListNode(anchorNode));
          } else {
            for (let i = 0; i < nodes.length; i++) {
              const node = nodes[i];
              if (lexical2.$isLeafNode(node)) {
                const listItemNode = utils.$getNearestNodeOfType(node, ListItemNode);
                if (listItemNode != null) {
                  listNodes.add($getTopListNode(listItemNode));
                }
              }
            }
          }
          for (const listNode of listNodes) {
            let insertionPoint = listNode;
            const listItems = $getAllListItems(listNode);
            for (const listItemNode of listItems) {
              const paragraph = lexical2.$createParagraphNode();
              append(paragraph, listItemNode.getChildren());
              insertionPoint.insertAfter(paragraph);
              insertionPoint = paragraph;
              if (listItemNode.__key === selection.anchor.key) {
                selection.anchor.set(paragraph.getKey(), 0, "element");
              }
              if (listItemNode.__key === selection.focus.key) {
                selection.focus.set(paragraph.getKey(), 0, "element");
              }
              listItemNode.remove();
            }
            listNode.remove();
          }
        }
      });
    }
    function updateChildrenListItemValue(list, children) {
      const childrenOrExisting = children || list.getChildren();
      if (childrenOrExisting !== void 0) {
        for (let i = 0; i < childrenOrExisting.length; i++) {
          const child = childrenOrExisting[i];
          if ($isListItemNode(child)) {
            const prevValue = child.getValue();
            const nextValue = $getListItemValue(child);
            if (prevValue !== nextValue) {
              child.setValue(nextValue);
            }
          }
        }
      }
    }
    function $handleIndent(listItemNode) {
      const removed = /* @__PURE__ */ new Set();
      if (isNestedListNode(listItemNode) || removed.has(listItemNode.getKey())) {
        return;
      }
      const parent = listItemNode.getParent();
      const nextSibling = listItemNode.getNextSibling();
      const previousSibling = listItemNode.getPreviousSibling();
      if (isNestedListNode(nextSibling) && isNestedListNode(previousSibling)) {
        const innerList = previousSibling.getFirstChild();
        if ($isListNode(innerList)) {
          innerList.append(listItemNode);
          const nextInnerList = nextSibling.getFirstChild();
          if ($isListNode(nextInnerList)) {
            const children = nextInnerList.getChildren();
            append(innerList, children);
            nextSibling.remove();
            removed.add(nextSibling.getKey());
          }
          updateChildrenListItemValue(innerList);
        }
      } else if (isNestedListNode(nextSibling)) {
        const innerList = nextSibling.getFirstChild();
        if ($isListNode(innerList)) {
          const firstChild = innerList.getFirstChild();
          if (firstChild !== null) {
            firstChild.insertBefore(listItemNode);
          }
          updateChildrenListItemValue(innerList);
        }
      } else if (isNestedListNode(previousSibling)) {
        const innerList = previousSibling.getFirstChild();
        if ($isListNode(innerList)) {
          innerList.append(listItemNode);
          updateChildrenListItemValue(innerList);
        }
      } else {
        if ($isListNode(parent)) {
          const newListItem = $createListItemNode();
          const newList = $createListNode(parent.getListType());
          newListItem.append(newList);
          newList.append(listItemNode);
          if (previousSibling) {
            previousSibling.insertAfter(newListItem);
          } else if (nextSibling) {
            nextSibling.insertBefore(newListItem);
          } else {
            parent.append(newListItem);
          }
          updateChildrenListItemValue(newList);
        }
      }
      if ($isListNode(parent)) {
        updateChildrenListItemValue(parent);
      }
    }
    function $handleOutdent(listItemNode) {
      if (isNestedListNode(listItemNode)) {
        return;
      }
      const parentList = listItemNode.getParent();
      const grandparentListItem = parentList ? parentList.getParent() : void 0;
      const greatGrandparentList = grandparentListItem ? grandparentListItem.getParent() : void 0;
      if ($isListNode(greatGrandparentList) && $isListItemNode(grandparentListItem) && $isListNode(parentList)) {
        const firstChild = parentList ? parentList.getFirstChild() : void 0;
        const lastChild = parentList ? parentList.getLastChild() : void 0;
        if (listItemNode.is(firstChild)) {
          grandparentListItem.insertBefore(listItemNode);
          if (parentList.isEmpty()) {
            grandparentListItem.remove();
          }
        } else if (listItemNode.is(lastChild)) {
          grandparentListItem.insertAfter(listItemNode);
          if (parentList.isEmpty()) {
            grandparentListItem.remove();
          }
        } else {
          const listType = parentList.getListType();
          const previousSiblingsListItem = $createListItemNode();
          const previousSiblingsList = $createListNode(listType);
          previousSiblingsListItem.append(previousSiblingsList);
          listItemNode.getPreviousSiblings().forEach((sibling) => previousSiblingsList.append(sibling));
          const nextSiblingsListItem = $createListItemNode();
          const nextSiblingsList = $createListNode(listType);
          nextSiblingsListItem.append(nextSiblingsList);
          append(nextSiblingsList, listItemNode.getNextSiblings());
          grandparentListItem.insertBefore(previousSiblingsListItem);
          grandparentListItem.insertAfter(nextSiblingsListItem);
          grandparentListItem.replace(listItemNode);
        }
        updateChildrenListItemValue(parentList);
        updateChildrenListItemValue(greatGrandparentList);
      }
    }
    function $handleListInsertParagraph() {
      const selection = lexical2.$getSelection();
      if (!lexical2.$isRangeSelection(selection) || !selection.isCollapsed()) {
        return false;
      }
      const anchor = selection.anchor.getNode();
      if (!$isListItemNode(anchor) || anchor.getChildrenSize() !== 0) {
        return false;
      }
      const topListNode = $getTopListNode(anchor);
      const parent = anchor.getParent();
      if (!$isListNode(parent)) {
        throw Error("A ListItemNode must have a ListNode for a parent.");
      }
      const grandparent = parent.getParent();
      let replacementNode;
      if (lexical2.$isRootOrShadowRoot(grandparent)) {
        replacementNode = lexical2.$createParagraphNode();
        topListNode.insertAfter(replacementNode);
      } else if ($isListItemNode(grandparent)) {
        replacementNode = $createListItemNode();
        grandparent.insertAfter(replacementNode);
      } else {
        return false;
      }
      replacementNode.select();
      const nextSiblings = anchor.getNextSiblings();
      if (nextSiblings.length > 0) {
        const newList = $createListNode(parent.getListType());
        if (lexical2.$isParagraphNode(replacementNode)) {
          replacementNode.insertAfter(newList);
        } else {
          const newListItem = $createListItemNode();
          newListItem.append(newList);
          replacementNode.insertAfter(newListItem);
        }
        nextSiblings.forEach((sibling) => {
          sibling.remove();
          newList.append(sibling);
        });
      }
      $removeHighestEmptyListParent(anchor);
      return true;
    }
    const ListItemNode = class extends lexical2.ElementNode {
      /** @internal */
      /** @internal */
      static getType() {
        return "listitem";
      }
      static clone(node) {
        return new ListItemNode(node.__value, node.__checked, node.__key);
      }
      constructor(value, checked, key) {
        super(key);
        this.__value = value === void 0 ? 1 : value;
        this.__checked = checked;
      }
      createDOM(config) {
        const element = document.createElement("li");
        const parent = this.getParent();
        if ($isListNode(parent) && parent.getListType() === "check") {
          updateListItemChecked(element, this, null);
        }
        element.value = this.__value;
        $setListItemThemeClassNames(element, config.theme, this);
        return element;
      }
      updateDOM(prevNode, dom, config) {
        const parent = this.getParent();
        if ($isListNode(parent) && parent.getListType() === "check") {
          updateListItemChecked(dom, this, prevNode);
        }
        dom.value = this.__value;
        $setListItemThemeClassNames(dom, config.theme, this);
        return false;
      }
      static transform() {
        return (node) => {
          const parent = node.getParent();
          if ($isListNode(parent)) {
            updateChildrenListItemValue(parent);
            if (!$isListItemNode(node)) {
              throw Error("node is not a ListItemNode");
            }
            if (parent.getListType() !== "check" && node.getChecked() != null) {
              node.setChecked(void 0);
            }
          }
        };
      }
      static importDOM() {
        return {
          li: (node) => ({
            conversion: convertListItemElement,
            priority: 0,
          }),
        };
      }
      static importJSON(serializedNode) {
        const node = $createListItemNode();
        node.setChecked(serializedNode.checked);
        node.setValue(serializedNode.value);
        node.setFormat(serializedNode.format);
        node.setDirection(serializedNode.direction);
        return node;
      }
      exportDOM(editor) {
        const element = this.createDOM(editor._config);
        element.style.textAlign = this.getFormatType();
        return {
          element,
        };
      }
      exportJSON() {
        return {
          ...super.exportJSON(),
          checked: this.getChecked(),
          type: "listitem",
          value: this.getValue(),
          version: 1,
        };
      }
      append(...nodes) {
        for (let i = 0; i < nodes.length; i++) {
          const node = nodes[i];
          if (lexical2.$isElementNode(node) && this.canMergeWith(node)) {
            const children = node.getChildren();
            this.append(...children);
            node.remove();
          } else {
            super.append(node);
          }
        }
        return this;
      }
      replace(replaceWithNode, includeChildren) {
        if ($isListItemNode(replaceWithNode)) {
          return super.replace(replaceWithNode);
        }
        this.setIndent(0);
        const list = this.getParentOrThrow();
        if (!$isListNode(list)) return replaceWithNode;
        if (list.__first === this.getKey()) {
          list.insertBefore(replaceWithNode);
        } else if (list.__last === this.getKey()) {
          list.insertAfter(replaceWithNode);
        } else {
          const newList = $createListNode(list.getListType());
          let nextSibling = this.getNextSibling();
          while (nextSibling) {
            const nodeToAppend = nextSibling;
            nextSibling = nextSibling.getNextSibling();
            newList.append(nodeToAppend);
          }
          list.insertAfter(replaceWithNode);
          replaceWithNode.insertAfter(newList);
        }
        if (includeChildren) {
          if (!lexical2.$isElementNode(replaceWithNode)) {
            throw Error("includeChildren should only be true for ElementNodes");
          }
          this.getChildren().forEach((child) => {
            replaceWithNode.append(child);
          });
        }
        this.remove();
        if (list.getChildrenSize() === 0) {
          list.remove();
        }
        return replaceWithNode;
      }
      insertAfter(node, restoreSelection = true) {
        const listNode = this.getParentOrThrow();
        if (!$isListNode(listNode)) {
          throw Error("insertAfter: list node is not parent of list item node");
        }
        const siblings = this.getNextSiblings();
        if ($isListItemNode(node)) {
          const after = super.insertAfter(node, restoreSelection);
          const afterListNode = node.getParentOrThrow();
          if ($isListNode(afterListNode)) {
            updateChildrenListItemValue(afterListNode);
          }
          return after;
        }
        if ($isListNode(node)) {
          let child = node;
          const children = node.getChildren();
          for (let i = children.length - 1; i >= 0; i--) {
            child = children[i];
            this.insertAfter(child, restoreSelection);
          }
          return child;
        }
        listNode.insertAfter(node, restoreSelection);
        if (siblings.length !== 0) {
          const newListNode = $createListNode(listNode.getListType());
          siblings.forEach((sibling) => newListNode.append(sibling));
          node.insertAfter(newListNode, restoreSelection);
        }
        return node;
      }
      remove(preserveEmptyParent) {
        const prevSibling = this.getPreviousSibling();
        const nextSibling = this.getNextSibling();
        super.remove(preserveEmptyParent);
        if (prevSibling && nextSibling && isNestedListNode(prevSibling) && isNestedListNode(nextSibling)) {
          mergeLists(prevSibling.getFirstChild(), nextSibling.getFirstChild());
          nextSibling.remove();
        } else if (nextSibling) {
          const parent = nextSibling.getParent();
          if ($isListNode(parent)) {
            updateChildrenListItemValue(parent);
          }
        }
      }
      insertNewAfter(_2, restoreSelection = true) {
        const newElement = $createListItemNode(this.__checked == null ? void 0 : false);
        this.insertAfter(newElement, restoreSelection);
        return newElement;
      }
      collapseAtStart(selection) {
        const paragraph = lexical2.$createParagraphNode();
        const children = this.getChildren();
        children.forEach((child) => paragraph.append(child));
        const listNode = this.getParentOrThrow();
        const listNodeParent = listNode.getParentOrThrow();
        const isIndented = $isListItemNode(listNodeParent);
        if (listNode.getChildrenSize() === 1) {
          if (isIndented) {
            listNode.remove();
            listNodeParent.select();
          } else {
            listNode.insertBefore(paragraph);
            listNode.remove();
            const anchor = selection.anchor;
            const focus = selection.focus;
            const key = paragraph.getKey();
            if (anchor.type === "element" && anchor.getNode().is(this)) {
              anchor.set(key, anchor.offset, "element");
            }
            if (focus.type === "element" && focus.getNode().is(this)) {
              focus.set(key, focus.offset, "element");
            }
          }
        } else {
          listNode.insertBefore(paragraph);
          this.remove();
        }
        return true;
      }
      getValue() {
        const self = this.getLatest();
        return self.__value;
      }
      setValue(value) {
        const self = this.getWritable();
        self.__value = value;
      }
      getChecked() {
        const self = this.getLatest();
        return self.__checked;
      }
      setChecked(checked) {
        const self = this.getWritable();
        self.__checked = checked;
      }
      toggleChecked() {
        this.setChecked(!this.__checked);
      }
      getIndent() {
        const parent = this.getParent();
        if (parent === null) {
          return this.getLatest().__indent;
        }
        let listNodeParent = parent.getParentOrThrow();
        let indentLevel = 0;
        while ($isListItemNode(listNodeParent)) {
          listNodeParent = listNodeParent.getParentOrThrow().getParentOrThrow();
          indentLevel++;
        }
        return indentLevel;
      }
      setIndent(indent) {
        if (!(typeof indent === "number" && indent > -1)) {
          throw Error("Invalid indent value.");
        }
        let currentIndent = this.getIndent();
        while (currentIndent !== indent) {
          if (currentIndent < indent) {
            $handleIndent(this);
            currentIndent++;
          } else {
            $handleOutdent(this);
            currentIndent--;
          }
        }
        return this;
      }
      insertBefore(nodeToInsert) {
        if ($isListItemNode(nodeToInsert)) {
          const parent = this.getParentOrThrow();
          if ($isListNode(parent)) {
            const siblings = this.getNextSiblings();
            updateChildrenListItemValue(parent, siblings);
          }
        }
        return super.insertBefore(nodeToInsert);
      }
      canInsertAfter(node) {
        return $isListItemNode(node);
      }
      canReplaceWith(replacement) {
        return $isListItemNode(replacement);
      }
      canMergeWith(node) {
        return lexical2.$isParagraphNode(node) || $isListItemNode(node);
      }
      extractWithChild(child, selection) {
        if (!lexical2.$isRangeSelection(selection)) {
          return false;
        }
        const anchorNode = selection.anchor.getNode();
        const focusNode = selection.focus.getNode();
        return (
          this.isParentOf(anchorNode) &&
          this.isParentOf(focusNode) &&
          this.getTextContent().length === selection.getTextContent().length
        );
      }
      isParentRequired() {
        return true;
      }
      createParentElementNode() {
        return $createListNode("bullet");
      }
    };
    function $setListItemThemeClassNames(dom, editorThemeClasses, node) {
      const classesToAdd = [];
      const classesToRemove = [];
      const listTheme = editorThemeClasses.list;
      const listItemClassName = listTheme ? listTheme.listitem : void 0;
      let nestedListItemClassName;
      if (listTheme?.nested) {
        nestedListItemClassName = listTheme.nested.listitem;
      }
      if (listItemClassName !== void 0) {
        const listItemClasses = listItemClassName.split(" ");
        classesToAdd.push(...listItemClasses);
      }
      if (listTheme) {
        const parentNode = node.getParent();
        const isCheckList = $isListNode(parentNode) && parentNode.getListType() === "check";
        const checked = node.getChecked();
        if (!isCheckList || checked) {
          classesToRemove.push(listTheme.listitemUnchecked);
        }
        if (!isCheckList || !checked) {
          classesToRemove.push(listTheme.listitemChecked);
        }
        if (isCheckList) {
          classesToAdd.push(checked ? listTheme.listitemChecked : listTheme.listitemUnchecked);
        }
      }
      if (nestedListItemClassName !== void 0) {
        const nestedListItemClasses = nestedListItemClassName.split(" ");
        if (node.getChildren().some((child) => $isListNode(child))) {
          classesToAdd.push(...nestedListItemClasses);
        } else {
          classesToRemove.push(...nestedListItemClasses);
        }
      }
      if (classesToRemove.length > 0) {
        utils.removeClassNamesFromElement(dom, ...classesToRemove);
      }
      if (classesToAdd.length > 0) {
        utils.addClassNamesToElement(dom, ...classesToAdd);
      }
    }
    function updateListItemChecked(dom, listItemNode, prevListItemNode, listNode) {
      if ($isListNode(listItemNode.getFirstChild())) {
        dom.removeAttribute("role");
        dom.removeAttribute("tabIndex");
        dom.removeAttribute("aria-checked");
      } else {
        dom.setAttribute("role", "checkbox");
        dom.setAttribute("tabIndex", "-1");
        if (!prevListItemNode || listItemNode.__checked !== prevListItemNode.__checked) {
          dom.setAttribute("aria-checked", listItemNode.getChecked() ? "true" : "false");
        }
      }
    }
    function convertListItemElement(domNode) {
      const checked = utils.isHTMLElement(domNode) && domNode.getAttribute("aria-checked") === "true";
      return {
        node: $createListItemNode(checked),
      };
    }
    function $createListItemNode(checked) {
      return lexical2.$applyNodeReplacement(new ListItemNode(void 0, checked));
    }
    function $isListItemNode(node) {
      return node instanceof ListItemNode;
    }
    const ListNode = class extends lexical2.ElementNode {
      /** @internal */
      /** @internal */
      /** @internal */
      static getType() {
        return "list";
      }
      static clone(node) {
        const listType = node.__listType || TAG_TO_LIST_TYPE[node.__tag];
        return new ListNode(listType, node.__start, node.__key);
      }
      constructor(listType, start, key) {
        super(key);
        const _listType = TAG_TO_LIST_TYPE[listType] || listType;
        this.__listType = _listType;
        this.__tag = _listType === "number" ? "ol" : "ul";
        this.__start = start;
      }
      getTag() {
        return this.__tag;
      }
      setListType(type) {
        const writable = this.getWritable();
        writable.__listType = type;
        writable.__tag = type === "number" ? "ol" : "ul";
      }
      getListType() {
        return this.__listType;
      }
      getStart() {
        return this.__start;
      }
      // View
      createDOM(config, _editor) {
        const tag = this.__tag;
        const dom = document.createElement(tag);
        if (this.__start !== 1) {
          dom.setAttribute("start", String(this.__start));
        }
        dom.__lexicalListType = this.__listType;
        setListThemeClassNames(dom, config.theme, this);
        return dom;
      }
      updateDOM(prevNode, dom, config) {
        if (prevNode.__tag !== this.__tag) {
          return true;
        }
        setListThemeClassNames(dom, config.theme, this);
        return false;
      }
      static importDOM() {
        return {
          ol: (node) => ({
            conversion: convertListNode,
            priority: 0,
          }),
          ul: (node) => ({
            conversion: convertListNode,
            priority: 0,
          }),
        };
      }
      static importJSON(serializedNode) {
        const node = $createListNode(serializedNode.listType, serializedNode.start);
        node.setFormat(serializedNode.format);
        node.setIndent(serializedNode.indent);
        node.setDirection(serializedNode.direction);
        return node;
      }
      exportDOM(editor) {
        const { element } = super.exportDOM(editor);
        if (element && utils.isHTMLElement(element)) {
          if (this.__start !== 1) {
            element.setAttribute("start", String(this.__start));
          }
          if (this.__listType === "check") {
            element.setAttribute("__lexicalListType", "check");
          }
        }
        return {
          element,
        };
      }
      exportJSON() {
        return {
          ...super.exportJSON(),
          listType: this.getListType(),
          start: this.getStart(),
          tag: this.getTag(),
          type: "list",
          version: 1,
        };
      }
      canBeEmpty() {
        return false;
      }
      canIndent() {
        return false;
      }
      append(...nodesToAppend) {
        for (let i = 0; i < nodesToAppend.length; i++) {
          const currentNode = nodesToAppend[i];
          if ($isListItemNode(currentNode)) {
            super.append(currentNode);
          } else {
            const listItemNode = $createListItemNode();
            if ($isListNode(currentNode)) {
              listItemNode.append(currentNode);
            } else if (lexical2.$isElementNode(currentNode)) {
              const textNode = lexical2.$createTextNode(currentNode.getTextContent());
              listItemNode.append(textNode);
            } else {
              listItemNode.append(currentNode);
            }
            super.append(listItemNode);
          }
        }
        updateChildrenListItemValue(this);
        return this;
      }
      extractWithChild(child) {
        return $isListItemNode(child);
      }
    };
    function setListThemeClassNames(dom, editorThemeClasses, node) {
      const classesToAdd = [];
      const classesToRemove = [];
      const listTheme = editorThemeClasses.list;
      if (listTheme !== void 0) {
        const listLevelsClassNames = listTheme[`${node.__tag}Depth`] || [];
        const listDepth = $getListDepth(node) - 1;
        const normalizedListDepth = listDepth % listLevelsClassNames.length;
        const listLevelClassName = listLevelsClassNames[normalizedListDepth];
        const listClassName = listTheme[node.__tag];
        let nestedListClassName;
        const nestedListTheme = listTheme.nested;
        if (nestedListTheme !== void 0 && nestedListTheme.list) {
          nestedListClassName = nestedListTheme.list;
        }
        if (listClassName !== void 0) {
          classesToAdd.push(listClassName);
        }
        if (listLevelClassName !== void 0) {
          const listItemClasses = listLevelClassName.split(" ");
          classesToAdd.push(...listItemClasses);
          for (let i = 0; i < listLevelsClassNames.length; i++) {
            if (i !== normalizedListDepth) {
              classesToRemove.push(node.__tag + i);
            }
          }
        }
        if (nestedListClassName !== void 0) {
          const nestedListItemClasses = nestedListClassName.split(" ");
          if (listDepth > 1) {
            classesToAdd.push(...nestedListItemClasses);
          } else {
            classesToRemove.push(...nestedListItemClasses);
          }
        }
      }
      if (classesToRemove.length > 0) {
        utils.removeClassNamesFromElement(dom, ...classesToRemove);
      }
      if (classesToAdd.length > 0) {
        utils.addClassNamesToElement(dom, ...classesToAdd);
      }
    }
    function normalizeChildren(nodes) {
      const normalizedListItems = [];
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        if ($isListItemNode(node)) {
          normalizedListItems.push(node);
          const children = node.getChildren();
          if (children.length > 1) {
            children.forEach((child) => {
              if ($isListNode(child)) {
                normalizedListItems.push(wrapInListItem(child));
              }
            });
          }
        } else {
          normalizedListItems.push(wrapInListItem(node));
        }
      }
      return normalizedListItems;
    }
    function convertListNode(domNode) {
      const nodeName = domNode.nodeName.toLowerCase();
      let node = null;
      if (nodeName === "ol") {
        const start = domNode.start;
        node = $createListNode("number", start);
      } else if (nodeName === "ul") {
        if (utils.isHTMLElement(domNode) && domNode.getAttribute("__lexicallisttype") === "check") {
          node = $createListNode("check");
        } else {
          node = $createListNode("bullet");
        }
      }
      return {
        after: normalizeChildren,
        node,
      };
    }
    const TAG_TO_LIST_TYPE = {
      ol: "number",
      ul: "bullet",
    };
    function $createListNode(listType, start = 1) {
      return lexical2.$applyNodeReplacement(new ListNode(listType, start));
    }
    function $isListNode(node) {
      return node instanceof ListNode;
    }
    const INSERT_UNORDERED_LIST_COMMAND = lexical2.createCommand("INSERT_UNORDERED_LIST_COMMAND");
    const INSERT_ORDERED_LIST_COMMAND = lexical2.createCommand("INSERT_ORDERED_LIST_COMMAND");
    const INSERT_CHECK_LIST_COMMAND = lexical2.createCommand("INSERT_CHECK_LIST_COMMAND");
    const REMOVE_LIST_COMMAND = lexical2.createCommand("REMOVE_LIST_COMMAND");
    exports.$createListItemNode = $createListItemNode;
    exports.$createListNode = $createListNode;
    exports.$getListDepth = $getListDepth;
    exports.$handleListInsertParagraph = $handleListInsertParagraph;
    exports.$isListItemNode = $isListItemNode;
    exports.$isListNode = $isListNode;
    exports.INSERT_CHECK_LIST_COMMAND = INSERT_CHECK_LIST_COMMAND;
    exports.INSERT_ORDERED_LIST_COMMAND = INSERT_ORDERED_LIST_COMMAND;
    exports.INSERT_UNORDERED_LIST_COMMAND = INSERT_UNORDERED_LIST_COMMAND;
    exports.ListItemNode = ListItemNode;
    exports.ListNode = ListNode;
    exports.REMOVE_LIST_COMMAND = REMOVE_LIST_COMMAND;
    exports.insertList = insertList;
    exports.removeList = removeList;
  },
});

// node_modules/@lexical/list/LexicalList.js
const require_LexicalList = __commonJS({
  "node_modules/@lexical/list/LexicalList.js"(exports, module) {
    const LexicalList = true ? require_LexicalList_dev() : null;
    module.exports = LexicalList;
  },
});

// node_modules/@lexical/react/LexicalListPlugin.dev.js
const require_LexicalListPlugin_dev = __commonJS({
  "node_modules/@lexical/react/LexicalListPlugin.dev.js"(exports) {
    const list = require_LexicalList();
    const LexicalComposerContext2 = require_LexicalComposerContext();
    const react = require_react();
    const utils = require_LexicalUtils();
    const lexical2 = require_Lexical();
    function useList(editor) {
      react.useEffect(() => {
        return utils.mergeRegister(
          editor.registerCommand(
            list.INSERT_ORDERED_LIST_COMMAND,
            () => {
              list.insertList(editor, "number");
              return true;
            },
            lexical2.COMMAND_PRIORITY_LOW,
          ),
          editor.registerCommand(
            list.INSERT_UNORDERED_LIST_COMMAND,
            () => {
              list.insertList(editor, "bullet");
              return true;
            },
            lexical2.COMMAND_PRIORITY_LOW,
          ),
          editor.registerCommand(
            list.REMOVE_LIST_COMMAND,
            () => {
              list.removeList(editor);
              return true;
            },
            lexical2.COMMAND_PRIORITY_LOW,
          ),
          editor.registerCommand(
            lexical2.INSERT_PARAGRAPH_COMMAND,
            () => {
              const hasHandledInsertParagraph = list.$handleListInsertParagraph();
              if (hasHandledInsertParagraph) {
                return true;
              }
              return false;
            },
            lexical2.COMMAND_PRIORITY_LOW,
          ),
        );
      }, [editor]);
    }
    function ListPlugin() {
      const [editor] = LexicalComposerContext2.useLexicalComposerContext();
      react.useEffect(() => {
        if (!editor.hasNodes([list.ListNode, list.ListItemNode])) {
          throw new Error("ListPlugin: ListNode and/or ListItemNode not registered on editor");
        }
      }, [editor]);
      useList(editor);
      return null;
    }
    exports.ListPlugin = ListPlugin;
  },
});

// node_modules/@lexical/react/LexicalListPlugin.js
const require_LexicalListPlugin = __commonJS({
  "node_modules/@lexical/react/LexicalListPlugin.js"(exports, module) {
    const LexicalListPlugin2 = true ? require_LexicalListPlugin_dev() : null;
    module.exports = LexicalListPlugin2;
  },
});

// node_modules/@tanstack/react-table/build/lib/index.mjs
const React = __toESM(require_react(), 1);

// node_modules/@tanstack/table-core/build/lib/index.mjs
function functionalUpdate(updater, input) {
  return typeof updater === "function" ? updater(input) : updater;
}
function makeStateUpdater(key, instance) {
  return (updater) => {
    instance.setState((old) => {
      return {
        ...old,
        [key]: functionalUpdate(updater, old[key]),
      };
    });
  };
}
function isFunction(d) {
  return d instanceof Function;
}
function isNumberArray(d) {
  return Array.isArray(d) && d.every((val) => typeof val === "number");
}
function flattenBy(arr, getChildren) {
  const flat = [];
  const recurse = (subArr) => {
    subArr.forEach((item) => {
      flat.push(item);
      const children = getChildren(item);
      if (children?.length) {
        recurse(children);
      }
    });
  };
  recurse(arr);
  return flat;
}
function memo(getDeps, fn, opts) {
  let deps = [];
  let result;
  return (depArgs) => {
    let depTime;
    if (opts.key && opts.debug) depTime = Date.now();
    const newDeps = getDeps(depArgs);
    const depsChanged = newDeps.length !== deps.length || newDeps.some((dep, index) => deps[index] !== dep);
    if (!depsChanged) {
      return result;
    }
    deps = newDeps;
    let resultTime;
    if (opts.key && opts.debug) resultTime = Date.now();
    result = fn(...newDeps);
    opts == null || opts.onChange == null || opts.onChange(result);
    if (opts.key && opts.debug) {
      if (opts?.debug()) {
        const depEndTime = Math.round((Date.now() - depTime) * 100) / 100;
        const resultEndTime = Math.round((Date.now() - resultTime) * 100) / 100;
        const resultFpsPercentage = resultEndTime / 16;
        const pad = (str, num) => {
          str = String(str);
          while (str.length < num) {
            str = ` ${str}`;
          }
          return str;
        };
        console.info(
          `%c\u23F1 ${pad(resultEndTime, 5)} /${pad(depEndTime, 5)} ms`,
          `
            font-size: .6rem;
            font-weight: bold;
            color: hsl(${Math.max(0, Math.min(120 - 120 * resultFpsPercentage, 120))}deg 100% 31%);`,
          opts == null ? void 0 : opts.key,
        );
      }
    }
    return result;
  };
}
function getMemoOptions(tableOptions, debugLevel, key, onChange) {
  return {
    debug: () => {
      let _tableOptions$debugAl;
      return (_tableOptions$debugAl = tableOptions == null ? void 0 : tableOptions.debugAll) != null
        ? _tableOptions$debugAl
        : tableOptions[debugLevel];
    },
    key,
    onChange,
  };
}
function createColumn(table, columnDef, depth, parent) {
  let _ref;
  let _resolvedColumnDef$id;
  const defaultColumn = table._getDefaultColumnDef();
  const resolvedColumnDef = {
    ...defaultColumn,
    ...columnDef,
  };
  const accessorKey = resolvedColumnDef.accessorKey;
  const id =
    (_ref =
      (_resolvedColumnDef$id = resolvedColumnDef.id) != null
        ? _resolvedColumnDef$id
        : accessorKey
          ? accessorKey.replace(".", "_")
          : void 0) != null
      ? _ref
      : typeof resolvedColumnDef.header === "string"
        ? resolvedColumnDef.header
        : void 0;
  let accessorFn;
  if (resolvedColumnDef.accessorFn) {
    accessorFn = resolvedColumnDef.accessorFn;
  } else if (accessorKey) {
    if (accessorKey.includes(".")) {
      accessorFn = (originalRow) => {
        let result = originalRow;
        for (const key of accessorKey.split(".")) {
          let _result;
          result = (_result = result) == null ? void 0 : _result[key];
          if (result === void 0) {
            console.warn(`"${key}" in deeply nested key "${accessorKey}" returned undefined.`);
          }
        }
        return result;
      };
    } else {
      accessorFn = (originalRow) => originalRow[resolvedColumnDef.accessorKey];
    }
  }
  if (!id) {
    if (true) {
      throw new Error(
        resolvedColumnDef.accessorFn
          ? "Columns require an id when using an accessorFn"
          : "Columns require an id when using a non-string header",
      );
    }
    throw new Error();
  }
  const column = {
    id: `${String(id)}`,
    accessorFn,
    parent,
    depth,
    columnDef: resolvedColumnDef,
    columns: [],
    getFlatColumns: memo(
      () => [true],
      () => {
        let _column$columns;
        return [
          column,
          ...((_column$columns = column.columns) == null ? void 0 : _column$columns.flatMap((d) => d.getFlatColumns())),
        ];
      },
      getMemoOptions(table.options, "debugColumns", "column.getFlatColumns"),
    ),
    getLeafColumns: memo(
      () => [table._getOrderColumnsFn()],
      (orderColumns2) => {
        let _column$columns2;
        if ((_column$columns2 = column.columns) != null && _column$columns2.length) {
          const leafColumns = column.columns.flatMap((column2) => column2.getLeafColumns());
          return orderColumns2(leafColumns);
        }
        return [column];
      },
      getMemoOptions(table.options, "debugColumns", "column.getLeafColumns"),
    ),
  };
  for (const feature of table._features) {
    feature.createColumn == null || feature.createColumn(column, table);
  }
  return column;
}
const debug = "debugHeaders";
function createHeader(table, column, options) {
  let _options$id;
  const id = (_options$id = options.id) != null ? _options$id : column.id;
  const header = {
    id,
    column,
    index: options.index,
    isPlaceholder: !!options.isPlaceholder,
    placeholderId: options.placeholderId,
    depth: options.depth,
    subHeaders: [],
    colSpan: 0,
    rowSpan: 0,
    headerGroup: null,
    getLeafHeaders: () => {
      const leafHeaders = [];
      const recurseHeader = (h) => {
        if (h.subHeaders?.length) {
          h.subHeaders.map(recurseHeader);
        }
        leafHeaders.push(h);
      };
      recurseHeader(header);
      return leafHeaders;
    },
    getContext: () => ({
      table,
      header,
      column,
    }),
  };
  table._features.forEach((feature) => {
    feature.createHeader == null || feature.createHeader(header, table);
  });
  return header;
}
const Headers = {
  createTable: (table) => {
    table.getHeaderGroups = memo(
      () => [
        table.getAllColumns(),
        table.getVisibleLeafColumns(),
        table.getState().columnPinning.left,
        table.getState().columnPinning.right,
      ],
      (allColumns, leafColumns, left, right) => {
        let _left$map$filter;
        let _right$map$filter;
        const leftColumns =
          (_left$map$filter =
            left == null
              ? void 0
              : left.map((columnId) => leafColumns.find((d) => d.id === columnId)).filter(Boolean)) != null
            ? _left$map$filter
            : [];
        const rightColumns =
          (_right$map$filter =
            right == null
              ? void 0
              : right.map((columnId) => leafColumns.find((d) => d.id === columnId)).filter(Boolean)) != null
            ? _right$map$filter
            : [];
        const centerColumns = leafColumns.filter((column) => !left?.includes(column.id) && !right?.includes(column.id));
        const headerGroups = buildHeaderGroups(allColumns, [...leftColumns, ...centerColumns, ...rightColumns], table);
        return headerGroups;
      },
      getMemoOptions(table.options, debug, "getHeaderGroups"),
    );
    table.getCenterHeaderGroups = memo(
      () => [
        table.getAllColumns(),
        table.getVisibleLeafColumns(),
        table.getState().columnPinning.left,
        table.getState().columnPinning.right,
      ],
      (allColumns, leafColumns, left, right) => {
        leafColumns = leafColumns.filter((column) => !left?.includes(column.id) && !right?.includes(column.id));
        return buildHeaderGroups(allColumns, leafColumns, table, "center");
      },
      getMemoOptions(table.options, debug, "getCenterHeaderGroups"),
    );
    table.getLeftHeaderGroups = memo(
      () => [table.getAllColumns(), table.getVisibleLeafColumns(), table.getState().columnPinning.left],
      (allColumns, leafColumns, left) => {
        let _left$map$filter2;
        const orderedLeafColumns =
          (_left$map$filter2 =
            left == null
              ? void 0
              : left.map((columnId) => leafColumns.find((d) => d.id === columnId)).filter(Boolean)) != null
            ? _left$map$filter2
            : [];
        return buildHeaderGroups(allColumns, orderedLeafColumns, table, "left");
      },
      getMemoOptions(table.options, debug, "getLeftHeaderGroups"),
    );
    table.getRightHeaderGroups = memo(
      () => [table.getAllColumns(), table.getVisibleLeafColumns(), table.getState().columnPinning.right],
      (allColumns, leafColumns, right) => {
        let _right$map$filter2;
        const orderedLeafColumns =
          (_right$map$filter2 =
            right == null
              ? void 0
              : right.map((columnId) => leafColumns.find((d) => d.id === columnId)).filter(Boolean)) != null
            ? _right$map$filter2
            : [];
        return buildHeaderGroups(allColumns, orderedLeafColumns, table, "right");
      },
      getMemoOptions(table.options, debug, "getRightHeaderGroups"),
    );
    table.getFooterGroups = memo(
      () => [table.getHeaderGroups()],
      (headerGroups) => {
        return [...headerGroups].reverse();
      },
      getMemoOptions(table.options, debug, "getFooterGroups"),
    );
    table.getLeftFooterGroups = memo(
      () => [table.getLeftHeaderGroups()],
      (headerGroups) => {
        return [...headerGroups].reverse();
      },
      getMemoOptions(table.options, debug, "getLeftFooterGroups"),
    );
    table.getCenterFooterGroups = memo(
      () => [table.getCenterHeaderGroups()],
      (headerGroups) => {
        return [...headerGroups].reverse();
      },
      getMemoOptions(table.options, debug, "getCenterFooterGroups"),
    );
    table.getRightFooterGroups = memo(
      () => [table.getRightHeaderGroups()],
      (headerGroups) => {
        return [...headerGroups].reverse();
      },
      getMemoOptions(table.options, debug, "getRightFooterGroups"),
    );
    table.getFlatHeaders = memo(
      () => [table.getHeaderGroups()],
      (headerGroups) => {
        return headerGroups.flatMap((headerGroup) => {
          return headerGroup.headers;
        });
      },
      getMemoOptions(table.options, debug, "getFlatHeaders"),
    );
    table.getLeftFlatHeaders = memo(
      () => [table.getLeftHeaderGroups()],
      (left) => {
        return left.flatMap((headerGroup) => {
          return headerGroup.headers;
        });
      },
      getMemoOptions(table.options, debug, "getLeftFlatHeaders"),
    );
    table.getCenterFlatHeaders = memo(
      () => [table.getCenterHeaderGroups()],
      (left) => {
        return left.flatMap((headerGroup) => {
          return headerGroup.headers;
        });
      },
      getMemoOptions(table.options, debug, "getCenterFlatHeaders"),
    );
    table.getRightFlatHeaders = memo(
      () => [table.getRightHeaderGroups()],
      (left) => {
        return left.flatMap((headerGroup) => {
          return headerGroup.headers;
        });
      },
      getMemoOptions(table.options, debug, "getRightFlatHeaders"),
    );
    table.getCenterLeafHeaders = memo(
      () => [table.getCenterFlatHeaders()],
      (flatHeaders) => {
        return flatHeaders.filter((header) => {
          let _header$subHeaders;
          return !((_header$subHeaders = header.subHeaders) != null && _header$subHeaders.length);
        });
      },
      getMemoOptions(table.options, debug, "getCenterLeafHeaders"),
    );
    table.getLeftLeafHeaders = memo(
      () => [table.getLeftFlatHeaders()],
      (flatHeaders) => {
        return flatHeaders.filter((header) => {
          let _header$subHeaders2;
          return !((_header$subHeaders2 = header.subHeaders) != null && _header$subHeaders2.length);
        });
      },
      getMemoOptions(table.options, debug, "getLeftLeafHeaders"),
    );
    table.getRightLeafHeaders = memo(
      () => [table.getRightFlatHeaders()],
      (flatHeaders) => {
        return flatHeaders.filter((header) => {
          let _header$subHeaders3;
          return !((_header$subHeaders3 = header.subHeaders) != null && _header$subHeaders3.length);
        });
      },
      getMemoOptions(table.options, debug, "getRightLeafHeaders"),
    );
    table.getLeafHeaders = memo(
      () => [table.getLeftHeaderGroups(), table.getCenterHeaderGroups(), table.getRightHeaderGroups()],
      (left, center, right) => {
        let _left$0$headers;
        let _left$;
        let _center$0$headers;
        let _center$;
        let _right$0$headers;
        let _right$;
        return [
          ...((_left$0$headers = (_left$ = left[0]) == null ? void 0 : _left$.headers) != null ? _left$0$headers : []),
          ...((_center$0$headers = (_center$ = center[0]) == null ? void 0 : _center$.headers) != null
            ? _center$0$headers
            : []),
          ...((_right$0$headers = (_right$ = right[0]) == null ? void 0 : _right$.headers) != null
            ? _right$0$headers
            : []),
        ].flatMap((header) => {
          return header.getLeafHeaders();
        });
      },
      getMemoOptions(table.options, debug, "getLeafHeaders"),
    );
  },
};
function buildHeaderGroups(allColumns, columnsToGroup, table, headerFamily) {
  let _headerGroups$0$heade;
  let _headerGroups$;
  let maxDepth = 0;
  const findMaxDepth = (columns, depth) => {
    if (depth === void 0) {
      depth = 1;
    }
    maxDepth = Math.max(maxDepth, depth);
    columns
      .filter((column) => column.getIsVisible())
      .forEach((column) => {
        let _column$columns;
        if ((_column$columns = column.columns) != null && _column$columns.length) {
          findMaxDepth(column.columns, depth + 1);
        }
      }, 0);
  };
  findMaxDepth(allColumns);
  const headerGroups = [];
  const createHeaderGroup = (headersToGroup, depth) => {
    const headerGroup = {
      depth,
      id: [headerFamily, `${depth}`].filter(Boolean).join("_"),
      headers: [],
    };
    const pendingParentHeaders = [];
    headersToGroup.forEach((headerToGroup) => {
      const latestPendingParentHeader = [...pendingParentHeaders].reverse()[0];
      const isLeafHeader = headerToGroup.column.depth === headerGroup.depth;
      let column;
      let isPlaceholder = false;
      if (isLeafHeader && headerToGroup.column.parent) {
        column = headerToGroup.column.parent;
      } else {
        column = headerToGroup.column;
        isPlaceholder = true;
      }
      if (
        latestPendingParentHeader &&
        (latestPendingParentHeader == null ? void 0 : latestPendingParentHeader.column) === column
      ) {
        latestPendingParentHeader.subHeaders.push(headerToGroup);
      } else {
        const header = createHeader(table, column, {
          id: [headerFamily, depth, column.id, headerToGroup == null ? void 0 : headerToGroup.id]
            .filter(Boolean)
            .join("_"),
          isPlaceholder,
          placeholderId: isPlaceholder ? `${pendingParentHeaders.filter((d) => d.column === column).length}` : void 0,
          depth,
          index: pendingParentHeaders.length,
        });
        header.subHeaders.push(headerToGroup);
        pendingParentHeaders.push(header);
      }
      headerGroup.headers.push(headerToGroup);
      headerToGroup.headerGroup = headerGroup;
    });
    headerGroups.push(headerGroup);
    if (depth > 0) {
      createHeaderGroup(pendingParentHeaders, depth - 1);
    }
  };
  const bottomHeaders = columnsToGroup.map((column, index) =>
    createHeader(table, column, {
      depth: maxDepth,
      index,
    }),
  );
  createHeaderGroup(bottomHeaders, maxDepth - 1);
  headerGroups.reverse();
  const recurseHeadersForSpans = (headers) => {
    const filteredHeaders = headers.filter((header) => header.column.getIsVisible());
    return filteredHeaders.map((header) => {
      let colSpan = 0;
      let rowSpan = 0;
      let childRowSpans = [0];
      if (header.subHeaders?.length) {
        childRowSpans = [];
        recurseHeadersForSpans(header.subHeaders).forEach((_ref) => {
          const { colSpan: childColSpan, rowSpan: childRowSpan } = _ref;
          colSpan += childColSpan;
          childRowSpans.push(childRowSpan);
        });
      } else {
        colSpan = 1;
      }
      const minChildRowSpan = Math.min(...childRowSpans);
      rowSpan = rowSpan + minChildRowSpan;
      header.colSpan = colSpan;
      header.rowSpan = rowSpan;
      return {
        colSpan,
        rowSpan,
      };
    });
  };
  recurseHeadersForSpans(
    (_headerGroups$0$heade = (_headerGroups$ = headerGroups[0]) == null ? void 0 : _headerGroups$.headers) != null
      ? _headerGroups$0$heade
      : [],
  );
  return headerGroups;
}
const defaultColumnSizing = {
  size: 150,
  minSize: 20,
  maxSize: Number.MAX_SAFE_INTEGER,
};
const getDefaultColumnSizingInfoState = () => ({
  startOffset: null,
  startSize: null,
  deltaOffset: null,
  deltaPercentage: null,
  isResizingColumn: false,
  columnSizingStart: [],
});
const ColumnSizing = {
  getDefaultColumnDef: () => {
    return defaultColumnSizing;
  },
  getInitialState: (state) => {
    return {
      columnSizing: {},
      columnSizingInfo: getDefaultColumnSizingInfoState(),
      ...state,
    };
  },
  getDefaultOptions: (table) => {
    return {
      columnResizeMode: "onEnd",
      columnResizeDirection: "ltr",
      onColumnSizingChange: makeStateUpdater("columnSizing", table),
      onColumnSizingInfoChange: makeStateUpdater("columnSizingInfo", table),
    };
  },
  createColumn: (column, table) => {
    column.getSize = () => {
      let _column$columnDef$min;
      let _ref;
      let _column$columnDef$max;
      const columnSize = table.getState().columnSizing[column.id];
      return Math.min(
        Math.max(
          (_column$columnDef$min = column.columnDef.minSize) != null
            ? _column$columnDef$min
            : defaultColumnSizing.minSize,
          (_ref = columnSize != null ? columnSize : column.columnDef.size) != null ? _ref : defaultColumnSizing.size,
        ),
        (_column$columnDef$max = column.columnDef.maxSize) != null
          ? _column$columnDef$max
          : defaultColumnSizing.maxSize,
      );
    };
    column.getStart = memo(
      (position) => [position, _getVisibleLeafColumns(table, position), table.getState().columnSizing],
      (position, columns) =>
        columns.slice(0, column.getIndex(position)).reduce((sum2, column2) => sum2 + column2.getSize(), 0),
      getMemoOptions(table.options, "debugColumns", "getStart"),
    );
    column.getAfter = memo(
      (position) => [position, _getVisibleLeafColumns(table, position), table.getState().columnSizing],
      (position, columns) =>
        columns.slice(column.getIndex(position) + 1).reduce((sum2, column2) => sum2 + column2.getSize(), 0),
      getMemoOptions(table.options, "debugColumns", "getAfter"),
    );
    column.resetSize = () => {
      table.setColumnSizing((_ref2) => {
        const { [column.id]: _2, ...rest } = _ref2;
        return rest;
      });
    };
    column.getCanResize = () => {
      let _column$columnDef$ena;
      let _table$options$enable;
      return (
        ((_column$columnDef$ena = column.columnDef.enableResizing) != null ? _column$columnDef$ena : true) &&
        ((_table$options$enable = table.options.enableColumnResizing) != null ? _table$options$enable : true)
      );
    };
    column.getIsResizing = () => {
      return table.getState().columnSizingInfo.isResizingColumn === column.id;
    };
  },
  createHeader: (header, table) => {
    header.getSize = () => {
      let sum2 = 0;
      const recurse = (header2) => {
        if (header2.subHeaders.length) {
          header2.subHeaders.forEach(recurse);
        } else {
          let _header$column$getSiz;
          sum2 += (_header$column$getSiz = header2.column.getSize()) != null ? _header$column$getSiz : 0;
        }
      };
      recurse(header);
      return sum2;
    };
    header.getStart = () => {
      if (header.index > 0) {
        const prevSiblingHeader = header.headerGroup.headers[header.index - 1];
        return prevSiblingHeader.getStart() + prevSiblingHeader.getSize();
      }
      return 0;
    };
    header.getResizeHandler = (_contextDocument) => {
      const column = table.getColumn(header.column.id);
      const canResize = column == null ? void 0 : column.getCanResize();
      return (e) => {
        if (!column || !canResize) {
          return;
        }
        e.persist == null || e.persist();
        if (isTouchStartEvent(e)) {
          if (e.touches && e.touches.length > 1) {
            return;
          }
        }
        const startSize = header.getSize();
        const columnSizingStart = header
          ? header.getLeafHeaders().map((d) => [d.column.id, d.column.getSize()])
          : [[column.id, column.getSize()]];
        const clientX = isTouchStartEvent(e) ? Math.round(e.touches[0].clientX) : e.clientX;
        const newColumnSizing = {};
        const updateOffset = (eventType, clientXPos) => {
          if (typeof clientXPos !== "number") {
            return;
          }
          table.setColumnSizingInfo((old) => {
            let _old$startOffset;
            let _old$startSize;
            const deltaDirection = table.options.columnResizeDirection === "rtl" ? -1 : 1;
            const deltaOffset =
              (clientXPos -
                ((_old$startOffset = old == null ? void 0 : old.startOffset) != null ? _old$startOffset : 0)) *
              deltaDirection;
            const deltaPercentage = Math.max(
              deltaOffset / ((_old$startSize = old == null ? void 0 : old.startSize) != null ? _old$startSize : 0),
              -0.999999,
            );
            old.columnSizingStart.forEach((_ref3) => {
              const [columnId, headerSize] = _ref3;
              newColumnSizing[columnId] =
                Math.round(Math.max(headerSize + headerSize * deltaPercentage, 0) * 100) / 100;
            });
            return {
              ...old,
              deltaOffset,
              deltaPercentage,
            };
          });
          if (table.options.columnResizeMode === "onChange" || eventType === "end") {
            table.setColumnSizing((old) => ({
              ...old,
              ...newColumnSizing,
            }));
          }
        };
        const onMove = (clientXPos) => updateOffset("move", clientXPos);
        const onEnd = (clientXPos) => {
          updateOffset("end", clientXPos);
          table.setColumnSizingInfo((old) => ({
            ...old,
            isResizingColumn: false,
            startOffset: null,
            startSize: null,
            deltaOffset: null,
            deltaPercentage: null,
            columnSizingStart: [],
          }));
        };
        const contextDocument = _contextDocument || typeof document !== "undefined" ? document : null;
        const mouseEvents = {
          moveHandler: (e2) => onMove(e2.clientX),
          upHandler: (e2) => {
            contextDocument == null || contextDocument.removeEventListener("mousemove", mouseEvents.moveHandler);
            contextDocument == null || contextDocument.removeEventListener("mouseup", mouseEvents.upHandler);
            onEnd(e2.clientX);
          },
        };
        const touchEvents = {
          moveHandler: (e2) => {
            if (e2.cancelable) {
              e2.preventDefault();
              e2.stopPropagation();
            }
            onMove(e2.touches[0].clientX);
            return false;
          },
          upHandler: (e2) => {
            let _e$touches$;
            contextDocument == null || contextDocument.removeEventListener("touchmove", touchEvents.moveHandler);
            contextDocument == null || contextDocument.removeEventListener("touchend", touchEvents.upHandler);
            if (e2.cancelable) {
              e2.preventDefault();
              e2.stopPropagation();
            }
            onEnd((_e$touches$ = e2.touches[0]) == null ? void 0 : _e$touches$.clientX);
          },
        };
        const passiveIfSupported = passiveEventSupported()
          ? {
              passive: false,
            }
          : false;
        if (isTouchStartEvent(e)) {
          contextDocument == null ||
            contextDocument.addEventListener("touchmove", touchEvents.moveHandler, passiveIfSupported);
          contextDocument == null ||
            contextDocument.addEventListener("touchend", touchEvents.upHandler, passiveIfSupported);
        } else {
          contextDocument == null ||
            contextDocument.addEventListener("mousemove", mouseEvents.moveHandler, passiveIfSupported);
          contextDocument == null ||
            contextDocument.addEventListener("mouseup", mouseEvents.upHandler, passiveIfSupported);
        }
        table.setColumnSizingInfo((old) => ({
          ...old,
          startOffset: clientX,
          startSize,
          deltaOffset: 0,
          deltaPercentage: 0,
          columnSizingStart,
          isResizingColumn: column.id,
        }));
      };
    };
  },
  createTable: (table) => {
    table.setColumnSizing = (updater) =>
      table.options.onColumnSizingChange == null ? void 0 : table.options.onColumnSizingChange(updater);
    table.setColumnSizingInfo = (updater) =>
      table.options.onColumnSizingInfoChange == null ? void 0 : table.options.onColumnSizingInfoChange(updater);
    table.resetColumnSizing = (defaultState) => {
      let _table$initialState$c;
      table.setColumnSizing(
        defaultState
          ? {}
          : (_table$initialState$c = table.initialState.columnSizing) != null
            ? _table$initialState$c
            : {},
      );
    };
    table.resetHeaderSizeInfo = (defaultState) => {
      let _table$initialState$c2;
      table.setColumnSizingInfo(
        defaultState
          ? getDefaultColumnSizingInfoState()
          : (_table$initialState$c2 = table.initialState.columnSizingInfo) != null
            ? _table$initialState$c2
            : getDefaultColumnSizingInfoState(),
      );
    };
    table.getTotalSize = () => {
      let _table$getHeaderGroup;
      let _table$getHeaderGroup2;
      return (_table$getHeaderGroup =
        (_table$getHeaderGroup2 = table.getHeaderGroups()[0]) == null
          ? void 0
          : _table$getHeaderGroup2.headers.reduce((sum2, header) => {
              return sum2 + header.getSize();
            }, 0)) != null
        ? _table$getHeaderGroup
        : 0;
    };
    table.getLeftTotalSize = () => {
      let _table$getLeftHeaderG;
      let _table$getLeftHeaderG2;
      return (_table$getLeftHeaderG =
        (_table$getLeftHeaderG2 = table.getLeftHeaderGroups()[0]) == null
          ? void 0
          : _table$getLeftHeaderG2.headers.reduce((sum2, header) => {
              return sum2 + header.getSize();
            }, 0)) != null
        ? _table$getLeftHeaderG
        : 0;
    };
    table.getCenterTotalSize = () => {
      let _table$getCenterHeade;
      let _table$getCenterHeade2;
      return (_table$getCenterHeade =
        (_table$getCenterHeade2 = table.getCenterHeaderGroups()[0]) == null
          ? void 0
          : _table$getCenterHeade2.headers.reduce((sum2, header) => {
              return sum2 + header.getSize();
            }, 0)) != null
        ? _table$getCenterHeade
        : 0;
    };
    table.getRightTotalSize = () => {
      let _table$getRightHeader;
      let _table$getRightHeader2;
      return (_table$getRightHeader =
        (_table$getRightHeader2 = table.getRightHeaderGroups()[0]) == null
          ? void 0
          : _table$getRightHeader2.headers.reduce((sum2, header) => {
              return sum2 + header.getSize();
            }, 0)) != null
        ? _table$getRightHeader
        : 0;
    };
  },
};
let passiveSupported = null;
function passiveEventSupported() {
  if (typeof passiveSupported === "boolean") return passiveSupported;
  let supported = false;
  try {
    const options = {
      get passive() {
        supported = true;
        return false;
      },
    };
    const noop = () => {};
    window.addEventListener("test", noop, options);
    window.removeEventListener("test", noop);
  } catch (err) {
    supported = false;
  }
  passiveSupported = supported;
  return passiveSupported;
}
function isTouchStartEvent(e) {
  return e.type === "touchstart";
}
const Expanding = {
  getInitialState: (state) => {
    return {
      expanded: {},
      ...state,
    };
  },
  getDefaultOptions: (table) => {
    return {
      onExpandedChange: makeStateUpdater("expanded", table),
      paginateExpandedRows: true,
    };
  },
  createTable: (table) => {
    let registered = false;
    let queued = false;
    table._autoResetExpanded = () => {
      let _ref;
      let _table$options$autoRe;
      if (!registered) {
        table._queue(() => {
          registered = true;
        });
        return;
      }
      if (
        (_ref =
          (_table$options$autoRe = table.options.autoResetAll) != null
            ? _table$options$autoRe
            : table.options.autoResetExpanded) != null
          ? _ref
          : !table.options.manualExpanding
      ) {
        if (queued) return;
        queued = true;
        table._queue(() => {
          table.resetExpanded();
          queued = false;
        });
      }
    };
    table.setExpanded = (updater) =>
      table.options.onExpandedChange == null ? void 0 : table.options.onExpandedChange(updater);
    table.toggleAllRowsExpanded = (expanded) => {
      if (expanded != null ? expanded : !table.getIsAllRowsExpanded()) {
        table.setExpanded(true);
      } else {
        table.setExpanded({});
      }
    };
    table.resetExpanded = (defaultState) => {
      let _table$initialState$e;
      let _table$initialState;
      table.setExpanded(
        defaultState
          ? {}
          : (_table$initialState$e =
                (_table$initialState = table.initialState) == null ? void 0 : _table$initialState.expanded) != null
            ? _table$initialState$e
            : {},
      );
    };
    table.getCanSomeRowsExpand = () => {
      return table.getPrePaginationRowModel().flatRows.some((row) => row.getCanExpand());
    };
    table.getToggleAllRowsExpandedHandler = () => {
      return (e) => {
        e.persist == null || e.persist();
        table.toggleAllRowsExpanded();
      };
    };
    table.getIsSomeRowsExpanded = () => {
      const expanded = table.getState().expanded;
      return expanded === true || Object.values(expanded).some(Boolean);
    };
    table.getIsAllRowsExpanded = () => {
      const expanded = table.getState().expanded;
      if (typeof expanded === "boolean") {
        return expanded === true;
      }
      if (!Object.keys(expanded).length) {
        return false;
      }
      if (table.getRowModel().flatRows.some((row) => !row.getIsExpanded())) {
        return false;
      }
      return true;
    };
    table.getExpandedDepth = () => {
      let maxDepth = 0;
      const rowIds =
        table.getState().expanded === true
          ? Object.keys(table.getRowModel().rowsById)
          : Object.keys(table.getState().expanded);
      rowIds.forEach((id) => {
        const splitId = id.split(".");
        maxDepth = Math.max(maxDepth, splitId.length);
      });
      return maxDepth;
    };
    table.getPreExpandedRowModel = () => table.getSortedRowModel();
    table.getExpandedRowModel = () => {
      if (!table._getExpandedRowModel && table.options.getExpandedRowModel) {
        table._getExpandedRowModel = table.options.getExpandedRowModel(table);
      }
      if (table.options.manualExpanding || !table._getExpandedRowModel) {
        return table.getPreExpandedRowModel();
      }
      return table._getExpandedRowModel();
    };
  },
  createRow: (row, table) => {
    row.toggleExpanded = (expanded) => {
      table.setExpanded((old) => {
        let _expanded;
        const exists = old === true ? true : !!old?.[row.id];
        let oldExpanded = {};
        if (old === true) {
          Object.keys(table.getRowModel().rowsById).forEach((rowId) => {
            oldExpanded[rowId] = true;
          });
        } else {
          oldExpanded = old;
        }
        expanded = (_expanded = expanded) != null ? _expanded : !exists;
        if (!exists && expanded) {
          return {
            ...oldExpanded,
            [row.id]: true,
          };
        }
        if (exists && !expanded) {
          const { [row.id]: _2, ...rest } = oldExpanded;
          return rest;
        }
        return old;
      });
    };
    row.getIsExpanded = () => {
      let _table$options$getIsR;
      const expanded = table.getState().expanded;
      return !!((_table$options$getIsR =
        table.options.getIsRowExpanded == null ? void 0 : table.options.getIsRowExpanded(row)) != null
        ? _table$options$getIsR
        : expanded === true || (expanded == null ? void 0 : expanded[row.id]));
    };
    row.getCanExpand = () => {
      let _table$options$getRow;
      let _table$options$enable;
      let _row$subRows;
      return (_table$options$getRow =
        table.options.getRowCanExpand == null ? void 0 : table.options.getRowCanExpand(row)) != null
        ? _table$options$getRow
        : ((_table$options$enable = table.options.enableExpanding) != null ? _table$options$enable : true) &&
            !!((_row$subRows = row.subRows) != null && _row$subRows.length);
    };
    row.getIsAllParentsExpanded = () => {
      let isFullyExpanded = true;
      let currentRow = row;
      while (isFullyExpanded && currentRow.parentId) {
        currentRow = table.getRow(currentRow.parentId, true);
        isFullyExpanded = currentRow.getIsExpanded();
      }
      return isFullyExpanded;
    };
    row.getToggleExpandedHandler = () => {
      const canExpand = row.getCanExpand();
      return () => {
        if (!canExpand) return;
        row.toggleExpanded();
      };
    };
  },
};
const includesString = (row, columnId, filterValue) => {
  let _row$getValue;
  const search = filterValue.toLowerCase();
  return Boolean(
    (_row$getValue = row.getValue(columnId)) == null ||
      (_row$getValue = _row$getValue.toString()) == null ||
      (_row$getValue = _row$getValue.toLowerCase()) == null
      ? void 0
      : _row$getValue.includes(search),
  );
};
includesString.autoRemove = (val) => testFalsey(val);
const includesStringSensitive = (row, columnId, filterValue) => {
  let _row$getValue2;
  return Boolean(
    (_row$getValue2 = row.getValue(columnId)) == null || (_row$getValue2 = _row$getValue2.toString()) == null
      ? void 0
      : _row$getValue2.includes(filterValue),
  );
};
includesStringSensitive.autoRemove = (val) => testFalsey(val);
const equalsString = (row, columnId, filterValue) => {
  let _row$getValue3;
  return (
    ((_row$getValue3 = row.getValue(columnId)) == null || (_row$getValue3 = _row$getValue3.toString()) == null
      ? void 0
      : _row$getValue3.toLowerCase()) === (filterValue == null ? void 0 : filterValue.toLowerCase())
  );
};
equalsString.autoRemove = (val) => testFalsey(val);
const arrIncludes = (row, columnId, filterValue) => {
  let _row$getValue4;
  return (_row$getValue4 = row.getValue(columnId)) == null ? void 0 : _row$getValue4.includes(filterValue);
};
arrIncludes.autoRemove = (val) => testFalsey(val) || !val?.length;
const arrIncludesAll = (row, columnId, filterValue) => {
  return !filterValue.some((val) => {
    let _row$getValue5;
    return !((_row$getValue5 = row.getValue(columnId)) != null && _row$getValue5.includes(val));
  });
};
arrIncludesAll.autoRemove = (val) => testFalsey(val) || !val?.length;
const arrIncludesSome = (row, columnId, filterValue) => {
  return filterValue.some((val) => {
    let _row$getValue6;
    return (_row$getValue6 = row.getValue(columnId)) == null ? void 0 : _row$getValue6.includes(val);
  });
};
arrIncludesSome.autoRemove = (val) => testFalsey(val) || !val?.length;
const equals = (row, columnId, filterValue) => {
  return row.getValue(columnId) === filterValue;
};
equals.autoRemove = (val) => testFalsey(val);
const weakEquals = (row, columnId, filterValue) => {
  return row.getValue(columnId) === filterValue;
};
weakEquals.autoRemove = (val) => testFalsey(val);
const inNumberRange = (row, columnId, filterValue) => {
  const [min3, max3] = filterValue;
  const rowValue = row.getValue(columnId);
  return rowValue >= min3 && rowValue <= max3;
};
inNumberRange.resolveFilterValue = (val) => {
  const [unsafeMin, unsafeMax] = val;
  const parsedMin = typeof unsafeMin !== "number" ? Number.parseFloat(unsafeMin) : unsafeMin;
  const parsedMax = typeof unsafeMax !== "number" ? Number.parseFloat(unsafeMax) : unsafeMax;
  let min3 = unsafeMin === null || Number.isNaN(parsedMin) ? Number.NEGATIVE_INFINITY : parsedMin;
  let max3 = unsafeMax === null || Number.isNaN(parsedMax) ? Number.POSITIVE_INFINITY : parsedMax;
  if (min3 > max3) {
    const temp = min3;
    min3 = max3;
    max3 = temp;
  }
  return [min3, max3];
};
inNumberRange.autoRemove = (val) => testFalsey(val) || (testFalsey(val[0]) && testFalsey(val[1]));
const filterFns = {
  includesString,
  includesStringSensitive,
  equalsString,
  arrIncludes,
  arrIncludesAll,
  arrIncludesSome,
  equals,
  weakEquals,
  inNumberRange,
};
function testFalsey(val) {
  return val === void 0 || val === null || val === "";
}
const Filters = {
  getDefaultColumnDef: () => {
    return {
      filterFn: "auto",
    };
  },
  getInitialState: (state) => {
    return {
      columnFilters: [],
      globalFilter: void 0,
      // filtersProgress: 1,
      // facetProgress: {},
      ...state,
    };
  },
  getDefaultOptions: (table) => {
    return {
      onColumnFiltersChange: makeStateUpdater("columnFilters", table),
      onGlobalFilterChange: makeStateUpdater("globalFilter", table),
      filterFromLeafRows: false,
      maxLeafRowFilterDepth: 100,
      globalFilterFn: "auto",
      getColumnCanGlobalFilter: (column) => {
        let _table$getCoreRowMode;
        const value =
          (_table$getCoreRowMode = table.getCoreRowModel().flatRows[0]) == null ||
          (_table$getCoreRowMode = _table$getCoreRowMode._getAllCellsByColumnId()[column.id]) == null
            ? void 0
            : _table$getCoreRowMode.getValue();
        return typeof value === "string" || typeof value === "number";
      },
    };
  },
  createColumn: (column, table) => {
    column.getAutoFilterFn = () => {
      const firstRow = table.getCoreRowModel().flatRows[0];
      const value = firstRow == null ? void 0 : firstRow.getValue(column.id);
      if (typeof value === "string") {
        return filterFns.includesString;
      }
      if (typeof value === "number") {
        return filterFns.inNumberRange;
      }
      if (typeof value === "boolean") {
        return filterFns.equals;
      }
      if (value !== null && typeof value === "object") {
        return filterFns.equals;
      }
      if (Array.isArray(value)) {
        return filterFns.arrIncludes;
      }
      return filterFns.weakEquals;
    };
    column.getFilterFn = () => {
      let _table$options$filter;
      let _table$options$filter2;
      return isFunction(column.columnDef.filterFn)
        ? column.columnDef.filterFn
        : column.columnDef.filterFn === "auto"
          ? column.getAutoFilterFn()
          : // @ts-ignore
            (_table$options$filter =
                (_table$options$filter2 = table.options.filterFns) == null
                  ? void 0
                  : _table$options$filter2[column.columnDef.filterFn]) != null
            ? _table$options$filter
            : filterFns[column.columnDef.filterFn];
    };
    column.getCanFilter = () => {
      let _column$columnDef$ena;
      let _table$options$enable;
      let _table$options$enable2;
      return (
        ((_column$columnDef$ena = column.columnDef.enableColumnFilter) != null ? _column$columnDef$ena : true) &&
        ((_table$options$enable = table.options.enableColumnFilters) != null ? _table$options$enable : true) &&
        ((_table$options$enable2 = table.options.enableFilters) != null ? _table$options$enable2 : true) &&
        !!column.accessorFn
      );
    };
    column.getCanGlobalFilter = () => {
      let _column$columnDef$ena2;
      let _table$options$enable3;
      let _table$options$enable4;
      let _table$options$getCol;
      return (
        ((_column$columnDef$ena2 = column.columnDef.enableGlobalFilter) != null ? _column$columnDef$ena2 : true) &&
        ((_table$options$enable3 = table.options.enableGlobalFilter) != null ? _table$options$enable3 : true) &&
        ((_table$options$enable4 = table.options.enableFilters) != null ? _table$options$enable4 : true) &&
        ((_table$options$getCol =
          table.options.getColumnCanGlobalFilter == null ? void 0 : table.options.getColumnCanGlobalFilter(column)) !=
        null
          ? _table$options$getCol
          : true) &&
        !!column.accessorFn
      );
    };
    column.getIsFiltered = () => column.getFilterIndex() > -1;
    column.getFilterValue = () => {
      let _table$getState$colum;
      return (_table$getState$colum = table.getState().columnFilters) == null ||
        (_table$getState$colum = _table$getState$colum.find((d) => d.id === column.id)) == null
        ? void 0
        : _table$getState$colum.value;
    };
    column.getFilterIndex = () => {
      let _table$getState$colum2;
      let _table$getState$colum3;
      return (_table$getState$colum2 =
        (_table$getState$colum3 = table.getState().columnFilters) == null
          ? void 0
          : _table$getState$colum3.findIndex((d) => d.id === column.id)) != null
        ? _table$getState$colum2
        : -1;
    };
    column.setFilterValue = (value) => {
      table.setColumnFilters((old) => {
        const filterFn = column.getFilterFn();
        const previousfilter = old == null ? void 0 : old.find((d) => d.id === column.id);
        const newFilter = functionalUpdate(value, previousfilter ? previousfilter.value : void 0);
        if (shouldAutoRemoveFilter(filterFn, newFilter, column)) {
          let _old$filter;
          return (_old$filter = old == null ? void 0 : old.filter((d) => d.id !== column.id)) != null
            ? _old$filter
            : [];
        }
        const newFilterObj = {
          id: column.id,
          value: newFilter,
        };
        if (previousfilter) {
          let _old$map;
          return (_old$map =
            old == null
              ? void 0
              : old.map((d) => {
                  if (d.id === column.id) {
                    return newFilterObj;
                  }
                  return d;
                })) != null
            ? _old$map
            : [];
        }
        if (old?.length) {
          return [...old, newFilterObj];
        }
        return [newFilterObj];
      });
    };
    column._getFacetedRowModel = table.options.getFacetedRowModel?.(table, column.id);
    column.getFacetedRowModel = () => {
      if (!column._getFacetedRowModel) {
        return table.getPreFilteredRowModel();
      }
      return column._getFacetedRowModel();
    };
    column._getFacetedUniqueValues = table.options.getFacetedUniqueValues?.(table, column.id);
    column.getFacetedUniqueValues = () => {
      if (!column._getFacetedUniqueValues) {
        return /* @__PURE__ */ new Map();
      }
      return column._getFacetedUniqueValues();
    };
    column._getFacetedMinMaxValues = table.options.getFacetedMinMaxValues?.(table, column.id);
    column.getFacetedMinMaxValues = () => {
      if (!column._getFacetedMinMaxValues) {
        return void 0;
      }
      return column._getFacetedMinMaxValues();
    };
  },
  createRow: (row, table) => {
    row.columnFilters = {};
    row.columnFiltersMeta = {};
  },
  createTable: (table) => {
    table.getGlobalAutoFilterFn = () => {
      return filterFns.includesString;
    };
    table.getGlobalFilterFn = () => {
      let _table$options$filter3;
      let _table$options$filter4;
      const { globalFilterFn } = table.options;
      return isFunction(globalFilterFn)
        ? globalFilterFn
        : globalFilterFn === "auto"
          ? table.getGlobalAutoFilterFn()
          : // @ts-ignore
            (_table$options$filter3 =
                (_table$options$filter4 = table.options.filterFns) == null
                  ? void 0
                  : _table$options$filter4[globalFilterFn]) != null
            ? _table$options$filter3
            : filterFns[globalFilterFn];
    };
    table.setColumnFilters = (updater) => {
      const leafColumns = table.getAllLeafColumns();
      const updateFn = (old) => {
        let _functionalUpdate;
        return (_functionalUpdate = functionalUpdate(updater, old)) == null
          ? void 0
          : _functionalUpdate.filter((filter) => {
              const column = leafColumns.find((d) => d.id === filter.id);
              if (column) {
                const filterFn = column.getFilterFn();
                if (shouldAutoRemoveFilter(filterFn, filter.value, column)) {
                  return false;
                }
              }
              return true;
            });
      };
      table.options.onColumnFiltersChange == null || table.options.onColumnFiltersChange(updateFn);
    };
    table.setGlobalFilter = (updater) => {
      table.options.onGlobalFilterChange == null || table.options.onGlobalFilterChange(updater);
    };
    table.resetGlobalFilter = (defaultState) => {
      table.setGlobalFilter(defaultState ? void 0 : table.initialState.globalFilter);
    };
    table.resetColumnFilters = (defaultState) => {
      let _table$initialState$c;
      let _table$initialState;
      table.setColumnFilters(
        defaultState
          ? []
          : (_table$initialState$c =
                (_table$initialState = table.initialState) == null ? void 0 : _table$initialState.columnFilters) != null
            ? _table$initialState$c
            : [],
      );
    };
    table.getPreFilteredRowModel = () => table.getCoreRowModel();
    table.getFilteredRowModel = () => {
      if (!table._getFilteredRowModel && table.options.getFilteredRowModel) {
        table._getFilteredRowModel = table.options.getFilteredRowModel(table);
      }
      if (table.options.manualFiltering || !table._getFilteredRowModel) {
        return table.getPreFilteredRowModel();
      }
      return table._getFilteredRowModel();
    };
    table._getGlobalFacetedRowModel = table.options.getFacetedRowModel?.(table, "__global__");
    table.getGlobalFacetedRowModel = () => {
      if (table.options.manualFiltering || !table._getGlobalFacetedRowModel) {
        return table.getPreFilteredRowModel();
      }
      return table._getGlobalFacetedRowModel();
    };
    table._getGlobalFacetedUniqueValues = table.options.getFacetedUniqueValues?.(table, "__global__");
    table.getGlobalFacetedUniqueValues = () => {
      if (!table._getGlobalFacetedUniqueValues) {
        return /* @__PURE__ */ new Map();
      }
      return table._getGlobalFacetedUniqueValues();
    };
    table._getGlobalFacetedMinMaxValues = table.options.getFacetedMinMaxValues?.(table, "__global__");
    table.getGlobalFacetedMinMaxValues = () => {
      if (!table._getGlobalFacetedMinMaxValues) {
        return;
      }
      return table._getGlobalFacetedMinMaxValues();
    };
  },
};
function shouldAutoRemoveFilter(filterFn, value, column) {
  return (
    (filterFn?.autoRemove ? filterFn.autoRemove(value, column) : false) ||
    typeof value === "undefined" ||
    (typeof value === "string" && !value)
  );
}
const sum = (columnId, _leafRows, childRows) => {
  return childRows.reduce((sum2, next) => {
    const nextValue = next.getValue(columnId);
    return sum2 + (typeof nextValue === "number" ? nextValue : 0);
  }, 0);
};
const min = (columnId, _leafRows, childRows) => {
  let min3;
  childRows.forEach((row) => {
    const value = row.getValue(columnId);
    if (value != null && (min3 > value || (min3 === void 0 && value >= value))) {
      min3 = value;
    }
  });
  return min3;
};
const max = (columnId, _leafRows, childRows) => {
  let max3;
  childRows.forEach((row) => {
    const value = row.getValue(columnId);
    if (value != null && (max3 < value || (max3 === void 0 && value >= value))) {
      max3 = value;
    }
  });
  return max3;
};
const extent = (columnId, _leafRows, childRows) => {
  let min3;
  let max3;
  childRows.forEach((row) => {
    const value = row.getValue(columnId);
    if (value != null) {
      if (min3 === void 0) {
        if (value >= value) min3 = max3 = value;
      } else {
        if (min3 > value) min3 = value;
        if (max3 < value) max3 = value;
      }
    }
  });
  return [min3, max3];
};
const mean = (columnId, leafRows) => {
  let count2 = 0;
  let sum2 = 0;
  leafRows.forEach((row) => {
    let value = row.getValue(columnId);
    if (value != null && (value = +value) >= value) {
      ++count2, (sum2 += value);
    }
  });
  if (count2) return sum2 / count2;
  return;
};
const median = (columnId, leafRows) => {
  if (!leafRows.length) {
    return;
  }
  const values = leafRows.map((row) => row.getValue(columnId));
  if (!isNumberArray(values)) {
    return;
  }
  if (values.length === 1) {
    return values[0];
  }
  const mid = Math.floor(values.length / 2);
  const nums = values.sort((a, b) => a - b);
  return values.length % 2 !== 0 ? nums[mid] : (nums[mid - 1] + nums[mid]) / 2;
};
const unique = (columnId, leafRows) => {
  return Array.from(new Set(leafRows.map((d) => d.getValue(columnId))).values());
};
const uniqueCount = (columnId, leafRows) => {
  return new Set(leafRows.map((d) => d.getValue(columnId))).size;
};
const count = (_columnId, leafRows) => {
  return leafRows.length;
};
const aggregationFns = {
  sum,
  min,
  max,
  extent,
  mean,
  median,
  unique,
  uniqueCount,
  count,
};
const Grouping = {
  getDefaultColumnDef: () => {
    return {
      aggregatedCell: (props) => {
        let _toString;
        let _props$getValue;
        return (_toString =
          (_props$getValue = props.getValue()) == null || _props$getValue.toString == null
            ? void 0
            : _props$getValue.toString()) != null
          ? _toString
          : null;
      },
      aggregationFn: "auto",
    };
  },
  getInitialState: (state) => {
    return {
      grouping: [],
      ...state,
    };
  },
  getDefaultOptions: (table) => {
    return {
      onGroupingChange: makeStateUpdater("grouping", table),
      groupedColumnMode: "reorder",
    };
  },
  createColumn: (column, table) => {
    column.toggleGrouping = () => {
      table.setGrouping((old) => {
        if (old?.includes(column.id)) {
          return old.filter((d) => d !== column.id);
        }
        return [...(old != null ? old : []), column.id];
      });
    };
    column.getCanGroup = () => {
      let _ref;
      let _ref2;
      let _ref3;
      let _column$columnDef$ena;
      return (_ref =
        (_ref2 =
          (_ref3 = (_column$columnDef$ena = column.columnDef.enableGrouping) != null ? _column$columnDef$ena : true) !=
          null
            ? _ref3
            : table.options.enableGrouping) != null
          ? _ref2
          : true) != null
        ? _ref
        : !!column.accessorFn;
    };
    column.getIsGrouped = () => {
      let _table$getState$group;
      return (_table$getState$group = table.getState().grouping) == null
        ? void 0
        : _table$getState$group.includes(column.id);
    };
    column.getGroupedIndex = () => {
      let _table$getState$group2;
      return (_table$getState$group2 = table.getState().grouping) == null
        ? void 0
        : _table$getState$group2.indexOf(column.id);
    };
    column.getToggleGroupingHandler = () => {
      const canGroup = column.getCanGroup();
      return () => {
        if (!canGroup) return;
        column.toggleGrouping();
      };
    };
    column.getAutoAggregationFn = () => {
      const firstRow = table.getCoreRowModel().flatRows[0];
      const value = firstRow == null ? void 0 : firstRow.getValue(column.id);
      if (typeof value === "number") {
        return aggregationFns.sum;
      }
      if (Object.prototype.toString.call(value) === "[object Date]") {
        return aggregationFns.extent;
      }
    };
    column.getAggregationFn = () => {
      let _table$options$aggreg;
      let _table$options$aggreg2;
      if (!column) {
        throw new Error();
      }
      return isFunction(column.columnDef.aggregationFn)
        ? column.columnDef.aggregationFn
        : column.columnDef.aggregationFn === "auto"
          ? column.getAutoAggregationFn()
          : (_table$options$aggreg =
                (_table$options$aggreg2 = table.options.aggregationFns) == null
                  ? void 0
                  : _table$options$aggreg2[column.columnDef.aggregationFn]) != null
            ? _table$options$aggreg
            : aggregationFns[column.columnDef.aggregationFn];
    };
  },
  createTable: (table) => {
    table.setGrouping = (updater) =>
      table.options.onGroupingChange == null ? void 0 : table.options.onGroupingChange(updater);
    table.resetGrouping = (defaultState) => {
      let _table$initialState$g;
      let _table$initialState;
      table.setGrouping(
        defaultState
          ? []
          : (_table$initialState$g =
                (_table$initialState = table.initialState) == null ? void 0 : _table$initialState.grouping) != null
            ? _table$initialState$g
            : [],
      );
    };
    table.getPreGroupedRowModel = () => table.getFilteredRowModel();
    table.getGroupedRowModel = () => {
      if (!table._getGroupedRowModel && table.options.getGroupedRowModel) {
        table._getGroupedRowModel = table.options.getGroupedRowModel(table);
      }
      if (table.options.manualGrouping || !table._getGroupedRowModel) {
        return table.getPreGroupedRowModel();
      }
      return table._getGroupedRowModel();
    };
  },
  createRow: (row, table) => {
    row.getIsGrouped = () => !!row.groupingColumnId;
    row.getGroupingValue = (columnId) => {
      if (row._groupingValuesCache.hasOwnProperty(columnId)) {
        return row._groupingValuesCache[columnId];
      }
      const column = table.getColumn(columnId);
      if (!column?.columnDef.getGroupingValue) {
        return row.getValue(columnId);
      }
      row._groupingValuesCache[columnId] = column.columnDef.getGroupingValue(row.original);
      return row._groupingValuesCache[columnId];
    };
    row._groupingValuesCache = {};
  },
  createCell: (cell, column, row, table) => {
    cell.getIsGrouped = () => column.getIsGrouped() && column.id === row.groupingColumnId;
    cell.getIsPlaceholder = () => !cell.getIsGrouped() && column.getIsGrouped();
    cell.getIsAggregated = () => {
      let _row$subRows;
      return (
        !cell.getIsGrouped() &&
        !cell.getIsPlaceholder() &&
        !!((_row$subRows = row.subRows) != null && _row$subRows.length)
      );
    };
  },
};
function orderColumns(leafColumns, grouping, groupedColumnMode) {
  if (!grouping?.length || !groupedColumnMode) {
    return leafColumns;
  }
  const nonGroupingColumns = leafColumns.filter((col) => !grouping.includes(col.id));
  if (groupedColumnMode === "remove") {
    return nonGroupingColumns;
  }
  const groupingColumns = grouping.map((g) => leafColumns.find((col) => col.id === g)).filter(Boolean);
  return [...groupingColumns, ...nonGroupingColumns];
}
const Ordering = {
  getInitialState: (state) => {
    return {
      columnOrder: [],
      ...state,
    };
  },
  getDefaultOptions: (table) => {
    return {
      onColumnOrderChange: makeStateUpdater("columnOrder", table),
    };
  },
  createColumn: (column, table) => {
    column.getIndex = memo(
      (position) => [_getVisibleLeafColumns(table, position)],
      (columns) => columns.findIndex((d) => d.id === column.id),
      getMemoOptions(table.options, "debugColumns", "getIndex"),
    );
    column.getIsFirstColumn = (position) => {
      let _columns$;
      const columns = _getVisibleLeafColumns(table, position);
      return ((_columns$ = columns[0]) == null ? void 0 : _columns$.id) === column.id;
    };
    column.getIsLastColumn = (position) => {
      let _columns;
      const columns = _getVisibleLeafColumns(table, position);
      return ((_columns = columns[columns.length - 1]) == null ? void 0 : _columns.id) === column.id;
    };
  },
  createTable: (table) => {
    table.setColumnOrder = (updater) =>
      table.options.onColumnOrderChange == null ? void 0 : table.options.onColumnOrderChange(updater);
    table.resetColumnOrder = (defaultState) => {
      let _table$initialState$c;
      table.setColumnOrder(
        defaultState
          ? []
          : (_table$initialState$c = table.initialState.columnOrder) != null
            ? _table$initialState$c
            : [],
      );
    };
    table._getOrderColumnsFn = memo(
      () => [table.getState().columnOrder, table.getState().grouping, table.options.groupedColumnMode],
      (columnOrder, grouping, groupedColumnMode) => (columns) => {
        let orderedColumns = [];
        if (!columnOrder?.length) {
          orderedColumns = columns;
        } else {
          const columnOrderCopy = [...columnOrder];
          const columnsCopy = [...columns];
          while (columnsCopy.length && columnOrderCopy.length) {
            const targetColumnId = columnOrderCopy.shift();
            const foundIndex = columnsCopy.findIndex((d) => d.id === targetColumnId);
            if (foundIndex > -1) {
              orderedColumns.push(columnsCopy.splice(foundIndex, 1)[0]);
            }
          }
          orderedColumns = [...orderedColumns, ...columnsCopy];
        }
        return orderColumns(orderedColumns, grouping, groupedColumnMode);
      },
      getMemoOptions(table.options, "debugTable", "_getOrderColumnsFn"),
    );
  },
};
const defaultPageIndex = 0;
const defaultPageSize = 10;
const getDefaultPaginationState = () => ({
  pageIndex: defaultPageIndex,
  pageSize: defaultPageSize,
});
const Pagination = {
  getInitialState: (state) => {
    return {
      ...state,
      pagination: {
        ...getDefaultPaginationState(),
        ...(state == null ? void 0 : state.pagination),
      },
    };
  },
  getDefaultOptions: (table) => {
    return {
      onPaginationChange: makeStateUpdater("pagination", table),
    };
  },
  createTable: (table) => {
    let registered = false;
    let queued = false;
    table._autoResetPageIndex = () => {
      let _ref;
      let _table$options$autoRe;
      if (!registered) {
        table._queue(() => {
          registered = true;
        });
        return;
      }
      if (
        (_ref =
          (_table$options$autoRe = table.options.autoResetAll) != null
            ? _table$options$autoRe
            : table.options.autoResetPageIndex) != null
          ? _ref
          : !table.options.manualPagination
      ) {
        if (queued) return;
        queued = true;
        table._queue(() => {
          table.resetPageIndex();
          queued = false;
        });
      }
    };
    table.setPagination = (updater) => {
      const safeUpdater = (old) => {
        const newState = functionalUpdate(updater, old);
        return newState;
      };
      return table.options.onPaginationChange == null ? void 0 : table.options.onPaginationChange(safeUpdater);
    };
    table.resetPagination = (defaultState) => {
      let _table$initialState$p;
      table.setPagination(
        defaultState
          ? getDefaultPaginationState()
          : (_table$initialState$p = table.initialState.pagination) != null
            ? _table$initialState$p
            : getDefaultPaginationState(),
      );
    };
    table.setPageIndex = (updater) => {
      table.setPagination((old) => {
        let pageIndex = functionalUpdate(updater, old.pageIndex);
        const maxPageIndex =
          typeof table.options.pageCount === "undefined" || table.options.pageCount === -1
            ? Number.MAX_SAFE_INTEGER
            : table.options.pageCount - 1;
        pageIndex = Math.max(0, Math.min(pageIndex, maxPageIndex));
        return {
          ...old,
          pageIndex,
        };
      });
    };
    table.resetPageIndex = (defaultState) => {
      let _table$initialState$p2;
      let _table$initialState;
      table.setPageIndex(
        defaultState
          ? defaultPageIndex
          : (_table$initialState$p2 =
                (_table$initialState = table.initialState) == null ||
                (_table$initialState = _table$initialState.pagination) == null
                  ? void 0
                  : _table$initialState.pageIndex) != null
            ? _table$initialState$p2
            : defaultPageIndex,
      );
    };
    table.resetPageSize = (defaultState) => {
      let _table$initialState$p3;
      let _table$initialState2;
      table.setPageSize(
        defaultState
          ? defaultPageSize
          : (_table$initialState$p3 =
                (_table$initialState2 = table.initialState) == null ||
                (_table$initialState2 = _table$initialState2.pagination) == null
                  ? void 0
                  : _table$initialState2.pageSize) != null
            ? _table$initialState$p3
            : defaultPageSize,
      );
    };
    table.setPageSize = (updater) => {
      table.setPagination((old) => {
        const pageSize = Math.max(1, functionalUpdate(updater, old.pageSize));
        const topRowIndex = old.pageSize * old.pageIndex;
        const pageIndex = Math.floor(topRowIndex / pageSize);
        return {
          ...old,
          pageIndex,
          pageSize,
        };
      });
    };
    table.setPageCount = (updater) =>
      table.setPagination((old) => {
        let _table$options$pageCo;
        let newPageCount = functionalUpdate(
          updater,
          (_table$options$pageCo = table.options.pageCount) != null ? _table$options$pageCo : -1,
        );
        if (typeof newPageCount === "number") {
          newPageCount = Math.max(-1, newPageCount);
        }
        return {
          ...old,
          pageCount: newPageCount,
        };
      });
    table.getPageOptions = memo(
      () => [table.getPageCount()],
      (pageCount) => {
        let pageOptions = [];
        if (pageCount && pageCount > 0) {
          pageOptions = [...new Array(pageCount)].fill(null).map((_2, i) => i);
        }
        return pageOptions;
      },
      getMemoOptions(table.options, "debugTable", "getPageOptions"),
    );
    table.getCanPreviousPage = () => table.getState().pagination.pageIndex > 0;
    table.getCanNextPage = () => {
      const { pageIndex } = table.getState().pagination;
      const pageCount = table.getPageCount();
      if (pageCount === -1) {
        return true;
      }
      if (pageCount === 0) {
        return false;
      }
      return pageIndex < pageCount - 1;
    };
    table.previousPage = () => {
      return table.setPageIndex((old) => old - 1);
    };
    table.nextPage = () => {
      return table.setPageIndex((old) => {
        return old + 1;
      });
    };
    table.firstPage = () => {
      return table.setPageIndex(0);
    };
    table.lastPage = () => {
      return table.setPageIndex(table.getPageCount() - 1);
    };
    table.getPrePaginationRowModel = () => table.getExpandedRowModel();
    table.getPaginationRowModel = () => {
      if (!table._getPaginationRowModel && table.options.getPaginationRowModel) {
        table._getPaginationRowModel = table.options.getPaginationRowModel(table);
      }
      if (table.options.manualPagination || !table._getPaginationRowModel) {
        return table.getPrePaginationRowModel();
      }
      return table._getPaginationRowModel();
    };
    table.getPageCount = () => {
      let _table$options$pageCo2;
      return (_table$options$pageCo2 = table.options.pageCount) != null
        ? _table$options$pageCo2
        : Math.ceil(table.getRowCount() / table.getState().pagination.pageSize);
    };
    table.getRowCount = () => {
      let _table$options$rowCou;
      return (_table$options$rowCou = table.options.rowCount) != null
        ? _table$options$rowCou
        : table.getPrePaginationRowModel().rows.length;
    };
  },
};
const getDefaultColumnPinningState = () => ({
  left: [],
  right: [],
});
const getDefaultRowPinningState = () => ({
  top: [],
  bottom: [],
});
const Pinning = {
  getInitialState: (state) => {
    return {
      columnPinning: getDefaultColumnPinningState(),
      rowPinning: getDefaultRowPinningState(),
      ...state,
    };
  },
  getDefaultOptions: (table) => {
    return {
      onColumnPinningChange: makeStateUpdater("columnPinning", table),
      onRowPinningChange: makeStateUpdater("rowPinning", table),
    };
  },
  createColumn: (column, table) => {
    column.pin = (position) => {
      const columnIds = column
        .getLeafColumns()
        .map((d) => d.id)
        .filter(Boolean);
      table.setColumnPinning((old) => {
        let _old$left3;
        let _old$right3;
        if (position === "right") {
          let _old$left;
          let _old$right;
          return {
            left: ((_old$left = old == null ? void 0 : old.left) != null ? _old$left : []).filter(
              (d) => !columnIds?.includes(d),
            ),
            right: [
              ...((_old$right = old == null ? void 0 : old.right) != null ? _old$right : []).filter(
                (d) => !columnIds?.includes(d),
              ),
              ...columnIds,
            ],
          };
        }
        if (position === "left") {
          let _old$left2;
          let _old$right2;
          return {
            left: [
              ...((_old$left2 = old == null ? void 0 : old.left) != null ? _old$left2 : []).filter(
                (d) => !columnIds?.includes(d),
              ),
              ...columnIds,
            ],
            right: ((_old$right2 = old == null ? void 0 : old.right) != null ? _old$right2 : []).filter(
              (d) => !columnIds?.includes(d),
            ),
          };
        }
        return {
          left: ((_old$left3 = old == null ? void 0 : old.left) != null ? _old$left3 : []).filter(
            (d) => !columnIds?.includes(d),
          ),
          right: ((_old$right3 = old == null ? void 0 : old.right) != null ? _old$right3 : []).filter(
            (d) => !columnIds?.includes(d),
          ),
        };
      });
    };
    column.getCanPin = () => {
      const leafColumns = column.getLeafColumns();
      return leafColumns.some((d) => {
        let _d$columnDef$enablePi;
        let _ref;
        let _table$options$enable;
        return (
          ((_d$columnDef$enablePi = d.columnDef.enablePinning) != null ? _d$columnDef$enablePi : true) &&
          ((_ref =
            (_table$options$enable = table.options.enableColumnPinning) != null
              ? _table$options$enable
              : table.options.enablePinning) != null
            ? _ref
            : true)
        );
      });
    };
    column.getIsPinned = () => {
      const leafColumnIds = column.getLeafColumns().map((d) => d.id);
      const { left, right } = table.getState().columnPinning;
      const isLeft = leafColumnIds.some((d) => (left == null ? void 0 : left.includes(d)));
      const isRight = leafColumnIds.some((d) => (right == null ? void 0 : right.includes(d)));
      return isLeft ? "left" : isRight ? "right" : false;
    };
    column.getPinnedIndex = () => {
      let _table$getState$colum;
      let _table$getState$colum2;
      const position = column.getIsPinned();
      return position
        ? (_table$getState$colum =
            (_table$getState$colum2 = table.getState().columnPinning) == null ||
            (_table$getState$colum2 = _table$getState$colum2[position]) == null
              ? void 0
              : _table$getState$colum2.indexOf(column.id)) != null
          ? _table$getState$colum
          : -1
        : 0;
    };
  },
  createRow: (row, table) => {
    row.pin = (position, includeLeafRows, includeParentRows) => {
      const leafRowIds = includeLeafRows
        ? row.getLeafRows().map((_ref2) => {
            const { id } = _ref2;
            return id;
          })
        : [];
      const parentRowIds = includeParentRows
        ? row.getParentRows().map((_ref3) => {
            const { id } = _ref3;
            return id;
          })
        : [];
      const rowIds = /* @__PURE__ */ new Set([...parentRowIds, row.id, ...leafRowIds]);
      table.setRowPinning((old) => {
        let _old$top3;
        let _old$bottom3;
        if (position === "bottom") {
          let _old$top;
          let _old$bottom;
          return {
            top: ((_old$top = old == null ? void 0 : old.top) != null ? _old$top : []).filter((d) => !rowIds?.has(d)),
            bottom: [
              ...((_old$bottom = old == null ? void 0 : old.bottom) != null ? _old$bottom : []).filter(
                (d) => !rowIds?.has(d),
              ),
              ...Array.from(rowIds),
            ],
          };
        }
        if (position === "top") {
          let _old$top2;
          let _old$bottom2;
          return {
            top: [
              ...((_old$top2 = old == null ? void 0 : old.top) != null ? _old$top2 : []).filter((d) => !rowIds?.has(d)),
              ...Array.from(rowIds),
            ],
            bottom: ((_old$bottom2 = old == null ? void 0 : old.bottom) != null ? _old$bottom2 : []).filter(
              (d) => !rowIds?.has(d),
            ),
          };
        }
        return {
          top: ((_old$top3 = old == null ? void 0 : old.top) != null ? _old$top3 : []).filter((d) => !rowIds?.has(d)),
          bottom: ((_old$bottom3 = old == null ? void 0 : old.bottom) != null ? _old$bottom3 : []).filter(
            (d) => !rowIds?.has(d),
          ),
        };
      });
    };
    row.getCanPin = () => {
      let _ref4;
      const { enableRowPinning, enablePinning } = table.options;
      if (typeof enableRowPinning === "function") {
        return enableRowPinning(row);
      }
      return (_ref4 = enableRowPinning != null ? enableRowPinning : enablePinning) != null ? _ref4 : true;
    };
    row.getIsPinned = () => {
      const rowIds = [row.id];
      const { top, bottom } = table.getState().rowPinning;
      const isTop = rowIds.some((d) => (top == null ? void 0 : top.includes(d)));
      const isBottom = rowIds.some((d) => (bottom == null ? void 0 : bottom.includes(d)));
      return isTop ? "top" : isBottom ? "bottom" : false;
    };
    row.getPinnedIndex = () => {
      let _table$_getPinnedRows;
      let _visiblePinnedRowIds$;
      const position = row.getIsPinned();
      if (!position) return -1;
      const visiblePinnedRowIds =
        (_table$_getPinnedRows = table._getPinnedRows(position)) == null
          ? void 0
          : _table$_getPinnedRows.map((_ref5) => {
              const { id } = _ref5;
              return id;
            });
      return (_visiblePinnedRowIds$ = visiblePinnedRowIds == null ? void 0 : visiblePinnedRowIds.indexOf(row.id)) !=
        null
        ? _visiblePinnedRowIds$
        : -1;
    };
    row.getCenterVisibleCells = memo(
      () => [row._getAllVisibleCells(), table.getState().columnPinning.left, table.getState().columnPinning.right],
      (allCells, left, right) => {
        const leftAndRight = [...(left != null ? left : []), ...(right != null ? right : [])];
        return allCells.filter((d) => !leftAndRight.includes(d.column.id));
      },
      getMemoOptions(table.options, "debugRows", "getCenterVisibleCells"),
    );
    row.getLeftVisibleCells = memo(
      () => [row._getAllVisibleCells(), table.getState().columnPinning.left],
      (allCells, left) => {
        const cells = (left != null ? left : [])
          .map((columnId) => allCells.find((cell) => cell.column.id === columnId))
          .filter(Boolean)
          .map((d) => ({
            ...d,
            position: "left",
          }));
        return cells;
      },
      getMemoOptions(table.options, "debugRows", "getLeftVisibleCells"),
    );
    row.getRightVisibleCells = memo(
      () => [row._getAllVisibleCells(), table.getState().columnPinning.right],
      (allCells, right) => {
        const cells = (right != null ? right : [])
          .map((columnId) => allCells.find((cell) => cell.column.id === columnId))
          .filter(Boolean)
          .map((d) => ({
            ...d,
            position: "right",
          }));
        return cells;
      },
      getMemoOptions(table.options, "debugRows", "getRightVisibleCells"),
    );
  },
  createTable: (table) => {
    table.setColumnPinning = (updater) =>
      table.options.onColumnPinningChange == null ? void 0 : table.options.onColumnPinningChange(updater);
    table.resetColumnPinning = (defaultState) => {
      let _table$initialState$c;
      let _table$initialState;
      return table.setColumnPinning(
        defaultState
          ? getDefaultColumnPinningState()
          : (_table$initialState$c =
                (_table$initialState = table.initialState) == null ? void 0 : _table$initialState.columnPinning) != null
            ? _table$initialState$c
            : getDefaultColumnPinningState(),
      );
    };
    table.getIsSomeColumnsPinned = (position) => {
      let _pinningState$positio;
      const pinningState = table.getState().columnPinning;
      if (!position) {
        let _pinningState$left;
        let _pinningState$right;
        return Boolean(
          ((_pinningState$left = pinningState.left) == null ? void 0 : _pinningState$left.length) ||
            ((_pinningState$right = pinningState.right) == null ? void 0 : _pinningState$right.length),
        );
      }
      return Boolean((_pinningState$positio = pinningState[position]) == null ? void 0 : _pinningState$positio.length);
    };
    table.getLeftLeafColumns = memo(
      () => [table.getAllLeafColumns(), table.getState().columnPinning.left],
      (allColumns, left) => {
        return (left != null ? left : [])
          .map((columnId) => allColumns.find((column) => column.id === columnId))
          .filter(Boolean);
      },
      getMemoOptions(table.options, "debugColumns", "getLeftLeafColumns"),
    );
    table.getRightLeafColumns = memo(
      () => [table.getAllLeafColumns(), table.getState().columnPinning.right],
      (allColumns, right) => {
        return (right != null ? right : [])
          .map((columnId) => allColumns.find((column) => column.id === columnId))
          .filter(Boolean);
      },
      getMemoOptions(table.options, "debugColumns", "getRightLeafColumns"),
    );
    table.getCenterLeafColumns = memo(
      () => [table.getAllLeafColumns(), table.getState().columnPinning.left, table.getState().columnPinning.right],
      (allColumns, left, right) => {
        const leftAndRight = [...(left != null ? left : []), ...(right != null ? right : [])];
        return allColumns.filter((d) => !leftAndRight.includes(d.id));
      },
      getMemoOptions(table.options, "debugColumns", "getCenterLeafColumns"),
    );
    table.setRowPinning = (updater) =>
      table.options.onRowPinningChange == null ? void 0 : table.options.onRowPinningChange(updater);
    table.resetRowPinning = (defaultState) => {
      let _table$initialState$r;
      let _table$initialState2;
      return table.setRowPinning(
        defaultState
          ? getDefaultRowPinningState()
          : (_table$initialState$r =
                (_table$initialState2 = table.initialState) == null ? void 0 : _table$initialState2.rowPinning) != null
            ? _table$initialState$r
            : getDefaultRowPinningState(),
      );
    };
    table.getIsSomeRowsPinned = (position) => {
      let _pinningState$positio2;
      const pinningState = table.getState().rowPinning;
      if (!position) {
        let _pinningState$top;
        let _pinningState$bottom;
        return Boolean(
          ((_pinningState$top = pinningState.top) == null ? void 0 : _pinningState$top.length) ||
            ((_pinningState$bottom = pinningState.bottom) == null ? void 0 : _pinningState$bottom.length),
        );
      }
      return Boolean(
        (_pinningState$positio2 = pinningState[position]) == null ? void 0 : _pinningState$positio2.length,
      );
    };
    table._getPinnedRows = memo(
      (position) => [table.getRowModel().rows, table.getState().rowPinning[position], position],
      (visibleRows, pinnedRowIds, position) => {
        let _table$options$keepPi;
        const rows = ((_table$options$keepPi = table.options.keepPinnedRows) != null ? _table$options$keepPi : true)
          ? //get all rows that are pinned even if they would not be otherwise visible
            //account for expanded parent rows, but not pagination or filtering
            (pinnedRowIds != null ? pinnedRowIds : []).map((rowId) => {
              const row = table.getRow(rowId, true);
              return row.getIsAllParentsExpanded() ? row : null;
            })
          : //else get only visible rows that are pinned
            (pinnedRowIds != null ? pinnedRowIds : []).map((rowId) => visibleRows.find((row) => row.id === rowId));
        return rows.filter(Boolean).map((d) => ({
          ...d,
          position,
        }));
      },
      getMemoOptions(table.options, "debugRows", "_getPinnedRows"),
    );
    table.getTopRows = () => table._getPinnedRows("top");
    table.getBottomRows = () => table._getPinnedRows("bottom");
    table.getCenterRows = memo(
      () => [table.getRowModel().rows, table.getState().rowPinning.top, table.getState().rowPinning.bottom],
      (allRows, top, bottom) => {
        const topAndBottom = /* @__PURE__ */ new Set([...(top != null ? top : []), ...(bottom != null ? bottom : [])]);
        return allRows.filter((d) => !topAndBottom.has(d.id));
      },
      getMemoOptions(table.options, "debugRows", "getCenterRows"),
    );
  },
};
const RowSelection = {
  getInitialState: (state) => {
    return {
      rowSelection: {},
      ...state,
    };
  },
  getDefaultOptions: (table) => {
    return {
      onRowSelectionChange: makeStateUpdater("rowSelection", table),
      enableRowSelection: true,
      enableMultiRowSelection: true,
      enableSubRowSelection: true,
      // enableGroupingRowSelection: false,
      // isAdditiveSelectEvent: (e: unknown) => !!e.metaKey,
      // isInclusiveSelectEvent: (e: unknown) => !!e.shiftKey,
    };
  },
  createTable: (table) => {
    table.setRowSelection = (updater) =>
      table.options.onRowSelectionChange == null ? void 0 : table.options.onRowSelectionChange(updater);
    table.resetRowSelection = (defaultState) => {
      let _table$initialState$r;
      return table.setRowSelection(
        defaultState
          ? {}
          : (_table$initialState$r = table.initialState.rowSelection) != null
            ? _table$initialState$r
            : {},
      );
    };
    table.toggleAllRowsSelected = (value) => {
      table.setRowSelection((old) => {
        value = typeof value !== "undefined" ? value : !table.getIsAllRowsSelected();
        const rowSelection = {
          ...old,
        };
        const preGroupedFlatRows = table.getPreGroupedRowModel().flatRows;
        if (value) {
          preGroupedFlatRows.forEach((row) => {
            if (!row.getCanSelect()) {
              return;
            }
            rowSelection[row.id] = true;
          });
        } else {
          preGroupedFlatRows.forEach((row) => {
            delete rowSelection[row.id];
          });
        }
        return rowSelection;
      });
    };
    table.toggleAllPageRowsSelected = (value) =>
      table.setRowSelection((old) => {
        const resolvedValue = typeof value !== "undefined" ? value : !table.getIsAllPageRowsSelected();
        const rowSelection = {
          ...old,
        };
        table.getRowModel().rows.forEach((row) => {
          mutateRowIsSelected(rowSelection, row.id, resolvedValue, true, table);
        });
        return rowSelection;
      });
    table.getPreSelectedRowModel = () => table.getCoreRowModel();
    table.getSelectedRowModel = memo(
      () => [table.getState().rowSelection, table.getCoreRowModel()],
      (rowSelection, rowModel) => {
        if (!Object.keys(rowSelection).length) {
          return {
            rows: [],
            flatRows: [],
            rowsById: {},
          };
        }
        return selectRowsFn(table, rowModel);
      },
      getMemoOptions(table.options, "debugTable", "getSelectedRowModel"),
    );
    table.getFilteredSelectedRowModel = memo(
      () => [table.getState().rowSelection, table.getFilteredRowModel()],
      (rowSelection, rowModel) => {
        if (!Object.keys(rowSelection).length) {
          return {
            rows: [],
            flatRows: [],
            rowsById: {},
          };
        }
        return selectRowsFn(table, rowModel);
      },
      getMemoOptions(table.options, "debugTable", "getFilteredSelectedRowModel"),
    );
    table.getGroupedSelectedRowModel = memo(
      () => [table.getState().rowSelection, table.getSortedRowModel()],
      (rowSelection, rowModel) => {
        if (!Object.keys(rowSelection).length) {
          return {
            rows: [],
            flatRows: [],
            rowsById: {},
          };
        }
        return selectRowsFn(table, rowModel);
      },
      getMemoOptions(table.options, "debugTable", "getGroupedSelectedRowModel"),
    );
    table.getIsAllRowsSelected = () => {
      const preGroupedFlatRows = table.getFilteredRowModel().flatRows;
      const { rowSelection } = table.getState();
      let isAllRowsSelected = Boolean(preGroupedFlatRows.length && Object.keys(rowSelection).length);
      if (isAllRowsSelected) {
        if (preGroupedFlatRows.some((row) => row.getCanSelect() && !rowSelection[row.id])) {
          isAllRowsSelected = false;
        }
      }
      return isAllRowsSelected;
    };
    table.getIsAllPageRowsSelected = () => {
      const paginationFlatRows = table.getPaginationRowModel().flatRows.filter((row) => row.getCanSelect());
      const { rowSelection } = table.getState();
      let isAllPageRowsSelected = !!paginationFlatRows.length;
      if (isAllPageRowsSelected && paginationFlatRows.some((row) => !rowSelection[row.id])) {
        isAllPageRowsSelected = false;
      }
      return isAllPageRowsSelected;
    };
    table.getIsSomeRowsSelected = () => {
      let _table$getState$rowSe;
      const totalSelected = Object.keys(
        (_table$getState$rowSe = table.getState().rowSelection) != null ? _table$getState$rowSe : {},
      ).length;
      return totalSelected > 0 && totalSelected < table.getFilteredRowModel().flatRows.length;
    };
    table.getIsSomePageRowsSelected = () => {
      const paginationFlatRows = table.getPaginationRowModel().flatRows;
      return table.getIsAllPageRowsSelected()
        ? false
        : paginationFlatRows
            .filter((row) => row.getCanSelect())
            .some((d) => d.getIsSelected() || d.getIsSomeSelected());
    };
    table.getToggleAllRowsSelectedHandler = () => {
      return (e) => {
        table.toggleAllRowsSelected(e.target.checked);
      };
    };
    table.getToggleAllPageRowsSelectedHandler = () => {
      return (e) => {
        table.toggleAllPageRowsSelected(e.target.checked);
      };
    };
  },
  createRow: (row, table) => {
    row.toggleSelected = (value, opts) => {
      const isSelected = row.getIsSelected();
      table.setRowSelection((old) => {
        let _opts$selectChildren;
        value = typeof value !== "undefined" ? value : !isSelected;
        if (row.getCanSelect() && isSelected === value) {
          return old;
        }
        const selectedRowIds = {
          ...old,
        };
        mutateRowIsSelected(
          selectedRowIds,
          row.id,
          value,
          (_opts$selectChildren = opts == null ? void 0 : opts.selectChildren) != null ? _opts$selectChildren : true,
          table,
        );
        return selectedRowIds;
      });
    };
    row.getIsSelected = () => {
      const { rowSelection } = table.getState();
      return isRowSelected(row, rowSelection);
    };
    row.getIsSomeSelected = () => {
      const { rowSelection } = table.getState();
      return isSubRowSelected(row, rowSelection) === "some";
    };
    row.getIsAllSubRowsSelected = () => {
      const { rowSelection } = table.getState();
      return isSubRowSelected(row, rowSelection) === "all";
    };
    row.getCanSelect = () => {
      let _table$options$enable;
      if (typeof table.options.enableRowSelection === "function") {
        return table.options.enableRowSelection(row);
      }
      return (_table$options$enable = table.options.enableRowSelection) != null ? _table$options$enable : true;
    };
    row.getCanSelectSubRows = () => {
      let _table$options$enable2;
      if (typeof table.options.enableSubRowSelection === "function") {
        return table.options.enableSubRowSelection(row);
      }
      return (_table$options$enable2 = table.options.enableSubRowSelection) != null ? _table$options$enable2 : true;
    };
    row.getCanMultiSelect = () => {
      let _table$options$enable3;
      if (typeof table.options.enableMultiRowSelection === "function") {
        return table.options.enableMultiRowSelection(row);
      }
      return (_table$options$enable3 = table.options.enableMultiRowSelection) != null ? _table$options$enable3 : true;
    };
    row.getToggleSelectedHandler = () => {
      const canSelect = row.getCanSelect();
      return (e) => {
        let _target;
        if (!canSelect) return;
        row.toggleSelected((_target = e.target) == null ? void 0 : _target.checked);
      };
    };
  },
};
const mutateRowIsSelected = (selectedRowIds, id, value, includeChildren, table) => {
  let _row$subRows;
  const row = table.getRow(id, true);
  if (value) {
    if (!row.getCanMultiSelect()) {
      Object.keys(selectedRowIds).forEach((key) => delete selectedRowIds[key]);
    }
    if (row.getCanSelect()) {
      selectedRowIds[id] = true;
    }
  } else {
    delete selectedRowIds[id];
  }
  if (includeChildren && (_row$subRows = row.subRows) != null && _row$subRows.length && row.getCanSelectSubRows()) {
    row.subRows.forEach((row2) => mutateRowIsSelected(selectedRowIds, row2.id, value, includeChildren, table));
  }
};
function selectRowsFn(table, rowModel) {
  const rowSelection = table.getState().rowSelection;
  const newSelectedFlatRows = [];
  const newSelectedRowsById = {};
  const recurseRows = (rows, depth) =>
    rows
      .map((row) => {
        let _row$subRows2;
        const isSelected = isRowSelected(row, rowSelection);
        if (isSelected) {
          newSelectedFlatRows.push(row);
          newSelectedRowsById[row.id] = row;
        }
        if ((_row$subRows2 = row.subRows) != null && _row$subRows2.length) {
          row = {
            ...row,
            subRows: recurseRows(row.subRows),
          };
        }
        if (isSelected) {
          return row;
        }
      })
      .filter(Boolean);
  return {
    rows: recurseRows(rowModel.rows),
    flatRows: newSelectedFlatRows,
    rowsById: newSelectedRowsById,
  };
}
function isRowSelected(row, selection) {
  let _selection$row$id;
  return (_selection$row$id = selection[row.id]) != null ? _selection$row$id : false;
}
function isSubRowSelected(row, selection, table) {
  let _row$subRows3;
  if (!((_row$subRows3 = row.subRows) != null && _row$subRows3.length)) return false;
  let allChildrenSelected = true;
  let someSelected = false;
  row.subRows.forEach((subRow) => {
    if (someSelected && !allChildrenSelected) {
      return;
    }
    if (subRow.getCanSelect()) {
      if (isRowSelected(subRow, selection)) {
        someSelected = true;
      } else {
        allChildrenSelected = false;
      }
    }
    if (subRow.subRows?.length) {
      const subRowChildrenSelected = isSubRowSelected(subRow, selection);
      if (subRowChildrenSelected === "all") {
        someSelected = true;
      } else if (subRowChildrenSelected === "some") {
        someSelected = true;
        allChildrenSelected = false;
      } else {
        allChildrenSelected = false;
      }
    }
  });
  return allChildrenSelected ? "all" : someSelected ? "some" : false;
}
const reSplitAlphaNumeric = /([0-9]+)/gm;
const alphanumeric = (rowA, rowB, columnId) => {
  return compareAlphanumeric(
    toString(rowA.getValue(columnId)).toLowerCase(),
    toString(rowB.getValue(columnId)).toLowerCase(),
  );
};
const alphanumericCaseSensitive = (rowA, rowB, columnId) => {
  return compareAlphanumeric(toString(rowA.getValue(columnId)), toString(rowB.getValue(columnId)));
};
const text = (rowA, rowB, columnId) => {
  return compareBasic(toString(rowA.getValue(columnId)).toLowerCase(), toString(rowB.getValue(columnId)).toLowerCase());
};
const textCaseSensitive = (rowA, rowB, columnId) => {
  return compareBasic(toString(rowA.getValue(columnId)), toString(rowB.getValue(columnId)));
};
const datetime = (rowA, rowB, columnId) => {
  const a = rowA.getValue(columnId);
  const b = rowB.getValue(columnId);
  return a > b ? 1 : a < b ? -1 : 0;
};
const basic = (rowA, rowB, columnId) => {
  return compareBasic(rowA.getValue(columnId), rowB.getValue(columnId));
};
function compareBasic(a, b) {
  return a === b ? 0 : a > b ? 1 : -1;
}
function toString(a) {
  if (typeof a === "number") {
    if (Number.isNaN(a) || a === Number.POSITIVE_INFINITY || a === Number.NEGATIVE_INFINITY) {
      return "";
    }
    return String(a);
  }
  if (typeof a === "string") {
    return a;
  }
  return "";
}
function compareAlphanumeric(aStr, bStr) {
  const a = aStr.split(reSplitAlphaNumeric).filter(Boolean);
  const b = bStr.split(reSplitAlphaNumeric).filter(Boolean);
  while (a.length && b.length) {
    const aa = a.shift();
    const bb = b.shift();
    const an = Number.parseInt(aa, 10);
    const bn = Number.parseInt(bb, 10);
    const combo = [an, bn].sort();
    if (Number.isNaN(combo[0])) {
      if (aa > bb) {
        return 1;
      }
      if (bb > aa) {
        return -1;
      }
      continue;
    }
    if (Number.isNaN(combo[1])) {
      return Number.isNaN(an) ? -1 : 1;
    }
    if (an > bn) {
      return 1;
    }
    if (bn > an) {
      return -1;
    }
  }
  return a.length - b.length;
}
const sortingFns = {
  alphanumeric,
  alphanumericCaseSensitive,
  text,
  textCaseSensitive,
  datetime,
  basic,
};
const Sorting = {
  getInitialState: (state) => {
    return {
      sorting: [],
      ...state,
    };
  },
  getDefaultColumnDef: () => {
    return {
      sortingFn: "auto",
      sortUndefined: 1,
    };
  },
  getDefaultOptions: (table) => {
    return {
      onSortingChange: makeStateUpdater("sorting", table),
      isMultiSortEvent: (e) => {
        return e.shiftKey;
      },
    };
  },
  createColumn: (column, table) => {
    column.getAutoSortingFn = () => {
      const firstRows = table.getFilteredRowModel().flatRows.slice(10);
      let isString = false;
      for (const row of firstRows) {
        const value = row == null ? void 0 : row.getValue(column.id);
        if (Object.prototype.toString.call(value) === "[object Date]") {
          return sortingFns.datetime;
        }
        if (typeof value === "string") {
          isString = true;
          if (value.split(reSplitAlphaNumeric).length > 1) {
            return sortingFns.alphanumeric;
          }
        }
      }
      if (isString) {
        return sortingFns.text;
      }
      return sortingFns.basic;
    };
    column.getAutoSortDir = () => {
      const firstRow = table.getFilteredRowModel().flatRows[0];
      const value = firstRow == null ? void 0 : firstRow.getValue(column.id);
      if (typeof value === "string") {
        return "asc";
      }
      return "desc";
    };
    column.getSortingFn = () => {
      let _table$options$sortin;
      let _table$options$sortin2;
      if (!column) {
        throw new Error();
      }
      return isFunction(column.columnDef.sortingFn)
        ? column.columnDef.sortingFn
        : column.columnDef.sortingFn === "auto"
          ? column.getAutoSortingFn()
          : (_table$options$sortin =
                (_table$options$sortin2 = table.options.sortingFns) == null
                  ? void 0
                  : _table$options$sortin2[column.columnDef.sortingFn]) != null
            ? _table$options$sortin
            : sortingFns[column.columnDef.sortingFn];
    };
    column.toggleSorting = (desc, multi) => {
      const nextSortingOrder = column.getNextSortingOrder();
      const hasManualValue = typeof desc !== "undefined" && desc !== null;
      table.setSorting((old) => {
        const existingSorting = old == null ? void 0 : old.find((d) => d.id === column.id);
        const existingIndex = old == null ? void 0 : old.findIndex((d) => d.id === column.id);
        let newSorting = [];
        let sortAction;
        const nextDesc = hasManualValue ? desc : nextSortingOrder === "desc";
        if (old?.length && column.getCanMultiSort() && multi) {
          if (existingSorting) {
            sortAction = "toggle";
          } else {
            sortAction = "add";
          }
        } else {
          if (old?.length && existingIndex !== old.length - 1) {
            sortAction = "replace";
          } else if (existingSorting) {
            sortAction = "toggle";
          } else {
            sortAction = "replace";
          }
        }
        if (sortAction === "toggle") {
          if (!hasManualValue) {
            if (!nextSortingOrder) {
              sortAction = "remove";
            }
          }
        }
        if (sortAction === "add") {
          let _table$options$maxMul;
          newSorting = [
            ...old,
            {
              id: column.id,
              desc: nextDesc,
            },
          ];
          newSorting.splice(
            0,
            newSorting.length -
              ((_table$options$maxMul = table.options.maxMultiSortColCount) != null
                ? _table$options$maxMul
                : Number.MAX_SAFE_INTEGER),
          );
        } else if (sortAction === "toggle") {
          newSorting = old.map((d) => {
            if (d.id === column.id) {
              return {
                ...d,
                desc: nextDesc,
              };
            }
            return d;
          });
        } else if (sortAction === "remove") {
          newSorting = old.filter((d) => d.id !== column.id);
        } else {
          newSorting = [
            {
              id: column.id,
              desc: nextDesc,
            },
          ];
        }
        return newSorting;
      });
    };
    column.getFirstSortDir = () => {
      let _ref;
      let _column$columnDef$sor;
      const sortDescFirst =
        (_ref =
          (_column$columnDef$sor = column.columnDef.sortDescFirst) != null
            ? _column$columnDef$sor
            : table.options.sortDescFirst) != null
          ? _ref
          : column.getAutoSortDir() === "desc";
      return sortDescFirst ? "desc" : "asc";
    };
    column.getNextSortingOrder = (multi) => {
      let _table$options$enable;
      let _table$options$enable2;
      const firstSortDirection = column.getFirstSortDir();
      const isSorted = column.getIsSorted();
      if (!isSorted) {
        return firstSortDirection;
      }
      if (
        isSorted !== firstSortDirection &&
        ((_table$options$enable = table.options.enableSortingRemoval) != null ? _table$options$enable : true) && // If enableSortRemove, enable in general
        (multi
          ? (_table$options$enable2 = table.options.enableMultiRemove) != null
            ? _table$options$enable2
            : true
          : true)
      ) {
        return false;
      }
      return isSorted === "desc" ? "asc" : "desc";
    };
    column.getCanSort = () => {
      let _column$columnDef$ena;
      let _table$options$enable3;
      return (
        ((_column$columnDef$ena = column.columnDef.enableSorting) != null ? _column$columnDef$ena : true) &&
        ((_table$options$enable3 = table.options.enableSorting) != null ? _table$options$enable3 : true) &&
        !!column.accessorFn
      );
    };
    column.getCanMultiSort = () => {
      let _ref2;
      let _column$columnDef$ena2;
      return (_ref2 =
        (_column$columnDef$ena2 = column.columnDef.enableMultiSort) != null
          ? _column$columnDef$ena2
          : table.options.enableMultiSort) != null
        ? _ref2
        : !!column.accessorFn;
    };
    column.getIsSorted = () => {
      let _table$getState$sorti;
      const columnSort =
        (_table$getState$sorti = table.getState().sorting) == null
          ? void 0
          : _table$getState$sorti.find((d) => d.id === column.id);
      return !columnSort ? false : columnSort.desc ? "desc" : "asc";
    };
    column.getSortIndex = () => {
      let _table$getState$sorti2;
      let _table$getState$sorti3;
      return (_table$getState$sorti2 =
        (_table$getState$sorti3 = table.getState().sorting) == null
          ? void 0
          : _table$getState$sorti3.findIndex((d) => d.id === column.id)) != null
        ? _table$getState$sorti2
        : -1;
    };
    column.clearSorting = () => {
      table.setSorting((old) => (old?.length ? old.filter((d) => d.id !== column.id) : []));
    };
    column.getToggleSortingHandler = () => {
      const canSort = column.getCanSort();
      return (e) => {
        if (!canSort) return;
        e.persist == null || e.persist();
        column.toggleSorting == null ||
          column.toggleSorting(
            void 0,
            column.getCanMultiSort()
              ? table.options.isMultiSortEvent == null
                ? void 0
                : table.options.isMultiSortEvent(e)
              : false,
          );
      };
    };
  },
  createTable: (table) => {
    table.setSorting = (updater) =>
      table.options.onSortingChange == null ? void 0 : table.options.onSortingChange(updater);
    table.resetSorting = (defaultState) => {
      let _table$initialState$s;
      let _table$initialState;
      table.setSorting(
        defaultState
          ? []
          : (_table$initialState$s =
                (_table$initialState = table.initialState) == null ? void 0 : _table$initialState.sorting) != null
            ? _table$initialState$s
            : [],
      );
    };
    table.getPreSortedRowModel = () => table.getGroupedRowModel();
    table.getSortedRowModel = () => {
      if (!table._getSortedRowModel && table.options.getSortedRowModel) {
        table._getSortedRowModel = table.options.getSortedRowModel(table);
      }
      if (table.options.manualSorting || !table._getSortedRowModel) {
        return table.getPreSortedRowModel();
      }
      return table._getSortedRowModel();
    };
  },
};
const Visibility = {
  getInitialState: (state) => {
    return {
      columnVisibility: {},
      ...state,
    };
  },
  getDefaultOptions: (table) => {
    return {
      onColumnVisibilityChange: makeStateUpdater("columnVisibility", table),
    };
  },
  createColumn: (column, table) => {
    column.toggleVisibility = (value) => {
      if (column.getCanHide()) {
        table.setColumnVisibility((old) => ({
          ...old,
          [column.id]: value != null ? value : !column.getIsVisible(),
        }));
      }
    };
    column.getIsVisible = () => {
      let _ref;
      let _table$getState$colum;
      const childColumns = column.columns;
      return (_ref = childColumns.length
        ? childColumns.some((c) => c.getIsVisible())
        : (_table$getState$colum = table.getState().columnVisibility) == null
          ? void 0
          : _table$getState$colum[column.id]) != null
        ? _ref
        : true;
    };
    column.getCanHide = () => {
      let _column$columnDef$ena;
      let _table$options$enable;
      return (
        ((_column$columnDef$ena = column.columnDef.enableHiding) != null ? _column$columnDef$ena : true) &&
        ((_table$options$enable = table.options.enableHiding) != null ? _table$options$enable : true)
      );
    };
    column.getToggleVisibilityHandler = () => {
      return (e) => {
        column.toggleVisibility == null || column.toggleVisibility(e.target.checked);
      };
    };
  },
  createRow: (row, table) => {
    row._getAllVisibleCells = memo(
      () => [row.getAllCells(), table.getState().columnVisibility],
      (cells) => {
        return cells.filter((cell) => cell.column.getIsVisible());
      },
      getMemoOptions(table.options, "debugRows", "_getAllVisibleCells"),
    );
    row.getVisibleCells = memo(
      () => [row.getLeftVisibleCells(), row.getCenterVisibleCells(), row.getRightVisibleCells()],
      (left, center, right) => [...left, ...center, ...right],
      getMemoOptions(table.options, "debugRows", "getVisibleCells"),
    );
  },
  createTable: (table) => {
    const makeVisibleColumnsMethod = (key, getColumns) => {
      return memo(
        () => [
          getColumns(),
          getColumns()
            .filter((d) => d.getIsVisible())
            .map((d) => d.id)
            .join("_"),
        ],
        (columns) => {
          return columns.filter((d) => (d.getIsVisible == null ? void 0 : d.getIsVisible()));
        },
        getMemoOptions(table.options, "debugColumns", key),
      );
    };
    table.getVisibleFlatColumns = makeVisibleColumnsMethod("getVisibleFlatColumns", () => table.getAllFlatColumns());
    table.getVisibleLeafColumns = makeVisibleColumnsMethod("getVisibleLeafColumns", () => table.getAllLeafColumns());
    table.getLeftVisibleLeafColumns = makeVisibleColumnsMethod("getLeftVisibleLeafColumns", () =>
      table.getLeftLeafColumns(),
    );
    table.getRightVisibleLeafColumns = makeVisibleColumnsMethod("getRightVisibleLeafColumns", () =>
      table.getRightLeafColumns(),
    );
    table.getCenterVisibleLeafColumns = makeVisibleColumnsMethod("getCenterVisibleLeafColumns", () =>
      table.getCenterLeafColumns(),
    );
    table.setColumnVisibility = (updater) =>
      table.options.onColumnVisibilityChange == null ? void 0 : table.options.onColumnVisibilityChange(updater);
    table.resetColumnVisibility = (defaultState) => {
      let _table$initialState$c;
      table.setColumnVisibility(
        defaultState
          ? {}
          : (_table$initialState$c = table.initialState.columnVisibility) != null
            ? _table$initialState$c
            : {},
      );
    };
    table.toggleAllColumnsVisible = (value) => {
      let _value;
      value = (_value = value) != null ? _value : !table.getIsAllColumnsVisible();
      table.setColumnVisibility(
        table.getAllLeafColumns().reduce(
          (obj, column) => ({
            ...obj,
            [column.id]: !value ? !column.getCanHide?.() : value,
          }),
          {},
        ),
      );
    };
    table.getIsAllColumnsVisible = () => !table.getAllLeafColumns().some((column) => !column.getIsVisible?.());
    table.getIsSomeColumnsVisible = () =>
      table.getAllLeafColumns().some((column) => (column.getIsVisible == null ? void 0 : column.getIsVisible()));
    table.getToggleAllColumnsVisibilityHandler = () => {
      return (e) => {
        let _target;
        table.toggleAllColumnsVisible((_target = e.target) == null ? void 0 : _target.checked);
      };
    };
  },
};
function _getVisibleLeafColumns(table, position) {
  return !position
    ? table.getVisibleLeafColumns()
    : position === "center"
      ? table.getCenterVisibleLeafColumns()
      : position === "left"
        ? table.getLeftVisibleLeafColumns()
        : table.getRightVisibleLeafColumns();
}
const features = [
  Headers,
  Visibility,
  Ordering,
  Pinning,
  Filters,
  Sorting,
  Grouping,
  Expanding,
  Pagination,
  RowSelection,
  ColumnSizing,
];
function createTable(options) {
  let _options$initialState;
  if (options.debugAll || options.debugTable) {
    console.info("Creating Table Instance...");
  }
  const table = {
    _features: features,
  };
  const defaultOptions = table._features.reduce((obj, feature) => {
    return Object.assign(obj, feature.getDefaultOptions == null ? void 0 : feature.getDefaultOptions(table));
  }, {});
  const mergeOptions = (options2) => {
    if (table.options.mergeOptions) {
      return table.options.mergeOptions(defaultOptions, options2);
    }
    return {
      ...defaultOptions,
      ...options2,
    };
  };
  const coreInitialState = {};
  let initialState = {
    ...coreInitialState,
    ...((_options$initialState = options.initialState) != null ? _options$initialState : {}),
  };
  table._features.forEach((feature) => {
    let _feature$getInitialSt;
    initialState =
      (_feature$getInitialSt = feature.getInitialState == null ? void 0 : feature.getInitialState(initialState)) != null
        ? _feature$getInitialSt
        : initialState;
  });
  const queued = [];
  let queuedTimeout = false;
  const coreInstance = {
    _features: features,
    options: {
      ...defaultOptions,
      ...options,
    },
    initialState,
    _queue: (cb) => {
      queued.push(cb);
      if (!queuedTimeout) {
        queuedTimeout = true;
        Promise.resolve()
          .then(() => {
            while (queued.length) {
              queued.shift()();
            }
            queuedTimeout = false;
          })
          .catch((error) =>
            setTimeout(() => {
              throw error;
            }),
          );
      }
    },
    reset: () => {
      table.setState(table.initialState);
    },
    setOptions: (updater) => {
      const newOptions = functionalUpdate(updater, table.options);
      table.options = mergeOptions(newOptions);
    },
    getState: () => {
      return table.options.state;
    },
    setState: (updater) => {
      table.options.onStateChange == null || table.options.onStateChange(updater);
    },
    _getRowId: (row, index, parent) => {
      let _table$options$getRow;
      return (_table$options$getRow =
        table.options.getRowId == null ? void 0 : table.options.getRowId(row, index, parent)) != null
        ? _table$options$getRow
        : `${parent ? [parent.id, index].join(".") : index}`;
    },
    getCoreRowModel: () => {
      if (!table._getCoreRowModel) {
        table._getCoreRowModel = table.options.getCoreRowModel(table);
      }
      return table._getCoreRowModel();
    },
    // The final calls start at the bottom of the model,
    // expanded rows, which then work their way up
    getRowModel: () => {
      return table.getPaginationRowModel();
    },
    //in next version, we should just pass in the row model as the optional 2nd arg
    getRow: (id, searchAll) => {
      let row = (searchAll ? table.getPrePaginationRowModel() : table.getRowModel()).rowsById[id];
      if (!row) {
        row = table.getCoreRowModel().rowsById[id];
        if (!row) {
          if (true) {
            throw new Error(`getRow could not find row with ID: ${id}`);
          }
          throw new Error();
        }
      }
      return row;
    },
    _getDefaultColumnDef: memo(
      () => [table.options.defaultColumn],
      (defaultColumn) => {
        let _defaultColumn;
        defaultColumn = (_defaultColumn = defaultColumn) != null ? _defaultColumn : {};
        return {
          header: (props) => {
            const resolvedColumnDef = props.header.column.columnDef;
            if (resolvedColumnDef.accessorKey) {
              return resolvedColumnDef.accessorKey;
            }
            if (resolvedColumnDef.accessorFn) {
              return resolvedColumnDef.id;
            }
            return null;
          },
          // footer: props => props.header.column.id,
          cell: (props) => {
            let _props$renderValue$to;
            let _props$renderValue;
            return (_props$renderValue$to =
              (_props$renderValue = props.renderValue()) == null || _props$renderValue.toString == null
                ? void 0
                : _props$renderValue.toString()) != null
              ? _props$renderValue$to
              : null;
          },
          ...table._features.reduce((obj, feature) => {
            return Object.assign(obj, feature.getDefaultColumnDef == null ? void 0 : feature.getDefaultColumnDef());
          }, {}),
          ...defaultColumn,
        };
      },
      getMemoOptions(options, "debugColumns", "_getDefaultColumnDef"),
    ),
    _getColumnDefs: () => table.options.columns,
    getAllColumns: memo(
      () => [table._getColumnDefs()],
      (columnDefs) => {
        const recurseColumns = (columnDefs2, parent, depth) => {
          if (depth === void 0) {
            depth = 0;
          }
          return columnDefs2.map((columnDef) => {
            const column = createColumn(table, columnDef, depth, parent);
            const groupingColumnDef = columnDef;
            column.columns = groupingColumnDef.columns
              ? recurseColumns(groupingColumnDef.columns, column, depth + 1)
              : [];
            return column;
          });
        };
        return recurseColumns(columnDefs);
      },
      getMemoOptions(options, "debugColumns", "getAllColumns"),
    ),
    getAllFlatColumns: memo(
      () => [table.getAllColumns()],
      (allColumns) => {
        return allColumns.flatMap((column) => {
          return column.getFlatColumns();
        });
      },
      getMemoOptions(options, "debugColumns", "getAllFlatColumns"),
    ),
    _getAllFlatColumnsById: memo(
      () => [table.getAllFlatColumns()],
      (flatColumns) => {
        return flatColumns.reduce((acc, column) => {
          acc[column.id] = column;
          return acc;
        }, {});
      },
      getMemoOptions(options, "debugColumns", "getAllFlatColumnsById"),
    ),
    getAllLeafColumns: memo(
      () => [table.getAllColumns(), table._getOrderColumnsFn()],
      (allColumns, orderColumns2) => {
        const leafColumns = allColumns.flatMap((column) => column.getLeafColumns());
        return orderColumns2(leafColumns);
      },
      getMemoOptions(options, "debugColumns", "getAllLeafColumns"),
    ),
    getColumn: (columnId) => {
      const column = table._getAllFlatColumnsById()[columnId];
      if (!column) {
        console.error(`[Table] Column with id '${columnId}' does not exist.`);
      }
      return column;
    },
  };
  Object.assign(table, coreInstance);
  for (let index = 0; index < table._features.length; index++) {
    const feature = table._features[index];
    feature == null || feature.createTable == null || feature.createTable(table);
  }
  return table;
}
function createCell(table, row, column, columnId) {
  const getRenderValue = () => {
    let _cell$getValue;
    return (_cell$getValue = cell.getValue()) != null ? _cell$getValue : table.options.renderFallbackValue;
  };
  const cell = {
    id: `${row.id}_${column.id}`,
    row,
    column,
    getValue: () => row.getValue(columnId),
    renderValue: getRenderValue,
    getContext: memo(
      () => [table, column, row, cell],
      (table2, column2, row2, cell2) => ({
        table: table2,
        column: column2,
        row: row2,
        cell: cell2,
        getValue: cell2.getValue,
        renderValue: cell2.renderValue,
      }),
      getMemoOptions(table.options, "debugCells", "cell.getContext"),
    ),
  };
  table._features.forEach((feature) => {
    feature.createCell == null || feature.createCell(cell, column, row, table);
  }, {});
  return cell;
}
const createRow = (table, id, original, rowIndex, depth, subRows, parentId) => {
  const row = {
    id,
    index: rowIndex,
    original,
    depth,
    parentId,
    _valuesCache: {},
    _uniqueValuesCache: {},
    getValue: (columnId) => {
      if (row._valuesCache.hasOwnProperty(columnId)) {
        return row._valuesCache[columnId];
      }
      const column = table.getColumn(columnId);
      if (!column?.accessorFn) {
        return void 0;
      }
      row._valuesCache[columnId] = column.accessorFn(row.original, rowIndex);
      return row._valuesCache[columnId];
    },
    getUniqueValues: (columnId) => {
      if (row._uniqueValuesCache.hasOwnProperty(columnId)) {
        return row._uniqueValuesCache[columnId];
      }
      const column = table.getColumn(columnId);
      if (!column?.accessorFn) {
        return void 0;
      }
      if (!column.columnDef.getUniqueValues) {
        row._uniqueValuesCache[columnId] = [row.getValue(columnId)];
        return row._uniqueValuesCache[columnId];
      }
      row._uniqueValuesCache[columnId] = column.columnDef.getUniqueValues(row.original, rowIndex);
      return row._uniqueValuesCache[columnId];
    },
    renderValue: (columnId) => {
      let _row$getValue;
      return (_row$getValue = row.getValue(columnId)) != null ? _row$getValue : table.options.renderFallbackValue;
    },
    subRows: subRows != null ? subRows : [],
    getLeafRows: () => flattenBy(row.subRows, (d) => d.subRows),
    getParentRow: () => (row.parentId ? table.getRow(row.parentId, true) : void 0),
    getParentRows: () => {
      const parentRows = [];
      let currentRow = row;
      while (true) {
        const parentRow = currentRow.getParentRow();
        if (!parentRow) break;
        parentRows.push(parentRow);
        currentRow = parentRow;
      }
      return parentRows.reverse();
    },
    getAllCells: memo(
      () => [table.getAllLeafColumns()],
      (leafColumns) => {
        return leafColumns.map((column) => {
          return createCell(table, row, column, column.id);
        });
      },
      getMemoOptions(table.options, "debugRows", "getAllCells"),
    ),
    _getAllCellsByColumnId: memo(
      () => [row.getAllCells()],
      (allCells) => {
        return allCells.reduce((acc, cell) => {
          acc[cell.column.id] = cell;
          return acc;
        }, {});
      },
      getMemoOptions(table.options, "debugRows", "getAllCellsByColumnId"),
    ),
  };
  for (let i = 0; i < table._features.length; i++) {
    const feature = table._features[i];
    feature == null || feature.createRow == null || feature.createRow(row, table);
  }
  return row;
};
function createColumnHelper() {
  return {
    accessor: (accessor, column) => {
      return typeof accessor === "function"
        ? {
            ...column,
            accessorFn: accessor,
          }
        : {
            ...column,
            accessorKey: accessor,
          };
    },
    display: (column) => column,
    group: (column) => column,
  };
}
function getCoreRowModel() {
  return (table) =>
    memo(
      () => [table.options.data],
      (data) => {
        const rowModel = {
          rows: [],
          flatRows: [],
          rowsById: {},
        };
        const accessRows = (originalRows, depth, parentRow) => {
          if (depth === void 0) {
            depth = 0;
          }
          const rows = [];
          for (let i = 0; i < originalRows.length; i++) {
            const row = createRow(
              table,
              table._getRowId(originalRows[i], i, parentRow),
              originalRows[i],
              i,
              depth,
              void 0,
              parentRow == null ? void 0 : parentRow.id,
            );
            rowModel.flatRows.push(row);
            rowModel.rowsById[row.id] = row;
            rows.push(row);
            if (table.options.getSubRows) {
              let _row$originalSubRows;
              row.originalSubRows = table.options.getSubRows(originalRows[i], i);
              if ((_row$originalSubRows = row.originalSubRows) != null && _row$originalSubRows.length) {
                row.subRows = accessRows(row.originalSubRows, depth + 1, row);
              }
            }
          }
          return rows;
        };
        rowModel.rows = accessRows(data);
        return rowModel;
      },
      getMemoOptions(table.options, "debugTable", "getRowModel", () => table._autoResetPageIndex()),
    );
}

// node_modules/@tanstack/react-table/build/lib/index.mjs
function flexRender(Comp, props) {
  return !Comp ? null : isReactComponent(Comp) ? /* @__PURE__ */ React.createElement(Comp, props) : Comp;
}
function isReactComponent(component) {
  return isClassComponent(component) || typeof component === "function" || isExoticComponent(component);
}
function isClassComponent(component) {
  return (
    typeof component === "function" &&
    (() => {
      const proto = Object.getPrototypeOf(component);
      return proto.prototype?.isReactComponent;
    })()
  );
}
function isExoticComponent(component) {
  return (
    typeof component === "object" &&
    typeof component.$$typeof === "symbol" &&
    ["react.memo", "react.forward_ref"].includes(component.$$typeof.description)
  );
}
function useReactTable(options) {
  const resolvedOptions = {
    state: {},
    // Dummy state
    onStateChange: () => {},
    // noop
    renderFallbackValue: null,
    ...options,
  };
  const [tableRef] = React.useState(() => ({
    current: createTable(resolvedOptions),
  }));
  const [state, setState] = React.useState(() => tableRef.current.initialState);
  tableRef.current.setOptions((prev) => ({
    ...prev,
    ...options,
    state: {
      ...state,
      ...options.state,
    },
    // Similarly, we'll maintain both our internal state and any user-provided
    // state.
    onStateChange: (updater) => {
      setState(updater);
      options.onStateChange == null || options.onStateChange(updater);
    },
  }));
  return tableRef.current;
}

// app/routes/_projects.$projectSlug.models.content.$slug.tsx
const import_lodash = __toESM(require_lodash(), 1);
const import_react11 = __toESM(require_react(), 1);

// app/components/content/content.sheet.tsx
const import_react4 = __toESM(require_react(), 1);

// app/components/core/side-sheet.tsx
const import_react2 = __toESM(require_react(), 1);
const import_jsx_dev_runtime = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/components/core/side-sheet.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/components/core/side-sheet.tsx",
  );
  import.meta.hot.lastModified = "1709204364029.91";
}
function SideSheet({ sheetState, title, onClose, children }) {
  const onCloseDialog = (isOpen) => {
    sheetState.setIsOpen(isOpen);
    onClose?.();
  };
  return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
    qe.Root,
    {
      show: sheetState.isOpen,
      as: import_react2.Fragment,
      children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
        _t,
        {
          as: "div",
          className: "relative z-10",
          onClose: onCloseDialog,
          children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
              qe.Child,
              {
                as: import_react2.Fragment,
                enter: "ease-in-out duration-500",
                enterFrom: "opacity-0",
                enterTo: "opacity-100",
                leave: "ease-in-out duration-500",
                leaveFrom: "opacity-100",
                leaveTo: "opacity-0",
                children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                  "div",
                  { className: "fixed inset-0 bg-black bg-opacity-25 transition-opacity" },
                  void 0,
                  false,
                  {
                    fileName: "app/components/core/side-sheet.tsx",
                    lineNumber: 37,
                    columnNumber: 11,
                  },
                  this,
                ),
              },
              void 0,
              false,
              {
                fileName: "app/components/core/side-sheet.tsx",
                lineNumber: 36,
                columnNumber: 9,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
              "div",
              {
                className: "fixed inset-0 overflow-hidden",
                children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                  "div",
                  {
                    className: "absolute inset-0 overflow-hidden",
                    children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                      "div",
                      {
                        className: "pointer-events-none fixed inset-y-0 right-0 flex max-w-full",
                        children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                          qe.Child,
                          {
                            as: import_react2.Fragment,
                            enter: "transform transition ease-in-out duration-500 sm:duration-700",
                            enterFrom: "translate-x-full",
                            enterTo: "translate-x-0",
                            leave: "transform transition ease-in-out duration-500 sm:duration-700",
                            leaveFrom: "translate-x-0",
                            leaveTo: "translate-x-full",
                            children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                              _t.Panel,
                              {
                                className: "pointer-events-auto relative flex",
                                children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                  "div",
                                  {
                                    className: "flex h-full flex-col overflow-y-scroll bg-white py-6",
                                    children: [
                                      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                        "div",
                                        {
                                          className: "px-4 sm:px-6 flex flex-row justify-between items-center",
                                          children: [
                                            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                              _t.Title,
                                              {
                                                className: "text-lg font-medium leading-6 text-gray-900",
                                                children: title,
                                              },
                                              void 0,
                                              false,
                                              {
                                                fileName: "app/components/core/side-sheet.tsx",
                                                lineNumber: 47,
                                                columnNumber: 23,
                                              },
                                              this,
                                            ),
                                            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                              "button",
                                              {
                                                type: "button",
                                                className: "outline-none",
                                                onClick: () => onCloseDialog(false),
                                                children: [
                                                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                                    "span",
                                                    {},
                                                    void 0,
                                                    false,
                                                    {
                                                      fileName: "app/components/core/side-sheet.tsx",
                                                      lineNumber: 52,
                                                      columnNumber: 25,
                                                    },
                                                    this,
                                                  ),
                                                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                                    "span",
                                                    { className: "sr-only", children: "Close panel" },
                                                    void 0,
                                                    false,
                                                    {
                                                      fileName: "app/components/core/side-sheet.tsx",
                                                      lineNumber: 53,
                                                      columnNumber: 25,
                                                    },
                                                    this,
                                                  ),
                                                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                                    HiXMark,
                                                    { className: "stroke-1", "aria-hidden": "true" },
                                                    void 0,
                                                    false,
                                                    {
                                                      fileName: "app/components/core/side-sheet.tsx",
                                                      lineNumber: 54,
                                                      columnNumber: 25,
                                                    },
                                                    this,
                                                  ),
                                                ],
                                              },
                                              void 0,
                                              true,
                                              {
                                                fileName: "app/components/core/side-sheet.tsx",
                                                lineNumber: 51,
                                                columnNumber: 23,
                                              },
                                              this,
                                            ),
                                          ],
                                        },
                                        void 0,
                                        true,
                                        {
                                          fileName: "app/components/core/side-sheet.tsx",
                                          lineNumber: 46,
                                          columnNumber: 21,
                                        },
                                        this,
                                      ),
                                      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                        "div",
                                        { className: "relative mt-6 flex-1 px-4 sm:px-6", children },
                                        void 0,
                                        false,
                                        {
                                          fileName: "app/components/core/side-sheet.tsx",
                                          lineNumber: 58,
                                          columnNumber: 21,
                                        },
                                        this,
                                      ),
                                    ],
                                  },
                                  void 0,
                                  true,
                                  {
                                    fileName: "app/components/core/side-sheet.tsx",
                                    lineNumber: 45,
                                    columnNumber: 19,
                                  },
                                  this,
                                ),
                              },
                              void 0,
                              false,
                              {
                                fileName: "app/components/core/side-sheet.tsx",
                                lineNumber: 44,
                                columnNumber: 17,
                              },
                              this,
                            ),
                          },
                          void 0,
                          false,
                          {
                            fileName: "app/components/core/side-sheet.tsx",
                            lineNumber: 43,
                            columnNumber: 15,
                          },
                          this,
                        ),
                      },
                      void 0,
                      false,
                      {
                        fileName: "app/components/core/side-sheet.tsx",
                        lineNumber: 42,
                        columnNumber: 13,
                      },
                      this,
                    ),
                  },
                  void 0,
                  false,
                  {
                    fileName: "app/components/core/side-sheet.tsx",
                    lineNumber: 41,
                    columnNumber: 11,
                  },
                  this,
                ),
              },
              void 0,
              false,
              {
                fileName: "app/components/core/side-sheet.tsx",
                lineNumber: 40,
                columnNumber: 9,
              },
              this,
            ),
          ],
        },
        void 0,
        true,
        {
          fileName: "app/components/core/side-sheet.tsx",
          lineNumber: 35,
          columnNumber: 7,
        },
        this,
      ),
    },
    void 0,
    false,
    {
      fileName: "app/components/core/side-sheet.tsx",
      lineNumber: 34,
      columnNumber: 10,
    },
    this,
  );
}
_c = SideSheet;
let _c;
$RefreshReg$(_c, "SideSheet");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;

// app/components/content/content.sheet.tsx
const import_jsx_dev_runtime2 = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/components/content/content.sheet.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
const _s = $RefreshSig$();
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/components/content/content.sheet.tsx",
  );
  import.meta.hot.lastModified = "1709203020622.9663";
}
function AddContentSheet({ model, children }) {
  let _a;
  let _b;
  _s();
  const { contentSheetState } = content_store_default((state) => state);
  const fetcher = useFetcher();
  const [values, setValues] = (0, import_react4.useState)(
    getValues(contentSheetState.action, model.fields, contentSheetState.row),
  );
  (0, import_react4.useEffect)(() => {
    if (contentSheetState.action === actions_constants_default.EDIT_CONTENT) {
      setValues(contentSheetState.row);
    }
  }, [contentSheetState.action, contentSheetState.row]);
  const [errors, setErrors] = (0, import_react4.useState)();
  const [formState, setFormState] = (0, import_react4.useState)({});
  (0, import_react4.useEffect)(() => {
    if (fetcher.state === "idle") {
      const response = fetcher.data;
      if (response) {
        if (response.success) {
          contentSheetState.setIsOpenAndAction(false, void 0);
          handleClose();
        } else {
          setErrors(response.data);
        }
      }
    }
    if (fetcher.state === "submitting" || fetcher.state === "loading") {
      setFormState((currentState) => {
        let _a2;
        return {
          ...currentState,
          [(_a2 = fetcher.formData) == null ? void 0 : _a2.get("action")]: {
            isLoading: true,
          },
        };
      });
    } else {
      setFormState({
        [actions_constants_default.ADD_CONTENT]: {
          isLoading: false,
        },
        [actions_constants_default.EDIT_CONTENT]: {
          isLoading: false,
        },
        [actions_constants_default.DELETE_CONTENT]: {
          isLoading: false,
        },
      });
    }
  }, [fetcher]);
  const handleClose = () => {
    setValues({});
    setErrors(void 0);
  };
  return /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
    SideSheet,
    {
      sheetState: contentSheetState,
      title: "Aggiungi un elemento",
      onClose: handleClose,
      children: [
        /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
          fetcher.Form,
          {
            method: "POST",
            className: "flex flex-col justify-between flex-1 h-full",
            children: [
              /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                "input",
                { type: "hidden", name: "action", value: contentSheetState.action },
                void 0,
                false,
                {
                  fileName: "app/components/content/content.sheet.tsx",
                  lineNumber: 86,
                  columnNumber: 9,
                },
                this,
              ),
              contentSheetState.row &&
                /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                  "input",
                  { type: "hidden", name: "id", value: contentSheetState.row.id },
                  void 0,
                  false,
                  {
                    fileName: "app/components/content/content.sheet.tsx",
                    lineNumber: 88,
                    columnNumber: 35,
                  },
                  this,
                ),
              /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                "div",
                {
                  className: "grid grid-cols-2 gap-x-4 gap-y-4 w-528",
                  children: [
                    (_a = model == null ? void 0 : model.fields) == null
                      ? void 0
                      : _a.map((field) =>
                          /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                            FieldSwitch,
                            {
                              field,
                              values,
                              setValues,
                              relation: field.relation,
                              error: errors == null ? void 0 : errors[field.physical_name],
                            },
                            field.id,
                            false,
                            {
                              fileName: "app/components/content/content.sheet.tsx",
                              lineNumber: 91,
                              columnNumber: 40,
                            },
                            this,
                          ),
                        ),
                    /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                      "div",
                      {
                        className: "col-span-2",
                        children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                          inputMessage_default,
                          { type: "error", error: errors == null ? void 0 : errors.generic },
                          void 0,
                          false,
                          {
                            fileName: "app/components/content/content.sheet.tsx",
                            lineNumber: 94,
                            columnNumber: 13,
                          },
                          this,
                        ),
                      },
                      void 0,
                      false,
                      {
                        fileName: "app/components/content/content.sheet.tsx",
                        lineNumber: 93,
                        columnNumber: 11,
                      },
                      this,
                    ),
                  ],
                },
                void 0,
                true,
                {
                  fileName: "app/components/content/content.sheet.tsx",
                  lineNumber: 90,
                  columnNumber: 9,
                },
                this,
              ),
              /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                "div",
                {
                  className: "flex flex-row space-x-4",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                      Button,
                      { className: "w-full", variant: "secondary", children: "Annulla" },
                      void 0,
                      false,
                      {
                        fileName: "app/components/content/content.sheet.tsx",
                        lineNumber: 99,
                        columnNumber: 11,
                      },
                      this,
                    ),
                    /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                      Button,
                      {
                        className: "w-full",
                        type: "submit",
                        loading:
                          contentSheetState.action &&
                          ((_b = formState[contentSheetState.action]) == null ? void 0 : _b.isLoading),
                        children: "Salva",
                      },
                      void 0,
                      false,
                      {
                        fileName: "app/components/content/content.sheet.tsx",
                        lineNumber: 102,
                        columnNumber: 11,
                      },
                      this,
                    ),
                  ],
                },
                void 0,
                true,
                {
                  fileName: "app/components/content/content.sheet.tsx",
                  lineNumber: 98,
                  columnNumber: 9,
                },
                this,
              ),
            ],
          },
          void 0,
          true,
          {
            fileName: "app/components/content/content.sheet.tsx",
            lineNumber: 85,
            columnNumber: 7,
          },
          this,
        ),
        children,
      ],
    },
    void 0,
    true,
    {
      fileName: "app/components/content/content.sheet.tsx",
      lineNumber: 84,
      columnNumber: 10,
    },
    this,
  );
}
_s(AddContentSheet, "KXU0MHw0n2zYdWnUKMVA0tvS6d4=", false, () => [content_store_default, useFetcher]);
_c2 = AddContentSheet;
const getValues = (action, fields, row) => {
  if (action !== actions_constants_default.EDIT_CONTENT) return {};
  if (!fields || !row) return {};
  const values = {};
  fields.forEach(
    (field) =>
      (values[field.physical_name] =
        action === actions_constants_default.EDIT_CONTENT && !!row ? row[field.physical_name] : ""),
  );
  return values;
};
let _c2;
$RefreshReg$(_c2, "AddContentSheet");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;

// app/components/content/richText/richTextDialog.tsx
const import_react7 = __toESM(require_react(), 1);

// app/components/core/wysiwyg.tsx
const import_lexical = __toESM(require_Lexical(), 1);
const import_LexicalComposer = __toESM(require_LexicalComposer(), 1);
const import_LexicalRichTextPlugin = __toESM(require_LexicalRichTextPlugin(), 1);
const import_LexicalContentEditable = __toESM(require_LexicalContentEditable(), 1);
const import_LexicalHistoryPlugin = __toESM(require_LexicalHistoryPlugin(), 1);
const import_LexicalErrorBoundary = __toESM(require_LexicalErrorBoundary(), 1);
const import_LexicalComposerContext = __toESM(require_LexicalComposerContext(), 1);
const import_rich_text = __toESM(require_LexicalRichText(), 1);
const import_selection = __toESM(require_LexicalSelection(), 1);
const import_LexicalListPlugin = __toESM(require_LexicalListPlugin(), 1);
const import_list = __toESM(require_LexicalList(), 1);
const import_react5 = __toESM(require_react(), 1);
const import_react_dom = __toESM(require_react_dom(), 1);

// node_modules/@floating-ui/utils/dist/floating-ui.utils.mjs
const min2 = Math.min;
const max2 = Math.max;
const round = Math.round;
const createCoords = (v) => ({
  x: v,
  y: v,
});
function getSide(placement) {
  return placement.split("-")[0];
}
function getAlignment(placement) {
  return placement.split("-")[1];
}
function getOppositeAxis(axis) {
  return axis === "x" ? "y" : "x";
}
function getAxisLength(axis) {
  return axis === "y" ? "height" : "width";
}
function getSideAxis(placement) {
  return ["top", "bottom"].includes(getSide(placement)) ? "y" : "x";
}
function getAlignmentAxis(placement) {
  return getOppositeAxis(getSideAxis(placement));
}
function rectToClientRect(rect) {
  return {
    ...rect,
    top: rect.y,
    left: rect.x,
    right: rect.x + rect.width,
    bottom: rect.y + rect.height,
  };
}

// node_modules/@floating-ui/core/dist/floating-ui.core.mjs
function computeCoordsFromPlacement(_ref, placement, rtl) {
  const { reference, floating } = _ref;
  const sideAxis = getSideAxis(placement);
  const alignmentAxis = getAlignmentAxis(placement);
  const alignLength = getAxisLength(alignmentAxis);
  const side = getSide(placement);
  const isVertical = sideAxis === "y";
  const commonX = reference.x + reference.width / 2 - floating.width / 2;
  const commonY = reference.y + reference.height / 2 - floating.height / 2;
  const commonAlign = reference[alignLength] / 2 - floating[alignLength] / 2;
  let coords;
  switch (side) {
    case "top":
      coords = {
        x: commonX,
        y: reference.y - floating.height,
      };
      break;
    case "bottom":
      coords = {
        x: commonX,
        y: reference.y + reference.height,
      };
      break;
    case "right":
      coords = {
        x: reference.x + reference.width,
        y: commonY,
      };
      break;
    case "left":
      coords = {
        x: reference.x - floating.width,
        y: commonY,
      };
      break;
    default:
      coords = {
        x: reference.x,
        y: reference.y,
      };
  }
  switch (getAlignment(placement)) {
    case "start":
      coords[alignmentAxis] -= commonAlign * (rtl && isVertical ? -1 : 1);
      break;
    case "end":
      coords[alignmentAxis] += commonAlign * (rtl && isVertical ? -1 : 1);
      break;
  }
  return coords;
}
const computePosition = async (reference, floating, config) => {
  const { placement = "bottom", strategy = "absolute", middleware = [], platform: platform2 } = config;
  const validMiddleware = middleware.filter(Boolean);
  const rtl = await (platform2.isRTL == null ? void 0 : platform2.isRTL(floating));
  let rects = await platform2.getElementRects({
    reference,
    floating,
    strategy,
  });
  let { x, y } = computeCoordsFromPlacement(rects, placement, rtl);
  let statefulPlacement = placement;
  let middlewareData = {};
  let resetCount = 0;
  for (let i = 0; i < validMiddleware.length; i++) {
    const { name, fn } = validMiddleware[i];
    const {
      x: nextX,
      y: nextY,
      data,
      reset,
    } = await fn({
      x,
      y,
      initialPlacement: placement,
      placement: statefulPlacement,
      strategy,
      middlewareData,
      rects,
      platform: platform2,
      elements: {
        reference,
        floating,
      },
    });
    x = nextX != null ? nextX : x;
    y = nextY != null ? nextY : y;
    middlewareData = {
      ...middlewareData,
      [name]: {
        ...middlewareData[name],
        ...data,
      },
    };
    if (reset && resetCount <= 50) {
      resetCount++;
      if (typeof reset === "object") {
        if (reset.placement) {
          statefulPlacement = reset.placement;
        }
        if (reset.rects) {
          rects =
            reset.rects === true
              ? await platform2.getElementRects({
                  reference,
                  floating,
                  strategy,
                })
              : reset.rects;
        }
        ({ x, y } = computeCoordsFromPlacement(rects, statefulPlacement, rtl));
      }
      i = -1;
    }
  }
  return {
    x,
    y,
    placement: statefulPlacement,
    strategy,
    middlewareData,
  };
};

// node_modules/@floating-ui/utils/dist/floating-ui.utils.dom.mjs
function getNodeName(node) {
  if (isNode(node)) {
    return (node.nodeName || "").toLowerCase();
  }
  return "#document";
}
function getWindow(node) {
  let _node$ownerDocument;
  return (
    (node == null || (_node$ownerDocument = node.ownerDocument) == null ? void 0 : _node$ownerDocument.defaultView) ||
    window
  );
}
function getDocumentElement(node) {
  let _ref;
  return (_ref = (isNode(node) ? node.ownerDocument : node.document) || window.document) == null
    ? void 0
    : _ref.documentElement;
}
function isNode(value) {
  return value instanceof Node || value instanceof getWindow(value).Node;
}
function isElement(value) {
  return value instanceof Element || value instanceof getWindow(value).Element;
}
function isHTMLElement(value) {
  return value instanceof HTMLElement || value instanceof getWindow(value).HTMLElement;
}
function isShadowRoot(value) {
  if (typeof ShadowRoot === "undefined") {
    return false;
  }
  return value instanceof ShadowRoot || value instanceof getWindow(value).ShadowRoot;
}
function isOverflowElement(element) {
  const { overflow, overflowX, overflowY, display } = getComputedStyle2(element);
  return (
    /auto|scroll|overlay|hidden|clip/.test(overflow + overflowY + overflowX) &&
    !["inline", "contents"].includes(display)
  );
}
function isTableElement(element) {
  return ["table", "td", "th"].includes(getNodeName(element));
}
function isContainingBlock(element) {
  const webkit = isWebKit();
  const css = getComputedStyle2(element);
  return (
    css.transform !== "none" ||
    css.perspective !== "none" ||
    (css.containerType ? css.containerType !== "normal" : false) ||
    (!webkit && (css.backdropFilter ? css.backdropFilter !== "none" : false)) ||
    (!webkit && (css.filter ? css.filter !== "none" : false)) ||
    ["transform", "perspective", "filter"].some((value) => (css.willChange || "").includes(value)) ||
    ["paint", "layout", "strict", "content"].some((value) => (css.contain || "").includes(value))
  );
}
function getContainingBlock(element) {
  let currentNode = getParentNode(element);
  while (isHTMLElement(currentNode) && !isLastTraversableNode(currentNode)) {
    if (isContainingBlock(currentNode)) {
      return currentNode;
    }
    currentNode = getParentNode(currentNode);
  }
  return null;
}
function isWebKit() {
  if (typeof CSS === "undefined" || !CSS.supports) return false;
  return CSS.supports("-webkit-backdrop-filter", "none");
}
function isLastTraversableNode(node) {
  return ["html", "body", "#document"].includes(getNodeName(node));
}
function getComputedStyle2(element) {
  return getWindow(element).getComputedStyle(element);
}
function getNodeScroll(element) {
  if (isElement(element)) {
    return {
      scrollLeft: element.scrollLeft,
      scrollTop: element.scrollTop,
    };
  }
  return {
    scrollLeft: element.pageXOffset,
    scrollTop: element.pageYOffset,
  };
}
function getParentNode(node) {
  if (getNodeName(node) === "html") {
    return node;
  }
  const result =
    // Step into the shadow DOM of the parent of a slotted node.
    node.assignedSlot || // DOM Element detected.
    node.parentNode || // ShadowRoot detected.
    (isShadowRoot(node) && node.host) || // Fallback.
    getDocumentElement(node);
  return isShadowRoot(result) ? result.host : result;
}
function getNearestOverflowAncestor(node) {
  const parentNode = getParentNode(node);
  if (isLastTraversableNode(parentNode)) {
    return node.ownerDocument ? node.ownerDocument.body : node.body;
  }
  if (isHTMLElement(parentNode) && isOverflowElement(parentNode)) {
    return parentNode;
  }
  return getNearestOverflowAncestor(parentNode);
}
function getOverflowAncestors(node, list, traverseIframes) {
  let _node$ownerDocument2;
  if (list === void 0) {
    list = [];
  }
  if (traverseIframes === void 0) {
    traverseIframes = true;
  }
  const scrollableAncestor = getNearestOverflowAncestor(node);
  const isBody =
    scrollableAncestor === ((_node$ownerDocument2 = node.ownerDocument) == null ? void 0 : _node$ownerDocument2.body);
  const win = getWindow(scrollableAncestor);
  if (isBody) {
    return list.concat(
      win,
      win.visualViewport || [],
      isOverflowElement(scrollableAncestor) ? scrollableAncestor : [],
      win.frameElement && traverseIframes ? getOverflowAncestors(win.frameElement) : [],
    );
  }
  return list.concat(scrollableAncestor, getOverflowAncestors(scrollableAncestor, [], traverseIframes));
}

// node_modules/@floating-ui/dom/dist/floating-ui.dom.mjs
function getCssDimensions(element) {
  const css = getComputedStyle2(element);
  let width = Number.parseFloat(css.width) || 0;
  let height = Number.parseFloat(css.height) || 0;
  const hasOffset = isHTMLElement(element);
  const offsetWidth = hasOffset ? element.offsetWidth : width;
  const offsetHeight = hasOffset ? element.offsetHeight : height;
  const shouldFallback = round(width) !== offsetWidth || round(height) !== offsetHeight;
  if (shouldFallback) {
    width = offsetWidth;
    height = offsetHeight;
  }
  return {
    width,
    height,
    $: shouldFallback,
  };
}
function unwrapElement(element) {
  return !isElement(element) ? element.contextElement : element;
}
function getScale(element) {
  const domElement = unwrapElement(element);
  if (!isHTMLElement(domElement)) {
    return createCoords(1);
  }
  const rect = domElement.getBoundingClientRect();
  const { width, height, $ } = getCssDimensions(domElement);
  let x = ($ ? round(rect.width) : rect.width) / width;
  let y = ($ ? round(rect.height) : rect.height) / height;
  if (!x || !Number.isFinite(x)) {
    x = 1;
  }
  if (!y || !Number.isFinite(y)) {
    y = 1;
  }
  return {
    x,
    y,
  };
}
const noOffsets = /* @__PURE__ */ createCoords(0);
function getVisualOffsets(element) {
  const win = getWindow(element);
  if (!isWebKit() || !win.visualViewport) {
    return noOffsets;
  }
  return {
    x: win.visualViewport.offsetLeft,
    y: win.visualViewport.offsetTop,
  };
}
function shouldAddVisualOffsets(element, isFixed, floatingOffsetParent) {
  if (isFixed === void 0) {
    isFixed = false;
  }
  if (!floatingOffsetParent || (isFixed && floatingOffsetParent !== getWindow(element))) {
    return false;
  }
  return isFixed;
}
function getBoundingClientRect(element, includeScale, isFixedStrategy, offsetParent) {
  if (includeScale === void 0) {
    includeScale = false;
  }
  if (isFixedStrategy === void 0) {
    isFixedStrategy = false;
  }
  const clientRect = element.getBoundingClientRect();
  const domElement = unwrapElement(element);
  let scale = createCoords(1);
  if (includeScale) {
    if (offsetParent) {
      if (isElement(offsetParent)) {
        scale = getScale(offsetParent);
      }
    } else {
      scale = getScale(element);
    }
  }
  const visualOffsets = shouldAddVisualOffsets(domElement, isFixedStrategy, offsetParent)
    ? getVisualOffsets(domElement)
    : createCoords(0);
  let x = (clientRect.left + visualOffsets.x) / scale.x;
  let y = (clientRect.top + visualOffsets.y) / scale.y;
  let width = clientRect.width / scale.x;
  let height = clientRect.height / scale.y;
  if (domElement) {
    const win = getWindow(domElement);
    const offsetWin = offsetParent && isElement(offsetParent) ? getWindow(offsetParent) : offsetParent;
    let currentWin = win;
    let currentIFrame = currentWin.frameElement;
    while (currentIFrame && offsetParent && offsetWin !== currentWin) {
      const iframeScale = getScale(currentIFrame);
      const iframeRect = currentIFrame.getBoundingClientRect();
      const css = getComputedStyle2(currentIFrame);
      const left = iframeRect.left + (currentIFrame.clientLeft + Number.parseFloat(css.paddingLeft)) * iframeScale.x;
      const top = iframeRect.top + (currentIFrame.clientTop + Number.parseFloat(css.paddingTop)) * iframeScale.y;
      x *= iframeScale.x;
      y *= iframeScale.y;
      width *= iframeScale.x;
      height *= iframeScale.y;
      x += left;
      y += top;
      currentWin = getWindow(currentIFrame);
      currentIFrame = currentWin.frameElement;
    }
  }
  return rectToClientRect({
    width,
    height,
    x,
    y,
  });
}
const topLayerSelectors = [":popover-open", ":modal"];
function isTopLayer(floating) {
  return topLayerSelectors.some((selector) => {
    try {
      return floating.matches(selector);
    } catch (e) {
      return false;
    }
  });
}
function convertOffsetParentRelativeRectToViewportRelativeRect(_ref) {
  const { elements, rect, offsetParent, strategy } = _ref;
  const isFixed = strategy === "fixed";
  const documentElement = getDocumentElement(offsetParent);
  const topLayer = elements ? isTopLayer(elements.floating) : false;
  if (offsetParent === documentElement || (topLayer && isFixed)) {
    return rect;
  }
  let scroll = {
    scrollLeft: 0,
    scrollTop: 0,
  };
  let scale = createCoords(1);
  const offsets = createCoords(0);
  const isOffsetParentAnElement = isHTMLElement(offsetParent);
  if (isOffsetParentAnElement || (!isOffsetParentAnElement && !isFixed)) {
    if (getNodeName(offsetParent) !== "body" || isOverflowElement(documentElement)) {
      scroll = getNodeScroll(offsetParent);
    }
    if (isHTMLElement(offsetParent)) {
      const offsetRect = getBoundingClientRect(offsetParent);
      scale = getScale(offsetParent);
      offsets.x = offsetRect.x + offsetParent.clientLeft;
      offsets.y = offsetRect.y + offsetParent.clientTop;
    }
  }
  return {
    width: rect.width * scale.x,
    height: rect.height * scale.y,
    x: rect.x * scale.x - scroll.scrollLeft * scale.x + offsets.x,
    y: rect.y * scale.y - scroll.scrollTop * scale.y + offsets.y,
  };
}
function getClientRects(element) {
  return Array.from(element.getClientRects());
}
function getWindowScrollBarX(element) {
  return getBoundingClientRect(getDocumentElement(element)).left + getNodeScroll(element).scrollLeft;
}
function getDocumentRect(element) {
  const html = getDocumentElement(element);
  const scroll = getNodeScroll(element);
  const body = element.ownerDocument.body;
  const width = max2(html.scrollWidth, html.clientWidth, body.scrollWidth, body.clientWidth);
  const height = max2(html.scrollHeight, html.clientHeight, body.scrollHeight, body.clientHeight);
  let x = -scroll.scrollLeft + getWindowScrollBarX(element);
  const y = -scroll.scrollTop;
  if (getComputedStyle2(body).direction === "rtl") {
    x += max2(html.clientWidth, body.clientWidth) - width;
  }
  return {
    width,
    height,
    x,
    y,
  };
}
function getViewportRect(element, strategy) {
  const win = getWindow(element);
  const html = getDocumentElement(element);
  const visualViewport = win.visualViewport;
  let width = html.clientWidth;
  let height = html.clientHeight;
  let x = 0;
  let y = 0;
  if (visualViewport) {
    width = visualViewport.width;
    height = visualViewport.height;
    const visualViewportBased = isWebKit();
    if (!visualViewportBased || (visualViewportBased && strategy === "fixed")) {
      x = visualViewport.offsetLeft;
      y = visualViewport.offsetTop;
    }
  }
  return {
    width,
    height,
    x,
    y,
  };
}
function getInnerBoundingClientRect(element, strategy) {
  const clientRect = getBoundingClientRect(element, true, strategy === "fixed");
  const top = clientRect.top + element.clientTop;
  const left = clientRect.left + element.clientLeft;
  const scale = isHTMLElement(element) ? getScale(element) : createCoords(1);
  const width = element.clientWidth * scale.x;
  const height = element.clientHeight * scale.y;
  const x = left * scale.x;
  const y = top * scale.y;
  return {
    width,
    height,
    x,
    y,
  };
}
function getClientRectFromClippingAncestor(element, clippingAncestor, strategy) {
  let rect;
  if (clippingAncestor === "viewport") {
    rect = getViewportRect(element, strategy);
  } else if (clippingAncestor === "document") {
    rect = getDocumentRect(getDocumentElement(element));
  } else if (isElement(clippingAncestor)) {
    rect = getInnerBoundingClientRect(clippingAncestor, strategy);
  } else {
    const visualOffsets = getVisualOffsets(element);
    rect = {
      ...clippingAncestor,
      x: clippingAncestor.x - visualOffsets.x,
      y: clippingAncestor.y - visualOffsets.y,
    };
  }
  return rectToClientRect(rect);
}
function hasFixedPositionAncestor(element, stopNode) {
  const parentNode = getParentNode(element);
  if (parentNode === stopNode || !isElement(parentNode) || isLastTraversableNode(parentNode)) {
    return false;
  }
  return getComputedStyle2(parentNode).position === "fixed" || hasFixedPositionAncestor(parentNode, stopNode);
}
function getClippingElementAncestors(element, cache) {
  const cachedResult = cache.get(element);
  if (cachedResult) {
    return cachedResult;
  }
  let result = getOverflowAncestors(element, [], false).filter((el) => isElement(el) && getNodeName(el) !== "body");
  let currentContainingBlockComputedStyle = null;
  const elementIsFixed = getComputedStyle2(element).position === "fixed";
  let currentNode = elementIsFixed ? getParentNode(element) : element;
  while (isElement(currentNode) && !isLastTraversableNode(currentNode)) {
    const computedStyle = getComputedStyle2(currentNode);
    const currentNodeIsContaining = isContainingBlock(currentNode);
    if (!currentNodeIsContaining && computedStyle.position === "fixed") {
      currentContainingBlockComputedStyle = null;
    }
    const shouldDropCurrentNode = elementIsFixed
      ? !currentNodeIsContaining && !currentContainingBlockComputedStyle
      : (!currentNodeIsContaining &&
          computedStyle.position === "static" &&
          !!currentContainingBlockComputedStyle &&
          ["absolute", "fixed"].includes(currentContainingBlockComputedStyle.position)) ||
        (isOverflowElement(currentNode) && !currentNodeIsContaining && hasFixedPositionAncestor(element, currentNode));
    if (shouldDropCurrentNode) {
      result = result.filter((ancestor) => ancestor !== currentNode);
    } else {
      currentContainingBlockComputedStyle = computedStyle;
    }
    currentNode = getParentNode(currentNode);
  }
  cache.set(element, result);
  return result;
}
function getClippingRect(_ref) {
  const { element, boundary, rootBoundary, strategy } = _ref;
  const elementClippingAncestors =
    boundary === "clippingAncestors" ? getClippingElementAncestors(element, this._c) : [].concat(boundary);
  const clippingAncestors = [...elementClippingAncestors, rootBoundary];
  const firstClippingAncestor = clippingAncestors[0];
  const clippingRect = clippingAncestors.reduce(
    (accRect, clippingAncestor) => {
      const rect = getClientRectFromClippingAncestor(element, clippingAncestor, strategy);
      accRect.top = max2(rect.top, accRect.top);
      accRect.right = min2(rect.right, accRect.right);
      accRect.bottom = min2(rect.bottom, accRect.bottom);
      accRect.left = max2(rect.left, accRect.left);
      return accRect;
    },
    getClientRectFromClippingAncestor(element, firstClippingAncestor, strategy),
  );
  return {
    width: clippingRect.right - clippingRect.left,
    height: clippingRect.bottom - clippingRect.top,
    x: clippingRect.left,
    y: clippingRect.top,
  };
}
function getDimensions(element) {
  const { width, height } = getCssDimensions(element);
  return {
    width,
    height,
  };
}
function getRectRelativeToOffsetParent(element, offsetParent, strategy) {
  const isOffsetParentAnElement = isHTMLElement(offsetParent);
  const documentElement = getDocumentElement(offsetParent);
  const isFixed = strategy === "fixed";
  const rect = getBoundingClientRect(element, true, isFixed, offsetParent);
  let scroll = {
    scrollLeft: 0,
    scrollTop: 0,
  };
  const offsets = createCoords(0);
  if (isOffsetParentAnElement || (!isOffsetParentAnElement && !isFixed)) {
    if (getNodeName(offsetParent) !== "body" || isOverflowElement(documentElement)) {
      scroll = getNodeScroll(offsetParent);
    }
    if (isOffsetParentAnElement) {
      const offsetRect = getBoundingClientRect(offsetParent, true, isFixed, offsetParent);
      offsets.x = offsetRect.x + offsetParent.clientLeft;
      offsets.y = offsetRect.y + offsetParent.clientTop;
    } else if (documentElement) {
      offsets.x = getWindowScrollBarX(documentElement);
    }
  }
  const x = rect.left + scroll.scrollLeft - offsets.x;
  const y = rect.top + scroll.scrollTop - offsets.y;
  return {
    x,
    y,
    width: rect.width,
    height: rect.height,
  };
}
function getTrueOffsetParent(element, polyfill) {
  if (!isHTMLElement(element) || getComputedStyle2(element).position === "fixed") {
    return null;
  }
  if (polyfill) {
    return polyfill(element);
  }
  return element.offsetParent;
}
function getOffsetParent(element, polyfill) {
  const window2 = getWindow(element);
  if (!isHTMLElement(element) || isTopLayer(element)) {
    return window2;
  }
  let offsetParent = getTrueOffsetParent(element, polyfill);
  while (offsetParent && isTableElement(offsetParent) && getComputedStyle2(offsetParent).position === "static") {
    offsetParent = getTrueOffsetParent(offsetParent, polyfill);
  }
  if (
    offsetParent &&
    (getNodeName(offsetParent) === "html" ||
      (getNodeName(offsetParent) === "body" &&
        getComputedStyle2(offsetParent).position === "static" &&
        !isContainingBlock(offsetParent)))
  ) {
    return window2;
  }
  return offsetParent || getContainingBlock(element) || window2;
}
const getElementRects = async function (data) {
  const getOffsetParentFn = this.getOffsetParent || getOffsetParent;
  const getDimensionsFn = this.getDimensions;
  return {
    reference: getRectRelativeToOffsetParent(data.reference, await getOffsetParentFn(data.floating), data.strategy),
    floating: {
      x: 0,
      y: 0,
      ...(await getDimensionsFn(data.floating)),
    },
  };
};
function isRTL(element) {
  return getComputedStyle2(element).direction === "rtl";
}
const platform = {
  convertOffsetParentRelativeRectToViewportRelativeRect,
  getDocumentElement,
  getClippingRect,
  getOffsetParent,
  getElementRects,
  getClientRects,
  getDimensions,
  getScale,
  isElement,
  isRTL,
};
const computePosition2 = (reference, floating, options) => {
  const cache = /* @__PURE__ */ new Map();
  const mergedOptions = {
    platform,
    ...options,
  };
  const platformWithCache = {
    ...mergedOptions.platform,
    _c: cache,
  };
  return computePosition(reference, floating, {
    ...mergedOptions,
    platform: platformWithCache,
  });
};

// app/components/core/wysiwyg.tsx
const import_jsx_dev_runtime3 = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/components/core/wysiwyg.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
const _s2 = $RefreshSig$();
const _s22 = $RefreshSig$();
const _s3 = $RefreshSig$();
const _s4 = $RefreshSig$();
const _s5 = $RefreshSig$();
const _s6 = $RefreshSig$();
const _s7 = $RefreshSig$();
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/components/core/wysiwyg.tsx",
  );
  import.meta.hot.lastModified = "1709203020624.4521";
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
function onError(error) {
  console.error(error);
}
function HeadingToolbarPlugin() {
  _s2();
  const [editor] = import_LexicalComposerContext.default.useLexicalComposerContext();
  const headingTags = ["h1", "h2", "h3"];
  const onClick = (tag) => {
    editor.update(() => {
      const selection = import_lexical.default.$getSelection();
      if (import_lexical.default.$isRangeSelection(selection)) {
        import_selection.default.$setBlocksType(selection, () => import_rich_text.default.$createHeadingNode(tag));
      }
    });
  };
  return /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
    import_jsx_dev_runtime3.Fragment,
    {
      children: headingTags.map((tag) => {
        return /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
          "button",
          { type: "button", onClick: () => onClick(tag), className: "w-8 h-8 text-sm uppercase", children: tag },
          tag,
          false,
          {
            fileName: "app/components/core/wysiwyg.tsx",
            lineNumber: 75,
            columnNumber: 14,
          },
          this,
        );
      }),
    },
    void 0,
    false,
    {
      fileName: "app/components/core/wysiwyg.tsx",
      lineNumber: 73,
      columnNumber: 10,
    },
    this,
  );
}
_s2(HeadingToolbarPlugin, "MUJTZ3t3NKyXWeKoJUbyWHO70Z4=", false, () => [
  import_LexicalComposerContext.default.useLexicalComposerContext,
]);
_c3 = HeadingToolbarPlugin;
function ListToolbarPlugin() {
  _s22();
  const [editor] = import_LexicalComposerContext.default.useLexicalComposerContext();
  const listTags = ["ol", "ul"];
  const onClick = (tag) => {
    editor.update(() => {
      if (tag === "ol") {
        editor.dispatchCommand(import_list.default.INSERT_ORDERED_LIST_COMMAND, void 0);
        return;
      }
      editor.dispatchCommand(import_list.default.INSERT_UNORDERED_LIST_COMMAND, void 0);
    });
  };
  return /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
    import_jsx_dev_runtime3.Fragment,
    {
      children: listTags.map((tag) => {
        return /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
          "button",
          { type: "button", onClick: () => onClick(tag), className: "w-8 h-8 text-sm uppercase", children: tag },
          tag,
          false,
          {
            fileName: "app/components/core/wysiwyg.tsx",
            lineNumber: 100,
            columnNumber: 14,
          },
          this,
        );
      }),
    },
    void 0,
    false,
    {
      fileName: "app/components/core/wysiwyg.tsx",
      lineNumber: 98,
      columnNumber: 10,
    },
    this,
  );
}
_s22(ListToolbarPlugin, "MUJTZ3t3NKyXWeKoJUbyWHO70Z4=", false, () => [
  import_LexicalComposerContext.default.useLexicalComposerContext,
]);
_c22 = ListToolbarPlugin;
function OnChangePlugin({ onChange }) {
  _s3();
  const [editor] = import_LexicalComposerContext.default.useLexicalComposerContext();
  (0, import_react5.useEffect)(() => {
    return editor.registerUpdateListener(({ editorState }) => {
      onChange(editorState);
    });
  }, [editor, onChange]);
  return null;
}
_s3(OnChangePlugin, "mCqe7sh4aC9mLBXPHfG3d/PNTaQ=", false, () => [
  import_LexicalComposerContext.default.useLexicalComposerContext,
]);
_c32 = OnChangePlugin;
function usePointerInteractions() {
  _s4();
  const [isPointerDown, setIsPointerDown] = (0, import_react5.useState)(false);
  const [isPointerReleased, setIsPointerReleased] = (0, import_react5.useState)(true);
  (0, import_react5.useEffect)(() => {
    const handlePointerUp = () => {
      setIsPointerDown(false);
      setIsPointerReleased(true);
      document.removeEventListener("pointerup", handlePointerUp);
    };
    const handlePointerDown = () => {
      setIsPointerDown(true);
      setIsPointerReleased(false);
      document.addEventListener("pointerup", handlePointerUp);
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, []);
  return {
    isPointerDown,
    isPointerReleased,
  };
}
_s4(usePointerInteractions, "ffpdBnCpNmjNqTE3k9dgPTjrpiU=");
const FloatingMenu = _s5(
  (0, import_react5.forwardRef)(
    (_c4 = _s5(function FloatingMenu2(props, ref) {
      _s5();
      const { editor, coords } = props;
      const shouldShow = coords !== void 0;
      const [state, setState] = (0, import_react5.useState)({
        isBold: false,
        isCode: false,
        isItalic: false,
        isStrikethrough: false,
        isUnderline: false,
      });
      (0, import_react5.useEffect)(() => {
        const unregisterListener = editor.registerUpdateListener(({ editorState }) => {
          editorState.read(() => {
            const selection = import_lexical.default.$getSelection();
            if (!import_lexical.default.$isRangeSelection(selection)) return;
            setState({
              isBold: selection.hasFormat("bold"),
              isCode: selection.hasFormat("code"),
              isItalic: selection.hasFormat("italic"),
              isStrikethrough: selection.hasFormat("strikethrough"),
              isUnderline: selection.hasFormat("underline"),
            });
          });
        });
        return unregisterListener;
      }, [editor]);
      return /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
        "div",
        {
          ref,
          className:
            "z-10 flex items-center justify-between gap-1 p-1 bg-white border rounded-md bg-slate-100 border-gray-84",
          "aria-hidden": !shouldShow,
          style: {
            position: "absolute",
            top: coords == null ? void 0 : coords.y,
            left: coords == null ? void 0 : coords.x,
            visibility: shouldShow ? "visible" : "hidden",
            opacity: shouldShow ? 1 : 0,
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
              HeadingToolbarPlugin,
              {},
              void 0,
              false,
              {
                fileName: "app/components/core/wysiwyg.tsx",
                lineNumber: 195,
                columnNumber: 7,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
              ListToolbarPlugin,
              {},
              void 0,
              false,
              {
                fileName: "app/components/core/wysiwyg.tsx",
                lineNumber: 196,
                columnNumber: 7,
              },
              this,
            ),
          ],
        },
        void 0,
        true,
        {
          fileName: "app/components/core/wysiwyg.tsx",
          lineNumber: 188,
          columnNumber: 10,
        },
        this,
      );
    }, "A64Ddl/Lr8vj6QX6w59gjNPv7ng=")),
  ),
  "A64Ddl/Lr8vj6QX6w59gjNPv7ng=",
);
_c5 = FloatingMenu;
let DOM_ELEMENT;
if (typeof document !== "undefined") {
  DOM_ELEMENT = document == null ? void 0 : document.body;
}
function FloatingMenuPlugin() {
  _s6();
  const ref = (0, import_react5.useRef)(null);
  const [coords, setCoords] = (0, import_react5.useState)(void 0);
  const [editor] = import_LexicalComposerContext.default.useLexicalComposerContext();
  const { isPointerDown, isPointerReleased } = usePointerInteractions();
  const calculatePosition = (0, import_react5.useCallback)(() => {
    const domSelection = getSelection();
    const domRange =
      (domSelection == null ? void 0 : domSelection.rangeCount) !== 0 &&
      (domSelection == null ? void 0 : domSelection.getRangeAt(0));
    if (!domRange || !ref.current || isPointerDown) return setCoords(void 0);
    computePosition2(domRange, ref.current, {
      placement: "top",
    })
      .then((pos) => {
        setCoords({
          x: pos.x,
          y: pos.y - 10,
        });
      })
      .catch(() => {
        setCoords(void 0);
      });
  }, [isPointerDown]);
  const $handleSelectionChange = (0, import_react5.useCallback)(() => {
    if (editor.isComposing() || editor.getRootElement() !== document.activeElement) {
      setCoords(void 0);
      return;
    }
    const selection = import_lexical.default.$getSelection();
    if (import_lexical.default.$isRangeSelection(selection) && !selection.anchor.is(selection.focus)) {
      calculatePosition();
    } else {
      setCoords(void 0);
    }
  }, [editor, calculatePosition]);
  (0, import_react5.useEffect)(() => {
    const unregisterListener = editor.registerUpdateListener(({ editorState }) => {
      editorState.read(() => $handleSelectionChange());
    });
    return unregisterListener;
  }, [editor, $handleSelectionChange]);
  const show = coords !== void 0;
  (0, import_react5.useEffect)(() => {
    if (!show && isPointerReleased) {
      editor.getEditorState().read(() => $handleSelectionChange());
    }
  }, [isPointerReleased, $handleSelectionChange, editor]);
  if (!DOM_ELEMENT) {
    return null;
  }
  return (0, import_react_dom.createPortal)(
    /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
      FloatingMenu,
      { ref, editor, coords },
      void 0,
      false,
      {
        fileName: "app/components/core/wysiwyg.tsx",
        lineNumber: 257,
        columnNumber: 23,
      },
      this,
    ),
    DOM_ELEMENT,
  );
}
_s6(FloatingMenuPlugin, "eRiaiOc7txiUV5S6wcSqJp/zC0w=", false, () => [
  import_LexicalComposerContext.default.useLexicalComposerContext,
  usePointerInteractions,
]);
_c6 = FloatingMenuPlugin;
function Wysiwyg({ label, info, value, setValue, required }) {
  _s7();
  const initialConfig = {
    namespace: "Editor",
    theme,
    onError,
    nodes: [import_rich_text.default.HeadingNode, import_list.default.ListNode, import_list.default.ListItemNode],
  };
  const [editorState, setEditorState] = (0, import_react5.useState)();
  function onChange(editorState2) {
    setEditorState(editorState2);
  }
  (0, import_react5.useEffect)(() => {
    setValue(JSON.stringify(editorState == null ? void 0 : editorState.toJSON()));
  }, [editorState]);
  return /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
    "div",
    {
      className: "space-y-6",
      children: [
        /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
          "input",
          { type: "hidden", value: JSON.stringify(editorState == null ? void 0 : editorState.toJSON()) },
          void 0,
          false,
          {
            fileName: "app/components/core/wysiwyg.tsx",
            lineNumber: 285,
            columnNumber: 7,
          },
          this,
        ),
        label &&
          /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
            Label,
            {
              children: /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
                "div",
                {
                  className: "flex flex-row justify-center",
                  children: [
                    label,
                    required &&
                      /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
                        "span",
                        { className: "text-error ml-0.5", children: "*" },
                        void 0,
                        false,
                        {
                          fileName: "app/components/core/wysiwyg.tsx",
                          lineNumber: 289,
                          columnNumber: 26,
                        },
                        this,
                      ),
                    /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
                      Help,
                      { text: info },
                      void 0,
                      false,
                      {
                        fileName: "app/components/core/wysiwyg.tsx",
                        lineNumber: 290,
                        columnNumber: 13,
                      },
                      this,
                    ),
                  ],
                },
                void 0,
                true,
                {
                  fileName: "app/components/core/wysiwyg.tsx",
                  lineNumber: 287,
                  columnNumber: 11,
                },
                this,
              ),
            },
            void 0,
            false,
            {
              fileName: "app/components/core/wysiwyg.tsx",
              lineNumber: 286,
              columnNumber: 17,
            },
            this,
          ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
          "div",
          {
            className: "relative border rounded-lg border-gray-84",
            children: /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
              import_LexicalComposer.default.LexicalComposer,
              {
                initialConfig: {
                  ...initialConfig,
                  editorState:
                    value != null
                      ? value
                      : '{"root":{"children":[{"children":[],"direction":null,"format":"","indent":0,"type":"paragraph","version":1}],"direction":null,"format":"","indent":0,"type":"root","version":1}}',
                },
                children: [
                  /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
                    import_LexicalListPlugin.default.ListPlugin,
                    {},
                    void 0,
                    false,
                    {
                      fileName: "app/components/core/wysiwyg.tsx",
                      lineNumber: 298,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
                    import_LexicalRichTextPlugin.default.RichTextPlugin,
                    {
                      contentEditable: /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
                        import_LexicalContentEditable.default.ContentEditable,
                        {
                          className:
                            "aspect-video px-4 py-3 overflow-y-scroll text-sm bg-transparent outline-none w-704",
                        },
                        void 0,
                        false,
                        {
                          fileName: "app/components/core/wysiwyg.tsx",
                          lineNumber: 300,
                          columnNumber: 59,
                        },
                        this,
                      ),
                      placeholder: /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
                        "div",
                        { className: "absolute top-0 px-4 pt-3 text-sm text-gray-40", children: "Inserisci il testo" },
                        void 0,
                        false,
                        {
                          fileName: "app/components/core/wysiwyg.tsx",
                          lineNumber: 300,
                          columnNumber: 204,
                        },
                        this,
                      ),
                      ErrorBoundary: import_LexicalErrorBoundary.default,
                    },
                    void 0,
                    false,
                    {
                      fileName: "app/components/core/wysiwyg.tsx",
                      lineNumber: 300,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
                    import_LexicalHistoryPlugin.default.HistoryPlugin,
                    {},
                    void 0,
                    false,
                    {
                      fileName: "app/components/core/wysiwyg.tsx",
                      lineNumber: 301,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
                    OnChangePlugin,
                    { onChange },
                    void 0,
                    false,
                    {
                      fileName: "app/components/core/wysiwyg.tsx",
                      lineNumber: 302,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
                    FloatingMenuPlugin,
                    {},
                    void 0,
                    false,
                    {
                      fileName: "app/components/core/wysiwyg.tsx",
                      lineNumber: 303,
                      columnNumber: 11,
                    },
                    this,
                  ),
                ],
              },
              void 0,
              true,
              {
                fileName: "app/components/core/wysiwyg.tsx",
                lineNumber: 294,
                columnNumber: 9,
              },
              this,
            ),
          },
          void 0,
          false,
          {
            fileName: "app/components/core/wysiwyg.tsx",
            lineNumber: 293,
            columnNumber: 7,
          },
          this,
        ),
      ],
    },
    void 0,
    true,
    {
      fileName: "app/components/core/wysiwyg.tsx",
      lineNumber: 284,
      columnNumber: 10,
    },
    this,
  );
}
_s7(Wysiwyg, "4OXDsGu/MHp6Yo47HxK5RE7Zmaw=");
_c7 = Wysiwyg;
let _c3;
let _c22;
let _c32;
let _c4;
let _c5;
let _c6;
let _c7;
$RefreshReg$(_c3, "HeadingToolbarPlugin");
$RefreshReg$(_c22, "ListToolbarPlugin");
$RefreshReg$(_c32, "OnChangePlugin");
$RefreshReg$(_c4, "FloatingMenu$forwardRef");
$RefreshReg$(_c5, "FloatingMenu");
$RefreshReg$(_c6, "FloatingMenuPlugin");
$RefreshReg$(_c7, "Wysiwyg");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;

// app/components/content/richText/richTextDialog.tsx
const import_jsx_dev_runtime4 = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/components/content/richText/richTextDialog.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
const _s8 = $RefreshSig$();
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/components/content/richText/richTextDialog.tsx",
  );
  import.meta.hot.lastModified = "1707482591315.7622";
}
function RichTextDialog() {
  let _a;
  _s8();
  const [searchParams] = useSearchParams();
  const { richTextEditorDialogState } = content_store_default((state) => state);
  const [value, setValue] = (0, import_react7.useState)(void 0);
  const text2 = wyiwyg_store_default((state) => state.text);
  const setText = wyiwyg_store_default((state) => state.setText);
  return /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
    Dialog,
    {
      title: "Testo formattato",
      dialogState: richTextEditorDialogState,
      children: /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
        "div",
        {
          className: "flex flex-col space-y-6",
          children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
              Wysiwyg,
              {
                value:
                  (_a = text2[searchParams.get("id")]) == null
                    ? void 0
                    : _a[searchParams.get(actions_constants_default.OPEN_RICH_TEXT_EDITOR)],
                setValue,
              },
              void 0,
              false,
              {
                fileName: "app/components/content/richText/richTextDialog.tsx",
                lineNumber: 42,
                columnNumber: 9,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
              "div",
              {
                className: "flex flex-row justify-end space-x-4",
                children: [
                  /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
                    Button,
                    {
                      variant: "secondary",
                      type: "button",
                      onClick: () => richTextEditorDialogState.setIsOpen(false),
                      children: "Annulla",
                    },
                    void 0,
                    false,
                    {
                      fileName: "app/components/content/richText/richTextDialog.tsx",
                      lineNumber: 44,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
                    Button,
                    {
                      type: "button",
                      onClick: () => {
                        richTextEditorDialogState.setIsOpen(false);
                      },
                      children: "Salva",
                    },
                    void 0,
                    false,
                    {
                      fileName: "app/components/content/richText/richTextDialog.tsx",
                      lineNumber: 48,
                      columnNumber: 11,
                    },
                    this,
                  ),
                ],
              },
              void 0,
              true,
              {
                fileName: "app/components/content/richText/richTextDialog.tsx",
                lineNumber: 43,
                columnNumber: 9,
              },
              this,
            ),
          ],
        },
        void 0,
        true,
        {
          fileName: "app/components/content/richText/richTextDialog.tsx",
          lineNumber: 41,
          columnNumber: 7,
        },
        this,
      ),
    },
    void 0,
    false,
    {
      fileName: "app/components/content/richText/richTextDialog.tsx",
      lineNumber: 40,
      columnNumber: 10,
    },
    this,
  );
}
_s8(RichTextDialog, "CYa2B5qhE54IMOawgwMgTb5bhJo=", false, () => [
  useSearchParams,
  content_store_default,
  wyiwyg_store_default,
  wyiwyg_store_default,
]);
_c8 = RichTextDialog;
let _c8;
$RefreshReg$(_c8, "RichTextDialog");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;

// app/components/core/spinner.tsx
const import_jsx_dev_runtime5 = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/components/core/spinner.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/components/core/spinner.tsx",
  );
  import.meta.hot.lastModified = "1687176771501.5935";
}
function Spinner({ variant }) {
  return /* @__PURE__ */ (0, import_jsx_dev_runtime5.jsxDEV)(
    "div",
    {
      className: `w-4 h-4 border-b-2 rounded-full animate-spin ${variant === "primary" && "border-white"}
              ${variant === "secondary" && "border-black"}
              ${variant === "error" && "border-error"}`,
    },
    void 0,
    false,
    {
      fileName: "app/components/core/spinner.tsx",
      lineNumber: 24,
      columnNumber: 10,
    },
    this,
  );
}
_c9 = Spinner;
let _c9;
$RefreshReg$(_c9, "Spinner");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;

// app/components/content/table/cell.tsx
const import_dayjs = __toESM(require_dayjs_min(), 1);
const import_jsx_dev_runtime6 = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/components/content/table/cell.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
const _s9 = $RefreshSig$();
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/components/content/table/cell.tsx",
  );
  import.meta.hot.lastModified = "1709204364027.5142";
}
function CellComponent({ cell, model }) {
  _s9();
  const fetcher = useFetcher();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  if (cell.column.id === "checkbox") {
    return /* @__PURE__ */ (0, import_jsx_dev_runtime6.jsxDEV)(
      "input",
      {
        type: "checkbox",
        name: "checkbox",
        id: "checkbox",
        onClick: (event) => {
          event.stopPropagation();
        },
      },
      void 0,
      false,
      {
        fileName: "app/components/content/table/cell.tsx",
        lineNumber: 37,
        columnNumber: 12,
      },
      this,
    );
  }
  if (cell.column.id === "actions") {
    return /* @__PURE__ */ (0, import_jsx_dev_runtime6.jsxDEV)(
      "div",
      {
        className: "flex justify-end",
        children: /* @__PURE__ */ (0, import_jsx_dev_runtime6.jsxDEV)(
          fetcher.Form,
          {
            method: "POST",
            className: "flex",
            children: [
              /* @__PURE__ */ (0, import_jsx_dev_runtime6.jsxDEV)(
                "input",
                { type: "hidden", name: "id", value: cell.row.original.id },
                void 0,
                false,
                {
                  fileName: "app/components/content/table/cell.tsx",
                  lineNumber: 44,
                  columnNumber: 11,
                },
                this,
              ),
              /* @__PURE__ */ (0, import_jsx_dev_runtime6.jsxDEV)(
                "button",
                {
                  className: "p-2",
                  name: "action",
                  value: actions_constants_default.DELETE_CONTENT,
                  onClick: (event) => {
                    event.stopPropagation();
                  },
                  children:
                    fetcher.state === "loading" || fetcher.state === "submitting"
                      ? /* @__PURE__ */ (0, import_jsx_dev_runtime6.jsxDEV)(
                          Spinner,
                          { variant: "secondary" },
                          void 0,
                          false,
                          {
                            fileName: "app/components/content/table/cell.tsx",
                            lineNumber: 48,
                            columnNumber: 78,
                          },
                          this,
                        )
                      : /* @__PURE__ */ (0, import_jsx_dev_runtime6.jsxDEV)(
                          HiXMark,
                          { className: "stroke-1" },
                          void 0,
                          false,
                          {
                            fileName: "app/components/content/table/cell.tsx",
                            lineNumber: 48,
                            columnNumber: 112,
                          },
                          this,
                        ),
                },
                void 0,
                false,
                {
                  fileName: "app/components/content/table/cell.tsx",
                  lineNumber: 45,
                  columnNumber: 11,
                },
                this,
              ),
            ],
          },
          void 0,
          true,
          {
            fileName: "app/components/content/table/cell.tsx",
            lineNumber: 43,
            columnNumber: 9,
          },
          this,
        ),
      },
      void 0,
      false,
      {
        fileName: "app/components/content/table/cell.tsx",
        lineNumber: 42,
        columnNumber: 12,
      },
      this,
    );
  }
  return /* @__PURE__ */ (0, import_jsx_dev_runtime6.jsxDEV)(
    "div",
    { className: "text-sm text-black text-opacity-70", children: _getCellValue(cell, model, navigate, searchParams) },
    void 0,
    false,
    {
      fileName: "app/components/content/table/cell.tsx",
      lineNumber: 53,
      columnNumber: 10,
    },
    this,
  );
}
_s9(CellComponent, "ijh8DZ0p2KBDhUZPE4PhlNEKwdM=", false, () => [useFetcher, useNavigate, useSearchParams]);
_c10 = CellComponent;
const _getCellValue = (cell, model, navigate, searchParams) => {
  let _a;
  const field = (_a = model.fields) == null ? void 0 : _a.find((field2) => field2.physical_name === cell.column.id);
  const value = cell.getValue();
  switch (field == null ? void 0 : field.type) {
    case 0 /* TEXT */:
      return /* @__PURE__ */ (0, import_jsx_dev_runtime6.jsxDEV)(
        "div",
        {
          children: /* @__PURE__ */ (0, import_jsx_dev_runtime6.jsxDEV)(
            "p",
            { className: "whitespace-nowrap overflow-ellipsis", children: value },
            void 0,
            false,
            {
              fileName: "app/components/content/table/cell.tsx",
              lineNumber: 67,
              columnNumber: 11,
            },
            this,
          ),
        },
        void 0,
        false,
        {
          fileName: "app/components/content/table/cell.tsx",
          lineNumber: 66,
          columnNumber: 14,
        },
        this,
      );
    case 1 /* FORMATTED_TEXT */:
      return /* @__PURE__ */ (0, import_jsx_dev_runtime6.jsxDEV)(
        "div",
        {
          className: "col-span-2",
          children: /* @__PURE__ */ (0, import_jsx_dev_runtime6.jsxDEV)(
            "button",
            {
              type: "button",
              className:
                "px-8 py-2 text-xs font-medium text-black uppercase rounded-lg outline-none bg-gray-94 text-opacity-70 hover:bg-gray-84",
              onClick: (event) => {
                event.stopPropagation();
                searchParams.append("action", actions_constants_default.EDIT_CONTENT);
                searchParams.append("id", cell.row.original.id);
                searchParams.append(actions_constants_default.OPEN_RICH_TEXT_EDITOR, "true");
                navigate(`?${searchParams.toString()}`);
              },
              children: "Apri editor",
            },
            void 0,
            false,
            {
              fileName: "app/components/content/table/cell.tsx",
              lineNumber: 73,
              columnNumber: 11,
            },
            this,
          ),
        },
        void 0,
        false,
        {
          fileName: "app/components/content/table/cell.tsx",
          lineNumber: 72,
          columnNumber: 14,
        },
        this,
      );
    case 2 /* EMAIL */: {
      return /* @__PURE__ */ (0, import_jsx_dev_runtime6.jsxDEV)(
        "p",
        { children: value },
        void 0,
        false,
        {
          fileName: "app/components/content/table/cell.tsx",
          lineNumber: 85,
          columnNumber: 16,
        },
        this,
      );
    }
    case 3 /* HIDDEN_TEXT */:
      return "Testo nascosto";
    case 4 /* NUMBER */: {
      return /* @__PURE__ */ (0, import_jsx_dev_runtime6.jsxDEV)(
        "p",
        { children: value },
        void 0,
        false,
        {
          fileName: "app/components/content/table/cell.tsx",
          lineNumber: 91,
          columnNumber: 16,
        },
        this,
      );
    }
    case 8 /* DECIMAL_NUMBER */: {
      return /* @__PURE__ */ (0, import_jsx_dev_runtime6.jsxDEV)(
        "p",
        { children: "Number.parseFloat(value as string).toFixed(2)" },
        void 0,
        false,
        {
          fileName: "app/components/content/table/cell.tsx",
          lineNumber: 95,
          columnNumber: 16,
        },
        this,
      );
    }
    case 5 /* DATE */: {
      return /* @__PURE__ */ (0, import_jsx_dev_runtime6.jsxDEV)(
        "p",
        { children: (0, import_dayjs.default)(value).format("DD/MM/YYYY") },
        void 0,
        false,
        {
          fileName: "app/components/content/table/cell.tsx",
          lineNumber: 99,
          columnNumber: 16,
        },
        this,
      );
    }
    case 6 /* MEDIA */: {
      const [media] = value;
      if (!media) {
        return "Media non presente";
      }
      return /* @__PURE__ */ (0, import_jsx_dev_runtime6.jsxDEV)(
        "div",
        {
          className: "w-24 h-10",
          children: /* @__PURE__ */ (0, import_jsx_dev_runtime6.jsxDEV)(
            "img",
            { className: "object-contain w-full h-full rounded-md", src: media.url, alt: media.description },
            void 0,
            false,
            {
              fileName: "app/components/content/table/cell.tsx",
              lineNumber: 108,
              columnNumber: 11,
            },
            this,
          ),
        },
        void 0,
        false,
        {
          fileName: "app/components/content/table/cell.tsx",
          lineNumber: 107,
          columnNumber: 16,
        },
        this,
      );
    }
    case 7 /* RELATION */: {
      const relation = value;
      if (!relation) {
        return "Relazione non presente";
      }
      return _getRelationValue(relation.label, relation.values);
    }
    default: {
      return "Campo non supportato";
    }
  }
};
const _getRelationValue = (label, values) => {
  if (!values) {
    return "Relazione non presente";
  }
  if (values.length === 1) {
    return values[0][label];
  }
  return /* @__PURE__ */ (0, import_jsx_dev_runtime6.jsxDEV)(
    "div",
    {
      className: "flex items-center w-full",
      children: /* @__PURE__ */ (0, import_jsx_dev_runtime6.jsxDEV)(
        "div",
        {
          className: "p-2 bg-gray-40 bg-opacity-25 rounded-md w-full flex items-center justify-center",
          children: /* @__PURE__ */ (0, import_jsx_dev_runtime6.jsxDEV)(
            "span",
            { className: "text-black text-sm", children: [values.length, " elementi"] },
            void 0,
            true,
            {
              fileName: "app/components/content/table/cell.tsx",
              lineNumber: 134,
              columnNumber: 9,
            },
            this,
          ),
        },
        void 0,
        false,
        {
          fileName: "app/components/content/table/cell.tsx",
          lineNumber: 133,
          columnNumber: 7,
        },
        this,
      ),
    },
    void 0,
    false,
    {
      fileName: "app/components/content/table/cell.tsx",
      lineNumber: 132,
      columnNumber: 10,
    },
    this,
  );
};
let _c10;
$RefreshReg$(_c10, "CellComponent");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;

// app/components/content/table/index.tsx
const import_jsx_dev_runtime7 = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/components/content/table/index.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
const _s10 = $RefreshSig$();
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/components/content/table/index.tsx",
  );
  import.meta.hot.lastModified = "1707482605112.4363";
}
function Table({ columns, data, model }) {
  _s10();
  const { contentSheetState } = content_store_default((state) => state);
  const table = useReactTable({
    columns,
    data,
    getCoreRowModel: getCoreRowModel(),
  });
  return /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(
    "table",
    {
      className: "table-auto",
      children: [
        /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(
          "thead",
          {
            className: "bg-gray-94",
            children: table.getHeaderGroups().map((headerGroup) =>
              /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(
                "tr",
                {
                  children: headerGroup.headers.map((header) =>
                    /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(
                      "th",
                      {
                        colSpan: header.colSpan,
                        className: "text-left",
                        children: /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(
                          "p",
                          {
                            className: "px-8 py-4 text-sm font-medium w-fit",
                            children: header.isPlaceholder
                              ? null
                              : flexRender(header.column.columnDef.header, header.getContext()),
                          },
                          void 0,
                          false,
                          {
                            fileName: "app/components/content/table/index.tsx",
                            lineNumber: 44,
                            columnNumber: 17,
                          },
                          this,
                        ),
                      },
                      header.id,
                      false,
                      {
                        fileName: "app/components/content/table/index.tsx",
                        lineNumber: 43,
                        columnNumber: 48,
                      },
                      this,
                    ),
                  ),
                },
                headerGroup.id,
                false,
                {
                  fileName: "app/components/content/table/index.tsx",
                  lineNumber: 42,
                  columnNumber: 53,
                },
                this,
              ),
            ),
          },
          void 0,
          false,
          {
            fileName: "app/components/content/table/index.tsx",
            lineNumber: 41,
            columnNumber: 7,
          },
          this,
        ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(
          "tbody",
          {
            className: "",
            children: table.getRowModel().rows.map((row) => {
              return /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(
                "tr",
                {
                  className: "cursor-pointer hover:bg-gray-94 hover:bg-opacity-50",
                  onClick: () => {
                    contentSheetState.setIsOpenAndActionAndRowId(
                      true,
                      actions_constants_default.EDIT_CONTENT,
                      row.original,
                    );
                  },
                  children: row.getVisibleCells().map((cell) =>
                    /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(
                      "td",
                      {
                        className: "px-8 py-4 w-fit",
                        children: /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(
                          CellComponent,
                          { cell, model },
                          void 0,
                          false,
                          {
                            fileName: "app/components/content/table/index.tsx",
                            lineNumber: 56,
                            columnNumber: 19,
                          },
                          this,
                        ),
                      },
                      cell.id,
                      false,
                      {
                        fileName: "app/components/content/table/index.tsx",
                        lineNumber: 55,
                        columnNumber: 50,
                      },
                      this,
                    ),
                  ),
                },
                row.id,
                false,
                {
                  fileName: "app/components/content/table/index.tsx",
                  lineNumber: 52,
                  columnNumber: 16,
                },
                this,
              );
            }),
          },
          void 0,
          false,
          {
            fileName: "app/components/content/table/index.tsx",
            lineNumber: 50,
            columnNumber: 7,
          },
          this,
        ),
      ],
    },
    void 0,
    true,
    {
      fileName: "app/components/content/table/index.tsx",
      lineNumber: 40,
      columnNumber: 10,
    },
    this,
  );
}
_s10(Table, "q0pCf58vO8ZR114a46CBsI/ulQc=", false, () => [content_store_default, useReactTable]);
_c11 = Table;
let _c11;
$RefreshReg$(_c11, "Table");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;

// app/components/media/dialogs/selectMedia/index.tsx
const import_react9 = __toESM(require_react(), 1);

// app/components/media/dialogs/selectMedia/media.tsx
const import_dayjs2 = __toESM(require_dayjs_min(), 1);
const import_jsx_dev_runtime8 = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/components/media/dialogs/selectMedia/media.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/components/media/dialogs/selectMedia/media.tsx",
  );
  import.meta.hot.lastModified = "1707482605114.5454";
}
function Media({ id, name, createdAt, url, isSelected, setSelected }) {
  return /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(
    "div",
    {
      className: `w-64 flex flex-col space-y-2 rounded-lg border ${
        isSelected ? "bg-primary bg-opacity-25 border-primary h-min" : "border-white"
      }`,
      onClick: () => setSelected(id),
      children: [
        /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(
          "img",
          { src: url, alt: name, className: "w-full rounded-lg aspect-video bg-gray-94 object-contain" },
          void 0,
          false,
          {
            fileName: "app/components/media/dialogs/selectMedia/media.tsx",
            lineNumber: 31,
            columnNumber: 7,
          },
          this,
        ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(
          "div",
          {
            className: "flex flex-col space-y-1 px-2 pb-2",
            children: [
              /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(
                "p",
                { className: "text-sm whitespace-nowrap overflow-clip", children: name },
                void 0,
                false,
                {
                  fileName: "app/components/media/dialogs/selectMedia/media.tsx",
                  lineNumber: 33,
                  columnNumber: 9,
                },
                this,
              ),
              /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(
                "p",
                {
                  className: "text-xs font-medium text-black text-opacity-50",
                  children: (0, import_dayjs2.default)(createdAt).format("DD MMM YYYY"),
                },
                void 0,
                false,
                {
                  fileName: "app/components/media/dialogs/selectMedia/media.tsx",
                  lineNumber: 34,
                  columnNumber: 9,
                },
                this,
              ),
            ],
          },
          void 0,
          true,
          {
            fileName: "app/components/media/dialogs/selectMedia/media.tsx",
            lineNumber: 32,
            columnNumber: 7,
          },
          this,
        ),
      ],
    },
    void 0,
    true,
    {
      fileName: "app/components/media/dialogs/selectMedia/media.tsx",
      lineNumber: 30,
      columnNumber: 10,
    },
    this,
  );
}
_c12 = Media;
let _c12;
$RefreshReg$(_c12, "Media");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;

// app/components/media/dialogs/selectMedia/index.tsx
const import_jsx_dev_runtime9 = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/components/media/dialogs/selectMedia/index.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
const _s11 = $RefreshSig$();
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/components/media/dialogs/selectMedia/index.tsx",
  );
  import.meta.hot.lastModified = "1709204364032.3687";
}
function SelectMediaDialog({ files }) {
  _s11();
  const [selectedFiles, setSelectedFiles] = (0, import_react9.useState)([]);
  const { selectMediaDialogState } = content_store_default((state) => state);
  (0, import_react9.useEffect)(() => {
    setSelectedFiles([]);
  }, [selectMediaDialogState.isOpen]);
  return /* @__PURE__ */ (0, import_jsx_dev_runtime9.jsxDEV)(
    Dialog,
    {
      title: "I tuoi files",
      dialogState: selectMediaDialogState,
      onClose: () => selectMediaDialogState.setIsOpenAndFieldAndMultiple(false, void 0, false),
      children: [
        /* @__PURE__ */ (0, import_jsx_dev_runtime9.jsxDEV)(
          "div",
          {
            className: "flex flex-col space-y-6 w-528",
            children: /* @__PURE__ */ (0, import_jsx_dev_runtime9.jsxDEV)(
              "div",
              {
                className: "flex flex-row space-x-4",
                children: [
                  /* @__PURE__ */ (0, import_jsx_dev_runtime9.jsxDEV)(
                    "button",
                    {
                      type: "button",
                      className:
                        "flex flex-row items-center space-x-2 transition-colors duration-150 outline-none text-gray-40 hover:text-black",
                      onClick: () => {
                        console.log("add media");
                      },
                      children: [
                        /* @__PURE__ */ (0, import_jsx_dev_runtime9.jsxDEV)(
                          HiPlus,
                          {},
                          void 0,
                          false,
                          {
                            fileName: "app/components/media/dialogs/selectMedia/index.tsx",
                            lineNumber: 45,
                            columnNumber: 13,
                          },
                          this,
                        ),
                        /* @__PURE__ */ (0, import_jsx_dev_runtime9.jsxDEV)(
                          "p",
                          { className: "text-xs", children: "Aggiungi un media" },
                          void 0,
                          false,
                          {
                            fileName: "app/components/media/dialogs/selectMedia/index.tsx",
                            lineNumber: 46,
                            columnNumber: 13,
                          },
                          this,
                        ),
                      ],
                    },
                    void 0,
                    true,
                    {
                      fileName: "app/components/media/dialogs/selectMedia/index.tsx",
                      lineNumber: 42,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime9.jsxDEV)(
                    HiXMark,
                    { className: "cursor-pointer stroke-1", onClick: () => selectMediaDialogState.setIsOpen(false) },
                    void 0,
                    false,
                    {
                      fileName: "app/components/media/dialogs/selectMedia/index.tsx",
                      lineNumber: 48,
                      columnNumber: 11,
                    },
                    this,
                  ),
                ],
              },
              void 0,
              true,
              {
                fileName: "app/components/media/dialogs/selectMedia/index.tsx",
                lineNumber: 41,
                columnNumber: 9,
              },
              this,
            ),
          },
          void 0,
          false,
          {
            fileName: "app/components/media/dialogs/selectMedia/index.tsx",
            lineNumber: 40,
            columnNumber: 7,
          },
          this,
        ),
        files.length === 0
          ? /* @__PURE__ */ (0, import_jsx_dev_runtime9.jsxDEV)(
              "div",
              {
                className: "flex items-center justify-center w-full h-96",
                children: "Non \xE8 stato caricato nessun file.",
              },
              void 0,
              false,
              {
                fileName: "app/components/media/dialogs/selectMedia/index.tsx",
                lineNumber: 52,
                columnNumber: 29,
              },
              this,
            )
          : /* @__PURE__ */ (0, import_jsx_dev_runtime9.jsxDEV)(
              "div",
              {
                className: "grid grid-cols-2 gap-4 mt-4 overflow-y-auto h-96",
                children: files.map((file) =>
                  /* @__PURE__ */ (0, import_jsx_dev_runtime9.jsxDEV)(
                    Media,
                    {
                      id: file.id,
                      name: file.name,
                      createdAt: file.created_at,
                      url: file.url,
                      isSelected: selectedFiles.includes(file),
                      setSelected: (id) => {
                        setSelectedFiles((prev) => {
                          if (selectMediaDialogState.multiple) {
                            if (prev.includes(file)) {
                              return prev.filter((f) => f.id !== id);
                            }
                            return [...prev, file];
                          }
                          return [file];
                        });
                      },
                    },
                    file.id,
                    false,
                    {
                      fileName: "app/components/media/dialogs/selectMedia/index.tsx",
                      lineNumber: 55,
                      columnNumber: 30,
                    },
                    this,
                  ),
                ),
              },
              void 0,
              false,
              {
                fileName: "app/components/media/dialogs/selectMedia/index.tsx",
                lineNumber: 54,
                columnNumber: 18,
              },
              this,
            ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime9.jsxDEV)(
          "div",
          {
            className: "flex flex-row justify-end space-x-4",
            children: [
              /* @__PURE__ */ (0, import_jsx_dev_runtime9.jsxDEV)(
                Button,
                { variant: "secondary", type: "button", children: "Elimina" },
                void 0,
                false,
                {
                  fileName: "app/components/media/dialogs/selectMedia/index.tsx",
                  lineNumber: 70,
                  columnNumber: 9,
                },
                this,
              ),
              /* @__PURE__ */ (0, import_jsx_dev_runtime9.jsxDEV)(
                Button,
                {
                  type: "button",
                  onClick: () => {
                    if (selectMediaDialogState.field) {
                      selectMediaDialogState.setMedias(selectMediaDialogState.field, selectedFiles);
                      selectMediaDialogState.setIsOpenAndFieldAndMultiple(false, void 0, false);
                    }
                  },
                  children: "Seleziona",
                },
                void 0,
                false,
                {
                  fileName: "app/components/media/dialogs/selectMedia/index.tsx",
                  lineNumber: 74,
                  columnNumber: 9,
                },
                this,
              ),
            ],
          },
          void 0,
          true,
          {
            fileName: "app/components/media/dialogs/selectMedia/index.tsx",
            lineNumber: 69,
            columnNumber: 7,
          },
          this,
        ),
      ],
    },
    void 0,
    true,
    {
      fileName: "app/components/media/dialogs/selectMedia/index.tsx",
      lineNumber: 39,
      columnNumber: 10,
    },
    this,
  );
}
_s11(SelectMediaDialog, "Y9UVX2fjUeBDTNtt6J8bnhxIxv0=", false, () => [content_store_default]);
_c13 = SelectMediaDialog;
let _c13;
$RefreshReg$(_c13, "SelectMediaDialog");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;

// app/routes/_projects.$projectSlug.models.content.$slug.tsx
const import_session = __toESM(require_session(), 1);
const import_jsx_dev_runtime10 = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/routes/_projects.$projectSlug.models.content.$slug.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
const _s12 = $RefreshSig$();
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/routes/_projects.$projectSlug.models.content.$slug.tsx",
  );
  import.meta.hot.lastModified = "1709203020627.5532";
}
function ContentEditor() {
  _s12();
  const { model, content } = useLoaderData();
  const { contentSheetState } = content_store_default((state) => state);
  const { files } = media_store_default((state) => state);
  const [isLoading, setIsLoading] = (0, import_react11.useState)(true);
  const columnHelper = createColumnHelper();
  const columns = (0, import_react11.useMemo)(() => {
    let _a;
    return [
      columnHelper.accessor("checkbox", {
        header: () => null,
        cell: (value) =>
          /* @__PURE__ */ (0, import_jsx_dev_runtime10.jsxDEV)(
            import_jsx_dev_runtime10.Fragment,
            { children: value },
            void 0,
            false,
            {
              fileName: "app/routes/_projects.$projectSlug.models.content.$slug.tsx",
              lineNumber: 145,
              columnNumber: 20,
            },
            this,
          ),
      }),
      ...(((_a = model.fields) == null
        ? void 0
        : _a.map((field) => ({
            accessorKey: field.physical_name,
            header: () => field.logical_name,
          }))) || []),
      columnHelper.accessor("actions", {
        header: () => null,
        cell: (value) =>
          /* @__PURE__ */ (0, import_jsx_dev_runtime10.jsxDEV)(
            import_jsx_dev_runtime10.Fragment,
            { children: value },
            void 0,
            false,
            {
              fileName: "app/routes/_projects.$projectSlug.models.content.$slug.tsx",
              lineNumber: 151,
              columnNumber: 20,
            },
            this,
          ),
      }),
    ];
  }, [model.fields]);
  (0, import_react11.useEffect)(() => {
    setIsLoading(false);
  }, []);
  if (isLoading) {
    return /* @__PURE__ */ (0, import_jsx_dev_runtime10.jsxDEV)(
      "div",
      {
        className: "flex items-center justify-center w-full",
        children: /* @__PURE__ */ (0, import_jsx_dev_runtime10.jsxDEV)(
          Spinner,
          { variant: "secondary" },
          void 0,
          false,
          {
            fileName: "app/routes/_projects.$projectSlug.models.content.$slug.tsx",
            lineNumber: 158,
            columnNumber: 9,
          },
          this,
        ),
      },
      void 0,
      false,
      {
        fileName: "app/routes/_projects.$projectSlug.models.content.$slug.tsx",
        lineNumber: 157,
        columnNumber: 12,
      },
      this,
    );
  }
  return /* @__PURE__ */ (0, import_jsx_dev_runtime10.jsxDEV)(
    "div",
    {
      className: "flex flex-col w-full h-full",
      children: [
        /* @__PURE__ */ (0, import_jsx_dev_runtime10.jsxDEV)(
          "div",
          {
            className: "flex flex-row items-center justify-between px-8 py-6 border-b border-gray-94",
            children: [
              /* @__PURE__ */ (0, import_jsx_dev_runtime10.jsxDEV)(
                "div",
                {
                  className: "flex flex-col space-y-3",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_dev_runtime10.jsxDEV)(
                      "div",
                      {
                        className: "flex flex-row items-baseline space-x-2",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_dev_runtime10.jsxDEV)(
                            "h3",
                            { className: "font-semibold leading-none text-black", children: model.logical_name },
                            void 0,
                            false,
                            {
                              fileName: "app/routes/_projects.$projectSlug.models.content.$slug.tsx",
                              lineNumber: 165,
                              columnNumber: 13,
                            },
                            this,
                          ),
                          /* @__PURE__ */ (0, import_jsx_dev_runtime10.jsxDEV)(
                            "h4",
                            { className: "text-sm leading-none text-gray-84", children: ["#", model.physical_name] },
                            void 0,
                            true,
                            {
                              fileName: "app/routes/_projects.$projectSlug.models.content.$slug.tsx",
                              lineNumber: 166,
                              columnNumber: 13,
                            },
                            this,
                          ),
                        ],
                      },
                      void 0,
                      true,
                      {
                        fileName: "app/routes/_projects.$projectSlug.models.content.$slug.tsx",
                        lineNumber: 164,
                        columnNumber: 11,
                      },
                      this,
                    ),
                    /* @__PURE__ */ (0, import_jsx_dev_runtime10.jsxDEV)(
                      "p",
                      { className: "text-black text-opacity-70", children: model.description },
                      void 0,
                      false,
                      {
                        fileName: "app/routes/_projects.$projectSlug.models.content.$slug.tsx",
                        lineNumber: 168,
                        columnNumber: 11,
                      },
                      this,
                    ),
                  ],
                },
                void 0,
                true,
                {
                  fileName: "app/routes/_projects.$projectSlug.models.content.$slug.tsx",
                  lineNumber: 163,
                  columnNumber: 9,
                },
                this,
              ),
              /* @__PURE__ */ (0, import_jsx_dev_runtime10.jsxDEV)(
                "div",
                {
                  className: "flex flex-row space-x-4",
                  children: /* @__PURE__ */ (0, import_jsx_dev_runtime10.jsxDEV)(
                    Button,
                    {
                      variant: "primary",
                      onClick: () => contentSheetState.setIsOpenAndAction(true, actions_constants_default.ADD_CONTENT),
                      children: "Aggiungi una riga",
                    },
                    void 0,
                    false,
                    {
                      fileName: "app/routes/_projects.$projectSlug.models.content.$slug.tsx",
                      lineNumber: 171,
                      columnNumber: 11,
                    },
                    this,
                  ),
                },
                void 0,
                false,
                {
                  fileName: "app/routes/_projects.$projectSlug.models.content.$slug.tsx",
                  lineNumber: 170,
                  columnNumber: 9,
                },
                this,
              ),
            ],
          },
          void 0,
          true,
          {
            fileName: "app/routes/_projects.$projectSlug.models.content.$slug.tsx",
            lineNumber: 162,
            columnNumber: 7,
          },
          this,
        ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime10.jsxDEV)(
          Table,
          {
            columns,
            data:
              content && import_lodash.default.isArray(content)
                ? content == null
                  ? void 0
                  : content.map((row) => row)
                : [],
            model,
          },
          void 0,
          false,
          {
            fileName: "app/routes/_projects.$projectSlug.models.content.$slug.tsx",
            lineNumber: 177,
            columnNumber: 7,
          },
          this,
        ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime10.jsxDEV)(
          AddContentSheet,
          {
            model,
            children: [
              /* @__PURE__ */ (0, import_jsx_dev_runtime10.jsxDEV)(
                RichTextDialog,
                {},
                void 0,
                false,
                {
                  fileName: "app/routes/_projects.$projectSlug.models.content.$slug.tsx",
                  lineNumber: 180,
                  columnNumber: 9,
                },
                this,
              ),
              /* @__PURE__ */ (0, import_jsx_dev_runtime10.jsxDEV)(
                SelectMediaDialog,
                { files },
                void 0,
                false,
                {
                  fileName: "app/routes/_projects.$projectSlug.models.content.$slug.tsx",
                  lineNumber: 181,
                  columnNumber: 9,
                },
                this,
              ),
            ],
          },
          void 0,
          true,
          {
            fileName: "app/routes/_projects.$projectSlug.models.content.$slug.tsx",
            lineNumber: 179,
            columnNumber: 7,
          },
          this,
        ),
      ],
    },
    void 0,
    true,
    {
      fileName: "app/routes/_projects.$projectSlug.models.content.$slug.tsx",
      lineNumber: 161,
      columnNumber: 10,
    },
    this,
  );
}
_s12(ContentEditor, "HukRUmGfDBa/nocqns5khbevDZQ=", false, () => [
  useLoaderData,
  content_store_default,
  media_store_default,
]);
_c14 = ContentEditor;
let _c14;
$RefreshReg$(_c14, "ContentEditor");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;
export { ContentEditor as default };
/*! Bundled license information:

@tanstack/table-core/build/lib/index.mjs:
  (**
     * table-core
     *
     * Copyright (c) TanStack
     *
     * This source code is licensed under the MIT license found in the
     * LICENSE.md file in the root directory of this source tree.
     *
     * @license MIT
     *)

@tanstack/react-table/build/lib/index.mjs:
  (**
     * react-table
     *
     * Copyright (c) TanStack
     *
     * This source code is licensed under the MIT license found in the
     * LICENSE.md file in the root directory of this source tree.
     *
     * @license MIT
     *)
*/
//# sourceMappingURL=/build/routes/_projects.$projectSlug.models.content.$slug-MNQGOZHM.js.map
