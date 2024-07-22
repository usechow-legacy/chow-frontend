import { createHotContext } from "/build/_shared/chunk-3GCJGP6J.js";
import { require_react } from "/build/_shared/chunk-BOXFZXVX.js";
import { require_react_dom } from "/build/_shared/chunk-GIAAE3CH.js";
import { HiXMark } from "/build/_shared/chunk-HNJHG76H.js";
import { __commonJS, __toESM } from "/build/_shared/chunk-PNG5AS42.js";
import { require_jsx_dev_runtime } from "/build/_shared/chunk-XU7DNSPJ.js";

// node_modules/use-sync-external-store/cjs/use-sync-external-store-shim.development.js
const require_use_sync_external_store_shim_development = __commonJS({
  "node_modules/use-sync-external-store/cjs/use-sync-external-store-shim.development.js"(exports) {
    if (true) {
      (() => {
        if (
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ !== "undefined" &&
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart === "function"
        ) {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(new Error());
        }
        const React = require_react();
        const ReactSharedInternals = React.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
        function error(format) {
          for (
            let _len2 = arguments.length, args = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1;
            _key2 < _len2;
            _key2++
          ) {
            args[_key2 - 1] = arguments[_key2];
          }
          printWarning("error", format, args);
        }
        function printWarning(level, format, args) {
          const ReactDebugCurrentFrame = ReactSharedInternals.ReactDebugCurrentFrame;
          const stack = ReactDebugCurrentFrame.getStackAddendum();
          if (stack !== "") {
            format += "%s";
            args = args.concat([stack]);
          }
          const argsWithFormat = args.map((item) => String(item));
          argsWithFormat.unshift(`Warning: ${format}`);
          Function.prototype.apply.call(console[level], console, argsWithFormat);
        }
        function is(x3, y6) {
          return (x3 === y6 && (x3 !== 0 || 1 / x3 === 1 / y6)) || (x3 !== x3 && y6 !== y6);
        }
        const objectIs = typeof Object.is === "function" ? Object.is : is;
        const useState2 = React.useState;
        const useEffect2 = React.useEffect;
        const useLayoutEffect = React.useLayoutEffect;
        const useDebugValue2 = React.useDebugValue;
        let didWarnOld18Alpha = false;
        let didWarnUncachedGetSnapshot = false;
        function useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot) {
          if (!didWarnOld18Alpha) {
            if (React.startTransition !== void 0) {
              didWarnOld18Alpha = true;
              error(
                "You are using an outdated, pre-release alpha of React 18 that does not support useSyncExternalStore. The use-sync-external-store shim will not work correctly. Upgrade to a newer pre-release.",
              );
            }
          }
          const value = getSnapshot();
          if (!didWarnUncachedGetSnapshot) {
            const cachedValue = getSnapshot();
            if (!objectIs(value, cachedValue)) {
              error("The result of getSnapshot should be cached to avoid an infinite loop");
              didWarnUncachedGetSnapshot = true;
            }
          }
          const _useState = useState2({
              inst: {
                value,
                getSnapshot,
              },
            });
          const inst = _useState[0].inst;
          const forceUpdate = _useState[1];
          useLayoutEffect(() => {
            inst.value = value;
            inst.getSnapshot = getSnapshot;
            if (checkIfSnapshotChanged(inst)) {
              forceUpdate({
                inst,
              });
            }
          }, [subscribe, value, getSnapshot]);
          useEffect2(() => {
            if (checkIfSnapshotChanged(inst)) {
              forceUpdate({
                inst,
              });
            }
            const handleStoreChange = () => {
              if (checkIfSnapshotChanged(inst)) {
                forceUpdate({
                  inst,
                });
              }
            };
            return subscribe(handleStoreChange);
          }, [subscribe]);
          useDebugValue2(value);
          return value;
        }
        function checkIfSnapshotChanged(inst) {
          const latestGetSnapshot = inst.getSnapshot;
          const prevValue = inst.value;
          try {
            const nextValue = latestGetSnapshot();
            return !objectIs(prevValue, nextValue);
          } catch (error2) {
            return true;
          }
        }
        function useSyncExternalStore$1(subscribe, getSnapshot, getServerSnapshot) {
          return getSnapshot();
        }
        const canUseDOM = !!(
          typeof window !== "undefined" &&
          typeof window.document !== "undefined" &&
          typeof window.document.createElement !== "undefined"
        );
        const isServerEnvironment = !canUseDOM;
        const shim = isServerEnvironment ? useSyncExternalStore$1 : useSyncExternalStore;
        const useSyncExternalStore$2 = React.useSyncExternalStore !== void 0 ? React.useSyncExternalStore : shim;
        exports.useSyncExternalStore = useSyncExternalStore$2;
        if (
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ !== "undefined" &&
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop === "function"
        ) {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(new Error());
        }
      })();
    }
  },
});

// node_modules/use-sync-external-store/shim/index.js
const require_shim = __commonJS({
  "node_modules/use-sync-external-store/shim/index.js"(exports, module) {
    if (false) {
      module.exports = null;
    } else {
      module.exports = require_use_sync_external_store_shim_development();
    }
  },
});

// node_modules/use-sync-external-store/cjs/use-sync-external-store-shim/with-selector.development.js
const require_with_selector_development = __commonJS({
  "node_modules/use-sync-external-store/cjs/use-sync-external-store-shim/with-selector.development.js"(exports) {
    if (true) {
      (() => {
        if (
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ !== "undefined" &&
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart === "function"
        ) {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(new Error());
        }
        const React = require_react();
        const shim = require_shim();
        function is(x3, y6) {
          return (x3 === y6 && (x3 !== 0 || 1 / x3 === 1 / y6)) || (x3 !== x3 && y6 !== y6);
        }
        const objectIs = typeof Object.is === "function" ? Object.is : is;
        const useSyncExternalStore = shim.useSyncExternalStore;
        const useRef2 = React.useRef;
        const useEffect2 = React.useEffect;
        const useMemo = React.useMemo;
        const useDebugValue2 = React.useDebugValue;
        function useSyncExternalStoreWithSelector2(subscribe, getSnapshot, getServerSnapshot, selector, isEqual) {
          const instRef = useRef2(null);
          let inst;
          if (instRef.current === null) {
            inst = {
              hasValue: false,
              value: null,
            };
            instRef.current = inst;
          } else {
            inst = instRef.current;
          }
          const _useMemo = useMemo(() => {
              let hasMemo = false;
              let memoizedSnapshot;
              let memoizedSelection;
              const memoizedSelector = (nextSnapshot) => {
                if (!hasMemo) {
                  hasMemo = true;
                  memoizedSnapshot = nextSnapshot;
                  const _nextSelection = selector(nextSnapshot);
                  if (isEqual !== void 0) {
                    if (inst.hasValue) {
                      const currentSelection = inst.value;
                      if (isEqual(currentSelection, _nextSelection)) {
                        memoizedSelection = currentSelection;
                        return currentSelection;
                      }
                    }
                  }
                  memoizedSelection = _nextSelection;
                  return _nextSelection;
                }
                const prevSnapshot = memoizedSnapshot;
                const prevSelection = memoizedSelection;
                if (objectIs(prevSnapshot, nextSnapshot)) {
                  return prevSelection;
                }
                const nextSelection = selector(nextSnapshot);
                if (isEqual !== void 0 && isEqual(prevSelection, nextSelection)) {
                  return prevSelection;
                }
                memoizedSnapshot = nextSnapshot;
                memoizedSelection = nextSelection;
                return nextSelection;
              };
              const maybeGetServerSnapshot = getServerSnapshot === void 0 ? null : getServerSnapshot;
              const getSnapshotWithSelector = () => memoizedSelector(getSnapshot());
              const getServerSnapshotWithSelector =
                maybeGetServerSnapshot === null ? void 0 : () => memoizedSelector(maybeGetServerSnapshot());
              return [getSnapshotWithSelector, getServerSnapshotWithSelector];
            }, [getSnapshot, getServerSnapshot, selector, isEqual]);
          const getSelection = _useMemo[0];
          const getServerSelection = _useMemo[1];
          const value = useSyncExternalStore(subscribe, getSelection, getServerSelection);
          useEffect2(() => {
            inst.hasValue = true;
            inst.value = value;
          }, [value]);
          useDebugValue2(value);
          return value;
        }
        exports.useSyncExternalStoreWithSelector = useSyncExternalStoreWithSelector2;
        if (
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ !== "undefined" &&
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop === "function"
        ) {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(new Error());
        }
      })();
    }
  },
});

// node_modules/use-sync-external-store/shim/with-selector.js
const require_with_selector = __commonJS({
  "node_modules/use-sync-external-store/shim/with-selector.js"(exports, module) {
    if (false) {
      module.exports = null;
    } else {
      module.exports = require_with_selector_development();
    }
  },
});

// app/components/core/dialog.tsx
const import_react27 = __toESM(require_react(), 1);

// node_modules/@headlessui/react/dist/hooks/use-iso-morphic-effect.js
const import_react = __toESM(require_react(), 1);

// node_modules/@headlessui/react/dist/utils/env.js
const i = Object.defineProperty;
const d = (t16, e3, n7) =>
  e3 in t16 ? i(t16, e3, { enumerable: true, configurable: true, writable: true, value: n7 }) : (t16[e3] = n7);
const r = (t16, e3, n7) => (d(t16, typeof e3 !== "symbol" ? `${e3}` : e3, n7), n7);
const o = class {
  constructor() {
    r(this, "current", this.detect());
    r(this, "handoffState", "pending");
    r(this, "currentId", 0);
  }
  set(e3) {
    this.current !== e3 && ((this.handoffState = "pending"), (this.currentId = 0), (this.current = e3));
  }
  reset() {
    this.set(this.detect());
  }
  nextId() {
    return ++this.currentId;
  }
  get isServer() {
    return this.current === "server";
  }
  get isClient() {
    return this.current === "client";
  }
  detect() {
    return typeof window === "undefined" || typeof document === "undefined" ? "server" : "client";
  }
  handoff() {
    this.handoffState === "pending" && (this.handoffState = "complete");
  }
  get isHandoffComplete() {
    return this.handoffState === "complete";
  }
};
const s = new o();

// node_modules/@headlessui/react/dist/hooks/use-iso-morphic-effect.js
const l = (e3, f10) => {
  s.isServer ? (0, import_react.useEffect)(e3, f10) : (0, import_react.useLayoutEffect)(e3, f10);
};

// node_modules/@headlessui/react/dist/hooks/use-latest-value.js
const import_react2 = __toESM(require_react(), 1);
function s2(e3) {
  const r7 = (0, import_react2.useRef)(e3);
  return (
    l(() => {
      r7.current = e3;
    }, [e3]),
    r7
  );
}

// node_modules/@headlessui/react/dist/hooks/use-event.js
const import_react3 = __toESM(require_react(), 1);
const o2 = (t16) => {
  const e3 = s2(t16);
  return import_react3.default.useCallback((...r7) => e3.current(...r7), [e3]);
};

// node_modules/@headlessui/react/dist/hooks/use-disposables.js
const import_react4 = __toESM(require_react(), 1);

// node_modules/@headlessui/react/dist/utils/micro-task.js
function t3(e3) {
  typeof queueMicrotask === "function"
    ? queueMicrotask(e3)
    : Promise.resolve()
        .then(e3)
        .catch((o8) =>
          setTimeout(() => {
            throw o8;
          }),
        );
}

// node_modules/@headlessui/react/dist/utils/disposables.js
function o3() {
  const n7 = [];
  const r7 = {
      addEventListener(e3, t16, s13, a7) {
        return e3.addEventListener(t16, s13, a7), r7.add(() => e3.removeEventListener(t16, s13, a7));
      },
      requestAnimationFrame(...e3) {
        const t16 = requestAnimationFrame(...e3);
        return r7.add(() => cancelAnimationFrame(t16));
      },
      nextFrame(...e3) {
        return r7.requestAnimationFrame(() => r7.requestAnimationFrame(...e3));
      },
      setTimeout(...e3) {
        const t16 = setTimeout(...e3);
        return r7.add(() => clearTimeout(t16));
      },
      microTask(...e3) {
        const t16 = { current: true };
        return (
          t3(() => {
            t16.current && e3[0]();
          }),
          r7.add(() => {
            t16.current = false;
          })
        );
      },
      style(e3, t16, s13) {
        const a7 = e3.style.getPropertyValue(t16);
        return (
          Object.assign(e3.style, { [t16]: s13 }),
          this.add(() => {
            Object.assign(e3.style, { [t16]: a7 });
          })
        );
      },
      group(e3) {
        const t16 = o3();
        return e3(t16), this.add(() => t16.dispose());
      },
      add(e3) {
        return (
          n7.push(e3),
          () => {
            const t16 = n7.indexOf(e3);
            if (t16 >= 0) for (const s13 of n7.splice(t16, 1)) s13();
          }
        );
      },
      dispose() {
        for (const e3 of n7.splice(0)) e3();
      },
    };
  return r7;
}

