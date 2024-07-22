import { createHotContext } from "/build/_shared/chunk-3GCJGP6J.js";
import { require_react } from "/build/_shared/chunk-BOXFZXVX.js";
import { HiArrowsRightLeft, HiChevronDown, HiXMark } from "/build/_shared/chunk-HNJHG76H.js";
import { __toESM } from "/build/_shared/chunk-PNG5AS42.js";
import {
  C,
  I,
  I2,
  Label,
  O,
  T,
  U,
  d,
  f,
  h,
  l,
  o,
  o2,
  o3,
  o4,
  p,
  qe,
  r,
  s,
  s2,
  s3,
  u,
  u2,
  x,
  y,
  y2,
} from "/build/_shared/chunk-WBSKMFFV.js";
import { require_jsx_dev_runtime } from "/build/_shared/chunk-XU7DNSPJ.js";
import { require_lodash } from "/build/_shared/chunk-Z7H33W4S.js";

// app/components/core/select.tsx
const import_react7 = __toESM(require_react(), 1);

// node_modules/@headlessui/react/dist/hooks/use-computed.js
const import_react = __toESM(require_react(), 1);
function i(e2, o10) {
  const [u5, t2] = (0, import_react.useState)(e2);
  const r2 = s(e2);
  return l(() => t2(r2.current), [r2, t2, ...o10]), u5;
}

// node_modules/@headlessui/react/dist/hooks/use-controllable.js
const import_react2 = __toESM(require_react(), 1);
function T2(l3, r2, c2) {
  const [i3, s6] = (0, import_react2.useState)(c2);
  const e2 = l3 !== void 0;
  const t2 = (0, import_react2.useRef)(e2);
  const u5 = (0, import_react2.useRef)(false);
  const d2 = (0, import_react2.useRef)(false);
  return (
    e2 && !t2.current && !u5.current
      ? ((u5.current = true),
        (t2.current = e2),
        console.error(
          "A component is changing from uncontrolled to controlled. This may be caused by the value changing from undefined to a defined value, which should not happen.",
        ))
      : !e2 &&
        t2.current &&
        !d2.current &&
        ((d2.current = true),
        (t2.current = e2),
        console.error(
          "A component is changing from controlled to uncontrolled. This may be caused by the value changing from a defined value to undefined, which should not happen.",
        )),
    [e2 ? l3 : i3, o((n) => (e2 || s6(n), r2 == null ? void 0 : r2(n)))]
  );
}

// node_modules/@headlessui/react/dist/hooks/use-resolve-button-type.js
const import_react3 = __toESM(require_react(), 1);
function i2(t2) {
  let n;
  if (t2.type) return t2.type;
  const e2 = (n = t2.as) != null ? n : "button";
  if (typeof e2 === "string" && e2.toLowerCase() === "button") return "button";
}
function T3(t2, e2) {
  const [n, u5] = (0, import_react3.useState)(() => i2(t2));
  return (
    l(() => {
      u5(i2(t2));
    }, [t2.type, t2.as]),
    l(() => {
      n || (e2.current && e2.current instanceof HTMLButtonElement && !e2.current.hasAttribute("type") && u5("button"));
    }, [n, e2]),
    n
  );
}

// node_modules/@headlessui/react/dist/hooks/use-tracked-pointer.js
const import_react4 = __toESM(require_react(), 1);
function t(e2) {
  return [e2.screenX, e2.screenY];
}
function u3() {
  const e2 = (0, import_react4.useRef)([-1, -1]);
  return {
    wasMoved(r2) {
      const n = t(r2);
      return e2.current[0] === n[0] && e2.current[1] === n[1] ? false : ((e2.current = n), true);
    },
    update(r2) {
      e2.current = t(r2);
    },
  };
}

// node_modules/@headlessui/react/dist/utils/calculate-active-index.js
function u4(l3) {
  throw new Error(`Unexpected object: ${l3}`);
}
const c = ((i3) => (
  (i3[(i3.First = 0)] = "First"),
  (i3[(i3.Previous = 1)] = "Previous"),
  (i3[(i3.Next = 2)] = "Next"),
  (i3[(i3.Last = 3)] = "Last"),
  (i3[(i3.Specific = 4)] = "Specific"),
  (i3[(i3.Nothing = 5)] = "Nothing"),
  i3
))(c || {});
function f3(l3, n) {
  const t2 = n.resolveItems();
  if (t2.length <= 0) return null;
  const r2 = n.resolveActiveIndex();
  const s6 = r2 != null ? r2 : -1;
  switch (l3.focus) {
    case 0: {
      for (let e2 = 0; e2 < t2.length; ++e2) if (!n.resolveDisabled(t2[e2], e2, t2)) return e2;
      return r2;
    }
    case 1: {
      for (let e2 = s6 - 1; e2 >= 0; --e2) if (!n.resolveDisabled(t2[e2], e2, t2)) return e2;
      return r2;
    }
    case 2: {
      for (let e2 = s6 + 1; e2 < t2.length; ++e2) if (!n.resolveDisabled(t2[e2], e2, t2)) return e2;
      return r2;
    }
    case 3: {
      for (let e2 = t2.length - 1; e2 >= 0; --e2) if (!n.resolveDisabled(t2[e2], e2, t2)) return e2;
      return r2;
    }
    case 4: {
      for (let e2 = 0; e2 < t2.length; ++e2) if (n.resolveId(t2[e2], e2, t2) === l3.id) return e2;
      return r2;
    }
    case 5:
      return null;
    default:
      u4(l3);
  }
}

