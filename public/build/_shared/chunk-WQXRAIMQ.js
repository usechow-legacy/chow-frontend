import { createHotContext } from "/build/_shared/chunk-3GCJGP6J.js";
import { require_react } from "/build/_shared/chunk-BOXFZXVX.js";
import { require_react_dom } from "/build/_shared/chunk-GIAAE3CH.js";
import { __commonJS, __esm, __export, __toCommonJS, __toESM } from "/build/_shared/chunk-PNG5AS42.js";

// node_modules/@remix-run/router/dist/router.js
const router_exports = {};
__export(router_exports, {
  AbortedDeferredError: () => AbortedDeferredError,
  Action: () => Action,
  IDLE_BLOCKER: () => IDLE_BLOCKER,
  IDLE_FETCHER: () => IDLE_FETCHER,
  IDLE_NAVIGATION: () => IDLE_NAVIGATION,
  UNSAFE_DEFERRED_SYMBOL: () => UNSAFE_DEFERRED_SYMBOL,
  UNSAFE_DeferredData: () => DeferredData,
  UNSAFE_ErrorResponseImpl: () => ErrorResponseImpl,
  UNSAFE_convertRouteMatchToUiMatch: () => convertRouteMatchToUiMatch,
  UNSAFE_convertRoutesToDataRoutes: () => convertRoutesToDataRoutes,
  UNSAFE_getResolveToMatches: () => getResolveToMatches,
  UNSAFE_invariant: () => invariant,
  UNSAFE_warning: () => warning,
  createBrowserHistory: () => createBrowserHistory,
  createHashHistory: () => createHashHistory,
  createMemoryHistory: () => createMemoryHistory,
  createPath: () => createPath,
  createRouter: () => createRouter,
  createStaticHandler: () => createStaticHandler,
  defer: () => defer,
  generatePath: () => generatePath,
  getStaticContextFromError: () => getStaticContextFromError,
  getToPathname: () => getToPathname,
  isDeferredData: () => isDeferredData,
  isRouteErrorResponse: () => isRouteErrorResponse,
  joinPaths: () => joinPaths,
  json: () => json,
  matchPath: () => matchPath,
  matchRoutes: () => matchRoutes,
  normalizePathname: () => normalizePathname,
  parsePath: () => parsePath,
  redirect: () => redirect,
  redirectDocument: () => redirectDocument,
  resolvePath: () => resolvePath,
  resolveTo: () => resolveTo,
  stripBasename: () => stripBasename,
});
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
function createMemoryHistory(options) {
  if (options === void 0) {
    options = {};
  }
  const { initialEntries = ["/"], initialIndex, v5Compat = false } = options;
  let entries;
  entries = initialEntries.map((entry, index2) =>
    createMemoryLocation(entry, typeof entry === "string" ? null : entry.state, index2 === 0 ? "default" : void 0),
  );
  let index = clampIndex(initialIndex == null ? entries.length - 1 : initialIndex);
  let action = Action.Pop;
  let listener = null;
  function clampIndex(n) {
    return Math.min(Math.max(n, 0), entries.length - 1);
  }
  function getCurrentLocation() {
    return entries[index];
  }
  function createMemoryLocation(to, state, key) {
    if (state === void 0) {
      state = null;
    }
    const location = createLocation(entries ? getCurrentLocation().pathname : "/", to, state, key);
    warning(
      location.pathname.charAt(0) === "/",
      `relative pathnames are not supported in memory history: ${JSON.stringify(to)}`,
    );
    return location;
  }
  function createHref(to) {
    return typeof to === "string" ? to : createPath(to);
  }
  const history = {
    get index() {
      return index;
    },
    get action() {
      return action;
    },
    get location() {
      return getCurrentLocation();
    },
    createHref,
    createURL(to) {
      return new URL(createHref(to), "http://localhost");
    },
    encodeLocation(to) {
      const path = typeof to === "string" ? parsePath(to) : to;
      return {
        pathname: path.pathname || "",
        search: path.search || "",
        hash: path.hash || "",
      };
    },
    push(to, state) {
      action = Action.Push;
      const nextLocation = createMemoryLocation(to, state);
      index += 1;
      entries.splice(index, entries.length, nextLocation);
      if (v5Compat && listener) {
        listener({
          action,
          location: nextLocation,
          delta: 1,
        });
      }
    },
    replace(to, state) {
      action = Action.Replace;
      const nextLocation = createMemoryLocation(to, state);
      entries[index] = nextLocation;
      if (v5Compat && listener) {
        listener({
          action,
          location: nextLocation,
          delta: 0,
        });
      }
    },
    go(delta) {
      action = Action.Pop;
      const nextIndex = clampIndex(index + delta);
      const nextLocation = entries[nextIndex];
      index = nextIndex;
      if (listener) {
        listener({
          action,
          location: nextLocation,
          delta,
        });
      }
    },
    listen(fn) {
      listener = fn;
      return () => {
        listener = null;
      };
    },
  };
  return history;
}
function createBrowserHistory(options) {
  if (options === void 0) {
    options = {};
  }
  function createBrowserLocation(window2, globalHistory) {
    const { pathname, search, hash } = window2.location;
    return createLocation(
      "",
      {
        pathname,
        search,
        hash,
      },
      // state defaults to `null` because `window.history.state` does
      (globalHistory.state?.usr) || null,
      (globalHistory.state?.key) || "default",
    );
  }
  function createBrowserHref(window2, to) {
    return typeof to === "string" ? to : createPath(to);
  }
  return getUrlBasedHistory(createBrowserLocation, createBrowserHref, null, options);
}
function createHashHistory(options) {
  if (options === void 0) {
    options = {};
  }
  function createHashLocation(window2, globalHistory) {
    let { pathname = "/", search = "", hash = "" } = parsePath(window2.location.hash.substr(1));
    if (!pathname.startsWith("/") && !pathname.startsWith(".")) {
      pathname = `/${pathname}`;
    }
    return createLocation(
      "",
      {
        pathname,
        search,
        hash,
      },
      // state defaults to `null` because `window.history.state` does
      (globalHistory.state?.usr) || null,
      (globalHistory.state?.key) || "default",
    );
  }
  function createHashHref(window2, to) {
    const base = window2.document.querySelector("base");
    let href = "";
    if (base?.getAttribute("href")) {
      const url = window2.location.href;
      const hashIndex = url.indexOf("#");
      href = hashIndex === -1 ? url : url.slice(0, hashIndex);
    }
    return `${href}#${typeof to === "string" ? to : createPath(to)}`;
  }
  function validateHashLocation(location, to) {
    warning(
      location.pathname.charAt(0) === "/",
      `relative pathnames are not supported in hash history.push(${JSON.stringify(to)})`,
    );
  }
  return getUrlBasedHistory(createHashLocation, createHashHref, validateHashLocation, options);
}
function invariant(value, message) {
  if (value === false || value === null || typeof value === "undefined") {
    throw new Error(message);
  }
}
function warning(cond, message) {
  if (!cond) {
    if (typeof console !== "undefined") console.warn(message);
    try {
      throw new Error(message);
    } catch (e) {}
  }
}
function createKey() {
  return Math.random().toString(36).substr(2, 8);
}
function getHistoryState(location, index) {
  return {
    usr: location.state,
    key: location.key,
    idx: index,
  };
}
function createLocation(current, to, state, key) {
  if (state === void 0) {
    state = null;
  }
  const location = _extends(
    {
      pathname: typeof current === "string" ? current : current.pathname,
      search: "",
      hash: "",
    },
    typeof to === "string" ? parsePath(to) : to,
    {
      state,
      // TODO: This could be cleaned up.  push/replace should probably just take
      // full Locations now and avoid the need to run through this flow at all
      // But that's a pretty big refactor to the current test suite so going to
      // keep as is for the time being and just let any incoming keys take precedence
      key: (to?.key) || key || createKey(),
    },
  );
  return location;
}
function createPath(_ref) {
  let { pathname = "/", search = "", hash = "" } = _ref;
  if (search && search !== "?") pathname += search.charAt(0) === "?" ? search : `?${search}`;
  if (hash && hash !== "#") pathname += hash.charAt(0) === "#" ? hash : `#${hash}`;
  return pathname;
}
function parsePath(path) {
  const parsedPath = {};
  if (path) {
    const hashIndex = path.indexOf("#");
    if (hashIndex >= 0) {
      parsedPath.hash = path.substr(hashIndex);
      path = path.substr(0, hashIndex);
    }
    const searchIndex = path.indexOf("?");
    if (searchIndex >= 0) {
      parsedPath.search = path.substr(searchIndex);
      path = path.substr(0, searchIndex);
    }
    if (path) {
      parsedPath.pathname = path;
    }
  }
  return parsedPath;
}
function getUrlBasedHistory(getLocation, createHref, validateLocation, options) {
  if (options === void 0) {
    options = {};
  }
  const { window: window2 = document.defaultView, v5Compat = false } = options;
  const globalHistory = window2.history;
  let action = Action.Pop;
  let listener = null;
  let index = getIndex();
  if (index == null) {
    index = 0;
    globalHistory.replaceState(
      _extends({}, globalHistory.state, {
        idx: index,
      }),
      "",
    );
  }
  function getIndex() {
    const state = globalHistory.state || {
      idx: null,
    };
    return state.idx;
  }
  function handlePop() {
    action = Action.Pop;
    const nextIndex = getIndex();
    const delta = nextIndex == null ? null : nextIndex - index;
    index = nextIndex;
    if (listener) {
      listener({
        action,
        location: history.location,
        delta,
      });
    }
  }
  function push(to, state) {
    action = Action.Push;
    const location = createLocation(history.location, to, state);
    if (validateLocation) validateLocation(location, to);
    index = getIndex() + 1;
    const historyState = getHistoryState(location, index);
    const url = history.createHref(location);
    try {
      globalHistory.pushState(historyState, "", url);
    } catch (error) {
      if (error instanceof DOMException && error.name === "DataCloneError") {
        throw error;
      }
      window2.location.assign(url);
    }
    if (v5Compat && listener) {
      listener({
        action,
        location: history.location,
        delta: 1,
      });
    }
  }
  function replace(to, state) {
    action = Action.Replace;
    const location = createLocation(history.location, to, state);
    if (validateLocation) validateLocation(location, to);
    index = getIndex();
    const historyState = getHistoryState(location, index);
    const url = history.createHref(location);
    globalHistory.replaceState(historyState, "", url);
    if (v5Compat && listener) {
      listener({
        action,
        location: history.location,
        delta: 0,
      });
    }
  }
  function createURL(to) {
    const base = window2.location.origin !== "null" ? window2.location.origin : window2.location.href;
    let href = typeof to === "string" ? to : createPath(to);
    href = href.replace(/ $/, "%20");
    invariant(base, `No window.location.(origin|href) available to create URL for href: ${href}`);
    return new URL(href, base);
  }
  const history = {
    get action() {
      return action;
    },
    get location() {
      return getLocation(window2, globalHistory);
    },
    listen(fn) {
      if (listener) {
        throw new Error("A history only accepts one active listener");
      }
      window2.addEventListener(PopStateEventType, handlePop);
      listener = fn;
      return () => {
        window2.removeEventListener(PopStateEventType, handlePop);
        listener = null;
      };
    },
    createHref(to) {
      return createHref(window2, to);
    },
    createURL,
    encodeLocation(to) {
      const url = createURL(to);
      return {
        pathname: url.pathname,
        search: url.search,
        hash: url.hash,
      };
    },
    push,
    replace,
    go(n) {
      return globalHistory.go(n);
    },
  };
  return history;
}
function isIndexRoute(route) {
  return route.index === true;
}
function convertRoutesToDataRoutes(routes, mapRouteProperties2, parentPath, manifest) {
  if (parentPath === void 0) {
    parentPath = [];
  }
  if (manifest === void 0) {
    manifest = {};
  }
  return routes.map((route, index) => {
    const treePath = [...parentPath, index];
    const id = typeof route.id === "string" ? route.id : treePath.join("-");
    invariant(route.index !== true || !route.children, "Cannot specify children on an index route");
    invariant(
      !manifest[id],
      `Found a route id collision on id "${id}".  Route id's must be globally unique within Data Router usages`,
    );
    if (isIndexRoute(route)) {
      const indexRoute = _extends({}, route, mapRouteProperties2(route), {
        id,
      });
      manifest[id] = indexRoute;
      return indexRoute;
    }
      const pathOrLayoutRoute = _extends({}, route, mapRouteProperties2(route), {
        id,
        children: void 0,
      });
      manifest[id] = pathOrLayoutRoute;
      if (route.children) {
        pathOrLayoutRoute.children = convertRoutesToDataRoutes(route.children, mapRouteProperties2, treePath, manifest);
      }
      return pathOrLayoutRoute;
  });
}
function matchRoutes(routes, locationArg, basename) {
  if (basename === void 0) {
    basename = "/";
  }
  const location = typeof locationArg === "string" ? parsePath(locationArg) : locationArg;
  const pathname = stripBasename(location.pathname || "/", basename);
  if (pathname == null) {
    return null;
  }
  const branches = flattenRoutes(routes);
  rankRouteBranches(branches);
  let matches = null;
  for (let i = 0; matches == null && i < branches.length; ++i) {
    const decoded = decodePath(pathname);
    matches = matchRouteBranch(branches[i], decoded);
  }
  return matches;
}
function convertRouteMatchToUiMatch(match, loaderData) {
  const { route, pathname, params } = match;
  return {
    id: route.id,
    pathname,
    params,
    data: loaderData[route.id],
    handle: route.handle,
  };
}
function flattenRoutes(routes, branches, parentsMeta, parentPath) {
  if (branches === void 0) {
    branches = [];
  }
  if (parentsMeta === void 0) {
    parentsMeta = [];
  }
  if (parentPath === void 0) {
    parentPath = "";
  }
  const flattenRoute = (route, index, relativePath) => {
    const meta = {
      relativePath: relativePath === void 0 ? route.path || "" : relativePath,
      caseSensitive: route.caseSensitive === true,
      childrenIndex: index,
      route,
    };
    if (meta.relativePath.startsWith("/")) {
      invariant(
        meta.relativePath.startsWith(parentPath),
        `Absolute route path "${meta.relativePath}" nested under path "${parentPath}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`,
      );
      meta.relativePath = meta.relativePath.slice(parentPath.length);
    }
    const path = joinPaths([parentPath, meta.relativePath]);
    const routesMeta = parentsMeta.concat(meta);
    if (route.children && route.children.length > 0) {
      invariant(
        // Our types know better, but runtime JS may not!
        // @ts-expect-error
        route.index !== true,
        `Index routes must not have child routes. Please remove all child routes from route path "${path}".`,
      );
      flattenRoutes(route.children, branches, routesMeta, path);
    }
    if (route.path == null && !route.index) {
      return;
    }
    branches.push({
      path,
      score: computeScore(path, route.index),
      routesMeta,
    });
  };
  routes.forEach((route, index) => {
    let _route$path;
    if (route.path === "" || !((_route$path = route.path) != null && _route$path.includes("?"))) {
      flattenRoute(route, index);
    } else {
      for (const exploded of explodeOptionalSegments(route.path)) {
        flattenRoute(route, index, exploded);
      }
    }
  });
  return branches;
}
function explodeOptionalSegments(path) {
  const segments = path.split("/");
  if (segments.length === 0) return [];
  const [first, ...rest] = segments;
  const isOptional = first.endsWith("?");
  const required = first.replace(/\?$/, "");
  if (rest.length === 0) {
    return isOptional ? [required, ""] : [required];
  }
  const restExploded = explodeOptionalSegments(rest.join("/"));
  const result = [];
  result.push(...restExploded.map((subpath) => (subpath === "" ? required : [required, subpath].join("/"))));
  if (isOptional) {
    result.push(...restExploded);
  }
  return result.map((exploded) => (path.startsWith("/") && exploded === "" ? "/" : exploded));
}
function rankRouteBranches(branches) {
  branches.sort((a, b) =>
    a.score !== b.score
      ? b.score - a.score
      : compareIndexes(
          a.routesMeta.map((meta) => meta.childrenIndex),
          b.routesMeta.map((meta) => meta.childrenIndex),
        ),
  );
}
function computeScore(path, index) {
  const segments = path.split("/");
  let initialScore = segments.length;
  if (segments.some(isSplat)) {
    initialScore += splatPenalty;
  }
  if (index) {
    initialScore += indexRouteValue;
  }
  return segments
    .filter((s) => !isSplat(s))
    .reduce(
      (score, segment) =>
        score + (paramRe.test(segment) ? dynamicSegmentValue : segment === "" ? emptySegmentValue : staticSegmentValue),
      initialScore,
    );
}
function compareIndexes(a, b) {
  const siblings = a.length === b.length && a.slice(0, -1).every((n, i) => n === b[i]);
  return siblings
    ? // If two routes are siblings, we should try to match the earlier sibling
      // first. This allows people to have fine-grained control over the matching
      // behavior by simply putting routes with identical paths in the order they
      // want them tried.
      a[a.length - 1] - b[b.length - 1]
    : // Otherwise, it doesn't really make sense to rank non-siblings by index,
      // so they sort equally.
      0;
}
function matchRouteBranch(branch, pathname) {
  const { routesMeta } = branch;
  const matchedParams = {};
  let matchedPathname = "/";
  const matches = [];
  for (let i = 0; i < routesMeta.length; ++i) {
    const meta = routesMeta[i];
    const end = i === routesMeta.length - 1;
    const remainingPathname = matchedPathname === "/" ? pathname : pathname.slice(matchedPathname.length) || "/";
    const match = matchPath(
      {
        path: meta.relativePath,
        caseSensitive: meta.caseSensitive,
        end,
      },
      remainingPathname,
    );
    if (!match) return null;
    Object.assign(matchedParams, match.params);
    const route = meta.route;
    matches.push({
      // TODO: Can this as be avoided?
      params: matchedParams,
      pathname: joinPaths([matchedPathname, match.pathname]),
      pathnameBase: normalizePathname(joinPaths([matchedPathname, match.pathnameBase])),
      route,
    });
    if (match.pathnameBase !== "/") {
      matchedPathname = joinPaths([matchedPathname, match.pathnameBase]);
    }
  }
  return matches;
}
function generatePath(originalPath, params) {
  if (params === void 0) {
    params = {};
  }
  let path = originalPath;
  if (path.endsWith("*") && path !== "*" && !path.endsWith("/*")) {
    warning(
      false,
      `Route path "${path}" will be treated as if it were "${path.replace(/\*$/, "/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${path.replace(/\*$/, "/*")}".`,
    );
    path = path.replace(/\*$/, "/*");
  }
  const prefix = path.startsWith("/") ? "/" : "";
  const stringify = (p) => (p == null ? "" : typeof p === "string" ? p : String(p));
  const segments = path
    .split(/\/+/)
    .map((segment, index, array) => {
      const isLastSegment = index === array.length - 1;
      if (isLastSegment && segment === "*") {
        const star = "*";
        return stringify(params[star]);
      }
      const keyMatch = segment.match(/^:([\w-]+)(\??)$/);
      if (keyMatch) {
        const [, key, optional] = keyMatch;
        const param = params[key];
        invariant(optional === "?" || param != null, `Missing ":${key}" param`);
        return stringify(param);
      }
      return segment.replace(/\?$/g, "");
    })
    .filter((segment) => !!segment);
  return prefix + segments.join("/");
}
function matchPath(pattern, pathname) {
  if (typeof pattern === "string") {
    pattern = {
      path: pattern,
      caseSensitive: false,
      end: true,
    };
  }
  const [matcher, compiledParams] = compilePath(pattern.path, pattern.caseSensitive, pattern.end);
  const match = pathname.match(matcher);
  if (!match) return null;
  const matchedPathname = match[0];
  let pathnameBase = matchedPathname.replace(/(.)\/+$/, "$1");
  const captureGroups = match.slice(1);
  const params = compiledParams.reduce((memo, _ref, index) => {
    const { paramName, isOptional } = _ref;
    if (paramName === "*") {
      const splatValue = captureGroups[index] || "";
      pathnameBase = matchedPathname.slice(0, matchedPathname.length - splatValue.length).replace(/(.)\/+$/, "$1");
    }
    const value = captureGroups[index];
    if (isOptional && !value) {
      memo[paramName] = void 0;
    } else {
      memo[paramName] = (value || "").replace(/%2F/g, "/");
    }
    return memo;
  }, {});
  return {
    params,
    pathname: matchedPathname,
    pathnameBase,
    pattern,
  };
}
function compilePath(path, caseSensitive, end) {
  if (caseSensitive === void 0) {
    caseSensitive = false;
  }
  if (end === void 0) {
    end = true;
  }
  warning(
    path === "*" || !path.endsWith("*") || path.endsWith("/*"),
    `Route path "${path}" will be treated as if it were "${path.replace(/\*$/, "/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${path.replace(/\*$/, "/*")}".`,
  );
  const params = [];
  let regexpSource =
    `^${path
      .replace(/\/*\*?$/, "")
      .replace(/^\/*/, "/")
      .replace(/[\\.*+^${}|()[\]]/g, "\\$&")
      .replace(/\/:([\w-]+)(\?)?/g, (_, paramName, isOptional) => {
        params.push({
          paramName,
          isOptional: isOptional != null,
        });
        return isOptional ? "/?([^\\/]+)?" : "/([^\\/]+)";
      })}`;
  if (path.endsWith("*")) {
    params.push({
      paramName: "*",
    });
    regexpSource += path === "*" || path === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$";
  } else if (end) {
    regexpSource += "\\/*$";
  } else if (path !== "" && path !== "/") {
    regexpSource += "(?:(?=\\/|$))";
  } else;
  const matcher = new RegExp(regexpSource, caseSensitive ? void 0 : "i");
  return [matcher, params];
}
function decodePath(value) {
  try {
    return value
      .split("/")
      .map((v) => decodeURIComponent(v).replace(/\//g, "%2F"))
      .join("/");
  } catch (error) {
    warning(
      false,
      `The URL path "${value}" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent encoding (${error}).`,
    );
    return value;
  }
}
function stripBasename(pathname, basename) {
  if (basename === "/") return pathname;
  if (!pathname.toLowerCase().startsWith(basename.toLowerCase())) {
    return null;
  }
  const startIndex = basename.endsWith("/") ? basename.length - 1 : basename.length;
  const nextChar = pathname.charAt(startIndex);
  if (nextChar && nextChar !== "/") {
    return null;
  }
  return pathname.slice(startIndex) || "/";
}
function resolvePath(to, fromPathname) {
  if (fromPathname === void 0) {
    fromPathname = "/";
  }
  const { pathname: toPathname, search = "", hash = "" } = typeof to === "string" ? parsePath(to) : to;
  const pathname = toPathname
    ? toPathname.startsWith("/")
      ? toPathname
      : resolvePathname(toPathname, fromPathname)
    : fromPathname;
  return {
    pathname,
    search: normalizeSearch(search),
    hash: normalizeHash(hash),
  };
}
function resolvePathname(relativePath, fromPathname) {
  const segments = fromPathname.replace(/\/+$/, "").split("/");
  const relativeSegments = relativePath.split("/");
  relativeSegments.forEach((segment) => {
    if (segment === "..") {
      if (segments.length > 1) segments.pop();
    } else if (segment !== ".") {
      segments.push(segment);
    }
  });
  return segments.length > 1 ? segments.join("/") : "/";
}
function getInvalidPathError(char, field, dest, path) {
  return (
    `Cannot include a '${char}' character in a manually specified \`to.${field}\` field [${JSON.stringify(path)}].  Please separate it out to the \`to.${dest}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`
  );
}
function getPathContributingMatches(matches) {
  return matches.filter((match, index) => index === 0 || (match.route.path && match.route.path.length > 0));
}
function getResolveToMatches(matches, v7_relativeSplatPath) {
  const pathMatches = getPathContributingMatches(matches);
  if (v7_relativeSplatPath) {
    return pathMatches.map((match, idx) => (idx === matches.length - 1 ? match.pathname : match.pathnameBase));
  }
  return pathMatches.map((match) => match.pathnameBase);
}
function resolveTo(toArg, routePathnames, locationPathname, isPathRelative) {
  if (isPathRelative === void 0) {
    isPathRelative = false;
  }
  let to;
  if (typeof toArg === "string") {
    to = parsePath(toArg);
  } else {
    to = _extends({}, toArg);
    invariant(!to.pathname || !to.pathname.includes("?"), getInvalidPathError("?", "pathname", "search", to));
    invariant(!to.pathname || !to.pathname.includes("#"), getInvalidPathError("#", "pathname", "hash", to));
    invariant(!to.search || !to.search.includes("#"), getInvalidPathError("#", "search", "hash", to));
  }
  const isEmptyPath = toArg === "" || to.pathname === "";
  const toPathname = isEmptyPath ? "/" : to.pathname;
  let from;
  if (toPathname == null) {
    from = locationPathname;
  } else {
    let routePathnameIndex = routePathnames.length - 1;
    if (!isPathRelative && toPathname.startsWith("..")) {
      const toSegments = toPathname.split("/");
      while (toSegments[0] === "..") {
        toSegments.shift();
        routePathnameIndex -= 1;
      }
      to.pathname = toSegments.join("/");
    }
    from = routePathnameIndex >= 0 ? routePathnames[routePathnameIndex] : "/";
  }
  const path = resolvePath(to, from);
  const hasExplicitTrailingSlash = toPathname && toPathname !== "/" && toPathname.endsWith("/");
  const hasCurrentTrailingSlash = (isEmptyPath || toPathname === ".") && locationPathname.endsWith("/");
  if (!path.pathname.endsWith("/") && (hasExplicitTrailingSlash || hasCurrentTrailingSlash)) {
    path.pathname += "/";
  }
  return path;
}
function getToPathname(to) {
  return to === "" || to.pathname === "" ? "/" : typeof to === "string" ? parsePath(to).pathname : to.pathname;
}
function isTrackedPromise(value) {
  return value instanceof Promise && value._tracked === true;
}
function unwrapTrackedPromise(value) {
  if (!isTrackedPromise(value)) {
    return value;
  }
  if (value._error) {
    throw value._error;
  }
  return value._data;
}
function isRouteErrorResponse(error) {
  return (
    error != null &&
    typeof error.status === "number" &&
    typeof error.statusText === "string" &&
    typeof error.internal === "boolean" &&
    "data" in error
  );
}
function createRouter(init) {
  const routerWindow = init.window ? init.window : typeof window !== "undefined" ? window : void 0;
  const isBrowser2 =
    typeof routerWindow !== "undefined" &&
    typeof routerWindow.document !== "undefined" &&
    typeof routerWindow.document.createElement !== "undefined";
  const isServer = !isBrowser2;
  invariant(init.routes.length > 0, "You must provide a non-empty routes array to createRouter");
  let mapRouteProperties2;
  if (init.mapRouteProperties) {
    mapRouteProperties2 = init.mapRouteProperties;
  } else if (init.detectErrorBoundary) {
    const detectErrorBoundary = init.detectErrorBoundary;
    mapRouteProperties2 = (route) => ({
      hasErrorBoundary: detectErrorBoundary(route),
    });
  } else {
    mapRouteProperties2 = defaultMapRouteProperties;
  }
  let manifest = {};
  let dataRoutes = convertRoutesToDataRoutes(init.routes, mapRouteProperties2, void 0, manifest);
  let inFlightDataRoutes;
  const basename = init.basename || "/";
  const future = _extends(
    {
      v7_fetcherPersist: false,
      v7_normalizeFormMethod: false,
      v7_partialHydration: false,
      v7_prependBasename: false,
      v7_relativeSplatPath: false,
    },
    init.future,
  );
  let unlistenHistory = null;
  const subscribers = /* @__PURE__ */ new Set();
  let savedScrollPositions2 = null;
  let getScrollRestorationKey = null;
  let getScrollPosition = null;
  let initialScrollRestored = init.hydrationData != null;
  let initialMatches = matchRoutes(dataRoutes, init.history.location, basename);
  let initialErrors = null;
  if (initialMatches == null) {
    const error = getInternalRouterError(404, {
      pathname: init.history.location.pathname,
    });
    const { matches, route } = getShortCircuitMatches(dataRoutes);
    initialMatches = matches;
    initialErrors = {
      [route.id]: error,
    };
  }
  let initialized;
  const hasLazyRoutes = initialMatches.some((m) => m.route.lazy);
  const hasLoaders = initialMatches.some((m) => m.route.loader);
  if (hasLazyRoutes) {
    initialized = false;
  } else if (!hasLoaders) {
    initialized = true;
  } else if (future.v7_partialHydration) {
    const loaderData = init.hydrationData ? init.hydrationData.loaderData : null;
    const errors = init.hydrationData ? init.hydrationData.errors : null;
    initialized = initialMatches.every(
      (m) =>
        m.route.loader &&
        m.route.loader.hydrate !== true &&
        ((loaderData && loaderData[m.route.id] !== void 0) || (errors && errors[m.route.id] !== void 0)),
    );
  } else {
    initialized = init.hydrationData != null;
  }
  let router2;
  let state = {
    historyAction: init.history.action,
    location: init.history.location,
    matches: initialMatches,
    initialized,
    navigation: IDLE_NAVIGATION,
    // Don't restore on initial updateState() if we were SSR'd
    restoreScrollPosition: init.hydrationData != null ? false : null,
    preventScrollReset: false,
    revalidation: "idle",
    loaderData: (init.hydrationData?.loaderData) || {},
    actionData: (init.hydrationData?.actionData) || null,
    errors: (init.hydrationData?.errors) || initialErrors,
    fetchers: /* @__PURE__ */ new Map(),
    blockers: /* @__PURE__ */ new Map(),
  };
  let pendingAction = Action.Pop;
  let pendingPreventScrollReset = false;
  let pendingNavigationController;
  let pendingViewTransitionEnabled = false;
  const appliedViewTransitions = /* @__PURE__ */ new Map();
  let removePageHideEventListener = null;
  let isUninterruptedRevalidation = false;
  let isRevalidationRequired = false;
  let cancelledDeferredRoutes = [];
  let cancelledFetcherLoads = [];
  const fetchControllers = /* @__PURE__ */ new Map();
  let incrementingLoadId = 0;
  let pendingNavigationLoadId = -1;
  const fetchReloadIds = /* @__PURE__ */ new Map();
  const fetchRedirectIds = /* @__PURE__ */ new Set();
  const fetchLoadMatches = /* @__PURE__ */ new Map();
  const activeFetchers = /* @__PURE__ */ new Map();
  const deletedFetchers = /* @__PURE__ */ new Set();
  const activeDeferreds = /* @__PURE__ */ new Map();
  const blockerFunctions = /* @__PURE__ */ new Map();
  let ignoreNextHistoryUpdate = false;
  function initialize() {
    unlistenHistory = init.history.listen((_ref) => {
      const { action: historyAction, location, delta } = _ref;
      if (ignoreNextHistoryUpdate) {
        ignoreNextHistoryUpdate = false;
        return;
      }
      warning(
        blockerFunctions.size === 0 || delta != null,
        "You are trying to use a blocker on a POP navigation to a location that was not created by @remix-run/router. This will fail silently in production. This can happen if you are navigating outside the router via `window.history.pushState`/`window.location.hash` instead of using router navigation APIs.  This can also happen if you are using createHashRouter and the user manually changes the URL.",
      );
      const blockerKey = shouldBlockNavigation({
        currentLocation: state.location,
        nextLocation: location,
        historyAction,
      });
      if (blockerKey && delta != null) {
        ignoreNextHistoryUpdate = true;
        init.history.go(delta * -1);
        updateBlocker(blockerKey, {
          state: "blocked",
          location,
          proceed() {
            updateBlocker(blockerKey, {
              state: "proceeding",
              proceed: void 0,
              reset: void 0,
              location,
            });
            init.history.go(delta);
          },
          reset() {
            const blockers = new Map(state.blockers);
            blockers.set(blockerKey, IDLE_BLOCKER);
            updateState({
              blockers,
            });
          },
        });
        return;
      }
      return startNavigation(historyAction, location);
    });
    if (isBrowser2) {
      restoreAppliedTransitions(routerWindow, appliedViewTransitions);
      const _saveAppliedTransitions = () => persistAppliedTransitions(routerWindow, appliedViewTransitions);
      routerWindow.addEventListener("pagehide", _saveAppliedTransitions);
      removePageHideEventListener = () => routerWindow.removeEventListener("pagehide", _saveAppliedTransitions);
    }
    if (!state.initialized) {
      startNavigation(Action.Pop, state.location, {
        initialHydration: true,
      });
    }
    return router2;
  }
  function dispose() {
    if (unlistenHistory) {
      unlistenHistory();
    }
    if (removePageHideEventListener) {
      removePageHideEventListener();
    }
    subscribers.clear();
    pendingNavigationController?.abort();
    state.fetchers.forEach((_, key) => deleteFetcher(key));
    state.blockers.forEach((_, key) => deleteBlocker(key));
  }
  function subscribe(fn) {
    subscribers.add(fn);
    return () => subscribers.delete(fn);
  }
  function updateState(newState, opts) {
    if (opts === void 0) {
      opts = {};
    }
    state = _extends({}, state, newState);
    const completedFetchers = [];
    const deletedFetchersKeys = [];
    if (future.v7_fetcherPersist) {
      state.fetchers.forEach((fetcher, key) => {
        if (fetcher.state === "idle") {
          if (deletedFetchers.has(key)) {
            deletedFetchersKeys.push(key);
          } else {
            completedFetchers.push(key);
          }
        }
      });
    }
    [...subscribers].forEach((subscriber) =>
      subscriber(state, {
        deletedFetchers: deletedFetchersKeys,
        unstable_viewTransitionOpts: opts.viewTransitionOpts,
        unstable_flushSync: opts.flushSync === true,
      }),
    );
    if (future.v7_fetcherPersist) {
      completedFetchers.forEach((key) => state.fetchers.delete(key));
      deletedFetchersKeys.forEach((key) => deleteFetcher(key));
    }
  }
  function completeNavigation(location, newState, _temp) {
    let _location$state;
    let _location$state2;
    const { flushSync } = _temp === void 0 ? {} : _temp;
    const isActionReload =
      state.actionData != null &&
      state.navigation.formMethod != null &&
      isMutationMethod(state.navigation.formMethod) &&
      state.navigation.state === "loading" &&
      ((_location$state = location.state) == null ? void 0 : _location$state._isRedirect) !== true;
    let actionData;
    if (newState.actionData) {
      if (Object.keys(newState.actionData).length > 0) {
        actionData = newState.actionData;
      } else {
        actionData = null;
      }
    } else if (isActionReload) {
      actionData = state.actionData;
    } else {
      actionData = null;
    }
    const loaderData = newState.loaderData
      ? mergeLoaderData(state.loaderData, newState.loaderData, newState.matches || [], newState.errors)
      : state.loaderData;
    let blockers = state.blockers;
    if (blockers.size > 0) {
      blockers = new Map(blockers);
      blockers.forEach((_, k) => blockers.set(k, IDLE_BLOCKER));
    }
    const preventScrollReset =
      pendingPreventScrollReset === true ||
      (state.navigation.formMethod != null &&
        isMutationMethod(state.navigation.formMethod) &&
        ((_location$state2 = location.state) == null ? void 0 : _location$state2._isRedirect) !== true);
    if (inFlightDataRoutes) {
      dataRoutes = inFlightDataRoutes;
      inFlightDataRoutes = void 0;
    }
    if (isUninterruptedRevalidation);
    else if (pendingAction === Action.Pop);
    else if (pendingAction === Action.Push) {
      init.history.push(location, location.state);
    } else if (pendingAction === Action.Replace) {
      init.history.replace(location, location.state);
    }
    let viewTransitionOpts;
    if (pendingAction === Action.Pop) {
      const priorPaths = appliedViewTransitions.get(state.location.pathname);
      if (priorPaths?.has(location.pathname)) {
        viewTransitionOpts = {
          currentLocation: state.location,
          nextLocation: location,
        };
      } else if (appliedViewTransitions.has(location.pathname)) {
        viewTransitionOpts = {
          currentLocation: location,
          nextLocation: state.location,
        };
      }
    } else if (pendingViewTransitionEnabled) {
      let toPaths = appliedViewTransitions.get(state.location.pathname);
      if (toPaths) {
        toPaths.add(location.pathname);
      } else {
        toPaths = /* @__PURE__ */ new Set([location.pathname]);
        appliedViewTransitions.set(state.location.pathname, toPaths);
      }
      viewTransitionOpts = {
        currentLocation: state.location,
        nextLocation: location,
      };
    }
    updateState(
      _extends({}, newState, {
        actionData,
        loaderData,
        historyAction: pendingAction,
        location,
        initialized: true,
        navigation: IDLE_NAVIGATION,
        revalidation: "idle",
        restoreScrollPosition: getSavedScrollPosition(location, newState.matches || state.matches),
        preventScrollReset,
        blockers,
      }),
      {
        viewTransitionOpts,
        flushSync: flushSync === true,
      },
    );
    pendingAction = Action.Pop;
    pendingPreventScrollReset = false;
    pendingViewTransitionEnabled = false;
    isUninterruptedRevalidation = false;
    isRevalidationRequired = false;
    cancelledDeferredRoutes = [];
    cancelledFetcherLoads = [];
  }
  async function navigate(to, opts) {
    if (typeof to === "number") {
      init.history.go(to);
      return;
    }
    const normalizedPath = normalizeTo(
      state.location,
      state.matches,
      basename,
      future.v7_prependBasename,
      to,
      future.v7_relativeSplatPath,
      opts == null ? void 0 : opts.fromRouteId,
      opts == null ? void 0 : opts.relative,
    );
    const { path, submission, error } = normalizeNavigateOptions(
      future.v7_normalizeFormMethod,
      false,
      normalizedPath,
      opts,
    );
    const currentLocation = state.location;
    let nextLocation = createLocation(state.location, path, opts?.state);
    nextLocation = _extends({}, nextLocation, init.history.encodeLocation(nextLocation));
    const userReplace = opts && opts.replace != null ? opts.replace : void 0;
    let historyAction = Action.Push;
    if (userReplace === true) {
      historyAction = Action.Replace;
    } else if (userReplace === false);
    else if (
      submission != null &&
      isMutationMethod(submission.formMethod) &&
      submission.formAction === state.location.pathname + state.location.search
    ) {
      historyAction = Action.Replace;
    }
    const preventScrollReset = opts && "preventScrollReset" in opts ? opts.preventScrollReset === true : void 0;
    const flushSync = (opts?.unstable_flushSync) === true;
    const blockerKey = shouldBlockNavigation({
      currentLocation,
      nextLocation,
      historyAction,
    });
    if (blockerKey) {
      updateBlocker(blockerKey, {
        state: "blocked",
        location: nextLocation,
        proceed() {
          updateBlocker(blockerKey, {
            state: "proceeding",
            proceed: void 0,
            reset: void 0,
            location: nextLocation,
          });
          navigate(to, opts);
        },
        reset() {
          const blockers = new Map(state.blockers);
          blockers.set(blockerKey, IDLE_BLOCKER);
          updateState({
            blockers,
          });
        },
      });
      return;
    }
    return await startNavigation(historyAction, nextLocation, {
      submission,
      // Send through the formData serialization error if we have one so we can
      // render at the right error boundary after we match routes
      pendingError: error,
      preventScrollReset,
      replace: opts?.replace,
      enableViewTransition: opts?.unstable_viewTransition,
      flushSync,
    });
  }
  function revalidate() {
    interruptActiveLoads();
    updateState({
      revalidation: "loading",
    });
    if (state.navigation.state === "submitting") {
      return;
    }
    if (state.navigation.state === "idle") {
      startNavigation(state.historyAction, state.location, {
        startUninterruptedRevalidation: true,
      });
      return;
    }
    startNavigation(pendingAction || state.historyAction, state.navigation.location, {
      overrideNavigation: state.navigation,
    });
  }
  async function startNavigation(historyAction, location, opts) {
    pendingNavigationController?.abort();
    pendingNavigationController = null;
    pendingAction = historyAction;
    isUninterruptedRevalidation = (opts?.startUninterruptedRevalidation) === true;
    saveScrollPosition(state.location, state.matches);
    pendingPreventScrollReset = (opts?.preventScrollReset) === true;
    pendingViewTransitionEnabled = (opts?.enableViewTransition) === true;
    const routesToUse = inFlightDataRoutes || dataRoutes;
    let loadingNavigation = opts?.overrideNavigation;
    const matches = matchRoutes(routesToUse, location, basename);
    let flushSync = (opts?.flushSync) === true;
    if (!matches) {
      const error = getInternalRouterError(404, {
        pathname: location.pathname,
      });
      const { matches: notFoundMatches, route } = getShortCircuitMatches(routesToUse);
      cancelActiveDeferreds();
      completeNavigation(
        location,
        {
          matches: notFoundMatches,
          loaderData: {},
          errors: {
            [route.id]: error,
          },
        },
        {
          flushSync,
        },
      );
      return;
    }
    if (
      state.initialized &&
      !isRevalidationRequired &&
      isHashChangeOnly(state.location, location) &&
      !(opts?.submission && isMutationMethod(opts.submission.formMethod))
    ) {
      completeNavigation(
        location,
        {
          matches,
        },
        {
          flushSync,
        },
      );
      return;
    }
    pendingNavigationController = new AbortController();
    let request = createClientSideRequest(
      init.history,
      location,
      pendingNavigationController.signal,
      opts?.submission,
    );
    let pendingActionData;
    let pendingError;
    if (opts?.pendingError) {
      pendingError = {
        [findNearestBoundary(matches).route.id]: opts.pendingError,
      };
    } else if (opts?.submission && isMutationMethod(opts.submission.formMethod)) {
      const actionOutput = await handleAction(request, location, opts.submission, matches, {
        replace: opts.replace,
        flushSync,
      });
      if (actionOutput.shortCircuited) {
        return;
      }
      pendingActionData = actionOutput.pendingActionData;
      pendingError = actionOutput.pendingActionError;
      loadingNavigation = getLoadingNavigation(location, opts.submission);
      flushSync = false;
      request = new Request(request.url, {
        signal: request.signal,
      });
    }
    const { shortCircuited, loaderData, errors } = await handleLoaders(
      request,
      location,
      matches,
      loadingNavigation,
      opts?.submission,
      opts?.fetcherSubmission,
      opts?.replace,
      opts && opts.initialHydration === true,
      flushSync,
      pendingActionData,
      pendingError,
    );
    if (shortCircuited) {
      return;
    }
    pendingNavigationController = null;
    completeNavigation(
      location,
      _extends(
        {
          matches,
        },
        pendingActionData
          ? {
              actionData: pendingActionData,
            }
          : {},
        {
          loaderData,
          errors,
        },
      ),
    );
  }
  async function handleAction(request, location, submission, matches, opts) {
    if (opts === void 0) {
      opts = {};
    }
    interruptActiveLoads();
    const navigation = getSubmittingNavigation(location, submission);
    updateState(
      {
        navigation,
      },
      {
        flushSync: opts.flushSync === true,
      },
    );
    let result;
    const actionMatch = getTargetMatch(matches, location);
    if (!actionMatch.route.action && !actionMatch.route.lazy) {
      result = {
        type: ResultType.error,
        error: getInternalRouterError(405, {
          method: request.method,
          pathname: location.pathname,
          routeId: actionMatch.route.id,
        }),
      };
    } else {
      result = await callLoaderOrAction(
        "action",
        request,
        actionMatch,
        matches,
        manifest,
        mapRouteProperties2,
        basename,
        future.v7_relativeSplatPath,
      );
      if (request.signal.aborted) {
        return {
          shortCircuited: true,
        };
      }
    }
    if (isRedirectResult(result)) {
      let replace;
      if (opts && opts.replace != null) {
        replace = opts.replace;
      } else {
        replace = result.location === state.location.pathname + state.location.search;
      }
      await startRedirectNavigation(state, result, {
        submission,
        replace,
      });
      return {
        shortCircuited: true,
      };
    }
    if (isErrorResult(result)) {
      const boundaryMatch = findNearestBoundary(matches, actionMatch.route.id);
      if ((opts?.replace) !== true) {
        pendingAction = Action.Push;
      }
      return {
        // Send back an empty object we can use to clear out any prior actionData
        pendingActionData: {},
        pendingActionError: {
          [boundaryMatch.route.id]: result.error,
        },
      };
    }
    if (isDeferredResult(result)) {
      throw getInternalRouterError(400, {
        type: "defer-action",
      });
    }
    return {
      pendingActionData: {
        [actionMatch.route.id]: result.data,
      },
    };
  }
  async function handleLoaders(
    request,
    location,
    matches,
    overrideNavigation,
    submission,
    fetcherSubmission,
    replace,
    initialHydration,
    flushSync,
    pendingActionData,
    pendingError,
  ) {
    const loadingNavigation = overrideNavigation || getLoadingNavigation(location, submission);
    const activeSubmission = submission || fetcherSubmission || getSubmissionFromNavigation(loadingNavigation);
    const routesToUse = inFlightDataRoutes || dataRoutes;
    const [matchesToLoad, revalidatingFetchers] = getMatchesToLoad(
      init.history,
      state,
      matches,
      activeSubmission,
      location,
      future.v7_partialHydration && initialHydration === true,
      isRevalidationRequired,
      cancelledDeferredRoutes,
      cancelledFetcherLoads,
      deletedFetchers,
      fetchLoadMatches,
      fetchRedirectIds,
      routesToUse,
      basename,
      pendingActionData,
      pendingError,
    );
    cancelActiveDeferreds(
      (routeId) =>
        !(matches?.some((m) => m.route.id === routeId)) ||
        (matchesToLoad?.some((m) => m.route.id === routeId)),
    );
    pendingNavigationLoadId = ++incrementingLoadId;
    if (matchesToLoad.length === 0 && revalidatingFetchers.length === 0) {
      const updatedFetchers2 = markFetchRedirectsDone();
      completeNavigation(
        location,
        _extends(
          {
            matches,
            loaderData: {},
            // Commit pending error if we're short circuiting
            errors: pendingError || null,
          },
          pendingActionData
            ? {
                actionData: pendingActionData,
              }
            : {},
          updatedFetchers2
            ? {
                fetchers: new Map(state.fetchers),
              }
            : {},
        ),
        {
          flushSync,
        },
      );
      return {
        shortCircuited: true,
      };
    }
    if (!isUninterruptedRevalidation && (!future.v7_partialHydration || !initialHydration)) {
      revalidatingFetchers.forEach((rf) => {
        const fetcher = state.fetchers.get(rf.key);
        const revalidatingFetcher = getLoadingFetcher(void 0, fetcher ? fetcher.data : void 0);
        state.fetchers.set(rf.key, revalidatingFetcher);
      });
      const actionData = pendingActionData || state.actionData;
      updateState(
        _extends(
          {
            navigation: loadingNavigation,
          },
          actionData
            ? Object.keys(actionData).length === 0
              ? {
                  actionData: null,
                }
              : {
                  actionData,
                }
            : {},
          revalidatingFetchers.length > 0
            ? {
                fetchers: new Map(state.fetchers),
              }
            : {},
        ),
        {
          flushSync,
        },
      );
    }
    revalidatingFetchers.forEach((rf) => {
      if (fetchControllers.has(rf.key)) {
        abortFetcher(rf.key);
      }
      if (rf.controller) {
        fetchControllers.set(rf.key, rf.controller);
      }
    });
    const abortPendingFetchRevalidations = () => revalidatingFetchers.forEach((f) => abortFetcher(f.key));
    if (pendingNavigationController) {
      pendingNavigationController.signal.addEventListener("abort", abortPendingFetchRevalidations);
    }
    const { results, loaderResults, fetcherResults } = await callLoadersAndMaybeResolveData(
      state.matches,
      matches,
      matchesToLoad,
      revalidatingFetchers,
      request,
    );
    if (request.signal.aborted) {
      return {
        shortCircuited: true,
      };
    }
    if (pendingNavigationController) {
      pendingNavigationController.signal.removeEventListener("abort", abortPendingFetchRevalidations);
    }
    revalidatingFetchers.forEach((rf) => fetchControllers.delete(rf.key));
    const redirect4 = findRedirect(results);
    if (redirect4) {
      if (redirect4.idx >= matchesToLoad.length) {
        const fetcherKey = revalidatingFetchers[redirect4.idx - matchesToLoad.length].key;
        fetchRedirectIds.add(fetcherKey);
      }
      await startRedirectNavigation(state, redirect4.result, {
        replace,
      });
      return {
        shortCircuited: true,
      };
    }
    let { loaderData, errors } = processLoaderData(
      state,
      matches,
      matchesToLoad,
      loaderResults,
      pendingError,
      revalidatingFetchers,
      fetcherResults,
      activeDeferreds,
    );
    activeDeferreds.forEach((deferredData, routeId) => {
      deferredData.subscribe((aborted) => {
        if (aborted || deferredData.done) {
          activeDeferreds.delete(routeId);
        }
      });
    });
    if (future.v7_partialHydration && initialHydration && state.errors) {
      Object.entries(state.errors)
        .filter((_ref2) => {
          const [id] = _ref2;
          return !matchesToLoad.some((m) => m.route.id === id);
        })
        .forEach((_ref3) => {
          const [routeId, error] = _ref3;
          errors = Object.assign(errors || {}, {
            [routeId]: error,
          });
        });
    }
    const updatedFetchers = markFetchRedirectsDone();
    const didAbortFetchLoads = abortStaleFetchLoads(pendingNavigationLoadId);
    const shouldUpdateFetchers = updatedFetchers || didAbortFetchLoads || revalidatingFetchers.length > 0;
    return _extends(
      {
        loaderData,
        errors,
      },
      shouldUpdateFetchers
        ? {
            fetchers: new Map(state.fetchers),
          }
        : {},
    );
  }
  function fetch2(key, routeId, href, opts) {
    if (isServer) {
      throw new Error(
        "router.fetch() was called during the server render, but it shouldn't be. You are likely calling a useFetcher() method in the body of your component. Try moving it to a useEffect or a callback.",
      );
    }
    if (fetchControllers.has(key)) abortFetcher(key);
    const flushSync = (opts?.unstable_flushSync) === true;
    const routesToUse = inFlightDataRoutes || dataRoutes;
    const normalizedPath = normalizeTo(
      state.location,
      state.matches,
      basename,
      future.v7_prependBasename,
      href,
      future.v7_relativeSplatPath,
      routeId,
      opts == null ? void 0 : opts.relative,
    );
    const matches = matchRoutes(routesToUse, normalizedPath, basename);
    if (!matches) {
      setFetcherError(
        key,
        routeId,
        getInternalRouterError(404, {
          pathname: normalizedPath,
        }),
        {
          flushSync,
        },
      );
      return;
    }
    const { path, submission, error } = normalizeNavigateOptions(
      future.v7_normalizeFormMethod,
      true,
      normalizedPath,
      opts,
    );
    if (error) {
      setFetcherError(key, routeId, error, {
        flushSync,
      });
      return;
    }
    const match = getTargetMatch(matches, path);
    pendingPreventScrollReset = (opts?.preventScrollReset) === true;
    if (submission && isMutationMethod(submission.formMethod)) {
      handleFetcherAction(key, routeId, path, match, matches, flushSync, submission);
      return;
    }
    fetchLoadMatches.set(key, {
      routeId,
      path,
    });
    handleFetcherLoader(key, routeId, path, match, matches, flushSync, submission);
  }
  async function handleFetcherAction(key, routeId, path, match, requestMatches, flushSync, submission) {
    interruptActiveLoads();
    fetchLoadMatches.delete(key);
    if (!match.route.action && !match.route.lazy) {
      const error = getInternalRouterError(405, {
        method: submission.formMethod,
        pathname: path,
        routeId,
      });
      setFetcherError(key, routeId, error, {
        flushSync,
      });
      return;
    }
    const existingFetcher = state.fetchers.get(key);
    updateFetcherState(key, getSubmittingFetcher(submission, existingFetcher), {
      flushSync,
    });
    const abortController = new AbortController();
    const fetchRequest = createClientSideRequest(init.history, path, abortController.signal, submission);
    fetchControllers.set(key, abortController);
    const originatingLoadId = incrementingLoadId;
    const actionResult = await callLoaderOrAction(
      "action",
      fetchRequest,
      match,
      requestMatches,
      manifest,
      mapRouteProperties2,
      basename,
      future.v7_relativeSplatPath,
    );
    if (fetchRequest.signal.aborted) {
      if (fetchControllers.get(key) === abortController) {
        fetchControllers.delete(key);
      }
      return;
    }
    if (future.v7_fetcherPersist && deletedFetchers.has(key)) {
      if (isRedirectResult(actionResult) || isErrorResult(actionResult)) {
        updateFetcherState(key, getDoneFetcher(void 0));
        return;
      }
    } else {
      if (isRedirectResult(actionResult)) {
        fetchControllers.delete(key);
        if (pendingNavigationLoadId > originatingLoadId) {
          updateFetcherState(key, getDoneFetcher(void 0));
          return;
        }
          fetchRedirectIds.add(key);
          updateFetcherState(key, getLoadingFetcher(submission));
          return startRedirectNavigation(state, actionResult, {
            fetcherSubmission: submission,
          });
      }
      if (isErrorResult(actionResult)) {
        setFetcherError(key, routeId, actionResult.error);
        return;
      }
    }
    if (isDeferredResult(actionResult)) {
      throw getInternalRouterError(400, {
        type: "defer-action",
      });
    }
    const nextLocation = state.navigation.location || state.location;
    const revalidationRequest = createClientSideRequest(init.history, nextLocation, abortController.signal);
    const routesToUse = inFlightDataRoutes || dataRoutes;
    const matches =
      state.navigation.state !== "idle" ? matchRoutes(routesToUse, state.navigation.location, basename) : state.matches;
    invariant(matches, "Didn't find any matches after fetcher action");
    const loadId = ++incrementingLoadId;
    fetchReloadIds.set(key, loadId);
    const loadFetcher = getLoadingFetcher(submission, actionResult.data);
    state.fetchers.set(key, loadFetcher);
    const [matchesToLoad, revalidatingFetchers] = getMatchesToLoad(
      init.history,
      state,
      matches,
      submission,
      nextLocation,
      false,
      isRevalidationRequired,
      cancelledDeferredRoutes,
      cancelledFetcherLoads,
      deletedFetchers,
      fetchLoadMatches,
      fetchRedirectIds,
      routesToUse,
      basename,
      {
        [match.route.id]: actionResult.data,
      },
      void 0,
      // No need to send through errors since we short circuit above
    );
    revalidatingFetchers
      .filter((rf) => rf.key !== key)
      .forEach((rf) => {
        const staleKey = rf.key;
        const existingFetcher2 = state.fetchers.get(staleKey);
        const revalidatingFetcher = getLoadingFetcher(void 0, existingFetcher2 ? existingFetcher2.data : void 0);
        state.fetchers.set(staleKey, revalidatingFetcher);
        if (fetchControllers.has(staleKey)) {
          abortFetcher(staleKey);
        }
        if (rf.controller) {
          fetchControllers.set(staleKey, rf.controller);
        }
      });
    updateState({
      fetchers: new Map(state.fetchers),
    });
    const abortPendingFetchRevalidations = () => revalidatingFetchers.forEach((rf) => abortFetcher(rf.key));
    abortController.signal.addEventListener("abort", abortPendingFetchRevalidations);
    const { results, loaderResults, fetcherResults } = await callLoadersAndMaybeResolveData(
      state.matches,
      matches,
      matchesToLoad,
      revalidatingFetchers,
      revalidationRequest,
    );
    if (abortController.signal.aborted) {
      return;
    }
    abortController.signal.removeEventListener("abort", abortPendingFetchRevalidations);
    fetchReloadIds.delete(key);
    fetchControllers.delete(key);
    revalidatingFetchers.forEach((r) => fetchControllers.delete(r.key));
    const redirect4 = findRedirect(results);
    if (redirect4) {
      if (redirect4.idx >= matchesToLoad.length) {
        const fetcherKey = revalidatingFetchers[redirect4.idx - matchesToLoad.length].key;
        fetchRedirectIds.add(fetcherKey);
      }
      return startRedirectNavigation(state, redirect4.result);
    }
    const { loaderData, errors } = processLoaderData(
      state,
      state.matches,
      matchesToLoad,
      loaderResults,
      void 0,
      revalidatingFetchers,
      fetcherResults,
      activeDeferreds,
    );
    if (state.fetchers.has(key)) {
      const doneFetcher = getDoneFetcher(actionResult.data);
      state.fetchers.set(key, doneFetcher);
    }
    abortStaleFetchLoads(loadId);
    if (state.navigation.state === "loading" && loadId > pendingNavigationLoadId) {
      invariant(pendingAction, "Expected pending action");
      pendingNavigationController?.abort();
      completeNavigation(state.navigation.location, {
        matches,
        loaderData,
        errors,
        fetchers: new Map(state.fetchers),
      });
    } else {
      updateState({
        errors,
        loaderData: mergeLoaderData(state.loaderData, loaderData, matches, errors),
        fetchers: new Map(state.fetchers),
      });
      isRevalidationRequired = false;
    }
  }
  async function handleFetcherLoader(key, routeId, path, match, matches, flushSync, submission) {
    const existingFetcher = state.fetchers.get(key);
    updateFetcherState(key, getLoadingFetcher(submission, existingFetcher ? existingFetcher.data : void 0), {
      flushSync,
    });
    const abortController = new AbortController();
    const fetchRequest = createClientSideRequest(init.history, path, abortController.signal);
    fetchControllers.set(key, abortController);
    const originatingLoadId = incrementingLoadId;
    let result = await callLoaderOrAction(
      "loader",
      fetchRequest,
      match,
      matches,
      manifest,
      mapRouteProperties2,
      basename,
      future.v7_relativeSplatPath,
    );
    if (isDeferredResult(result)) {
      result = (await resolveDeferredData(result, fetchRequest.signal, true)) || result;
    }
    if (fetchControllers.get(key) === abortController) {
      fetchControllers.delete(key);
    }
    if (fetchRequest.signal.aborted) {
      return;
    }
    if (deletedFetchers.has(key)) {
      updateFetcherState(key, getDoneFetcher(void 0));
      return;
    }
    if (isRedirectResult(result)) {
      if (pendingNavigationLoadId > originatingLoadId) {
        updateFetcherState(key, getDoneFetcher(void 0));
        return;
      }
        fetchRedirectIds.add(key);
        await startRedirectNavigation(state, result);
        return;
    }
    if (isErrorResult(result)) {
      setFetcherError(key, routeId, result.error);
      return;
    }
    invariant(!isDeferredResult(result), "Unhandled fetcher deferred data");
    updateFetcherState(key, getDoneFetcher(result.data));
  }
  async function startRedirectNavigation(state2, redirect4, _temp2) {
    let { submission, fetcherSubmission, replace } = _temp2 === void 0 ? {} : _temp2;
    if (redirect4.revalidate) {
      isRevalidationRequired = true;
    }
    const redirectLocation = createLocation(state2.location, redirect4.location, {
      _isRedirect: true,
    });
    invariant(redirectLocation, "Expected a location on the redirect navigation");
    if (isBrowser2) {
      let isDocumentReload = false;
      if (redirect4.reloadDocument) {
        isDocumentReload = true;
      } else if (ABSOLUTE_URL_REGEX.test(redirect4.location)) {
        const url = init.history.createURL(redirect4.location);
        isDocumentReload = // Hard reload if it's an absolute URL to a new origin
          url.origin !== routerWindow.location.origin || // Hard reload if it's an absolute URL that does not match our basename
          stripBasename(url.pathname, basename) == null;
      }
      if (isDocumentReload) {
        if (replace) {
          routerWindow.location.replace(redirect4.location);
        } else {
          routerWindow.location.assign(redirect4.location);
        }
        return;
      }
    }
    pendingNavigationController = null;
    const redirectHistoryAction = replace === true ? Action.Replace : Action.Push;
    const { formMethod, formAction, formEncType } = state2.navigation;
    if (!submission && !fetcherSubmission && formMethod && formAction && formEncType) {
      submission = getSubmissionFromNavigation(state2.navigation);
    }
    const activeSubmission = submission || fetcherSubmission;
    if (
      redirectPreserveMethodStatusCodes.has(redirect4.status) &&
      activeSubmission &&
      isMutationMethod(activeSubmission.formMethod)
    ) {
      await startNavigation(redirectHistoryAction, redirectLocation, {
        submission: _extends({}, activeSubmission, {
          formAction: redirect4.location,
        }),
        // Preserve this flag across redirects
        preventScrollReset: pendingPreventScrollReset,
      });
    } else {
      const overrideNavigation = getLoadingNavigation(redirectLocation, submission);
      await startNavigation(redirectHistoryAction, redirectLocation, {
        overrideNavigation,
        // Send fetcher submissions through for shouldRevalidate
        fetcherSubmission,
        // Preserve this flag across redirects
        preventScrollReset: pendingPreventScrollReset,
      });
    }
  }
  async function callLoadersAndMaybeResolveData(currentMatches, matches, matchesToLoad, fetchersToLoad, request) {
    const results = await Promise.all([
      ...matchesToLoad.map((match) =>
        callLoaderOrAction(
          "loader",
          request,
          match,
          matches,
          manifest,
          mapRouteProperties2,
          basename,
          future.v7_relativeSplatPath,
        ),
      ),
      ...fetchersToLoad.map((f) => {
        if (f.matches && f.match && f.controller) {
          return callLoaderOrAction(
            "loader",
            createClientSideRequest(init.history, f.path, f.controller.signal),
            f.match,
            f.matches,
            manifest,
            mapRouteProperties2,
            basename,
            future.v7_relativeSplatPath,
          );
        }
          const error = {
            type: ResultType.error,
            error: getInternalRouterError(404, {
              pathname: f.path,
            }),
          };
          return error;
      }),
    ]);
    const loaderResults = results.slice(0, matchesToLoad.length);
    const fetcherResults = results.slice(matchesToLoad.length);
    await Promise.all([
      resolveDeferredResults(
        currentMatches,
        matchesToLoad,
        loaderResults,
        loaderResults.map(() => request.signal),
        false,
        state.loaderData,
      ),
      resolveDeferredResults(
        currentMatches,
        fetchersToLoad.map((f) => f.match),
        fetcherResults,
        fetchersToLoad.map((f) => (f.controller ? f.controller.signal : null)),
        true,
      ),
    ]);
    return {
      results,
      loaderResults,
      fetcherResults,
    };
  }
  function interruptActiveLoads() {
    isRevalidationRequired = true;
    cancelledDeferredRoutes.push(...cancelActiveDeferreds());
    fetchLoadMatches.forEach((_, key) => {
      if (fetchControllers.has(key)) {
        cancelledFetcherLoads.push(key);
        abortFetcher(key);
      }
    });
  }
  function updateFetcherState(key, fetcher, opts) {
    if (opts === void 0) {
      opts = {};
    }
    state.fetchers.set(key, fetcher);
    updateState(
      {
        fetchers: new Map(state.fetchers),
      },
      {
        flushSync: (opts?.flushSync) === true,
      },
    );
  }
  function setFetcherError(key, routeId, error, opts) {
    if (opts === void 0) {
      opts = {};
    }
    const boundaryMatch = findNearestBoundary(state.matches, routeId);
    deleteFetcher(key);
    updateState(
      {
        errors: {
          [boundaryMatch.route.id]: error,
        },
        fetchers: new Map(state.fetchers),
      },
      {
        flushSync: (opts?.flushSync) === true,
      },
    );
  }
  function getFetcher(key) {
    if (future.v7_fetcherPersist) {
      activeFetchers.set(key, (activeFetchers.get(key) || 0) + 1);
      if (deletedFetchers.has(key)) {
        deletedFetchers.delete(key);
      }
    }
    return state.fetchers.get(key) || IDLE_FETCHER;
  }
  function deleteFetcher(key) {
    const fetcher = state.fetchers.get(key);
    if (fetchControllers.has(key) && !(fetcher && fetcher.state === "loading" && fetchReloadIds.has(key))) {
      abortFetcher(key);
    }
    fetchLoadMatches.delete(key);
    fetchReloadIds.delete(key);
    fetchRedirectIds.delete(key);
    deletedFetchers.delete(key);
    state.fetchers.delete(key);
  }
  function deleteFetcherAndUpdateState(key) {
    if (future.v7_fetcherPersist) {
      const count = (activeFetchers.get(key) || 0) - 1;
      if (count <= 0) {
        activeFetchers.delete(key);
        deletedFetchers.add(key);
      } else {
        activeFetchers.set(key, count);
      }
    } else {
      deleteFetcher(key);
    }
    updateState({
      fetchers: new Map(state.fetchers),
    });
  }
  function abortFetcher(key) {
    const controller = fetchControllers.get(key);
    invariant(controller, `Expected fetch controller: ${key}`);
    controller.abort();
    fetchControllers.delete(key);
  }
  function markFetchersDone(keys) {
    for (const key of keys) {
      const fetcher = getFetcher(key);
      const doneFetcher = getDoneFetcher(fetcher.data);
      state.fetchers.set(key, doneFetcher);
    }
  }
  function markFetchRedirectsDone() {
    const doneKeys = [];
    let updatedFetchers = false;
    for (const key of fetchRedirectIds) {
      const fetcher = state.fetchers.get(key);
      invariant(fetcher, `Expected fetcher: ${key}`);
      if (fetcher.state === "loading") {
        fetchRedirectIds.delete(key);
        doneKeys.push(key);
        updatedFetchers = true;
      }
    }
    markFetchersDone(doneKeys);
    return updatedFetchers;
  }
  function abortStaleFetchLoads(landedId) {
    const yeetedKeys = [];
    for (const [key, id] of fetchReloadIds) {
      if (id < landedId) {
        const fetcher = state.fetchers.get(key);
        invariant(fetcher, `Expected fetcher: ${key}`);
        if (fetcher.state === "loading") {
          abortFetcher(key);
          fetchReloadIds.delete(key);
          yeetedKeys.push(key);
        }
      }
    }
    markFetchersDone(yeetedKeys);
    return yeetedKeys.length > 0;
  }
  function getBlocker(key, fn) {
    const blocker = state.blockers.get(key) || IDLE_BLOCKER;
    if (blockerFunctions.get(key) !== fn) {
      blockerFunctions.set(key, fn);
    }
    return blocker;
  }
  function deleteBlocker(key) {
    state.blockers.delete(key);
    blockerFunctions.delete(key);
  }
  function updateBlocker(key, newBlocker) {
    const blocker = state.blockers.get(key) || IDLE_BLOCKER;
    invariant(
      (blocker.state === "unblocked" && newBlocker.state === "blocked") ||
        (blocker.state === "blocked" && newBlocker.state === "blocked") ||
        (blocker.state === "blocked" && newBlocker.state === "proceeding") ||
        (blocker.state === "blocked" && newBlocker.state === "unblocked") ||
        (blocker.state === "proceeding" && newBlocker.state === "unblocked"),
      `Invalid blocker state transition: ${blocker.state} -> ${newBlocker.state}`,
    );
    const blockers = new Map(state.blockers);
    blockers.set(key, newBlocker);
    updateState({
      blockers,
    });
  }
  function shouldBlockNavigation(_ref4) {
    const { currentLocation, nextLocation, historyAction } = _ref4;
    if (blockerFunctions.size === 0) {
      return;
    }
    if (blockerFunctions.size > 1) {
      warning(false, "A router only supports one blocker at a time");
    }
    const entries = Array.from(blockerFunctions.entries());
    const [blockerKey, blockerFunction] = entries[entries.length - 1];
    const blocker = state.blockers.get(blockerKey);
    if (blocker && blocker.state === "proceeding") {
      return;
    }
    if (
      blockerFunction({
        currentLocation,
        nextLocation,
        historyAction,
      })
    ) {
      return blockerKey;
    }
  }
  function cancelActiveDeferreds(predicate) {
    const cancelledRouteIds = [];
    activeDeferreds.forEach((dfd, routeId) => {
      if (!predicate || predicate(routeId)) {
        dfd.cancel();
        cancelledRouteIds.push(routeId);
        activeDeferreds.delete(routeId);
      }
    });
    return cancelledRouteIds;
  }
  function enableScrollRestoration(positions, getPosition, getKey) {
    savedScrollPositions2 = positions;
    getScrollPosition = getPosition;
    getScrollRestorationKey = getKey || null;
    if (!initialScrollRestored && state.navigation === IDLE_NAVIGATION) {
      initialScrollRestored = true;
      const y = getSavedScrollPosition(state.location, state.matches);
      if (y != null) {
        updateState({
          restoreScrollPosition: y,
        });
      }
    }
    return () => {
      savedScrollPositions2 = null;
      getScrollPosition = null;
      getScrollRestorationKey = null;
    };
  }
  function getScrollKey(location, matches) {
    if (getScrollRestorationKey) {
      const key = getScrollRestorationKey(
        location,
        matches.map((m) => convertRouteMatchToUiMatch(m, state.loaderData)),
      );
      return key || location.key;
    }
    return location.key;
  }
  function saveScrollPosition(location, matches) {
    if (savedScrollPositions2 && getScrollPosition) {
      const key = getScrollKey(location, matches);
      savedScrollPositions2[key] = getScrollPosition();
    }
  }
  function getSavedScrollPosition(location, matches) {
    if (savedScrollPositions2) {
      const key = getScrollKey(location, matches);
      const y = savedScrollPositions2[key];
      if (typeof y === "number") {
        return y;
      }
    }
    return null;
  }
  function _internalSetRoutes(newRoutes) {
    manifest = {};
    inFlightDataRoutes = convertRoutesToDataRoutes(newRoutes, mapRouteProperties2, void 0, manifest);
  }
  router2 = {
    get basename() {
      return basename;
    },
    get future() {
      return future;
    },
    get state() {
      return state;
    },
    get routes() {
      return dataRoutes;
    },
    get window() {
      return routerWindow;
    },
    initialize,
    subscribe,
    enableScrollRestoration,
    navigate,
    fetch: fetch2,
    revalidate,
    // Passthrough to history-aware createHref used by useHref so we get proper
    // hash-aware URLs in DOM paths
    createHref: (to) => init.history.createHref(to),
    encodeLocation: (to) => init.history.encodeLocation(to),
    getFetcher,
    deleteFetcher: deleteFetcherAndUpdateState,
    dispose,
    getBlocker,
    deleteBlocker,
    _internalFetchControllers: fetchControllers,
    _internalActiveDeferreds: activeDeferreds,
    // TODO: Remove setRoutes, it's temporary to avoid dealing with
    // updating the tree while validating the update algorithm.
    _internalSetRoutes,
  };
  return router2;
}
function createStaticHandler(routes, opts) {
  invariant(routes.length > 0, "You must provide a non-empty routes array to createStaticHandler");
  const manifest = {};
  const basename = (opts ? opts.basename : null) || "/";
  let mapRouteProperties2;
  if (opts?.mapRouteProperties) {
    mapRouteProperties2 = opts.mapRouteProperties;
  } else if (opts?.detectErrorBoundary) {
    const detectErrorBoundary = opts.detectErrorBoundary;
    mapRouteProperties2 = (route) => ({
      hasErrorBoundary: detectErrorBoundary(route),
    });
  } else {
    mapRouteProperties2 = defaultMapRouteProperties;
  }
  const future = _extends(
    {
      v7_relativeSplatPath: false,
      v7_throwAbortReason: false,
    },
    opts ? opts.future : null,
  );
  const dataRoutes = convertRoutesToDataRoutes(routes, mapRouteProperties2, void 0, manifest);
  async function query(request, _temp3) {
    const { requestContext } = _temp3 === void 0 ? {} : _temp3;
    const url = new URL(request.url);
    const method = request.method;
    const location = createLocation("", createPath(url), null, "default");
    const matches = matchRoutes(dataRoutes, location, basename);
    if (!isValidMethod(method) && method !== "HEAD") {
      const error = getInternalRouterError(405, {
        method,
      });
      const { matches: methodNotAllowedMatches, route } = getShortCircuitMatches(dataRoutes);
      return {
        basename,
        location,
        matches: methodNotAllowedMatches,
        loaderData: {},
        actionData: null,
        errors: {
          [route.id]: error,
        },
        statusCode: error.status,
        loaderHeaders: {},
        actionHeaders: {},
        activeDeferreds: null,
      };
    }if (!matches) {
      const error = getInternalRouterError(404, {
        pathname: location.pathname,
      });
      const { matches: notFoundMatches, route } = getShortCircuitMatches(dataRoutes);
      return {
        basename,
        location,
        matches: notFoundMatches,
        loaderData: {},
        actionData: null,
        errors: {
          [route.id]: error,
        },
        statusCode: error.status,
        loaderHeaders: {},
        actionHeaders: {},
        activeDeferreds: null,
      };
    }
    const result = await queryImpl(request, location, matches, requestContext);
    if (isResponse(result)) {
      return result;
    }
    return _extends(
      {
        location,
        basename,
      },
      result,
    );
  }
  async function queryRoute(request, _temp4) {
    const { routeId, requestContext } = _temp4 === void 0 ? {} : _temp4;
    const url = new URL(request.url);
    const method = request.method;
    const location = createLocation("", createPath(url), null, "default");
    const matches = matchRoutes(dataRoutes, location, basename);
    if (!isValidMethod(method) && method !== "HEAD" && method !== "OPTIONS") {
      throw getInternalRouterError(405, {
        method,
      });
    }if (!matches) {
      throw getInternalRouterError(404, {
        pathname: location.pathname,
      });
    }
    const match = routeId ? matches.find((m) => m.route.id === routeId) : getTargetMatch(matches, location);
    if (routeId && !match) {
      throw getInternalRouterError(403, {
        pathname: location.pathname,
        routeId,
      });
    }if (!match) {
      throw getInternalRouterError(404, {
        pathname: location.pathname,
      });
    }
    const result = await queryImpl(request, location, matches, requestContext, match);
    if (isResponse(result)) {
      return result;
    }
    const error = result.errors ? Object.values(result.errors)[0] : void 0;
    if (error !== void 0) {
      throw error;
    }
    if (result.actionData) {
      return Object.values(result.actionData)[0];
    }
    if (result.loaderData) {
      let _result$activeDeferre;
      const data = Object.values(result.loaderData)[0];
      if ((_result$activeDeferre = result.activeDeferreds) != null && _result$activeDeferre[match.route.id]) {
        data[UNSAFE_DEFERRED_SYMBOL] = result.activeDeferreds[match.route.id];
      }
      return data;
    }
    return void 0;
  }
  async function queryImpl(request, location, matches, requestContext, routeMatch) {
    invariant(request.signal, "query()/queryRoute() requests must contain an AbortController signal");
    try {
      if (isMutationMethod(request.method.toLowerCase())) {
        const result2 = await submit(
          request,
          matches,
          routeMatch || getTargetMatch(matches, location),
          requestContext,
          routeMatch != null,
        );
        return result2;
      }
      const result = await loadRouteData(request, matches, requestContext, routeMatch);
      return isResponse(result)
        ? result
        : _extends({}, result, {
            actionData: null,
            actionHeaders: {},
          });
    } catch (e) {
      if (isQueryRouteResponse(e)) {
        if (e.type === ResultType.error) {
          throw e.response;
        }
        return e.response;
      }
      if (isRedirectResponse(e)) {
        return e;
      }
      throw e;
    }
  }
  async function submit(request, matches, actionMatch, requestContext, isRouteRequest) {
    let result;
    if (!actionMatch.route.action && !actionMatch.route.lazy) {
      const error = getInternalRouterError(405, {
        method: request.method,
        pathname: new URL(request.url).pathname,
        routeId: actionMatch.route.id,
      });
      if (isRouteRequest) {
        throw error;
      }
      result = {
        type: ResultType.error,
        error,
      };
    } else {
      result = await callLoaderOrAction(
        "action",
        request,
        actionMatch,
        matches,
        manifest,
        mapRouteProperties2,
        basename,
        future.v7_relativeSplatPath,
        {
          isStaticRequest: true,
          isRouteRequest,
          requestContext,
        },
      );
      if (request.signal.aborted) {
        throwStaticHandlerAbortedError(request, isRouteRequest, future);
      }
    }
    if (isRedirectResult(result)) {
      throw new Response(null, {
        status: result.status,
        headers: {
          Location: result.location,
        },
      });
    }
    if (isDeferredResult(result)) {
      const error = getInternalRouterError(400, {
        type: "defer-action",
      });
      if (isRouteRequest) {
        throw error;
      }
      result = {
        type: ResultType.error,
        error,
      };
    }
    if (isRouteRequest) {
      if (isErrorResult(result)) {
        throw result.error;
      }
      return {
        matches: [actionMatch],
        loaderData: {},
        actionData: {
          [actionMatch.route.id]: result.data,
        },
        errors: null,
        // Note: statusCode + headers are unused here since queryRoute will
        // return the raw Response or value
        statusCode: 200,
        loaderHeaders: {},
        actionHeaders: {},
        activeDeferreds: null,
      };
    }
    if (isErrorResult(result)) {
      const boundaryMatch = findNearestBoundary(matches, actionMatch.route.id);
      const context2 = await loadRouteData(request, matches, requestContext, void 0, {
        [boundaryMatch.route.id]: result.error,
      });
      return _extends({}, context2, {
        statusCode: isRouteErrorResponse(result.error) ? result.error.status : 500,
        actionData: null,
        actionHeaders: _extends(
          {},
          result.headers
            ? {
                [actionMatch.route.id]: result.headers,
              }
            : {},
        ),
      });
    }
    const loaderRequest = new Request(request.url, {
      headers: request.headers,
      redirect: request.redirect,
      signal: request.signal,
    });
    const context = await loadRouteData(loaderRequest, matches, requestContext);
    return _extends(
      {},
      context,
      result.statusCode
        ? {
            statusCode: result.statusCode,
          }
        : {},
      {
        actionData: {
          [actionMatch.route.id]: result.data,
        },
        actionHeaders: _extends(
          {},
          result.headers
            ? {
                [actionMatch.route.id]: result.headers,
              }
            : {},
        ),
      },
    );
  }
  async function loadRouteData(request, matches, requestContext, routeMatch, pendingActionError) {
    const isRouteRequest = routeMatch != null;
    if (
      isRouteRequest &&
      !(routeMatch?.route.loader) &&
      !(routeMatch?.route.lazy)
    ) {
      throw getInternalRouterError(400, {
        method: request.method,
        pathname: new URL(request.url).pathname,
        routeId: routeMatch == null ? void 0 : routeMatch.route.id,
      });
    }
    const requestMatches = routeMatch
      ? [routeMatch]
      : getLoaderMatchesUntilBoundary(matches, Object.keys(pendingActionError || {})[0]);
    const matchesToLoad = requestMatches.filter((m) => m.route.loader || m.route.lazy);
    if (matchesToLoad.length === 0) {
      return {
        matches,
        // Add a null for all matched routes for proper revalidation on the client
        loaderData: matches.reduce(
          (acc, m) =>
            Object.assign(acc, {
              [m.route.id]: null,
            }),
          {},
        ),
        errors: pendingActionError || null,
        statusCode: 200,
        loaderHeaders: {},
        activeDeferreds: null,
      };
    }
    const results = await Promise.all([
      ...matchesToLoad.map((match) =>
        callLoaderOrAction(
          "loader",
          request,
          match,
          matches,
          manifest,
          mapRouteProperties2,
          basename,
          future.v7_relativeSplatPath,
          {
            isStaticRequest: true,
            isRouteRequest,
            requestContext,
          },
        ),
      ),
    ]);
    if (request.signal.aborted) {
      throwStaticHandlerAbortedError(request, isRouteRequest, future);
    }
    const activeDeferreds = /* @__PURE__ */ new Map();
    const context = processRouteLoaderData(matches, matchesToLoad, results, pendingActionError, activeDeferreds);
    const executedLoaders = new Set(matchesToLoad.map((match) => match.route.id));
    matches.forEach((match) => {
      if (!executedLoaders.has(match.route.id)) {
        context.loaderData[match.route.id] = null;
      }
    });
    return _extends({}, context, {
      matches,
      activeDeferreds: activeDeferreds.size > 0 ? Object.fromEntries(activeDeferreds.entries()) : null,
    });
  }
  return {
    dataRoutes,
    query,
    queryRoute,
  };
}
function getStaticContextFromError(routes, context, error) {
  const newContext = _extends({}, context, {
    statusCode: isRouteErrorResponse(error) ? error.status : 500,
    errors: {
      [context._deepestRenderedBoundaryId || routes[0].id]: error,
    },
  });
  return newContext;
}
function throwStaticHandlerAbortedError(request, isRouteRequest, future) {
  if (future.v7_throwAbortReason && request.signal.reason !== void 0) {
    throw request.signal.reason;
  }
  const method = isRouteRequest ? "queryRoute" : "query";
  throw new Error(`${method}() call aborted: ${request.method} ${request.url}`);
}
function isSubmissionNavigation(opts) {
  return opts != null && (("formData" in opts && opts.formData != null) || ("body" in opts && opts.body !== void 0));
}
function normalizeTo(location, matches, basename, prependBasename, to, v7_relativeSplatPath, fromRouteId, relative) {
  let contextualMatches;
  let activeRouteMatch;
  if (fromRouteId) {
    contextualMatches = [];
    for (const match of matches) {
      contextualMatches.push(match);
      if (match.route.id === fromRouteId) {
        activeRouteMatch = match;
        break;
      }
    }
  } else {
    contextualMatches = matches;
    activeRouteMatch = matches[matches.length - 1];
  }
  const path = resolveTo(
    to ? to : ".",
    getResolveToMatches(contextualMatches, v7_relativeSplatPath),
    stripBasename(location.pathname, basename) || location.pathname,
    relative === "path",
  );
  if (to == null) {
    path.search = location.search;
    path.hash = location.hash;
  }
  if (
    (to == null || to === "" || to === ".") &&
    activeRouteMatch &&
    activeRouteMatch.route.index &&
    !hasNakedIndexQuery(path.search)
  ) {
    path.search = path.search ? path.search.replace(/^\?/, "?index&") : "?index";
  }
  if (prependBasename && basename !== "/") {
    path.pathname = path.pathname === "/" ? basename : joinPaths([basename, path.pathname]);
  }
  return createPath(path);
}
function normalizeNavigateOptions(normalizeFormMethod, isFetcher, path, opts) {
  if (!opts || !isSubmissionNavigation(opts)) {
    return {
      path,
    };
  }
  if (opts.formMethod && !isValidMethod(opts.formMethod)) {
    return {
      path,
      error: getInternalRouterError(405, {
        method: opts.formMethod,
      }),
    };
  }
  const getInvalidBodyError = () => ({
    path,
    error: getInternalRouterError(400, {
      type: "invalid-body",
    }),
  });
  const rawFormMethod = opts.formMethod || "get";
  const formMethod = normalizeFormMethod ? rawFormMethod.toUpperCase() : rawFormMethod.toLowerCase();
  const formAction = stripHashFromPath(path);
  if (opts.body !== void 0) {
    if (opts.formEncType === "text/plain") {
      if (!isMutationMethod(formMethod)) {
        return getInvalidBodyError();
      }
      const text =
        typeof opts.body === "string"
          ? opts.body
          : opts.body instanceof FormData || opts.body instanceof URLSearchParams
            ? // https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#plain-text-form-data
              Array.from(opts.body.entries()).reduce((acc, _ref5) => {
                const [name, value] = _ref5;
                return `${acc}${name}=${value}\n`;
              }, "")
            : String(opts.body);
      return {
        path,
        submission: {
          formMethod,
          formAction,
          formEncType: opts.formEncType,
          formData: void 0,
          json: void 0,
          text,
        },
      };
    }if (opts.formEncType === "application/json") {
      if (!isMutationMethod(formMethod)) {
        return getInvalidBodyError();
      }
      try {
        const json4 = typeof opts.body === "string" ? JSON.parse(opts.body) : opts.body;
        return {
          path,
          submission: {
            formMethod,
            formAction,
            formEncType: opts.formEncType,
            formData: void 0,
            json: json4,
            text: void 0,
          },
        };
      } catch (e) {
        return getInvalidBodyError();
      }
    }
  }
  invariant(typeof FormData === "function", "FormData is not available in this environment");
  let searchParams;
  let formData;
  if (opts.formData) {
    searchParams = convertFormDataToSearchParams(opts.formData);
    formData = opts.formData;
  } else if (opts.body instanceof FormData) {
    searchParams = convertFormDataToSearchParams(opts.body);
    formData = opts.body;
  } else if (opts.body instanceof URLSearchParams) {
    searchParams = opts.body;
    formData = convertSearchParamsToFormData(searchParams);
  } else if (opts.body == null) {
    searchParams = new URLSearchParams();
    formData = new FormData();
  } else {
    try {
      searchParams = new URLSearchParams(opts.body);
      formData = convertSearchParamsToFormData(searchParams);
    } catch (e) {
      return getInvalidBodyError();
    }
  }
  const submission = {
    formMethod,
    formAction,
    formEncType: (opts?.formEncType) || "application/x-www-form-urlencoded",
    formData,
    json: void 0,
    text: void 0,
  };
  if (isMutationMethod(submission.formMethod)) {
    return {
      path,
      submission,
    };
  }
  const parsedPath = parsePath(path);
  if (isFetcher && parsedPath.search && hasNakedIndexQuery(parsedPath.search)) {
    searchParams.append("index", "");
  }
  parsedPath.search = `?${searchParams}`;
  return {
    path: createPath(parsedPath),
    submission,
  };
}
function getLoaderMatchesUntilBoundary(matches, boundaryId) {
  let boundaryMatches = matches;
  if (boundaryId) {
    const index = matches.findIndex((m) => m.route.id === boundaryId);
    if (index >= 0) {
      boundaryMatches = matches.slice(0, index);
    }
  }
  return boundaryMatches;
}
function getMatchesToLoad(
  history,
  state,
  matches,
  submission,
  location,
  isInitialLoad,
  isRevalidationRequired,
  cancelledDeferredRoutes,
  cancelledFetcherLoads,
  deletedFetchers,
  fetchLoadMatches,
  fetchRedirectIds,
  routesToUse,
  basename,
  pendingActionData,
  pendingError,
) {
  const actionResult = pendingError
    ? Object.values(pendingError)[0]
    : pendingActionData
      ? Object.values(pendingActionData)[0]
      : void 0;
  const currentUrl = history.createURL(state.location);
  const nextUrl = history.createURL(location);
  const boundaryId = pendingError ? Object.keys(pendingError)[0] : void 0;
  const boundaryMatches = getLoaderMatchesUntilBoundary(matches, boundaryId);
  const navigationMatches = boundaryMatches.filter((match, index) => {
    const { route } = match;
    if (route.lazy) {
      return true;
    }
    if (route.loader == null) {
      return false;
    }
    if (isInitialLoad) {
      if (route.loader.hydrate) {
        return true;
      }
      return (
        state.loaderData[route.id] === void 0 && // Don't re-run if the loader ran and threw an error
        (!state.errors || state.errors[route.id] === void 0)
      );
    }
    if (
      isNewLoader(state.loaderData, state.matches[index], match) ||
      cancelledDeferredRoutes.some((id) => id === match.route.id)
    ) {
      return true;
    }
    const currentRouteMatch = state.matches[index];
    const nextRouteMatch = match;
    return shouldRevalidateLoader(
      match,
      _extends(
        {
          currentUrl,
          currentParams: currentRouteMatch.params,
          nextUrl,
          nextParams: nextRouteMatch.params,
        },
        submission,
        {
          actionResult,
          defaultShouldRevalidate:
            // Forced revalidation due to submission, useRevalidator, or X-Remix-Revalidate
            isRevalidationRequired || // Clicked the same link, resubmitted a GET form
            currentUrl.pathname + currentUrl.search === nextUrl.pathname + nextUrl.search || // Search params affect all loaders
            currentUrl.search !== nextUrl.search ||
            isNewRouteInstance(currentRouteMatch, nextRouteMatch),
        },
      ),
    );
  });
  const revalidatingFetchers = [];
  fetchLoadMatches.forEach((f, key) => {
    if (isInitialLoad || !matches.some((m) => m.route.id === f.routeId) || deletedFetchers.has(key)) {
      return;
    }
    const fetcherMatches = matchRoutes(routesToUse, f.path, basename);
    if (!fetcherMatches) {
      revalidatingFetchers.push({
        key,
        routeId: f.routeId,
        path: f.path,
        matches: null,
        match: null,
        controller: null,
      });
      return;
    }
    const fetcher = state.fetchers.get(key);
    const fetcherMatch = getTargetMatch(fetcherMatches, f.path);
    let shouldRevalidate = false;
    if (fetchRedirectIds.has(key)) {
      shouldRevalidate = false;
    } else if (cancelledFetcherLoads.includes(key)) {
      shouldRevalidate = true;
    } else if (fetcher && fetcher.state !== "idle" && fetcher.data === void 0) {
      shouldRevalidate = isRevalidationRequired;
    } else {
      shouldRevalidate = shouldRevalidateLoader(
        fetcherMatch,
        _extends(
          {
            currentUrl,
            currentParams: state.matches[state.matches.length - 1].params,
            nextUrl,
            nextParams: matches[matches.length - 1].params,
          },
          submission,
          {
            actionResult,
            defaultShouldRevalidate: isRevalidationRequired,
          },
        ),
      );
    }
    if (shouldRevalidate) {
      revalidatingFetchers.push({
        key,
        routeId: f.routeId,
        path: f.path,
        matches: fetcherMatches,
        match: fetcherMatch,
        controller: new AbortController(),
      });
    }
  });
  return [navigationMatches, revalidatingFetchers];
}
function isNewLoader(currentLoaderData, currentMatch, match) {
  const isNew =
    // [a] -> [a, b]
    !currentMatch || // [a, b] -> [a, c]
    match.route.id !== currentMatch.route.id;
  const isMissingData = currentLoaderData[match.route.id] === void 0;
  return isNew || isMissingData;
}
function isNewRouteInstance(currentMatch, match) {
  const currentPath = currentMatch.route.path;
  return (
    // param change for this match, /users/123 -> /users/456
    currentMatch.pathname !== match.pathname || // splat param changed, which is not present in match.path
    // e.g. /files/images/avatar.jpg -> files/finances.xls
    (currentPath?.endsWith("*") && currentMatch.params["*"] !== match.params["*"])
  );
}
function shouldRevalidateLoader(loaderMatch, arg) {
  if (loaderMatch.route.shouldRevalidate) {
    const routeChoice = loaderMatch.route.shouldRevalidate(arg);
    if (typeof routeChoice === "boolean") {
      return routeChoice;
    }
  }
  return arg.defaultShouldRevalidate;
}
async function loadLazyRouteModule(route, mapRouteProperties2, manifest) {
  if (!route.lazy) {
    return;
  }
  const lazyRoute = await route.lazy();
  if (!route.lazy) {
    return;
  }
  const routeToUpdate = manifest[route.id];
  invariant(routeToUpdate, "No route found in manifest");
  const routeUpdates = {};
  for (const lazyRouteProperty in lazyRoute) {
    const staticRouteValue = routeToUpdate[lazyRouteProperty];
    const isPropertyStaticallyDefined =
      staticRouteValue !== void 0 && // This property isn't static since it should always be updated based
      // on the route updates
      lazyRouteProperty !== "hasErrorBoundary";
    warning(
      !isPropertyStaticallyDefined,
      `Route "${routeToUpdate.id}" has a static property "${lazyRouteProperty}" defined but its lazy function is also returning a value for this property. The lazy route property "${lazyRouteProperty}" will be ignored.`,
    );
    if (!isPropertyStaticallyDefined && !immutableRouteKeys.has(lazyRouteProperty)) {
      routeUpdates[lazyRouteProperty] = lazyRoute[lazyRouteProperty];
    }
  }
  Object.assign(routeToUpdate, routeUpdates);
  Object.assign(
    routeToUpdate,
    _extends({}, mapRouteProperties2(routeToUpdate), {
      lazy: void 0,
    }),
  );
}
async function callLoaderOrAction(
  type,
  request,
  match,
  matches,
  manifest,
  mapRouteProperties2,
  basename,
  v7_relativeSplatPath,
  opts,
) {
  if (opts === void 0) {
    opts = {};
  }
  let resultType;
  let result;
  let onReject;
  const runHandler = (handler) => {
    let reject;
    const abortPromise = new Promise((_, r) => (reject = r));
    onReject = () => reject();
    request.signal.addEventListener("abort", onReject);
    return Promise.race([
      handler({
        request,
        params: match.params,
        context: opts.requestContext,
      }),
      abortPromise,
    ]);
  };
  try {
    let handler = match.route[type];
    if (match.route.lazy) {
      if (handler) {
        let handlerError;
        const values = await Promise.all([
          // If the handler throws, don't let it immediately bubble out,
          // since we need to let the lazy() execution finish so we know if this
          // route has a boundary that can handle the error
          runHandler(handler).catch((e) => {
            handlerError = e;
          }),
          loadLazyRouteModule(match.route, mapRouteProperties2, manifest),
        ]);
        if (handlerError) {
          throw handlerError;
        }
        result = values[0];
      } else {
        await loadLazyRouteModule(match.route, mapRouteProperties2, manifest);
        handler = match.route[type];
        if (handler) {
          result = await runHandler(handler);
        } else if (type === "action") {
          const url = new URL(request.url);
          const pathname = url.pathname + url.search;
          throw getInternalRouterError(405, {
            method: request.method,
            pathname,
            routeId: match.route.id,
          });
        } else {
          return {
            type: ResultType.data,
            data: void 0,
          };
        }
      }
    } else if (!handler) {
      const url = new URL(request.url);
      const pathname = url.pathname + url.search;
      throw getInternalRouterError(404, {
        pathname,
      });
    } else {
      result = await runHandler(handler);
    }
    invariant(
      result !== void 0,
      `You defined ${type === "action" ? "an action" : "a loader"} for route "${match.route.id}\" but didn't return anything from your `${type}\` function. Please return a value or \`null\`.`,
    );
  } catch (e) {
    resultType = ResultType.error;
    result = e;
  } finally {
    if (onReject) {
      request.signal.removeEventListener("abort", onReject);
    }
  }
  if (isResponse(result)) {
    const status = result.status;
    if (redirectStatusCodes.has(status)) {
      let location = result.headers.get("Location");
      invariant(location, "Redirects returned/thrown from loaders/actions must have a Location header");
      if (!ABSOLUTE_URL_REGEX.test(location)) {
        location = normalizeTo(
          new URL(request.url),
          matches.slice(0, matches.indexOf(match) + 1),
          basename,
          true,
          location,
          v7_relativeSplatPath,
        );
      } else if (!opts.isStaticRequest) {
        const currentUrl = new URL(request.url);
        const url = location.startsWith("//") ? new URL(currentUrl.protocol + location) : new URL(location);
        const isSameBasename = stripBasename(url.pathname, basename) != null;
        if (url.origin === currentUrl.origin && isSameBasename) {
          location = url.pathname + url.search + url.hash;
        }
      }
      if (opts.isStaticRequest) {
        result.headers.set("Location", location);
        throw result;
      }
      return {
        type: ResultType.redirect,
        status,
        location,
        revalidate: result.headers.get("X-Remix-Revalidate") !== null,
        reloadDocument: result.headers.get("X-Remix-Reload-Document") !== null,
      };
    }
    if (opts.isRouteRequest) {
      const queryRouteResponse = {
        type: resultType === ResultType.error ? ResultType.error : ResultType.data,
        response: result,
      };
      throw queryRouteResponse;
    }
    let data;
    try {
      const contentType = result.headers.get("Content-Type");
      if (contentType && /\bapplication\/json\b/.test(contentType)) {
        if (result.body == null) {
          data = null;
        } else {
          data = await result.json();
        }
      } else {
        data = await result.text();
      }
    } catch (e) {
      return {
        type: ResultType.error,
        error: e,
      };
    }
    if (resultType === ResultType.error) {
      return {
        type: resultType,
        error: new ErrorResponseImpl(status, result.statusText, data),
        headers: result.headers,
      };
    }
    return {
      type: ResultType.data,
      data,
      statusCode: result.status,
      headers: result.headers,
    };
  }
  if (resultType === ResultType.error) {
    return {
      type: resultType,
      error: result,
    };
  }
  if (isDeferredData(result)) {
    let _result$init;
    let _result$init2;
    return {
      type: ResultType.deferred,
      deferredData: result,
      statusCode: (_result$init = result.init) == null ? void 0 : _result$init.status,
      headers:
        ((_result$init2 = result.init) == null ? void 0 : _result$init2.headers) && new Headers(result.init.headers),
    };
  }
  return {
    type: ResultType.data,
    data: result,
  };
}
function createClientSideRequest(history, location, signal, submission) {
  const url = history.createURL(stripHashFromPath(location)).toString();
  const init = {
    signal,
  };
  if (submission && isMutationMethod(submission.formMethod)) {
    const { formMethod, formEncType } = submission;
    init.method = formMethod.toUpperCase();
    if (formEncType === "application/json") {
      init.headers = new Headers({
        "Content-Type": formEncType,
      });
      init.body = JSON.stringify(submission.json);
    } else if (formEncType === "text/plain") {
      init.body = submission.text;
    } else if (formEncType === "application/x-www-form-urlencoded" && submission.formData) {
      init.body = convertFormDataToSearchParams(submission.formData);
    } else {
      init.body = submission.formData;
    }
  }
  return new Request(url, init);
}
function convertFormDataToSearchParams(formData) {
  const searchParams = new URLSearchParams();
  for (const [key, value] of formData.entries()) {
    searchParams.append(key, typeof value === "string" ? value : value.name);
  }
  return searchParams;
}
function convertSearchParamsToFormData(searchParams) {
  const formData = new FormData();
  for (const [key, value] of searchParams.entries()) {
    formData.append(key, value);
  }
  return formData;
}
function processRouteLoaderData(matches, matchesToLoad, results, pendingError, activeDeferreds) {
  const loaderData = {};
  let errors = null;
  let statusCode;
  let foundError = false;
  const loaderHeaders = {};
  results.forEach((result, index) => {
    const id = matchesToLoad[index].route.id;
    invariant(!isRedirectResult(result), "Cannot handle redirect results in processLoaderData");
    if (isErrorResult(result)) {
      const boundaryMatch = findNearestBoundary(matches, id);
      let error = result.error;
      if (pendingError) {
        error = Object.values(pendingError)[0];
        pendingError = void 0;
      }
      errors = errors || {};
      if (errors[boundaryMatch.route.id] == null) {
        errors[boundaryMatch.route.id] = error;
      }
      loaderData[id] = void 0;
      if (!foundError) {
        foundError = true;
        statusCode = isRouteErrorResponse(result.error) ? result.error.status : 500;
      }
      if (result.headers) {
        loaderHeaders[id] = result.headers;
      }
    } else {
      if (isDeferredResult(result)) {
        activeDeferreds.set(id, result.deferredData);
        loaderData[id] = result.deferredData.data;
      } else {
        loaderData[id] = result.data;
      }
      if (result.statusCode != null && result.statusCode !== 200 && !foundError) {
        statusCode = result.statusCode;
      }
      if (result.headers) {
        loaderHeaders[id] = result.headers;
      }
    }
  });
  if (pendingError) {
    errors = pendingError;
    loaderData[Object.keys(pendingError)[0]] = void 0;
  }
  return {
    loaderData,
    errors,
    statusCode: statusCode || 200,
    loaderHeaders,
  };
}
function processLoaderData(
  state,
  matches,
  matchesToLoad,
  results,
  pendingError,
  revalidatingFetchers,
  fetcherResults,
  activeDeferreds,
) {
  let { loaderData, errors } = processRouteLoaderData(matches, matchesToLoad, results, pendingError, activeDeferreds);
  for (let index = 0; index < revalidatingFetchers.length; index++) {
    const { key, match, controller } = revalidatingFetchers[index];
    invariant(
      fetcherResults !== void 0 && fetcherResults[index] !== void 0,
      "Did not find corresponding fetcher result",
    );
    const result = fetcherResults[index];
    if (controller?.signal.aborted) {
    } else if (isErrorResult(result)) {
      const boundaryMatch = findNearestBoundary(state.matches, match == null ? void 0 : match.route.id);
      if (!(errors?.[boundaryMatch.route.id])) {
        errors = _extends({}, errors, {
          [boundaryMatch.route.id]: result.error,
        });
      }
      state.fetchers.delete(key);
    } else if (isRedirectResult(result)) {
      invariant(false, "Unhandled fetcher revalidation redirect");
    } else if (isDeferredResult(result)) {
      invariant(false, "Unhandled fetcher deferred data");
    } else {
      const doneFetcher = getDoneFetcher(result.data);
      state.fetchers.set(key, doneFetcher);
    }
  }
  return {
    loaderData,
    errors,
  };
}
function mergeLoaderData(loaderData, newLoaderData, matches, errors) {
  const mergedLoaderData = _extends({}, newLoaderData);
  for (const match of matches) {
    const id = match.route.id;
    if (newLoaderData.hasOwnProperty(id)) {
      if (newLoaderData[id] !== void 0) {
        mergedLoaderData[id] = newLoaderData[id];
      }
    } else if (loaderData[id] !== void 0 && match.route.loader) {
      mergedLoaderData[id] = loaderData[id];
    }
    if (errors?.hasOwnProperty(id)) {
      break;
    }
  }
  return mergedLoaderData;
}
function findNearestBoundary(matches, routeId) {
  const eligibleMatches = routeId
    ? matches.slice(0, matches.findIndex((m) => m.route.id === routeId) + 1)
    : [...matches];
  return eligibleMatches.reverse().find((m) => m.route.hasErrorBoundary === true) || matches[0];
}
function getShortCircuitMatches(routes) {
  const route =
    routes.length === 1
      ? routes[0]
      : routes.find((r) => r.index || !r.path || r.path === "/") || {
          id: "__shim-error-route__",
        };
  return {
    matches: [
      {
        params: {},
        pathname: "",
        pathnameBase: "",
        route,
      },
    ],
    route,
  };
}
function getInternalRouterError(status, _temp5) {
  const { pathname, routeId, method, type } = _temp5 === void 0 ? {} : _temp5;
  let statusText = "Unknown Server Error";
  let errorMessage = "Unknown @remix-run/router error";
  if (status === 400) {
    statusText = "Bad Request";
    if (method && pathname && routeId) {
      errorMessage =
        `You made a ${method} request to "${pathname}" but did not provide a \`loader\` for route "${routeId}", so there is no way to handle the request.`;
    } else if (type === "defer-action") {
      errorMessage = "defer() is not supported in actions";
    } else if (type === "invalid-body") {
      errorMessage = "Unable to encode submission body";
    }
  } else if (status === 403) {
    statusText = "Forbidden";
    errorMessage = `Route "${routeId}" does not match URL "${pathname}"`;
  } else if (status === 404) {
    statusText = "Not Found";
    errorMessage = `No route matches URL "${pathname}"`;
  } else if (status === 405) {
    statusText = "Method Not Allowed";
    if (method && pathname && routeId) {
      errorMessage =
        `You made a ${method.toUpperCase()} request to "${pathname}" but did not provide an \`action\` for route "${routeId}", so there is no way to handle the request.`;
    } else if (method) {
      errorMessage = `Invalid request method "${method.toUpperCase()}"`;
    }
  }
  return new ErrorResponseImpl(status || 500, statusText, new Error(errorMessage), true);
}
function findRedirect(results) {
  for (let i = results.length - 1; i >= 0; i--) {
    const result = results[i];
    if (isRedirectResult(result)) {
      return {
        result,
        idx: i,
      };
    }
  }
}
function stripHashFromPath(path) {
  const parsedPath = typeof path === "string" ? parsePath(path) : path;
  return createPath(
    _extends({}, parsedPath, {
      hash: "",
    }),
  );
}
function isHashChangeOnly(a, b) {
  if (a.pathname !== b.pathname || a.search !== b.search) {
    return false;
  }
  if (a.hash === "") {
    return b.hash !== "";
  }if (a.hash === b.hash) {
    return true;
  }if (b.hash !== "") {
    return true;
  }
  return false;
}
function isDeferredResult(result) {
  return result.type === ResultType.deferred;
}
function isErrorResult(result) {
  return result.type === ResultType.error;
}
function isRedirectResult(result) {
  return (result?.type) === ResultType.redirect;
}
function isDeferredData(value) {
  const deferred = value;
  return (
    deferred &&
    typeof deferred === "object" &&
    typeof deferred.data === "object" &&
    typeof deferred.subscribe === "function" &&
    typeof deferred.cancel === "function" &&
    typeof deferred.resolveData === "function"
  );
}
function isResponse(value) {
  return (
    value != null &&
    typeof value.status === "number" &&
    typeof value.statusText === "string" &&
    typeof value.headers === "object" &&
    typeof value.body !== "undefined"
  );
}
function isRedirectResponse(result) {
  if (!isResponse(result)) {
    return false;
  }
  const status = result.status;
  const location = result.headers.get("Location");
  return status >= 300 && status <= 399 && location != null;
}
function isQueryRouteResponse(obj) {
  return obj && isResponse(obj.response) && (obj.type === ResultType.data || obj.type === ResultType.error);
}
function isValidMethod(method) {
  return validRequestMethods.has(method.toLowerCase());
}
function isMutationMethod(method) {
  return validMutationMethods.has(method.toLowerCase());
}
async function resolveDeferredResults(currentMatches, matchesToLoad, results, signals, isFetcher, currentLoaderData) {
  for (let index = 0; index < results.length; index++) {
    const result = results[index];
    const match = matchesToLoad[index];
    if (!match) {
      continue;
    }
    const currentMatch = currentMatches.find((m) => m.route.id === match.route.id);
    const isRevalidatingLoader =
      currentMatch != null &&
      !isNewRouteInstance(currentMatch, match) &&
      (currentLoaderData?.[match.route.id]) !== void 0;
    if (isDeferredResult(result) && (isFetcher || isRevalidatingLoader)) {
      const signal = signals[index];
      invariant(signal, "Expected an AbortSignal for revalidating fetcher deferred result");
      await resolveDeferredData(result, signal, isFetcher).then((result2) => {
        if (result2) {
          results[index] = result2 || results[index];
        }
      });
    }
  }
}
async function resolveDeferredData(result, signal, unwrap) {
  if (unwrap === void 0) {
    unwrap = false;
  }
  const aborted = await result.deferredData.resolveData(signal);
  if (aborted) {
    return;
  }
  if (unwrap) {
    try {
      return {
        type: ResultType.data,
        data: result.deferredData.unwrappedData,
      };
    } catch (e) {
      return {
        type: ResultType.error,
        error: e,
      };
    }
  }
  return {
    type: ResultType.data,
    data: result.deferredData.data,
  };
}
function hasNakedIndexQuery(search) {
  return new URLSearchParams(search).getAll("index").some((v) => v === "");
}
function getTargetMatch(matches, location) {
  const search = typeof location === "string" ? parsePath(location).search : location.search;
  if (matches[matches.length - 1].route.index && hasNakedIndexQuery(search || "")) {
    return matches[matches.length - 1];
  }
  const pathMatches = getPathContributingMatches(matches);
  return pathMatches[pathMatches.length - 1];
}
function getSubmissionFromNavigation(navigation) {
  const { formMethod, formAction, formEncType, text, formData, json: json4 } = navigation;
  if (!formMethod || !formAction || !formEncType) {
    return;
  }
  if (text != null) {
    return {
      formMethod,
      formAction,
      formEncType,
      formData: void 0,
      json: void 0,
      text,
    };
  }if (formData != null) {
    return {
      formMethod,
      formAction,
      formEncType,
      formData,
      json: void 0,
      text: void 0,
    };
  }if (json4 !== void 0) {
    return {
      formMethod,
      formAction,
      formEncType,
      formData: void 0,
      json: json4,
      text: void 0,
    };
  }
}
function getLoadingNavigation(location, submission) {
  if (submission) {
    const navigation = {
      state: "loading",
      location,
      formMethod: submission.formMethod,
      formAction: submission.formAction,
      formEncType: submission.formEncType,
      formData: submission.formData,
      json: submission.json,
      text: submission.text,
    };
    return navigation;
  }
    const navigation = {
      state: "loading",
      location,
      formMethod: void 0,
      formAction: void 0,
      formEncType: void 0,
      formData: void 0,
      json: void 0,
      text: void 0,
    };
    return navigation;
}
function getSubmittingNavigation(location, submission) {
  const navigation = {
    state: "submitting",
    location,
    formMethod: submission.formMethod,
    formAction: submission.formAction,
    formEncType: submission.formEncType,
    formData: submission.formData,
    json: submission.json,
    text: submission.text,
  };
  return navigation;
}
function getLoadingFetcher(submission, data) {
  if (submission) {
    const fetcher = {
      state: "loading",
      formMethod: submission.formMethod,
      formAction: submission.formAction,
      formEncType: submission.formEncType,
      formData: submission.formData,
      json: submission.json,
      text: submission.text,
      data,
    };
    return fetcher;
  }
    const fetcher = {
      state: "loading",
      formMethod: void 0,
      formAction: void 0,
      formEncType: void 0,
      formData: void 0,
      json: void 0,
      text: void 0,
      data,
    };
    return fetcher;
}
function getSubmittingFetcher(submission, existingFetcher) {
  const fetcher = {
    state: "submitting",
    formMethod: submission.formMethod,
    formAction: submission.formAction,
    formEncType: submission.formEncType,
    formData: submission.formData,
    json: submission.json,
    text: submission.text,
    data: existingFetcher ? existingFetcher.data : void 0,
  };
  return fetcher;
}
function getDoneFetcher(data) {
  const fetcher = {
    state: "idle",
    formMethod: void 0,
    formAction: void 0,
    formEncType: void 0,
    formData: void 0,
    json: void 0,
    text: void 0,
    data,
  };
  return fetcher;
}
function restoreAppliedTransitions(_window, transitions) {
  try {
    const sessionPositions = _window.sessionStorage.getItem(TRANSITIONS_STORAGE_KEY);
    if (sessionPositions) {
      const json4 = JSON.parse(sessionPositions);
      for (const [k, v] of Object.entries(json4 || {})) {
        if (v && Array.isArray(v)) {
          transitions.set(k, new Set(v || []));
        }
      }
    }
  } catch (e) {}
}
function persistAppliedTransitions(_window, transitions) {
  if (transitions.size > 0) {
    const json4 = {};
    for (const [k, v] of transitions) {
      json4[k] = [...v];
    }
    try {
      _window.sessionStorage.setItem(TRANSITIONS_STORAGE_KEY, JSON.stringify(json4));
    } catch (error) {
      warning(false, `Failed to save applied view transitions in sessionStorage (${error}).`);
    }
  }
}
let Action;
let PopStateEventType;
let ResultType;
let immutableRouteKeys;
let paramRe;
let dynamicSegmentValue;
let indexRouteValue;
let emptySegmentValue;
let staticSegmentValue;
let splatPenalty;
let isSplat;
let joinPaths;
let normalizePathname;
let normalizeSearch;
let normalizeHash;
let json;
let AbortedDeferredError;
let DeferredData;
let defer;
let redirect;
let redirectDocument;
let ErrorResponseImpl;
let validMutationMethodsArr;
let validMutationMethods;
let validRequestMethodsArr;
let validRequestMethods;
let redirectStatusCodes;
let redirectPreserveMethodStatusCodes;
let IDLE_NAVIGATION;
let IDLE_FETCHER;
let IDLE_BLOCKER;
let ABSOLUTE_URL_REGEX;
let defaultMapRouteProperties;
let TRANSITIONS_STORAGE_KEY;
let UNSAFE_DEFERRED_SYMBOL;
const init_router = __esm({
  "node_modules/@remix-run/router/dist/router.js"() {
    ((Action2) => {
      Action2.Pop = "POP";
      Action2.Push = "PUSH";
      Action2.Replace = "REPLACE";
    })(Action || (Action = {}));
    PopStateEventType = "popstate";
    ((ResultType2) => {
      ResultType2.data = "data";
      ResultType2.deferred = "deferred";
      ResultType2.redirect = "redirect";
      ResultType2.error = "error";
    })(ResultType || (ResultType = {}));
    immutableRouteKeys = /* @__PURE__ */ new Set(["lazy", "caseSensitive", "path", "id", "index", "children"]);
    paramRe = /^:[\w-]+$/;
    dynamicSegmentValue = 3;
    indexRouteValue = 2;
    emptySegmentValue = 1;
    staticSegmentValue = 10;
    splatPenalty = -2;
    isSplat = (s) => s === "*";
    joinPaths = (paths) => paths.join("/").replace(/\/\/+/g, "/");
    normalizePathname = (pathname) => pathname.replace(/\/+$/, "").replace(/^\/*/, "/");
    normalizeSearch = (search) => (!search || search === "?" ? "" : search.startsWith("?") ? search : `?${search}`);
    normalizeHash = (hash) => (!hash || hash === "#" ? "" : hash.startsWith("#") ? hash : `#${hash}`);
    json = function json2(data, init) {
      if (init === void 0) {
        init = {};
      }
      const responseInit =
        typeof init === "number"
          ? {
              status: init,
            }
          : init;
      const headers = new Headers(responseInit.headers);
      if (!headers.has("Content-Type")) {
        headers.set("Content-Type", "application/json; charset=utf-8");
      }
      return new Response(
        JSON.stringify(data),
        _extends({}, responseInit, {
          headers,
        }),
      );
    };
    AbortedDeferredError = class extends Error {};
    DeferredData = class {
      constructor(data, responseInit) {
        this.pendingKeysSet = /* @__PURE__ */ new Set();
        this.subscribers = /* @__PURE__ */ new Set();
        this.deferredKeys = [];
        invariant(data && typeof data === "object" && !Array.isArray(data), "defer() only accepts plain objects");
        let reject;
        this.abortPromise = new Promise((_, r) => (reject = r));
        this.controller = new AbortController();
        const onAbort = () => reject(new AbortedDeferredError("Deferred data aborted"));
        this.unlistenAbortSignal = () => this.controller.signal.removeEventListener("abort", onAbort);
        this.controller.signal.addEventListener("abort", onAbort);
        this.data = Object.entries(data).reduce((acc, _ref2) => {
          const [key, value] = _ref2;
          return Object.assign(acc, {
            [key]: this.trackPromise(key, value),
          });
        }, {});
        if (this.done) {
          this.unlistenAbortSignal();
        }
        this.init = responseInit;
      }
      trackPromise(key, value) {
        if (!(value instanceof Promise)) {
          return value;
        }
        this.deferredKeys.push(key);
        this.pendingKeysSet.add(key);
        const promise = Promise.race([value, this.abortPromise]).then(
          (data) => this.onSettle(promise, key, void 0, data),
          (error) => this.onSettle(promise, key, error),
        );
        promise.catch(() => {});
        Object.defineProperty(promise, "_tracked", {
          get: () => true,
        });
        return promise;
      }
      onSettle(promise, key, error, data) {
        if (this.controller.signal.aborted && error instanceof AbortedDeferredError) {
          this.unlistenAbortSignal();
          Object.defineProperty(promise, "_error", {
            get: () => error,
          });
          return Promise.reject(error);
        }
        this.pendingKeysSet.delete(key);
        if (this.done) {
          this.unlistenAbortSignal();
        }
        if (error === void 0 && data === void 0) {
          const undefinedError = new Error(
            `Deferred data for key "${key}" resolved/rejected with \`undefined\`, you must resolve/reject with a value or \`null\`.`,
          );
          Object.defineProperty(promise, "_error", {
            get: () => undefinedError,
          });
          this.emit(false, key);
          return Promise.reject(undefinedError);
        }
        if (data === void 0) {
          Object.defineProperty(promise, "_error", {
            get: () => error,
          });
          this.emit(false, key);
          return Promise.reject(error);
        }
        Object.defineProperty(promise, "_data", {
          get: () => data,
        });
        this.emit(false, key);
        return data;
      }
      emit(aborted, settledKey) {
        this.subscribers.forEach((subscriber) => subscriber(aborted, settledKey));
      }
      subscribe(fn) {
        this.subscribers.add(fn);
        return () => this.subscribers.delete(fn);
      }
      cancel() {
        this.controller.abort();
        this.pendingKeysSet.forEach((v, k) => this.pendingKeysSet.delete(k));
        this.emit(true);
      }
      async resolveData(signal) {
        let aborted = false;
        if (!this.done) {
          const onAbort = () => this.cancel();
          signal.addEventListener("abort", onAbort);
          aborted = await new Promise((resolve) => {
            this.subscribe((aborted2) => {
              signal.removeEventListener("abort", onAbort);
              if (aborted2 || this.done) {
                resolve(aborted2);
              }
            });
          });
        }
        return aborted;
      }
      get done() {
        return this.pendingKeysSet.size === 0;
      }
      get unwrappedData() {
        invariant(this.data !== null && this.done, "Can only unwrap data on initialized and settled deferreds");
        return Object.entries(this.data).reduce((acc, _ref3) => {
          const [key, value] = _ref3;
          return Object.assign(acc, {
            [key]: unwrapTrackedPromise(value),
          });
        }, {});
      }
      get pendingKeys() {
        return Array.from(this.pendingKeysSet);
      }
    };
    defer = function defer2(data, init) {
      if (init === void 0) {
        init = {};
      }
      const responseInit =
        typeof init === "number"
          ? {
              status: init,
            }
          : init;
      return new DeferredData(data, responseInit);
    };
    redirect = function redirect2(url, init) {
      if (init === void 0) {
        init = 302;
      }
      let responseInit = init;
      if (typeof responseInit === "number") {
        responseInit = {
          status: responseInit,
        };
      } else if (typeof responseInit.status === "undefined") {
        responseInit.status = 302;
      }
      const headers = new Headers(responseInit.headers);
      headers.set("Location", url);
      return new Response(
        null,
        _extends({}, responseInit, {
          headers,
        }),
      );
    };
    redirectDocument = (url, init) => {
      const response = redirect(url, init);
      response.headers.set("X-Remix-Reload-Document", "true");
      return response;
    };
    ErrorResponseImpl = class {
      constructor(status, statusText, data, internal) {
        if (internal === void 0) {
          internal = false;
        }
        this.status = status;
        this.statusText = statusText || "";
        this.internal = internal;
        if (data instanceof Error) {
          this.data = data.toString();
          this.error = data;
        } else {
          this.data = data;
        }
      }
    };
    validMutationMethodsArr = ["post", "put", "patch", "delete"];
    validMutationMethods = new Set(validMutationMethodsArr);
    validRequestMethodsArr = ["get", ...validMutationMethodsArr];
    validRequestMethods = new Set(validRequestMethodsArr);
    redirectStatusCodes = /* @__PURE__ */ new Set([301, 302, 303, 307, 308]);
    redirectPreserveMethodStatusCodes = /* @__PURE__ */ new Set([307, 308]);
    IDLE_NAVIGATION = {
      state: "idle",
      location: void 0,
      formMethod: void 0,
      formAction: void 0,
      formEncType: void 0,
      formData: void 0,
      json: void 0,
      text: void 0,
    };
    IDLE_FETCHER = {
      state: "idle",
      data: void 0,
      formMethod: void 0,
      formAction: void 0,
      formEncType: void 0,
      formData: void 0,
      json: void 0,
      text: void 0,
    };
    IDLE_BLOCKER = {
      state: "unblocked",
      proceed: void 0,
      reset: void 0,
      location: void 0,
    };
    ABSOLUTE_URL_REGEX = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;
    defaultMapRouteProperties = (route) => ({
      hasErrorBoundary: Boolean(route.hasErrorBoundary),
    });
    TRANSITIONS_STORAGE_KEY = "remix-router-transitions";
    UNSAFE_DEFERRED_SYMBOL = Symbol("deferred");
  },
});

// node_modules/react-router/dist/index.js
const dist_exports = {};
__export(dist_exports, {
  AbortedDeferredError: () => AbortedDeferredError,
  Await: () => Await,
  MemoryRouter: () => MemoryRouter,
  Navigate: () => Navigate,
  NavigationType: () => Action,
  Outlet: () => Outlet,
  Route: () => Route,
  Router: () => Router,
  RouterProvider: () => RouterProvider,
  Routes: () => Routes,
  UNSAFE_DataRouterContext: () => DataRouterContext,
  UNSAFE_DataRouterStateContext: () => DataRouterStateContext,
  UNSAFE_LocationContext: () => LocationContext,
  UNSAFE_NavigationContext: () => NavigationContext,
  UNSAFE_RouteContext: () => RouteContext,
  UNSAFE_mapRouteProperties: () => mapRouteProperties,
  UNSAFE_useRouteId: () => useRouteId,
  UNSAFE_useRoutesImpl: () => useRoutesImpl,
  createMemoryRouter: () => createMemoryRouter,
  createPath: () => createPath,
  createRoutesFromChildren: () => createRoutesFromChildren,
  createRoutesFromElements: () => createRoutesFromChildren,
  defer: () => defer,
  generatePath: () => generatePath,
  isRouteErrorResponse: () => isRouteErrorResponse,
  json: () => json,
  matchPath: () => matchPath,
  matchRoutes: () => matchRoutes,
  parsePath: () => parsePath,
  redirect: () => redirect,
  redirectDocument: () => redirectDocument,
  renderMatches: () => renderMatches,
  resolvePath: () => resolvePath,
  useActionData: () => useActionData,
  useAsyncError: () => useAsyncError,
  useAsyncValue: () => useAsyncValue,
  useBlocker: () => useBlocker,
  useHref: () => useHref,
  useInRouterContext: () => useInRouterContext,
  useLoaderData: () => useLoaderData,
  useLocation: () => useLocation,
  useMatch: () => useMatch,
  useMatches: () => useMatches,
  useNavigate: () => useNavigate,
  useNavigation: () => useNavigation,
  useNavigationType: () => useNavigationType,
  useOutlet: () => useOutlet,
  useOutletContext: () => useOutletContext,
  useParams: () => useParams,
  useResolvedPath: () => useResolvedPath,
  useRevalidator: () => useRevalidator,
  useRouteError: () => useRouteError,
  useRouteLoaderData: () => useRouteLoaderData,
  useRoutes: () => useRoutes,
});
function _extends2() {
  _extends2 = Object.assign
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
  return _extends2.apply(this, arguments);
}
function useHref(to, _temp) {
  const { relative } = _temp === void 0 ? {} : _temp;
  !useInRouterContext()
    ? true
      ? invariant(
          false,
          // TODO: This error is probably because they somehow have 2 versions of the
          // router loaded. We can help them understand how to avoid that.
          "useHref() may be used only in the context of a <Router> component.",
        )
      : invariant(false)
    : void 0;
  const { basename, navigator } = React.useContext(NavigationContext);
  const { hash, pathname, search } = useResolvedPath(to, {
    relative,
  });
  let joinedPathname = pathname;
  if (basename !== "/") {
    joinedPathname = pathname === "/" ? basename : joinPaths([basename, pathname]);
  }
  return navigator.createHref({
    pathname: joinedPathname,
    search,
    hash,
  });
}
function useInRouterContext() {
  return React.useContext(LocationContext) != null;
}
function useLocation() {
  !useInRouterContext()
    ? true
      ? invariant(
          false,
          // TODO: This error is probably because they somehow have 2 versions of the
          // router loaded. We can help them understand how to avoid that.
          "useLocation() may be used only in the context of a <Router> component.",
        )
      : invariant(false)
    : void 0;
  return React.useContext(LocationContext).location;
}
function useNavigationType() {
  return React.useContext(LocationContext).navigationType;
}
function useMatch(pattern) {
  !useInRouterContext()
    ? true
      ? invariant(
          false,
          // TODO: This error is probably because they somehow have 2 versions of the
          // router loaded. We can help them understand how to avoid that.
          "useMatch() may be used only in the context of a <Router> component.",
        )
      : invariant(false)
    : void 0;
  const { pathname } = useLocation();
  return React.useMemo(() => matchPath(pattern, pathname), [pathname, pattern]);
}
function useIsomorphicLayoutEffect(cb) {
  const isStatic = React.useContext(NavigationContext).static;
  if (!isStatic) {
    React.useLayoutEffect(cb);
  }
}
function useNavigate() {
  const { isDataRoute } = React.useContext(RouteContext);
  return isDataRoute ? useNavigateStable() : useNavigateUnstable();
}
function useNavigateUnstable() {
  !useInRouterContext()
    ? true
      ? invariant(
          false,
          // TODO: This error is probably because they somehow have 2 versions of the
          // router loaded. We can help them understand how to avoid that.
          "useNavigate() may be used only in the context of a <Router> component.",
        )
      : invariant(false)
    : void 0;
  const dataRouterContext = React.useContext(DataRouterContext);
  const { basename, future, navigator } = React.useContext(NavigationContext);
  const { matches } = React.useContext(RouteContext);
  const { pathname: locationPathname } = useLocation();
  const routePathnamesJson = JSON.stringify(getResolveToMatches(matches, future.v7_relativeSplatPath));
  const activeRef = React.useRef(false);
  useIsomorphicLayoutEffect(() => {
    activeRef.current = true;
  });
  const navigate = React.useCallback(
    (to, options) => {
      if (options === void 0) {
        options = {};
      }
      true ? warning(activeRef.current, navigateEffectWarning) : void 0;
      if (!activeRef.current) return;
      if (typeof to === "number") {
        navigator.go(to);
        return;
      }
      const path = resolveTo(to, JSON.parse(routePathnamesJson), locationPathname, options.relative === "path");
      if (dataRouterContext == null && basename !== "/") {
        path.pathname = path.pathname === "/" ? basename : joinPaths([basename, path.pathname]);
      }
      (options.replace ? navigator.replace : navigator.push)(path, options.state, options);
    },
    [basename, navigator, routePathnamesJson, locationPathname, dataRouterContext],
  );
  return navigate;
}
function useOutletContext() {
  return React.useContext(OutletContext);
}
function useOutlet(context) {
  const outlet = React.useContext(RouteContext).outlet;
  if (outlet) {
    return /* @__PURE__ */ React.createElement(
      OutletContext.Provider,
      {
        value: context,
      },
      outlet,
    );
  }
  return outlet;
}
function useParams() {
  const { matches } = React.useContext(RouteContext);
  const routeMatch = matches[matches.length - 1];
  return routeMatch ? routeMatch.params : {};
}
function useResolvedPath(to, _temp2) {
  const { relative } = _temp2 === void 0 ? {} : _temp2;
  const { future } = React.useContext(NavigationContext);
  const { matches } = React.useContext(RouteContext);
  const { pathname: locationPathname } = useLocation();
  const routePathnamesJson = JSON.stringify(getResolveToMatches(matches, future.v7_relativeSplatPath));
  return React.useMemo(
    () => resolveTo(to, JSON.parse(routePathnamesJson), locationPathname, relative === "path"),
    [to, routePathnamesJson, locationPathname, relative],
  );
}
function useRoutes(routes, locationArg) {
  return useRoutesImpl(routes, locationArg);
}
function useRoutesImpl(routes, locationArg, dataRouterState, future) {
  !useInRouterContext()
    ? true
      ? invariant(
          false,
          // TODO: This error is probably because they somehow have 2 versions of the
          // router loaded. We can help them understand how to avoid that.
          "useRoutes() may be used only in the context of a <Router> component.",
        )
      : invariant(false)
    : void 0;
  const { navigator } = React.useContext(NavigationContext);
  const { matches: parentMatches } = React.useContext(RouteContext);
  const routeMatch = parentMatches[parentMatches.length - 1];
  const parentParams = routeMatch ? routeMatch.params : {};
  const parentPathname = routeMatch ? routeMatch.pathname : "/";
  const parentPathnameBase = routeMatch ? routeMatch.pathnameBase : "/";
  const parentRoute = routeMatch?.route;
  if (true) {
    const parentPath = (parentRoute?.path) || "";
    warningOnce(
      parentPathname,
      !parentRoute || parentPath.endsWith("*"),
      `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${parentPathname}" (under <Route path="${parentPath}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${parentPath}"> to <Route path="${parentPath === "/" ? "*" : `${parentPath}/*`}">.`,
    );
  }
  const locationFromContext = useLocation();
  let location;
  if (locationArg) {
    let _parsedLocationArg$pa;
    const parsedLocationArg = typeof locationArg === "string" ? parsePath(locationArg) : locationArg;
    !(
      parentPathnameBase === "/" ||
      ((_parsedLocationArg$pa = parsedLocationArg.pathname) == null
        ? void 0
        : _parsedLocationArg$pa.startsWith(parentPathnameBase))
    )
      ? true
        ? invariant(
            false,
            `When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${parentPathnameBase}" but pathname "${parsedLocationArg.pathname}" was given in the \`location\` prop.`,
          )
        : invariant(false)
      : void 0;
    location = parsedLocationArg;
  } else {
    location = locationFromContext;
  }
  const pathname = location.pathname || "/";
  let remainingPathname = pathname;
  if (parentPathnameBase !== "/") {
    const parentSegments = parentPathnameBase.replace(/^\//, "").split("/");
    const segments = pathname.replace(/^\//, "").split("/");
    remainingPathname = `/${segments.slice(parentSegments.length).join("/")}`;
  }
  const matches = matchRoutes(routes, {
    pathname: remainingPathname,
  });
  if (true) {
    true
      ? warning(
          parentRoute || matches != null,
          `No routes matched location "${location.pathname}${location.search}${location.hash}" `,
        )
      : void 0;
    true
      ? warning(
          matches == null ||
            matches[matches.length - 1].route.element !== void 0 ||
            matches[matches.length - 1].route.Component !== void 0 ||
            matches[matches.length - 1].route.lazy !== void 0,
          `Matched leaf route at location "${location.pathname}${location.search}${location.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`,
        )
      : void 0;
  }
  const renderedMatches = _renderMatches(
    matches?.map((match) =>
        Object.assign({}, match, {
          params: Object.assign({}, parentParams, match.params),
          pathname: joinPaths([
            parentPathnameBase,
            // Re-encode pathnames that were decoded inside matchRoutes
            navigator.encodeLocation ? navigator.encodeLocation(match.pathname).pathname : match.pathname,
          ]),
          pathnameBase:
            match.pathnameBase === "/"
              ? parentPathnameBase
              : joinPaths([
                  parentPathnameBase,
                  // Re-encode pathnames that were decoded inside matchRoutes
                  navigator.encodeLocation ? navigator.encodeLocation(match.pathnameBase).pathname : match.pathnameBase,
                ]),
        }),
      ),
    parentMatches,
    dataRouterState,
    future,
  );
  if (locationArg && renderedMatches) {
    return /* @__PURE__ */ React.createElement(
      LocationContext.Provider,
      {
        value: {
          location: _extends2(
            {
              pathname: "/",
              search: "",
              hash: "",
              state: null,
              key: "default",
            },
            location,
          ),
          navigationType: Action.Pop,
        },
      },
      renderedMatches,
    );
  }
  return renderedMatches;
}
function DefaultErrorComponent() {
  const error = useRouteError();
  const message = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : error instanceof Error
      ? error.message
      : JSON.stringify(error);
  const stack = error instanceof Error ? error.stack : null;
  const lightgrey = "rgba(200,200,200, 0.5)";
  const preStyles = {
    padding: "0.5rem",
    backgroundColor: lightgrey,
  };
  const codeStyles = {
    padding: "2px 4px",
    backgroundColor: lightgrey,
  };
  let devInfo = null;
  if (true) {
    console.error("Error handled by React Router default ErrorBoundary:", error);
    devInfo = /* @__PURE__ */ React.createElement(
      React.Fragment,
      null,
      /* @__PURE__ */ React.createElement("p", null, "\u{1F4BF} Hey developer \u{1F44B}"),
      /* @__PURE__ */ React.createElement(
        "p",
        null,
        "You can provide a way better UX than this when your app throws errors by providing your own ",
        /* @__PURE__ */ React.createElement(
          "code",
          {
            style: codeStyles,
          },
          "ErrorBoundary",
        ),
        " or",
        " ",
        /* @__PURE__ */ React.createElement(
          "code",
          {
            style: codeStyles,
          },
          "errorElement",
        ),
        " prop on your route.",
      ),
    );
  }
  return /* @__PURE__ */ React.createElement(
    React.Fragment,
    null,
    /* @__PURE__ */ React.createElement("h2", null, "Unexpected Application Error!"),
    /* @__PURE__ */ React.createElement(
      "h3",
      {
        style: {
          fontStyle: "italic",
        },
      },
      message,
    ),
    stack
      ? /* @__PURE__ */ React.createElement(
          "pre",
          {
            style: preStyles,
          },
          stack,
        )
      : null,
    devInfo,
  );
}
function RenderedRoute(_ref) {
  const { routeContext, match, children } = _ref;
  const dataRouterContext = React.useContext(DataRouterContext);
  if (
    dataRouterContext?.static &&
    dataRouterContext.staticContext &&
    (match.route.errorElement || match.route.ErrorBoundary)
  ) {
    dataRouterContext.staticContext._deepestRenderedBoundaryId = match.route.id;
  }
  return /* @__PURE__ */ React.createElement(
    RouteContext.Provider,
    {
      value: routeContext,
    },
    children,
  );
}
function _renderMatches(matches, parentMatches, dataRouterState, future) {
  let _dataRouterState2;
  if (parentMatches === void 0) {
    parentMatches = [];
  }
  if (dataRouterState === void 0) {
    dataRouterState = null;
  }
  if (future === void 0) {
    future = null;
  }
  if (matches == null) {
    let _dataRouterState;
    if ((_dataRouterState = dataRouterState) != null && _dataRouterState.errors) {
      matches = dataRouterState.matches;
    } else {
      return null;
    }
  }
  let renderedMatches = matches;
  const errors = (_dataRouterState2 = dataRouterState) == null ? void 0 : _dataRouterState2.errors;
  if (errors != null) {
    const errorIndex = renderedMatches.findIndex((m) => m.route.id && (errors == null ? void 0 : errors[m.route.id]));
    !(errorIndex >= 0)
      ? true
        ? invariant(false, `Could not find a matching route for errors on route IDs: ${Object.keys(errors).join(",")}`)
        : invariant(false)
      : void 0;
    renderedMatches = renderedMatches.slice(0, Math.min(renderedMatches.length, errorIndex + 1));
  }
  let renderFallback = false;
  let fallbackIndex = -1;
  if (dataRouterState && future && future.v7_partialHydration) {
    for (let i = 0; i < renderedMatches.length; i++) {
      const match = renderedMatches[i];
      if (match.route.HydrateFallback || match.route.hydrateFallbackElement) {
        fallbackIndex = i;
      }
      if (match.route.id) {
        const { loaderData, errors: errors2 } = dataRouterState;
        const needsToRunLoader =
          match.route.loader &&
          loaderData[match.route.id] === void 0 &&
          (!errors2 || errors2[match.route.id] === void 0);
        if (match.route.lazy || needsToRunLoader) {
          renderFallback = true;
          if (fallbackIndex >= 0) {
            renderedMatches = renderedMatches.slice(0, fallbackIndex + 1);
          } else {
            renderedMatches = [renderedMatches[0]];
          }
          break;
        }
      }
    }
  }
  return renderedMatches.reduceRight((outlet, match, index) => {
    let error;
    let shouldRenderHydrateFallback = false;
    let errorElement = null;
    let hydrateFallbackElement = null;
    if (dataRouterState) {
      error = errors && match.route.id ? errors[match.route.id] : void 0;
      errorElement = match.route.errorElement || defaultErrorElement;
      if (renderFallback) {
        if (fallbackIndex < 0 && index === 0) {
          warningOnce(
            "route-fallback",
            false,
            "No `HydrateFallback` element provided to render during initial hydration",
          );
          shouldRenderHydrateFallback = true;
          hydrateFallbackElement = null;
        } else if (fallbackIndex === index) {
          shouldRenderHydrateFallback = true;
          hydrateFallbackElement = match.route.hydrateFallbackElement || null;
        }
      }
    }
    const matches2 = parentMatches.concat(renderedMatches.slice(0, index + 1));
    const getChildren = () => {
      let children;
      if (error) {
        children = errorElement;
      } else if (shouldRenderHydrateFallback) {
        children = hydrateFallbackElement;
      } else if (match.route.Component) {
        children = /* @__PURE__ */ React.createElement(match.route.Component, null);
      } else if (match.route.element) {
        children = match.route.element;
      } else {
        children = outlet;
      }
      return /* @__PURE__ */ React.createElement(RenderedRoute, {
        match,
        routeContext: {
          outlet,
          matches: matches2,
          isDataRoute: dataRouterState != null,
        },
        children,
      });
    };
    return dataRouterState && (match.route.ErrorBoundary || match.route.errorElement || index === 0)
      ? /* @__PURE__ */ React.createElement(RenderErrorBoundary, {
          location: dataRouterState.location,
          revalidation: dataRouterState.revalidation,
          component: errorElement,
          error,
          children: getChildren(),
          routeContext: {
            outlet: null,
            matches: matches2,
            isDataRoute: true,
          },
        })
      : getChildren();
  }, null);
}
function getDataRouterConsoleError(hookName) {
  return `${hookName} must be used within a data router.  See https://reactrouter.com/routers/picking-a-router.`;
}
function useDataRouterContext(hookName) {
  const ctx = React.useContext(DataRouterContext);
  !ctx ? (true ? invariant(false, getDataRouterConsoleError(hookName)) : invariant(false)) : void 0;
  return ctx;
}
function useDataRouterState(hookName) {
  const state = React.useContext(DataRouterStateContext);
  !state ? (true ? invariant(false, getDataRouterConsoleError(hookName)) : invariant(false)) : void 0;
  return state;
}
function useRouteContext(hookName) {
  const route = React.useContext(RouteContext);
  !route ? (true ? invariant(false, getDataRouterConsoleError(hookName)) : invariant(false)) : void 0;
  return route;
}
function useCurrentRouteId(hookName) {
  const route = useRouteContext(hookName);
  const thisRoute = route.matches[route.matches.length - 1];
  !thisRoute.route.id
    ? true
      ? invariant(false, `${hookName} can only be used on routes that contain a unique "id"`)
      : invariant(false)
    : void 0;
  return thisRoute.route.id;
}
function useRouteId() {
  return useCurrentRouteId(DataRouterStateHook.UseRouteId);
}
function useNavigation() {
  const state = useDataRouterState(DataRouterStateHook.UseNavigation);
  return state.navigation;
}
function useRevalidator() {
  const dataRouterContext = useDataRouterContext(DataRouterHook.UseRevalidator);
  const state = useDataRouterState(DataRouterStateHook.UseRevalidator);
  return React.useMemo(
    () => ({
      revalidate: dataRouterContext.router.revalidate,
      state: state.revalidation,
    }),
    [dataRouterContext.router.revalidate, state.revalidation],
  );
}
function useMatches() {
  const { matches, loaderData } = useDataRouterState(DataRouterStateHook.UseMatches);
  return React.useMemo(() => matches.map((m) => convertRouteMatchToUiMatch(m, loaderData)), [matches, loaderData]);
}
function useLoaderData() {
  const state = useDataRouterState(DataRouterStateHook.UseLoaderData);
  const routeId = useCurrentRouteId(DataRouterStateHook.UseLoaderData);
  if (state.errors && state.errors[routeId] != null) {
    console.error(`You cannot \`useLoaderData\` in an errorElement (routeId: ${routeId})`);
    return void 0;
  }
  return state.loaderData[routeId];
}
function useRouteLoaderData(routeId) {
  const state = useDataRouterState(DataRouterStateHook.UseRouteLoaderData);
  return state.loaderData[routeId];
}
function useActionData() {
  const state = useDataRouterState(DataRouterStateHook.UseActionData);
  const routeId = useCurrentRouteId(DataRouterStateHook.UseLoaderData);
  return state.actionData ? state.actionData[routeId] : void 0;
}
function useRouteError() {
  let _state$errors;
  const error = React.useContext(RouteErrorContext);
  const state = useDataRouterState(DataRouterStateHook.UseRouteError);
  const routeId = useCurrentRouteId(DataRouterStateHook.UseRouteError);
  if (error !== void 0) {
    return error;
  }
  return (_state$errors = state.errors) == null ? void 0 : _state$errors[routeId];
}
function useAsyncValue() {
  const value = React.useContext(AwaitContext);
  return value == null ? void 0 : value._data;
}
function useAsyncError() {
  const value = React.useContext(AwaitContext);
  return value == null ? void 0 : value._error;
}
function useBlocker(shouldBlock) {
  const { router: router2, basename } = useDataRouterContext(DataRouterHook.UseBlocker);
  const state = useDataRouterState(DataRouterStateHook.UseBlocker);
  const [blockerKey, setBlockerKey] = React.useState("");
  const blockerFunction = React.useCallback(
    (arg) => {
      if (typeof shouldBlock !== "function") {
        return !!shouldBlock;
      }
      if (basename === "/") {
        return shouldBlock(arg);
      }
      const { currentLocation, nextLocation, historyAction } = arg;
      return shouldBlock({
        currentLocation: _extends2({}, currentLocation, {
          pathname: stripBasename(currentLocation.pathname, basename) || currentLocation.pathname,
        }),
        nextLocation: _extends2({}, nextLocation, {
          pathname: stripBasename(nextLocation.pathname, basename) || nextLocation.pathname,
        }),
        historyAction,
      });
    },
    [basename, shouldBlock],
  );
  React.useEffect(() => {
    const key = String(++blockerId);
    setBlockerKey(key);
    return () => router2.deleteBlocker(key);
  }, [router2]);
  React.useEffect(() => {
    if (blockerKey !== "") {
      router2.getBlocker(blockerKey, blockerFunction);
    }
  }, [router2, blockerKey, blockerFunction]);
  return blockerKey && state.blockers.has(blockerKey) ? state.blockers.get(blockerKey) : IDLE_BLOCKER;
}
function useNavigateStable() {
  const { router: router2 } = useDataRouterContext(DataRouterHook.UseNavigateStable);
  const id = useCurrentRouteId(DataRouterStateHook.UseNavigateStable);
  const activeRef = React.useRef(false);
  useIsomorphicLayoutEffect(() => {
    activeRef.current = true;
  });
  const navigate = React.useCallback(
    (to, options) => {
      if (options === void 0) {
        options = {};
      }
      true ? warning(activeRef.current, navigateEffectWarning) : void 0;
      if (!activeRef.current) return;
      if (typeof to === "number") {
        router2.navigate(to);
      } else {
        router2.navigate(
          to,
          _extends2(
            {
              fromRouteId: id,
            },
            options,
          ),
        );
      }
    },
    [router2, id],
  );
  return navigate;
}
function warningOnce(key, cond, message) {
  if (!cond && !alreadyWarned[key]) {
    alreadyWarned[key] = true;
    true ? warning(false, message) : void 0;
  }
}
function RouterProvider(_ref) {
  const { fallbackElement, router: router2, future } = _ref;
  const [state, setStateImpl] = React.useState(router2.state);
  const { v7_startTransition } = future || {};
  const setState = React.useCallback(
    (newState) => {
      if (v7_startTransition && startTransitionImpl) {
        startTransitionImpl(() => setStateImpl(newState));
      } else {
        setStateImpl(newState);
      }
    },
    [setStateImpl, v7_startTransition],
  );
  React.useLayoutEffect(() => router2.subscribe(setState), [router2, setState]);
  React.useEffect(() => {
    true
      ? warning(
          fallbackElement == null || !router2.future.v7_partialHydration,
          "`<RouterProvider fallbackElement>` is deprecated when using `v7_partialHydration`, use a `HydrateFallback` component instead",
        )
      : void 0;
  }, []);
  const navigator = React.useMemo(() => {
    return {
      createHref: router2.createHref,
      encodeLocation: router2.encodeLocation,
      go: (n) => router2.navigate(n),
      push: (to, state2, opts) =>
        router2.navigate(to, {
          state: state2,
          preventScrollReset: opts == null ? void 0 : opts.preventScrollReset,
        }),
      replace: (to, state2, opts) =>
        router2.navigate(to, {
          replace: true,
          state: state2,
          preventScrollReset: opts == null ? void 0 : opts.preventScrollReset,
        }),
    };
  }, [router2]);
  const basename = router2.basename || "/";
  const dataRouterContext = React.useMemo(
    () => ({
      router: router2,
      navigator,
      static: false,
      basename,
    }),
    [router2, navigator, basename],
  );
  return /* @__PURE__ */ React.createElement(
    React.Fragment,
    null,
    /* @__PURE__ */ React.createElement(
      DataRouterContext.Provider,
      {
        value: dataRouterContext,
      },
      /* @__PURE__ */ React.createElement(
        DataRouterStateContext.Provider,
        {
          value: state,
        },
        /* @__PURE__ */ React.createElement(
          Router,
          {
            basename,
            location: state.location,
            navigationType: state.historyAction,
            navigator,
            future: {
              v7_relativeSplatPath: router2.future.v7_relativeSplatPath,
            },
          },
          state.initialized || router2.future.v7_partialHydration
            ? /* @__PURE__ */ React.createElement(DataRoutes, {
                routes: router2.routes,
                future: router2.future,
                state,
              })
            : fallbackElement,
        ),
      ),
    ),
    null,
  );
}
function DataRoutes(_ref2) {
  const { routes, future, state } = _ref2;
  return useRoutesImpl(routes, void 0, state, future);
}
function MemoryRouter(_ref3) {
  const { basename, children, initialEntries, initialIndex, future } = _ref3;
  const historyRef = React.useRef();
  if (historyRef.current == null) {
    historyRef.current = createMemoryHistory({
      initialEntries,
      initialIndex,
      v5Compat: true,
    });
  }
  const history = historyRef.current;
  const [state, setStateImpl] = React.useState({
    action: history.action,
    location: history.location,
  });
  const { v7_startTransition } = future || {};
  const setState = React.useCallback(
    (newState) => {
      v7_startTransition && startTransitionImpl
        ? startTransitionImpl(() => setStateImpl(newState))
        : setStateImpl(newState);
    },
    [setStateImpl, v7_startTransition],
  );
  React.useLayoutEffect(() => history.listen(setState), [history, setState]);
  return /* @__PURE__ */ React.createElement(Router, {
    basename,
    children,
    location: state.location,
    navigationType: state.action,
    navigator: history,
    future,
  });
}
function Navigate(_ref4) {
  const { to, replace, state, relative } = _ref4;
  !useInRouterContext()
    ? true
      ? invariant(
          false,
          // TODO: This error is probably because they somehow have 2 versions of
          // the router loaded. We can help them understand how to avoid that.
          "<Navigate> may be used only in the context of a <Router> component.",
        )
      : invariant(false)
    : void 0;
  const { future, static: isStatic } = React.useContext(NavigationContext);
  true
    ? warning(
        !isStatic,
        "<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.",
      )
    : void 0;
  const { matches } = React.useContext(RouteContext);
  const { pathname: locationPathname } = useLocation();
  const navigate = useNavigate();
  const path = resolveTo(
    to,
    getResolveToMatches(matches, future.v7_relativeSplatPath),
    locationPathname,
    relative === "path",
  );
  const jsonPath = JSON.stringify(path);
  React.useEffect(
    () =>
      navigate(JSON.parse(jsonPath), {
        replace,
        state,
        relative,
      }),
    [navigate, jsonPath, relative, replace, state],
  );
  return null;
}
function Outlet(props) {
  return useOutlet(props.context);
}
function Route(_props) {
  true
    ? invariant(
        false,
        "A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.",
      )
    : invariant(false);
}
function Router(_ref5) {
  let {
    basename: basenameProp = "/",
    children = null,
    location: locationProp,
    navigationType = Action.Pop,
    navigator,
    static: staticProp = false,
    future,
  } = _ref5;
  useInRouterContext()
    ? true
      ? invariant(
          false,
          "You cannot render a <Router> inside another <Router>. You should never have more than one in your app.",
        )
      : invariant(false)
    : void 0;
  const basename = basenameProp.replace(/^\/*/, "/");
  const navigationContext = React.useMemo(
    () => ({
      basename,
      navigator,
      static: staticProp,
      future: _extends2(
        {
          v7_relativeSplatPath: false,
        },
        future,
      ),
    }),
    [basename, future, navigator, staticProp],
  );
  if (typeof locationProp === "string") {
    locationProp = parsePath(locationProp);
  }
  const { pathname = "/", search = "", hash = "", state = null, key = "default" } = locationProp;
  const locationContext = React.useMemo(() => {
    const trailingPathname = stripBasename(pathname, basename);
    if (trailingPathname == null) {
      return null;
    }
    return {
      location: {
        pathname: trailingPathname,
        search,
        hash,
        state,
        key,
      },
      navigationType,
    };
  }, [basename, pathname, search, hash, state, key, navigationType]);
  true
    ? warning(
        locationContext != null,
        `<Router basename="${basename}"> is not able to match the URL "${pathname}${search}${hash}" because it does not start with the basename, so the <Router> won't render anything.`,
      )
    : void 0;
  if (locationContext == null) {
    return null;
  }
  return /* @__PURE__ */ React.createElement(
    NavigationContext.Provider,
    {
      value: navigationContext,
    },
    /* @__PURE__ */ React.createElement(LocationContext.Provider, {
      children,
      value: locationContext,
    }),
  );
}
function Routes(_ref6) {
  const { children, location } = _ref6;
  return useRoutes(createRoutesFromChildren(children), location);
}
function Await(_ref7) {
  const { children, errorElement, resolve } = _ref7;
  return /* @__PURE__ */ React.createElement(
    AwaitErrorBoundary,
    {
      resolve,
      errorElement,
    },
    /* @__PURE__ */ React.createElement(ResolveAwait, null, children),
  );
}
function ResolveAwait(_ref8) {
  const { children } = _ref8;
  const data = useAsyncValue();
  const toRender = typeof children === "function" ? children(data) : children;
  return /* @__PURE__ */ React.createElement(React.Fragment, null, toRender);
}
function createRoutesFromChildren(children, parentPath) {
  if (parentPath === void 0) {
    parentPath = [];
  }
  const routes = [];
  React.Children.forEach(children, (element, index) => {
    if (!(/* @__PURE__ */ React.isValidElement(element))) {
      return;
    }
    const treePath = [...parentPath, index];
    if (element.type === React.Fragment) {
      routes.push.apply(routes, createRoutesFromChildren(element.props.children, treePath));
      return;
    }
    !(element.type === Route)
      ? true
        ? invariant(
            false,
            `[${typeof element.type === "string" ? element.type : element.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`,
          )
        : invariant(false)
      : void 0;
    !(!element.props.index || !element.props.children)
      ? true
        ? invariant(false, "An index route cannot have child routes.")
        : invariant(false)
      : void 0;
    const route = {
      id: element.props.id || treePath.join("-"),
      caseSensitive: element.props.caseSensitive,
      element: element.props.element,
      Component: element.props.Component,
      index: element.props.index,
      path: element.props.path,
      loader: element.props.loader,
      action: element.props.action,
      errorElement: element.props.errorElement,
      ErrorBoundary: element.props.ErrorBoundary,
      hasErrorBoundary: element.props.ErrorBoundary != null || element.props.errorElement != null,
      shouldRevalidate: element.props.shouldRevalidate,
      handle: element.props.handle,
      lazy: element.props.lazy,
    };
    if (element.props.children) {
      route.children = createRoutesFromChildren(element.props.children, treePath);
    }
    routes.push(route);
  });
  return routes;
}
function renderMatches(matches) {
  return _renderMatches(matches);
}
function mapRouteProperties(route) {
  const updates = {
    // Note: this check also occurs in createRoutesFromChildren so update
    // there if you change this -- please and thank you!
    hasErrorBoundary: route.ErrorBoundary != null || route.errorElement != null,
  };
  if (route.Component) {
    if (true) {
      if (route.element) {
        true
          ? warning(
              false,
              "You should not include both `Component` and `element` on your route - `Component` will be used.",
            )
          : void 0;
      }
    }
    Object.assign(updates, {
      element: /* @__PURE__ */ React.createElement(route.Component),
      Component: void 0,
    });
  }
  if (route.HydrateFallback) {
    if (true) {
      if (route.hydrateFallbackElement) {
        true
          ? warning(
              false,
              "You should not include both `HydrateFallback` and `hydrateFallbackElement` on your route - `HydrateFallback` will be used.",
            )
          : void 0;
      }
    }
    Object.assign(updates, {
      hydrateFallbackElement: /* @__PURE__ */ React.createElement(route.HydrateFallback),
      HydrateFallback: void 0,
    });
  }
  if (route.ErrorBoundary) {
    if (true) {
      if (route.errorElement) {
        true
          ? warning(
              false,
              "You should not include both `ErrorBoundary` and `errorElement` on your route - `ErrorBoundary` will be used.",
            )
          : void 0;
      }
    }
    Object.assign(updates, {
      errorElement: /* @__PURE__ */ React.createElement(route.ErrorBoundary),
      ErrorBoundary: void 0,
    });
  }
  return updates;
}
function createMemoryRouter(routes, opts) {
  return createRouter({
    basename: opts == null ? void 0 : opts.basename,
    future: _extends2({}, opts == null ? void 0 : opts.future, {
      v7_prependBasename: true,
    }),
    history: createMemoryHistory({
      initialEntries: opts == null ? void 0 : opts.initialEntries,
      initialIndex: opts == null ? void 0 : opts.initialIndex,
    }),
    hydrationData: opts == null ? void 0 : opts.hydrationData,
    routes,
    mapRouteProperties,
  }).initialize();
}
let React;
let DataRouterContext;
let DataRouterStateContext;
let AwaitContext;
let NavigationContext;
let LocationContext;
let RouteContext;
let RouteErrorContext;
let navigateEffectWarning;
let OutletContext;
let defaultErrorElement;
let RenderErrorBoundary;
let DataRouterHook;
let DataRouterStateHook;
let blockerId;
let alreadyWarned;
let START_TRANSITION;
let startTransitionImpl;
let AwaitRenderStatus;
let neverSettledPromise;
let AwaitErrorBoundary;
const init_dist = __esm({
  "node_modules/react-router/dist/index.js"() {
    React = __toESM(require_react());
    init_router();
    init_router();
    DataRouterContext = /* @__PURE__ */ React.createContext(null);
    if (true) {
      DataRouterContext.displayName = "DataRouter";
    }
    DataRouterStateContext = /* @__PURE__ */ React.createContext(null);
    if (true) {
      DataRouterStateContext.displayName = "DataRouterState";
    }
    AwaitContext = /* @__PURE__ */ React.createContext(null);
    if (true) {
      AwaitContext.displayName = "Await";
    }
    NavigationContext = /* @__PURE__ */ React.createContext(null);
    if (true) {
      NavigationContext.displayName = "Navigation";
    }
    LocationContext = /* @__PURE__ */ React.createContext(null);
    if (true) {
      LocationContext.displayName = "Location";
    }
    RouteContext = /* @__PURE__ */ React.createContext({
      outlet: null,
      matches: [],
      isDataRoute: false,
    });
    if (true) {
      RouteContext.displayName = "Route";
    }
    RouteErrorContext = /* @__PURE__ */ React.createContext(null);
    if (true) {
      RouteErrorContext.displayName = "RouteError";
    }
    navigateEffectWarning =
      "You should call navigate() in a React.useEffect(), not when your component is first rendered.";
    OutletContext = /* @__PURE__ */ React.createContext(null);
    defaultErrorElement = /* @__PURE__ */ React.createElement(DefaultErrorComponent, null);
    RenderErrorBoundary = class extends React.Component {
      constructor(props) {
        super(props);
        this.state = {
          location: props.location,
          revalidation: props.revalidation,
          error: props.error,
        };
      }
      static getDerivedStateFromError(error) {
        return {
          error,
        };
      }
      static getDerivedStateFromProps(props, state) {
        if (state.location !== props.location || (state.revalidation !== "idle" && props.revalidation === "idle")) {
          return {
            error: props.error,
            location: props.location,
            revalidation: props.revalidation,
          };
        }
        return {
          error: props.error !== void 0 ? props.error : state.error,
          location: state.location,
          revalidation: props.revalidation || state.revalidation,
        };
      }
      componentDidCatch(error, errorInfo) {
        console.error("React Router caught the following error during render", error, errorInfo);
      }
      render() {
        return this.state.error !== void 0
          ? /* @__PURE__ */ React.createElement(
              RouteContext.Provider,
              {
                value: this.props.routeContext,
              },
              /* @__PURE__ */ React.createElement(RouteErrorContext.Provider, {
                value: this.state.error,
                children: this.props.component,
              }),
            )
          : this.props.children;
      }
    };
    DataRouterHook = /* @__PURE__ */ ((DataRouterHook3) => {
      DataRouterHook3.UseBlocker = "useBlocker";
      DataRouterHook3.UseRevalidator = "useRevalidator";
      DataRouterHook3.UseNavigateStable = "useNavigate";
      return DataRouterHook3;
    })(DataRouterHook || {});
    DataRouterStateHook = /* @__PURE__ */ ((DataRouterStateHook3) => {
      DataRouterStateHook3.UseBlocker = "useBlocker";
      DataRouterStateHook3.UseLoaderData = "useLoaderData";
      DataRouterStateHook3.UseActionData = "useActionData";
      DataRouterStateHook3.UseRouteError = "useRouteError";
      DataRouterStateHook3.UseNavigation = "useNavigation";
      DataRouterStateHook3.UseRouteLoaderData = "useRouteLoaderData";
      DataRouterStateHook3.UseMatches = "useMatches";
      DataRouterStateHook3.UseRevalidator = "useRevalidator";
      DataRouterStateHook3.UseNavigateStable = "useNavigate";
      DataRouterStateHook3.UseRouteId = "useRouteId";
      return DataRouterStateHook3;
    })(DataRouterStateHook || {});
    blockerId = 0;
    alreadyWarned = {};
    START_TRANSITION = "startTransition";
    startTransitionImpl = React[START_TRANSITION];
    AwaitRenderStatus = /* @__PURE__ */ ((AwaitRenderStatus2) => {
      AwaitRenderStatus2[(AwaitRenderStatus2.pending = 0)] = "pending";
      AwaitRenderStatus2[(AwaitRenderStatus2.success = 1)] = "success";
      AwaitRenderStatus2[(AwaitRenderStatus2.error = 2)] = "error";
      return AwaitRenderStatus2;
    })(AwaitRenderStatus || {});
    neverSettledPromise = new Promise(() => {});
    AwaitErrorBoundary = class extends React.Component {
      constructor(props) {
        super(props);
        this.state = {
          error: null,
        };
      }
      static getDerivedStateFromError(error) {
        return {
          error,
        };
      }
      componentDidCatch(error, errorInfo) {
        console.error("<Await> caught the following error during render", error, errorInfo);
      }
      render() {
        const { children, errorElement, resolve } = this.props;
        let promise = null;
        let status = AwaitRenderStatus.pending;
        if (!(resolve instanceof Promise)) {
          status = AwaitRenderStatus.success;
          promise = Promise.resolve();
          Object.defineProperty(promise, "_tracked", {
            get: () => true,
          });
          Object.defineProperty(promise, "_data", {
            get: () => resolve,
          });
        } else if (this.state.error) {
          status = AwaitRenderStatus.error;
          const renderError = this.state.error;
          promise = Promise.reject().catch(() => {});
          Object.defineProperty(promise, "_tracked", {
            get: () => true,
          });
          Object.defineProperty(promise, "_error", {
            get: () => renderError,
          });
        } else if (resolve._tracked) {
          promise = resolve;
          status =
            promise._error !== void 0
              ? AwaitRenderStatus.error
              : promise._data !== void 0
                ? AwaitRenderStatus.success
                : AwaitRenderStatus.pending;
        } else {
          status = AwaitRenderStatus.pending;
          Object.defineProperty(resolve, "_tracked", {
            get: () => true,
          });
          promise = resolve.then(
            (data) =>
              Object.defineProperty(resolve, "_data", {
                get: () => data,
              }),
            (error) =>
              Object.defineProperty(resolve, "_error", {
                get: () => error,
              }),
          );
        }
        if (status === AwaitRenderStatus.error && promise._error instanceof AbortedDeferredError) {
          throw neverSettledPromise;
        }
        if (status === AwaitRenderStatus.error && !errorElement) {
          throw promise._error;
        }
        if (status === AwaitRenderStatus.error) {
          return /* @__PURE__ */ React.createElement(AwaitContext.Provider, {
            value: promise,
            children: errorElement,
          });
        }
        if (status === AwaitRenderStatus.success) {
          return /* @__PURE__ */ React.createElement(AwaitContext.Provider, {
            value: promise,
            children,
          });
        }
        throw promise;
      }
    };
  },
});

// node_modules/react-router-dom/dist/index.js
const dist_exports2 = {};
__export(dist_exports2, {
  AbortedDeferredError: () => AbortedDeferredError,
  Await: () => Await,
  BrowserRouter: () => BrowserRouter,
  Form: () => Form,
  HashRouter: () => HashRouter,
  Link: () => Link,
  MemoryRouter: () => MemoryRouter,
  NavLink: () => NavLink,
  Navigate: () => Navigate,
  NavigationType: () => Action,
  Outlet: () => Outlet,
  Route: () => Route,
  Router: () => Router,
  RouterProvider: () => RouterProvider2,
  Routes: () => Routes,
  ScrollRestoration: () => ScrollRestoration,
  UNSAFE_DataRouterContext: () => DataRouterContext,
  UNSAFE_DataRouterStateContext: () => DataRouterStateContext,
  UNSAFE_FetchersContext: () => FetchersContext,
  UNSAFE_LocationContext: () => LocationContext,
  UNSAFE_NavigationContext: () => NavigationContext,
  UNSAFE_RouteContext: () => RouteContext,
  UNSAFE_ViewTransitionContext: () => ViewTransitionContext,
  UNSAFE_useRouteId: () => useRouteId,
  UNSAFE_useScrollRestoration: () => useScrollRestoration,
  createBrowserRouter: () => createBrowserRouter,
  createHashRouter: () => createHashRouter,
  createMemoryRouter: () => createMemoryRouter,
  createPath: () => createPath,
  createRoutesFromChildren: () => createRoutesFromChildren,
  createRoutesFromElements: () => createRoutesFromChildren,
  createSearchParams: () => createSearchParams,
  defer: () => defer,
  generatePath: () => generatePath,
  isRouteErrorResponse: () => isRouteErrorResponse,
  json: () => json,
  matchPath: () => matchPath,
  matchRoutes: () => matchRoutes,
  parsePath: () => parsePath,
  redirect: () => redirect,
  redirectDocument: () => redirectDocument,
  renderMatches: () => renderMatches,
  resolvePath: () => resolvePath,
  unstable_HistoryRouter: () => HistoryRouter,
  unstable_usePrompt: () => usePrompt,
  unstable_useViewTransitionState: () => useViewTransitionState,
  useActionData: () => useActionData,
  useAsyncError: () => useAsyncError,
  useAsyncValue: () => useAsyncValue,
  useBeforeUnload: () => useBeforeUnload,
  useBlocker: () => useBlocker,
  useFetcher: () => useFetcher,
  useFetchers: () => useFetchers,
  useFormAction: () => useFormAction,
  useHref: () => useHref,
  useInRouterContext: () => useInRouterContext,
  useLinkClickHandler: () => useLinkClickHandler,
  useLoaderData: () => useLoaderData,
  useLocation: () => useLocation,
  useMatch: () => useMatch,
  useMatches: () => useMatches,
  useNavigate: () => useNavigate,
  useNavigation: () => useNavigation,
  useNavigationType: () => useNavigationType,
  useOutlet: () => useOutlet,
  useOutletContext: () => useOutletContext,
  useParams: () => useParams,
  useResolvedPath: () => useResolvedPath,
  useRevalidator: () => useRevalidator,
  useRouteError: () => useRouteError,
  useRouteLoaderData: () => useRouteLoaderData,
  useRoutes: () => useRoutes,
  useSearchParams: () => useSearchParams,
  useSubmit: () => useSubmit,
});
function _extends3() {
  _extends3 = Object.assign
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
  return _extends3.apply(this, arguments);
}
function _objectWithoutPropertiesLoose(source, excluded) {
  if (source == null) return {};
  const target = {};
  const sourceKeys = Object.keys(source);
  let key;
  let i;
  for (i = 0; i < sourceKeys.length; i++) {
    key = sourceKeys[i];
    if (excluded.indexOf(key) >= 0) continue;
    target[key] = source[key];
  }
  return target;
}
function isHtmlElement(object) {
  return object != null && typeof object.tagName === "string";
}
function isButtonElement(object) {
  return isHtmlElement(object) && object.tagName.toLowerCase() === "button";
}
function isFormElement(object) {
  return isHtmlElement(object) && object.tagName.toLowerCase() === "form";
}
function isInputElement(object) {
  return isHtmlElement(object) && object.tagName.toLowerCase() === "input";
}
function isModifiedEvent(event) {
  return !!(event.metaKey || event.altKey || event.ctrlKey || event.shiftKey);
}
function shouldProcessLinkClick(event, target) {
  return (
    event.button === 0 && // Ignore everything but left clicks
    (!target || target === "_self") && // Let browser handle "target=_blank" etc.
    !isModifiedEvent(event)
  );
}
function createSearchParams(init) {
  if (init === void 0) {
    init = "";
  }
  return new URLSearchParams(
    typeof init === "string" || Array.isArray(init) || init instanceof URLSearchParams
      ? init
      : Object.keys(init).reduce((memo, key) => {
          const value = init[key];
          return memo.concat(Array.isArray(value) ? value.map((v) => [key, v]) : [[key, value]]);
        }, []),
  );
}
function getSearchParamsForLocation(locationSearch, defaultSearchParams) {
  const searchParams = createSearchParams(locationSearch);
  if (defaultSearchParams) {
    defaultSearchParams.forEach((_, key) => {
      if (!searchParams.has(key)) {
        defaultSearchParams.getAll(key).forEach((value) => {
          searchParams.append(key, value);
        });
      }
    });
  }
  return searchParams;
}
function isFormDataSubmitterSupported() {
  if (_formDataSupportsSubmitter === null) {
    try {
      new FormData(
        document.createElement("form"),
        // @ts-expect-error if FormData supports the submitter parameter, this will throw
        0,
      );
      _formDataSupportsSubmitter = false;
    } catch (e) {
      _formDataSupportsSubmitter = true;
    }
  }
  return _formDataSupportsSubmitter;
}
function getFormEncType(encType) {
  if (encType != null && !supportedFormEncTypes.has(encType)) {
    true
      ? warning(
          false,
          `"${encType}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${defaultEncType}"`,
        )
      : void 0;
    return null;
  }
  return encType;
}
function getFormSubmissionInfo(target, basename) {
  let method;
  let action;
  let encType;
  let formData;
  let body;
  if (isFormElement(target)) {
    const attr = target.getAttribute("action");
    action = attr ? stripBasename(attr, basename) : null;
    method = target.getAttribute("method") || defaultMethod;
    encType = getFormEncType(target.getAttribute("enctype")) || defaultEncType;
    formData = new FormData(target);
  } else if (
    isButtonElement(target) ||
    (isInputElement(target) && (target.type === "submit" || target.type === "image"))
  ) {
    const form = target.form;
    if (form == null) {
      throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');
    }
    const attr = target.getAttribute("formaction") || form.getAttribute("action");
    action = attr ? stripBasename(attr, basename) : null;
    method = target.getAttribute("formmethod") || form.getAttribute("method") || defaultMethod;
    encType =
      getFormEncType(target.getAttribute("formenctype")) ||
      getFormEncType(form.getAttribute("enctype")) ||
      defaultEncType;
    formData = new FormData(form, target);
    if (!isFormDataSubmitterSupported()) {
      const { name, type, value } = target;
      if (type === "image") {
        const prefix = name ? `${name}.` : "";
        formData.append(`${prefix}x`, "0");
        formData.append(`${prefix}y`, "0");
      } else if (name) {
        formData.append(name, value);
      }
    }
  } else if (isHtmlElement(target)) {
    throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');
  } else {
    method = defaultMethod;
    action = null;
    encType = defaultEncType;
    body = target;
  }
  if (formData && encType === "text/plain") {
    body = formData;
    formData = void 0;
  }
  return {
    action,
    method: method.toLowerCase(),
    encType,
    formData,
    body,
  };
}
function createBrowserRouter(routes, opts) {
  return createRouter({
    basename: opts == null ? void 0 : opts.basename,
    future: _extends3({}, opts == null ? void 0 : opts.future, {
      v7_prependBasename: true,
    }),
    history: createBrowserHistory({
      window: opts == null ? void 0 : opts.window,
    }),
    hydrationData: (opts == null ? void 0 : opts.hydrationData) || parseHydrationData(),
    routes,
    mapRouteProperties,
    window: opts == null ? void 0 : opts.window,
  }).initialize();
}
function createHashRouter(routes, opts) {
  return createRouter({
    basename: opts == null ? void 0 : opts.basename,
    future: _extends3({}, opts == null ? void 0 : opts.future, {
      v7_prependBasename: true,
    }),
    history: createHashHistory({
      window: opts == null ? void 0 : opts.window,
    }),
    hydrationData: (opts == null ? void 0 : opts.hydrationData) || parseHydrationData(),
    routes,
    mapRouteProperties,
    window: opts == null ? void 0 : opts.window,
  }).initialize();
}
function parseHydrationData() {
  let _window;
  let state = (_window = window) == null ? void 0 : _window.__staticRouterHydrationData;
  if (state?.errors) {
    state = _extends3({}, state, {
      errors: deserializeErrors(state.errors),
    });
  }
  return state;
}
function deserializeErrors(errors) {
  if (!errors) return null;
  const entries = Object.entries(errors);
  const serialized = {};
  for (const [key, val] of entries) {
    if (val && val.__type === "RouteErrorResponse") {
      serialized[key] = new ErrorResponseImpl(val.status, val.statusText, val.data, val.internal === true);
    } else if (val && val.__type === "Error") {
      if (val.__subType) {
        const ErrorConstructor = window[val.__subType];
        if (typeof ErrorConstructor === "function") {
          try {
            const error = new ErrorConstructor(val.message);
            error.stack = "";
            serialized[key] = error;
          } catch (e) {}
        }
      }
      if (serialized[key] == null) {
        const error = new Error(val.message);
        error.stack = "";
        serialized[key] = error;
      }
    } else {
      serialized[key] = val;
    }
  }
  return serialized;
}
function startTransitionSafe(cb) {
  if (startTransitionImpl2) {
    startTransitionImpl2(cb);
  } else {
    cb();
  }
}
function flushSyncSafe(cb) {
  if (flushSyncImpl) {
    flushSyncImpl(cb);
  } else {
    cb();
  }
}
function RouterProvider2(_ref) {
  const { fallbackElement, router: router2, future } = _ref;
  const [state, setStateImpl] = React2.useState(router2.state);
  const [pendingState, setPendingState] = React2.useState();
  const [vtContext, setVtContext] = React2.useState({
    isTransitioning: false,
  });
  const [renderDfd, setRenderDfd] = React2.useState();
  const [transition, setTransition] = React2.useState();
  const [interruption, setInterruption] = React2.useState();
  const fetcherData = React2.useRef(/* @__PURE__ */ new Map());
  const { v7_startTransition } = future || {};
  const optInStartTransition = React2.useCallback(
    (cb) => {
      if (v7_startTransition) {
        startTransitionSafe(cb);
      } else {
        cb();
      }
    },
    [v7_startTransition],
  );
  const setState = React2.useCallback(
    (newState, _ref2) => {
      const { deletedFetchers, unstable_flushSync: flushSync, unstable_viewTransitionOpts: viewTransitionOpts } = _ref2;
      deletedFetchers.forEach((key) => fetcherData.current.delete(key));
      newState.fetchers.forEach((fetcher, key) => {
        if (fetcher.data !== void 0) {
          fetcherData.current.set(key, fetcher.data);
        }
      });
      const isViewTransitionUnavailable =
        router2.window == null || typeof router2.window.document.startViewTransition !== "function";
      if (!viewTransitionOpts || isViewTransitionUnavailable) {
        if (flushSync) {
          flushSyncSafe(() => setStateImpl(newState));
        } else {
          optInStartTransition(() => setStateImpl(newState));
        }
        return;
      }
      if (flushSync) {
        flushSyncSafe(() => {
          if (transition) {
            renderDfd?.resolve();
            transition.skipTransition();
          }
          setVtContext({
            isTransitioning: true,
            flushSync: true,
            currentLocation: viewTransitionOpts.currentLocation,
            nextLocation: viewTransitionOpts.nextLocation,
          });
        });
        const t = router2.window.document.startViewTransition(() => {
          flushSyncSafe(() => setStateImpl(newState));
        });
        t.finished.finally(() => {
          flushSyncSafe(() => {
            setRenderDfd(void 0);
            setTransition(void 0);
            setPendingState(void 0);
            setVtContext({
              isTransitioning: false,
            });
          });
        });
        flushSyncSafe(() => setTransition(t));
        return;
      }
      if (transition) {
        renderDfd?.resolve();
        transition.skipTransition();
        setInterruption({
          state: newState,
          currentLocation: viewTransitionOpts.currentLocation,
          nextLocation: viewTransitionOpts.nextLocation,
        });
      } else {
        setPendingState(newState);
        setVtContext({
          isTransitioning: true,
          flushSync: false,
          currentLocation: viewTransitionOpts.currentLocation,
          nextLocation: viewTransitionOpts.nextLocation,
        });
      }
    },
    [router2.window, transition, renderDfd, fetcherData, optInStartTransition],
  );
  React2.useLayoutEffect(() => router2.subscribe(setState), [router2, setState]);
  React2.useEffect(() => {
    if (vtContext.isTransitioning && !vtContext.flushSync) {
      setRenderDfd(new Deferred());
    }
  }, [vtContext]);
  React2.useEffect(() => {
    if (renderDfd && pendingState && router2.window) {
      const newState = pendingState;
      const renderPromise = renderDfd.promise;
      const transition2 = router2.window.document.startViewTransition(async () => {
        optInStartTransition(() => setStateImpl(newState));
        await renderPromise;
      });
      transition2.finished.finally(() => {
        setRenderDfd(void 0);
        setTransition(void 0);
        setPendingState(void 0);
        setVtContext({
          isTransitioning: false,
        });
      });
      setTransition(transition2);
    }
  }, [optInStartTransition, pendingState, renderDfd, router2.window]);
  React2.useEffect(() => {
    if (renderDfd && pendingState && state.location.key === pendingState.location.key) {
      renderDfd.resolve();
    }
  }, [renderDfd, transition, state.location, pendingState]);
  React2.useEffect(() => {
    if (!vtContext.isTransitioning && interruption) {
      setPendingState(interruption.state);
      setVtContext({
        isTransitioning: true,
        flushSync: false,
        currentLocation: interruption.currentLocation,
        nextLocation: interruption.nextLocation,
      });
      setInterruption(void 0);
    }
  }, [vtContext.isTransitioning, interruption]);
  React2.useEffect(() => {
    true
      ? warning(
          fallbackElement == null || !router2.future.v7_partialHydration,
          "`<RouterProvider fallbackElement>` is deprecated when using `v7_partialHydration`, use a `HydrateFallback` component instead",
        )
      : void 0;
  }, []);
  const navigator = React2.useMemo(() => {
    return {
      createHref: router2.createHref,
      encodeLocation: router2.encodeLocation,
      go: (n) => router2.navigate(n),
      push: (to, state2, opts) =>
        router2.navigate(to, {
          state: state2,
          preventScrollReset: opts == null ? void 0 : opts.preventScrollReset,
        }),
      replace: (to, state2, opts) =>
        router2.navigate(to, {
          replace: true,
          state: state2,
          preventScrollReset: opts == null ? void 0 : opts.preventScrollReset,
        }),
    };
  }, [router2]);
  const basename = router2.basename || "/";
  const dataRouterContext = React2.useMemo(
    () => ({
      router: router2,
      navigator,
      static: false,
      basename,
    }),
    [router2, navigator, basename],
  );
  return /* @__PURE__ */ React2.createElement(
    React2.Fragment,
    null,
    /* @__PURE__ */ React2.createElement(
      DataRouterContext.Provider,
      {
        value: dataRouterContext,
      },
      /* @__PURE__ */ React2.createElement(
        DataRouterStateContext.Provider,
        {
          value: state,
        },
        /* @__PURE__ */ React2.createElement(
          FetchersContext.Provider,
          {
            value: fetcherData.current,
          },
          /* @__PURE__ */ React2.createElement(
            ViewTransitionContext.Provider,
            {
              value: vtContext,
            },
            /* @__PURE__ */ React2.createElement(
              Router,
              {
                basename,
                location: state.location,
                navigationType: state.historyAction,
                navigator,
                future: {
                  v7_relativeSplatPath: router2.future.v7_relativeSplatPath,
                },
              },
              state.initialized || router2.future.v7_partialHydration
                ? /* @__PURE__ */ React2.createElement(DataRoutes2, {
                    routes: router2.routes,
                    future: router2.future,
                    state,
                  })
                : fallbackElement,
            ),
          ),
        ),
      ),
    ),
    null,
  );
}
function DataRoutes2(_ref3) {
  const { routes, future, state } = _ref3;
  return useRoutesImpl(routes, void 0, state, future);
}
function BrowserRouter(_ref4) {
  const { basename, children, future, window: window2 } = _ref4;
  const historyRef = React2.useRef();
  if (historyRef.current == null) {
    historyRef.current = createBrowserHistory({
      window: window2,
      v5Compat: true,
    });
  }
  const history = historyRef.current;
  const [state, setStateImpl] = React2.useState({
    action: history.action,
    location: history.location,
  });
  const { v7_startTransition } = future || {};
  const setState = React2.useCallback(
    (newState) => {
      v7_startTransition && startTransitionImpl2
        ? startTransitionImpl2(() => setStateImpl(newState))
        : setStateImpl(newState);
    },
    [setStateImpl, v7_startTransition],
  );
  React2.useLayoutEffect(() => history.listen(setState), [history, setState]);
  return /* @__PURE__ */ React2.createElement(Router, {
    basename,
    children,
    location: state.location,
    navigationType: state.action,
    navigator: history,
    future,
  });
}
function HashRouter(_ref5) {
  const { basename, children, future, window: window2 } = _ref5;
  const historyRef = React2.useRef();
  if (historyRef.current == null) {
    historyRef.current = createHashHistory({
      window: window2,
      v5Compat: true,
    });
  }
  const history = historyRef.current;
  const [state, setStateImpl] = React2.useState({
    action: history.action,
    location: history.location,
  });
  const { v7_startTransition } = future || {};
  const setState = React2.useCallback(
    (newState) => {
      v7_startTransition && startTransitionImpl2
        ? startTransitionImpl2(() => setStateImpl(newState))
        : setStateImpl(newState);
    },
    [setStateImpl, v7_startTransition],
  );
  React2.useLayoutEffect(() => history.listen(setState), [history, setState]);
  return /* @__PURE__ */ React2.createElement(Router, {
    basename,
    children,
    location: state.location,
    navigationType: state.action,
    navigator: history,
    future,
  });
}
function HistoryRouter(_ref6) {
  const { basename, children, future, history } = _ref6;
  const [state, setStateImpl] = React2.useState({
    action: history.action,
    location: history.location,
  });
  const { v7_startTransition } = future || {};
  const setState = React2.useCallback(
    (newState) => {
      v7_startTransition && startTransitionImpl2
        ? startTransitionImpl2(() => setStateImpl(newState))
        : setStateImpl(newState);
    },
    [setStateImpl, v7_startTransition],
  );
  React2.useLayoutEffect(() => history.listen(setState), [history, setState]);
  return /* @__PURE__ */ React2.createElement(Router, {
    basename,
    children,
    location: state.location,
    navigationType: state.action,
    navigator: history,
    future,
  });
}
function ScrollRestoration(_ref10) {
  const { getKey, storageKey } = _ref10;
  useScrollRestoration({
    getKey,
    storageKey,
  });
  return null;
}
function getDataRouterConsoleError2(hookName) {
  return `${hookName} must be used within a data router.  See https://reactrouter.com/routers/picking-a-router.`;
}
function useDataRouterContext2(hookName) {
  const ctx = React2.useContext(DataRouterContext);
  !ctx ? (true ? invariant(false, getDataRouterConsoleError2(hookName)) : invariant(false)) : void 0;
  return ctx;
}
function useDataRouterState2(hookName) {
  const state = React2.useContext(DataRouterStateContext);
  !state ? (true ? invariant(false, getDataRouterConsoleError2(hookName)) : invariant(false)) : void 0;
  return state;
}
function useLinkClickHandler(to, _temp) {
  const {
    target,
    replace: replaceProp,
    state,
    preventScrollReset,
    relative,
    unstable_viewTransition,
  } = _temp === void 0 ? {} : _temp;
  const navigate = useNavigate();
  const location = useLocation();
  const path = useResolvedPath(to, {
    relative,
  });
  return React2.useCallback(
    (event) => {
      if (shouldProcessLinkClick(event, target)) {
        event.preventDefault();
        const replace = replaceProp !== void 0 ? replaceProp : createPath(location) === createPath(path);
        navigate(to, {
          replace,
          state,
          preventScrollReset,
          relative,
          unstable_viewTransition,
        });
      }
    },
    [location, navigate, path, replaceProp, state, target, to, preventScrollReset, relative, unstable_viewTransition],
  );
}
function useSearchParams(defaultInit) {
  true
    ? warning(
        typeof URLSearchParams !== "undefined",
        "You cannot use the `useSearchParams` hook in a browser that does not support the URLSearchParams API. If you need to support Internet Explorer 11, we recommend you load a polyfill such as https://github.com/ungap/url-search-params\n\nIf you're unsure how to load polyfills, we recommend you check out https://polyfill.io/v3/ which provides some recommendations about how to load polyfills only for users that need them, instead of for every user.",
      )
    : void 0;
  const defaultSearchParamsRef = React2.useRef(createSearchParams(defaultInit));
  const hasSetSearchParamsRef = React2.useRef(false);
  const location = useLocation();
  const searchParams = React2.useMemo(
    () =>
      // Only merge in the defaults if we haven't yet called setSearchParams.
      // Once we call that we want those to take precedence, otherwise you can't
      // remove a param with setSearchParams({}) if it has an initial value
      getSearchParamsForLocation(
        location.search,
        hasSetSearchParamsRef.current ? null : defaultSearchParamsRef.current,
      ),
    [location.search],
  );
  const navigate = useNavigate();
  const setSearchParams = React2.useCallback(
    (nextInit, navigateOptions) => {
      const newSearchParams = createSearchParams(typeof nextInit === "function" ? nextInit(searchParams) : nextInit);
      hasSetSearchParamsRef.current = true;
      navigate(`?${newSearchParams}`, navigateOptions);
    },
    [navigate, searchParams],
  );
  return [searchParams, setSearchParams];
}
function validateClientSideSubmission() {
  if (typeof document === "undefined") {
    throw new Error(
      "You are calling submit during the server render. Try calling submit within a `useEffect` or callback instead.",
    );
  }
}
function useSubmit() {
  const { router: router2 } = useDataRouterContext2(DataRouterHook2.UseSubmit);
  const { basename } = React2.useContext(NavigationContext);
  const currentRouteId = useRouteId();
  return React2.useCallback(
    (target, options) => {
      if (options === void 0) {
        options = {};
      }
      validateClientSideSubmission();
      const { action, method, encType, formData, body } = getFormSubmissionInfo(target, basename);
      if (options.navigate === false) {
        const key = options.fetcherKey || getUniqueFetcherId();
        router2.fetch(key, currentRouteId, options.action || action, {
          preventScrollReset: options.preventScrollReset,
          formData,
          body,
          formMethod: options.method || method,
          formEncType: options.encType || encType,
          unstable_flushSync: options.unstable_flushSync,
        });
      } else {
        router2.navigate(options.action || action, {
          preventScrollReset: options.preventScrollReset,
          formData,
          body,
          formMethod: options.method || method,
          formEncType: options.encType || encType,
          replace: options.replace,
          state: options.state,
          fromRouteId: currentRouteId,
          unstable_flushSync: options.unstable_flushSync,
          unstable_viewTransition: options.unstable_viewTransition,
        });
      }
    },
    [router2, basename, currentRouteId],
  );
}
function useFormAction(action, _temp2) {
  const { relative } = _temp2 === void 0 ? {} : _temp2;
  const { basename } = React2.useContext(NavigationContext);
  const routeContext = React2.useContext(RouteContext);
  !routeContext
    ? true
      ? invariant(false, "useFormAction must be used inside a RouteContext")
      : invariant(false)
    : void 0;
  const [match] = routeContext.matches.slice(-1);
  const path = _extends3(
    {},
    useResolvedPath(action ? action : ".", {
      relative,
    }),
  );
  const location = useLocation();
  if (action == null) {
    path.search = location.search;
    const params = new URLSearchParams(path.search);
    if (params.has("index") && params.get("index") === "") {
      params.delete("index");
      path.search = params.toString() ? `?${params.toString()}` : "";
    }
  }
  if ((!action || action === ".") && match.route.index) {
    path.search = path.search ? path.search.replace(/^\?/, "?index&") : "?index";
  }
  if (basename !== "/") {
    path.pathname = path.pathname === "/" ? basename : joinPaths([basename, path.pathname]);
  }
  return createPath(path);
}
function useFetcher(_temp3) {
  let _route$matches;
  const { key } = _temp3 === void 0 ? {} : _temp3;
  const { router: router2 } = useDataRouterContext2(DataRouterHook2.UseFetcher);
  const state = useDataRouterState2(DataRouterStateHook2.UseFetcher);
  const fetcherData = React2.useContext(FetchersContext);
  const route = React2.useContext(RouteContext);
  const routeId = (_route$matches = route.matches[route.matches.length - 1]) == null ? void 0 : _route$matches.route.id;
  !fetcherData
    ? true
      ? invariant(false, "useFetcher must be used inside a FetchersContext")
      : invariant(false)
    : void 0;
  !route ? (true ? invariant(false, "useFetcher must be used inside a RouteContext") : invariant(false)) : void 0;
  !(routeId != null)
    ? true
      ? invariant(false, 'useFetcher can only be used on routes that contain a unique "id"')
      : invariant(false)
    : void 0;
  const defaultKey = useIdImpl ? useIdImpl() : "";
  const [fetcherKey, setFetcherKey] = React2.useState(key || defaultKey);
  if (key && key !== fetcherKey) {
    setFetcherKey(key);
  } else if (!fetcherKey) {
    setFetcherKey(getUniqueFetcherId());
  }
  React2.useEffect(() => {
    router2.getFetcher(fetcherKey);
    return () => {
      router2.deleteFetcher(fetcherKey);
    };
  }, [router2, fetcherKey]);
  const load = React2.useCallback(
    (href, opts) => {
      !routeId ? (true ? invariant(false, "No routeId available for fetcher.load()") : invariant(false)) : void 0;
      router2.fetch(fetcherKey, routeId, href, opts);
    },
    [fetcherKey, routeId, router2],
  );
  const submitImpl = useSubmit();
  const submit = React2.useCallback(
    (target, opts) => {
      submitImpl(
        target,
        _extends3({}, opts, {
          navigate: false,
          fetcherKey,
        }),
      );
    },
    [fetcherKey, submitImpl],
  );
  const FetcherForm = React2.useMemo(() => {
    const FetcherForm2 = /* @__PURE__ */ React2.forwardRef((props, ref) => {
      return /* @__PURE__ */ React2.createElement(
        Form,
        _extends3({}, props, {
          navigate: false,
          fetcherKey,
          ref,
        }),
      );
    });
    if (true) {
      FetcherForm2.displayName = "fetcher.Form";
    }
    return FetcherForm2;
  }, [fetcherKey]);
  const fetcher = state.fetchers.get(fetcherKey) || IDLE_FETCHER;
  const data = fetcherData.get(fetcherKey);
  const fetcherWithComponents = React2.useMemo(
    () =>
      _extends3(
        {
          Form: FetcherForm,
          submit,
          load,
        },
        fetcher,
        {
          data,
        },
      ),
    [FetcherForm, submit, load, fetcher, data],
  );
  return fetcherWithComponents;
}
function useFetchers() {
  const state = useDataRouterState2(DataRouterStateHook2.UseFetchers);
  return Array.from(state.fetchers.entries()).map((_ref11) => {
    const [key, fetcher] = _ref11;
    return _extends3({}, fetcher, {
      key,
    });
  });
}
function useScrollRestoration(_temp4) {
  const { getKey, storageKey } = _temp4 === void 0 ? {} : _temp4;
  const { router: router2 } = useDataRouterContext2(DataRouterHook2.UseScrollRestoration);
  const { restoreScrollPosition, preventScrollReset } = useDataRouterState2(DataRouterStateHook2.UseScrollRestoration);
  const { basename } = React2.useContext(NavigationContext);
  const location = useLocation();
  const matches = useMatches();
  const navigation = useNavigation();
  React2.useEffect(() => {
    window.history.scrollRestoration = "manual";
    return () => {
      window.history.scrollRestoration = "auto";
    };
  }, []);
  usePageHide(
    React2.useCallback(() => {
      if (navigation.state === "idle") {
        const key = (getKey ? getKey(location, matches) : null) || location.key;
        savedScrollPositions[key] = window.scrollY;
      }
      try {
        sessionStorage.setItem(storageKey || SCROLL_RESTORATION_STORAGE_KEY, JSON.stringify(savedScrollPositions));
      } catch (error) {
        true
          ? warning(
              false,
              `Failed to save scroll positions in sessionStorage, <ScrollRestoration /> will not work properly (${error}).`,
            )
          : void 0;
      }
      window.history.scrollRestoration = "auto";
    }, [storageKey, getKey, navigation.state, location, matches]),
  );
  if (typeof document !== "undefined") {
    React2.useLayoutEffect(() => {
      try {
        const sessionPositions = sessionStorage.getItem(storageKey || SCROLL_RESTORATION_STORAGE_KEY);
        if (sessionPositions) {
          savedScrollPositions = JSON.parse(sessionPositions);
        }
      } catch (e) {}
    }, [storageKey]);
    React2.useLayoutEffect(() => {
      const getKeyWithoutBasename =
        getKey && basename !== "/"
          ? (location2, matches2) =>
              getKey(
                // Strip the basename to match useLocation()
                _extends3({}, location2, {
                  pathname: stripBasename(location2.pathname, basename) || location2.pathname,
                }),
                matches2,
              )
          : getKey;
      const disableScrollRestoration =
        router2 == null
          ? void 0
          : router2.enableScrollRestoration(savedScrollPositions, () => window.scrollY, getKeyWithoutBasename);
      return () => disableScrollRestoration?.();
    }, [router2, basename, getKey]);
    React2.useLayoutEffect(() => {
      if (restoreScrollPosition === false) {
        return;
      }
      if (typeof restoreScrollPosition === "number") {
        window.scrollTo(0, restoreScrollPosition);
        return;
      }
      if (location.hash) {
        const el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
        if (el) {
          el.scrollIntoView();
          return;
        }
      }
      if (preventScrollReset === true) {
        return;
      }
      window.scrollTo(0, 0);
    }, [location, restoreScrollPosition, preventScrollReset]);
  }
}
function useBeforeUnload(callback, options) {
  const { capture } = options || {};
  React2.useEffect(() => {
    const opts =
      capture != null
        ? {
            capture,
          }
        : void 0;
    window.addEventListener("beforeunload", callback, opts);
    return () => {
      window.removeEventListener("beforeunload", callback, opts);
    };
  }, [callback, capture]);
}
function usePageHide(callback, options) {
  const { capture } = options || {};
  React2.useEffect(() => {
    const opts =
      capture != null
        ? {
            capture,
          }
        : void 0;
    window.addEventListener("pagehide", callback, opts);
    return () => {
      window.removeEventListener("pagehide", callback, opts);
    };
  }, [callback, capture]);
}
function usePrompt(_ref12) {
  const { when, message } = _ref12;
  const blocker = useBlocker(when);
  React2.useEffect(() => {
    if (blocker.state === "blocked") {
      const proceed = window.confirm(message);
      if (proceed) {
        setTimeout(blocker.proceed, 0);
      } else {
        blocker.reset();
      }
    }
  }, [blocker, message]);
  React2.useEffect(() => {
    if (blocker.state === "blocked" && !when) {
      blocker.reset();
    }
  }, [blocker, when]);
}
function useViewTransitionState(to, opts) {
  if (opts === void 0) {
    opts = {};
  }
  const vtContext = React2.useContext(ViewTransitionContext);
  !(vtContext != null)
    ? true
      ? invariant(
          false,
          "`unstable_useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?",
        )
      : invariant(false)
    : void 0;
  const { basename } = useDataRouterContext2(DataRouterHook2.useViewTransitionState);
  const path = useResolvedPath(to, {
    relative: opts.relative,
  });
  if (!vtContext.isTransitioning) {
    return false;
  }
  const currentPath = stripBasename(vtContext.currentLocation.pathname, basename) || vtContext.currentLocation.pathname;
  const nextPath = stripBasename(vtContext.nextLocation.pathname, basename) || vtContext.nextLocation.pathname;
  return matchPath(path.pathname, nextPath) != null || matchPath(path.pathname, currentPath) != null;
}
let React2;
let ReactDOM;
let defaultMethod;
let defaultEncType;
let _formDataSupportsSubmitter;
let supportedFormEncTypes;
let _excluded;
let _excluded2;
let _excluded3;
let REACT_ROUTER_VERSION;
let ViewTransitionContext;
let FetchersContext;
let START_TRANSITION2;
let startTransitionImpl2;
let FLUSH_SYNC;
let flushSyncImpl;
let USE_ID;
let useIdImpl;
let Deferred;
let isBrowser;
let ABSOLUTE_URL_REGEX2;
let Link;
let NavLink;
let Form;
let DataRouterHook2;
let DataRouterStateHook2;
let fetcherId;
let getUniqueFetcherId;
let SCROLL_RESTORATION_STORAGE_KEY;
let savedScrollPositions;
const init_dist2 = __esm({
  "node_modules/react-router-dom/dist/index.js"() {
    React2 = __toESM(require_react());
    ReactDOM = __toESM(require_react_dom());
    init_dist();
    init_dist();
    init_router();
    defaultMethod = "get";
    defaultEncType = "application/x-www-form-urlencoded";
    _formDataSupportsSubmitter = null;
    supportedFormEncTypes = /* @__PURE__ */ new Set([
      "application/x-www-form-urlencoded",
      "multipart/form-data",
      "text/plain",
    ]);
    _excluded = [
      "onClick",
      "relative",
      "reloadDocument",
      "replace",
      "state",
      "target",
      "to",
      "preventScrollReset",
      "unstable_viewTransition",
    ];
    _excluded2 = [
      "aria-current",
      "caseSensitive",
      "className",
      "end",
      "style",
      "to",
      "unstable_viewTransition",
      "children",
    ];
    _excluded3 = [
      "fetcherKey",
      "navigate",
      "reloadDocument",
      "replace",
      "state",
      "method",
      "action",
      "onSubmit",
      "relative",
      "preventScrollReset",
      "unstable_viewTransition",
    ];
    REACT_ROUTER_VERSION = "6";
    try {
      window.__reactRouterVersion = REACT_ROUTER_VERSION;
    } catch (e) {}
    ViewTransitionContext = /* @__PURE__ */ React2.createContext({
      isTransitioning: false,
    });
    if (true) {
      ViewTransitionContext.displayName = "ViewTransition";
    }
    FetchersContext = /* @__PURE__ */ React2.createContext(/* @__PURE__ */ new Map());
    if (true) {
      FetchersContext.displayName = "Fetchers";
    }
    START_TRANSITION2 = "startTransition";
    startTransitionImpl2 = React2[START_TRANSITION2];
    FLUSH_SYNC = "flushSync";
    flushSyncImpl = ReactDOM[FLUSH_SYNC];
    USE_ID = "useId";
    useIdImpl = React2[USE_ID];
    Deferred = class {
      constructor() {
        this.status = "pending";
        this.promise = new Promise((resolve, reject) => {
          this.resolve = (value) => {
            if (this.status === "pending") {
              this.status = "resolved";
              resolve(value);
            }
          };
          this.reject = (reason) => {
            if (this.status === "pending") {
              this.status = "rejected";
              reject(reason);
            }
          };
        });
      }
    };
    if (true) {
      HistoryRouter.displayName = "unstable_HistoryRouter";
    }
    isBrowser =
      typeof window !== "undefined" &&
      typeof window.document !== "undefined" &&
      typeof window.document.createElement !== "undefined";
    ABSOLUTE_URL_REGEX2 = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;
    Link = /* @__PURE__ */ React2.forwardRef(function LinkWithRef(_ref7, ref) {
      let {
          onClick,
          relative,
          reloadDocument,
          replace,
          state,
          target,
          to,
          preventScrollReset,
          unstable_viewTransition,
        } = _ref7;
      const rest = _objectWithoutPropertiesLoose(_ref7, _excluded);
      const { basename } = React2.useContext(NavigationContext);
      let absoluteHref;
      let isExternal = false;
      if (typeof to === "string" && ABSOLUTE_URL_REGEX2.test(to)) {
        absoluteHref = to;
        if (isBrowser) {
          try {
            const currentUrl = new URL(window.location.href);
            const targetUrl = to.startsWith("//") ? new URL(currentUrl.protocol + to) : new URL(to);
            const path = stripBasename(targetUrl.pathname, basename);
            if (targetUrl.origin === currentUrl.origin && path != null) {
              to = path + targetUrl.search + targetUrl.hash;
            } else {
              isExternal = true;
            }
          } catch (e) {
            true
              ? warning(
                  false,
                  `<Link to="${to}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`,
                )
              : void 0;
          }
        }
      }
      const href = useHref(to, {
        relative,
      });
      const internalOnClick = useLinkClickHandler(to, {
        replace,
        state,
        target,
        preventScrollReset,
        relative,
        unstable_viewTransition,
      });
      function handleClick(event) {
        if (onClick) onClick(event);
        if (!event.defaultPrevented) {
          internalOnClick(event);
        }
      }
      return (
        // eslint-disable-next-line jsx-a11y/anchor-has-content
        /* @__PURE__ */ React2.createElement(
          "a",
          _extends3({}, rest, {
            href: absoluteHref || href,
            onClick: isExternal || reloadDocument ? onClick : handleClick,
            ref,
            target,
          }),
        )
      );
    });
    if (true) {
      Link.displayName = "Link";
    }
    NavLink = /* @__PURE__ */ React2.forwardRef(function NavLinkWithRef(_ref8, ref) {
      const {
          "aria-current": ariaCurrentProp = "page",
          caseSensitive = false,
          className: classNameProp = "",
          end = false,
          style: styleProp,
          to,
          unstable_viewTransition,
          children,
        } = _ref8;
      const rest = _objectWithoutPropertiesLoose(_ref8, _excluded2);
      const path = useResolvedPath(to, {
        relative: rest.relative,
      });
      const location = useLocation();
      const routerState = React2.useContext(DataRouterStateContext);
      const { navigator, basename } = React2.useContext(NavigationContext);
      const isTransitioning =
        routerState != null && // Conditional usage is OK here because the usage of a data router is static
        // eslint-disable-next-line react-hooks/rules-of-hooks
        useViewTransitionState(path) &&
        unstable_viewTransition === true;
      let toPathname = navigator.encodeLocation ? navigator.encodeLocation(path).pathname : path.pathname;
      let locationPathname = location.pathname;
      let nextLocationPathname =
        routerState?.navigation?.location
          ? routerState.navigation.location.pathname
          : null;
      if (!caseSensitive) {
        locationPathname = locationPathname.toLowerCase();
        nextLocationPathname = nextLocationPathname ? nextLocationPathname.toLowerCase() : null;
        toPathname = toPathname.toLowerCase();
      }
      if (nextLocationPathname && basename) {
        nextLocationPathname = stripBasename(nextLocationPathname, basename) || nextLocationPathname;
      }
      const endSlashPosition =
        toPathname !== "/" && toPathname.endsWith("/") ? toPathname.length - 1 : toPathname.length;
      const isActive =
        locationPathname === toPathname ||
        (!end && locationPathname.startsWith(toPathname) && locationPathname.charAt(endSlashPosition) === "/");
      const isPending =
        nextLocationPathname != null &&
        (nextLocationPathname === toPathname ||
          (!end &&
            nextLocationPathname.startsWith(toPathname) &&
            nextLocationPathname.charAt(toPathname.length) === "/"));
      const renderProps = {
        isActive,
        isPending,
        isTransitioning,
      };
      const ariaCurrent = isActive ? ariaCurrentProp : void 0;
      let className;
      if (typeof classNameProp === "function") {
        className = classNameProp(renderProps);
      } else {
        className = [
          classNameProp,
          isActive ? "active" : null,
          isPending ? "pending" : null,
          isTransitioning ? "transitioning" : null,
        ]
          .filter(Boolean)
          .join(" ");
      }
      const style = typeof styleProp === "function" ? styleProp(renderProps) : styleProp;
      return /* @__PURE__ */ React2.createElement(
        Link,
        _extends3({}, rest, {
          "aria-current": ariaCurrent,
          className,
          ref,
          style,
          to,
          unstable_viewTransition,
        }),
        typeof children === "function" ? children(renderProps) : children,
      );
    });
    if (true) {
      NavLink.displayName = "NavLink";
    }
    Form = /* @__PURE__ */ React2.forwardRef((_ref9, forwardedRef) => {
      const {
          fetcherKey,
          navigate,
          reloadDocument,
          replace,
          state,
          method = defaultMethod,
          action,
          onSubmit,
          relative,
          preventScrollReset,
          unstable_viewTransition,
        } = _ref9;
      const props = _objectWithoutPropertiesLoose(_ref9, _excluded3);
      const submit = useSubmit();
      const formAction = useFormAction(action, {
        relative,
      });
      const formMethod = method.toLowerCase() === "get" ? "get" : "post";
      const submitHandler = (event) => {
        onSubmit?.(event);
        if (event.defaultPrevented) return;
        event.preventDefault();
        const submitter = event.nativeEvent.submitter;
        const submitMethod = (submitter == null ? void 0 : submitter.getAttribute("formmethod")) || method;
        submit(submitter || event.currentTarget, {
          fetcherKey,
          method: submitMethod,
          navigate,
          replace,
          state,
          relative,
          preventScrollReset,
          unstable_viewTransition,
        });
      };
      return /* @__PURE__ */ React2.createElement(
        "form",
        _extends3(
          {
            ref: forwardedRef,
            method: formMethod,
            action: formAction,
            onSubmit: reloadDocument ? onSubmit : submitHandler,
          },
          props,
        ),
      );
    });
    if (true) {
      Form.displayName = "Form";
    }
    if (true) {
      ScrollRestoration.displayName = "ScrollRestoration";
    }
    ((DataRouterHook3) => {
      DataRouterHook3.UseScrollRestoration = "useScrollRestoration";
      DataRouterHook3.UseSubmit = "useSubmit";
      DataRouterHook3.UseSubmitFetcher = "useSubmitFetcher";
      DataRouterHook3.UseFetcher = "useFetcher";
      DataRouterHook3.useViewTransitionState = "useViewTransitionState";
    })(DataRouterHook2 || (DataRouterHook2 = {}));
    ((DataRouterStateHook3) => {
      DataRouterStateHook3.UseFetcher = "useFetcher";
      DataRouterStateHook3.UseFetchers = "useFetchers";
      DataRouterStateHook3.UseScrollRestoration = "useScrollRestoration";
    })(DataRouterStateHook2 || (DataRouterStateHook2 = {}));
    fetcherId = 0;
    getUniqueFetcherId = () => `__${String(++fetcherId)}__`;
    SCROLL_RESTORATION_STORAGE_KEY = "react-router-scroll-positions";
    savedScrollPositions = {};
  },
});

// node_modules/react-router-dom/server.js
const require_server = __commonJS({
  "node_modules/react-router-dom/server.js"(exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    const React10 = require_react();
    const router2 = (init_router(), __toCommonJS(router_exports));
    const reactRouter = (init_dist(), __toCommonJS(dist_exports));
    const reactRouterDom = (init_dist2(), __toCommonJS(dist_exports2));
    function _interopNamespace(e) {
      if (e?.__esModule) return e;
      const n = /* @__PURE__ */ Object.create(null);
      if (e) {
        Object.keys(e).forEach((k) => {
          if (k !== "default") {
            const d = Object.getOwnPropertyDescriptor(e, k);
            Object.defineProperty(
              n,
              k,
              d.get
                ? d
                : {
                    enumerable: true,
                    get: () => e[k],
                  },
            );
          }
        });
      }
      n.default = e;
      return Object.freeze(n);
    }
    const React__namespace = /* @__PURE__ */ _interopNamespace(React10);
    function StaticRouter({ basename, children, location: locationProp = "/", future }) {
      if (typeof locationProp === "string") {
        locationProp = reactRouterDom.parsePath(locationProp);
      }
      const action = router2.Action.Pop;
      const location = {
        pathname: locationProp.pathname || "/",
        search: locationProp.search || "",
        hash: locationProp.hash || "",
        state: locationProp.state || null,
        key: locationProp.key || "default",
      };
      const staticNavigator = getStatelessNavigator();
      return /* @__PURE__ */ React__namespace.createElement(reactRouterDom.Router, {
        basename,
        children,
        location,
        navigationType: action,
        navigator: staticNavigator,
        future,
        static: true,
      });
    }
    function StaticRouterProvider2({ context, router: router$1, hydrate = true, nonce }) {
      !(router$1 && context)
        ? true
          ? router2.UNSAFE_invariant(false, "You must provide `router` and `context` to <StaticRouterProvider>")
          : router2.UNSAFE_invariant(false)
        : void 0;
      const dataRouterContext = {
        router: router$1,
        navigator: getStatelessNavigator(),
        static: true,
        staticContext: context,
        basename: context.basename || "/",
      };
      const fetchersContext = /* @__PURE__ */ new Map();
      let hydrateScript = "";
      if (hydrate !== false) {
        const data = {
          loaderData: context.loaderData,
          actionData: context.actionData,
          errors: serializeErrors(context.errors),
        };
        const json4 = htmlEscape(JSON.stringify(JSON.stringify(data)));
        hydrateScript = `window.__staticRouterHydrationData = JSON.parse(${json4});`;
      }
      const { state } = dataRouterContext.router;
      return /* @__PURE__ */ React__namespace.createElement(
        React__namespace.Fragment,
        null,
        /* @__PURE__ */ React__namespace.createElement(
          reactRouterDom.UNSAFE_DataRouterContext.Provider,
          {
            value: dataRouterContext,
          },
          /* @__PURE__ */ React__namespace.createElement(
            reactRouterDom.UNSAFE_DataRouterStateContext.Provider,
            {
              value: state,
            },
            /* @__PURE__ */ React__namespace.createElement(
              reactRouterDom.UNSAFE_FetchersContext.Provider,
              {
                value: fetchersContext,
              },
              /* @__PURE__ */ React__namespace.createElement(
                reactRouterDom.UNSAFE_ViewTransitionContext.Provider,
                {
                  value: {
                    isTransitioning: false,
                  },
                },
                /* @__PURE__ */ React__namespace.createElement(
                  reactRouterDom.Router,
                  {
                    basename: dataRouterContext.basename,
                    location: state.location,
                    navigationType: state.historyAction,
                    navigator: dataRouterContext.navigator,
                    static: dataRouterContext.static,
                    future: {
                      v7_relativeSplatPath: router$1.future.v7_relativeSplatPath,
                    },
                  },
                  /* @__PURE__ */ React__namespace.createElement(DataRoutes3, {
                    routes: router$1.routes,
                    future: router$1.future,
                    state,
                  }),
                ),
              ),
            ),
          ),
        ),
        hydrateScript
          ? /* @__PURE__ */ React__namespace.createElement("script", {
              suppressHydrationWarning: true,
              nonce,
              dangerouslySetInnerHTML: {
                __html: hydrateScript,
              },
            })
          : null,
      );
    }
    function DataRoutes3({ routes, future, state }) {
      return reactRouter.UNSAFE_useRoutesImpl(routes, void 0, state, future);
    }
    function serializeErrors(errors) {
      if (!errors) return null;
      const entries = Object.entries(errors);
      const serialized = {};
      for (const [key, val] of entries) {
        if (router2.isRouteErrorResponse(val)) {
          serialized[key] = {
            ...val,
            __type: "RouteErrorResponse",
          };
        } else if (val instanceof Error) {
          serialized[key] = {
            message: val.message,
            __type: "Error",
            // If this is a subclass (i.e., ReferenceError), send up the type so we
            // can re-create the same type during hydration.
            ...(val.name !== "Error"
              ? {
                  __subType: val.name,
                }
              : {}),
          };
        } else {
          serialized[key] = val;
        }
      }
      return serialized;
    }
    function getStatelessNavigator() {
      return {
        createHref,
        encodeLocation,
        push(to) {
          throw new Error(
            `You cannot use navigator.push() on the server because it is a stateless environment. This error was probably triggered when you did a \`navigate(${JSON.stringify(
              to,
            )})\` somewhere in your app.`,
          );
        },
        replace(to) {
          throw new Error(
            `You cannot use navigator.replace() on the server because it is a stateless environment. This error was probably triggered when you did a \`navigate(${JSON.stringify(
              to,
            )}, { replace: true })\` somewhere in your app.`,
          );
        },
        go(delta) {
          throw new Error(
            `You cannot use navigator.go() on the server because it is a stateless environment. This error was probably triggered when you did a \`navigate(${delta})\` somewhere in your app.`,
          );
        },
        back() {
          throw new Error("You cannot use navigator.back() on the server because it is a stateless environment.");
        },
        forward() {
          throw new Error("You cannot use navigator.forward() on the server because it is a stateless environment.");
        },
      };
    }
    function createStaticHandler2(routes, opts) {
      return router2.createStaticHandler(routes, {
        ...opts,
        mapRouteProperties: reactRouter.UNSAFE_mapRouteProperties,
      });
    }
    function createStaticRouter2(routes, context, opts = {}) {
      const manifest = {};
      const dataRoutes = router2.UNSAFE_convertRoutesToDataRoutes(
        routes,
        reactRouter.UNSAFE_mapRouteProperties,
        void 0,
        manifest,
      );
      const matches = context.matches.map((match) => {
        const route = manifest[match.route.id] || match.route;
        return {
          ...match,
          route,
        };
      });
      const msg = (method) => `You cannot use router.${method}() on the server because it is a stateless environment`;
      return {
        get basename() {
          return context.basename;
        },
        get future() {
          return {
            v7_fetcherPersist: false,
            v7_normalizeFormMethod: false,
            v7_partialHydration: opts.future?.v7_partialHydration === true,
            v7_prependBasename: false,
            v7_relativeSplatPath: opts.future?.v7_relativeSplatPath === true,
          };
        },
        get state() {
          return {
            historyAction: router2.Action.Pop,
            location: context.location,
            matches,
            loaderData: context.loaderData,
            actionData: context.actionData,
            errors: context.errors,
            initialized: true,
            navigation: router2.IDLE_NAVIGATION,
            restoreScrollPosition: null,
            preventScrollReset: false,
            revalidation: "idle",
            fetchers: /* @__PURE__ */ new Map(),
            blockers: /* @__PURE__ */ new Map(),
          };
        },
        get routes() {
          return dataRoutes;
        },
        get window() {
          return void 0;
        },
        initialize() {
          throw msg("initialize");
        },
        subscribe() {
          throw msg("subscribe");
        },
        enableScrollRestoration() {
          throw msg("enableScrollRestoration");
        },
        navigate() {
          throw msg("navigate");
        },
        fetch() {
          throw msg("fetch");
        },
        revalidate() {
          throw msg("revalidate");
        },
        createHref,
        encodeLocation,
        getFetcher() {
          return router2.IDLE_FETCHER;
        },
        deleteFetcher() {
          throw msg("deleteFetcher");
        },
        dispose() {
          throw msg("dispose");
        },
        getBlocker() {
          return router2.IDLE_BLOCKER;
        },
        deleteBlocker() {
          throw msg("deleteBlocker");
        },
        _internalFetchControllers: /* @__PURE__ */ new Map(),
        _internalActiveDeferreds: /* @__PURE__ */ new Map(),
        _internalSetRoutes() {
          throw msg("_internalSetRoutes");
        },
      };
    }
    function createHref(to) {
      return typeof to === "string" ? to : reactRouterDom.createPath(to);
    }
    function encodeLocation(to) {
      let href = typeof to === "string" ? to : reactRouterDom.createPath(to);
      href = href.replace(/ $/, "%20");
      const encoded = ABSOLUTE_URL_REGEX4.test(href) ? new URL(href) : new URL(href, "http://localhost");
      return {
        pathname: encoded.pathname,
        search: encoded.search,
        hash: encoded.hash,
      };
    }
    const ABSOLUTE_URL_REGEX4 = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;
    const ESCAPE_LOOKUP2 = {
      "&": "\\u0026",
      ">": "\\u003e",
      "<": "\\u003c",
      "\u2028": "\\u2028",
      "\u2029": "\\u2029",
    };
    const ESCAPE_REGEX2 = /[&><\u2028\u2029]/g;
    function htmlEscape(str) {
      return str.replace(ESCAPE_REGEX2, (match) => ESCAPE_LOOKUP2[match]);
    }
    exports.StaticRouter = StaticRouter;
    exports.StaticRouterProvider = StaticRouterProvider2;
    exports.createStaticHandler = createStaticHandler2;
    exports.createStaticRouter = createStaticRouter2;
  },
});

// node_modules/@remix-run/react/dist/esm/index.js
init_dist2();

// node_modules/@remix-run/server-runtime/dist/esm/responses.js
init_router();
const json3 = (data, init = {}) => {
  return json(data, init);
};
const defer3 = (data, init = {}) => {
  return defer(data, init);
};
const redirect3 = (url, init = 302) => {
  return redirect(url, init);
};
const redirectDocument2 = (url, init = 302) => {
  return redirectDocument(url, init);
};

// node_modules/@remix-run/react/dist/esm/browser.js
init_router();
const React7 = __toESM(require_react());
init_dist();
init_dist2();

// node_modules/@remix-run/react/dist/esm/_virtual/_rollupPluginBabelHelpers.js
function _extends4() {
  _extends4 = Object.assign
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
  return _extends4.apply(this, arguments);
}

// node_modules/@remix-run/react/dist/esm/components.js
const React3 = __toESM(require_react());
init_dist2();

// node_modules/@remix-run/react/dist/esm/invariant.js
function invariant2(value, message) {
  if (value === false || value === null || typeof value === "undefined") {
    throw new Error(message);
  }
}

// node_modules/@remix-run/react/dist/esm/links.js
init_dist2();

// node_modules/@remix-run/react/dist/esm/routeModules.js
async function loadRouteModule(route, routeModulesCache) {
  if (route.id in routeModulesCache) {
    return routeModulesCache[route.id];
  }
  try {
    const routeModule = await import(
      /* webpackIgnore: true */
      route.module
    );
    routeModulesCache[route.id] = routeModule;
    return routeModule;
  } catch (error) {
    if (
      window.__remixContext.isSpaMode && // @ts-expect-error
      typeof import.meta.hot !== "undefined"
    ) {
      console.error(`Error loading route module \`${route.module}\`:`, error);
      throw error;
    }
    window.location.reload();
    return new Promise(() => {});
  }
}

// node_modules/@remix-run/react/dist/esm/links.js
function getKeyedLinksForMatches(matches, routeModules, manifest) {
  const descriptors = matches
    .map((match) => {
      let _module$links;
      const module = routeModules[match.route.id];
      const route = manifest.routes[match.route.id];
      return [
        route.css
          ? route.css.map((href) => ({
              rel: "stylesheet",
              href,
            }))
          : [],
        (module === null || module === void 0
          ? void 0
          : (_module$links = module.links) === null || _module$links === void 0
            ? void 0
            : _module$links.call(module)) || [],
      ];
    })
    .flat(2);
  const preloads = getCurrentPageModulePreloadHrefs(matches, manifest);
  return dedupeLinkDescriptors(descriptors, preloads);
}
async function prefetchStyleLinks(route, routeModule) {
  let _route$css;
  let _routeModule$links;
  if ((!route.css && !routeModule.links) || !isPreloadSupported()) return;
  const descriptors = [
    ((_route$css = route.css) === null || _route$css === void 0
      ? void 0
      : _route$css.map((href) => ({
          rel: "stylesheet",
          href,
        }))) ?? [],
    ((_routeModule$links = routeModule.links) === null || _routeModule$links === void 0
      ? void 0
      : _routeModule$links.call(routeModule)) ?? [],
  ].flat(1);
  if (descriptors.length === 0) return;
  const styleLinks = [];
  for (const descriptor of descriptors) {
    if (!isPageLinkDescriptor(descriptor) && descriptor.rel === "stylesheet") {
      styleLinks.push({
        ...descriptor,
        rel: "preload",
        as: "style",
      });
    }
  }
  const matchingLinks = styleLinks.filter(
    (link) =>
      (!link.media || window.matchMedia(link.media).matches) &&
      !document.querySelector(`link[rel="stylesheet"][href="${link.href}"]`),
  );
  await Promise.all(matchingLinks.map(prefetchStyleLink));
}
async function prefetchStyleLink(descriptor) {
  return new Promise((resolve) => {
    const link = document.createElement("link");
    Object.assign(link, descriptor);
    function removeLink() {
      if (document.head.contains(link)) {
        document.head.removeChild(link);
      }
    }
    link.onload = () => {
      removeLink();
      resolve();
    };
    link.onerror = () => {
      removeLink();
      resolve();
    };
    document.head.appendChild(link);
  });
}
function isPageLinkDescriptor(object) {
  return object != null && typeof object.page === "string";
}
function isHtmlLinkDescriptor(object) {
  if (object == null) {
    return false;
  }
  if (object.href == null) {
    return object.rel === "preload" && typeof object.imageSrcSet === "string" && typeof object.imageSizes === "string";
  }
  return typeof object.rel === "string" && typeof object.href === "string";
}
async function getKeyedPrefetchLinks(matches, manifest, routeModules) {
  const links = await Promise.all(
    matches.map(async (match) => {
      const mod = await loadRouteModule(manifest.routes[match.route.id], routeModules);
      return mod.links ? mod.links() : [];
    }),
  );
  return dedupeLinkDescriptors(
    links
      .flat(1)
      .filter(isHtmlLinkDescriptor)
      .filter((link) => link.rel === "stylesheet" || link.rel === "preload")
      .map((link) =>
        link.rel === "stylesheet"
          ? {
              ...link,
              rel: "prefetch",
              as: "style",
            }
          : {
              ...link,
              rel: "prefetch",
            },
      ),
  );
}
function getNewMatchesForLinks(page, nextMatches, currentMatches, manifest, location, mode) {
  const path = parsePathPatch(page);
  const isNew = (match, index) => {
    if (!currentMatches[index]) return true;
    return match.route.id !== currentMatches[index].route.id;
  };
  const matchPathChanged = (match, index) => {
    let _currentMatches$index;
    return (
      // param change, /users/123 -> /users/456
      currentMatches[index].pathname !== match.pathname || // splat param changed, which is not present in match.path
      // e.g. /files/images/avatar.jpg -> files/finances.xls
      (((_currentMatches$index = currentMatches[index].route.path) === null || _currentMatches$index === void 0
        ? void 0
        : _currentMatches$index.endsWith("*")) &&
        currentMatches[index].params["*"] !== match.params["*"])
    );
  };
  const newMatches =
    mode === "data" && location.search !== path.search
      ? // this is really similar to stuff in transition.ts, maybe somebody smarter
        // than me (or in less of a hurry) can share some of it. You're the best.
        nextMatches.filter((match, index) => {
          const manifestRoute = manifest.routes[match.route.id];
          if (!manifestRoute.hasLoader) {
            return false;
          }
          if (isNew(match, index) || matchPathChanged(match, index)) {
            return true;
          }
          if (match.route.shouldRevalidate) {
            let _currentMatches$;
            const routeChoice = match.route.shouldRevalidate({
              currentUrl: new URL(location.pathname + location.search + location.hash, window.origin),
              currentParams:
                ((_currentMatches$ = currentMatches[0]) === null || _currentMatches$ === void 0
                  ? void 0
                  : _currentMatches$.params) || {},
              nextUrl: new URL(page, window.origin),
              nextParams: match.params,
              defaultShouldRevalidate: true,
            });
            if (typeof routeChoice === "boolean") {
              return routeChoice;
            }
          }
          return true;
        })
      : nextMatches.filter((match, index) => {
          const manifestRoute = manifest.routes[match.route.id];
          return (
            (mode === "assets" || manifestRoute.hasLoader) && (isNew(match, index) || matchPathChanged(match, index))
          );
        });
  return newMatches;
}
function getDataLinkHrefs(page, matches, manifest) {
  const path = parsePathPatch(page);
  return dedupeHrefs(
    matches
      .filter((match) => manifest.routes[match.route.id].hasLoader)
      .map((match) => {
        const { pathname, search } = path;
        const searchParams = new URLSearchParams(search);
        searchParams.set("_data", match.route.id);
        return `${pathname}?${searchParams}`;
      }),
  );
}
function getModuleLinkHrefs(matches, manifestPatch) {
  return dedupeHrefs(
    matches.flatMap((match) => {
      const route = manifestPatch.routes[match.route.id];
      let hrefs = [route.module];
      if (route.imports) {
        hrefs = hrefs.concat(route.imports);
      }
      return hrefs;
    }),
  );
}
function getCurrentPageModulePreloadHrefs(matches, manifest) {
  return dedupeHrefs(
    matches.flatMap((match) => {
      const route = manifest.routes[match.route.id];
      let hrefs = [route.module];
      if (route.imports) {
        hrefs = hrefs.concat(route.imports);
      }
      return hrefs;
    }),
  );
}
function dedupeHrefs(hrefs) {
  return [...new Set(hrefs)];
}
function sortKeys(obj) {
  const sorted = {};
  const keys = Object.keys(obj).sort();
  for (const key of keys) {
    sorted[key] = obj[key];
  }
  return sorted;
}
function dedupeLinkDescriptors(descriptors, preloads) {
  const set = /* @__PURE__ */ new Set();
  const preloadsSet = new Set(preloads);
  return descriptors.reduce((deduped, descriptor) => {
    const alreadyModulePreload =
      preloads &&
      !isPageLinkDescriptor(descriptor) &&
      descriptor.as === "script" &&
      descriptor.href &&
      preloadsSet.has(descriptor.href);
    if (alreadyModulePreload) {
      return deduped;
    }
    const key = JSON.stringify(sortKeys(descriptor));
    if (!set.has(key)) {
      set.add(key);
      deduped.push({
        key,
        link: descriptor,
      });
    }
    return deduped;
  }, []);
}
function parsePathPatch(href) {
  const path = parsePath(href);
  if (path.search === void 0) path.search = "";
  return path;
}
let _isPreloadSupported;
function isPreloadSupported() {
  if (_isPreloadSupported !== void 0) {
    return _isPreloadSupported;
  }
  let el = document.createElement("link");
  _isPreloadSupported = el.relList.supports("preload");
  el = null;
  return _isPreloadSupported;
}

// node_modules/@remix-run/react/dist/esm/markup.js
const ESCAPE_LOOKUP = {
  "&": "\\u0026",
  ">": "\\u003e",
  "<": "\\u003c",
  "\u2028": "\\u2028",
  "\u2029": "\\u2029",
};
const ESCAPE_REGEX = /[&><\u2028\u2029]/g;
function escapeHtml(html) {
  return html.replace(ESCAPE_REGEX, (match) => ESCAPE_LOOKUP[match]);
}
function createHtml(html) {
  return {
    __html: html,
  };
}

// node_modules/@remix-run/react/dist/esm/components.js
function useDataRouterContext3() {
  const context = React3.useContext(DataRouterContext);
  invariant2(context, "You must render this element inside a <DataRouterContext.Provider> element");
  return context;
}
function useDataRouterStateContext() {
  const context = React3.useContext(DataRouterStateContext);
  invariant2(context, "You must render this element inside a <DataRouterStateContext.Provider> element");
  return context;
}
const RemixContext = /* @__PURE__ */ React3.createContext(void 0);
RemixContext.displayName = "Remix";
function useRemixContext() {
  const context = React3.useContext(RemixContext);
  invariant2(context, "You must render this element inside a <Remix> element");
  return context;
}
function usePrefetchBehavior(prefetch, theirElementProps) {
  const [maybePrefetch, setMaybePrefetch] = React3.useState(false);
  const [shouldPrefetch, setShouldPrefetch] = React3.useState(false);
  const { onFocus, onBlur, onMouseEnter, onMouseLeave, onTouchStart } = theirElementProps;
  const ref = React3.useRef(null);
  React3.useEffect(() => {
    if (prefetch === "render") {
      setShouldPrefetch(true);
    }
    if (prefetch === "viewport") {
      const callback = (entries) => {
        entries.forEach((entry) => {
          setShouldPrefetch(entry.isIntersecting);
        });
      };
      const observer = new IntersectionObserver(callback, {
        threshold: 0.5,
      });
      if (ref.current) observer.observe(ref.current);
      return () => {
        observer.disconnect();
      };
    }
  }, [prefetch]);
  const setIntent = () => {
    if (prefetch === "intent") {
      setMaybePrefetch(true);
    }
  };
  const cancelIntent = () => {
    if (prefetch === "intent") {
      setMaybePrefetch(false);
      setShouldPrefetch(false);
    }
  };
  React3.useEffect(() => {
    if (maybePrefetch) {
      const id = setTimeout(() => {
        setShouldPrefetch(true);
      }, 100);
      return () => {
        clearTimeout(id);
      };
    }
  }, [maybePrefetch]);
  return [
    shouldPrefetch,
    ref,
    {
      onFocus: composeEventHandlers(onFocus, setIntent),
      onBlur: composeEventHandlers(onBlur, cancelIntent),
      onMouseEnter: composeEventHandlers(onMouseEnter, setIntent),
      onMouseLeave: composeEventHandlers(onMouseLeave, cancelIntent),
      onTouchStart: composeEventHandlers(onTouchStart, setIntent),
    },
  ];
}
const ABSOLUTE_URL_REGEX3 = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;
const NavLink2 = /* @__PURE__ */ React3.forwardRef(({ to, prefetch = "none", ...props }, forwardedRef) => {
  const isAbsolute = typeof to === "string" && ABSOLUTE_URL_REGEX3.test(to);
  const href = useHref(to);
  const [shouldPrefetch, ref, prefetchHandlers] = usePrefetchBehavior(prefetch, props);
  return /* @__PURE__ */ React3.createElement(
    React3.Fragment,
    null,
    /* @__PURE__ */ React3.createElement(
      NavLink,
      _extends4({}, props, prefetchHandlers, {
        ref: mergeRefs(forwardedRef, ref),
        to,
      }),
    ),
    shouldPrefetch && !isAbsolute
      ? /* @__PURE__ */ React3.createElement(PrefetchPageLinks, {
          page: href,
        })
      : null,
  );
});
NavLink2.displayName = "NavLink";
const Link2 = /* @__PURE__ */ React3.forwardRef(({ to, prefetch = "none", ...props }, forwardedRef) => {
  const isAbsolute = typeof to === "string" && ABSOLUTE_URL_REGEX3.test(to);
  const href = useHref(to);
  const [shouldPrefetch, ref, prefetchHandlers] = usePrefetchBehavior(prefetch, props);
  return /* @__PURE__ */ React3.createElement(
    React3.Fragment,
    null,
    /* @__PURE__ */ React3.createElement(
      Link,
      _extends4({}, props, prefetchHandlers, {
        ref: mergeRefs(forwardedRef, ref),
        to,
      }),
    ),
    shouldPrefetch && !isAbsolute
      ? /* @__PURE__ */ React3.createElement(PrefetchPageLinks, {
          page: href,
        })
      : null,
  );
});
Link2.displayName = "Link";
function composeEventHandlers(theirHandler, ourHandler) {
  return (event) => {
    theirHandler?.(event);
    if (!event.defaultPrevented) {
      ourHandler(event);
    }
  };
}
function getActiveMatches(matches, errors, isSpaMode) {
  if (isSpaMode && !isHydrated) {
    return [matches[0]];
  }
  if (errors) {
    const errorIdx = matches.findIndex((m) => errors[m.route.id]);
    return matches.slice(0, errorIdx + 1);
  }
  return matches;
}
function Links() {
  const { isSpaMode, manifest, routeModules, criticalCss } = useRemixContext();
  const { errors, matches: routerMatches } = useDataRouterStateContext();
  const matches = getActiveMatches(routerMatches, errors, isSpaMode);
  const keyedLinks = React3.useMemo(
    () => getKeyedLinksForMatches(matches, routeModules, manifest),
    [matches, routeModules, manifest],
  );
  return /* @__PURE__ */ React3.createElement(
    React3.Fragment,
    null,
    criticalCss
      ? /* @__PURE__ */ React3.createElement("style", {
          dangerouslySetInnerHTML: {
            __html: criticalCss,
          },
        })
      : null,
    keyedLinks.map(({ key, link }) =>
      isPageLinkDescriptor(link)
        ? /* @__PURE__ */ React3.createElement(
            PrefetchPageLinks,
            _extends4(
              {
                key,
              },
              link,
            ),
          )
        : /* @__PURE__ */ React3.createElement(
            "link",
            _extends4(
              {
                key,
              },
              link,
            ),
          ),
    ),
  );
}
function PrefetchPageLinks({ page, ...dataLinkProps }) {
  const { router: router2 } = useDataRouterContext3();
  const matches = React3.useMemo(
    () => matchRoutes(router2.routes, page, router2.basename),
    [router2.routes, page, router2.basename],
  );
  if (!matches) {
    console.warn(`Tried to prefetch ${page} but no routes matched.`);
    return null;
  }
  return /* @__PURE__ */ React3.createElement(
    PrefetchPageLinksImpl,
    _extends4(
      {
        page,
        matches,
      },
      dataLinkProps,
    ),
  );
}
function useKeyedPrefetchLinks(matches) {
  const { manifest, routeModules } = useRemixContext();
  const [keyedPrefetchLinks, setKeyedPrefetchLinks] = React3.useState([]);
  React3.useEffect(() => {
    let interrupted = false;
    void getKeyedPrefetchLinks(matches, manifest, routeModules).then((links) => {
      if (!interrupted) {
        setKeyedPrefetchLinks(links);
      }
    });
    return () => {
      interrupted = true;
    };
  }, [matches, manifest, routeModules]);
  return keyedPrefetchLinks;
}
function PrefetchPageLinksImpl({ page, matches: nextMatches, ...linkProps }) {
  const location = useLocation();
  const { manifest } = useRemixContext();
  const { matches } = useDataRouterStateContext();
  const newMatchesForData = React3.useMemo(
    () => getNewMatchesForLinks(page, nextMatches, matches, manifest, location, "data"),
    [page, nextMatches, matches, manifest, location],
  );
  const newMatchesForAssets = React3.useMemo(
    () => getNewMatchesForLinks(page, nextMatches, matches, manifest, location, "assets"),
    [page, nextMatches, matches, manifest, location],
  );
  const dataHrefs = React3.useMemo(
    () => getDataLinkHrefs(page, newMatchesForData, manifest),
    [newMatchesForData, page, manifest],
  );
  const moduleHrefs = React3.useMemo(
    () => getModuleLinkHrefs(newMatchesForAssets, manifest),
    [newMatchesForAssets, manifest],
  );
  const keyedPrefetchLinks = useKeyedPrefetchLinks(newMatchesForAssets);
  return /* @__PURE__ */ React3.createElement(
    React3.Fragment,
    null,
    dataHrefs.map((href) =>
      /* @__PURE__ */ React3.createElement(
        "link",
        _extends4(
          {
            key: href,
            rel: "prefetch",
            as: "fetch",
            href,
          },
          linkProps,
        ),
      ),
    ),
    moduleHrefs.map((href) =>
      /* @__PURE__ */ React3.createElement(
        "link",
        _extends4(
          {
            key: href,
            rel: "modulepreload",
            href,
          },
          linkProps,
        ),
      ),
    ),
    keyedPrefetchLinks.map(({ key, link }) =>
      // these don't spread `linkProps` because they are full link descriptors
      // already with their own props
      /* @__PURE__ */ React3.createElement(
        "link",
        _extends4(
          {
            key,
          },
          link,
        ),
      ),
    ),
  );
}
function Meta() {
  const { isSpaMode, routeModules } = useRemixContext();
  const { errors, matches: routerMatches, loaderData } = useDataRouterStateContext();
  const location = useLocation();
  const _matches = getActiveMatches(routerMatches, errors, isSpaMode);
  let error = null;
  if (errors) {
    error = errors[_matches[_matches.length - 1].route.id];
  }
  let meta = [];
  let leafMeta = null;
  const matches = [];
  for (let i = 0; i < _matches.length; i++) {
    const _match = _matches[i];
    const routeId = _match.route.id;
    const data = loaderData[routeId];
    const params = _match.params;
    const routeModule = routeModules[routeId];
    let routeMeta = [];
    const match = {
      id: routeId,
      data,
      meta: [],
      params: _match.params,
      pathname: _match.pathname,
      handle: _match.route.handle,
      error,
    };
    matches[i] = match;
    if (routeModule !== null && routeModule !== void 0 && routeModule.meta) {
      routeMeta =
        typeof routeModule.meta === "function"
          ? routeModule.meta({
              data,
              params,
              location,
              matches,
              error,
            })
          : Array.isArray(routeModule.meta)
            ? [...routeModule.meta]
            : routeModule.meta;
    } else if (leafMeta) {
      routeMeta = [...leafMeta];
    }
    routeMeta = routeMeta || [];
    if (!Array.isArray(routeMeta)) {
      throw new Error(
        `The route at ${_match.route.path} returns an invalid value. All route meta functions must return an array of meta objects.\n\nTo reference the meta function API, see https://remix.run/route/meta`,
      );
    }
    match.meta = routeMeta;
    matches[i] = match;
    meta = [...routeMeta];
    leafMeta = meta;
  }
  return /* @__PURE__ */ React3.createElement(
    React3.Fragment,
    null,
    meta.flat().map((metaProps) => {
      if (!metaProps) {
        return null;
      }
      if ("tagName" in metaProps) {
        const { tagName, ...rest } = metaProps;
        if (!isValidMetaTag(tagName)) {
          console.warn(`A meta object uses an invalid tagName: ${tagName}. Expected either 'link' or 'meta'`);
          return null;
        }
        const Comp = tagName;
        return /* @__PURE__ */ React3.createElement(
          Comp,
          _extends4(
            {
              key: JSON.stringify(rest),
            },
            rest,
          ),
        );
      }
      if ("title" in metaProps) {
        return /* @__PURE__ */ React3.createElement(
          "title",
          {
            key: "title",
          },
          String(metaProps.title),
        );
      }
      if ("charset" in metaProps) {
        metaProps.charSet ??= metaProps.charset;
        metaProps.charset = undefined;
      }
      if ("charSet" in metaProps && metaProps.charSet != null) {
        return typeof metaProps.charSet === "string"
          ? /* @__PURE__ */ React3.createElement("meta", {
              key: "charSet",
              charSet: metaProps.charSet,
            })
          : null;
      }
      if ("script:ld+json" in metaProps) {
        try {
          const json4 = JSON.stringify(metaProps["script:ld+json"]);
          return /* @__PURE__ */ React3.createElement("script", {
            key: `script:ld+json:${json4}`,
            type: "application/ld+json",
            dangerouslySetInnerHTML: {
              __html: json4,
            },
          });
        } catch (err) {
          return null;
        }
      }
      return /* @__PURE__ */ React3.createElement(
        "meta",
        _extends4(
          {
            key: JSON.stringify(metaProps),
          },
          metaProps,
        ),
      );
    }),
  );
}
function isValidMetaTag(tagName) {
  return typeof tagName === "string" && /^(meta|link)$/.test(tagName);
}
function Await2(props) {
  return /* @__PURE__ */ React3.createElement(Await, props);
}
let isHydrated = false;
function Scripts(props) {
  const { manifest, serverHandoffString, abortDelay, serializeError, isSpaMode } = useRemixContext();
  const { router: router2, static: isStatic, staticContext } = useDataRouterContext3();
  const { matches: routerMatches } = useDataRouterStateContext();
  const navigation = useNavigation();
  const matches = getActiveMatches(routerMatches, null, isSpaMode);
  React3.useEffect(() => {
    isHydrated = true;
  }, []);
  const serializePreResolvedErrorImp = (key, error) => {
    let toSerialize;
    if (serializeError && error instanceof Error) {
      toSerialize = serializeError(error);
    } else {
      toSerialize = error;
    }
    return `${JSON.stringify(key)}:__remixContext.p(!1, ${escapeHtml(JSON.stringify(toSerialize))})`;
  };
  const serializePreresolvedDataImp = (routeId, key, data) => {
    let serializedData;
    try {
      serializedData = JSON.stringify(data);
    } catch (error) {
      return serializePreResolvedErrorImp(key, error);
    }
    return `${JSON.stringify(key)}:__remixContext.p(${escapeHtml(serializedData)})`;
  };
  const serializeErrorImp = (routeId, key, error) => {
    let toSerialize;
    if (serializeError && error instanceof Error) {
      toSerialize = serializeError(error);
    } else {
      toSerialize = error;
    }
    return `__remixContext.r(${JSON.stringify(routeId)}, ${JSON.stringify(key)}, !1, ${escapeHtml(
      JSON.stringify(toSerialize),
    )})`;
  };
  const serializeDataImp = (routeId, key, data) => {
    let serializedData;
    try {
      serializedData = JSON.stringify(data);
    } catch (error) {
      return serializeErrorImp(routeId, key, error);
    }
    return `__remixContext.r(${JSON.stringify(routeId)}, ${JSON.stringify(key)}, ${escapeHtml(serializedData)})`;
  };
  const deferredScripts = [];
  const initialScripts = React3.useMemo(() => {
    let _manifest$hmr;
    let contextScript = staticContext ? `window.__remixContext = ${serverHandoffString};` : " ";
    const activeDeferreds = staticContext === null || staticContext === void 0 ? void 0 : staticContext.activeDeferreds;
    contextScript += !activeDeferreds
      ? ""
      : [
          "__remixContext.p = function(v,e,p,x) {",
          "  if (typeof e !== 'undefined') {",
          true
            ? "    x=new Error(e.message);\n    x.stack=e.stack;"
            : '    x=new Error("Unexpected Server Error");\n    x.stack=undefined;',
          "    p=Promise.reject(x);",
          "  } else {",
          "    p=Promise.resolve(v);",
          "  }",
          "  return p;",
          "};",
          "__remixContext.n = function(i,k) {",
          "  __remixContext.t = __remixContext.t || {};",
          "  __remixContext.t[i] = __remixContext.t[i] || {};",
          "  let p = new Promise((r, e) => {__remixContext.t[i][k] = {r:(v)=>{r(v);},e:(v)=>{e(v);}};});",
          typeof abortDelay === "number"
            ? `setTimeout(() => {if(typeof p._error !== "undefined" || typeof p._data !== "undefined"){return;} __remixContext.t[i][k].e(new Error("Server timeout."))}, ${abortDelay});`
            : "",
          "  return p;",
          "};",
          "__remixContext.r = function(i,k,v,e,p,x) {",
          "  p = __remixContext.t[i][k];",
          "  if (typeof e !== 'undefined') {",
          true
            ? "    x=new Error(e.message);\n    x.stack=e.stack;"
            : '    x=new Error("Unexpected Server Error");\n    x.stack=undefined;',
          "    p.e(x);",
          "  } else {",
          "    p.r(v);",
          "  }",
          "};",
        ].join("\n") +
        Object.entries(activeDeferreds)
          .map(([routeId, deferredData]) => {
            const pendingKeys = new Set(deferredData.pendingKeys);
            const promiseKeyValues = deferredData.deferredKeys
              .map((key) => {
                if (pendingKeys.has(key)) {
                  deferredScripts.push(
                    /* @__PURE__ */ React3.createElement(DeferredHydrationScript, {
                      key: `${routeId} | ${key}`,
                      deferredData,
                      routeId,
                      dataKey: key,
                      scriptProps: props,
                      serializeData: serializeDataImp,
                      serializeError: serializeErrorImp,
                    }),
                  );
                  return `${JSON.stringify(key)}:__remixContext.n(${JSON.stringify(routeId)}, ${JSON.stringify(key)})`;
                }
                  const trackedPromise = deferredData.data[key];
                  if (typeof trackedPromise._error !== "undefined") {
                    return serializePreResolvedErrorImp(key, trackedPromise._error);
                  }
                    return serializePreresolvedDataImp(routeId, key, trackedPromise._data);
              })
              .join(",\n");
            return `Object.assign(__remixContext.state.loaderData[${JSON.stringify(routeId)}], {${promiseKeyValues}});`;
          })
          .join("\n") +
        (deferredScripts.length > 0 ? `__remixContext.a=${deferredScripts.length};` : "");
    const routeModulesScript = !isStatic
      ? " "
      : `${
          (_manifest$hmr = manifest.hmr) !== null && _manifest$hmr !== void 0 && _manifest$hmr.runtime
            ? `import ${JSON.stringify(manifest.hmr.runtime)};`
            : ""
        }import ${JSON.stringify(manifest.url)};
${matches
  .map((match, index) => `import * as route${index} from ${JSON.stringify(manifest.routes[match.route.id].module)};`)
  .join("\n")}
window.__remixRouteModules = {${matches
          .map((match, index) => `${JSON.stringify(match.route.id)}:route${index}`)
          .join(",")}};

import(${JSON.stringify(manifest.entry.module)});`;
    return /* @__PURE__ */ React3.createElement(
      React3.Fragment,
      null,
      /* @__PURE__ */ React3.createElement(
        "script",
        _extends4({}, props, {
          suppressHydrationWarning: true,
          dangerouslySetInnerHTML: createHtml(contextScript),
          type: void 0,
        }),
      ),
      /* @__PURE__ */ React3.createElement(
        "script",
        _extends4({}, props, {
          suppressHydrationWarning: true,
          dangerouslySetInnerHTML: createHtml(routeModulesScript),
          type: "module",
          async: true,
        }),
      ),
    );
  }, []);
  if (!isStatic && typeof __remixContext === "object" && __remixContext.a) {
    for (let i = 0; i < __remixContext.a; i++) {
      deferredScripts.push(
        /* @__PURE__ */ React3.createElement(DeferredHydrationScript, {
          key: i,
          scriptProps: props,
          serializeData: serializeDataImp,
          serializeError: serializeErrorImp,
        }),
      );
    }
  }
  const nextMatches = React3.useMemo(() => {
    if (navigation.location) {
      const matches2 = matchRoutes(router2.routes, navigation.location, router2.basename);
      invariant2(matches2, `No routes match path "${navigation.location.pathname}"`);
      return matches2;
    }
    return [];
  }, [navigation.location, router2.routes, router2.basename]);
  const routePreloads = matches.concat(nextMatches).flatMap((match) => {
    const route = manifest.routes[match.route.id];
    return (route.imports || []).concat([route.module]);
  });
  const preloads = isHydrated ? [] : manifest.entry.imports.concat(routePreloads);
  return isHydrated
    ? null
    : /* @__PURE__ */ React3.createElement(
        React3.Fragment,
        null,
        /* @__PURE__ */ React3.createElement("link", {
          rel: "modulepreload",
          href: manifest.url,
          crossOrigin: props.crossOrigin,
        }),
        /* @__PURE__ */ React3.createElement("link", {
          rel: "modulepreload",
          href: manifest.entry.module,
          crossOrigin: props.crossOrigin,
        }),
        dedupe(preloads).map((path) =>
          /* @__PURE__ */ React3.createElement("link", {
            key: path,
            rel: "modulepreload",
            href: path,
            crossOrigin: props.crossOrigin,
          }),
        ),
        initialScripts,
        deferredScripts,
      );
}
function DeferredHydrationScript({ dataKey, deferredData, routeId, scriptProps, serializeData, serializeError }) {
  if (typeof document === "undefined" && deferredData && dataKey && routeId) {
    invariant2(
      deferredData.pendingKeys.includes(dataKey),
      `Deferred data for route ${routeId} with key ${dataKey} was not pending but tried to render a script for it.`,
    );
  }
  return /* @__PURE__ */ React3.createElement(
    React3.Suspense,
    {
      fallback:
        // This makes absolutely no sense. The server renders null as a fallback,
        // but when hydrating, we need to render a script tag to avoid a hydration issue.
        // To reproduce a hydration mismatch, just render null as a fallback.
        typeof document === "undefined" && deferredData && dataKey && routeId
          ? null
          : /* @__PURE__ */ React3.createElement(
              "script",
              _extends4({}, scriptProps, {
                async: true,
                suppressHydrationWarning: true,
                dangerouslySetInnerHTML: {
                  __html: " ",
                },
              }),
            ),
    },
    typeof document === "undefined" && deferredData && dataKey && routeId
      ? /* @__PURE__ */ React3.createElement(Await2, {
          resolve: deferredData.data[dataKey],
          errorElement: /* @__PURE__ */ React3.createElement(ErrorDeferredHydrationScript, {
            dataKey,
            routeId,
            scriptProps,
            serializeError,
          }),
          children: (data) => {
            return /* @__PURE__ */ React3.createElement(
              "script",
              _extends4({}, scriptProps, {
                async: true,
                suppressHydrationWarning: true,
                dangerouslySetInnerHTML: {
                  __html: serializeData(routeId, dataKey, data),
                },
              }),
            );
          },
        })
      : /* @__PURE__ */ React3.createElement(
          "script",
          _extends4({}, scriptProps, {
            async: true,
            suppressHydrationWarning: true,
            dangerouslySetInnerHTML: {
              __html: " ",
            },
          }),
        ),
  );
}
function ErrorDeferredHydrationScript({ dataKey, routeId, scriptProps, serializeError }) {
  const error = useAsyncError();
  return /* @__PURE__ */ React3.createElement(
    "script",
    _extends4({}, scriptProps, {
      suppressHydrationWarning: true,
      dangerouslySetInnerHTML: {
        __html: serializeError(routeId, dataKey, error),
      },
    }),
  );
}
function dedupe(array) {
  return [...new Set(array)];
}
function useMatches2() {
  return useMatches();
}
function useLoaderData2() {
  return useLoaderData();
}
function useRouteLoaderData2(routeId) {
  return useRouteLoaderData(routeId);
}
function useActionData2() {
  return useActionData();
}
function useFetcher2(opts = {}) {
  return useFetcher(opts);
}
const LiveReload =
  // Dead Code Elimination magic for production builds.
  // This way devs don't have to worry about doing the NODE_ENV check themselves.
  false
    ? () => null
    : function LiveReload2({ origin, port, timeoutMs = 1e3, nonce = void 0 }) {
        const isViteClient = import.meta && import.meta.env !== void 0;
        if (isViteClient) {
          console.warn(
            [
              "`<LiveReload />` is obsolete when using Vite and can conflict with Vite's built-in HMR runtime.",
              "",
              "Remove `<LiveReload />` from your code and instead only use `<Scripts />`.",
              "Then refresh the page to remove lingering scripts from `<LiveReload />`.",
            ].join("\n"),
          );
          return null;
        }
        origin ??= "http://localhost:3001/";
        const js = String.raw;
        return /* @__PURE__ */ React3.createElement("script", {
          nonce,
          suppressHydrationWarning: true,
          dangerouslySetInnerHTML: {
            __html: js`
                function remixLiveReloadConnect(config) {
                  let LIVE_RELOAD_ORIGIN = ${JSON.stringify(origin)};
                  let protocol =
                    LIVE_RELOAD_ORIGIN ? new URL(LIVE_RELOAD_ORIGIN).protocol.replace(/^http/, "ws") :
                    location.protocol === "https:" ? "wss:" : "ws:"; // remove in v2?
                  let hostname = LIVE_RELOAD_ORIGIN ? new URL(LIVE_RELOAD_ORIGIN).hostname : location.hostname;
                  let url = new URL(protocol + "//" + hostname + "/socket");

                  url.port =
                    ${port} ||
                    (LIVE_RELOAD_ORIGIN ? new URL(LIVE_RELOAD_ORIGIN).port : 8002);

                  let ws = new WebSocket(url.href);
                  ws.onmessage = async (message) => {
                    let event = JSON.parse(message.data);
                    if (event.type === "LOG") {
                      console.log(event.message);
                    }
                    if (event.type === "RELOAD") {
                      console.log("💿 Reloading window ...");
                      window.location.reload();
                    }
                    if (event.type === "HMR") {
                      if (!window.__hmr__ || !window.__hmr__.contexts) {
                        console.log("💿 [HMR] No HMR context, reloading window ...");
                        window.location.reload();
                        return;
                      }
                      if (!event.updates || !event.updates.length) return;
                      let updateAccepted = false;
                      let needsRevalidation = new Set();
                      for (let update of event.updates) {
                        console.log("[HMR] " + update.reason + " [" + update.id +"]")
                        if (update.revalidate) {
                          needsRevalidation.add(update.routeId);
                          console.log("[HMR] Revalidating [" + update.routeId + "]");
                        }
                        let imported = await import(update.url +  '?t=' + event.assetsManifest.hmr.timestamp);
                        if (window.__hmr__.contexts[update.id]) {
                          let accepted = window.__hmr__.contexts[update.id].emit(
                            imported
                          );
                          if (accepted) {
                            console.log("[HMR] Update accepted by", update.id);
                            updateAccepted = true;
                          }
                        }
                      }
                      if (event.assetsManifest && window.__hmr__.contexts["remix:manifest"]) {
                        let accepted = window.__hmr__.contexts["remix:manifest"].emit(
                          { needsRevalidation, assetsManifest: event.assetsManifest }
                        );
                        if (accepted) {
                          console.log("[HMR] Update accepted by", "remix:manifest");
                          updateAccepted = true;
                        }
                      }
                      if (!updateAccepted) {
                        console.log("[HMR] Update rejected, reloading...");
                        window.location.reload();
                      }
                    }
                  };
                  ws.onopen = () => {
                    if (config && typeof config.onOpen === "function") {
                      config.onOpen();
                    }
                  };
                  ws.onclose = (event) => {
                    if (event.code === 1006) {
                      console.log("Remix dev asset server web socket closed. Reconnecting...");
                      setTimeout(
                        () =>
                          remixLiveReloadConnect({
                            onOpen: () => window.location.reload(),
                          }),
                      ${String(timeoutMs)}
                      );
                    }
                  };
                  ws.onerror = (error) => {
                    console.log("Remix dev asset server web socket error:");
                    console.error(error);
                  };
                }
                remixLiveReloadConnect();
              `,
          },
        });
      };
function mergeRefs(...refs) {
  return (value) => {
    refs.forEach((ref) => {
      if (typeof ref === "function") {
        ref(value);
      } else if (ref != null) {
        ref.current = value;
      }
    });
  };
}

// node_modules/@remix-run/react/dist/esm/errorBoundaries.js
const React4 = __toESM(require_react());
init_dist2();
const RemixErrorBoundary = class extends React4.Component {
  constructor(props) {
    super(props);
    this.state = {
      error: props.error || null,
      location: props.location,
    };
  }
  static getDerivedStateFromError(error) {
    return {
      error,
    };
  }
  static getDerivedStateFromProps(props, state) {
    if (state.location !== props.location) {
      return {
        error: props.error || null,
        location: props.location,
      };
    }
    return {
      error: props.error || state.error,
      location: state.location,
    };
  }
  render() {
    if (this.state.error) {
      return /* @__PURE__ */ React4.createElement(RemixRootDefaultErrorBoundary, {
        error: this.state.error,
      });
    }
      return this.props.children;
  }
};
function RemixRootDefaultErrorBoundary({ error }) {
  console.error(error);
  const heyDeveloper = /* @__PURE__ */ React4.createElement("script", {
    dangerouslySetInnerHTML: {
      __html: `
        console.log(
          "\u{1F4BF} Hey developer \u{1F44B}. You can provide a way better UX than this when your app throws errors. Check out https://remix.run/guides/errors for more information."
        );
      `,
    },
  });
  if (isRouteErrorResponse(error)) {
    return /* @__PURE__ */ React4.createElement(
      BoundaryShell,
      {
        title: "Unhandled Thrown Response!",
      },
      /* @__PURE__ */ React4.createElement(
        "h1",
        {
          style: {
            fontSize: "24px",
          },
        },
        error.status,
        " ",
        error.statusText,
      ),
      heyDeveloper,
    );
  }
  let errorInstance;
  if (error instanceof Error) {
    errorInstance = error;
  } else {
    const errorString =
      error == null
        ? "Unknown Error"
        : typeof error === "object" && "toString" in error
          ? error.toString()
          : JSON.stringify(error);
    errorInstance = new Error(errorString);
  }
  return /* @__PURE__ */ React4.createElement(
    BoundaryShell,
    {
      title: "Application Error!",
    },
    /* @__PURE__ */ React4.createElement(
      "h1",
      {
        style: {
          fontSize: "24px",
        },
      },
      "Application Error",
    ),
    /* @__PURE__ */ React4.createElement(
      "pre",
      {
        style: {
          padding: "2rem",
          background: "hsla(10, 50%, 50%, 0.1)",
          color: "red",
          overflow: "auto",
        },
      },
      errorInstance.stack,
    ),
    heyDeveloper,
  );
}
function BoundaryShell({ title, renderScripts, children }) {
  let _routeModules$root;
  const { routeModules } = useRemixContext();
  if ((_routeModules$root = routeModules.root) !== null && _routeModules$root !== void 0 && _routeModules$root.Layout) {
    return children;
  }
  return /* @__PURE__ */ React4.createElement(
    "html",
    {
      lang: "en",
    },
    /* @__PURE__ */ React4.createElement(
      "head",
      null,
      /* @__PURE__ */ React4.createElement("meta", {
        charSet: "utf-8",
      }),
      /* @__PURE__ */ React4.createElement("meta", {
        name: "viewport",
        content: "width=device-width,initial-scale=1,viewport-fit=cover",
      }),
      /* @__PURE__ */ React4.createElement("title", null, title),
    ),
    /* @__PURE__ */ React4.createElement(
      "body",
      null,
      /* @__PURE__ */ React4.createElement(
        "main",
        {
          style: {
            fontFamily: "system-ui, sans-serif",
            padding: "2rem",
          },
        },
        children,
        renderScripts ? /* @__PURE__ */ React4.createElement(Scripts, null) : null,
      ),
    ),
  );
}

// node_modules/@remix-run/react/dist/esm/errors.js
init_router();
function deserializeErrors2(errors) {
  if (!errors) return null;
  const entries = Object.entries(errors);
  const serialized = {};
  for (const [key, val] of entries) {
    if (val && val.__type === "RouteErrorResponse") {
      serialized[key] = new ErrorResponseImpl(val.status, val.statusText, val.data, val.internal === true);
    } else if (val && val.__type === "Error") {
      if (val.__subType) {
        const ErrorConstructor = window[val.__subType];
        if (typeof ErrorConstructor === "function") {
          try {
            const error = new ErrorConstructor(val.message);
            error.stack = val.stack;
            serialized[key] = error;
          } catch (e) {}
        }
      }
      if (serialized[key] == null) {
        const error = new Error(val.message);
        error.stack = val.stack;
        serialized[key] = error;
      }
    } else {
      serialized[key] = val;
    }
  }
  return serialized;
}

// node_modules/@remix-run/react/dist/esm/routes.js
const React6 = __toESM(require_react());
init_router();
init_dist2();

// node_modules/@remix-run/react/dist/esm/data.js
init_router();
function isCatchResponse(response) {
  return response.headers.get("X-Remix-Catch") != null;
}
function isErrorResponse(response) {
  return response.headers.get("X-Remix-Error") != null;
}
function isNetworkErrorResponse(response) {
  return (
    isResponse2(response) &&
    response.status >= 400 &&
    response.headers.get("X-Remix-Error") == null &&
    response.headers.get("X-Remix-Catch") == null &&
    response.headers.get("X-Remix-Response") == null
  );
}
function isRedirectResponse2(response) {
  return response.headers.get("X-Remix-Redirect") != null;
}
function isDeferredResponse(response) {
  let _response$headers$get;
  return !!(
    (_response$headers$get = response.headers.get("Content-Type")) !== null &&
    _response$headers$get !== void 0 &&
    _response$headers$get.match(/text\/remix-deferred/)
  );
}
function isResponse2(value) {
  return (
    value != null &&
    typeof value.status === "number" &&
    typeof value.statusText === "string" &&
    typeof value.headers === "object" &&
    typeof value.body !== "undefined"
  );
}
function isDeferredData2(value) {
  const deferred = value;
  return (
    deferred &&
    typeof deferred === "object" &&
    typeof deferred.data === "object" &&
    typeof deferred.subscribe === "function" &&
    typeof deferred.cancel === "function" &&
    typeof deferred.resolveData === "function"
  );
}
async function fetchData(request, routeId, retry = 0) {
  const url = new URL(request.url);
  url.searchParams.set("_data", routeId);
  const init = {
    signal: request.signal,
  };
  if (request.method !== "GET") {
    init.method = request.method;
    const contentType = request.headers.get("Content-Type");
    if (contentType && /\bapplication\/json\b/.test(contentType)) {
      init.headers = {
        "Content-Type": contentType,
      };
      init.body = JSON.stringify(await request.json());
    } else if (contentType && /\btext\/plain\b/.test(contentType)) {
      init.headers = {
        "Content-Type": contentType,
      };
      init.body = await request.text();
    } else if (contentType && /\bapplication\/x-www-form-urlencoded\b/.test(contentType)) {
      init.body = new URLSearchParams(await request.text());
    } else {
      init.body = await request.formData();
    }
  }
  if (retry > 0) {
    await new Promise((resolve) => setTimeout(resolve, 5 ** retry * 10));
  }
  const revalidation = window.__remixRevalidation;
  const response = await fetch(url.href, init).catch((error) => {
    if (
      typeof revalidation === "number" &&
      revalidation === window.__remixRevalidation &&
      (error === null || error === void 0 ? void 0 : error.name) === "TypeError" &&
      retry < 3
    ) {
      return fetchData(request, routeId, retry + 1);
    }
    throw error;
  });
  if (isErrorResponse(response)) {
    const data = await response.json();
    const error = new Error(data.message);
    error.stack = data.stack;
    return error;
  }
  if (isNetworkErrorResponse(response)) {
    const text = await response.text();
    const error = new Error(text);
    error.stack = void 0;
    return error;
  }
  return response;
}
const DEFERRED_VALUE_PLACEHOLDER_PREFIX = "__deferred_promise:";
async function parseDeferredReadableStream(stream) {
  if (!stream) {
    throw new Error("parseDeferredReadableStream requires stream argument");
  }
  let deferredData;
  const deferredResolvers = {};
  try {
    const sectionReader = readStreamSections(stream);
    const initialSectionResult = await sectionReader.next();
    const initialSection = initialSectionResult.value;
    if (!initialSection) throw new Error("no critical data");
    const criticalData = JSON.parse(initialSection);
    if (typeof criticalData === "object" && criticalData !== null) {
      for (const [eventKey, value] of Object.entries(criticalData)) {
        if (typeof value !== "string" || !value.startsWith(DEFERRED_VALUE_PLACEHOLDER_PREFIX)) {
          continue;
        }
        deferredData = deferredData || {};
        deferredData[eventKey] = new Promise((resolve, reject) => {
          deferredResolvers[eventKey] = {
            resolve: (value2) => {
              resolve(value2);
              delete deferredResolvers[eventKey];
            },
            reject: (error) => {
              reject(error);
              delete deferredResolvers[eventKey];
            },
          };
        });
      }
    }
    void (async () => {
      try {
        for await (const section of sectionReader) {
          const [event, ...sectionDataStrings] = section.split(":");
          const sectionDataString = sectionDataStrings.join(":");
          const data = JSON.parse(sectionDataString);
          if (event === "data") {
            for (const [key, value] of Object.entries(data)) {
              if (deferredResolvers[key]) {
                deferredResolvers[key].resolve(value);
              }
            }
          } else if (event === "error") {
            for (const [key, value] of Object.entries(data)) {
              const err = new Error(value.message);
              err.stack = value.stack;
              if (deferredResolvers[key]) {
                deferredResolvers[key].reject(err);
              }
            }
          }
        }
        for (const [key, resolver] of Object.entries(deferredResolvers)) {
          resolver.reject(new AbortedDeferredError(`Deferred ${key} will never be resolved`));
        }
      } catch (error) {
        for (const resolver of Object.values(deferredResolvers)) {
          resolver.reject(error);
        }
      }
    })();
    return new DeferredData({
      ...criticalData,
      ...deferredData,
    });
  } catch (error) {
    for (const resolver of Object.values(deferredResolvers)) {
      resolver.reject(error);
    }
    throw error;
  }
}
async function* readStreamSections(stream) {
  const reader = stream.getReader();
  let buffer = [];
  let sections = [];
  let closed = false;
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();
  const readStreamSection = async () => {
    if (sections.length > 0) return sections.shift();
    while (!closed && sections.length === 0) {
      const chunk = await reader.read();
      if (chunk.done) {
        closed = true;
        break;
      }
      buffer.push(chunk.value);
      try {
        const bufferedString = decoder.decode(mergeArrays(...buffer));
        const splitSections = bufferedString.split("\n\n");
        if (splitSections.length >= 2) {
          sections.push(...splitSections.slice(0, -1));
          buffer = [encoder.encode(splitSections.slice(-1).join("\n\n"))];
        }
        if (sections.length > 0) {
          break;
        }
      } catch {
      }
    }
    if (sections.length > 0) {
      return sections.shift();
    }
    if (buffer.length > 0) {
      const bufferedString = decoder.decode(mergeArrays(...buffer));
      sections = bufferedString.split("\n\n").filter((s) => s);
      buffer = [];
    }
    return sections.shift();
  };
  let section = await readStreamSection();
  while (section) {
    yield section;
    section = await readStreamSection();
  }
}
function mergeArrays(...arrays) {
  const out = new Uint8Array(arrays.reduce((total, arr) => total + arr.length, 0));
  let offset = 0;
  for (const arr of arrays) {
    out.set(arr, offset);
    offset += arr.length;
  }
  return out;
}

// node_modules/@remix-run/react/dist/esm/fallback.js
const React5 = __toESM(require_react());
function RemixRootDefaultHydrateFallback() {
  return /* @__PURE__ */ React5.createElement(
    BoundaryShell,
    {
      title: "Loading...",
      renderScripts: true,
    },
    /* @__PURE__ */ React5.createElement("script", {
      dangerouslySetInnerHTML: {
        __html: `
              console.log(
                "\u{1F4BF} Hey developer \u{1F44B}. You can provide a way better UX than this " +
                "when your app is running \`clientLoader\` functions on hydration. " +
                "Check out https://remix.run/route/hydrate-fallback for more information."
              );
            `,
      },
    }),
  );
}

// node_modules/@remix-run/react/dist/esm/routes.js
function groupRoutesByParentId(manifest) {
  const routes = {};
  Object.values(manifest).forEach((route) => {
    const parentId = route.parentId || "";
    if (!routes[parentId]) {
      routes[parentId] = [];
    }
    routes[parentId].push(route);
  });
  return routes;
}
function getRouteComponents(route, routeModule, isSpaMode) {
  const Component3 = getRouteModuleComponent(routeModule);
  const HydrateFallback =
    routeModule.HydrateFallback && (!isSpaMode || route.id === "root")
      ? routeModule.HydrateFallback
      : route.id === "root"
        ? RemixRootDefaultHydrateFallback
        : void 0;
  const ErrorBoundary = routeModule.ErrorBoundary
    ? routeModule.ErrorBoundary
    : route.id === "root"
      ? () =>
          /* @__PURE__ */ React6.createElement(RemixRootDefaultErrorBoundary, {
            error: useRouteError(),
          })
      : void 0;
  if (route.id === "root" && routeModule.Layout) {
    return {
      ...(Component3
        ? {
            element: /* @__PURE__ */ React6.createElement(
              routeModule.Layout,
              null,
              /* @__PURE__ */ React6.createElement(Component3),
            ),
          }
        : {
            Component: Component3,
          }),
      ...(ErrorBoundary
        ? {
            errorElement: /* @__PURE__ */ React6.createElement(
              routeModule.Layout,
              null,
              /* @__PURE__ */ React6.createElement(ErrorBoundary),
            ),
          }
        : {
            ErrorBoundary,
          }),
      ...(HydrateFallback
        ? {
            hydrateFallbackElement: /* @__PURE__ */ React6.createElement(
              routeModule.Layout,
              null,
              /* @__PURE__ */ React6.createElement(HydrateFallback),
            ),
          }
        : {
            HydrateFallback,
          }),
    };
  }
  return {
    Component: Component3,
    ErrorBoundary,
    HydrateFallback,
  };
}
function createServerRoutes(
  manifest,
  routeModules,
  future,
  isSpaMode,
  parentId = "",
  routesByParentId = groupRoutesByParentId(manifest),
  spaModeLazyPromise = Promise.resolve({
    Component: () => null,
  }),
) {
  return (routesByParentId[parentId] || []).map((route) => {
    const routeModule = routeModules[route.id];
    invariant2(routeModule, "No `routeModule` available to create server routes");
    const dataRoute = {
      ...getRouteComponents(route, routeModule, isSpaMode),
      caseSensitive: route.caseSensitive,
      id: route.id,
      index: route.index,
      path: route.path,
      handle: routeModule.handle,
      // For SPA Mode, all routes are lazy except root.  However we tell the
      // router root is also lazy here too since we don't need a full
      // implementation - we just need a `lazy` prop to tell the RR rendering
      // where to stop which is always at the root route in SPA mode
      lazy: isSpaMode ? () => spaModeLazyPromise : void 0,
      // For partial hydration rendering, we need to indicate when the route
      // has a loader/clientLoader, but it won't ever be called during the static
      // render, so just give it a no-op function so we can render down to the
      // proper fallback
      loader: route.hasLoader || route.hasClientLoader ? () => null : void 0,
      // We don't need action/shouldRevalidate on these routes since they're
      // for a static render
    };
    const children = createServerRoutes(
      manifest,
      routeModules,
      future,
      isSpaMode,
      route.id,
      routesByParentId,
      spaModeLazyPromise,
    );
    if (children.length > 0) dataRoute.children = children;
    return dataRoute;
  });
}
function createClientRoutesWithHMRRevalidationOptOut(
  needsRevalidation,
  manifest,
  routeModulesCache,
  initialState,
  future,
  isSpaMode,
) {
  return createClientRoutes(
    manifest,
    routeModulesCache,
    initialState,
    future,
    isSpaMode,
    "",
    groupRoutesByParentId(manifest),
    needsRevalidation,
  );
}
function preventInvalidServerHandlerCall(type, route, isSpaMode) {
  if (isSpaMode) {
    const fn2 = type === "action" ? "serverAction()" : "serverLoader()";
    const msg2 = `You cannot call ${fn2} in SPA Mode (routeId: "${route.id}")`;
    console.error(msg2);
    throw new ErrorResponseImpl(400, "Bad Request", new Error(msg2), true);
  }
  const fn = type === "action" ? "serverAction()" : "serverLoader()";
  const msg = `You are trying to call ${fn} on a route that does not have a server ${type} (routeId: "${route.id}")`;
  if ((type === "loader" && !route.hasLoader) || (type === "action" && !route.hasAction)) {
    console.error(msg);
    throw new ErrorResponseImpl(400, "Bad Request", new Error(msg), true);
  }
}
function noActionDefinedError(type, routeId) {
  const article = type === "clientAction" ? "a" : "an";
  const msg = `Route "${routeId}" does not have ${article} ${type}, but you are trying to submit to it. To fix this, please add ${article} \`${type}\` function to the route`;
  console.error(msg);
  throw new ErrorResponseImpl(405, "Method Not Allowed", new Error(msg), true);
}
function createClientRoutes(
  manifest,
  routeModulesCache,
  initialState,
  future,
  isSpaMode,
  parentId,
  routesByParentId,
  needsRevalidation,
) {
  return (routesByParentId[parentId] || []).map((route) => {
    const routeModule = routeModulesCache[route.id];
    async function fetchServerLoader(request) {
      if (!route.hasLoader) return null;
      return fetchServerHandler(request, route);
    }
    async function fetchServerAction(request) {
      if (!route.hasAction) {
        throw noActionDefinedError("action", route.id);
      }
      return fetchServerHandler(request, route);
    }
    async function prefetchStylesAndCallHandler(handler) {
      const cachedModule = routeModulesCache[route.id];
      const linkPrefetchPromise = cachedModule ? prefetchStyleLinks(route, cachedModule) : Promise.resolve();
      try {
        return handler();
      } finally {
        await linkPrefetchPromise;
      }
    }
    const dataRoute = {
      id: route.id,
      index: route.index,
      path: route.path,
    };
    if (routeModule) {
      let _initialState$loaderD;
      let _initialState$errors;
      let _routeModule$clientLo;
      Object.assign(dataRoute, {
        ...dataRoute,
        ...getRouteComponents(route, routeModule, isSpaMode),
        handle: routeModule.handle,
        shouldRevalidate: needsRevalidation
          ? wrapShouldRevalidateForHdr(route.id, routeModule.shouldRevalidate, needsRevalidation)
          : routeModule.shouldRevalidate,
      });
      const initialData =
        initialState === null || initialState === void 0
          ? void 0
          : (_initialState$loaderD = initialState.loaderData) === null || _initialState$loaderD === void 0
            ? void 0
            : _initialState$loaderD[route.id];
      const initialError =
        initialState === null || initialState === void 0
          ? void 0
          : (_initialState$errors = initialState.errors) === null || _initialState$errors === void 0
            ? void 0
            : _initialState$errors[route.id];
      let isHydrationRequest =
        needsRevalidation == null &&
        (((_routeModule$clientLo = routeModule.clientLoader) === null || _routeModule$clientLo === void 0
          ? void 0
          : _routeModule$clientLo.hydrate) === true ||
          !route.hasLoader);
      dataRoute.loader = async ({ request, params }) => {
        try {
          const result = await prefetchStylesAndCallHandler(async () => {
            invariant2(routeModule, "No `routeModule` available for critical-route loader");
            if (!routeModule.clientLoader) {
              if (isSpaMode) return null;
              return fetchServerLoader(request);
            }
            return routeModule.clientLoader({
              request,
              params,
              async serverLoader() {
                preventInvalidServerHandlerCall("loader", route, isSpaMode);
                if (isHydrationRequest) {
                  if (initialError !== void 0) {
                    throw initialError;
                  }
                  return initialData;
                }
                const result2 = await fetchServerLoader(request);
                const unwrapped = await unwrapServerResponse(result2);
                return unwrapped;
              },
            });
          });
          return result;
        } finally {
          isHydrationRequest = false;
        }
      };
      dataRoute.loader.hydrate = shouldHydrateRouteLoader(route, routeModule, isSpaMode);
      dataRoute.action = ({ request, params }) => {
        return prefetchStylesAndCallHandler(async () => {
          invariant2(routeModule, "No `routeModule` available for critical-route action");
          if (!routeModule.clientAction) {
            if (isSpaMode) {
              throw noActionDefinedError("clientAction", route.id);
            }
            return fetchServerAction(request);
          }
          return routeModule.clientAction({
            request,
            params,
            async serverAction() {
              preventInvalidServerHandlerCall("action", route, isSpaMode);
              const result = await fetchServerAction(request);
              const unwrapped = await unwrapServerResponse(result);
              return unwrapped;
            },
          });
        });
      };
    } else {
      if (!route.hasClientLoader) {
        dataRoute.loader = ({ request }) =>
          prefetchStylesAndCallHandler(() => {
            if (isSpaMode) return Promise.resolve(null);
            return fetchServerLoader(request);
          });
      }
      if (!route.hasClientAction) {
        dataRoute.action = ({ request }) =>
          prefetchStylesAndCallHandler(() => {
            if (isSpaMode) {
              throw noActionDefinedError("clientAction", route.id);
            }
            return fetchServerAction(request);
          });
      }
      dataRoute.lazy = async () => {
        const mod = await loadRouteModuleWithBlockingLinks(route, routeModulesCache);
        const lazyRoute = {
          ...mod,
        };
        if (mod.clientLoader) {
          const clientLoader = mod.clientLoader;
          lazyRoute.loader = (args) =>
            clientLoader({
              ...args,
              async serverLoader() {
                preventInvalidServerHandlerCall("loader", route, isSpaMode);
                const response = await fetchServerLoader(args.request);
                const result = await unwrapServerResponse(response);
                return result;
              },
            });
        }
        if (mod.clientAction) {
          const clientAction = mod.clientAction;
          lazyRoute.action = (args) =>
            clientAction({
              ...args,
              async serverAction() {
                preventInvalidServerHandlerCall("action", route, isSpaMode);
                const response = await fetchServerAction(args.request);
                const result = await unwrapServerResponse(response);
                return result;
              },
            });
        }
        if (needsRevalidation) {
          lazyRoute.shouldRevalidate = wrapShouldRevalidateForHdr(route.id, mod.shouldRevalidate, needsRevalidation);
        }
        return {
          ...(lazyRoute.loader
            ? {
                loader: lazyRoute.loader,
              }
            : {}),
          ...(lazyRoute.action
            ? {
                action: lazyRoute.action,
              }
            : {}),
          hasErrorBoundary: lazyRoute.hasErrorBoundary,
          shouldRevalidate: lazyRoute.shouldRevalidate,
          handle: lazyRoute.handle,
          // No need to wrap these in layout since the root route is never
          // loaded via route.lazy()
          Component: lazyRoute.Component,
          ErrorBoundary: lazyRoute.ErrorBoundary,
        };
      };
    }
    const children = createClientRoutes(
      manifest,
      routeModulesCache,
      initialState,
      future,
      isSpaMode,
      route.id,
      routesByParentId,
      needsRevalidation,
    );
    if (children.length > 0) dataRoute.children = children;
    return dataRoute;
  });
}
function wrapShouldRevalidateForHdr(routeId, routeShouldRevalidate, needsRevalidation) {
  let handledRevalidation = false;
  return (arg) => {
    if (!handledRevalidation) {
      handledRevalidation = true;
      return needsRevalidation.has(routeId);
    }
    return routeShouldRevalidate ? routeShouldRevalidate(arg) : arg.defaultShouldRevalidate;
  };
}
async function loadRouteModuleWithBlockingLinks(route, routeModules) {
  const routeModule = await loadRouteModule(route, routeModules);
  await prefetchStyleLinks(route, routeModule);
  return {
    Component: getRouteModuleComponent(routeModule),
    ErrorBoundary: routeModule.ErrorBoundary,
    clientAction: routeModule.clientAction,
    clientLoader: routeModule.clientLoader,
    handle: routeModule.handle,
    links: routeModule.links,
    meta: routeModule.meta,
    shouldRevalidate: routeModule.shouldRevalidate,
  };
}
async function fetchServerHandler(request, route) {
  const result = await fetchData(request, route.id);
  if (result instanceof Error) {
    throw result;
  }
  if (isRedirectResponse2(result)) {
    throw getRedirect(result);
  }
  if (isCatchResponse(result)) {
    throw result;
  }
  if (isDeferredResponse(result) && result.body) {
    return await parseDeferredReadableStream(result.body);
  }
  return result;
}
function unwrapServerResponse(result) {
  if (isDeferredData2(result)) {
    return result.data;
  }
  if (isResponse2(result)) {
    const contentType = result.headers.get("Content-Type");
    if (contentType && /\bapplication\/json\b/.test(contentType)) {
      return result.json();
    }
      return result.text();
  }
  return result;
}
function getRedirect(response) {
  const status = Number.parseInt(response.headers.get("X-Remix-Status"), 10) || 302;
  const url = response.headers.get("X-Remix-Redirect");
  const headers = {};
  const revalidate = response.headers.get("X-Remix-Revalidate");
  if (revalidate) {
    headers["X-Remix-Revalidate"] = revalidate;
  }
  const reloadDocument = response.headers.get("X-Remix-Reload-Document");
  if (reloadDocument) {
    headers["X-Remix-Reload-Document"] = reloadDocument;
  }
  return redirect(url, {
    status,
    headers,
  });
}
function getRouteModuleComponent(routeModule) {
  if (routeModule.default == null) return void 0;
  const isEmptyObject = typeof routeModule.default === "object" && Object.keys(routeModule.default).length === 0;
  if (!isEmptyObject) {
    return routeModule.default;
  }
}
function shouldHydrateRouteLoader(route, routeModule, isSpaMode) {
  return (
    (isSpaMode && route.id !== "root") ||
    (routeModule.clientLoader != null && (routeModule.clientLoader.hydrate === true || route.hasLoader !== true))
  );
}

// node_modules/@remix-run/react/dist/esm/browser.js
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"node_modules/@remix-run/react/dist/esm/browser.js"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
const _s = $RefreshSig$();
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "node_modules/@remix-run/react/dist/esm/browser.js",
  );
}
let router;
let routerInitialized = false;
let hmrAbortController;
let hmrRouterReadyResolve;
const hmrRouterReadyPromise = new Promise((resolve) => {
  hmrRouterReadyResolve = resolve;
}).catch(() => {
  return void 0;
});
if (import.meta && import.meta.hot) {
  import.meta.hot.accept("remix:manifest", async ({ assetsManifest, needsRevalidation }) => {
    const router2 = await hmrRouterReadyPromise;
    if (!router2) {
      console.error("Failed to accept HMR update because the router was not ready.");
      return;
    }
    const routeIds = [
      ...new Set(router2.state.matches.map((m) => m.route.id).concat(Object.keys(window.__remixRouteModules))),
    ];
    if (hmrAbortController) {
      hmrAbortController.abort();
    }
    hmrAbortController = new AbortController();
    const signal = hmrAbortController.signal;
    const newRouteModules = Object.assign(
      {},
      window.__remixRouteModules,
      Object.fromEntries(
        (
          await Promise.all(
            routeIds.map(async (id) => {
              let _assetsManifest$hmr;
              let _window$__remixRouteM;
              let _window$__remixRouteM2;
              let _window$__remixRouteM3;
              if (!assetsManifest.routes[id]) {
                return null;
              }
              const imported = await import(
                `${assetsManifest.routes[id].module}?t=${
                    (_assetsManifest$hmr = assetsManifest.hmr) === null || _assetsManifest$hmr === void 0
                      ? void 0
                      : _assetsManifest$hmr.timestamp
                  }`
              );
              return [
                id,
                {
                  ...imported,
                  // react-refresh takes care of updating these in-place,
                  // if we don't preserve existing values we'll loose state.
                  default: imported.default
                    ? ((_window$__remixRouteM = window.__remixRouteModules[id]) === null ||
                      _window$__remixRouteM === void 0
                        ? void 0
                        : _window$__remixRouteM.default) ?? imported.default
                    : imported.default,
                  ErrorBoundary: imported.ErrorBoundary
                    ? ((_window$__remixRouteM2 = window.__remixRouteModules[id]) === null ||
                      _window$__remixRouteM2 === void 0
                        ? void 0
                        : _window$__remixRouteM2.ErrorBoundary) ?? imported.ErrorBoundary
                    : imported.ErrorBoundary,
                  HydrateFallback: imported.HydrateFallback
                    ? ((_window$__remixRouteM3 = window.__remixRouteModules[id]) === null ||
                      _window$__remixRouteM3 === void 0
                        ? void 0
                        : _window$__remixRouteM3.HydrateFallback) ?? imported.HydrateFallback
                    : imported.HydrateFallback,
                },
              ];
            }),
          )
        ).filter(Boolean),
      ),
    );
    Object.assign(window.__remixRouteModules, newRouteModules);
    const routes = createClientRoutesWithHMRRevalidationOptOut(
      needsRevalidation,
      assetsManifest.routes,
      window.__remixRouteModules,
      window.__remixContext.state,
      window.__remixContext.future,
      window.__remixContext.isSpaMode,
    );
    router2._internalSetRoutes(routes);
    const unsub = router2.subscribe((state) => {
      if (state.revalidation === "idle") {
        unsub();
        if (signal.aborted) return;
        setTimeout(() => {
          Object.assign(window.__remixManifest, assetsManifest);
          window.$RefreshRuntime$.performReactRefresh();
        }, 1);
      }
    });
    window.__remixRevalidation = (window.__remixRevalidation || 0) + 1;
    router2.revalidate();
  });
}
function RemixBrowser(_props) {
  _s();
  if (!router) {
    const initialPathname = window.__remixContext.url;
    const hydratedPathname = window.location.pathname;
    if (initialPathname !== hydratedPathname && !window.__remixContext.isSpaMode) {
      const errorMsg = `Initial URL (${initialPathname}) does not match URL at time of hydration (${hydratedPathname}), reloading page...`;
      console.error(errorMsg);
      window.location.reload();
      return /* @__PURE__ */ React7.createElement(React7.Fragment, null);
    }
    const routes = createClientRoutes(
      window.__remixManifest.routes,
      window.__remixRouteModules,
      window.__remixContext.state,
      window.__remixContext.future,
      window.__remixContext.isSpaMode,
    );
    let hydrationData = void 0;
    if (!window.__remixContext.isSpaMode) {
      hydrationData = {
        ...window.__remixContext.state,
        loaderData: {
          ...window.__remixContext.state.loaderData,
        },
      };
      const initialMatches = matchRoutes(routes, window.location);
      if (initialMatches) {
        for (const match of initialMatches) {
          const routeId = match.route.id;
          const route = window.__remixRouteModules[routeId];
          const manifestRoute = window.__remixManifest.routes[routeId];
          if (
            route &&
            shouldHydrateRouteLoader(manifestRoute, route, window.__remixContext.isSpaMode) &&
            (route.HydrateFallback || !manifestRoute.hasLoader)
          ) {
            hydrationData.loaderData[routeId] = void 0;
          } else if (manifestRoute && !manifestRoute.hasLoader) {
            hydrationData.loaderData[routeId] = null;
          }
        }
      }
      if (hydrationData?.errors) {
        hydrationData.errors = deserializeErrors2(hydrationData.errors);
      }
    }
    router = createRouter({
      routes,
      history: createBrowserHistory(),
      basename: window.__remixContext.basename,
      future: {
        v7_normalizeFormMethod: true,
        v7_fetcherPersist: window.__remixContext.future.v3_fetcherPersist,
        v7_partialHydration: true,
        v7_prependBasename: true,
        v7_relativeSplatPath: window.__remixContext.future.v3_relativeSplatPath,
      },
      hydrationData,
      mapRouteProperties,
    });
    if (router.state.initialized) {
      routerInitialized = true;
      router.initialize();
    }
    router.createRoutesForHMR = createClientRoutesWithHMRRevalidationOptOut;
    window.__remixRouter = router;
    if (hmrRouterReadyResolve) {
      hmrRouterReadyResolve(router);
    }
  }
  const [criticalCss, setCriticalCss] = React7.useState(true ? window.__remixContext.criticalCss : void 0);
  if (true) {
    window.__remixClearCriticalCss = () => setCriticalCss(void 0);
  }
  const [location, setLocation] = React7.useState(router.state.location);
  React7.useLayoutEffect(() => {
    if (!routerInitialized) {
      routerInitialized = true;
      router.initialize();
    }
  }, []);
  React7.useLayoutEffect(() => {
    return router.subscribe((newState) => {
      if (newState.location !== location) {
        setLocation(newState.location);
      }
    });
  }, [location]);
  return /* @__PURE__ */ React7.createElement(
    RemixContext.Provider,
    {
      value: {
        manifest: window.__remixManifest,
        routeModules: window.__remixRouteModules,
        future: window.__remixContext.future,
        criticalCss,
        isSpaMode: window.__remixContext.isSpaMode,
      },
    },
    /* @__PURE__ */ React7.createElement(
      RemixErrorBoundary,
      {
        location,
      },
      /* @__PURE__ */ React7.createElement(RouterProvider2, {
        router,
        fallbackElement: null,
        future: {
          v7_startTransition: true,
        },
      }),
    ),
  );
}
_s(RemixBrowser, "2Jc0pK5iA8IBztJHvZ5F40Owts4=");
_c = RemixBrowser;
let _c;
$RefreshReg$(_c, "RemixBrowser");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;

// node_modules/@remix-run/react/dist/esm/scroll-restoration.js
const React8 = __toESM(require_react());
init_dist2();
const STORAGE_KEY = "positions";
function ScrollRestoration2({ getKey, ...props }) {
  const { isSpaMode } = useRemixContext();
  const location = useLocation();
  const matches = useMatches();
  useScrollRestoration({
    getKey,
    storageKey: STORAGE_KEY,
  });
  const key = React8.useMemo(
    () => {
      if (!getKey) return null;
      const userKey = getKey(location, matches);
      return userKey !== location.key ? userKey : null;
    },
    // Nah, we only need this the first time for the SSR render
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );
  if (isSpaMode) {
    return null;
  }
  const restoreScroll = ((STORAGE_KEY2, restoreKey) => {
    if (!window.history.state || !window.history.state.key) {
      const key2 = Math.random().toString(32).slice(2);
      window.history.replaceState(
        {
          key: key2,
        },
        "",
      );
    }
    try {
      const positions = JSON.parse(sessionStorage.getItem(STORAGE_KEY2) || "{}");
      const storedY = positions[restoreKey || window.history.state.key];
      if (typeof storedY === "number") {
        window.scrollTo(0, storedY);
      }
    } catch (error) {
      console.error(error);
      sessionStorage.removeItem(STORAGE_KEY2);
    }
  }).toString();
  return /* @__PURE__ */ React8.createElement(
    "script",
    _extends4({}, props, {
      suppressHydrationWarning: true,
      dangerouslySetInnerHTML: {
        __html: `(${restoreScroll})(${JSON.stringify(STORAGE_KEY)}, ${JSON.stringify(key)})`,
      },
    }),
  );
}

// node_modules/@remix-run/react/dist/esm/server.js
const React9 = __toESM(require_react());
const import_server = __toESM(require_server());
function RemixServer({ context, url, abortDelay }) {
  if (typeof url === "string") {
    url = new URL(url);
  }
  const { manifest, routeModules, criticalCss, serverHandoffString } = context;
  const routes = createServerRoutes(manifest.routes, routeModules, context.future, context.isSpaMode);
  context.staticHandlerContext.loaderData = {
    ...context.staticHandlerContext.loaderData,
  };
  for (const match of context.staticHandlerContext.matches) {
    const routeId = match.route.id;
    const route = routeModules[routeId];
    const manifestRoute = context.manifest.routes[routeId];
    if (
      route &&
      shouldHydrateRouteLoader(manifestRoute, route, context.isSpaMode) &&
      (route.HydrateFallback || !manifestRoute.hasLoader)
    ) {
      context.staticHandlerContext.loaderData[routeId] = void 0;
    }
  }
  const router2 = (0, import_server.createStaticRouter)(routes, context.staticHandlerContext, {
    future: {
      v7_partialHydration: true,
      v7_relativeSplatPath: context.future.v3_relativeSplatPath,
    },
  });
  return /* @__PURE__ */ React9.createElement(
    RemixContext.Provider,
    {
      value: {
        manifest,
        routeModules,
        criticalCss,
        serverHandoffString,
        future: context.future,
        isSpaMode: context.isSpaMode,
        serializeError: context.serializeError,
        abortDelay,
      },
    },
    /* @__PURE__ */ React9.createElement(
      RemixErrorBoundary,
      {
        location: router2.state.location,
      },
      /* @__PURE__ */ React9.createElement(import_server.StaticRouterProvider, {
        router: router2,
        context: context.staticHandlerContext,
        hydrate: false,
      }),
    ),
  );
}

export {
  Action,
  createPath,
  parsePath,
  matchRoutes,
  generatePath,
  matchPath,
  resolvePath,
  isRouteErrorResponse,
  useHref,
  useInRouterContext,
  useLocation,
  useNavigationType,
  useMatch,
  useNavigate,
  useOutletContext,
  useOutlet,
  useParams,
  useResolvedPath,
  useRoutes,
  useNavigation,
  useRevalidator,
  useRouteError,
  useAsyncValue,
  useAsyncError,
  useBlocker,
  Navigate,
  Outlet,
  Route,
  Routes,
  createRoutesFromChildren,
  renderMatches,
  createSearchParams,
  Form,
  useLinkClickHandler,
  useSearchParams,
  useSubmit,
  useFormAction,
  useFetchers,
  useBeforeUnload,
  usePrompt,
  useViewTransitionState,
  json3 as json,
  defer3 as defer,
  redirect3 as redirect,
  redirectDocument2 as redirectDocument,
  RemixContext,
  NavLink2 as NavLink,
  Link2 as Link,
  Links,
  PrefetchPageLinks,
  Meta,
  Await2 as Await,
  Scripts,
  useMatches2 as useMatches,
  useLoaderData2 as useLoaderData,
  useRouteLoaderData2 as useRouteLoaderData,
  useActionData2 as useActionData,
  useFetcher2 as useFetcher,
  LiveReload,
  RemixBrowser,
  ScrollRestoration2 as ScrollRestoration,
  RemixServer,
};
/*! Bundled license information:

@remix-run/router/dist/router.js:
  (**
   * @remix-run/router v1.15.2
   *
   * Copyright (c) Remix Software Inc.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE.md file in the root directory of this source tree.
   *
   * @license MIT
   *)

react-router/dist/index.js:
  (**
   * React Router v6.22.2
   *
   * Copyright (c) Remix Software Inc.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE.md file in the root directory of this source tree.
   *
   * @license MIT
   *)

react-router-dom/dist/index.js:
  (**
   * React Router DOM v6.22.2
   *
   * Copyright (c) Remix Software Inc.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE.md file in the root directory of this source tree.
   *
   * @license MIT
   *)

@remix-run/server-runtime/dist/esm/responses.js:
  (**
   * @remix-run/server-runtime v2.8.0
   *
   * Copyright (c) Remix Software Inc.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE.md file in the root directory of this source tree.
   *
   * @license MIT
   *)

@remix-run/server-runtime/dist/esm/index.js:
  (**
   * @remix-run/server-runtime v2.8.0
   *
   * Copyright (c) Remix Software Inc.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE.md file in the root directory of this source tree.
   *
   * @license MIT
   *)

@remix-run/react/dist/esm/_virtual/_rollupPluginBabelHelpers.js:
  (**
   * @remix-run/react v2.8.0
   *
   * Copyright (c) Remix Software Inc.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE.md file in the root directory of this source tree.
   *
   * @license MIT
   *)

@remix-run/react/dist/esm/invariant.js:
  (**
   * @remix-run/react v2.8.0
   *
   * Copyright (c) Remix Software Inc.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE.md file in the root directory of this source tree.
   *
   * @license MIT
   *)

@remix-run/react/dist/esm/routeModules.js:
  (**
   * @remix-run/react v2.8.0
   *
   * Copyright (c) Remix Software Inc.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE.md file in the root directory of this source tree.
   *
   * @license MIT
   *)

@remix-run/react/dist/esm/links.js:
  (**
   * @remix-run/react v2.8.0
   *
   * Copyright (c) Remix Software Inc.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE.md file in the root directory of this source tree.
   *
   * @license MIT
   *)

@remix-run/react/dist/esm/markup.js:
  (**
   * @remix-run/react v2.8.0
   *
   * Copyright (c) Remix Software Inc.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE.md file in the root directory of this source tree.
   *
   * @license MIT
   *)

@remix-run/react/dist/esm/components.js:
  (**
   * @remix-run/react v2.8.0
   *
   * Copyright (c) Remix Software Inc.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE.md file in the root directory of this source tree.
   *
   * @license MIT
   *)

@remix-run/react/dist/esm/errorBoundaries.js:
  (**
   * @remix-run/react v2.8.0
   *
   * Copyright (c) Remix Software Inc.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE.md file in the root directory of this source tree.
   *
   * @license MIT
   *)

@remix-run/react/dist/esm/errors.js:
  (**
   * @remix-run/react v2.8.0
   *
   * Copyright (c) Remix Software Inc.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE.md file in the root directory of this source tree.
   *
   * @license MIT
   *)

@remix-run/react/dist/esm/data.js:
  (**
   * @remix-run/react v2.8.0
   *
   * Copyright (c) Remix Software Inc.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE.md file in the root directory of this source tree.
   *
   * @license MIT
   *)

@remix-run/react/dist/esm/fallback.js:
  (**
   * @remix-run/react v2.8.0
   *
   * Copyright (c) Remix Software Inc.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE.md file in the root directory of this source tree.
   *
   * @license MIT
   *)

@remix-run/react/dist/esm/routes.js:
  (**
   * @remix-run/react v2.8.0
   *
   * Copyright (c) Remix Software Inc.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE.md file in the root directory of this source tree.
   *
   * @license MIT
   *)

@remix-run/react/dist/esm/browser.js:
  (**
   * @remix-run/react v2.8.0
   *
   * Copyright (c) Remix Software Inc.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE.md file in the root directory of this source tree.
   *
   * @license MIT
   *)

@remix-run/react/dist/esm/scroll-restoration.js:
  (**
   * @remix-run/react v2.8.0
   *
   * Copyright (c) Remix Software Inc.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE.md file in the root directory of this source tree.
   *
   * @license MIT
   *)

@remix-run/react/dist/esm/server.js:
  (**
   * @remix-run/react v2.8.0
   *
   * Copyright (c) Remix Software Inc.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE.md file in the root directory of this source tree.
   *
   * @license MIT
   *)

@remix-run/react/dist/esm/index.js:
  (**
   * @remix-run/react v2.8.0
   *
   * Copyright (c) Remix Software Inc.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE.md file in the root directory of this source tree.
   *
   * @license MIT
   *)
*/
//# sourceMappingURL=/build/_shared/chunk-WQXRAIMQ.js.map