// node_modules/@headlessui/react/dist/hooks/use-disposables.js
function p() {
  const [e3] = (0, import_react4.useState)(o3);
  return (0, import_react4.useEffect)(() => () => e3.dispose(), [e3]), e3;
}

// node_modules/@headlessui/react/dist/hooks/use-id.js
const import_react5 = __toESM(require_react(), 1);

// node_modules/@headlessui/react/dist/hooks/use-server-handoff-complete.js
const t4 = __toESM(require_react(), 1);
function s4() {
  const r7 = typeof document === "undefined";
  return "useSyncExternalStore" in t4
    ? ((o8) => o8.useSyncExternalStore)(t4)(
        () => () => {},
        () => false,
        () => !r7,
      )
    : false;
}
function l2() {
  const r7 = s4();
  const [e3, n7] = t4.useState(s.isHandoffComplete);
  return (
    e3 && s.isHandoffComplete === false && n7(false),
    t4.useEffect(() => {
      e3 !== true && n7(true);
    }, [e3]),
    t4.useEffect(() => s.handoff(), []),
    r7 ? false : e3
  );
}

// node_modules/@headlessui/react/dist/hooks/use-id.js
let o5;
const I =
  (o5 = import_react5.default.useId) != null
    ? o5
    : () => {
        const n7 = l2();
        const [e3, u9] = import_react5.default.useState(n7 ? () => s.nextId() : null);
        return (
          l(() => {
            e3 === null && u9(s.nextId());
          }, [e3]),
          e3 != null ? `${e3}` : void 0
        );
      };

// node_modules/@headlessui/react/dist/hooks/use-outside-click.js
const import_react8 = __toESM(require_react(), 1);

// node_modules/@headlessui/react/dist/utils/match.js
function u(r7, n7, ...a7) {
  if (r7 in n7) {
    const e3 = n7[r7];
    return typeof e3 === "function" ? e3(...a7) : e3;
  }
  const t16 = new Error(
    `Tried to handle "${r7}" but there is no handler defined. Only defined handlers are: ${Object.keys(n7)
      .map((e3) => `"${e3}"`)
      .join(", ")}.`,
  );
  throw (Error.captureStackTrace?.(t16, u), t16);
}

// node_modules/@headlessui/react/dist/utils/owner.js
function o6(r7) {
  return s.isServer
    ? null
    : r7 instanceof Node
      ? r7.ownerDocument
      : r7?.hasOwnProperty("current") && r7.current instanceof Node
        ? r7.current.ownerDocument
        : document;
}

// node_modules/@headlessui/react/dist/utils/focus-management.js
const c2 = [
  "[contentEditable=true]",
  "[tabindex]",
  "a[href]",
  "area[href]",
  "button:not([disabled])",
  "iframe",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
]
  .map((e3) => `${e3}:not([tabindex='-1'])`)
  .join(",");
const M = ((n7) => (
  (n7[(n7.First = 1)] = "First"),
  (n7[(n7.Previous = 2)] = "Previous"),
  (n7[(n7.Next = 4)] = "Next"),
  (n7[(n7.Last = 8)] = "Last"),
  (n7[(n7.WrapAround = 16)] = "WrapAround"),
  (n7[(n7.NoScroll = 32)] = "NoScroll"),
  n7
))(M || {});
const N = ((o8) => (
  (o8[(o8.Error = 0)] = "Error"),
  (o8[(o8.Overflow = 1)] = "Overflow"),
  (o8[(o8.Success = 2)] = "Success"),
  (o8[(o8.Underflow = 3)] = "Underflow"),
  o8
))(N || {});
const F = ((t16) => ((t16[(t16.Previous = -1)] = "Previous"), (t16[(t16.Next = 1)] = "Next"), t16))(F || {});
function f(e3 = document.body) {
  return e3 == null
    ? []
    : Array.from(e3.querySelectorAll(c2)).sort((r7, t16) =>
        Math.sign((r7.tabIndex || Number.MAX_SAFE_INTEGER) - (t16.tabIndex || Number.MAX_SAFE_INTEGER)),
      );
}
const T = ((t16) => ((t16[(t16.Strict = 0)] = "Strict"), (t16[(t16.Loose = 1)] = "Loose"), t16))(T || {});
function h(e3, r7 = 0) {
  let t16;
  return e3 === ((t16 = o6(e3)) == null ? void 0 : t16.body)
    ? false
    : u(r7, {
        [0]() {
          return e3.matches(c2);
        },
        [1]() {
          let l11 = e3;
          while (l11 !== null) {
            if (l11.matches(c2)) return true;
            l11 = l11.parentElement;
          }
          return false;
        },
      });
}
const w = ((t16) => ((t16[(t16.Keyboard = 0)] = "Keyboard"), (t16[(t16.Mouse = 1)] = "Mouse"), t16))(w || {});
typeof window !== "undefined" &&
  typeof document !== "undefined" &&
  (document.addEventListener(
    "keydown",
    (e3) => {
      e3.metaKey || e3.altKey || e3.ctrlKey || (document.documentElement.dataset.headlessuiFocusVisible = "");
    },
    true,
  ),
  document.addEventListener(
    "click",
    (e3) => {
      e3.detail === 1
        ? delete document.documentElement.dataset.headlessuiFocusVisible
        : e3.detail === 0 && (document.documentElement.dataset.headlessuiFocusVisible = "");
    },
    true,
  ));
function y(e3) {
  e3 == null || e3.focus({ preventScroll: true });
}
const S = ["textarea", "input"].join(",");
function H(e3) {
  let r7;
  let t16;
  return (t16 = (r7 = e3 == null ? void 0 : e3.matches) == null ? void 0 : r7.call(e3, S)) != null ? t16 : false;
}
function I2(e3, r7 = (t16) => t16) {
  return e3.slice().sort((t16, l11) => {
    const o8 = r7(t16);
    const i6 = r7(l11);
    if (o8 === null || i6 === null) return 0;
    const n7 = o8.compareDocumentPosition(i6);
    return n7 & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : n7 & Node.DOCUMENT_POSITION_PRECEDING ? 1 : 0;
  });
}
function O(e3, r7, { sorted: t16 = true, relativeTo: l11 = null, skipElements: o8 = [] } = {}) {
  const i6 = Array.isArray(e3) ? (e3.length > 0 ? e3[0].ownerDocument : document) : e3.ownerDocument;
  let n7 = Array.isArray(e3) ? (t16 ? I2(e3) : e3) : f(e3);
  o8.length > 0 && n7.length > 1 && (n7 = n7.filter((s13) => !o8.includes(s13))),
    (l11 = l11 != null ? l11 : i6.activeElement);
  const E5 = (() => {
      if (r7 & 5) return 1;
      if (r7 & 10) return -1;
      throw new Error("Missing Focus.First, Focus.Previous, Focus.Next or Focus.Last");
    })();
  const x3 = (() => {
      if (r7 & 1) return 0;
      if (r7 & 2) return Math.max(0, n7.indexOf(l11)) - 1;
      if (r7 & 4) return Math.max(0, n7.indexOf(l11)) + 1;
      if (r7 & 8) return n7.length - 1;
      throw new Error("Missing Focus.First, Focus.Previous, Focus.Next or Focus.Last");
    })();
  const p6 = r7 & 32 ? { preventScroll: true } : {};
  let d14 = 0;
  const a7 = n7.length;
  let u9;
  do {
    if (d14 >= a7 || d14 + a7 <= 0) return 0;
    let s13 = x3 + d14;
    if (r7 & 16) s13 = (s13 + a7) % a7;
    else {
      if (s13 < 0) return 3;
      if (s13 >= a7) return 1;
    }
    (u9 = n7[s13]), u9 == null || u9.focus(p6), (d14 += E5);
  } while (u9 !== i6.activeElement);
  return r7 & 6 && H(u9) && u9.select(), 2;
}

// node_modules/@headlessui/react/dist/utils/platform.js
function t6() {
  return (
    /iPhone/gi.test(window.navigator.platform) ||
    (/Mac/gi.test(window.navigator.platform) && window.navigator.maxTouchPoints > 0)
  );
}
function i2() {
  return /Android/gi.test(window.navigator.userAgent);
}
function n() {
  return t6() || i2();
}

// node_modules/@headlessui/react/dist/hooks/use-document-event.js
const import_react6 = __toESM(require_react(), 1);
function d2(e3, r7, n7) {
  const o8 = s2(r7);
  (0, import_react6.useEffect)(() => {
    function t16(u9) {
      o8.current(u9);
    }
    return document.addEventListener(e3, t16, n7), () => document.removeEventListener(e3, t16, n7);
  }, [e3, n7]);
}

// node_modules/@headlessui/react/dist/hooks/use-window-event.js
const import_react7 = __toESM(require_react(), 1);
function s5(e3, r7, n7) {
  const o8 = s2(r7);
  (0, import_react7.useEffect)(() => {
    function t16(i6) {
      o8.current(i6);
    }
    return window.addEventListener(e3, t16, n7), () => window.removeEventListener(e3, t16, n7);
  }, [e3, n7]);
}

// node_modules/@headlessui/react/dist/hooks/use-outside-click.js
function y2(s13, m10, a7 = true) {
  const i6 = (0, import_react8.useRef)(false);
  (0, import_react8.useEffect)(() => {
    requestAnimationFrame(() => {
      i6.current = a7;
    });
  }, [a7]);
  function c10(e3, r7) {
    if (!i6.current || e3.defaultPrevented) return;
    const t16 = r7(e3);
    if (t16 === null || !t16.getRootNode().contains(t16) || !t16.isConnected) return;
    const E5 = (function u9(n7) {
      return typeof n7 === "function" ? u9(n7()) : Array.isArray(n7) || n7 instanceof Set ? n7 : [n7];
    })(s13);
    for (const u9 of E5) {
      if (u9 === null) continue;
      const n7 = u9 instanceof HTMLElement ? u9 : u9.current;
      if ((n7?.contains(t16)) || (e3.composed && e3.composedPath().includes(n7))) return;
    }
    return !h(t16, T.Loose) && t16.tabIndex !== -1 && e3.preventDefault(), m10(e3, t16);
  }
  const o8 = (0, import_react8.useRef)(null);
  d2(
    "pointerdown",
    (e3) => {
      let r7;
      let t16;
      i6.current &&
        (o8.current =
          ((t16 = (r7 = e3.composedPath) == null ? void 0 : r7.call(e3)) == null ? void 0 : t16[0]) || e3.target);
    },
    true,
  ),
    d2(
      "mousedown",
      (e3) => {
        let r7;
        let t16;
        i6.current &&
          (o8.current =
            ((t16 = (r7 = e3.composedPath) == null ? void 0 : r7.call(e3)) == null ? void 0 : t16[0]) || e3.target);
      },
      true,
    ),
    d2(
      "click",
      (e3) => {
        n() || (o8.current && (c10(e3, () => o8.current), (o8.current = null)));
      },
      true,
    ),
    d2("touchend", (e3) => c10(e3, () => (e3.target instanceof HTMLElement ? e3.target : null)), true),
    s5(
      "blur",
      (e3) =>
        c10(e3, () =>
          window.document.activeElement instanceof HTMLIFrameElement ? window.document.activeElement : null,
        ),
      true,
    );
}

// node_modules/@headlessui/react/dist/hooks/use-owner.js
const import_react9 = __toESM(require_react(), 1);
function n2(...e3) {
  return (0, import_react9.useMemo)(() => o6(...e3), [...e3]);
}