// node_modules/@headlessui/react/dist/utils/form.js
function e(i3 = {}, s6 = null, t2 = []) {
  for (const [r2, n] of Object.entries(i3)) o8(t2, f4(s6, r2), n);
  return t2;
}
function f4(i3, s6) {
  return i3 ? `${i3}[${s6}]` : s6;
}
function o8(i3, s6, t2) {
  if (Array.isArray(t2)) for (const [r2, n] of t2.entries()) o8(i3, f4(s6, r2.toString()), n);
  else
    t2 instanceof Date
      ? i3.push([s6, t2.toISOString()])
      : typeof t2 === "boolean"
        ? i3.push([s6, t2 ? "1" : "0"])
        : typeof t2 === "string"
          ? i3.push([s6, t2])
          : typeof t2 === "number"
            ? i3.push([s6, `${t2}`])
            : t2 == null
              ? i3.push([s6, ""])
              : e(t2, s6, i3);
}

// node_modules/@headlessui/react/dist/components/listbox/listbox.js
const import_react6 = __toESM(require_react(), 1);

// node_modules/@headlessui/react/dist/hooks/use-text-value.js
const import_react5 = __toESM(require_react(), 1);

// node_modules/@headlessui/react/dist/utils/get-text-value.js
const a =
  /([\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD10-\uDDFF])/g;
function o9(e2) {
  let r2;
  let i3;
  const n = (r2 = e2.innerText) != null ? r2 : "";
  const t2 = e2.cloneNode(true);
  if (!(t2 instanceof HTMLElement)) return n;
  let u5 = false;
  for (const f5 of t2.querySelectorAll('[hidden],[aria-hidden],[role="img"]')) f5.remove(), (u5 = true);
  let l3 = u5 ? ((i3 = t2.innerText) != null ? i3 : "") : n;
  return a.test(l3) && (l3 = l3.replace(a, "")), l3;
}
function g(e2) {
  const n = e2.getAttribute("aria-label");
  if (typeof n === "string") return n.trim();
  const t2 = e2.getAttribute("aria-labelledby");
  if (t2) {
    const u5 = t2
      .split(" ")
      .map((l3) => {
        const r2 = document.getElementById(l3);
        if (r2) {
          const i3 = r2.getAttribute("aria-label");
          return typeof i3 === "string" ? i3.trim() : o9(r2).trim();
        }
        return null;
      })
      .filter(Boolean);
    if (u5.length > 0) return u5.join(", ");
  }
  return o9(e2).trim();
}

// node_modules/@headlessui/react/dist/hooks/use-text-value.js
function s5(c2) {
  const t2 = (0, import_react5.useRef)("");
  const r2 = (0, import_react5.useRef)("");
  return o(() => {
    const e2 = c2.current;
    if (!e2) return "";
    const u5 = e2.innerText;
    if (t2.current === u5) return r2.current;
    const n = g(e2).trim().toLowerCase();
    return (t2.current = u5), (r2.current = n), n;
  });
}

