import { __commonJS } from "/build/_shared/chunk-PNG5AS42.js";

// node_modules/react-refresh/cjs/react-refresh-runtime.development.js
const require_react_refresh_runtime_development = __commonJS({
  "node_modules/react-refresh/cjs/react-refresh-runtime.development.js"(exports) {
    if (true) {
      (() => {
        const REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref");
        const REACT_MEMO_TYPE = Symbol.for("react.memo");
        const PossiblyWeakMap = typeof WeakMap === "function" ? WeakMap : Map;
        const allFamiliesByID = /* @__PURE__ */ new Map();
        const allFamiliesByType = new PossiblyWeakMap();
        const allSignaturesByType = new PossiblyWeakMap();
        const updatedFamiliesByType = new PossiblyWeakMap();
        let pendingUpdates = [];
        const helpersByRendererID = /* @__PURE__ */ new Map();
        const helpersByRoot = /* @__PURE__ */ new Map();
        const mountedRoots = /* @__PURE__ */ new Set();
        const failedRoots = /* @__PURE__ */ new Set();
        const rootElements =
          // $FlowIssue
          typeof WeakMap === "function" ? /* @__PURE__ */ new WeakMap() : null;
        let isPerformingRefresh = false;
        function computeFullKey(signature) {
          if (signature.fullKey !== null) {
            return signature.fullKey;
          }
          let fullKey = signature.ownKey;
          let hooks;
          try {
            hooks = signature.getCustomHooks();
          } catch (err) {
            signature.forceReset = true;
            signature.fullKey = fullKey;
            return fullKey;
          }
          for (let i = 0; i < hooks.length; i++) {
            const hook = hooks[i];
            if (typeof hook !== "function") {
              signature.forceReset = true;
              signature.fullKey = fullKey;
              return fullKey;
            }
            const nestedHookSignature = allSignaturesByType.get(hook);
            if (nestedHookSignature === void 0) {
              continue;
            }
            const nestedHookKey = computeFullKey(nestedHookSignature);
            if (nestedHookSignature.forceReset) {
              signature.forceReset = true;
            }
            fullKey += `\n---\n${nestedHookKey}`;
          }
          signature.fullKey = fullKey;
          return fullKey;
        }
        function haveEqualSignatures(prevType, nextType) {
          const prevSignature = allSignaturesByType.get(prevType);
          const nextSignature = allSignaturesByType.get(nextType);
          if (prevSignature === void 0 && nextSignature === void 0) {
            return true;
          }
          if (prevSignature === void 0 || nextSignature === void 0) {
            return false;
          }
          if (computeFullKey(prevSignature) !== computeFullKey(nextSignature)) {
            return false;
          }
          if (nextSignature.forceReset) {
            return false;
          }
          return true;
        }
        function isReactClass(type) {
          return type.prototype?.isReactComponent;
        }
        function canPreserveStateBetween(prevType, nextType) {
          if (isReactClass(prevType) || isReactClass(nextType)) {
            return false;
          }
          if (haveEqualSignatures(prevType, nextType)) {
            return true;
          }
          return false;
        }
        function resolveFamily(type) {
          return updatedFamiliesByType.get(type);
        }
        function cloneMap(map) {
          const clone = /* @__PURE__ */ new Map();
          map.forEach((value, key) => {
            clone.set(key, value);
          });
          return clone;
        }
        function cloneSet(set) {
          const clone = /* @__PURE__ */ new Set();
          set.forEach((value) => {
            clone.add(value);
          });
          return clone;
        }
        function getProperty(object, property) {
          try {
            return object[property];
          } catch (err) {
            return void 0;
          }
        }
        function performReactRefresh() {
          if (pendingUpdates.length === 0) {
            return null;
          }
          if (isPerformingRefresh) {
            return null;
          }
          isPerformingRefresh = true;
          try {
            const staleFamilies = /* @__PURE__ */ new Set();
            const updatedFamilies = /* @__PURE__ */ new Set();
            const updates = pendingUpdates;
            pendingUpdates = [];
            updates.forEach((_ref) => {
              const family = _ref[0];
              const nextType = _ref[1];
              const prevType = family.current;
              updatedFamiliesByType.set(prevType, family);
              updatedFamiliesByType.set(nextType, family);
              family.current = nextType;
              if (canPreserveStateBetween(prevType, nextType)) {
                updatedFamilies.add(family);
              } else {
                staleFamilies.add(family);
              }
            });
            const update = {
              updatedFamilies,
              // Families that will re-render preserving state
              staleFamilies,
              // Families that will be remounted
            };
            helpersByRendererID.forEach((helpers) => {
              helpers.setRefreshHandler(resolveFamily);
            });
            let didError = false;
            let firstError = null;
            const failedRootsSnapshot = cloneSet(failedRoots);
            const mountedRootsSnapshot = cloneSet(mountedRoots);
            const helpersByRootSnapshot = cloneMap(helpersByRoot);
            failedRootsSnapshot.forEach((root) => {
              const helpers = helpersByRootSnapshot.get(root);
              if (helpers === void 0) {
                throw new Error("Could not find helpers for a root. This is a bug in React Refresh.");
              }
              if (!failedRoots.has(root)) {
              }
              if (rootElements === null) {
                return;
              }
              if (!rootElements.has(root)) {
                return;
              }
              const element = rootElements.get(root);
              try {
                helpers.scheduleRoot(root, element);
              } catch (err) {
                if (!didError) {
                  didError = true;
                  firstError = err;
                }
              }
            });
            mountedRootsSnapshot.forEach((root) => {
              const helpers = helpersByRootSnapshot.get(root);
              if (helpers === void 0) {
                throw new Error("Could not find helpers for a root. This is a bug in React Refresh.");
              }
              if (!mountedRoots.has(root)) {
              }
              try {
                helpers.scheduleRefresh(root, update);
              } catch (err) {
                if (!didError) {
                  didError = true;
                  firstError = err;
                }
              }
            });
            if (didError) {
              throw firstError;
            }
            return update;
          } finally {
            isPerformingRefresh = false;
          }
        }
        function register(type, id) {
          if (type === null) {
            return;
          }
          if (typeof type !== "function" && typeof type !== "object") {
            return;
          }
          if (allFamiliesByType.has(type)) {
            return;
          }
          let family = allFamiliesByID.get(id);
          if (family === void 0) {
            family = {
              current: type,
            };
            allFamiliesByID.set(id, family);
          } else {
            pendingUpdates.push([family, type]);
          }
          allFamiliesByType.set(type, family);
          if (typeof type === "object" && type !== null) {
            switch (getProperty(type, "$$typeof")) {
              case REACT_FORWARD_REF_TYPE:
                register(type.render, `${id}$render`);
                break;
              case REACT_MEMO_TYPE:
                register(type.type, `${id}$type`);
                break;
            }
          }
        }
        function setSignature(type, key) {
          const forceReset = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
          const getCustomHooks = arguments.length > 3 ? arguments[3] : void 0;
          if (!allSignaturesByType.has(type)) {
            allSignaturesByType.set(type, {
              forceReset,
              ownKey: key,
              fullKey: null,
              getCustomHooks: getCustomHooks || (() => []),
            });
          }
          if (typeof type === "object" && type !== null) {
            switch (getProperty(type, "$$typeof")) {
              case REACT_FORWARD_REF_TYPE:
                setSignature(type.render, key, forceReset, getCustomHooks);
                break;
              case REACT_MEMO_TYPE:
                setSignature(type.type, key, forceReset, getCustomHooks);
                break;
            }
          }
        }
        function collectCustomHooksForSignature(type) {
          const signature = allSignaturesByType.get(type);
          if (signature !== void 0) {
            computeFullKey(signature);
          }
        }
        function getFamilyByID(id) {
          return allFamiliesByID.get(id);
        }
        function getFamilyByType(type) {
          return allFamiliesByType.get(type);
        }
        function findAffectedHostInstances(families) {
          const affectedInstances = /* @__PURE__ */ new Set();
          mountedRoots.forEach((root) => {
            const helpers = helpersByRoot.get(root);
            if (helpers === void 0) {
              throw new Error("Could not find helpers for a root. This is a bug in React Refresh.");
            }
            const instancesForRoot = helpers.findHostInstancesForRefresh(root, families);
            instancesForRoot.forEach((inst) => {
              affectedInstances.add(inst);
            });
          });
          return affectedInstances;
        }
        function injectIntoGlobalHook(globalObject) {
          let hook = globalObject.__REACT_DEVTOOLS_GLOBAL_HOOK__;
          if (hook === void 0) {
            let nextID = 0;
            globalObject.__REACT_DEVTOOLS_GLOBAL_HOOK__ = hook = {
              renderers: /* @__PURE__ */ new Map(),
              supportsFiber: true,
              inject: (injected) => nextID++,
              onScheduleFiberRoot: (id, root, children) => {},
              onCommitFiberRoot: (id, root, maybePriorityLevel, didError) => {},
              onCommitFiberUnmount: () => {},
            };
          }
          if (hook.isDisabled) {
            console.warn(
              "Something has shimmed the React DevTools global hook (__REACT_DEVTOOLS_GLOBAL_HOOK__). Fast Refresh is not compatible with this shim and will be disabled.",
            );
            return;
          }
          const oldInject = hook.inject;
          hook.inject = function (injected) {
            const id = oldInject.apply(this, arguments);
            if (typeof injected.scheduleRefresh === "function" && typeof injected.setRefreshHandler === "function") {
              helpersByRendererID.set(id, injected);
            }
            return id;
          };
          hook.renderers.forEach((injected, id) => {
            if (typeof injected.scheduleRefresh === "function" && typeof injected.setRefreshHandler === "function") {
              helpersByRendererID.set(id, injected);
            }
          });
          const oldOnCommitFiberRoot = hook.onCommitFiberRoot;
          const oldOnScheduleFiberRoot = hook.onScheduleFiberRoot || (() => {});
          hook.onScheduleFiberRoot = function (id, root, children) {
            if (!isPerformingRefresh) {
              failedRoots.delete(root);
              if (rootElements !== null) {
                rootElements.set(root, children);
              }
            }
            return oldOnScheduleFiberRoot.apply(this, arguments);
          };
          hook.onCommitFiberRoot = function (id, root, maybePriorityLevel, didError) {
            const helpers = helpersByRendererID.get(id);
            if (helpers !== void 0) {
              helpersByRoot.set(root, helpers);
              const current = root.current;
              const alternate = current.alternate;
              if (alternate !== null) {
                const wasMounted =
                  alternate.memoizedState != null && alternate.memoizedState.element != null && mountedRoots.has(root);
                const isMounted = current.memoizedState != null && current.memoizedState.element != null;
                if (!wasMounted && isMounted) {
                  mountedRoots.add(root);
                  failedRoots.delete(root);
                } else if (wasMounted && isMounted);
                else if (wasMounted && !isMounted) {
                  mountedRoots.delete(root);
                  if (didError) {
                    failedRoots.add(root);
                  } else {
                    helpersByRoot.delete(root);
                  }
                } else if (!wasMounted && !isMounted) {
                  if (didError) {
                    failedRoots.add(root);
                  }
                }
              } else {
                mountedRoots.add(root);
              }
            }
            return oldOnCommitFiberRoot.apply(this, arguments);
          };
        }
        function hasUnrecoverableErrors() {
          return false;
        }
        function _getMountedRootCount() {
          return mountedRoots.size;
        }
        function createSignatureFunctionForTransform() {
          let savedType;
          let hasCustomHooks;
          let didCollectHooks = false;
          return (type, key, forceReset, getCustomHooks) => {
            if (typeof key === "string") {
              if (!savedType) {
                savedType = type;
                hasCustomHooks = typeof getCustomHooks === "function";
              }
              if (type != null && (typeof type === "function" || typeof type === "object")) {
                setSignature(type, key, forceReset, getCustomHooks);
              }
              return type;
            }
            if (!didCollectHooks && hasCustomHooks) {
              didCollectHooks = true;
              collectCustomHooksForSignature(savedType);
            }
          };
        }
        function isLikelyComponentType(type) {
          switch (typeof type) {
            case "function": {
              if (type.prototype != null) {
                if (type.prototype.isReactComponent) {
                  return true;
                }
                const ownNames = Object.getOwnPropertyNames(type.prototype);
                if (ownNames.length > 1 || ownNames[0] !== "constructor") {
                  return false;
                }
                if (type.prototype.__proto__ !== Object.prototype) {
                  return false;
                }
              }
              const name = type.name || type.displayName;
              return typeof name === "string" && /^[A-Z]/.test(name);
            }
            case "object": {
              if (type != null) {
                switch (getProperty(type, "$$typeof")) {
                  case REACT_FORWARD_REF_TYPE:
                  case REACT_MEMO_TYPE:
                    return true;
                  default:
                    return false;
                }
              }
              return false;
            }
            default: {
              return false;
            }
          }
        }
        exports._getMountedRootCount = _getMountedRootCount;
        exports.collectCustomHooksForSignature = collectCustomHooksForSignature;
        exports.createSignatureFunctionForTransform = createSignatureFunctionForTransform;
        exports.findAffectedHostInstances = findAffectedHostInstances;
        exports.getFamilyByID = getFamilyByID;
        exports.getFamilyByType = getFamilyByType;
        exports.hasUnrecoverableErrors = hasUnrecoverableErrors;
        exports.injectIntoGlobalHook = injectIntoGlobalHook;
        exports.isLikelyComponentType = isLikelyComponentType;
        exports.performReactRefresh = performReactRefresh;
        exports.register = register;
        exports.setSignature = setSignature;
      })();
    }
  },
});

// node_modules/react-refresh/runtime.js
const require_runtime = __commonJS({
  "node_modules/react-refresh/runtime.js"(exports, module) {
    if (false) {
      module.exports = null;
    } else {
      module.exports = require_react_refresh_runtime_development();
    }
  },
});

export { require_runtime };
/*! Bundled license information:

react-refresh/cjs/react-refresh-runtime.development.js:
  (**
   * @license React
   * react-refresh-runtime.development.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
//# sourceMappingURL=/build/_shared/chunk-UWV35TSL.js.map