// node_modules/@headlessui/react/dist/hooks/use-sync-refs.js
const import_react10 = __toESM(require_react(), 1);
const u2 = Symbol();
function T2(t16, n7 = true) {
  return Object.assign(t16, { [u2]: n7 });
}
function y3(...t16) {
  const n7 = (0, import_react10.useRef)(t16);
  (0, import_react10.useEffect)(() => {
    n7.current = t16;
  }, [t16]);
  const c10 = o2((e3) => {
    for (const o8 of n7.current) o8 != null && (typeof o8 === "function" ? o8(e3) : (o8.current = e3));
  });
  return t16.every((e3) => e3 == null || (e3 == null ? void 0 : e3[u2])) ? void 0 : c10;
}

// node_modules/@headlessui/react/dist/hooks/use-watch.js
const import_react11 = __toESM(require_react(), 1);
function m2(u9, t16) {
  const e3 = (0, import_react11.useRef)([]);
  const r7 = o2(u9);
  (0, import_react11.useEffect)(() => {
    const o8 = [...e3.current];
    for (const [n7, a7] of t16.entries())
      if (e3.current[n7] !== a7) {
        const l11 = r7(t16, o8);
        return (e3.current = t16), l11;
      }
  }, [r7, ...t16]);
}

// node_modules/@headlessui/react/dist/utils/render.js
const import_react12 = __toESM(require_react(), 1);

// node_modules/@headlessui/react/dist/utils/class-names.js
function t8(...r7) {
  return Array.from(new Set(r7.flatMap((n7) => (typeof n7 === "string" ? n7.split(" ") : []))))
    .filter(Boolean)
    .join(" ");
}

// node_modules/@headlessui/react/dist/utils/render.js
const O2 = ((n7) => (
  (n7[(n7.None = 0)] = "None"), (n7[(n7.RenderStrategy = 1)] = "RenderStrategy"), (n7[(n7.Static = 2)] = "Static"), n7
))(O2 || {});
const v = ((e3) => ((e3[(e3.Unmount = 0)] = "Unmount"), (e3[(e3.Hidden = 1)] = "Hidden"), e3))(v || {});
function C({
  ourProps: r7,
  theirProps: t16,
  slot: e3,
  defaultTag: n7,
  features: o8,
  visible: a7 = true,
  name: f10,
  mergeRefs: l11,
}) {
  l11 = l11 != null ? l11 : k;
  const s13 = R(t16, r7);
  if (a7) return m3(s13, e3, n7, f10, l11);
  const y6 = o8 != null ? o8 : 0;
  if (y6 & 2) {
    const { static: u9 = false, ...d14 } = s13;
    if (u9) return m3(d14, e3, n7, f10, l11);
  }
  if (y6 & 1) {
    const { unmount: u9 = true, ...d14 } = s13;
    return u(u9 ? 0 : 1, {
      [0]() {
        return null;
      },
      [1]() {
        return m3({ ...d14, hidden: true, style: { display: "none" } }, e3, n7, f10, l11);
      },
    });
  }
  return m3(s13, e3, n7, f10, l11);
}
function m3(r7, t16, e3, n7, o8) {
  const { as: a7 = e3, children: f10, refName: l11 = "ref", ...s13 } = F2(r7, ["unmount", "static"]);
  const y6 = r7.ref !== void 0 ? { [l11]: r7.ref } : {};
  const u9 = typeof f10 === "function" ? f10(t16) : f10;
  "className" in s13 && s13.className && typeof s13.className === "function" && (s13.className = s13.className(t16));
  const d14 = {};
  if (t16) {
    let i6 = false;
    const c10 = [];
    for (const [T5, p6] of Object.entries(t16)) typeof p6 === "boolean" && (i6 = true), p6 === true && c10.push(T5);
    i6 && (d14["data-headlessui-state"] = c10.join(" "));
  }
  if (a7 === import_react12.Fragment && Object.keys(x(s13)).length > 0) {
    if (!(0, import_react12.isValidElement)(u9) || (Array.isArray(u9) && u9.length > 1))
      throw new Error(
        [
          'Passing props on "Fragment"!',
          "",
          `The current component <${n7} /> is rendering a "Fragment".`,
          "However we need to passthrough the following props:",
          Object.keys(s13)
            .map((p6) => `  - ${p6}`)
            .join(`
`),
          "",
          "You can apply a few solutions:",
          [
            'Add an `as="..."` prop, to ensure that we render an actual element instead of a "Fragment".',
            "Render a single element as the child so that we can forward the props onto that element.",
          ]
            .map((p6) => `  - ${p6}`)
            .join(`
`),
        ].join(`
`),
      );
    const i6 = u9.props;
    const c10 =
        typeof (i6 == null ? void 0 : i6.className) === "function"
          ? (...p6) => t8(i6 == null ? void 0 : i6.className(...p6), s13.className)
          : t8(i6 == null ? void 0 : i6.className, s13.className);
    const T5 = c10 ? { className: c10 } : {};
    return (0, import_react12.cloneElement)(
      u9,
      Object.assign({}, R(u9.props, x(F2(s13, ["ref"]))), d14, y6, { ref: o8(u9.ref, y6.ref) }, T5),
    );
  }
  return (0, import_react12.createElement)(
    a7,
    Object.assign({}, F2(s13, ["ref"]), a7 !== import_react12.Fragment && y6, a7 !== import_react12.Fragment && d14),
    u9,
  );
}
function k(...r7) {
  return r7.every((t16) => t16 == null)
    ? void 0
    : (t16) => {
        for (const e3 of r7) e3 != null && (typeof e3 === "function" ? e3(t16) : (e3.current = t16));
      };
}
function R(...r7) {
  let n7;
  if (r7.length === 0) return {};
  if (r7.length === 1) return r7[0];
  const t16 = {};
  const e3 = {};
  for (const o8 of r7)
    for (const a7 in o8)
      a7.startsWith("on") && typeof o8[a7] === "function"
        ? ((n7 = e3[a7]) != null || (e3[a7] = []), e3[a7].push(o8[a7]))
        : (t16[a7] = o8[a7]);
  if (t16.disabled || t16["aria-disabled"])
    return Object.assign(t16, Object.fromEntries(Object.keys(e3).map((o8) => [o8, void 0])));
  for (const o8 in e3)
    Object.assign(t16, {
      [o8](a7, ...f10) {
        const l11 = e3[o8];
        for (const s13 of l11) {
          if ((a7 instanceof Event || (a7 == null ? void 0 : a7.nativeEvent) instanceof Event) && a7.defaultPrevented)
            return;
          s13(a7, ...f10);
        }
      },
    });
  return t16;
}
function U(r7) {
  let t16;
  return Object.assign((0, import_react12.forwardRef)(r7), {
    displayName: (t16 = r7.displayName) != null ? t16 : r7.name,
  });
}
function x(r7) {
  const t16 = Object.assign({}, r7);
  for (const e3 in t16) t16[e3] === void 0 && delete t16[e3];
  return t16;
}
function F2(r7, t16 = []) {
  const e3 = Object.assign({}, r7);
  for (const n7 of t16) n7 in e3 && delete e3[n7];
  return e3;
}

// node_modules/@headlessui/react/dist/internal/hidden.js
const p2 = "div";
const s7 = ((e3) => (
  (e3[(e3.None = 1)] = "None"), (e3[(e3.Focusable = 2)] = "Focusable"), (e3[(e3.Hidden = 4)] = "Hidden"), e3
))(s7 || {});
function l4(d14, o8) {
  let n7;
  const { features: t16 = 1, ...e3 } = d14;
  const r7 = {
      ref: o8,
      "aria-hidden": (t16 & 2) === 2 ? true : (n7 = e3["aria-hidden"]) != null ? n7 : void 0,
      style: {
        position: "fixed",
        top: 1,
        left: 1,
        width: 1,
        height: 0,
        padding: 0,
        margin: -1,
        overflow: "hidden",
        clip: "rect(0, 0, 0, 0)",
        whiteSpace: "nowrap",
        borderWidth: "0",
        ...((t16 & 4) === 4 && (t16 & 2) !== 2 && { display: "none" }),
      },
    };
  return C({ ourProps: r7, theirProps: e3, slot: {}, defaultTag: p2, name: "Hidden" });
}
const f4 = U(l4);

// node_modules/@headlessui/react/dist/internal/open-closed.js
const import_react13 = __toESM(require_react(), 1);
const n3 = (0, import_react13.createContext)(null);
n3.displayName = "OpenClosedContext";
const d5 = ((e3) => (
  (e3[(e3.Open = 1)] = "Open"),
  (e3[(e3.Closed = 2)] = "Closed"),
  (e3[(e3.Closing = 4)] = "Closing"),
  (e3[(e3.Opening = 8)] = "Opening"),
  e3
))(d5 || {});
function u3() {
  return (0, import_react13.useContext)(n3);
}
function s8({ value: o8, children: r7 }) {
  return import_react13.default.createElement(n3.Provider, { value: o8 }, r7);
}

// node_modules/@headlessui/react/dist/utils/document-ready.js
function t10(n7) {
  function e3() {
    document.readyState !== "loading" && (n7(), document.removeEventListener("DOMContentLoaded", e3));
  }
  typeof window !== "undefined" &&
    typeof document !== "undefined" &&
    (document.addEventListener("DOMContentLoaded", e3), e3());
}

// node_modules/@headlessui/react/dist/utils/active-element-history.js
let t11 = [];
t10(() => {
  function e3(n7) {
    n7.target instanceof HTMLElement &&
      n7.target !== document.body &&
      t11[0] !== n7.target &&
      (t11.unshift(n7.target), (t11 = t11.filter((r7) => r7?.isConnected)), t11.splice(10));
  }
  window.addEventListener("click", e3, { capture: true }),
    window.addEventListener("mousedown", e3, { capture: true }),
    window.addEventListener("focus", e3, { capture: true }),
    document.body.addEventListener("click", e3, { capture: true }),
    document.body.addEventListener("mousedown", e3, { capture: true }),
    document.body.addEventListener("focus", e3, { capture: true });
});

// node_modules/@headlessui/react/dist/utils/bugs.js
function r2(n7) {
  let e3 = n7.parentElement;
  let l11 = null;
  while (e3 && !(e3 instanceof HTMLFieldSetElement))
    e3 instanceof HTMLLegendElement && (l11 = e3), (e3 = e3.parentElement);
  const t16 = (e3 == null ? void 0 : e3.getAttribute("disabled")) === "";
  return t16 && i4(l11) ? false : t16;
}
function i4(n7) {
  if (!n7) return false;
  let e3 = n7.previousElementSibling;
  while (e3 !== null) {
    if (e3 instanceof HTMLLegendElement) return false;
    e3 = e3.previousElementSibling;
  }
  return true;
}

// node_modules/@headlessui/react/dist/components/keyboard.js
const o7 = ((r7) => (
  (r7.Space = " "),
  (r7.Enter = "Enter"),
  (r7.Escape = "Escape"),
  (r7.Backspace = "Backspace"),
  (r7.Delete = "Delete"),
  (r7.ArrowLeft = "ArrowLeft"),
  (r7.ArrowUp = "ArrowUp"),
  (r7.ArrowRight = "ArrowRight"),
  (r7.ArrowDown = "ArrowDown"),
  (r7.Home = "Home"),
  (r7.End = "End"),
  (r7.PageUp = "PageUp"),
  (r7.PageDown = "PageDown"),
  (r7.Tab = "Tab"),
  r7
))(o7 || {});

// node_modules/@headlessui/react/dist/components/dialog/dialog.js
const import_react24 = __toESM(require_react(), 1);

// node_modules/@headlessui/react/dist/components/focus-trap/focus-trap.js
const import_react18 = __toESM(require_react(), 1);

// node_modules/@headlessui/react/dist/hooks/use-event-listener.js
const import_react14 = __toESM(require_react(), 1);
function E2(n7, e3, a7, t16) {
  const i6 = s2(a7);
  (0, import_react14.useEffect)(() => {
    n7 = n7 != null ? n7 : window;
    function r7(o8) {
      i6.current(o8);
    }
    return n7.addEventListener(e3, r7, t16), () => n7.removeEventListener(e3, r7, t16);
  }, [n7, e3, t16]);
}

// node_modules/@headlessui/react/dist/hooks/use-is-mounted.js
const import_react15 = __toESM(require_react(), 1);
function f5() {
  const e3 = (0, import_react15.useRef)(false);
  return (
    l(
      () => (
        (e3.current = true),
        () => {
          e3.current = false;
        }
      ),
      [],
    ),
    e3
  );
}