// node_modules/@headlessui/react/dist/components/listbox/listbox.js
const Be = ((n) => ((n[(n.Open = 0)] = "Open"), (n[(n.Closed = 1)] = "Closed"), n))(Be || {});
const He = ((n) => ((n[(n.Single = 0)] = "Single"), (n[(n.Multi = 1)] = "Multi"), n))(He || {});
const Ge = ((n) => ((n[(n.Pointer = 0)] = "Pointer"), (n[(n.Other = 1)] = "Other"), n))(Ge || {});
const Ne = ((i3) => (
  (i3[(i3.OpenListbox = 0)] = "OpenListbox"),
  (i3[(i3.CloseListbox = 1)] = "CloseListbox"),
  (i3[(i3.GoToOption = 2)] = "GoToOption"),
  (i3[(i3.Search = 3)] = "Search"),
  (i3[(i3.ClearSearch = 4)] = "ClearSearch"),
  (i3[(i3.RegisterOption = 5)] = "RegisterOption"),
  (i3[(i3.UnregisterOption = 6)] = "UnregisterOption"),
  (i3[(i3.RegisterLabel = 7)] = "RegisterLabel"),
  i3
))(Ne || {});
function z(e2, a2 = (n) => n) {
  const n = e2.activeOptionIndex !== null ? e2.options[e2.activeOptionIndex] : null;
  const r2 = I2(a2(e2.options.slice()), (t2) => t2.dataRef.current.domRef.current);
  let l3 = n ? r2.indexOf(n) : null;
  return l3 === -1 && (l3 = null), { options: r2, activeOptionIndex: l3 };
}
const je = {
  [1](e2) {
    return e2.dataRef.current.disabled || e2.listboxState === 1
      ? e2
      : { ...e2, activeOptionIndex: null, listboxState: 1 };
  },
  [0](e2) {
    if (e2.dataRef.current.disabled || e2.listboxState === 0) return e2;
    let a2 = e2.activeOptionIndex;
    const { isSelected: n } = e2.dataRef.current;
    const r2 = e2.options.findIndex((l3) => n(l3.dataRef.current.value));
    return r2 !== -1 && (a2 = r2), { ...e2, listboxState: 0, activeOptionIndex: a2 };
  },
  [2](e2, a2) {
    let l3;
    if (e2.dataRef.current.disabled || e2.listboxState === 1) return e2;
    const n = z(e2);
    const r2 = f3(a2, {
      resolveItems: () => n.options,
      resolveActiveIndex: () => n.activeOptionIndex,
      resolveId: (t2) => t2.id,
      resolveDisabled: (t2) => t2.dataRef.current.disabled,
    });
    return {
      ...e2,
      ...n,
      searchQuery: "",
      activeOptionIndex: r2,
      activationTrigger: (l3 = a2.trigger) != null ? l3 : 1,
    };
  },
  [3]: (e2, a2) => {
    if (e2.dataRef.current.disabled || e2.listboxState === 1) return e2;
    const r2 = e2.searchQuery !== "" ? 0 : 1;
    const l3 = e2.searchQuery + a2.value.toLowerCase();
    const p2 = (
      e2.activeOptionIndex !== null
        ? e2.options.slice(e2.activeOptionIndex + r2).concat(e2.options.slice(0, e2.activeOptionIndex + r2))
        : e2.options
    ).find((i3) => {
      let b;
      return !i3.dataRef.current.disabled && ((b = i3.dataRef.current.textValue) == null ? void 0 : b.startsWith(l3));
    });
    const u5 = p2 ? e2.options.indexOf(p2) : -1;
    return u5 === -1 || u5 === e2.activeOptionIndex
      ? { ...e2, searchQuery: l3 }
      : { ...e2, searchQuery: l3, activeOptionIndex: u5, activationTrigger: 1 };
  },
  [4](e2) {
    return e2.dataRef.current.disabled || e2.listboxState === 1 || e2.searchQuery === ""
      ? e2
      : { ...e2, searchQuery: "" };
  },
  [5]: (e2, a2) => {
    const n = { id: a2.id, dataRef: a2.dataRef };
    const r2 = z(e2, (l3) => [...l3, n]);
    return (
      e2.activeOptionIndex === null &&
        e2.dataRef.current.isSelected(a2.dataRef.current.value) &&
        (r2.activeOptionIndex = r2.options.indexOf(n)),
      { ...e2, ...r2 }
    );
  },
  [6]: (e2, a2) => {
    const n = z(e2, (r2) => {
      const l3 = r2.findIndex((t2) => t2.id === a2.id);
      return l3 !== -1 && r2.splice(l3, 1), r2;
    });
    return { ...e2, ...n, activationTrigger: 1 };
  },
  [7]: (e2, a2) => ({ ...e2, labelId: a2.id }),
};
const J = (0, import_react6.createContext)(null);
J.displayName = "ListboxActionsContext";
function k(e2) {
  const a2 = (0, import_react6.useContext)(J);
  if (a2 === null) {
    const n = new Error(`<${e2} /> is missing a parent <Listbox /> component.`);
    throw (Error.captureStackTrace?.(n, k), n);
  }
  return a2;
}
const q = (0, import_react6.createContext)(null);
q.displayName = "ListboxDataContext";
function w(e2) {
  const a2 = (0, import_react6.useContext)(q);
  if (a2 === null) {
    const n = new Error(`<${e2} /> is missing a parent <Listbox /> component.`);
    throw (Error.captureStackTrace?.(n, w), n);
  }
  return a2;
}
function Ve(e2, a2) {
  return u(a2.type, je, e2, a2);
}
const Ke = import_react6.Fragment;
function Qe(e2, a2) {
  const {
    value: n,
    defaultValue: r2,
    form: l3,
    name: t2,
    onChange: p2,
    by: u5 = (s6, c2) => s6 === c2,
    disabled: i3 = false,
    horizontal: b = false,
    multiple: R = false,
    ...m
  } = e2;
  const P = b ? "horizontal" : "vertical";
  const S = y2(a2);
  const [g2 = R ? [] : void 0, x2] = T2(n, p2, r2);
  const [T4, o10] = (0, import_react6.useReducer)(Ve, {
    dataRef: (0, import_react6.createRef)(),
    listboxState: 1,
    options: [],
    searchQuery: "",
    labelId: null,
    activeOptionIndex: null,
    activationTrigger: 1,
  });
  const L = (0, import_react6.useRef)({ static: false, hold: false });
  const U2 = (0, import_react6.useRef)(null);
  const B = (0, import_react6.useRef)(null);
  const W = (0, import_react6.useRef)(null);
  const I3 = o(
    typeof u5 === "string"
      ? (s6, c2) => {
          const O2 = u5;
          return (s6 == null ? void 0 : s6[O2]) === (c2 == null ? void 0 : c2[O2]);
        }
      : u5,
  );
  const A = (0, import_react6.useCallback)(
    (s6) => u(d2.mode, { [1]: () => g2.some((c2) => I3(c2, s6)), [0]: () => I3(g2, s6) }),
    [g2],
  );
  const d2 = (0, import_react6.useMemo)(
    () => ({
      ...T4,
      value: g2,
      disabled: i3,
      mode: R ? 1 : 0,
      orientation: P,
      compare: I3,
      isSelected: A,
      optionsPropsRef: L,
      labelRef: U2,
      buttonRef: B,
      optionsRef: W,
    }),
    [g2, i3, R, T4],
  );
  l(() => {
    T4.dataRef.current = d2;
  }, [d2]),
    y(
      [d2.buttonRef, d2.optionsRef],
      (s6, c2) => {
        let O2;
        o10({ type: 1 }), h(c2, T.Loose) || (s6.preventDefault(), (O2 = d2.buttonRef.current) == null || O2.focus());
      },
      d2.listboxState === 0,
    );
  const H = (0, import_react6.useMemo)(() => ({ open: d2.listboxState === 0, disabled: i3, value: g2 }), [d2, i3, g2]);
  const ie = o((s6) => {
    const c2 = d2.options.find((O2) => O2.id === s6);
    c2 && X(c2.dataRef.current.value);
  });
  const re = o(() => {
    if (d2.activeOptionIndex !== null) {
      const { dataRef: s6, id: c2 } = d2.options[d2.activeOptionIndex];
      X(s6.current.value), o10({ type: 2, focus: c.Specific, id: c2 });
    }
  });
  const ae = o(() => o10({ type: 0 }));
  const le = o(() => o10({ type: 1 }));
  const se = o((s6, c2, O2) =>
    s6 === c.Specific
      ? o10({ type: 2, focus: c.Specific, id: c2, trigger: O2 })
      : o10({ type: 2, focus: s6, trigger: O2 }),
  );
  const pe = o((s6, c2) => (o10({ type: 5, id: s6, dataRef: c2 }), () => o10({ type: 6, id: s6 })));
  const ue = o((s6) => (o10({ type: 7, id: s6 }), () => o10({ type: 7, id: null })));
  const X = o((s6) =>
    u(d2.mode, {
      [0]() {
        return x2 == null ? void 0 : x2(s6);
      },
      [1]() {
        const c2 = d2.value.slice();
        const O2 = c2.findIndex((C2) => I3(C2, s6));
        return O2 === -1 ? c2.push(s6) : c2.splice(O2, 1), x2 == null ? void 0 : x2(c2);
      },
    }),
  );
  const de = o((s6) => o10({ type: 3, value: s6 }));
  const ce = o(() => o10({ type: 4 }));
  const fe = (0, import_react6.useMemo)(
    () => ({
      onChange: X,
      registerOption: pe,
      registerLabel: ue,
      goToOption: se,
      closeListbox: le,
      openListbox: ae,
      selectActiveOption: re,
      selectOption: ie,
      search: de,
      clearSearch: ce,
    }),
    [],
  );
  const Te = { ref: S };
  const G = (0, import_react6.useRef)(null);
  const be = p();
  return (
    (0, import_react6.useEffect)(() => {
      G.current &&
        r2 !== void 0 &&
        be.addEventListener(G.current, "reset", () => {
          x2 == null || x2(r2);
        });
    }, [G, x2]),
    import_react6.default.createElement(
      J.Provider,
      { value: fe },
      import_react6.default.createElement(
        q.Provider,
        { value: d2 },
        import_react6.default.createElement(
          s3,
          { value: u(d2.listboxState, { [0]: d.Open, [1]: d.Closed }) },
          t2 != null &&
            g2 != null &&
            e({ [t2]: g2 }).map(([s6, c2], O2) =>
              import_react6.default.createElement(f, {
                features: s2.Hidden,
                ref:
                  O2 === 0
                    ? (C2) => {
                        let Y;
                        G.current = (Y = C2 == null ? void 0 : C2.closest("form")) != null ? Y : null;
                      }
                    : void 0,
                ...x({
                  key: s6,
                  as: "input",
                  type: "hidden",
                  hidden: true,
                  readOnly: true,
                  form: l3,
                  name: s6,
                  value: c2,
                }),
              }),
            ),
          C({ ourProps: Te, theirProps: m, slot: H, defaultTag: Ke, name: "Listbox" }),
        ),
      ),
    )
  );
}
const We = "button";
function Xe(e2, a2) {
  let x2;
  const n = I();
  const { id: r2 = `headlessui-listbox-button-${n}`, ...l3 } = e2;
  const t2 = w("Listbox.Button");
  const p2 = k("Listbox.Button");
  const u5 = y2(t2.buttonRef, a2);
  const i3 = p();
  const b = o((T4) => {
    switch (T4.key) {
      case o4.Space:
      case o4.Enter:
      case o4.ArrowDown:
        T4.preventDefault(),
          p2.openListbox(),
          i3.nextFrame(() => {
            t2.value || p2.goToOption(c.First);
          });
        break;
      case o4.ArrowUp:
        T4.preventDefault(),
          p2.openListbox(),
          i3.nextFrame(() => {
            t2.value || p2.goToOption(c.Last);
          });
        break;
    }
  });
  const R = o((T4) => {
    switch (T4.key) {
      case o4.Space:
        T4.preventDefault();
        break;
    }
  });
  const m = o((T4) => {
    if (r(T4.currentTarget)) return T4.preventDefault();
    t2.listboxState === 0
      ? (p2.closeListbox(),
        i3.nextFrame(() => {
          let o10;
          return (o10 = t2.buttonRef.current) == null ? void 0 : o10.focus({ preventScroll: true });
        }))
      : (T4.preventDefault(), p2.openListbox());
  });
  const P = i(() => {
    if (t2.labelId) return [t2.labelId, r2].join(" ");
  }, [t2.labelId, r2]);
  const S = (0, import_react6.useMemo)(
    () => ({ open: t2.listboxState === 0, disabled: t2.disabled, value: t2.value }),
    [t2],
  );
  const g2 = {
    ref: u5,
    id: r2,
    type: T3(e2, t2.buttonRef),
    "aria-haspopup": "listbox",
    "aria-controls": (x2 = t2.optionsRef.current) == null ? void 0 : x2.id,
    "aria-expanded": t2.listboxState === 0,
    "aria-labelledby": P,
    disabled: t2.disabled,
    onKeyDown: b,
    onKeyUp: R,
    onClick: m,
  };
  return C({ ourProps: g2, theirProps: l3, slot: S, defaultTag: We, name: "Listbox.Button" });
}
const $e = "label";
function ze(e2, a2) {
  const n = I();
  const { id: r2 = `headlessui-listbox-label-${n}`, ...l3 } = e2;
  const t2 = w("Listbox.Label");
  const p2 = k("Listbox.Label");
  const u5 = y2(t2.labelRef, a2);
  l(() => p2.registerLabel(r2), [r2]);
  const i3 = o(() => {
    let m;
    return (m = t2.buttonRef.current) == null ? void 0 : m.focus({ preventScroll: true });
  });
  const b = (0, import_react6.useMemo)(() => ({ open: t2.listboxState === 0, disabled: t2.disabled }), [t2]);
  return C({
    ourProps: { ref: u5, id: r2, onClick: i3 },
    theirProps: l3,
    slot: b,
    defaultTag: $e,
    name: "Listbox.Label",
  });
}
const Je = "ul";
const qe2 = O.RenderStrategy | O.Static;
function Ye(e2, a2) {
  let T4;
  const n = I();
  const { id: r2 = `headlessui-listbox-options-${n}`, ...l3 } = e2;
  const t2 = w("Listbox.Options");
  const p2 = k("Listbox.Options");
  const u5 = y2(t2.optionsRef, a2);
  const i3 = p();
  const b = p();
  const R = u2();
  const m = (() => (R !== null ? (R & d.Open) === d.Open : t2.listboxState === 0))();
  (0, import_react6.useEffect)(() => {
    let L;
    const o10 = t2.optionsRef.current;
    o10 &&
      t2.listboxState === 0 &&
      o10 !== ((L = o3(o10)) == null ? void 0 : L.activeElement) &&
      o10.focus({ preventScroll: true });
  }, [t2.listboxState, t2.optionsRef]);
  const P = o((o10) => {
    switch ((b.dispose(), o10.key)) {
      case o4.Space:
        if (t2.searchQuery !== "") return o10.preventDefault(), o10.stopPropagation(), p2.search(o10.key);
      case o4.Enter:
        if ((o10.preventDefault(), o10.stopPropagation(), t2.activeOptionIndex !== null)) {
          const { dataRef: L } = t2.options[t2.activeOptionIndex];
          p2.onChange(L.current.value);
        }
        t2.mode === 0 &&
          (p2.closeListbox(),
          o2().nextFrame(() => {
            let L;
            return (L = t2.buttonRef.current) == null ? void 0 : L.focus({ preventScroll: true });
          }));
        break;
      case u(t2.orientation, { vertical: o4.ArrowDown, horizontal: o4.ArrowRight }):
        return o10.preventDefault(), o10.stopPropagation(), p2.goToOption(c.Next);
      case u(t2.orientation, { vertical: o4.ArrowUp, horizontal: o4.ArrowLeft }):
        return o10.preventDefault(), o10.stopPropagation(), p2.goToOption(c.Previous);
      case o4.Home:
      case o4.PageUp:
        return o10.preventDefault(), o10.stopPropagation(), p2.goToOption(c.First);
      case o4.End:
      case o4.PageDown:
        return o10.preventDefault(), o10.stopPropagation(), p2.goToOption(c.Last);
      case o4.Escape:
        return (
          o10.preventDefault(),
          o10.stopPropagation(),
          p2.closeListbox(),
          i3.nextFrame(() => {
            let L;
            return (L = t2.buttonRef.current) == null ? void 0 : L.focus({ preventScroll: true });
          })
        );
      case o4.Tab:
        o10.preventDefault(), o10.stopPropagation();
        break;
      default:
        o10.key.length === 1 && (p2.search(o10.key), b.setTimeout(() => p2.clearSearch(), 350));
        break;
    }
  });
  const S = i(() => {
    let o10;
    return (o10 = t2.buttonRef.current) == null ? void 0 : o10.id;
  }, [t2.buttonRef.current]);
  const g2 = (0, import_react6.useMemo)(() => ({ open: t2.listboxState === 0 }), [t2]);
  const x2 = {
    "aria-activedescendant":
      t2.activeOptionIndex === null || (T4 = t2.options[t2.activeOptionIndex]) == null ? void 0 : T4.id,
    "aria-multiselectable": t2.mode === 1 ? true : void 0,
    "aria-labelledby": S,
    "aria-orientation": t2.orientation,
    id: r2,
    onKeyDown: P,
    role: "listbox",
    tabIndex: 0,
    ref: u5,
  };
  return C({
    ourProps: x2,
    theirProps: l3,
    slot: g2,
    defaultTag: Je,
    features: qe2,
    visible: m,
    name: "Listbox.Options",
  });
}
const Ze = "li";
function et(e2, a2) {
  const n = I();
  const { id: r2 = `headlessui-listbox-option-${n}`, disabled: l3 = false, value: t2, ...p2 } = e2;
  const u5 = w("Listbox.Option");
  const i3 = k("Listbox.Option");
  const b = u5.activeOptionIndex !== null ? u5.options[u5.activeOptionIndex].id === r2 : false;
  const R = u5.isSelected(t2);
  const m = (0, import_react6.useRef)(null);
  const P = s5(m);
  const S = s({
    disabled: l3,
    value: t2,
    domRef: m,
    get textValue() {
      return P();
    },
  });
  const g2 = y2(a2, m);
  l(() => {
    if (u5.listboxState !== 0 || !b || u5.activationTrigger === 0) return;
    const A = o2();
    return (
      A.requestAnimationFrame(() => {
        let d2;
        let H;
        (H = (d2 = m.current) == null ? void 0 : d2.scrollIntoView) == null || H.call(d2, { block: "nearest" });
      }),
      A.dispose
    );
  }, [m, b, u5.listboxState, u5.activationTrigger, u5.activeOptionIndex]),
    l(() => i3.registerOption(r2, S), [S, r2]);
  const x2 = o((A) => {
    if (l3) return A.preventDefault();
    i3.onChange(t2),
      u5.mode === 0 &&
        (i3.closeListbox(),
        o2().nextFrame(() => {
          let d2;
          return (d2 = u5.buttonRef.current) == null ? void 0 : d2.focus({ preventScroll: true });
        }));
  });
  const T4 = o(() => {
    if (l3) return i3.goToOption(c.Nothing);
    i3.goToOption(c.Specific, r2);
  });
  const o10 = u3();
  const L = o((A) => o10.update(A));
  const U2 = o((A) => {
    o10.wasMoved(A) && (l3 || b || i3.goToOption(c.Specific, r2, 0));
  });
  const B = o((A) => {
    o10.wasMoved(A) && (l3 || (b && i3.goToOption(c.Nothing)));
  });
  const W = (0, import_react6.useMemo)(() => ({ active: b, selected: R, disabled: l3 }), [b, R, l3]);
  return C({
    ourProps: {
      id: r2,
      ref: g2,
      role: "option",
      tabIndex: l3 === true ? void 0 : -1,
      "aria-disabled": l3 === true ? true : void 0,
      "aria-selected": R,
      disabled: void 0,
      onClick: x2,
      onFocus: T4,
      onPointerEnter: L,
      onMouseEnter: L,
      onPointerMove: U2,
      onMouseMove: U2,
      onPointerLeave: B,
      onMouseLeave: B,
    },
    theirProps: p2,
    slot: W,
    defaultTag: Ze,
    name: "Listbox.Option",
  });
}
const tt = U(Qe);
const ot = U(Xe);
const nt = U(ze);
const it = U(Ye);
const rt = U(et);
const It = Object.assign(tt, { Button: ot, Label: nt, Options: it, Option: rt });