// node_modules/@headlessui/react/dist/hooks/use-on-unmount.js
const import_react16 = __toESM(require_react(), 1);
function c3(t16) {
  const r7 = o2(t16);
  const e3 = (0, import_react16.useRef)(false);
  (0, import_react16.useEffect)(
    () => (
      (e3.current = false),
      () => {
        (e3.current = true),
          t3(() => {
            e3.current && r7();
          });
      }
    ),
    [r7],
  );
}

// node_modules/@headlessui/react/dist/hooks/use-tab-direction.js
const import_react17 = __toESM(require_react(), 1);
const s9 = ((r7) => ((r7[(r7.Forwards = 0)] = "Forwards"), (r7[(r7.Backwards = 1)] = "Backwards"), r7))(s9 || {});
function n5() {
  const e3 = (0, import_react17.useRef)(0);
  return (
    s5(
      "keydown",
      (o8) => {
        o8.key === "Tab" && (e3.current = o8.shiftKey ? 1 : 0);
      },
      true,
    ),
    e3
  );
}

// node_modules/@headlessui/react/dist/components/focus-trap/focus-trap.js
function P2(t16) {
  if (!t16) return /* @__PURE__ */ new Set();
  if (typeof t16 === "function") return new Set(t16());
  const n7 = /* @__PURE__ */ new Set();
  for (const e3 of t16.current) e3.current instanceof HTMLElement && n7.add(e3.current);
  return n7;
}
const X = "div";
const _ = ((r7) => (
  (r7[(r7.None = 1)] = "None"),
  (r7[(r7.InitialFocus = 2)] = "InitialFocus"),
  (r7[(r7.TabLock = 4)] = "TabLock"),
  (r7[(r7.FocusLock = 8)] = "FocusLock"),
  (r7[(r7.RestoreFocus = 16)] = "RestoreFocus"),
  (r7[(r7.All = 30)] = "All"),
  r7
))(_ || {});
function z(t16, n7) {
  const e3 = (0, import_react18.useRef)(null);
  const o8 = y3(e3, n7);
  let { initialFocus: l11, containers: c10, features: r7 = 30, ...s13 } = t16;
  l2() || (r7 = 1);
  const i6 = n2(e3);
  Y({ ownerDocument: i6 }, Boolean(r7 & 16));
  const u9 = Z({ ownerDocument: i6, container: e3, initialFocus: l11 }, Boolean(r7 & 2));
  $({ ownerDocument: i6, container: e3, containers: c10, previousActiveElement: u9 }, Boolean(r7 & 8));
  const y6 = n5();
  const R3 = o2((a7) => {
      const m10 = e3.current;
      if (!m10) return;
      ((B) => B())(() => {
        u(y6.current, {
          [s9.Forwards]: () => {
            O(m10, M.First, { skipElements: [a7.relatedTarget] });
          },
          [s9.Backwards]: () => {
            O(m10, M.Last, { skipElements: [a7.relatedTarget] });
          },
        });
      });
    });
  const h5 = p();
  const H3 = (0, import_react18.useRef)(false);
  const j3 = {
      ref: o8,
      onKeyDown(a7) {
        a7.key === "Tab" &&
          ((H3.current = true),
          h5.requestAnimationFrame(() => {
            H3.current = false;
          }));
      },
      onBlur(a7) {
        const m10 = P2(c10);
        e3.current instanceof HTMLElement && m10.add(e3.current);
        const T5 = a7.relatedTarget;
        T5 instanceof HTMLElement &&
          T5.dataset.headlessuiFocusGuard !== "true" &&
          (S3(m10, T5) ||
            (H3.current
              ? O(
                  e3.current,
                  u(y6.current, { [s9.Forwards]: () => M.Next, [s9.Backwards]: () => M.Previous }) | M.WrapAround,
                  { relativeTo: a7.target },
                )
              : a7.target instanceof HTMLElement && y(a7.target)));
      },
    };
  return import_react18.default.createElement(
    import_react18.default.Fragment,
    null,
    Boolean(r7 & 4) &&
      import_react18.default.createElement(f4, {
        as: "button",
        type: "button",
        "data-headlessui-focus-guard": true,
        onFocus: R3,
        features: s7.Focusable,
      }),
    C({ ourProps: j3, theirProps: s13, defaultTag: X, name: "FocusTrap" }),
    Boolean(r7 & 4) &&
      import_react18.default.createElement(f4, {
        as: "button",
        type: "button",
        "data-headlessui-focus-guard": true,
        onFocus: R3,
        features: s7.Focusable,
      }),
  );
}
const D = U(z);
const de = Object.assign(D, { features: _ });
function Q(t16 = true) {
  const n7 = (0, import_react18.useRef)(t11.slice());
  return (
    m2(
      ([e3], [o8]) => {
        o8 === true &&
          e3 === false &&
          t3(() => {
            n7.current.splice(0);
          }),
          o8 === false && e3 === true && (n7.current = t11.slice());
      },
      [t16, t11, n7],
    ),
    o2(() => {
      let e3;
      return (e3 = n7.current.find((o8) => o8?.isConnected)) != null ? e3 : null;
    })
  );
}
function Y({ ownerDocument: t16 }, n7) {
  const e3 = Q(n7);
  m2(() => {
    n7 || ((t16 == null ? void 0 : t16.activeElement) === (t16 == null ? void 0 : t16.body) && y(e3()));
  }, [n7]),
    c3(() => {
      n7 && y(e3());
    });
}
function Z({ ownerDocument: t16, container: n7, initialFocus: e3 }, o8) {
  const l11 = (0, import_react18.useRef)(null);
  const c10 = f5();
  return (
    m2(() => {
      if (!o8) return;
      const r7 = n7.current;
      r7 &&
        t3(() => {
          if (!c10.current) return;
          const s13 = t16 == null ? void 0 : t16.activeElement;
          if (e3?.current) {
            if ((e3 == null ? void 0 : e3.current) === s13) {
              l11.current = s13;
              return;
            }
          } else if (r7.contains(s13)) {
            l11.current = s13;
            return;
          }
          e3?.current
            ? y(e3.current)
            : O(r7, M.First) === N.Error && console.warn("There are no focusable elements inside the <FocusTrap />"),
            (l11.current = t16 == null ? void 0 : t16.activeElement);
        });
    }, [o8]),
    l11
  );
}
function $({ ownerDocument: t16, container: n7, containers: e3, previousActiveElement: o8 }, l11) {
  const c10 = f5();
  E2(
    t16 == null ? void 0 : t16.defaultView,
    "focus",
    (r7) => {
      if (!l11 || !c10.current) return;
      const s13 = P2(e3);
      n7.current instanceof HTMLElement && s13.add(n7.current);
      const i6 = o8.current;
      if (!i6) return;
      const u9 = r7.target;
      u9 && u9 instanceof HTMLElement
        ? S3(s13, u9)
          ? ((o8.current = u9), y(u9))
          : (r7.preventDefault(), r7.stopPropagation(), y(i6))
        : y(o8.current);
    },
    true,
  );
}
function S3(t16, n7) {
  for (const e3 of t16) if (e3.contains(n7)) return true;
  return false;
}

// node_modules/@headlessui/react/dist/components/portal/portal.js
const import_react20 = __toESM(require_react(), 1);
const import_react_dom = __toESM(require_react_dom(), 1);

// node_modules/@headlessui/react/dist/internal/portal-force-root.js
const import_react19 = __toESM(require_react(), 1);
const e = (0, import_react19.createContext)(false);
function a2() {
  return (0, import_react19.useContext)(e);
}
function l6(o8) {
  return import_react19.default.createElement(e.Provider, { value: o8.force }, o8.children);
}

// node_modules/@headlessui/react/dist/components/portal/portal.js
function F3(p6) {
  const n7 = a2();
  const l11 = (0, import_react20.useContext)(_2);
  const e3 = n2(p6);
  const [a7, o8] = (0, import_react20.useState)(() => {
      if ((!n7 && l11 !== null) || s.isServer) return null;
      const t16 = e3 == null ? void 0 : e3.getElementById("headlessui-portal-root");
      if (t16) return t16;
      if (e3 === null) return null;
      const r7 = e3.createElement("div");
      return r7.setAttribute("id", "headlessui-portal-root"), e3.body.appendChild(r7);
    });
  return (
    (0, import_react20.useEffect)(() => {
      a7 !== null && ((e3?.body.contains(a7)) || e3 == null || e3.body.appendChild(a7));
    }, [a7, e3]),
    (0, import_react20.useEffect)(() => {
      n7 || (l11 !== null && o8(l11.current));
    }, [l11, o8, n7]),
    a7
  );
}
const U2 = import_react20.Fragment;
function N3(p6, n7) {
  const l11 = p6;
  const e3 = (0, import_react20.useRef)(null);
  const a7 = y3(
      T2((u9) => {
        e3.current = u9;
      }),
      n7,
    );
  const o8 = n2(e3);
  const t16 = F3(e3);
  const [r7] = (0, import_react20.useState)(() => {
      let u9;
      return s.isServer ? null : (u9 = o8 == null ? void 0 : o8.createElement("div")) != null ? u9 : null;
    });
  const i6 = (0, import_react20.useContext)(f6);
  const v3 = l2();
  return (
    l(() => {
      !t16 || !r7 || t16.contains(r7) || (r7.setAttribute("data-headlessui-portal", ""), t16.appendChild(r7));
    }, [t16, r7]),
    l(() => {
      if (r7 && i6) return i6.register(r7);
    }, [i6, r7]),
    c3(() => {
      let u9;
      !t16 ||
        !r7 ||
        (r7 instanceof Node && t16.contains(r7) && t16.removeChild(r7),
        t16.childNodes.length <= 0 && ((u9 = t16.parentElement) == null || u9.removeChild(t16)));
    }),
    v3
      ? !t16 || !r7
        ? null
        : (0, import_react_dom.createPortal)(
            C({ ourProps: { ref: a7 }, theirProps: l11, defaultTag: U2, name: "Portal" }),
            r7,
          )
      : null
  );
}
const S4 = import_react20.Fragment;
const _2 = (0, import_react20.createContext)(null);
function j2(p6, n7) {
  const { target: l11, ...e3 } = p6;
  const o8 = { ref: y3(n7) };
  return import_react20.default.createElement(
    _2.Provider,
    { value: l11 },
    C({ ourProps: o8, theirProps: e3, defaultTag: S4, name: "Popover.Group" }),
  );
}
const f6 = (0, import_react20.createContext)(null);
function ee() {
  const p6 = (0, import_react20.useContext)(f6);
  const n7 = (0, import_react20.useRef)([]);
  const l11 = o2((o8) => (n7.current.push(o8), p6?.register(o8), () => e3(o8)));
  const e3 = o2((o8) => {
      const t16 = n7.current.indexOf(o8);
      t16 !== -1 && n7.current.splice(t16, 1), p6?.unregister(o8);
    });
  const a7 = (0, import_react20.useMemo)(() => ({ register: l11, unregister: e3, portals: n7 }), [l11, e3, n7]);
  return [
    n7,
    (0, import_react20.useMemo)(
      () =>
        ({ children: t16 }) =>
          import_react20.default.createElement(f6.Provider, { value: a7 }, t16),
      [a7],
    ),
  ];
}
const D2 = U(N3);
const I3 = U(j2);
const te = Object.assign(D2, { Group: I3 });

// node_modules/@headlessui/react/dist/use-sync-external-store-shim/index.js
const e2 = __toESM(require_react(), 1);

// node_modules/@headlessui/react/dist/use-sync-external-store-shim/useSyncExternalStoreShimClient.js
const l7 = __toESM(require_react(), 1);
function i5(e3, t16) {
  return (e3 === t16 && (e3 !== 0 || 1 / e3 === 1 / t16)) || (e3 !== e3 && t16 !== t16);
}
const d9 = typeof Object.is === "function" ? Object.is : i5;
const { useState: u5, useEffect: h3, useLayoutEffect: f7, useDebugValue: p4 } = l7;
function y4(e3, t16, c10) {
  const a7 = t16();
  const [{ inst: n7 }, o8] = u5({ inst: { value: a7, getSnapshot: t16 } });
  return (
    f7(() => {
      (n7.value = a7), (n7.getSnapshot = t16), r5(n7) && o8({ inst: n7 });
    }, [e3, a7, t16]),
    h3(
      () => (
        r5(n7) && o8({ inst: n7 }),
        e3(() => {
          r5(n7) && o8({ inst: n7 });
        })
      ),
      [e3],
    ),
    p4(a7),
    a7
  );
}
function r5(e3) {
  const t16 = e3.getSnapshot;
  const c10 = e3.value;
  try {
    const a7 = t16();
    return !d9(c10, a7);
  } catch {
    return true;
  }
}

// node_modules/@headlessui/react/dist/use-sync-external-store-shim/useSyncExternalStoreShimServer.js
function t14(r7, e3, n7) {
  return e3();
}

// node_modules/@headlessui/react/dist/use-sync-external-store-shim/index.js
const r6 =
  typeof window !== "undefined" &&
  typeof window.document !== "undefined" &&
  typeof window.document.createElement !== "undefined";
const s11 = !r6;
const c5 = s11 ? t14 : y4;
const a3 = "useSyncExternalStore" in e2 ? ((n7) => n7.useSyncExternalStore)(e2) : c5;

// node_modules/@headlessui/react/dist/hooks/use-store.js
function S5(t16) {
  return a3(t16.subscribe, t16.getSnapshot, t16.getSnapshot);
}

// node_modules/@headlessui/react/dist/utils/store.js
function a4(o8, r7) {
  let t16 = o8();
  const n7 = /* @__PURE__ */ new Set();
  return {
    getSnapshot() {
      return t16;
    },
    subscribe(e3) {
      return n7.add(e3), () => n7.delete(e3);
    },
    dispatch(e3, ...s13) {
      const i6 = r7[e3].call(t16, ...s13);
      i6 && ((t16 = i6), n7.forEach((c10) => c10()));
    },
  };
}

// node_modules/@headlessui/react/dist/hooks/document-overflow/adjust-scrollbar-padding.js
function c6() {
  let o8;
  return {
    before({ doc: e3 }) {
      let l11;
      const n7 = e3.documentElement;
      o8 = ((l11 = e3.defaultView) != null ? l11 : window).innerWidth - n7.clientWidth;
    },
    after({ doc: e3, d: n7 }) {
      const t16 = e3.documentElement;
      const l11 = t16.clientWidth - t16.offsetWidth;
      const r7 = o8 - l11;
      n7.style(t16, "paddingRight", `${r7}px`);
    },
  };
}

// node_modules/@headlessui/react/dist/hooks/document-overflow/handle-ios-locking.js
function d10() {
  return t6()
    ? {
        before({ doc: r7, d: l11, meta: c10 }) {
          function o8(a7) {
            return c10.containers.flatMap((n7) => n7()).some((n7) => n7.contains(a7));
          }
          l11.microTask(() => {
            let s13;
            if (window.getComputedStyle(r7.documentElement).scrollBehavior !== "auto") {
              const t16 = o3();
              t16.style(r7.documentElement, "scrollBehavior", "auto"),
                l11.add(() => l11.microTask(() => t16.dispose()));
            }
            const a7 = (s13 = window.scrollY) != null ? s13 : window.pageYOffset;
            let n7 = null;
            l11.addEventListener(
              r7,
              "click",
              (t16) => {
                if (t16.target instanceof HTMLElement)
                  try {
                    const e3 = t16.target.closest("a");
                    if (!e3) return;
                    const { hash: f10 } = new URL(e3.href);
                    const i6 = r7.querySelector(f10);
                    i6 && !o8(i6) && (n7 = i6);
                  } catch {}
              },
              true,
            ),
              l11.addEventListener(r7, "touchstart", (t16) => {
                if (t16.target instanceof HTMLElement)
                  if (o8(t16.target)) {
                    let e3 = t16.target;
                    while (e3.parentElement && o8(e3.parentElement)) e3 = e3.parentElement;
                    l11.style(e3, "overscrollBehavior", "contain");
                  } else l11.style(t16.target, "touchAction", "none");
              }),
              l11.addEventListener(
                r7,
                "touchmove",
                (t16) => {
                  if (t16.target instanceof HTMLElement)
                    if (o8(t16.target)) {
                      let e3 = t16.target;
                      while (
                        e3.parentElement &&
                        e3.dataset.headlessuiPortal !== "" &&
                        !(e3.scrollHeight > e3.clientHeight || e3.scrollWidth > e3.clientWidth)
                      )
                        e3 = e3.parentElement;
                      e3.dataset.headlessuiPortal === "" && t16.preventDefault();
                    } else t16.preventDefault();
                },
                { passive: false },
              ),
              l11.add(() => {
                let e3;
                const t16 = (e3 = window.scrollY) != null ? e3 : window.pageYOffset;
                a7 !== t16 && window.scrollTo(0, a7),
                  n7?.isConnected && (n7.scrollIntoView({ block: "nearest" }), (n7 = null));
              });
          });
        },
      }
    : {};
}

// node_modules/@headlessui/react/dist/hooks/document-overflow/prevent-scroll.js
function l8() {
  return {
    before({ doc: e3, d: o8 }) {
      o8.style(e3.documentElement, "overflow", "hidden");
    },
  };
}

// node_modules/@headlessui/react/dist/hooks/document-overflow/overflow-store.js
function m5(e3) {
  const n7 = {};
  for (const t16 of e3) Object.assign(n7, t16(n7));
  return n7;
}
const a5 = a4(() => /* @__PURE__ */ new Map(), {
  PUSH(e3, n7) {
    let o8;
    const t16 = (o8 = this.get(e3)) != null ? o8 : { doc: e3, count: 0, d: o3(), meta: /* @__PURE__ */ new Set() };
    return t16.count++, t16.meta.add(n7), this.set(e3, t16), this;
  },
  POP(e3, n7) {
    const t16 = this.get(e3);
    return t16 && (t16.count--, t16.meta.delete(n7)), this;
  },
  SCROLL_PREVENT({ doc: e3, d: n7, meta: t16 }) {
    const o8 = { doc: e3, d: n7, meta: m5(t16) };
    const c10 = [d10(), c6(), l8()];
    c10.forEach(({ before: r7 }) => (r7 == null ? void 0 : r7(o8))),
      c10.forEach(({ after: r7 }) => (r7 == null ? void 0 : r7(o8)));
  },
  SCROLL_ALLOW({ d: e3 }) {
    e3.dispose();
  },
  TEARDOWN({ doc: e3 }) {
    this.delete(e3);
  },
});
a5.subscribe(() => {
  const e3 = a5.getSnapshot();
  const n7 = /* @__PURE__ */ new Map();
  for (const [t16] of e3) n7.set(t16, t16.documentElement.style.overflow);
  for (const t16 of e3.values()) {
    const o8 = n7.get(t16.doc) === "hidden";
    const c10 = t16.count !== 0;
    ((c10 && !o8) || (!c10 && o8)) && a5.dispatch(t16.count > 0 ? "SCROLL_PREVENT" : "SCROLL_ALLOW", t16),
      t16.count === 0 && a5.dispatch("TEARDOWN", t16);
  }
});

// node_modules/@headlessui/react/dist/hooks/document-overflow/use-document-overflow.js
function p5(e3, r7, n7) {
  const f10 = S5(a5);
  const o8 = e3 ? f10.get(e3) : void 0;
  const i6 = o8 ? o8.count > 0 : false;
  return (
    l(() => {
      if (!(!e3 || !r7)) return a5.dispatch("PUSH", e3, n7), () => a5.dispatch("POP", e3, n7);
    }, [r7, e3]),
    i6
  );
}

// node_modules/@headlessui/react/dist/hooks/use-inert.js
const u6 = /* @__PURE__ */ new Map();
const t15 = /* @__PURE__ */ new Map();
function b(r7, l11 = true) {
  l(() => {
    let o8;
    if (!l11) return;
    const e3 = typeof r7 === "function" ? r7() : r7.current;
    if (!e3) return;
    function a7() {
      let d14;
      if (!e3) return;
      const i6 = (d14 = t15.get(e3)) != null ? d14 : 1;
      if ((i6 === 1 ? t15.delete(e3) : t15.set(e3, i6 - 1), i6 !== 1)) return;
      const n7 = u6.get(e3);
      n7 &&
        (n7["aria-hidden"] === null
          ? e3.removeAttribute("aria-hidden")
          : e3.setAttribute("aria-hidden", n7["aria-hidden"]),
        (e3.inert = n7.inert),
        u6.delete(e3));
    }
    const f10 = (o8 = t15.get(e3)) != null ? o8 : 0;
    return (
      t15.set(e3, f10 + 1),
      f10 !== 0 ||
        (u6.set(e3, { "aria-hidden": e3.getAttribute("aria-hidden"), inert: e3.inert }),
        e3.setAttribute("aria-hidden", "true"),
        (e3.inert = true)),
      a7
    );
  }, [r7, l11]);
}

// node_modules/@headlessui/react/dist/hooks/use-root-containers.js
const import_react21 = __toESM(require_react(), 1);
function N4({ defaultContainers: o8 = [], portals: r7, mainTreeNodeRef: u9 } = {}) {
  let f10;
  const t16 = (0, import_react21.useRef)((f10 = u9 == null ? void 0 : u9.current) != null ? f10 : null);
  const l11 = n2(t16);
  const c10 = o2(() => {
      let i6;
      let s13;
      let a7;
      const n7 = [];
      for (const e3 of o8)
        e3 !== null &&
          (e3 instanceof HTMLElement
            ? n7.push(e3)
            : "current" in e3 && e3.current instanceof HTMLElement && n7.push(e3.current));
      if (r7?.current) for (const e3 of r7.current) n7.push(e3);
      for (const e3 of (i6 = l11 == null ? void 0 : l11.querySelectorAll("html > *, body > *")) != null ? i6 : [])
        e3 !== document.body &&
          e3 !== document.head &&
          e3 instanceof HTMLElement &&
          e3.id !== "headlessui-portal-root" &&
          (e3.contains(t16.current) ||
            e3.contains((a7 = (s13 = t16.current) == null ? void 0 : s13.getRootNode()) == null ? void 0 : a7.host) ||
            n7.some((L) => e3.contains(L)) ||
            n7.push(e3));
      return n7;
    });
  return {
    resolveContainers: c10,
    contains: o2((n7) => c10().some((i6) => i6.contains(n7))),
    mainTreeNodeRef: t16,
    MainTreeNode: (0, import_react21.useMemo)(
      () => () => (u9 != null ? null : import_react21.default.createElement(f4, { features: s7.Hidden, ref: t16 })),
      [t16, u9],
    ),
  };
}

// node_modules/@headlessui/react/dist/internal/stack-context.js
const import_react22 = __toESM(require_react(), 1);
const a6 = (0, import_react22.createContext)(() => {});
a6.displayName = "StackContext";
const s12 = ((e3) => ((e3[(e3.Add = 0)] = "Add"), (e3[(e3.Remove = 1)] = "Remove"), e3))(s12 || {});
function x2() {
  return (0, import_react22.useContext)(a6);
}
function b2({ children: i6, onUpdate: r7, type: e3, element: n7, enabled: u9 }) {
  const l11 = x2();
  const o8 = o2((...t16) => {
      r7 == null || r7(...t16), l11(...t16);
    });
  return (
    l(() => {
      const t16 = u9 === void 0 || u9 === true;
      return (
        t16 && o8(0, e3, n7),
        () => {
          t16 && o8(1, e3, n7);
        }
      );
    }, [o8, e3, n7, u9]),
    import_react22.default.createElement(a6.Provider, { value: o8 }, i6)
  );
}