// app/components/core/select.tsx
const import_lodash = __toESM(require_lodash(), 1);
const import_jsx_dev_runtime = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/components/core/select.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/components/core/select.tsx",
  );
  import.meta.hot.lastModified = "1709204364029.6665";
}
function Select({ label, values, selected, setSelected, disabled = false, required = false, multiple = false }) {
  const _getValueById = (id) => {
    return values == null ? void 0 : values.find((value) => value.id === id);
  };
  return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
    "div",
    {
      className: "relative",
      children: [
        label &&
          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
            Label,
            {
              children: [
                label,
                required &&
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                    "span",
                    { className: "text-error ml-0.5", children: "*" },
                    void 0,
                    false,
                    {
                      fileName: "app/components/core/select.tsx",
                      lineNumber: 41,
                      columnNumber: 24,
                    },
                    this,
                  ),
              ],
            },
            void 0,
            true,
            {
              fileName: "app/components/core/select.tsx",
              lineNumber: 39,
              columnNumber: 17,
            },
            this,
          ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
          "div",
          {
            className: "flex flex-row items-center border rounded-lg border-gray-84",
            children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
              It,
              {
                disabled,
                value: selected,
                onChange: (value) => {
                  const currentSelectedElement = _getValueById(value);
                  if (multiple) {
                    if (
                      selected.find(
                        (selectedValue) =>
                          selectedValue.id === (currentSelectedElement == null ? void 0 : currentSelectedElement.id),
                      )
                    ) {
                      setSelected(
                        selected.filter(
                          (selectedValue) =>
                            selectedValue.id !== (currentSelectedElement == null ? void 0 : currentSelectedElement.id),
                        ),
                      );
                    } else {
                      setSelected([...selected, currentSelectedElement]);
                    }
                  } else {
                    setSelected([currentSelectedElement]);
                  }
                },
                children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                  "div",
                  {
                    className: "w-full",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                        It.Button,
                        {
                          className: `relative w-full px-4 py-3 text-sm text-left rounded-lg cursor-default ${
                            disabled ? "bg-gray-94" : "bg-white"
                          }`,
                          children: [
                            !multiple && selected[0]
                              ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                  "span",
                                  { children: selected[0].label },
                                  void 0,
                                  false,
                                  {
                                    fileName: "app/components/core/select.tsx",
                                    lineNumber: 59,
                                    columnNumber: 43,
                                  },
                                  this,
                                )
                              : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                  "span",
                                  { className: "text-black text-opacity-50", children: "Seleziona..." },
                                  void 0,
                                  false,
                                  {
                                    fileName: "app/components/core/select.tsx",
                                    lineNumber: 59,
                                    columnNumber: 78,
                                  },
                                  this,
                                ),
                            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                              "span",
                              {
                                className: "absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none",
                                children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                  HiChevronDown,
                                  { className: "w-4 h-4 text-gray-400" },
                                  void 0,
                                  false,
                                  {
                                    fileName: "app/components/core/select.tsx",
                                    lineNumber: 61,
                                    columnNumber: 17,
                                  },
                                  this,
                                ),
                              },
                              void 0,
                              false,
                              {
                                fileName: "app/components/core/select.tsx",
                                lineNumber: 60,
                                columnNumber: 15,
                              },
                              this,
                            ),
                          ],
                        },
                        void 0,
                        true,
                        {
                          fileName: "app/components/core/select.tsx",
                          lineNumber: 58,
                          columnNumber: 13,
                        },
                        this,
                      ),
                      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                        qe,
                        {
                          as: import_react7.Fragment,
                          leave: "transition ease-in duration-100",
                          leaveFrom: "opacity-100",
                          leaveTo: "opacity-0",
                          children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                            It.Options,
                            {
                              className:
                                "absolute z-20 w-full mt-2 overflow-auto text-base bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm",
                              children: _buildList(values, selected),
                            },
                            void 0,
                            false,
                            {
                              fileName: "app/components/core/select.tsx",
                              lineNumber: 65,
                              columnNumber: 15,
                            },
                            this,
                          ),
                        },
                        void 0,
                        false,
                        {
                          fileName: "app/components/core/select.tsx",
                          lineNumber: 64,
                          columnNumber: 13,
                        },
                        this,
                      ),
                    ],
                  },
                  void 0,
                  true,
                  {
                    fileName: "app/components/core/select.tsx",
                    lineNumber: 57,
                    columnNumber: 11,
                  },
                  this,
                ),
              },
              void 0,
              false,
              {
                fileName: "app/components/core/select.tsx",
                lineNumber: 45,
                columnNumber: 9,
              },
              this,
            ),
          },
          void 0,
          false,
          {
            fileName: "app/components/core/select.tsx",
            lineNumber: 44,
            columnNumber: 7,
          },
          this,
        ),
        multiple &&
          selected &&
          import_lodash.default.isArray(selected) &&
          selected.length > 0 &&
          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
            "div",
            {
              className: "flex flex-col p-2 bg-gray-94 space-y-2 rounded-lg mt-2",
              children: selected.map((value) =>
                /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                  "div",
                  {
                    className: "w-full border border-gray-84 p-2 rounded-lg flex flex-col space-y-4 bg-white",
                    children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                      "div",
                      {
                        className: "flex flex-row space-x-2 justify-between items-center w-full",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                            "div",
                            {
                              className: "flex flex-row space-x-2 justify-center items-center",
                              children: [
                                /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                  HiArrowsRightLeft,
                                  {},
                                  void 0,
                                  false,
                                  {
                                    fileName: "app/components/core/select.tsx",
                                    lineNumber: 77,
                                    columnNumber: 19,
                                  },
                                  this,
                                ),
                                /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                  "p",
                                  {
                                    className: "text-black text-opacity-70 text-sm font-medium",
                                    children: value.label,
                                  },
                                  void 0,
                                  false,
                                  {
                                    fileName: "app/components/core/select.tsx",
                                    lineNumber: 79,
                                    columnNumber: 19,
                                  },
                                  this,
                                ),
                              ],
                            },
                            void 0,
                            true,
                            {
                              fileName: "app/components/core/select.tsx",
                              lineNumber: 76,
                              columnNumber: 17,
                            },
                            this,
                          ),
                          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                            HiXMark,
                            {
                              size: 16,
                              className: "cursor-pointer stroke-1",
                              onClick: () => {
                                setSelected(selected.filter((selectedValue) => selectedValue.id !== value.id));
                              },
                            },
                            void 0,
                            false,
                            {
                              fileName: "app/components/core/select.tsx",
                              lineNumber: 82,
                              columnNumber: 17,
                            },
                            this,
                          ),
                        ],
                      },
                      void 0,
                      true,
                      {
                        fileName: "app/components/core/select.tsx",
                        lineNumber: 75,
                        columnNumber: 15,
                      },
                      this,
                    ),
                  },
                  value.id,
                  false,
                  {
                    fileName: "app/components/core/select.tsx",
                    lineNumber: 74,
                    columnNumber: 34,
                  },
                  this,
                ),
              ),
            },
            void 0,
            false,
            {
              fileName: "app/components/core/select.tsx",
              lineNumber: 73,
              columnNumber: 78,
            },
            this,
          ),
      ],
    },
    void 0,
    true,
    {
      fileName: "app/components/core/select.tsx",
      lineNumber: 38,
      columnNumber: 10,
    },
    this,
  );
}
_c = Select;
const _buildList = (values, selectedValues) => {
  return values.map((value) =>
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
      It.Option,
      {
        className: ({ active }) =>
          `relative cursor-default select-none py-2 px-4 hover:bg-black hover:bg-opacity-5 m-2 rounded ${
            active ? "bg-amber-100 text-amber-900" : "text-gray-900"
          } ${
            (selectedValues == null
              ? void 0
              : selectedValues.find((selectedElement) => selectedElement.id === value.id)) && "bg-primary bg-opacity-20"
          }`,
        value: value.id,
        children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
          "span",
          { className: "block truncate", children: value.label },
          void 0,
          false,
          {
            fileName: "app/components/core/select.tsx",
            lineNumber: 95,
            columnNumber: 7,
          },
          this,
        ),
      },
      value.id,
      false,
      {
        fileName: "app/components/core/select.tsx",
        lineNumber: 92,
        columnNumber: 30,
      },
      this,
    ),
  );
};
let _c;
$RefreshReg$(_c, "Select");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;

export { Select };
//# sourceMappingURL=/build/_shared/chunk-4LDC6MNX.js.map