// node_modules/@headlessui/react/dist/components/description/description.js
const import_react23 = __toESM(require_react(), 1);
const d13 = (0, import_react23.createContext)(null);
function f8() {
  const r7 = (0, import_react23.useContext)(d13);
  if (r7 === null) {
    const t16 = new Error("You used a <Description /> component, but it is not inside a relevant parent.");
    throw (Error.captureStackTrace?.(t16, f8), t16);
  }
  return r7;
}
function w2() {
  const [r7, t16] = (0, import_react23.useState)([]);
  return [
    r7.length > 0 ? r7.join(" ") : void 0,
    (0, import_react23.useMemo)(
      () => (e3) => {
        const i6 = o2(
            (s13) => (
              t16((o8) => [...o8, s13]),
              () =>
                t16((o8) => {
                  const p6 = o8.slice();
                  const c10 = p6.indexOf(s13);
                  return c10 !== -1 && p6.splice(c10, 1), p6;
                })
            ),
          );
        const n7 = (0, import_react23.useMemo)(
            () => ({ register: i6, slot: e3.slot, name: e3.name, props: e3.props }),
            [i6, e3.slot, e3.name, e3.props],
          );
        return import_react23.default.createElement(d13.Provider, { value: n7 }, e3.children);
      },
      [t16],
    ),
  ];
}
const I4 = "p";
function S6(r7, t16) {
  const a7 = I();
  const { id: e3 = `headlessui-description-${a7}`, ...i6 } = r7;
  const n7 = f8();
  const s13 = y3(t16);
  l(() => n7.register(e3), [e3, n7.register]);
  const o8 = { ref: s13, ...n7.props, id: e3 };
  return C({ ourProps: o8, theirProps: i6, slot: n7.slot || {}, defaultTag: I4, name: n7.name || "Description" });
}
const h4 = U(S6);
const G = Object.assign(h4, {});

// node_modules/@headlessui/react/dist/components/dialog/dialog.js
const Me = ((r7) => ((r7[(r7.Open = 0)] = "Open"), (r7[(r7.Closed = 1)] = "Closed"), r7))(Me || {});
const we = ((e3) => ((e3[(e3.SetTitleId = 0)] = "SetTitleId"), e3))(we || {});
const He = {
  [0](t16, e3) {
    return t16.titleId === e3.id ? t16 : { ...t16, titleId: e3.id };
  },
};
const I5 = (0, import_react24.createContext)(null);
I5.displayName = "DialogContext";
function b3(t16) {
  const e3 = (0, import_react24.useContext)(I5);
  if (e3 === null) {
    const r7 = new Error(`<${t16} /> is missing a parent <Dialog /> component.`);
    throw (Error.captureStackTrace?.(r7, b3), r7);
  }
  return e3;
}
function Be(t16, e3, r7 = () => [document.body]) {
  p5(t16, e3, (i6) => {
    let n7;
    return { containers: [...((n7 = i6.containers) != null ? n7 : []), r7] };
  });
}
function Ge(t16, e3) {
  return u(e3.type, He, t16, e3);
}
const Ne = "div";
const Ue = O2.RenderStrategy | O2.Static;
function We(t16, e3) {
  const r7 = I();
  let {
      id: i6 = `headlessui-dialog-${r7}`,
      open: n7,
      onClose: l11,
      initialFocus: s13,
      role: a7 = "dialog",
      __demoMode: T5 = false,
      ...m10
    } = t16;
  const [M5, f10] = (0, import_react24.useState)(0);
  const U4 = (0, import_react24.useRef)(false);
  a7 = (() =>
    a7 === "dialog" || a7 === "alertdialog"
      ? a7
      : (U4.current ||
          ((U4.current = true),
          console.warn(
            `Invalid role [${a7}] passed to <Dialog />. Only \`dialog\` and and \`alertdialog\` are supported. Using \`dialog\` instead.`,
          )),
        "dialog"))();
  const E5 = u3();
  n7 === void 0 && E5 !== null && (n7 = (E5 & d5.Open) === d5.Open);
  const D5 = (0, import_react24.useRef)(null);
  const ee3 = y3(D5, e3);
  const g4 = n2(D5);
  const W = t16.hasOwnProperty("open") || E5 !== null;
  const $3 = t16.hasOwnProperty("onClose");
  if (!W && !$3) throw new Error("You have to provide an `open` and an `onClose` prop to the `Dialog` component.");
  if (!W) throw new Error("You provided an `onClose` prop to the `Dialog`, but forgot an `open` prop.");
  if (!$3) throw new Error("You provided an `open` prop to the `Dialog`, but forgot an `onClose` prop.");
  if (typeof n7 !== "boolean")
    throw new Error(`You provided an \`open\` prop to the \`Dialog\`, but the value is not a boolean. Received: ${n7}`);
  if (typeof l11 !== "function")
    throw new Error(
      `You provided an \`onClose\` prop to the \`Dialog\`, but the value is not a function. Received: ${l11}`,
    );
  const p6 = n7 ? 0 : 1;
  const [h5, te2] = (0, import_react24.useReducer)(Ge, {
      titleId: null,
      descriptionId: null,
      panelRef: (0, import_react24.createRef)(),
    });
  const P4 = o2(() => l11(false));
  const Y2 = o2((o8) => te2({ type: 0, id: o8 }));
  const S8 = l2() ? (T5 ? false : p6 === 0) : false;
  const x3 = M5 > 1;
  const j3 = (0, import_react24.useContext)(I5) !== null;
  const [oe, re] = ee();
  const ne = {
      get current() {
        let o8;
        return (o8 = h5.panelRef.current) != null ? o8 : D5.current;
      },
    };
  const { resolveContainers: w3, mainTreeNodeRef: L, MainTreeNode: le2 } = N4({ portals: oe, defaultContainers: [ne] });
  const ae2 = x3 ? "parent" : "leaf";
  const J2 = E5 !== null ? (E5 & d5.Closing) === d5.Closing : false;
  const ie = (() => (j3 || J2 ? false : S8))();
  const se2 = (0, import_react24.useCallback)(() => {
      let o8;
      let c10;
      return (c10 = Array.from((o8 = g4 == null ? void 0 : g4.querySelectorAll("body > *")) != null ? o8 : []).find(
        (d14) => (d14.id === "headlessui-portal-root" ? false : d14.contains(L.current) && d14 instanceof HTMLElement),
      )) != null
        ? c10
        : null;
    }, [L]);
  b(se2, ie);
  const pe = (() => (x3 ? true : S8))();
  const de2 = (0, import_react24.useCallback)(() => {
      let o8;
      let c10;
      return (c10 = Array.from(
        (o8 = g4 == null ? void 0 : g4.querySelectorAll("[data-headlessui-portal]")) != null ? o8 : [],
      ).find((d14) => d14.contains(L.current) && d14 instanceof HTMLElement)) != null
        ? c10
        : null;
    }, [L]);
  b(de2, pe);
  const ue2 = (() => !(!S8 || x3))();
  y2(w3, P4, ue2);
  const fe = (() => !(x3 || p6 !== 0))();
  E2(g4 == null ? void 0 : g4.defaultView, "keydown", (o8) => {
    fe && (o8.defaultPrevented || (o8.key === o7.Escape && (o8.preventDefault(), o8.stopPropagation(), P4())));
  });
  const ge = (() => !(J2 || p6 !== 0 || j3))();
  Be(g4, ge, w3),
    (0, import_react24.useEffect)(() => {
      if (p6 !== 0 || !D5.current) return;
      const o8 = new ResizeObserver((c10) => {
        for (const d14 of c10) {
          const F5 = d14.target.getBoundingClientRect();
          F5.x === 0 && F5.y === 0 && F5.width === 0 && F5.height === 0 && P4();
        }
      });
      return o8.observe(D5.current), () => o8.disconnect();
    }, [p6, D5, P4]);
  const [Te, ce] = w2();
  const De2 = (0, import_react24.useMemo)(() => [{ dialogState: p6, close: P4, setTitleId: Y2 }, h5], [p6, h5, P4, Y2]);
  const X3 = (0, import_react24.useMemo)(() => ({ open: p6 === 0 }), [p6]);
  const me = {
      ref: ee3,
      id: i6,
      role: a7,
      "aria-modal": p6 === 0 ? true : void 0,
      "aria-labelledby": h5.titleId,
      "aria-describedby": Te,
    };
  return import_react24.default.createElement(
    b2,
    {
      type: "Dialog",
      enabled: p6 === 0,
      element: D5,
      onUpdate: o2((o8, c10) => {
        c10 === "Dialog" &&
          u(o8, { [s12.Add]: () => f10((d14) => d14 + 1), [s12.Remove]: () => f10((d14) => d14 - 1) });
      }),
    },
    import_react24.default.createElement(
      l6,
      { force: true },
      import_react24.default.createElement(
        te,
        null,
        import_react24.default.createElement(
          I5.Provider,
          { value: De2 },
          import_react24.default.createElement(
            te.Group,
            { target: D5 },
            import_react24.default.createElement(
              l6,
              { force: false },
              import_react24.default.createElement(
                ce,
                { slot: X3, name: "Dialog.Description" },
                import_react24.default.createElement(
                  de,
                  {
                    initialFocus: s13,
                    containers: w3,
                    features: S8
                      ? u(ae2, { parent: de.features.RestoreFocus, leaf: de.features.All & ~de.features.FocusLock })
                      : de.features.None,
                  },
                  import_react24.default.createElement(
                    re,
                    null,
                    C({
                      ourProps: me,
                      theirProps: m10,
                      slot: X3,
                      defaultTag: Ne,
                      features: Ue,
                      visible: p6 === 0,
                      name: "Dialog",
                    }),
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
    ),
    import_react24.default.createElement(le2, null),
  );
}
const $e = "div";
function Ye(t16, e3) {
  const r7 = I();
  const { id: i6 = `headlessui-dialog-overlay-${r7}`, ...n7 } = t16;
  const [{ dialogState: l11, close: s13 }] = b3("Dialog.Overlay");
  const a7 = y3(e3);
  const T5 = o2((f10) => {
      if (f10.target === f10.currentTarget) {
        if (r2(f10.currentTarget)) return f10.preventDefault();
        f10.preventDefault(), f10.stopPropagation(), s13();
      }
    });
  const m10 = (0, import_react24.useMemo)(() => ({ open: l11 === 0 }), [l11]);
  return C({
    ourProps: { ref: a7, id: i6, "aria-hidden": true, onClick: T5 },
    theirProps: n7,
    slot: m10,
    defaultTag: $e,
    name: "Dialog.Overlay",
  });
}
const je = "div";
function Je(t16, e3) {
  const r7 = I();
  const { id: i6 = `headlessui-dialog-backdrop-${r7}`, ...n7 } = t16;
  const [{ dialogState: l11 }, s13] = b3("Dialog.Backdrop");
  const a7 = y3(e3);
  (0, import_react24.useEffect)(() => {
    if (s13.panelRef.current === null)
      throw new Error("A <Dialog.Backdrop /> component is being used, but a <Dialog.Panel /> component is missing.");
  }, [s13.panelRef]);
  const T5 = (0, import_react24.useMemo)(() => ({ open: l11 === 0 }), [l11]);
  return import_react24.default.createElement(
    l6,
    { force: true },
    import_react24.default.createElement(
      te,
      null,
      C({
        ourProps: { ref: a7, id: i6, "aria-hidden": true },
        theirProps: n7,
        slot: T5,
        defaultTag: je,
        name: "Dialog.Backdrop",
      }),
    ),
  );
}
const Xe = "div";
function Ke(t16, e3) {
  const r7 = I();
  const { id: i6 = `headlessui-dialog-panel-${r7}`, ...n7 } = t16;
  const [{ dialogState: l11 }, s13] = b3("Dialog.Panel");
  const a7 = y3(e3, s13.panelRef);
  const T5 = (0, import_react24.useMemo)(() => ({ open: l11 === 0 }), [l11]);
  const m10 = o2((f10) => {
      f10.stopPropagation();
    });
  return C({
    ourProps: { ref: a7, id: i6, onClick: m10 },
    theirProps: n7,
    slot: T5,
    defaultTag: Xe,
    name: "Dialog.Panel",
  });
}
const Ve = "h2";
function qe(t16, e3) {
  const r7 = I();
  const { id: i6 = `headlessui-dialog-title-${r7}`, ...n7 } = t16;
  const [{ dialogState: l11, setTitleId: s13 }] = b3("Dialog.Title");
  const a7 = y3(e3);
  (0, import_react24.useEffect)(() => (s13(i6), () => s13(null)), [i6, s13]);
  const T5 = (0, import_react24.useMemo)(() => ({ open: l11 === 0 }), [l11]);
  return C({ ourProps: { ref: a7, id: i6 }, theirProps: n7, slot: T5, defaultTag: Ve, name: "Dialog.Title" });
}
const ze = U(We);
const Qe = U(Je);
const Ze = U(Ke);
const et = U(Ye);
const tt = U(qe);
const _t = Object.assign(ze, { Backdrop: Qe, Panel: Ze, Overlay: et, Title: tt, Description: G });

// node_modules/@headlessui/react/dist/hooks/use-flags.js
const import_react25 = __toESM(require_react(), 1);
function c8(a7 = 0) {
  const [l11, r7] = (0, import_react25.useState)(a7);
  const t16 = f5();
  const o8 = (0, import_react25.useCallback)(
      (e3) => {
        t16.current && r7((u9) => u9 | e3);
      },
      [l11, t16],
    );
  const m10 = (0, import_react25.useCallback)((e3) => Boolean(l11 & e3), [l11]);
  const s13 = (0, import_react25.useCallback)(
      (e3) => {
        t16.current && r7((u9) => u9 & ~e3);
      },
      [r7, t16],
    );
  const g4 = (0, import_react25.useCallback)(
      (e3) => {
        t16.current && r7((u9) => u9 ^ e3);
      },
      [r7],
    );
  return { flags: l11, addFlag: o8, hasFlag: m10, removeFlag: s13, toggleFlag: g4 };
}

// node_modules/@headlessui/react/dist/components/transitions/transition.js
const import_react26 = __toESM(require_react(), 1);

// node_modules/@headlessui/react/dist/utils/once.js
function l10(r7) {
  const e3 = { called: false };
  return (...t16) => {
    if (!e3.called) return (e3.called = true), r7(...t16);
  };
}

// node_modules/@headlessui/react/dist/components/transitions/utils/transition.js
function g3(t16, ...e3) {
  t16 && e3.length > 0 && t16.classList.add(...e3);
}
function v2(t16, ...e3) {
  t16 && e3.length > 0 && t16.classList.remove(...e3);
}
function b4(t16, e3) {
  const n7 = o3();
  if (!t16) return n7.dispose;
  const { transitionDuration: m10, transitionDelay: a7 } = getComputedStyle(t16);
  const [u9, p6] = [m10, a7].map((l11) => {
      const [r7 = 0] = l11
        .split(",")
        .filter(Boolean)
        .map((i6) => (i6.includes("ms") ? Number.parseFloat(i6) : Number.parseFloat(i6) * 1e3))
        .sort((i6, T5) => T5 - i6);
      return r7;
    });
  const o8 = u9 + p6;
  if (o8 !== 0) {
    n7.group((r7) => {
      r7.setTimeout(() => {
        e3(), r7.dispose();
      }, o8),
        r7.addEventListener(t16, "transitionrun", (i6) => {
          i6.target === i6.currentTarget && r7.dispose();
        });
    });
    const l11 = n7.addEventListener(t16, "transitionend", (r7) => {
      r7.target === r7.currentTarget && (e3(), l11());
    });
  } else e3();
  return n7.add(() => e3()), n7.dispose;
}
function M3(t16, e3, n7, m10) {
  const a7 = n7 ? "enter" : "leave";
  const u9 = o3();
  const p6 = m10 !== void 0 ? l10(m10) : () => {};
  a7 === "enter" && (t16.removeAttribute("hidden"), (t16.style.display = ""));
  const o8 = u(a7, { enter: () => e3.enter, leave: () => e3.leave });
  const l11 = u(a7, { enter: () => e3.enterTo, leave: () => e3.leaveTo });
  const r7 = u(a7, { enter: () => e3.enterFrom, leave: () => e3.leaveFrom });
  return (
    v2(
      t16,
      ...e3.base,
      ...e3.enter,
      ...e3.enterTo,
      ...e3.enterFrom,
      ...e3.leave,
      ...e3.leaveFrom,
      ...e3.leaveTo,
      ...e3.entered,
    ),
    g3(t16, ...e3.base, ...o8, ...r7),
    u9.nextFrame(() => {
      v2(t16, ...e3.base, ...o8, ...r7),
        g3(t16, ...e3.base, ...o8, ...l11),
        b4(t16, () => (v2(t16, ...e3.base, ...o8), g3(t16, ...e3.base, ...e3.entered), p6()));
    }),
    u9.dispose
  );
}

// node_modules/@headlessui/react/dist/hooks/use-transition.js
function D4({ immediate: t16, container: s13, direction: n7, classes: u9, onStart: a7, onStop: c10 }) {
  const l11 = f5();
  const d14 = p();
  const e3 = s2(n7);
  l(() => {
    t16 && (e3.current = "enter");
  }, [t16]),
    l(() => {
      const r7 = o3();
      d14.add(r7.dispose);
      const i6 = s13.current;
      if (i6 && e3.current !== "idle" && l11.current)
        return (
          r7.dispose(),
          a7.current(e3.current),
          r7.add(
            M3(i6, u9.current, e3.current === "enter", () => {
              r7.dispose(), c10.current(e3.current);
            }),
          ),
          r7.dispose
        );
    }, [n7]);
}

// node_modules/@headlessui/react/dist/components/transitions/transition.js
function S7(t16 = "") {
  return t16.split(/\s+/).filter((n7) => n7.length > 1);
}
const I6 = (0, import_react26.createContext)(null);
I6.displayName = "TransitionContext";
const Se = ((r7) => ((r7.Visible = "visible"), (r7.Hidden = "hidden"), r7))(Se || {});
function ye2() {
  const t16 = (0, import_react26.useContext)(I6);
  if (t16 === null)
    throw new Error("A <Transition.Child /> is used but it is missing a parent <Transition /> or <Transition.Root />.");
  return t16;
}
function xe() {
  const t16 = (0, import_react26.useContext)(M4);
  if (t16 === null)
    throw new Error("A <Transition.Child /> is used but it is missing a parent <Transition /> or <Transition.Root />.");
  return t16;
}
const M4 = (0, import_react26.createContext)(null);
M4.displayName = "NestingContext";
function U3(t16) {
  return "children" in t16
    ? U3(t16.children)
    : t16.current.filter(({ el: n7 }) => n7.current !== null).filter(({ state: n7 }) => n7 === "visible").length > 0;
}
function se(t16, n7) {
  const r7 = s2(t16);
  const s13 = (0, import_react26.useRef)([]);
  const R3 = f5();
  const D5 = p();
  const p6 = o2((i6, e3 = v.Hidden) => {
      const a7 = s13.current.findIndex(({ el: o8 }) => o8 === i6);
      a7 !== -1 &&
        (u(e3, {
          [v.Unmount]() {
            s13.current.splice(a7, 1);
          },
          [v.Hidden]() {
            s13.current[a7].state = "hidden";
          },
        }),
        D5.microTask(() => {
          let o8;
          !U3(s13) && R3.current && ((o8 = r7.current) == null || o8.call(r7));
        }));
    });
  const x3 = o2((i6) => {
      const e3 = s13.current.find(({ el: a7 }) => a7 === i6);
      return (
        e3 ? e3.state !== "visible" && (e3.state = "visible") : s13.current.push({ el: i6, state: "visible" }),
        () => p6(i6, v.Unmount)
      );
    });
  const h5 = (0, import_react26.useRef)([]);
  const v3 = (0, import_react26.useRef)(Promise.resolve());
  const u9 = (0, import_react26.useRef)({ enter: [], leave: [], idle: [] });
  const g4 = o2((i6, e3, a7) => {
      h5.current.splice(0),
        n7 && (n7.chains.current[e3] = n7.chains.current[e3].filter(([o8]) => o8 !== i6)),
        n7 == null ||
          n7.chains.current[e3].push([
            i6,
            new Promise((o8) => {
              h5.current.push(o8);
            }),
          ]),
        n7 == null ||
          n7.chains.current[e3].push([
            i6,
            new Promise((o8) => {
              Promise.all(u9.current[e3].map(([f10, N5]) => N5)).then(() => o8());
            }),
          ]),
        e3 === "enter"
          ? (v3.current = v3.current.then(() => (n7 == null ? void 0 : n7.wait.current)).then(() => a7(e3)))
          : a7(e3);
    });
  const d14 = o2((i6, e3, a7) => {
      Promise.all(u9.current[e3].splice(0).map(([o8, f10]) => f10))
        .then(() => {
          let o8;
          (o8 = h5.current.shift()) == null || o8();
        })
        .then(() => a7(e3));
    });
  return (0, import_react26.useMemo)(
    () => ({ children: s13, register: x3, unregister: p6, onStart: g4, onStop: d14, wait: v3, chains: u9 }),
    [x3, p6, s13, g4, d14, u9, v3],
  );
}
function Ne2() {}
const Pe2 = ["beforeEnter", "afterEnter", "beforeLeave", "afterLeave"];
function ae(t16) {
  let r7;
  const n7 = {};
  for (const s13 of Pe2) n7[s13] = (r7 = t16[s13]) != null ? r7 : Ne2;
  return n7;
}
function Re(t16) {
  const n7 = (0, import_react26.useRef)(ae(t16));
  return (
    (0, import_react26.useEffect)(() => {
      n7.current = ae(t16);
    }, [t16]),
    n7
  );
}
const De = "div";
const le = O2.RenderStrategy;
function He2(t16, n7) {
  let Q2;
  let Y2;
  const {
      beforeEnter: r7,
      afterEnter: s13,
      beforeLeave: R3,
      afterLeave: D5,
      enter: p6,
      enterFrom: x3,
      enterTo: h5,
      entered: v3,
      leave: u9,
      leaveFrom: g4,
      leaveTo: d14,
      ...i6
    } = t16;
  const e3 = (0, import_react26.useRef)(null);
  const a7 = y3(e3, n7);
  const o8 = (Q2 = i6.unmount) == null || Q2 ? v.Unmount : v.Hidden;
  const { show: f10, appear: N5, initial: T5 } = ye2();
  const [l11, j3] = (0, import_react26.useState)(f10 ? "visible" : "hidden");
  const z2 = xe();
  const { register: L, unregister: O3 } = z2;
  (0, import_react26.useEffect)(() => L(e3), [L, e3]),
    (0, import_react26.useEffect)(() => {
      if (o8 === v.Hidden && e3.current) {
        if (f10 && l11 !== "visible") {
          j3("visible");
          return;
        }
        return u(l11, { hidden: () => O3(e3), visible: () => L(e3) });
      }
    }, [l11, e3, L, O3, f10, o8]);
  const k2 = s2({
      base: S7(i6.className),
      enter: S7(p6),
      enterFrom: S7(x3),
      enterTo: S7(h5),
      entered: S7(v3),
      leave: S7(u9),
      leaveFrom: S7(g4),
      leaveTo: S7(d14),
    });
  const V2 = Re({ beforeEnter: r7, afterEnter: s13, beforeLeave: R3, afterLeave: D5 });
  const G2 = l2();
  (0, import_react26.useEffect)(() => {
    if (G2 && l11 === "visible" && e3.current === null)
      throw new Error("Did you forget to passthrough the `ref` to the actual DOM node?");
  }, [e3, l11, G2]);
  const Te = T5 && !N5;
  const K2 = N5 && f10 && T5;
  const de2 = (() => (!G2 || Te ? "idle" : f10 ? "enter" : "leave"))();
  const H3 = c8(0);
  const fe = o2((C3) =>
      u(C3, {
        enter: () => {
          H3.addFlag(d5.Opening), V2.current.beforeEnter();
        },
        leave: () => {
          H3.addFlag(d5.Closing), V2.current.beforeLeave();
        },
        idle: () => {},
      }),
    );
  const me = o2((C3) =>
      u(C3, {
        enter: () => {
          H3.removeFlag(d5.Opening), V2.current.afterEnter();
        },
        leave: () => {
          H3.removeFlag(d5.Closing), V2.current.afterLeave();
        },
        idle: () => {},
      }),
    );
  const w3 = se(() => {
      j3("hidden"), O3(e3);
    }, z2);
  const B = (0, import_react26.useRef)(false);
  D4({
    immediate: K2,
    container: e3,
    classes: k2,
    direction: de2,
    onStart: s2((C3) => {
      (B.current = true), w3.onStart(e3, C3, fe);
    }),
    onStop: s2((C3) => {
      (B.current = false), w3.onStop(e3, C3, me), C3 === "leave" && !U3(w3) && (j3("hidden"), O3(e3));
    }),
  });
  let P4 = i6;
  const ce = { ref: a7 };
  return (
    K2
      ? (P4 = { ...P4, className: t8(i6.className, ...k2.current.enter, ...k2.current.enterFrom) })
      : B.current &&
        ((P4.className = t8(i6.className, (Y2 = e3.current) == null ? void 0 : Y2.className)),
        P4.className === "" && P4.className = undefined),
    import_react26.default.createElement(
      M4.Provider,
      { value: w3 },
      import_react26.default.createElement(
        s8,
        { value: u(l11, { visible: d5.Open, hidden: d5.Closed }) | H3.flags },
        C({
          ourProps: ce,
          theirProps: P4,
          defaultTag: De,
          features: le,
          visible: l11 === "visible",
          name: "Transition.Child",
        }),
      ),
    )
  );
}
function Fe(t16, n7) {
  let { show: r7, appear: s13 = false, unmount: R3 = true, ...D5 } = t16;
  const p6 = (0, import_react26.useRef)(null);
  const x3 = y3(p6, n7);
  l2();
  const h5 = u3();
  if ((r7 === void 0 && h5 !== null && (r7 = (h5 & d5.Open) === d5.Open), ![true, false].includes(r7)))
    throw new Error("A <Transition /> is used but it is missing a `show={true | false}` prop.");
  const [v3, u9] = (0, import_react26.useState)(r7 ? "visible" : "hidden");
  const g4 = se(() => {
      u9("hidden");
    });
  const [d14, i6] = (0, import_react26.useState)(true);
  const e3 = (0, import_react26.useRef)([r7]);
  l(() => {
    d14 !== false && e3.current[e3.current.length - 1] !== r7 && (e3.current.push(r7), i6(false));
  }, [e3, r7]);
  const a7 = (0, import_react26.useMemo)(() => ({ show: r7, appear: s13, initial: d14 }), [r7, s13, d14]);
  (0, import_react26.useEffect)(() => {
    if (r7) u9("visible");
    else if (!U3(g4)) u9("hidden");
    else {
      const T5 = p6.current;
      if (!T5) return;
      const l11 = T5.getBoundingClientRect();
      l11.x === 0 && l11.y === 0 && l11.width === 0 && l11.height === 0 && u9("hidden");
    }
  }, [r7, g4]);
  const o8 = { unmount: R3 };
  const f10 = o2(() => {
      let T5;
      d14 && i6(false), (T5 = t16.beforeEnter) == null || T5.call(t16);
    });
  const N5 = o2(() => {
      let T5;
      d14 && i6(false), (T5 = t16.beforeLeave) == null || T5.call(t16);
    });
  return import_react26.default.createElement(
    M4.Provider,
    { value: g4 },
    import_react26.default.createElement(
      I6.Provider,
      { value: a7 },
      C({
        ourProps: {
          ...o8,
          as: import_react26.Fragment,
          children: import_react26.default.createElement(ue, {
            ref: x3,
            ...o8,
            ...D5,
            beforeEnter: f10,
            beforeLeave: N5,
          }),
        },
        theirProps: {},
        defaultTag: import_react26.Fragment,
        features: le,
        visible: v3 === "visible",
        name: "Transition",
      }),
    ),
  );
}
function _e(t16, n7) {
  const r7 = (0, import_react26.useContext)(I6) !== null;
  const s13 = u3() !== null;
  return import_react26.default.createElement(
    import_react26.default.Fragment,
    null,
    !r7 && s13
      ? import_react26.default.createElement(q2, { ref: n7, ...t16 })
      : import_react26.default.createElement(ue, { ref: n7, ...t16 }),
  );
}
const q2 = U(Fe);
const ue = U(He2);
const Le = U(_e);
const qe2 = Object.assign(q2, { Child: Le, Root: q2 });

// app/components/core/dialog.tsx
const import_jsx_dev_runtime = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/components/core/dialog.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
const _s = $RefreshSig$();
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/components/core/dialog.tsx",
  );
  import.meta.hot.lastModified = "1709204364028.5";
}
function Dialog({ title, dialogState, onClose, children }) {
  _s();
  const ref = (0, import_react27.useRef)(null);
  const onCloseDialog = (isOpen) => {
    dialogState.setIsOpen(isOpen);
    onClose?.();
  };
  return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
    qe2.Root,
    {
      show: dialogState.isOpen,
      as: import_react27.Fragment,
      children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
        _t,
        {
          as: "div",
          className: "relative z-10",
          onClose: onCloseDialog,
          initialFocus: ref,
          children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
              qe2.Child,
              {
                as: import_react27.Fragment,
                enter: "ease-out duration-300",
                enterFrom: "opacity-0",
                enterTo: "opacity-100",
                leave: "ease-in duration-200",
                leaveFrom: "opacity-100",
                leaveTo: "opacity-0",
                children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                  "div",
                  { className: "fixed inset-0 bg-black bg-opacity-50 transition-opacity", ref },
                  void 0,
                  false,
                  {
                    fileName: "app/components/core/dialog.tsx",
                    lineNumber: 40,
                    columnNumber: 11,
                  },
                  this,
                ),
              },
              void 0,
              false,
              {
                fileName: "app/components/core/dialog.tsx",
                lineNumber: 39,
                columnNumber: 9,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
              "div",
              {
                className: "fixed inset-0 z-10 w-screen overflow-y-auto",
                children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                  "div",
                  {
                    className: "flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0",
                    children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                      qe2.Child,
                      {
                        as: import_react27.Fragment,
                        enter: "ease-out duration-300",
                        enterFrom: "opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95",
                        enterTo: "opacity-100 translate-y-0 sm:scale-100",
                        leave: "ease-in duration-200",
                        leaveFrom: "opacity-100 translate-y-0 sm:scale-100",
                        leaveTo: "opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95",
                        children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                          _t.Panel,
                          {
                            className:
                              "p-4 text-left align-middle transition-all transform bg-white shadow-xl rounded-2xl",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                "div",
                                {
                                  className: "flex flex-row items-center justify-between",
                                  children: [
                                    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                      _t.Title,
                                      {
                                        as: "h3",
                                        className: "text-lg font-medium leading-6 text-gray-900",
                                        children: title,
                                      },
                                      void 0,
                                      false,
                                      {
                                        fileName: "app/components/core/dialog.tsx",
                                        lineNumber: 48,
                                        columnNumber: 19,
                                      },
                                      this,
                                    ),
                                    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                      HiXMark,
                                      { className: "cursor-pointer stroke-1", onClick: () => onCloseDialog(false) },
                                      void 0,
                                      false,
                                      {
                                        fileName: "app/components/core/dialog.tsx",
                                        lineNumber: 51,
                                        columnNumber: 19,
                                      },
                                      this,
                                    ),
                                  ],
                                },
                                void 0,
                                true,
                                {
                                  fileName: "app/components/core/dialog.tsx",
                                  lineNumber: 47,
                                  columnNumber: 17,
                                },
                                this,
                              ),
                              children,
                            ],
                          },
                          void 0,
                          true,
                          {
                            fileName: "app/components/core/dialog.tsx",
                            lineNumber: 46,
                            columnNumber: 15,
                          },
                          this,
                        ),
                      },
                      void 0,
                      false,
                      {
                        fileName: "app/components/core/dialog.tsx",
                        lineNumber: 45,
                        columnNumber: 13,
                      },
                      this,
                    ),
                  },
                  void 0,
                  false,
                  {
                    fileName: "app/components/core/dialog.tsx",
                    lineNumber: 44,
                    columnNumber: 11,
                  },
                  this,
                ),
              },
              void 0,
              false,
              {
                fileName: "app/components/core/dialog.tsx",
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
          fileName: "app/components/core/dialog.tsx",
          lineNumber: 38,
          columnNumber: 7,
        },
        this,
      ),
    },
    void 0,
    false,
    {
      fileName: "app/components/core/dialog.tsx",
      lineNumber: 37,
      columnNumber: 10,
    },
    this,
  );
}
_s(Dialog, "QMBuJFIdzLIeqBcFwhMf246mjOM=");
_c = Dialog;
let _c;
$RefreshReg$(_c, "Dialog");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;

// app/components/core/label.tsx
const import_jsx_dev_runtime2 = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/components/core/label.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/components/core/label.tsx",
  );
  import.meta.hot.lastModified = "1687176771500.6816";
}
const Label = ({ children, ...props }) => {
  return /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
    import_jsx_dev_runtime2.Fragment,
    {
      children: [
        /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
          "span",
          { className: "flex flex-row text-xs font-medium text-black", ...props, children },
          void 0,
          false,
          {
            fileName: "app/components/core/label.tsx",
            lineNumber: 26,
            columnNumber: 7,
          },
          this,
        ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
          "div",
          { className: "h-2" },
          void 0,
          false,
          {
            fileName: "app/components/core/label.tsx",
            lineNumber: 29,
            columnNumber: 7,
          },
          this,
        ),
      ],
    },
    void 0,
    true,
    {
      fileName: "app/components/core/label.tsx",
      lineNumber: 25,
      columnNumber: 10,
    },
    this,
  );
};
_c2 = Label;
let _c2;
$RefreshReg$(_c2, "Label");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;

// node_modules/zustand/esm/vanilla.mjs
const createStoreImpl = (createState) => {
  let state;
  const listeners = /* @__PURE__ */ new Set();
  const setState = (partial, replace) => {
    const nextState = typeof partial === "function" ? partial(state) : partial;
    if (!Object.is(nextState, state)) {
      const previousState = state;
      state = (replace != null ? replace : typeof nextState !== "object" || nextState === null)
        ? nextState
        : Object.assign({}, state, nextState);
      listeners.forEach((listener) => listener(state, previousState));
    }
  };
  const getState = () => state;
  const getInitialState = () => initialState;
  const subscribe = (listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  };
  const destroy = () => {
    if ((import.meta.env ? import.meta.env.MODE : void 0) !== "production") {
      console.warn(
        "[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected.",
      );
    }
    listeners.clear();
  };
  const api = { setState, getState, getInitialState, subscribe, destroy };
  const initialState = (state = createState(setState, getState, api));
  return api;
};
const createStore = (createState) => (createState ? createStoreImpl(createState) : createStoreImpl);

// node_modules/zustand/esm/index.mjs
const import_react29 = __toESM(require_react(), 1);
const import_with_selector = __toESM(require_with_selector(), 1);
const { useDebugValue } = import_react29.default;
const { useSyncExternalStoreWithSelector } = import_with_selector.default;
let didWarnAboutEqualityFn = false;
const identity = (arg) => arg;
function useStore(api, selector, equalityFn) {
  if ((import.meta.env ? import.meta.env.MODE : void 0) !== "production" && equalityFn && !didWarnAboutEqualityFn) {
    console.warn(
      "[DEPRECATED] Use `createWithEqualityFn` instead of `create` or use `useStoreWithEqualityFn` instead of `useStore`. They can be imported from 'zustand/traditional'. https://github.com/pmndrs/zustand/discussions/1937",
    );
    didWarnAboutEqualityFn = true;
  }
  const slice = useSyncExternalStoreWithSelector(
    api.subscribe,
    api.getState,
    api.getServerState || api.getInitialState,
    selector,
    equalityFn,
  );
  useDebugValue(slice);
  return slice;
}
const createImpl = (createState) => {
  if ((import.meta.env ? import.meta.env.MODE : void 0) !== "production" && typeof createState !== "function") {
    console.warn(
      "[DEPRECATED] Passing a vanilla store will be unsupported in a future version. Instead use `import { useStore } from 'zustand'`.",
    );
  }
  const api = typeof createState === "function" ? createStore(createState) : createState;
  const useBoundStore = (selector, equalityFn) => useStore(api, selector, equalityFn);
  Object.assign(useBoundStore, api);
  return useBoundStore;
};
const create = (createState) => (createState ? createImpl(createState) : createImpl);

export {
  Label,
  l,
  s2 as s,
  o2 as o,
  o3 as o2,
  p,
  I,
  u,
  o6 as o3,
  T,
  h,
  I2,
  y2 as y,
  y3 as y2,
  O2 as O,
  C,
  U,
  x,
  s7 as s2,
  f4 as f,
  d5 as d,
  u3 as u2,
  s8 as s3,
  r2 as r,
  o7 as o4,
  _t,
  qe2 as qe,
  create,
  Dialog,
};
/*! Bundled license information:

use-sync-external-store/cjs/use-sync-external-store-shim.development.js:
  (**
   * @license React
   * use-sync-external-store-shim.development.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

use-sync-external-store/cjs/use-sync-external-store-shim/with-selector.development.js:
  (**
   * @license React
   * use-sync-external-store-shim/with-selector.development.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
//# sourceMappingURL=/build/_shared/chunk-WBSKMFFV.js.map
