var $s = { exports: {} }, ro = {};
var om;
function m1() {
  if (om) return ro;
  om = 1;
  var s = /* @__PURE__ */ Symbol.for("react.transitional.element"), o = /* @__PURE__ */ Symbol.for("react.fragment");
  function T(d, M, _) {
    var V = null;
    if (_ !== void 0 && (V = "" + _), M.key !== void 0 && (V = "" + M.key), "key" in M) {
      _ = {};
      for (var q in M)
        q !== "key" && (_[q] = M[q]);
    } else _ = M;
    return M = _.ref, {
      $$typeof: s,
      type: d,
      key: V,
      ref: M !== void 0 ? M : null,
      props: _
    };
  }
  return ro.Fragment = o, ro.jsx = T, ro.jsxs = T, ro;
}
var cm;
function g1() {
  return cm || (cm = 1, $s.exports = m1()), $s.exports;
}
var su = g1(), Is = { exports: {} }, ho = {}, Ps = { exports: {} }, tr = {};
var fm;
function v1() {
  return fm || (fm = 1, (function(s) {
    function o(L, F) {
      var X = L.length;
      L.push(F);
      t: for (; 0 < X; ) {
        var rt = X - 1 >>> 1, ht = L[rt];
        if (0 < M(ht, F))
          L[rt] = F, L[X] = ht, X = rt;
        else break t;
      }
    }
    function T(L) {
      return L.length === 0 ? null : L[0];
    }
    function d(L) {
      if (L.length === 0) return null;
      var F = L[0], X = L.pop();
      if (X !== F) {
        L[0] = X;
        t: for (var rt = 0, ht = L.length, be = ht >>> 1; rt < be; ) {
          var ve = 2 * (rt + 1) - 1, Ye = L[ve], v = ve + 1, G = L[v];
          if (0 > M(Ye, X))
            v < ht && 0 > M(G, Ye) ? (L[rt] = G, L[v] = X, rt = v) : (L[rt] = Ye, L[ve] = X, rt = ve);
          else if (v < ht && 0 > M(G, X))
            L[rt] = G, L[v] = X, rt = v;
          else break t;
        }
      }
      return F;
    }
    function M(L, F) {
      var X = L.sortIndex - F.sortIndex;
      return X !== 0 ? X : L.id - F.id;
    }
    if (s.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var _ = performance;
      s.unstable_now = function() {
        return _.now();
      };
    } else {
      var V = Date, q = V.now();
      s.unstable_now = function() {
        return V.now() - q;
      };
    }
    var Z = [], Q = [], R = 1, g = null, B = 3, $ = !1, vt = !1, Et = !1, yt = !1, Bt = typeof setTimeout == "function" ? setTimeout : null, Ot = typeof clearTimeout == "function" ? clearTimeout : null, J = typeof setImmediate < "u" ? setImmediate : null;
    function K(L) {
      for (var F = T(Q); F !== null; ) {
        if (F.callback === null) d(Q);
        else if (F.startTime <= L)
          d(Q), F.sortIndex = F.expirationTime, o(Z, F);
        else break;
        F = T(Q);
      }
    }
    function Ct(L) {
      if (Et = !1, K(L), !vt)
        if (T(Z) !== null)
          vt = !0, nt || (nt = !0, bt());
        else {
          var F = T(Q);
          F !== null && dt(Ct, F.startTime - L);
        }
    }
    var nt = !1, ft = -1, st = 5, Ut = -1;
    function Vt() {
      return yt ? !0 : !(s.unstable_now() - Ut < st);
    }
    function kt() {
      if (yt = !1, nt) {
        var L = s.unstable_now();
        Ut = L;
        var F = !0;
        try {
          t: {
            vt = !1, Et && (Et = !1, Ot(ft), ft = -1), $ = !0;
            var X = B;
            try {
              e: {
                for (K(L), g = T(Z); g !== null && !(g.expirationTime > L && Vt()); ) {
                  var rt = g.callback;
                  if (typeof rt == "function") {
                    g.callback = null, B = g.priorityLevel;
                    var ht = rt(
                      g.expirationTime <= L
                    );
                    if (L = s.unstable_now(), typeof ht == "function") {
                      g.callback = ht, K(L), F = !0;
                      break e;
                    }
                    g === T(Z) && d(Z), K(L);
                  } else d(Z);
                  g = T(Z);
                }
                if (g !== null) F = !0;
                else {
                  var be = T(Q);
                  be !== null && dt(
                    Ct,
                    be.startTime - L
                  ), F = !1;
                }
              }
              break t;
            } finally {
              g = null, B = X, $ = !1;
            }
            F = void 0;
          }
        } finally {
          F ? bt() : nt = !1;
        }
      }
    }
    var bt;
    if (typeof J == "function")
      bt = function() {
        J(kt);
      };
    else if (typeof MessageChannel < "u") {
      var W = new MessageChannel(), ae = W.port2;
      W.port1.onmessage = kt, bt = function() {
        ae.postMessage(null);
      };
    } else
      bt = function() {
        Bt(kt, 0);
      };
    function dt(L, F) {
      ft = Bt(function() {
        L(s.unstable_now());
      }, F);
    }
    s.unstable_IdlePriority = 5, s.unstable_ImmediatePriority = 1, s.unstable_LowPriority = 4, s.unstable_NormalPriority = 3, s.unstable_Profiling = null, s.unstable_UserBlockingPriority = 2, s.unstable_cancelCallback = function(L) {
      L.callback = null;
    }, s.unstable_forceFrameRate = function(L) {
      0 > L || 125 < L ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : st = 0 < L ? Math.floor(1e3 / L) : 5;
    }, s.unstable_getCurrentPriorityLevel = function() {
      return B;
    }, s.unstable_next = function(L) {
      switch (B) {
        case 1:
        case 2:
        case 3:
          var F = 3;
          break;
        default:
          F = B;
      }
      var X = B;
      B = F;
      try {
        return L();
      } finally {
        B = X;
      }
    }, s.unstable_requestPaint = function() {
      yt = !0;
    }, s.unstable_runWithPriority = function(L, F) {
      switch (L) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          L = 3;
      }
      var X = B;
      B = L;
      try {
        return F();
      } finally {
        B = X;
      }
    }, s.unstable_scheduleCallback = function(L, F, X) {
      var rt = s.unstable_now();
      switch (typeof X == "object" && X !== null ? (X = X.delay, X = typeof X == "number" && 0 < X ? rt + X : rt) : X = rt, L) {
        case 1:
          var ht = -1;
          break;
        case 2:
          ht = 250;
          break;
        case 5:
          ht = 1073741823;
          break;
        case 4:
          ht = 1e4;
          break;
        default:
          ht = 5e3;
      }
      return ht = X + ht, L = {
        id: R++,
        callback: F,
        priorityLevel: L,
        startTime: X,
        expirationTime: ht,
        sortIndex: -1
      }, X > rt ? (L.sortIndex = X, o(Q, L), T(Z) === null && L === T(Q) && (Et ? (Ot(ft), ft = -1) : Et = !0, dt(Ct, X - rt))) : (L.sortIndex = ht, o(Z, L), vt || $ || (vt = !0, nt || (nt = !0, bt()))), L;
    }, s.unstable_shouldYield = Vt, s.unstable_wrapCallback = function(L) {
      var F = B;
      return function() {
        var X = B;
        B = F;
        try {
          return L.apply(this, arguments);
        } finally {
          B = X;
        }
      };
    };
  })(tr)), tr;
}
var sm;
function y1() {
  return sm || (sm = 1, Ps.exports = v1()), Ps.exports;
}
var er = { exports: {} }, Dt = {};
var rm;
function b1() {
  if (rm) return Dt;
  rm = 1;
  var s = /* @__PURE__ */ Symbol.for("react.transitional.element"), o = /* @__PURE__ */ Symbol.for("react.portal"), T = /* @__PURE__ */ Symbol.for("react.fragment"), d = /* @__PURE__ */ Symbol.for("react.strict_mode"), M = /* @__PURE__ */ Symbol.for("react.profiler"), _ = /* @__PURE__ */ Symbol.for("react.consumer"), V = /* @__PURE__ */ Symbol.for("react.context"), q = /* @__PURE__ */ Symbol.for("react.forward_ref"), Z = /* @__PURE__ */ Symbol.for("react.suspense"), Q = /* @__PURE__ */ Symbol.for("react.memo"), R = /* @__PURE__ */ Symbol.for("react.lazy"), g = /* @__PURE__ */ Symbol.for("react.activity"), B = /* @__PURE__ */ Symbol.for("react.view_transition"), $ = Symbol.iterator;
  function vt(v) {
    return v === null || typeof v != "object" ? null : (v = $ && v[$] || v["@@iterator"], typeof v == "function" ? v : null);
  }
  var Et = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, yt = Object.assign, Bt = {};
  function Ot(v, G, ct) {
    this.props = v, this.context = G, this.refs = Bt, this.updater = ct || Et;
  }
  Ot.prototype.isReactComponent = {}, Ot.prototype.setState = function(v, G) {
    if (typeof v != "object" && typeof v != "function" && v != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, v, G, "setState");
  }, Ot.prototype.forceUpdate = function(v) {
    this.updater.enqueueForceUpdate(this, v, "forceUpdate");
  };
  function J() {
  }
  J.prototype = Ot.prototype;
  function K(v, G, ct) {
    this.props = v, this.context = G, this.refs = Bt, this.updater = ct || Et;
  }
  var Ct = K.prototype = new J();
  Ct.constructor = K, yt(Ct, Ot.prototype), Ct.isPureReactComponent = !0;
  var nt = Array.isArray;
  function ft() {
  }
  var st = { H: null, A: null, T: null, S: null }, Ut = Object.prototype.hasOwnProperty;
  function Vt(v, G, ct) {
    var gt = ct.ref;
    return {
      $$typeof: s,
      type: v,
      key: G,
      ref: gt !== void 0 ? gt : null,
      props: ct
    };
  }
  function kt(v, G) {
    return Vt(v.type, G, v.props);
  }
  function bt(v) {
    return typeof v == "object" && v !== null && v.$$typeof === s;
  }
  function W(v) {
    var G = { "=": "=0", ":": "=2" };
    return "$" + v.replace(/[=:]/g, function(ct) {
      return G[ct];
    });
  }
  var ae = /\/+/g;
  function dt(v, G) {
    return typeof v == "object" && v !== null && v.key != null ? W("" + v.key) : G.toString(36);
  }
  function L(v) {
    switch (v.status) {
      case "fulfilled":
        return v.value;
      case "rejected":
        throw v.reason;
      default:
        switch (typeof v.status == "string" ? v.then(ft, ft) : (v.status = "pending", v.then(
          function(G) {
            v.status === "pending" && (v.status = "fulfilled", v.value = G);
          },
          function(G) {
            v.status === "pending" && (v.status = "rejected", v.reason = G);
          }
        )), v.status) {
          case "fulfilled":
            return v.value;
          case "rejected":
            throw v.reason;
        }
    }
    throw v;
  }
  function F(v, G, ct, gt, At) {
    var qt = typeof v;
    (qt === "undefined" || qt === "boolean") && (v = null);
    var Xt = !1;
    if (v === null) Xt = !0;
    else
      switch (qt) {
        case "bigint":
        case "string":
        case "number":
          Xt = !0;
          break;
        case "object":
          switch (v.$$typeof) {
            case s:
            case o:
              Xt = !0;
              break;
            case R:
              return Xt = v._init, F(
                Xt(v._payload),
                G,
                ct,
                gt,
                At
              );
          }
      }
    if (Xt)
      return At = At(v), Xt = gt === "" ? "." + dt(v, 0) : gt, nt(At) ? (ct = "", Xt != null && (ct = Xt.replace(ae, "$&/") + "/"), F(At, G, ct, "", function(Hl) {
        return Hl;
      })) : At != null && (bt(At) && (At = kt(
        At,
        ct + (At.key == null || v && v.key === At.key ? "" : ("" + At.key).replace(
          ae,
          "$&/"
        ) + "/") + Xt
      )), G.push(At)), 1;
    Xt = 0;
    var ut = gt === "" ? "." : gt + ":";
    if (nt(v))
      for (var at = 0; at < v.length; at++)
        gt = v[at], qt = ut + dt(gt, at), Xt += F(
          gt,
          G,
          ct,
          qt,
          At
        );
    else if (at = vt(v), typeof at == "function")
      for (v = at.call(v), at = 0; !(gt = v.next()).done; )
        gt = gt.value, qt = ut + dt(gt, at++), Xt += F(
          gt,
          G,
          ct,
          qt,
          At
        );
    else if (qt === "object") {
      if (typeof v.then == "function")
        return F(
          L(v),
          G,
          ct,
          gt,
          At
        );
      throw G = String(v), Error(
        "Objects are not valid as a React child (found: " + (G === "[object Object]" ? "object with keys {" + Object.keys(v).join(", ") + "}" : G) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Xt;
  }
  function X(v, G, ct) {
    if (v == null) return v;
    var gt = [], At = 0;
    return F(v, gt, "", "", function(qt) {
      return G.call(ct, qt, At++);
    }), gt;
  }
  function rt(v) {
    if (v._status === -1) {
      var G = v._result, ct = G();
      ct.then(
        function(gt) {
          (v._status === 0 || v._status === -1) && (v._status = 1, v._result = gt, ct.status === void 0 && (ct.status = "fulfilled", ct.value = gt));
        },
        function(gt) {
          (v._status === 0 || v._status === -1) && (v._status = 2, v._result = gt, ct.status === void 0 && (ct.status = "rejected", ct.reason = gt));
        }
      ), v._status === -1 && (v._status = 0, v._result = ct);
    }
    if (v._status === 1) return v._result.default;
    throw v._result;
  }
  var ht = typeof reportError == "function" ? reportError : function(v) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var G = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof v == "object" && v !== null && typeof v.message == "string" ? String(v.message) : String(v),
        error: v
      });
      if (!window.dispatchEvent(G)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", v);
      return;
    }
    console.error(v);
  };
  function be(v) {
    var G = st.T, ct = {};
    ct.types = G !== null ? G.types : null, st.T = ct;
    try {
      var gt = v(), At = st.S;
      At !== null && At(ct, gt), typeof gt == "object" && gt !== null && typeof gt.then == "function" && gt.then(ft, ht);
    } catch (qt) {
      ht(qt);
    } finally {
      G !== null && ct.types !== null && (G.types = ct.types), st.T = G;
    }
  }
  function ve(v) {
    var G = st.T;
    if (G !== null) {
      var ct = G.types;
      ct === null ? G.types = [v] : ct.indexOf(v) === -1 && ct.push(v);
    } else be(ve.bind(null, v));
  }
  var Ye = {
    map: X,
    forEach: function(v, G, ct) {
      X(
        v,
        function() {
          G.apply(this, arguments);
        },
        ct
      );
    },
    count: function(v) {
      var G = 0;
      return X(v, function() {
        G++;
      }), G;
    },
    toArray: function(v) {
      return X(v, function(G) {
        return G;
      }) || [];
    },
    only: function(v) {
      if (!bt(v))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return v;
    }
  };
  return Dt.Activity = g, Dt.Children = Ye, Dt.Component = Ot, Dt.Fragment = T, Dt.Profiler = M, Dt.PureComponent = K, Dt.StrictMode = d, Dt.Suspense = Z, Dt.ViewTransition = B, Dt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = st, Dt.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(v) {
      return st.H.useMemoCache(v);
    }
  }, Dt.addTransitionType = ve, Dt.cache = function(v) {
    return function() {
      return v.apply(null, arguments);
    };
  }, Dt.cacheSignal = function() {
    return null;
  }, Dt.cloneElement = function(v, G, ct) {
    if (v == null)
      throw Error(
        "The argument must be a React element, but you passed " + v + "."
      );
    var gt = yt({}, v.props), At = v.key;
    if (G != null)
      for (qt in G.key !== void 0 && (At = "" + G.key), G)
        !Ut.call(G, qt) || qt === "key" || qt === "__self" || qt === "__source" || qt === "ref" && G.ref === void 0 || (gt[qt] = G[qt]);
    var qt = arguments.length - 2;
    if (qt === 1) gt.children = ct;
    else if (1 < qt) {
      for (var Xt = Array(qt), ut = 0; ut < qt; ut++)
        Xt[ut] = arguments[ut + 2];
      gt.children = Xt;
    }
    return Vt(v.type, At, gt);
  }, Dt.createContext = function(v) {
    return v = {
      $$typeof: V,
      _currentValue: v,
      _currentValue2: v,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, v.Provider = v, v.Consumer = {
      $$typeof: _,
      _context: v
    }, v;
  }, Dt.createElement = function(v, G, ct) {
    var gt, At = {}, qt = null;
    if (G != null)
      for (gt in G.key !== void 0 && (qt = "" + G.key), G)
        Ut.call(G, gt) && gt !== "key" && gt !== "__self" && gt !== "__source" && (At[gt] = G[gt]);
    var Xt = arguments.length - 2;
    if (Xt === 1) At.children = ct;
    else if (1 < Xt) {
      for (var ut = Array(Xt), at = 0; at < Xt; at++)
        ut[at] = arguments[at + 2];
      At.children = ut;
    }
    if (v && v.defaultProps)
      for (gt in Xt = v.defaultProps, Xt)
        At[gt] === void 0 && (At[gt] = Xt[gt]);
    return Vt(v, qt, At);
  }, Dt.createRef = function() {
    return { current: null };
  }, Dt.forwardRef = function(v) {
    return { $$typeof: q, render: v };
  }, Dt.isValidElement = bt, Dt.lazy = function(v) {
    return {
      $$typeof: R,
      _payload: { _status: -1, _result: v },
      _init: rt
    };
  }, Dt.memo = function(v, G) {
    return {
      $$typeof: Q,
      type: v,
      compare: G === void 0 ? null : G
    };
  }, Dt.startTransition = be, Dt.unstable_useCacheRefresh = function() {
    return st.H.useCacheRefresh();
  }, Dt.use = function(v) {
    return st.H.use(v);
  }, Dt.useActionState = function(v, G, ct) {
    return st.H.useActionState(v, G, ct);
  }, Dt.useCallback = function(v, G) {
    return st.H.useCallback(v, G);
  }, Dt.useContext = function(v) {
    return st.H.useContext(v);
  }, Dt.useDebugValue = function() {
  }, Dt.useDeferredValue = function(v, G) {
    return st.H.useDeferredValue(v, G);
  }, Dt.useEffect = function(v, G) {
    return st.H.useEffect(v, G);
  }, Dt.useEffectEvent = function(v) {
    return st.H.useEffectEvent(v);
  }, Dt.useId = function() {
    return st.H.useId();
  }, Dt.useImperativeHandle = function(v, G, ct) {
    return st.H.useImperativeHandle(v, G, ct);
  }, Dt.useInsertionEffect = function(v, G) {
    return st.H.useInsertionEffect(v, G);
  }, Dt.useLayoutEffect = function(v, G) {
    return st.H.useLayoutEffect(v, G);
  }, Dt.useMemo = function(v, G) {
    return st.H.useMemo(v, G);
  }, Dt.useOptimistic = function(v, G) {
    return st.H.useOptimistic(v, G);
  }, Dt.useReducer = function(v, G, ct) {
    return st.H.useReducer(v, G, ct);
  }, Dt.useRef = function(v) {
    return st.H.useRef(v);
  }, Dt.useState = function(v) {
    return st.H.useState(v);
  }, Dt.useSyncExternalStore = function(v, G, ct) {
    return st.H.useSyncExternalStore(
      v,
      G,
      ct
    );
  }, Dt.useTransition = function() {
    return st.H.useTransition();
  }, Dt.version = "19.3.1", Dt;
}
var dm;
function dr() {
  return dm || (dm = 1, er.exports = b1()), er.exports;
}
var lr = { exports: {} }, Ul = {};
var hm;
function p1() {
  if (hm) return Ul;
  hm = 1;
  var s = dr();
  function o(R) {
    var g = "https://react.dev/errors/" + R;
    if (1 < arguments.length) {
      g += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var B = 2; B < arguments.length; B++)
        g += "&args[]=" + encodeURIComponent(arguments[B]);
    }
    return "Minified React error #" + R + "; visit " + g + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function T() {
  }
  var d = {
    d: {
      f: T,
      r: function() {
        throw Error(o(522));
      },
      D: T,
      C: T,
      L: T,
      m: T,
      X: T,
      S: T,
      M: T
    },
    p: 0,
    findDOMNode: null
  }, M = /* @__PURE__ */ Symbol.for("react.portal"), _ = /* @__PURE__ */ Symbol.for("react.recoverable"), V = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function q(R, g, B) {
    var $ = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: M,
      key: $ == null ? null : $ === V ? V : "" + $,
      children: R,
      containerInfo: g,
      implementation: B
    };
  }
  var Z = s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function Q(R, g) {
    if (R === "font") return "";
    if (typeof g == "string")
      return g === "use-credentials" ? g : "";
  }
  return Ul.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = d, Ul.browser = function(R) {
    return { $$typeof: _, _reason: R };
  }, Ul.createPortal = function(R, g) {
    var B = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!g || g.nodeType !== 1 && g.nodeType !== 9 && g.nodeType !== 11)
      throw Error(o(299));
    return q(R, g, null, B);
  }, Ul.flushSync = function(R) {
    var g = Z.T, B = d.p;
    try {
      if (Z.T = null, d.p = 2, R) return R();
    } finally {
      Z.T = g, d.p = B, d.d.f();
    }
  }, Ul.preconnect = function(R, g) {
    typeof R == "string" && (g ? (g = g.crossOrigin, g = typeof g == "string" ? g === "use-credentials" ? g : "" : void 0) : g = null, d.d.C(R, g));
  }, Ul.prefetchDNS = function(R) {
    typeof R == "string" && d.d.D(R);
  }, Ul.preinit = function(R, g) {
    if (typeof R == "string" && g && typeof g.as == "string") {
      var B = g.as, $ = Q(B, g.crossOrigin), vt = typeof g.integrity == "string" ? g.integrity : void 0, Et = typeof g.fetchPriority == "string" ? g.fetchPriority : void 0;
      B === "style" ? d.d.S(
        R,
        typeof g.precedence == "string" ? g.precedence : void 0,
        {
          crossOrigin: $,
          integrity: vt,
          fetchPriority: Et
        }
      ) : B === "script" && d.d.X(R, {
        crossOrigin: $,
        integrity: vt,
        fetchPriority: Et,
        nonce: typeof g.nonce == "string" ? g.nonce : void 0
      });
    }
  }, Ul.preinitModule = function(R, g) {
    if (typeof R == "string")
      if (typeof g == "object" && g !== null) {
        if (g.as == null || g.as === "script") {
          var B = Q(
            g.as,
            g.crossOrigin
          );
          d.d.M(R, {
            crossOrigin: B,
            integrity: typeof g.integrity == "string" ? g.integrity : void 0,
            nonce: typeof g.nonce == "string" ? g.nonce : void 0,
            fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0
          });
        }
      } else g == null && d.d.M(R);
  }, Ul.preload = function(R, g) {
    if (typeof R == "string" && typeof g == "object" && g !== null && typeof g.as == "string") {
      var B = g.as, $ = Q(B, g.crossOrigin);
      d.d.L(R, B, {
        crossOrigin: $,
        integrity: typeof g.integrity == "string" ? g.integrity : void 0,
        nonce: typeof g.nonce == "string" ? g.nonce : void 0,
        type: typeof g.type == "string" ? g.type : void 0,
        fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0,
        referrerPolicy: typeof g.referrerPolicy == "string" ? g.referrerPolicy : void 0,
        imageSrcSet: typeof g.imageSrcSet == "string" ? g.imageSrcSet : void 0,
        imageSizes: typeof g.imageSizes == "string" ? g.imageSizes : void 0,
        media: typeof g.media == "string" ? g.media : void 0
      });
    }
  }, Ul.preloadModule = function(R, g) {
    if (typeof R == "string")
      if (g) {
        var B = Q(g.as, g.crossOrigin);
        d.d.m(R, {
          as: typeof g.as == "string" && g.as !== "script" ? g.as : void 0,
          crossOrigin: B,
          integrity: typeof g.integrity == "string" ? g.integrity : void 0,
          nonce: typeof g.nonce == "string" ? g.nonce : void 0,
          fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0
        });
      } else d.d.m(R);
  }, Ul.requestFormReset = function(R) {
    d.d.r(R);
  }, Ul.unstable_batchedUpdates = function(R, g) {
    return R(g);
  }, Ul.useFormState = function(R, g, B) {
    return Z.H.useFormState(R, g, B);
  }, Ul.useFormStatus = function() {
    return Z.H.useHostTransitionStatus();
  }, Ul.version = "19.3.1", Ul;
}
var mm;
function Hm() {
  if (mm) return lr.exports;
  mm = 1;
  function s() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (o) {
        console.error(o);
      }
  }
  return s(), lr.exports = p1(), lr.exports;
}
var gm;
function S1() {
  if (gm) return ho;
  gm = 1;
  var s = y1(), o = dr(), T = Hm();
  function d(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        e += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function M(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function _(t) {
    for (var e = t, l = e; l && !l.alternate; )
      e = l, (e.flags & 4098) !== 0 && (t = e.return), l = e.return;
    for (; e.return; ) e = e.return;
    return e.tag === 3 ? t : null;
  }
  function V(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function q(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function Z(t) {
    if (_(t) !== t)
      throw Error(d(188));
  }
  function Q(t) {
    var e = t.alternate;
    if (!e) {
      if (e = _(t), e === null) throw Error(d(188));
      return e !== t ? null : t;
    }
    for (var l = t, a = e; ; ) {
      var n = l.return;
      if (n === null) break;
      var u = n.alternate;
      if (u === null) {
        if (a = n.return, a !== null) {
          l = a;
          continue;
        }
        break;
      }
      if (n.child === u.child) {
        for (u = n.child; u; ) {
          if (u === l) return Z(n), t;
          if (u === a) return Z(n), e;
          u = u.sibling;
        }
        throw Error(d(188));
      }
      if (l.return !== a.return) l = n, a = u;
      else {
        for (var i = !1, c = n.child; c; ) {
          if (c === l) {
            i = !0, l = n, a = u;
            break;
          }
          if (c === a) {
            i = !0, a = n, l = u;
            break;
          }
          c = c.sibling;
        }
        if (!i) {
          for (c = u.child; c; ) {
            if (c === l) {
              i = !0, l = u, a = n;
              break;
            }
            if (c === a) {
              i = !0, a = u, l = n;
              break;
            }
            c = c.sibling;
          }
          if (!i) throw Error(d(189));
        }
      }
      if (l.alternate !== a) throw Error(d(190));
    }
    if (l.tag !== 3) throw Error(d(188));
    return l.stateNode.current === l ? t : e;
  }
  function R(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null; ) {
      if (e = R(t), e !== null) return e;
      t = t.sibling;
    }
    return null;
  }
  function g(t, e, l, a, n, u) {
    for (; t !== null; ) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && l(t, a, n, u) || (t.tag !== 22 || t.memoizedState === null) && (e || t.tag !== 5 && t.tag !== 27) && g(
        t.child,
        e,
        l,
        a,
        n,
        u
      ))
        return !0;
      t = t.sibling;
    }
    return !1;
  }
  function B(t) {
    for (t = t.return; t !== null; ) {
      if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
      t = t.return;
    }
    return null;
  }
  function $(t) {
    var e = !1;
    for (t = t.return; t !== null && (t.tag === 4 && (e = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27)); )
      t = t.return;
    return e;
  }
  function vt(t) {
    var e = [null, null], l = B(t);
    return l === null || Et(
      e,
      t,
      l.child,
      { foundSelf: !1 }
    ), e;
  }
  function Et(t, e, l, a) {
    for (; l !== null; ) {
      if (l === e) a.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (a.foundSelf) return t[1] = l, !0;
        t[0] = l;
      } else if ((l.tag !== 22 || l.memoizedState === null) && Et(
        t,
        e,
        l.child,
        a
      ))
        return !0;
      l = l.sibling;
    }
    return !1;
  }
  function yt(t) {
    switch (t.tag) {
      case 5:
      case 27:
      case 6:
        return t.stateNode;
      case 3:
        return t.stateNode.containerInfo;
      default:
        throw Error(d(559));
    }
  }
  var Bt = null, Ot = null;
  function J(t, e, l) {
    return t === l ? !0 : t === e ? (Bt = t, !0) : !1;
  }
  function K(t, e, l) {
    return t === l ? (Ot = t, !1) : t === e ? (Ot !== null && (Bt = t), !0) : !1;
  }
  function Ct(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function nt(t, e, l) {
    for (var a = 0, n = t; n; n = l(n)) a++;
    n = 0;
    for (var u = e; u; u = l(u)) n++;
    for (; 0 < a - n; ) t = l(t), a--;
    for (; 0 < n - a; ) e = l(e), n--;
    for (; a--; ) {
      if (t === e || e !== null && t === e.alternate)
        return t;
      t = l(t), e = l(e);
    }
    return null;
  }
  var ft = Object.assign, st = /* @__PURE__ */ Symbol.for("react.element"), Ut = /* @__PURE__ */ Symbol.for("react.transitional.element"), Vt = /* @__PURE__ */ Symbol.for("react.portal"), kt = /* @__PURE__ */ Symbol.for("react.fragment"), bt = /* @__PURE__ */ Symbol.for("react.strict_mode"), W = /* @__PURE__ */ Symbol.for("react.profiler"), ae = /* @__PURE__ */ Symbol.for("react.consumer"), dt = /* @__PURE__ */ Symbol.for("react.context"), L = /* @__PURE__ */ Symbol.for("react.forward_ref"), F = /* @__PURE__ */ Symbol.for("react.suspense"), X = /* @__PURE__ */ Symbol.for("react.suspense_list"), rt = /* @__PURE__ */ Symbol.for("react.memo"), ht = /* @__PURE__ */ Symbol.for("react.lazy"), be = /* @__PURE__ */ Symbol.for("react.activity"), ve = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), Ye = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), v = /* @__PURE__ */ Symbol.for("react.view_transition"), G = /* @__PURE__ */ Symbol.for("react.recoverable"), ct = Symbol.iterator;
  function gt(t) {
    return t === null || typeof t != "object" ? null : (t = ct && t[ct] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var At = /* @__PURE__ */ Symbol.for("react.client.reference");
  function qt(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === At ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case kt:
        return "Fragment";
      case W:
        return "Profiler";
      case bt:
        return "StrictMode";
      case F:
        return "Suspense";
      case X:
        return "SuspenseList";
      case be:
        return "Activity";
      case v:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case Vt:
          return "Portal";
        case dt:
          return t.displayName || "Context";
        case ae:
          return (t._context.displayName || "Context") + ".Consumer";
        case L:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case rt:
          return e = t.displayName || null, e !== null ? e : qt(t.type) || "Memo";
        case ht:
          e = t._payload, t = t._init;
          try {
            return qt(t(e));
          } catch {
          }
      }
    return null;
  }
  var Xt = Array.isArray, ut = o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, at = T.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Hl = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, k = [], Wl = -1;
  function ne(t) {
    return { current: t };
  }
  function te(t) {
    0 > Wl || (t.current = k[Wl], k[Wl] = null, Wl--);
  }
  function Zt(t, e) {
    Wl++, k[Wl] = t.current, t.current = e;
  }
  var j = ne(null), ee = ne(null), $l = ne(null), bn = ne(null);
  function fl(t, e) {
    switch (Zt($l, e), Zt(ee, t), Zt(j, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? v0(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = v0(e), t = y0(e, t);
        else
          switch (t) {
            case "svg":
              t = 1;
              break;
            case "math":
              t = 2;
              break;
            default:
              t = 0;
          }
    }
    te(j), Zt(j, t);
  }
  function Il() {
    te(j), te(ee), te($l);
  }
  function Pl(t) {
    var e = t.memoizedState;
    e !== null && (pi._currentValue = e.memoizedState, Zt(bn, t)), e = j.current;
    var l = y0(e, t.type);
    e !== l && (Zt(ee, t), Zt(j, l));
  }
  function Ea(t) {
    ee.current === t && (te(j), te(ee)), bn.current === t && (te(bn), pi._currentValue = Hl);
  }
  var ia, tn;
  function sl(t) {
    if (ia === void 0)
      try {
        throw Error();
      } catch (l) {
        var e = l.stack.trim().match(/\n( *(at )?)/);
        ia = e && e[1] || "", tn = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + ia + t + tn;
  }
  var La = !1;
  function le(t, e) {
    if (!t || La) return "";
    La = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (e) {
              var U = function() {
                throw Error();
              };
              if (Object.defineProperty(U.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(U, []);
                } catch (P) {
                  var b = P;
                }
                Reflect.construct(t, [], U);
              } else {
                try {
                  U.call();
                } catch (P) {
                  b = P;
                }
                U = !1;
                try {
                  var w = Object.getOwnPropertyDescriptor(
                    t.prototype,
                    "props"
                  );
                  Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), U = !0, new t();
                } finally {
                  U && (w !== void 0 ? Object.defineProperty(t.prototype, "props", w) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (P) {
                b = P;
              }
              (U = t()) && typeof U.catch == "function" && U.catch(function() {
              });
            }
          } catch (P) {
            if (P && b && typeof P.stack == "string")
              return [P.stack, b.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var n = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      n && n.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var u = a.DetermineComponentFrameRoot(), i = u[0], c = u[1];
      if (i && c) {
        var h = i.split(`
`), x = c.split(`
`);
        for (n = a = 0; a < h.length && !h[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; n < x.length && !x[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (a === h.length || n === x.length)
          for (a = h.length - 1, n = x.length - 1; 1 <= a && 0 <= n && h[a] !== x[n]; )
            n--;
        for (; 1 <= a && 0 <= n; a--, n--)
          if (h[a] !== x[n]) {
            if (a !== 1 || n !== 1)
              do
                if (a--, n--, 0 > n || h[a] !== x[n]) {
                  var A = `
` + h[a].replace(" at new ", " at ");
                  return t.displayName && A.includes("<anonymous>") && (A = A.replace("<anonymous>", t.displayName)), A;
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      La = !1, Error.prepareStackTrace = l;
    }
    return (l = t ? t.displayName || t.name : "") ? sl(l) : "";
  }
  function Me(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return sl(t.type);
      case 16:
        return sl("Lazy");
      case 13:
        return t.child !== e && e !== null ? sl("Suspense Fallback") : sl("Suspense");
      case 19:
        return sl("SuspenseList");
      case 0:
      case 15:
        return le(t.type, !1);
      case 11:
        return le(t.type.render, !1);
      case 1:
        return le(t.type, !0);
      case 31:
        return sl("Activity");
      case 30:
        return sl("ViewTransition");
      default:
        return "";
    }
  }
  function Ce(t) {
    try {
      var e = "", l = null;
      do
        e += Me(t, l), l = t, t = t.return;
      while (t);
      return e;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var jl = Object.prototype.hasOwnProperty, tl = s.unstable_scheduleCallback, pn = s.unstable_cancelCallback, du = s.unstable_shouldYield, Xu = s.unstable_requestPaint, rl = s.unstable_now, pe = s.unstable_getCurrentPriorityLevel, Ql = s.unstable_ImmediatePriority, el = s.unstable_UserBlockingPriority, wa = s.unstable_NormalPriority, Yu = s.unstable_LowPriority, en = s.unstable_IdlePriority, Vl = s.log, hu = s.unstable_setDisableYieldValue, We = null, dl = null;
  function oa(t) {
    if (typeof Vl == "function" && hu(t), dl && typeof dl.setStrictMode == "function")
      try {
        dl.setStrictMode(We, t);
      } catch {
      }
  }
  var hl = Math.clz32 ? Math.clz32 : Ml, mu = Math.log, Gt = Math.LN2;
  function Ml(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (mu(t) / Gt | 0) | 0;
  }
  var De = 256, fe = 262144, Ke = 4194304;
  function qe(t) {
    var e = t & 42;
    if (e !== 0) return e;
    switch (t & -t) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return t & -t;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return t & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return t;
    }
  }
  function Re(t, e, l) {
    var a = t.pendingLanes;
    if (a === 0) return 0;
    var n = 0, u = t.suspendedLanes, i = t.pingedLanes;
    t = t.warmLanes;
    var c = a & 134217727;
    return c !== 0 ? (a = c & ~u, a !== 0 ? n = qe(a) : (i &= c, i !== 0 ? n = qe(i) : l || (l = c & ~t, l !== 0 && (n = qe(l))))) : (c = a & ~u, c !== 0 ? n = qe(c) : i !== 0 ? n = qe(i) : l || (l = a & ~t, l !== 0 && (n = qe(l)))), n === 0 ? 0 : e !== 0 && e !== n && (e & u) === 0 && (u = n & -n, l = e & -e, u >= l || u === 32 && (l & 4194048) !== 0) ? e : n;
  }
  function Zl(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function ca(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var l = t.entangledLanes;
    if (l !== 0)
      for (t = t.entanglements, l &= e; 0 < l; ) {
        var a = 31 - hl(l), n = 1 << a;
        e |= t[a], l &= ~n;
      }
    return e;
  }
  function Xn(t, e) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return e + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Sn() {
    var t = Ke;
    return Ke <<= 1, (Ke & 62914560) === 0 && (Ke = 4194304), t;
  }
  function ll(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e;
  }
  function ml(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function Xa(t, e, l, a, n, u) {
    var i = t.pendingLanes;
    t.pendingLanes = l, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= l, t.entangledLanes &= l, t.errorRecoveryDisabledLanes &= l, t.shellSuspendCounter = 0;
    var c = t.entanglements, h = t.expirationTimes, x = t.hiddenUpdates;
    for (l = i & ~l; 0 < l; ) {
      var A = 31 - hl(l), U = 1 << A;
      c[A] = 0, h[A] = -1;
      var b = x[A];
      if (b !== null)
        for (x[A] = null, A = 0; A < b.length; A++) {
          var w = b[A];
          w !== null && (w.lane &= -536870913);
        }
      l &= ~U;
    }
    a !== 0 && xn(t, a, 0), u !== 0 && n === 0 && t.tag !== 0 && (t.suspendedLanes |= u & ~(i & ~e));
  }
  function xn(t, e, l) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var a = 31 - hl(e);
    t.entangledLanes |= e, t.entanglements[a] = t.entanglements[a] | 1073741824 | l & 261930;
  }
  function Tn(t, e) {
    var l = t.entangledLanes |= e;
    for (t = t.entanglements; l; ) {
      var a = 31 - hl(l), n = 1 << a;
      n & e | t[a] & e && (t[a] |= e), l &= ~n;
    }
  }
  function Ee(t, e) {
    var l = e & -e;
    return l = (l & 42) !== 0 ? 1 : pl(l), (l & (t.suspendedLanes | e)) !== 0 ? 0 : l;
  }
  function pl(t) {
    switch (t) {
      case 2:
        t = 1;
        break;
      case 8:
        t = 4;
        break;
      case 32:
        t = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        t = 128;
        break;
      case 268435456:
        t = 134217728;
        break;
      default:
        t = 0;
    }
    return t;
  }
  function Ya(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function qa() {
    var t = at.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : tm(t.type));
  }
  function El(t, e) {
    var l = at.p;
    try {
      return at.p = t, e();
    } finally {
      at.p = l;
    }
  }
  var wl = Math.random().toString(36).slice(2), Oe = "__reactFiber$" + wl, gl = "__reactProps$" + wl, fa = "__reactContainer$" + wl, Ga = "__reactEvents$" + wl, ja = "__reactListeners$" + wl, gu = "__reactHandles$" + wl, se = "__reactResources$" + wl, sa = "__reactMarker$" + wl, Se = "__reactLoad$" + wl;
  function Ge(t) {
    delete t[Oe], delete t[gl], delete t[ja], delete t[gu];
  }
  function vl(t) {
    var e;
    if (e = t[Oe]) return e;
    for (var l = t.parentNode; l; ) {
      if (e = l[fa] || l[Oe]) {
        if (l = e.alternate, e.child !== null || l !== null && l.child !== null)
          for (t = B0(t); t !== null; ) {
            if (l = t[Oe]) return l;
            t = B0(t);
          }
        return e;
      }
      t = l, l = t.parentNode;
    }
    return null;
  }
  function je(t) {
    if (t = t[Oe] || t[fa]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function Qa(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(d(33));
  }
  function ra(t) {
    var e = t[se];
    return e || (e = t[se] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function Be(t) {
    t[sa] = !0;
  }
  function Mn(t) {
    t[Se] = void 0;
  }
  var Va = /* @__PURE__ */ new Set(), f = {};
  function r(t, e) {
    p(t, e), p(t + "Capture", e);
  }
  function p(t, e) {
    for (f[t] = e, t = 0; t < e.length; t++)
      Va.add(e[t]);
  }
  var z = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), H = {}, N = {};
  function m(t) {
    return jl.call(N, t) ? !0 : jl.call(H, t) ? !1 : z.test(t) ? N[t] = !0 : (H[t] = !0, !1);
  }
  var O = !1;
  function tt() {
    var t = O;
    return O = !1, t;
  }
  function it(t, e, l) {
    if (m(e))
      if (l === null) t.removeAttribute(e);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(e);
            return;
          case "boolean":
            var a = e.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              t.removeAttribute(e);
              return;
            }
        }
        t.setAttribute(e, l);
      }
  }
  function Mt(t, e, l) {
    if (l === null) t.removeAttribute(e);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return;
      }
      t.setAttribute(e, l);
    }
  }
  function I(t, e, l, a) {
    if (a === null) t.removeAttribute(l);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(l);
          return;
      }
      t.setAttributeNS(e, l, a);
    }
  }
  function C(t) {
    switch (typeof t) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function et(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function lt(t, e, l) {
    var a = Object.getOwnPropertyDescriptor(
      t.constructor.prototype,
      e
    );
    if (!t.hasOwnProperty(e) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var n = a.get, u = a.set;
      return Object.defineProperty(t, e, {
        configurable: !0,
        get: function() {
          return n.call(this);
        },
        set: function(i) {
          l = "" + i, u.call(this, i);
        }
      }), Object.defineProperty(t, e, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return l;
        },
        setValue: function(i) {
          l = "" + i;
        },
        stopTracking: function() {
          t._valueTracker = null, delete t[e];
        }
      };
    }
  }
  function xt(t) {
    if (!t._valueTracker) {
      var e = et(t) ? "checked" : "value";
      t._valueTracker = lt(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function jt(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var l = e.getValue(), a = "";
    return t && (a = et(t) ? t.checked ? "true" : "false" : t.value), t = a, t !== l ? (e.setValue(t), !0) : !1;
  }
  var Yt = /[\n"\\]/g;
  function wt(t) {
    return t.replace(
      Yt,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Kt(t, e, l, a, n, u, i, c) {
    t.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? t.type = i : t.removeAttribute("type"), e != null ? i === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + C(e)) : t.value !== "" + C(e) && (t.value = "" + C(e)) : i !== "submit" && i !== "reset" || t.removeAttribute("value"), e != null ? i === "number" && t.value == e ? Tt(t, C(t.value)) : Tt(t, C(e)) : l != null ? Tt(t, C(l)) : a != null && t.removeAttribute("value"), n == null && u != null && (t.defaultChecked = !!u), n != null && (t.checked = n && typeof n != "function" && typeof n != "symbol"), c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? t.name = "" + C(c) : t.removeAttribute("name");
  }
  function ue(t, e, l, a, n, u, i, c) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (t.type = u), e != null || l != null) {
      if (!(u !== "submit" && u !== "reset" || e != null)) {
        xt(t);
        return;
      }
      l = l != null ? "" + C(l) : "", e = e != null ? "" + C(e) : l, c || e === t.value || (t.value = e), t.defaultValue = e;
    }
    a = a ?? n, a = typeof a != "function" && typeof a != "symbol" && !!a, t.checked = c ? t.checked : !!a, t.defaultChecked = !!a, i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (t.name = i), xt(t);
  }
  function Tt(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e);
  }
  function Nt(t, e, l, a) {
    if (t = t.options, e) {
      e = {};
      for (var n = 0; n < l.length; n++)
        e["$" + l[n]] = !0;
      for (l = 0; l < t.length; l++)
        n = e.hasOwnProperty("$" + t[l].value), t[l].selected !== n && (t[l].selected = n), n && a && (t[l].defaultSelected = !0);
    } else {
      for (l = "" + C(l), e = null, n = 0; n < t.length; n++) {
        if (t[n].value === l) {
          t[n].selected = !0, a && (t[n].defaultSelected = !0);
          return;
        }
        e !== null || t[n].disabled || (e = t[n]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function pt(t, e, l) {
    if (e != null && (e = "" + C(e), e !== t.value && (t.value = e), l == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + C(l) : "";
  }
  function re(t, e, l, a) {
    if (e == null) {
      if (a != null) {
        if (l != null) throw Error(d(92));
        if (Xt(a)) {
          if (1 < a.length) throw Error(d(93));
          a = a[0];
        }
        l = a;
      }
      l == null && (l = ""), e = l;
    }
    l = C(e), t.defaultValue = l, a = t.textContent, a === l && a !== "" && a !== null && (t.value = a), xt(t);
  }
  function Ne(t, e) {
    if (e) {
      var l = t.firstChild;
      if (l && l === t.lastChild && l.nodeType === 3) {
        l.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var al = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function $e(t, e, l) {
    var a = e.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? a ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : a ? t.setProperty(e, l) : typeof l != "number" || l === 0 || al.has(e) ? e === "float" ? t.cssFloat = l : t[e] = ("" + l).trim() : t[e] = l + "px";
  }
  function zt(t, e, l) {
    if (e != null && typeof e != "object")
      throw Error(d(62));
    if (t = t.style, l != null) {
      for (var a in l)
        !l.hasOwnProperty(a) || e != null && e.hasOwnProperty(a) || (a.indexOf("--") === 0 ? t.setProperty(a, "") : a === "float" ? t.cssFloat = "" : t[a] = "", O = !0);
      for (var n in e)
        a = e[n], e.hasOwnProperty(n) && l[n] !== a && ($e(t, n, a), O = !0);
    } else
      for (var u in e)
        e.hasOwnProperty(u) && $e(t, u, e[u]);
  }
  function xe(t) {
    if (t.indexOf("-") === -1) return !1;
    switch (t) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var da = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["maskType", "mask-type"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), we = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function zl(t) {
    return we.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function Je() {
  }
  var Ll = null;
  function Za(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Xl = null, za = null;
  function Ue(t) {
    var e = je(t);
    if (e && (t = e.stateNode)) {
      var l = t[gl] || null;
      t: switch (t = e.stateNode, e.type) {
        case "input":
          if (Kt(
            t,
            l.value,
            l.defaultValue,
            l.defaultValue,
            l.checked,
            l.defaultChecked,
            l.type,
            l.name
          ), e = l.name, l.type === "radio" && e != null) {
            for (l = t; l.parentNode; ) l = l.parentNode;
            for (l = l.querySelectorAll(
              'input[name="' + wt(
                "" + e
              ) + '"][type="radio"]'
            ), e = 0; e < l.length; e++) {
              var a = l[e];
              if (a !== t && a.form === t.form) {
                var n = a[gl] || null;
                if (!n) throw Error(d(90));
                Kt(
                  a,
                  n.value,
                  n.defaultValue,
                  n.defaultValue,
                  n.checked,
                  n.defaultChecked,
                  n.type,
                  n.name
                );
              }
            }
            for (e = 0; e < l.length; e++)
              a = l[e], a.form === t.form && jt(a);
          }
          break t;
        case "textarea":
          pt(t, l.value, l.defaultValue);
          break t;
        case "select":
          e = l.value, e != null && Nt(t, !!l.multiple, e, !1);
      }
    }
  }
  var Al = !1;
  function Qe(t, e, l) {
    if (Al) return t(e, l);
    Al = !0;
    try {
      var a = t(e);
      return a;
    } finally {
      if (Al = !1, (Xl !== null || za !== null) && (gc(), Xl && (e = Xl, t = za, za = Xl = null, Ue(e), t)))
        for (e = 0; e < t.length; e++) Ue(t[e]);
    }
  }
  function ie(t, e) {
    var l = t.stateNode;
    if (l === null) return null;
    var a = l[gl] || null;
    if (a === null) return null;
    l = a[e];
    t: switch (e) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (a = !a.disabled) || (t = t.type, a = !(t === "button" || t === "input" || t === "select" || t === "textarea")), t = !a;
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (l && typeof l != "function")
      throw Error(
        d(231, e, typeof l)
      );
    return l;
  }
  var Rl = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), ln = !1;
  if (Rl)
    try {
      var Ka = {};
      Object.defineProperty(Ka, "passive", {
        get: function() {
          ln = !0;
        }
      }), window.addEventListener("test", Ka, Ka), window.removeEventListener("test", Ka, Ka);
    } catch {
      ln = !1;
    }
  var Ol = null, Aa = null, ta = null;
  function Ve() {
    if (ta) return ta;
    var t, e = Aa, l = e.length, a, n = "value" in Ol ? Ol.value : Ol.textContent, u = n.length;
    for (t = 0; t < l && e[t] === n[t]; t++) ;
    var i = l - t;
    for (a = 1; a <= i && e[l - a] === n[u - a]; a++) ;
    return ta = n.slice(t, 1 < a ? 1 - a : void 0);
  }
  function de(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function Ra() {
    return !0;
  }
  function Yn() {
    return !1;
  }
  function He(t) {
    function e(l, a, n, u, i) {
      this._reactName = l, this._targetInst = n, this.type = a, this.nativeEvent = u, this.target = i, this.currentTarget = null;
      for (var c in t)
        t.hasOwnProperty(c) && (l = t[c], this[c] = l ? l(u) : u[c]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Ra : Yn, this.isPropagationStopped = Yn, this;
    }
    return ft(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = Ra);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = Ra);
      },
      persist: function() {
      },
      isPersistent: Ra
    }), e;
  }
  var ha = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, vu = He(ha), Kl = ft({}, ha, { view: 0, detail: 0 }), bo = He(Kl), qu, yl, Y, Ie = ft({}, Kl, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: Xc,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== Y && (Y && t.type === "mousemove" ? (qu = t.screenX - Y.screenX, yl = t.screenY - Y.screenY) : yl = qu = 0, Y = t), qu);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : yl;
    }
  }), nl = He(Ie), Yl = ft({}, Ie, { dataTransfer: 0 }), ma = He(Yl), ga = ft({}, Kl, { relatedTarget: 0 }), _e = He(ga), po = ft({}, ha, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), So = He(po), zi = ft({}, ha, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), Km = He(zi), Jm = ft({}, ha, { data: 0 }), gr = He(Jm), Fm = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, km = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, Wm = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function $m(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = Wm[t]) ? !!e[t] : !1;
  }
  function Xc() {
    return $m;
  }
  var Im = ft({}, Kl, {
    key: function(t) {
      if (t.key) {
        var e = Fm[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = de(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? km[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Xc,
    charCode: function(t) {
      return t.type === "keypress" ? de(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? de(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), Pm = He(Im), tg = ft({}, Ie, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), vr = He(tg), eg = ft({}, ha, { submitter: 0 }), lg = He(eg), ag = ft({}, Kl, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Xc
  }), ng = He(ag), ug = ft({}, ha, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), ig = He(ug), og = ft({}, Ie, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), cg = He(og), fg = ft({}, ha, {
    newState: 0,
    oldState: 0,
    source: 0
  }), sg = He(fg), rg = [9, 13, 27, 32], Yc = Rl && "CompositionEvent" in window, Ai = null;
  Rl && "documentMode" in document && (Ai = document.documentMode);
  var dg = Rl && "TextEvent" in window && !Ai, yr = Rl && (!Yc || Ai && 8 < Ai && 11 >= Ai), br = " ", pr = !1;
  function Sr(t, e) {
    switch (t) {
      case "keyup":
        return rg.indexOf(e.keyCode) !== -1;
      case "keydown":
        return e.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function xr(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var Gu = !1;
  function hg(t, e) {
    switch (t) {
      case "compositionend":
        return xr(e);
      case "keypress":
        return e.which !== 32 ? null : (pr = !0, br);
      case "textInput":
        return t = e.data, t === br && pr ? null : t;
      default:
        return null;
    }
  }
  function mg(t, e) {
    if (Gu)
      return t === "compositionend" || !Yc && Sr(t, e) ? (t = Ve(), ta = Aa = Ol = null, Gu = !1, t) : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(e.ctrlKey || e.altKey || e.metaKey) || e.ctrlKey && e.altKey) {
          if (e.char && 1 < e.char.length)
            return e.char;
          if (e.which) return String.fromCharCode(e.which);
        }
        return null;
      case "compositionend":
        return yr && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var gg = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function Tr(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!gg[t.type] : e === "textarea";
  }
  function Mr(t, e, l, a) {
    Xl ? za ? za.push(a) : za = [a] : Xl = a, e = xc(e, "onChange"), 0 < e.length && (l = new vu(
      "onChange",
      "change",
      null,
      l,
      a
    ), t.push({ event: l, listeners: e }));
  }
  var Ri = null, Oi = null;
  function vg(t) {
    s0(t, 0);
  }
  function xo(t) {
    var e = Qa(t);
    if (jt(e)) return t;
  }
  function Er(t, e) {
    if (t === "change") return e;
  }
  var wr = !1;
  if (Rl) {
    var qc;
    if (Rl) {
      var Gc = "oninput" in document;
      if (!Gc) {
        var zr = document.createElement("div");
        zr.setAttribute("oninput", "return;"), Gc = typeof zr.oninput == "function";
      }
      qc = Gc;
    } else qc = !1;
    wr = qc && (!document.documentMode || 9 < document.documentMode);
  }
  function Ar() {
    Ri && (Ri.detachEvent("onpropertychange", Rr), Oi = Ri = null);
  }
  function Rr(t) {
    if (t.propertyName === "value" && xo(Oi)) {
      var e = [];
      Mr(
        e,
        Oi,
        t,
        Za(t)
      ), Qe(vg, e);
    }
  }
  function yg(t, e, l) {
    t === "focusin" ? (Ar(), Ri = e, Oi = l, Ri.attachEvent("onpropertychange", Rr)) : t === "focusout" && Ar();
  }
  function bg(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return xo(Oi);
  }
  function pg(t, e) {
    if (t === "click") return xo(e);
  }
  function Sg(t, e) {
    if (t === "input" || t === "change")
      return xo(e);
  }
  function xg(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var va = typeof Object.is == "function" ? Object.is : xg;
  function Ni(t, e) {
    if (va(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var l = Object.keys(t), a = Object.keys(e);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var n = l[a];
      if (!jl.call(e, n) || !va(t[n], e[n]))
        return !1;
    }
    return !0;
  }
  function jc(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function Or(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function Nr(t, e) {
    var l = Or(t);
    t = 0;
    for (var a; l; ) {
      if (l.nodeType === 3) {
        if (a = t + l.textContent.length, t <= e && a >= e)
          return { node: l, offset: e - t };
        t = a;
      }
      t: {
        for (; l; ) {
          if (l.nextSibling) {
            l = l.nextSibling;
            break t;
          }
          l = l.parentNode;
        }
        l = void 0;
      }
      l = Or(l);
    }
  }
  function _r(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? _r(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function Cr(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var e = jc(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var l = typeof e.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) t = e.contentWindow;
      else break;
      e = jc(t.document);
    }
    return e;
  }
  function Qc(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var Tg = Rl && "documentMode" in document && 11 >= document.documentMode, ju = null, Vc = null, _i = null, Zc = !1;
  function Dr(t, e, l) {
    var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    Zc || ju == null || ju !== jc(a) || (a = ju, "selectionStart" in a && Qc(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), _i && Ni(_i, a) || (_i = a, a = xc(Vc, "onSelect"), 0 < a.length && (e = new vu(
      "onSelect",
      "select",
      null,
      e,
      l
    ), t.push({ event: e, listeners: a }), e.target = ju)));
  }
  function yu(t, e) {
    var l = {};
    return l[t.toLowerCase()] = e.toLowerCase(), l["Webkit" + t] = "webkit" + e, l["Moz" + t] = "moz" + e, l;
  }
  var Qu = {
    animationend: yu("Animation", "AnimationEnd"),
    animationiteration: yu("Animation", "AnimationIteration"),
    animationstart: yu("Animation", "AnimationStart"),
    transitionrun: yu("Transition", "TransitionRun"),
    transitionstart: yu("Transition", "TransitionStart"),
    transitioncancel: yu("Transition", "TransitionCancel"),
    transitionend: yu("Transition", "TransitionEnd")
  }, Kc = {}, Br = {};
  Rl && (Br = document.createElement("div").style, "AnimationEvent" in window || (delete Qu.animationend.animation, delete Qu.animationiteration.animation, delete Qu.animationstart.animation), "TransitionEvent" in window || delete Qu.transitionend.transition);
  function bu(t) {
    if (Kc[t]) return Kc[t];
    if (!Qu[t]) return t;
    var e = Qu[t], l;
    for (l in e)
      if (e.hasOwnProperty(l) && l in Br)
        return Kc[t] = e[l];
    return t;
  }
  var Ur = bu("animationend"), Hr = bu("animationiteration"), Lr = bu("animationstart"), Mg = bu("transitionrun"), Eg = bu("transitionstart"), wg = bu("transitioncancel"), Xr = bu("transitionend"), Yr = /* @__PURE__ */ new Map(), Jc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Jc.push("scrollEnd");
  function Ja(t, e) {
    Yr.set(t, e), r(e, [t]);
  }
  var zg = 0;
  function En(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = $a.identifierPrefix;
    var l = zg++;
    return t = "_" + t + "t_" + l.toString(32) + "_", e.autoName = t;
  }
  function qr(t) {
    if (t == null || typeof t == "string")
      return t;
    var e = null, l = fi;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = t[l[a]];
        if (n != null) {
          if (n === "none") return "none";
          e = e == null ? n : e + (" " + n);
        }
      }
    return e ?? t.default;
  }
  function wn(t, e) {
    return t = qr(t), e = qr(e), e == null ? t === "auto" ? null : t : e === "auto" ? null : e;
  }
  var To = typeof reportError == "function" ? reportError : function(t) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var e = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
        error: t
      });
      if (!window.dispatchEvent(e)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", t);
      return;
    }
    console.error(t);
  }, Oa = [], Vu = 0, Fc = 0;
  function Mo() {
    for (var t = Vu, e = Fc = Vu = 0; e < t; ) {
      var l = Oa[e];
      Oa[e++] = null;
      var a = Oa[e];
      Oa[e++] = null;
      var n = Oa[e];
      Oa[e++] = null;
      var u = Oa[e];
      if (Oa[e++] = null, a !== null && n !== null) {
        var i = a.pending;
        i === null ? n.next = n : (n.next = i.next, i.next = n), a.pending = n;
      }
      u !== 0 && Gr(l, n, u);
    }
  }
  function Eo(t, e, l, a) {
    Oa[Vu++] = t, Oa[Vu++] = e, Oa[Vu++] = l, Oa[Vu++] = a, Fc |= a, t.lanes |= a, t = t.alternate, t !== null && (t.lanes |= a);
  }
  function kc(t, e, l, a) {
    return Eo(t, e, l, a), wo(t);
  }
  function pu(t, e) {
    return Eo(t, null, null, e), wo(t);
  }
  function Gr(t, e, l) {
    t.lanes |= l;
    var a = t.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, u = t.return; u !== null; )
      u.childLanes |= l, a = u.alternate, a !== null && (a.childLanes |= l), u.tag === 22 && (t = u.stateNode, t === null || t._visibility & 1 || (n = !0)), t = u, u = u.return;
    return t.tag === 3 ? (u = t.stateNode, n && e !== null && (n = 31 - hl(l), t = u.hiddenUpdates, a = t[n], a === null ? t[n] = [e] : a.push(e), e.lane = l | 536870912), u) : null;
  }
  function wo(t) {
    if (50 < Pi)
      throw Pi = 0, mc = null, Error(d(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var Zu = {};
  function Ag(t, e, l, a) {
    this.tag = t, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function ea(t, e, l, a) {
    return new Ag(t, e, l, a);
  }
  function Wc(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function zn(t, e) {
    var l = t.alternate;
    return l === null ? (l = ea(
      t.tag,
      e,
      t.key,
      t.mode
    ), l.elementType = t.elementType, l.type = t.type, l.stateNode = t.stateNode, l.alternate = t, t.alternate = l) : (l.pendingProps = e, l.type = t.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = t.flags & 1206910976, l.childLanes = t.childLanes, l.lanes = t.lanes, l.child = t.child, l.memoizedProps = t.memoizedProps, l.memoizedState = t.memoizedState, l.updateQueue = t.updateQueue, e = t.dependencies, l.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }, l.sibling = t.sibling, l.index = t.index, l.ref = t.ref, l.refCleanup = t.refCleanup, l;
  }
  function jr(t, e) {
    t.flags &= 1206910978;
    var l = t.alternate;
    return l === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = l.childLanes, t.lanes = l.lanes, t.child = l.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = l.memoizedProps, t.memoizedState = l.memoizedState, t.updateQueue = l.updateQueue, t.type = l.type, e = l.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function zo(t, e, l, a, n, u) {
    var i = 0;
    if (a = t, typeof a == "function") Wc(a) && (i = 1);
    else if (typeof a == "string")
      i = e1(
        t,
        l,
        j.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (a) {
        case be:
          return t = ea(31, l, e, n), t.elementType = be, t.lanes = u, t;
        case kt:
          return Su(l.children, n, u, e);
        case bt:
          i = 8, n |= 24;
          break;
        case W:
          return t = ea(12, l, e, n | 2), t.elementType = W, t.lanes = u, t;
        case F:
          return t = ea(13, l, e, n), t.elementType = F, t.lanes = u, t;
        case X:
          return t = ea(19, l, e, n), t.elementType = X, t.lanes = u, t;
        case ve:
        case v:
          return t = n | 32, t = ea(30, l, e, t), t.elementType = v, t.lanes = u, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case dt:
                i = 10;
                break t;
              case ae:
                i = 9;
                break t;
              case L:
                i = 11;
                break t;
              case rt:
                i = 14;
                break t;
              case ht:
                i = 16, a = null;
                break t;
            }
          i = 29, l = Error(
            d(130, t === null ? "null" : typeof t, "")
          ), a = null;
      }
    return e = ea(i, l, e, n), e.elementType = t, e.type = a, e.lanes = u, e;
  }
  function Su(t, e, l, a) {
    return t = ea(7, t, a, e), t.lanes = l, t;
  }
  function $c(t, e, l) {
    return t = ea(6, t, null, e), t.lanes = l, t;
  }
  function Qr(t) {
    var e = ea(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function Ic(t, e, l) {
    return e = ea(
      4,
      t.children !== null ? t.children : [],
      t.key,
      e
    ), e.lanes = l, e.stateNode = {
      containerInfo: t.containerInfo,
      pendingChildren: null,
      implementation: t.implementation
    }, e;
  }
  var Vr = /* @__PURE__ */ new WeakMap();
  function Na(t, e) {
    if (typeof t == "object" && t !== null) {
      var l = Vr.get(t);
      return l !== void 0 ? l : (e = {
        value: t,
        source: e,
        stack: Ce(e)
      }, Vr.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: Ce(e)
    };
  }
  var Ku = [], Ju = 0, Ao = null, Ci = 0, _a = [], Ca = 0, qn = null, an = 1, nn = "";
  function An(t, e) {
    Ku[Ju++] = Ci, Ku[Ju++] = Ao, Ao = t, Ci = e;
  }
  function Zr(t, e, l) {
    _a[Ca++] = an, _a[Ca++] = nn, _a[Ca++] = qn, qn = t;
    var a = an;
    t = nn;
    var n = 32 - hl(a) - 1;
    a &= ~(1 << n), l += 1;
    var u = 32 - hl(e) + n;
    if (30 < u) {
      var i = n - n % 5;
      u = (a & (1 << i) - 1).toString(32), a >>= i, n -= i, an = 1 << 32 - hl(e) + n | l << n | a, nn = u + t;
    } else
      an = 1 << u | l << n | a, nn = t;
  }
  function Ro(t) {
    t.return !== null && (An(t, 1), Zr(t, 1, 0));
  }
  function Pc(t) {
    for (; t === Ao; )
      Ao = Ku[--Ju], Ku[Ju] = null, Ci = Ku[--Ju], Ku[Ju] = null;
    for (; t === qn; )
      qn = _a[--Ca], _a[Ca] = null, nn = _a[--Ca], _a[Ca] = null, an = _a[--Ca], _a[Ca] = null;
  }
  function Kr(t, e) {
    _a[Ca++] = an, _a[Ca++] = nn, _a[Ca++] = qn, an = e.id, nn = e.overflow, qn = t;
  }
  var Sl = null, ze = null, Qt = !1, Gn = null, Da = !1, tf = Error(d(519));
  function jn(t) {
    var e = Error(
      d(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Di(Na(e, t)), tf;
  }
  function Jr(t) {
    var e = t.stateNode, l = t.type, a = t.memoizedProps;
    switch (e[Oe] = t, e[gl] = a, l) {
      case "dialog":
        Ft("cancel", e), Ft("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        Ft("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < eo.length; l++)
          Ft(eo[l], e);
        break;
      case "source":
        Ft("error", e);
        break;
      case "img":
      case "image":
      case "link":
        Ft("error", e), Ft("load", e);
        break;
      case "details":
        Ft("toggle", e);
        break;
      case "input":
        Ft("invalid", e), ue(
          e,
          a.value,
          a.defaultValue,
          a.checked,
          a.defaultChecked,
          a.type,
          a.name,
          !0
        );
        break;
      case "select":
        Ft("invalid", e);
        break;
      case "textarea":
        Ft("invalid", e), re(e, a.value, a.defaultValue, a.children);
    }
    l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || e.textContent === "" + l || a.suppressHydrationWarning === !0 || m0(e.textContent, l) ? (a.popover != null && (Ft("beforetoggle", e), Ft("toggle", e)), a.onScroll != null && Ft("scroll", e), a.onScrollEnd != null && Ft("scrollend", e), a.onClick != null && (e.onclick = Je), e = !0) : e = !1, e || jn(t, !0);
  }
  function Oo(t) {
    for (Sl = t.return; Sl; )
      switch (Sl.tag) {
        case 5:
        case 31:
        case 13:
          Da = !1;
          return;
        case 27:
        case 3:
          Da = !0;
          return;
        default:
          Sl = Sl.return;
      }
  }
  function Fu(t) {
    if (t !== Sl) return !1;
    if (!Qt) return Oo(t), Qt = !0, !1;
    var e = t.tag, l;
    if ((l = e !== 3 && e !== 27) && ((l = e === 5) && (l = t.type, l = !(l !== "form" && l !== "button") || _s(t.type, t.memoizedProps)), l = !l), l && ze && jn(t), Oo(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(d(317));
      ze = D0(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(d(317));
      ze = D0(t);
    } else
      e === 27 ? (e = ze, nu(t.type) ? (t = qs, qs = null, ze = t) : ze = e) : ze = Sl ? Ua(t.stateNode.nextSibling) : null;
    return !0;
  }
  function xu() {
    ze = Sl = null, Qt = !1;
  }
  function ef() {
    var t = Gn;
    return t !== null && (na === null ? na = t : na.push.apply(
      na,
      t
    ), Gn = null), t;
  }
  function Di(t) {
    Gn === null ? Gn = [t] : Gn.push(t);
  }
  var lf = ne(null), Tu = null, Rn = null;
  function Qn(t, e, l) {
    Zt(lf, e._currentValue), e._currentValue = l;
  }
  function On(t) {
    t._currentValue = lf.current, te(lf);
  }
  function No(t, e, l) {
    for (; t !== null; ) {
      var a = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, a !== null && (a.childLanes |= e)) : a !== null && (a.childLanes & e) !== e && (a.childLanes |= e), t === l) break;
      t = t.return;
    }
  }
  function af(t, e, l, a) {
    var n = t.child;
    for (n !== null && (n.return = t); n !== null; ) {
      var u = n.dependencies;
      if (u !== null) {
        var i = n.child;
        u = u.firstContext;
        t: for (; u !== null; ) {
          var c = u;
          u = n;
          for (var h = 0; h < e.length; h++)
            if (c.context === e[h]) {
              u.lanes |= l, c = u.alternate, c !== null && (c.lanes |= l), No(
                u.return,
                l,
                t
              ), a || (i = null);
              break t;
            }
          u = c.next;
        }
      } else if (n.tag === 18) {
        if (i = n.return, i === null) throw Error(d(341));
        i.lanes |= l, u = i.alternate, u !== null && (u.lanes |= l), No(i, l, t), i = null;
      } else
        n.tag === 13 && n.memoizedState !== null && n.memoizedState.dehydrated === null ? (n.lanes |= l, i = n.alternate, i !== null && (i.lanes |= l), No(
          n.return,
          l,
          t
        ), i = n.child, i = i !== null ? i.sibling : null) : i = n.child;
      if (i !== null) i.return = n;
      else
        for (i = n; i !== null; ) {
          if (i === t) {
            i = null;
            break;
          }
          if (n = i.sibling, n !== null) {
            n.return = i.return, i = n;
            break;
          }
          i = i.return;
        }
      n = i;
    }
  }
  function Mu(t, e, l, a) {
    t = null;
    for (var n = e, u = !1; n !== null; ) {
      if (!u) {
        if ((n.flags & 524288) !== 0) u = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var i = n.alternate;
        if (i === null) throw Error(d(387));
        if (i = i.memoizedProps, i !== null) {
          var c = n.type;
          va(n.pendingProps.value, i.value) || (t !== null ? t.push(c) : t = [c]);
        }
      } else if (n === bn.current) {
        if (i = n.alternate, i === null) throw Error(d(387));
        i.memoizedState.memoizedState !== n.memoizedState.memoizedState && (t !== null ? t.push(pi) : t = [pi]);
      }
      n = n.return;
    }
    return t !== null && af(
      e,
      t,
      l,
      a
    ), e.flags |= 262144, t !== null;
  }
  function _o(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!va(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function Eu(t) {
    Tu = t, Rn = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function Nl(t) {
    return Fr(Tu, t);
  }
  function Co(t, e) {
    return Tu === null && Eu(t), Fr(t, e);
  }
  function Fr(t, e) {
    var l = e._currentValue;
    if (e = { context: e, memoizedValue: l, next: null }, Rn === null) {
      if (t === null) throw Error(d(308));
      Rn = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else Rn = Rn.next = e;
    return l;
  }
  var Rg = typeof AbortController < "u" ? AbortController : function() {
    var t = [], e = this.signal = {
      aborted: !1,
      addEventListener: function(l, a) {
        t.push(a);
      }
    };
    this.abort = function() {
      e.aborted = !0, t.forEach(function(l) {
        return l();
      });
    };
  }, Og = s.unstable_scheduleCallback, Ng = s.unstable_NormalPriority, ul = {
    $$typeof: dt,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function nf() {
    return {
      controller: new Rg(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Bi(t) {
    t.refCount--, t.refCount === 0 && Og(Ng, function() {
      t.controller.abort();
    });
  }
  function kr(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var l = t.transitionTypes;
      for (l === null && (l = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var a = e[t];
        l.indexOf(a) === -1 && l.push(a);
      }
    }
  }
  var Ui = null;
  function _g(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var Hi = null, uf = 0, wu = 0, ku = null;
  function Cg(t, e) {
    if (Hi === null) {
      var l = Hi = [];
      uf = 0, wu = Ts(), ku = {
        status: "pending",
        value: void 0,
        then: function(a) {
          l.push(a);
        }
      };
    }
    return uf++, e.then(Wr, Wr), e;
  }
  function Wr() {
    if (--uf === 0 && (Ui = null, Hi !== null)) {
      ku !== null && (ku.status = "fulfilled");
      var t = Hi;
      Hi = null, wu = 0, ku = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function Dg(t, e) {
    var l = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(n) {
        l.push(n);
      }
    };
    return t.then(
      function() {
        a.status = "fulfilled", a.value = e;
        for (var n = 0; n < l.length; n++) (0, l[n])(e);
      },
      function(n) {
        for (a.status = "rejected", a.reason = n, n = 0; n < l.length; n++)
          (0, l[n])(void 0);
      }
    ), a;
  }
  var $r = ut.S;
  ut.S = function(t, e) {
    if (Qh = rl(), typeof e == "object" && e !== null && typeof e.then == "function" && Cg(t, e), Ui !== null)
      for (var l = hi; l !== null; )
        kr(l, Ui), l = l.next;
    if (l = t.types, l !== null) {
      for (var a = hi; a !== null; )
        kr(a, l), a = a.next;
      if (wu !== 0) {
        a = Ui, a === null && (a = Ui = []);
        for (var n = 0; n < l.length; n++) {
          var u = l[n];
          a.indexOf(u) === -1 && a.push(u);
        }
      }
    }
    $r !== null && $r(t, e);
  };
  var zu = ne(null);
  function of() {
    var t = zu.current;
    return t !== null ? t : Te.pooledCache;
  }
  function Do(t, e) {
    e === null ? Zt(zu, zu.current) : Zt(zu, e.pool);
  }
  function Ir() {
    var t = of();
    return t === null ? null : { parent: ul._currentValue, pool: t };
  }
  var Wu = Error(d(460)), cf = Error(d(474)), Bo = Error(d(542)), Uo = { then: function() {
  } };
  function Pr(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function td(t, e, l) {
    switch (l = t[l], l === void 0 ? t.push(e) : l !== e && (e.then(Je, Je), e = l), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, ld(t), t === void 0 && !("reason" in e) ? Error(d(600)) : t;
      default:
        if (typeof e.status == "string") e.then(Je, Je);
        else {
          if (t = Te, t !== null && 100 < t.shellSuspendCounter)
            throw Error(d(482));
          t = e, t.status = "pending", t.then(
            function(a) {
              if (e.status === "pending") {
                var n = e;
                n.status = "fulfilled", n.value = a;
              }
            },
            function(a) {
              if (e.status === "pending") {
                var n = e;
                n.status = "rejected", n.reason = a;
              }
            }
          );
        }
        switch (e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw t = e.reason, ld(t), t;
        }
        throw Ru = e, Wu;
    }
  }
  function Au(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (Ru = l, Wu) : l;
    }
  }
  var Ru = null;
  function ed() {
    if (Ru === null) throw Error(d(459));
    var t = Ru;
    return Ru = null, t;
  }
  function ld(t) {
    if (t === Wu || t === Bo)
      throw Error(d(483));
  }
  var $u = null, Li = 0;
  function Ho(t) {
    var e = Li;
    return Li += 1, $u === null && ($u = []), td($u, t, e);
  }
  function Vn(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function Lo(t, e) {
    throw e.$$typeof === st ? Error(d(525)) : (t = Object.prototype.toString.call(e), Error(
      d(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function ad(t) {
    function e(S, y) {
      if (t) {
        var E = S.deletions;
        E === null ? (S.deletions = [y], S.flags |= 16) : E.push(y);
      }
    }
    function l(S, y) {
      if (!t) return null;
      for (; y !== null; )
        e(S, y), y = y.sibling;
      return null;
    }
    function a(S) {
      for (var y = /* @__PURE__ */ new Map(); S !== null; )
        S.key === null ? y.set(S.index, S) : y.set(S.key, S), S = S.sibling;
      return y;
    }
    function n(S, y) {
      return S = zn(S, y), S.index = 0, S.sibling = null, S;
    }
    function u(S, y, E) {
      return S.index = E, t ? (E = S.alternate, E !== null ? (E = E.index, E < y ? (S.flags |= 2, y) : E) : (S.flags |= 134217730, y)) : (S.flags |= 1048576, y);
    }
    function i(S) {
      return t && S.alternate === null && (S.flags |= 134217730), S;
    }
    function c(S, y, E, D) {
      return y === null || y.tag !== 6 ? (y = $c(E, S.mode, D), y.return = S, y) : (y = n(y, E), y.return = S, y);
    }
    function h(S, y, E, D) {
      var ot = E.type;
      return ot === kt ? (S = A(
        S,
        y,
        E.props.children,
        D,
        E.key
      ), Vn(S, E), S) : y !== null && (y.elementType === ot || typeof ot == "object" && ot !== null && ot.$$typeof === ht && Au(ot) === y.type) ? (y = n(y, E.props), Vn(y, E), y.return = S, y) : (y = zo(
        E.type,
        E.key,
        E.props,
        null,
        S.mode,
        D
      ), Vn(y, E), y.return = S, y);
    }
    function x(S, y, E, D) {
      return y === null || y.tag !== 4 || y.stateNode.containerInfo !== E.containerInfo || y.stateNode.implementation !== E.implementation ? (y = Ic(E, S.mode, D), y.return = S, y) : (y = n(y, E.children || []), y.return = S, y);
    }
    function A(S, y, E, D, ot) {
      return y === null || y.tag !== 7 ? (y = Su(
        E,
        S.mode,
        D,
        ot
      ), y.return = S, y) : (y = n(y, E), y.return = S, y);
    }
    function U(S, y, E) {
      if (typeof y == "string" && y !== "" || typeof y == "number" || typeof y == "bigint")
        return y = $c(
          "" + y,
          S.mode,
          E
        ), y.return = S, y;
      if (typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case Ut:
            return E = zo(
              y.type,
              y.key,
              y.props,
              null,
              S.mode,
              E
            ), Vn(E, y), E.return = S, E;
          case Vt:
            return y = Ic(
              y,
              S.mode,
              E
            ), y.return = S, y;
          case ht:
            return y = Au(y), U(S, y, E);
        }
        if (Xt(y) || gt(y))
          return y = Su(
            y,
            S.mode,
            E,
            null
          ), y.return = S, y;
        if (typeof y.then == "function")
          return U(S, Ho(y), E);
        if (y.$$typeof === dt)
          return U(
            S,
            Co(S, y),
            E
          );
        Lo(S, y);
      }
      return null;
    }
    function b(S, y, E, D) {
      var ot = y !== null ? y.key : null;
      if (typeof E == "string" && E !== "" || typeof E == "number" || typeof E == "bigint")
        return ot !== null ? null : c(S, y, "" + E, D);
      if (typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case Ut:
            return E.key === ot ? h(S, y, E, D) : null;
          case Vt:
            return E.key === ot ? x(S, y, E, D) : null;
          case ht:
            return E = Au(E), b(S, y, E, D);
        }
        if (Xt(E) || gt(E))
          return ot !== null ? null : A(S, y, E, D, null);
        if (typeof E.then == "function")
          return b(
            S,
            y,
            Ho(E),
            D
          );
        if (E.$$typeof === dt)
          return b(
            S,
            y,
            Co(S, E),
            D
          );
        Lo(S, E);
      }
      return null;
    }
    function w(S, y, E, D, ot) {
      if (typeof D == "string" && D !== "" || typeof D == "number" || typeof D == "bigint")
        return S = S.get(E) || null, c(y, S, "" + D, ot);
      if (typeof D == "object" && D !== null) {
        switch (D.$$typeof) {
          case Ut:
            return S = S.get(
              D.key === null ? E : D.key
            ) || null, h(y, S, D, ot);
          case Vt:
            return S = S.get(
              D.key === null ? E : D.key
            ) || null, x(y, S, D, ot);
          case ht:
            return D = Au(D), w(
              S,
              y,
              E,
              D,
              ot
            );
        }
        if (Xt(D) || gt(D))
          return S = S.get(E) || null, A(y, S, D, ot, null);
        if (typeof D.then == "function")
          return w(
            S,
            y,
            E,
            Ho(D),
            ot
          );
        if (D.$$typeof === dt)
          return w(
            S,
            y,
            E,
            Co(y, D),
            ot
          );
        Lo(y, D);
      }
      return null;
    }
    function P(S, y, E, D) {
      for (var ot = null, $t = null, St = y, Rt = y = 0, cl = null; St !== null && Rt < E.length; Rt++) {
        St.index > Rt ? (cl = St, St = null) : cl = St.sibling;
        var It = b(
          S,
          St,
          E[Rt],
          D
        );
        if (It === null) {
          St === null && (St = cl);
          break;
        }
        t && St && It.alternate === null && e(S, St), y = u(It, y, Rt), $t === null ? ot = It : $t.sibling = It, $t = It, St = cl;
      }
      if (Rt === E.length)
        return l(S, St), Qt && An(S, Rt), ot;
      if (St === null) {
        for (; Rt < E.length; Rt++)
          St = U(S, E[Rt], D), St !== null && (y = u(
            St,
            y,
            Rt
          ), $t === null ? ot = St : $t.sibling = St, $t = St);
        return Qt && An(S, Rt), ot;
      }
      for (St = a(St); Rt < E.length; Rt++)
        cl = w(
          St,
          S,
          Rt,
          E[Rt],
          D
        ), cl !== null && (t && (It = cl.alternate, It !== null && St.delete(It.key === null ? Rt : It.key)), y = u(
          cl,
          y,
          Rt
        ), $t === null ? ot = cl : $t.sibling = cl, $t = cl);
      return t && St.forEach(function(fu) {
        return e(S, fu);
      }), Qt && An(S, Rt), ot;
    }
    function mt(S, y, E, D) {
      if (E == null) throw Error(d(151));
      for (var ot = null, $t = null, St = y, Rt = y = 0, cl = null, It = E.next(); St !== null && !It.done; Rt++, It = E.next()) {
        St.index > Rt ? (cl = St, St = null) : cl = St.sibling;
        var fu = b(S, St, It.value, D);
        if (fu === null) {
          St === null && (St = cl);
          break;
        }
        t && St && fu.alternate === null && e(S, St), y = u(fu, y, Rt), $t === null ? ot = fu : $t.sibling = fu, $t = fu, St = cl;
      }
      if (It.done)
        return l(S, St), Qt && An(S, Rt), ot;
      if (St === null) {
        for (; !It.done; Rt++, It = E.next())
          It = U(S, It.value, D), It !== null && (y = u(It, y, Rt), $t === null ? ot = It : $t.sibling = It, $t = It);
        return Qt && An(S, Rt), ot;
      }
      for (St = a(St); !It.done; Rt++, It = E.next())
        It = w(St, S, Rt, It.value, D), It !== null && (t && (cl = It.alternate, cl !== null && St.delete(
          cl.key === null ? Rt : cl.key
        )), y = u(It, y, Rt), $t === null ? ot = It : $t.sibling = It, $t = It);
      return t && St.forEach(function(h1) {
        return e(S, h1);
      }), Qt && An(S, Rt), ot;
    }
    function Lt(S, y, E, D) {
      if (typeof E == "object" && E !== null && E.type === kt && E.key === null && E.props.ref === void 0 && (E = E.props.children), typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case Ut:
            t: {
              for (var ot = E.key; y !== null; ) {
                if (y.key === ot) {
                  if (ot = E.type, ot === kt) {
                    if (y.tag === 7) {
                      l(
                        S,
                        y.sibling
                      ), D = n(
                        y,
                        E.props.children
                      ), Vn(D, E), D.return = S, S = D;
                      break t;
                    }
                  } else if (y.elementType === ot || typeof ot == "object" && ot !== null && ot.$$typeof === ht && Au(ot) === y.type) {
                    l(
                      S,
                      y.sibling
                    ), D = n(y, E.props), Vn(D, E), D.return = S, S = D;
                    break t;
                  }
                  l(S, y);
                  break;
                } else e(S, y);
                y = y.sibling;
              }
              E.type === kt ? (D = Su(
                E.props.children,
                S.mode,
                D,
                E.key
              ), Vn(D, E), D.return = S, S = D) : (D = zo(
                E.type,
                E.key,
                E.props,
                null,
                S.mode,
                D
              ), Vn(D, E), D.return = S, S = D);
            }
            return i(S);
          case Vt:
            t: {
              for (ot = E.key; y !== null; ) {
                if (y.key === ot)
                  if (y.tag === 4 && y.stateNode.containerInfo === E.containerInfo && y.stateNode.implementation === E.implementation) {
                    l(
                      S,
                      y.sibling
                    ), D = n(y, E.children || []), D.return = S, S = D;
                    break t;
                  } else {
                    l(S, y);
                    break;
                  }
                else e(S, y);
                y = y.sibling;
              }
              D = Ic(E, S.mode, D), D.return = S, S = D;
            }
            return i(S);
          case ht:
            return E = Au(E), Lt(
              S,
              y,
              E,
              D
            );
        }
        if (Xt(E))
          return P(
            S,
            y,
            E,
            D
          );
        if (gt(E)) {
          if (ot = gt(E), typeof ot != "function") throw Error(d(150));
          return E = ot.call(E), mt(
            S,
            y,
            E,
            D
          );
        }
        if (typeof E.then == "function")
          return Lt(
            S,
            y,
            Ho(E),
            D
          );
        if (E.$$typeof === dt)
          return Lt(
            S,
            y,
            Co(S, E),
            D
          );
        Lo(S, E);
      }
      return typeof E == "string" && E !== "" || typeof E == "number" || typeof E == "bigint" ? (E = "" + E, y !== null && y.tag === 6 ? (l(S, y.sibling), D = n(y, E), D.return = S, S = D) : (l(S, y), D = $c(E, S.mode, D), D.return = S, S = D), i(S)) : l(S, y);
    }
    return function(S, y, E, D) {
      try {
        Li = 0;
        var ot = Lt(
          S,
          y,
          E,
          D
        );
        return $u = null, ot;
      } catch (St) {
        if (St === Wu || St === Bo) throw St;
        var $t = ea(29, St, null, S.mode);
        return $t.lanes = D, $t.return = S, $t;
      }
    };
  }
  var Ou = ad(!0), nd = ad(!1), Zn = !1;
  function ff(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function sf(t, e) {
    t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function Kn(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Jn(t, e, l) {
    var a = t.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (oe & 2) !== 0) {
      var n = a.pending;
      return n === null ? e.next = e : (e.next = n.next, n.next = e), a.pending = e, e = wo(t), Gr(t, null, l), e;
    }
    return Eo(t, a, e, l), wo(t);
  }
  function Xi(t, e, l) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (l & 4194048) !== 0)) {
      var a = e.lanes;
      a &= t.pendingLanes, l |= a, e.lanes = l, Tn(t, l);
    }
  }
  function rf(t, e) {
    var l = t.updateQueue, a = t.alternate;
    if (a !== null && (a = a.updateQueue, l === a)) {
      var n = null, u = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var i = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null
          };
          u === null ? n = u = i : u = u.next = i, l = l.next;
        } while (l !== null);
        u === null ? n = u = e : u = u.next = e;
      } else n = u = e;
      l = {
        baseState: a.baseState,
        firstBaseUpdate: n,
        lastBaseUpdate: u,
        shared: a.shared,
        callbacks: a.callbacks
      }, t.updateQueue = l;
      return;
    }
    t = l.lastBaseUpdate, t === null ? l.firstBaseUpdate = e : t.next = e, l.lastBaseUpdate = e;
  }
  var df = !1;
  function Yi() {
    if (df) {
      var t = ku;
      if (t !== null) throw t;
    }
  }
  function qi(t, e, l, a) {
    df = !1;
    var n = t.updateQueue;
    Zn = !1;
    var u = n.firstBaseUpdate, i = n.lastBaseUpdate, c = n.shared.pending;
    if (c !== null) {
      n.shared.pending = null;
      var h = c, x = h.next;
      h.next = null, i === null ? u = x : i.next = x, i = h;
      var A = t.alternate;
      A !== null && (A = A.updateQueue, c = A.lastBaseUpdate, c !== i && (c === null ? A.firstBaseUpdate = x : c.next = x, A.lastBaseUpdate = h));
    }
    if (u !== null) {
      var U = n.baseState;
      i = 0, A = x = h = null, c = u;
      do {
        var b = c.lane & -536870913, w = b !== c.lane;
        if (w ? (Wt & b) === b : (a & b) === b) {
          b !== 0 && b === wu && (df = !0), A !== null && (A = A.next = {
            lane: 0,
            tag: c.tag,
            payload: c.payload,
            callback: null,
            next: null
          });
          t: {
            var P = t, mt = c;
            b = e;
            var Lt = l;
            switch (mt.tag) {
              case 1:
                if (P = mt.payload, typeof P == "function") {
                  U = P.call(Lt, U, b);
                  break t;
                }
                U = P;
                break t;
              case 3:
                P.flags = P.flags & -65537 | 128;
              case 0:
                if (P = mt.payload, b = typeof P == "function" ? P.call(Lt, U, b) : P, b == null) break t;
                U = ft({}, U, b);
                break t;
              case 2:
                Zn = !0;
            }
          }
          b = c.callback, b !== null && (t.flags |= 64, w && (t.flags |= 8192), w = n.callbacks, w === null ? n.callbacks = [b] : w.push(b));
        } else
          w = {
            lane: b,
            tag: c.tag,
            payload: c.payload,
            callback: c.callback,
            next: null
          }, A === null ? (x = A = w, h = U) : A = A.next = w, i |= b;
        if (c = c.next, c === null) {
          if (c = n.shared.pending, c === null)
            break;
          w = c, c = w.next, w.next = null, n.lastBaseUpdate = w, n.shared.pending = null;
        }
      } while (!0);
      A === null && (h = U), n.baseState = h, n.firstBaseUpdate = x, n.lastBaseUpdate = A, u === null && (n.shared.lanes = 0), tu |= i, t.lanes = i, t.memoizedState = U;
    }
  }
  function ud(t, e) {
    if (typeof t != "function")
      throw Error(d(191, t));
    t.call(e);
  }
  function id(t, e) {
    var l = t.callbacks;
    if (l !== null)
      for (t.callbacks = null, t = 0; t < l.length; t++)
        ud(l[t], e);
  }
  var Fn = ne(null), Xo = ne(0);
  function od(t, e) {
    t = Bn, Zt(Xo, t), Zt(Fn, e), Bn = t | e.baseLanes;
  }
  function hf() {
    Zt(Xo, Bn), Zt(Fn, Fn.current);
  }
  function mf() {
    Bn = Xo.current, te(Fn), te(Xo);
  }
  var _l = ne(null), ql = null;
  function kn(t) {
    var e = t.alternate;
    Zt(Cl, Cl.current & 1), Zt(_l, t), ql === null && (e === null || Fn.current !== null || e.memoizedState !== null) && (ql = t);
  }
  function gf(t) {
    Zt(Cl, Cl.current), Zt(_l, t), ql === null && (ql = t);
  }
  function cd(t) {
    t.tag === 22 ? (Zt(Cl, Cl.current), Zt(_l, t), ql === null && (ql = t)) : Wn();
  }
  function Wn() {
    Zt(Cl, Cl.current), Zt(_l, _l.current);
  }
  function ya(t) {
    te(_l), ql === t && (ql = null), te(Cl);
  }
  var Cl = ne(0);
  function Gi(t, e) {
    Zt(_l, _l.current), Zt(Cl, e);
  }
  function vf(t) {
    te(Cl), te(_l), ql === t && (ql = null);
  }
  function Yo(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var l = e.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || Xs(l) || Ys(l)))
          return e;
      } else if (e.tag === 19 && e.memoizedProps.revealOrder !== "independent") {
        if ((e.flags & 128) !== 0) return e;
      } else if (e.child !== null) {
        e.child.return = e, e = e.child;
        continue;
      }
      if (e === t) break;
      for (; e.sibling === null; ) {
        if (e.return === null || e.return === t) return null;
        e = e.return;
      }
      e.sibling.return = e.return, e = e.sibling;
    }
    return null;
  }
  var Nn = 0, Ht = null, ye = null, il = null, qo = !1, Iu = !1, Nu = !1, Go = 0, ji = 0, Pu = null, Bg = 0;
  function Fe() {
    throw Error(d(321));
  }
  function yf(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!va(t[l], e[l])) return !1;
    return !0;
  }
  function bf(t, e, l, a, n, u) {
    return Nn = u, Ht = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, ut.H = t === null || t.memoizedState === null ? Zd : Kd, Nu = !1, u = l(a, n), Nu = !1, Iu && (u = sd(
      e,
      l,
      a,
      n
    )), fd(t), u;
  }
  function fd(t) {
    ut.H = Fo;
    var e = ye !== null && ye.next !== null;
    if (Nn = 0, il = ye = Ht = null, qo = !1, ji = 0, Pu = null, e) throw Error(d(300));
    t === null || ol || (t = t.dependencies, t !== null && _o(t) && (ol = !0));
  }
  function sd(t, e, l, a) {
    Ht = t;
    var n = 0;
    do {
      if (Iu && (Pu = null), ji = 0, Iu = !1, 25 <= n) throw Error(d(301));
      if (n += 1, il = ye = null, t.updateQueue != null) {
        var u = t.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      ut.H = jg, u = e(l, a);
    } while (Iu);
    return u;
  }
  function Ug() {
    var t = ut.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? Qi(e) : e, t = t.useState()[0], (ye !== null ? ye.memoizedState : null) !== t && (Ht.flags |= 1024), e;
  }
  function pf() {
    var t = Go !== 0;
    return Go = 0, t;
  }
  function Sf(t, e, l) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~l;
  }
  function xf(t) {
    if (qo) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      qo = !1;
    }
    Nn = 0, il = ye = Ht = null, Iu = !1, ji = Go = 0, Pu = null;
  }
  function Jl() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return il === null ? Ht.memoizedState = il = t : il = il.next = t, il;
  }
  function Pe() {
    if (ye === null) {
      var t = Ht.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = ye.next;
    var e = il === null ? Ht.memoizedState : il.next;
    if (e !== null)
      il = e, ye = t;
    else {
      if (t === null)
        throw Ht.alternate === null ? Error(d(467)) : Error(d(310));
      ye = t, t = {
        memoizedState: ye.memoizedState,
        baseState: ye.baseState,
        baseQueue: ye.baseQueue,
        queue: ye.queue,
        next: null
      }, il === null ? Ht.memoizedState = il = t : il = il.next = t;
    }
    return il;
  }
  function jo() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Qi(t) {
    var e = ji;
    return ji += 1, Pu === null && (Pu = []), t = td(Pu, t, e), e = Ht, (il === null ? e.memoizedState : il.next) === null && (e = e.alternate, ut.H = e === null || e.memoizedState === null ? Zd : Kd), t;
  }
  function Qo(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Qi(t);
      if (t.$$typeof === G) return;
      if (t.$$typeof === dt) return Nl(t);
    }
    throw Error(d(438, String(t)));
  }
  function Tf(t) {
    var e = null, l = Ht.updateQueue;
    if (l !== null && (e = l.memoCache), e == null) {
      var a = Ht.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (e = {
        data: a.data.map(function(n) {
          return n.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), l === null && (l = jo(), Ht.updateQueue = l), l.memoCache = e, l = e.data[e.index], l === void 0)
      for (l = e.data[e.index] = Array(t), a = 0; a < t; a++)
        l[a] = Ye;
    return e.index++, l;
  }
  function _n(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function Vo(t) {
    var e = Pe();
    return Mf(e, ye, t);
  }
  function Mf(t, e, l) {
    var a = t.queue;
    if (a === null) throw Error(d(311));
    a.lastRenderedReducer = l;
    var n = t.baseQueue, u = a.pending;
    if (u !== null) {
      if (n !== null) {
        var i = n.next;
        n.next = u.next, u.next = i;
      }
      e.baseQueue = n = u, a.pending = null;
    }
    if (u = t.baseState, n === null) t.memoizedState = u;
    else {
      e = n.next;
      var c = i = null, h = null, x = e, A = !1;
      do {
        var U = x.lane & -536870913;
        if (U !== x.lane ? (Wt & U) === U : (Nn & U) === U) {
          var b = x.revertLane;
          if (b === 0)
            h !== null && (h = h.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: x.action,
              hasEagerState: x.hasEagerState,
              eagerState: x.eagerState,
              next: null
            }), U === wu && (A = !0);
          else if ((Nn & b) === b) {
            x = x.next, b === wu && (A = !0);
            continue;
          } else
            U = {
              lane: 0,
              revertLane: x.revertLane,
              gesture: null,
              action: x.action,
              hasEagerState: x.hasEagerState,
              eagerState: x.eagerState,
              next: null
            }, h === null ? (c = h = U, i = u) : h = h.next = U, Ht.lanes |= b, tu |= b;
          U = x.action, Nu && l(u, U), u = x.hasEagerState ? x.eagerState : l(u, U);
        } else
          b = {
            lane: U,
            revertLane: x.revertLane,
            gesture: x.gesture,
            action: x.action,
            hasEagerState: x.hasEagerState,
            eagerState: x.eagerState,
            next: null
          }, h === null ? (c = h = b, i = u) : h = h.next = b, Ht.lanes |= U, tu |= U;
        x = x.next;
      } while (x !== null && x !== e);
      if (h === null ? i = u : h.next = c, !va(u, t.memoizedState) && (ol = !0, A && (l = ku, l !== null)))
        throw l;
      t.memoizedState = u, t.baseState = i, t.baseQueue = h, a.lastRenderedState = u;
    }
    return n === null && (a.lanes = 0), [t.memoizedState, a.dispatch];
  }
  function Ef(t) {
    var e = Pe(), l = e.queue;
    if (l === null) throw Error(d(311));
    l.lastRenderedReducer = t;
    var a = l.dispatch, n = l.pending, u = e.memoizedState;
    if (n !== null) {
      l.pending = null;
      var i = n = n.next;
      do
        u = t(u, i.action), i = i.next;
      while (i !== n);
      va(u, e.memoizedState) || (ol = !0), e.memoizedState = u, e.baseQueue === null && (e.baseState = u), l.lastRenderedState = u;
    }
    return [u, a];
  }
  function rd(t, e, l) {
    var a = Ht, n = Pe(), u = Qt;
    if (u) {
      if (l === void 0) throw Error(d(407));
      l = l();
    } else l = e();
    var i = !va(
      (ye || n).memoizedState,
      l
    );
    if (i && (n.memoizedState = l, ol = !0), n = n.queue, Af(md.bind(null, a, n, t), [
      t
    ]), t = n.getSnapshot !== e || i || il !== null && (il.memoizedState.tag & 1) !== 0, ti(
      t ? 9 : 8,
      { destroy: void 0 },
      hd.bind(null, a, n, l, e),
      null
    ), t) {
      if (a.flags |= 2048, Te === null) throw Error(d(349));
      u || (Nn & 127) !== 0 || dd(a, e, l);
    }
    return l;
  }
  function dd(t, e, l) {
    t.flags |= 16384, t = { getSnapshot: e, value: l }, e = Ht.updateQueue, e === null ? (e = jo(), Ht.updateQueue = e, e.stores = [t]) : (l = e.stores, l === null ? e.stores = [t] : l.push(t));
  }
  function hd(t, e, l, a) {
    e.value = l, e.getSnapshot = a, gd(e) && vd(t);
  }
  function md(t, e, l) {
    return l(function() {
      gd(e) && vd(t);
    });
  }
  function gd(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var l = e();
      return !va(t, l);
    } catch {
      return !0;
    }
  }
  function vd(t) {
    var e = pu(t, 2);
    e !== null && ua(e, t, 2);
  }
  function wf(t) {
    var e = Jl();
    if (typeof t == "function") {
      var l = t;
      if (t = l(), Nu) {
        oa(!0);
        try {
          l();
        } finally {
          oa(!1);
        }
      }
    }
    return e.memoizedState = e.baseState = t, e.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: _n,
      lastRenderedState: t
    }, e;
  }
  function yd(t, e, l, a) {
    return t.baseState = l, Mf(
      t,
      ye,
      typeof a == "function" ? a : _n
    );
  }
  function Hg(t, e, l, a, n) {
    if (Jo(t)) throw Error(d(485));
    if (t = e.action, t !== null) {
      var u = {
        payload: n,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(i) {
          u.listeners.push(i);
        }
      };
      ut.T !== null ? l(!0) : u.isTransition = !1, a(u), l = e.pending, l === null ? (u.next = e.pending = u, bd(e, u)) : (u.next = l.next, e.pending = l.next = u);
    }
  }
  function bd(t, e) {
    var l = e.action, a = e.payload, n = t.state;
    if (e.isTransition) {
      var u = ut.T, i = {};
      i.types = u !== null ? u.types : null, ut.T = i;
      try {
        var c = l(n, a), h = ut.S;
        h !== null && h(i, c), pd(t, e, c);
      } catch (x) {
        zf(t, e, x);
      } finally {
        u !== null && i.types !== null && (u.types = i.types), ut.T = u;
      }
    } else
      try {
        u = l(n, a), pd(t, e, u);
      } catch (x) {
        zf(t, e, x);
      }
  }
  function pd(t, e, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(a) {
        Sd(t, e, a);
      },
      function(a) {
        return zf(t, e, a);
      }
    ) : Sd(t, e, l);
  }
  function Sd(t, e, l) {
    e.status = "fulfilled", e.value = l, xd(e), t.state = l, e = t.pending, e !== null && (l = e.next, l === e ? t.pending = null : (l = l.next, e.next = l, bd(t, l)));
  }
  function zf(t, e, l) {
    var a = t.pending;
    if (t.pending = null, a !== null) {
      a = a.next;
      do
        e.status = "rejected", e.reason = l, xd(e), e = e.next;
      while (e !== a);
    }
    t.action = null;
  }
  function xd(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function Td(t, e) {
    return e;
  }
  function Md(t, e) {
    if (Qt) {
      var l = Te.formState;
      if (l !== null) {
        t: {
          var a = Ht;
          if (Qt) {
            if (ze) {
              e: {
                for (var n = ze, u = Da; n.nodeType !== 8; ) {
                  if (!u) {
                    n = null;
                    break e;
                  }
                  if (n = Ua(
                    n.nextSibling
                  ), n === null) {
                    n = null;
                    break e;
                  }
                }
                u = n.data, n = u === "F!" || u === "F" ? n : null;
              }
              if (n) {
                ze = Ua(
                  n.nextSibling
                ), a = n.data === "F!";
                break t;
              }
            }
            jn(a);
          }
          a = !1;
        }
        a && (e = l[0]);
      }
    }
    return l = Jl(), l.memoizedState = l.baseState = e, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Td,
      lastRenderedState: e
    }, l.queue = a, l = jd.bind(
      null,
      Ht,
      a
    ), a.dispatch = l, a = wf(!1), u = Cf.bind(
      null,
      Ht,
      !1,
      a.queue
    ), a = Jl(), n = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, a.queue = n, l = Hg.bind(
      null,
      Ht,
      n,
      u,
      l
    ), n.dispatch = l, a.memoizedState = t, [e, l, !1];
  }
  function Ed(t) {
    var e = Pe();
    return wd(e, ye, t);
  }
  function wd(t, e, l) {
    if (e = Mf(
      t,
      e,
      Td
    )[0], t = Vo(_n)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var a = Qi(e);
      } catch (i) {
        throw i === Wu ? Bo : i;
      }
    else a = e;
    e = Pe();
    var n = e.queue, u = n.dispatch;
    return l !== e.memoizedState && (Ht.flags |= 2048, ti(
      9,
      { destroy: void 0 },
      Lg.bind(null, n, l),
      null
    )), [a, u, t];
  }
  function Lg(t, e) {
    t.action = e;
  }
  function zd(t) {
    var e = Pe(), l = ye;
    if (l !== null)
      return wd(e, l, t);
    Pe(), e = e.memoizedState, l = Pe();
    var a = l.queue.dispatch;
    return l.memoizedState = t, [e, a, !1];
  }
  function ti(t, e, l, a) {
    return t = { tag: t, create: l, deps: a, inst: e, next: null }, e = Ht.updateQueue, e === null && (e = jo(), Ht.updateQueue = e), l = e.lastEffect, l === null ? e.lastEffect = t.next = t : (a = l.next, l.next = t, t.next = a, e.lastEffect = t), t;
  }
  function Ad() {
    return Pe().memoizedState;
  }
  function Zo(t, e, l, a) {
    var n = Jl();
    Ht.flags |= t, n.memoizedState = ti(
      1 | e,
      { destroy: void 0 },
      l,
      a === void 0 ? null : a
    );
  }
  function Ko(t, e, l, a) {
    var n = Pe();
    a = a === void 0 ? null : a;
    var u = n.memoizedState.inst;
    ye !== null && a !== null && yf(a, ye.memoizedState.deps) ? n.memoizedState = ti(e, u, l, a) : (Ht.flags |= t, n.memoizedState = ti(
      1 | e,
      u,
      l,
      a
    ));
  }
  function Rd(t, e) {
    Zo(8390656, 8, t, e);
  }
  function Af(t, e) {
    Ko(2048, 8, t, e);
  }
  function Xg(t) {
    Ht.flags |= 4;
    var e = Ht.updateQueue;
    if (e === null)
      e = jo(), Ht.updateQueue = e, e.events = [t];
    else {
      var l = e.events;
      l === null ? e.events = [t] : l.push(t);
    }
  }
  function Od(t) {
    var e = Pe().memoizedState;
    return Xg({ ref: e, nextImpl: t }), function() {
      if ((oe & 2) !== 0) throw Error(d(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function Nd(t, e) {
    return Ko(4, 2, t, e);
  }
  function _d(t, e) {
    return Ko(4, 4, t, e);
  }
  function Cd(t, e) {
    if (typeof e == "function") {
      t = t();
      var l = e(t);
      return function() {
        typeof l == "function" ? l() : e(null);
      };
    }
    if (e != null)
      return t = t(), e.current = t, function() {
        e.current = null;
      };
  }
  function Dd(t, e, l) {
    l = l != null ? l.concat([t]) : null, Ko(4, 4, Cd.bind(null, e, t), l);
  }
  function Rf() {
  }
  function Bd(t, e) {
    var l = Pe();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    return e !== null && yf(e, a[1]) ? a[0] : (l.memoizedState = [t, e], t);
  }
  function Ud(t, e) {
    var l = Pe();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    if (e !== null && yf(e, a[1]))
      return a[0];
    if (a = t(), Nu) {
      oa(!0);
      try {
        t();
      } finally {
        oa(!1);
      }
    }
    return l.memoizedState = [a, e], a;
  }
  function Of(t, e, l) {
    return l === void 0 || (Nn & 1073741824) !== 0 && (Wt & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = l, t = Zh(), Ht.lanes |= t, tu |= t, l);
  }
  function Hd(t, e, l, a) {
    return va(l, e) ? l : Fn.current !== null ? (t = Of(t, l, a), va(t, e) || (ol = !0), t) : (Nn & 106) === 0 || (Nn & 1073741824) !== 0 && (Wt & 261930) === 0 ? (ol = !0, t.memoizedState = l) : (t = Zh(), Ht.lanes |= t, tu |= t, e);
  }
  function Ld(t, e, l, a, n) {
    var u = at.p;
    at.p = u !== 0 && 8 > u ? u : 8;
    var i = ut.T, c = {};
    c.types = i !== null ? i.types : null, ut.T = c, Cf(t, !1, e, l);
    try {
      var h = n(), x = ut.S;
      if (x !== null && x(c, h), h !== null && typeof h == "object" && typeof h.then == "function") {
        var A = Dg(
          h,
          a
        );
        Vi(
          t,
          e,
          A,
          xa(t)
        );
      } else
        Vi(
          t,
          e,
          a,
          xa(t)
        );
    } catch (U) {
      Vi(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: U },
        xa()
      );
    } finally {
      at.p = u, i !== null && c.types !== null && (i.types = c.types), ut.T = i;
    }
  }
  function Yg() {
  }
  function Nf(t, e, l, a) {
    if (t.tag !== 5) throw Error(d(476));
    var n = Xd(t).queue;
    Ld(
      t,
      n,
      e,
      Hl,
      l === null ? Yg : function() {
        return Yd(t), l(a);
      }
    );
  }
  function Xd(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: Hl,
      baseState: Hl,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: _n,
        lastRenderedState: Hl
      },
      next: null
    };
    var l = {};
    return e.next = {
      memoizedState: l,
      baseState: l,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: _n,
        lastRenderedState: l
      },
      next: null
    }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
  }
  function Yd(t) {
    var e = Xd(t);
    e.next === null && (e = t.alternate.memoizedState), Vi(
      t,
      e.next.queue,
      {},
      xa()
    );
  }
  function _f() {
    return Nl(pi);
  }
  function qd() {
    return Pe().memoizedState;
  }
  function Gd() {
    return Pe().memoizedState;
  }
  function qg(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var l = xa();
          t = Kn(l);
          var a = Jn(e, t, l);
          a !== null && (ua(a, e, l), Xi(a, e, l)), e = { cache: nf() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function Gg(t, e, l) {
    var a = xa();
    l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Jo(t) ? Qd(e, l) : (l = kc(t, e, l, a), l !== null && (ua(l, t, a), Vd(l, e, a)));
  }
  function jd(t, e, l) {
    var a = xa();
    Vi(t, e, l, a);
  }
  function Vi(t, e, l, a) {
    var n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Jo(t)) Qd(e, n);
    else {
      var u = t.alternate;
      if (t.lanes === 0 && (u === null || u.lanes === 0) && (u = e.lastRenderedReducer, u !== null))
        try {
          var i = e.lastRenderedState, c = u(i, l);
          if (n.hasEagerState = !0, n.eagerState = c, va(c, i))
            return Eo(t, e, n, 0), Te === null && Mo(), !1;
        } catch {
        }
      if (l = kc(t, e, n, a), l !== null)
        return ua(l, t, a), Vd(l, e, a), !0;
    }
    return !1;
  }
  function Cf(t, e, l, a) {
    if (a = {
      lane: 2,
      revertLane: Ts(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Jo(t)) {
      if (e) throw Error(d(479));
    } else
      e = kc(
        t,
        l,
        a,
        2
      ), e !== null && ua(e, t, 2);
  }
  function Jo(t) {
    var e = t.alternate;
    return t === Ht || e !== null && e === Ht;
  }
  function Qd(t, e) {
    Iu = qo = !0;
    var l = t.pending;
    l === null ? e.next = e : (e.next = l.next, l.next = e), t.pending = e;
  }
  function Vd(t, e, l) {
    if ((l & 4194048) !== 0) {
      var a = e.lanes;
      a &= t.pendingLanes, l |= a, e.lanes = l, Tn(t, l);
    }
  }
  var Fo = {
    readContext: Nl,
    use: Qo,
    useCallback: Fe,
    useContext: Fe,
    useEffect: Fe,
    useImperativeHandle: Fe,
    useLayoutEffect: Fe,
    useInsertionEffect: Fe,
    useMemo: Fe,
    useReducer: Fe,
    useRef: Fe,
    useState: Fe,
    useDebugValue: Fe,
    useDeferredValue: Fe,
    useTransition: Fe,
    useSyncExternalStore: Fe,
    useId: Fe,
    useHostTransitionStatus: Fe,
    useFormState: Fe,
    useActionState: Fe,
    useOptimistic: Fe,
    useMemoCache: Fe,
    useCacheRefresh: Fe,
    useEffectEvent: Fe
  }, Zd = {
    readContext: Nl,
    use: Qo,
    useCallback: function(t, e) {
      return Jl().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: Nl,
    useEffect: Rd,
    useImperativeHandle: function(t, e, l) {
      l = l != null ? l.concat([t]) : null, Zo(
        4194308,
        4,
        Cd.bind(null, e, t),
        l
      );
    },
    useLayoutEffect: function(t, e) {
      return Zo(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      Zo(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var l = Jl();
      e = e === void 0 ? null : e;
      var a = t();
      if (Nu) {
        oa(!0);
        try {
          t();
        } finally {
          oa(!1);
        }
      }
      return l.memoizedState = [a, e], a;
    },
    useReducer: function(t, e, l) {
      var a = Jl();
      if (l !== void 0) {
        var n = l(e);
        if (Nu) {
          oa(!0);
          try {
            l(e);
          } finally {
            oa(!1);
          }
        }
      } else n = e;
      return a.memoizedState = a.baseState = n, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: n
      }, a.queue = t, t = t.dispatch = Gg.bind(
        null,
        Ht,
        t
      ), [a.memoizedState, t];
    },
    useRef: function(t) {
      var e = Jl();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = wf(t);
      var e = t.queue, l = jd.bind(null, Ht, e);
      return e.dispatch = l, [t.memoizedState, l];
    },
    useDebugValue: Rf,
    useDeferredValue: function(t, e) {
      var l = Jl();
      return Of(l, t, e);
    },
    useTransition: function() {
      var t = wf(!1);
      return t = Ld.bind(
        null,
        Ht,
        t.queue,
        !0,
        !1
      ), Jl().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, l) {
      var a = Ht, n = Jl();
      if (Qt) {
        if (l === void 0)
          throw Error(d(407));
        l = l();
      } else {
        if (l = e(), Te === null)
          throw Error(d(349));
        (Wt & 127) !== 0 || dd(a, e, l);
      }
      n.memoizedState = l;
      var u = { value: l, getSnapshot: e };
      return n.queue = u, Rd(md.bind(null, a, u, t), [
        t
      ]), a.flags |= 2048, ti(
        9,
        { destroy: void 0 },
        hd.bind(
          null,
          a,
          u,
          l,
          e
        ),
        null
      ), l;
    },
    useId: function() {
      var t = Jl(), e = Te.identifierPrefix;
      if (Qt) {
        var l = nn, a = an;
        l = (a & ~(1 << 32 - hl(a) - 1)).toString(32) + l, e = "_" + e + "R_" + l, l = Go++, 0 < l && (e += "H" + l.toString(32)), e += "_";
      } else
        l = Bg++, e = "_" + e + "r_" + l.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: _f,
    useFormState: Md,
    useActionState: Md,
    useOptimistic: function(t) {
      var e = Jl();
      e.memoizedState = e.baseState = t;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return e.queue = l, e = Cf.bind(
        null,
        Ht,
        !0,
        l
      ), l.dispatch = e, [t, e];
    },
    useMemoCache: Tf,
    useCacheRefresh: function() {
      return Jl().memoizedState = qg.bind(
        null,
        Ht
      );
    },
    useEffectEvent: function(t) {
      var e = Jl(), l = { impl: t };
      return e.memoizedState = l, function() {
        if ((oe & 2) !== 0)
          throw Error(d(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, Kd = {
    readContext: Nl,
    use: Qo,
    useCallback: Bd,
    useContext: Nl,
    useEffect: Af,
    useImperativeHandle: Dd,
    useInsertionEffect: Nd,
    useLayoutEffect: _d,
    useMemo: Ud,
    useReducer: Vo,
    useRef: Ad,
    useState: function() {
      return Vo(_n);
    },
    useDebugValue: Rf,
    useDeferredValue: function(t, e) {
      var l = Pe();
      return Hd(
        l,
        ye.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = Vo(_n)[0], e = Pe().memoizedState;
      return [
        typeof t == "boolean" ? t : Qi(t),
        e
      ];
    },
    useSyncExternalStore: rd,
    useId: qd,
    useHostTransitionStatus: _f,
    useFormState: Ed,
    useActionState: Ed,
    useOptimistic: function(t, e) {
      var l = Pe();
      return yd(l, ye, t, e);
    },
    useMemoCache: Tf,
    useCacheRefresh: Gd,
    useEffectEvent: Od
  }, jg = {
    readContext: Nl,
    use: Qo,
    useCallback: Bd,
    useContext: Nl,
    useEffect: Af,
    useImperativeHandle: Dd,
    useInsertionEffect: Nd,
    useLayoutEffect: _d,
    useMemo: Ud,
    useReducer: Ef,
    useRef: Ad,
    useState: function() {
      return Ef(_n);
    },
    useDebugValue: Rf,
    useDeferredValue: function(t, e) {
      var l = Pe();
      return ye === null ? Of(l, t, e) : Hd(
        l,
        ye.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = Ef(_n)[0], e = Pe().memoizedState;
      return [
        typeof t == "boolean" ? t : Qi(t),
        e
      ];
    },
    useSyncExternalStore: rd,
    useId: qd,
    useHostTransitionStatus: _f,
    useFormState: zd,
    useActionState: zd,
    useOptimistic: function(t, e) {
      var l = Pe();
      return ye !== null ? yd(l, ye, t, e) : (l.baseState = t, [t, l.queue.dispatch]);
    },
    useMemoCache: Tf,
    useCacheRefresh: Gd,
    useEffectEvent: Od
  };
  function Df(t, e, l, a) {
    e = t.memoizedState, l = l(a, e), l = l == null ? e : ft({}, e, l), t.memoizedState = l, t.lanes === 0 && (t.updateQueue.baseState = l);
  }
  var Bf = {
    enqueueSetState: function(t, e, l) {
      t = t._reactInternals;
      var a = xa(), n = Kn(a);
      n.payload = e, l != null && (n.callback = l), e = Jn(t, n, a), e !== null && (ua(e, t, a), Xi(e, t, a));
    },
    enqueueReplaceState: function(t, e, l) {
      t = t._reactInternals;
      var a = xa(), n = Kn(a);
      n.tag = 1, n.payload = e, l != null && (n.callback = l), e = Jn(t, n, a), e !== null && (ua(e, t, a), Xi(e, t, a));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var l = xa(), a = Kn(l);
      a.tag = 2, e != null && (a.callback = e), e = Jn(t, a, l), e !== null && (ua(e, t, l), Xi(e, t, l));
    }
  };
  function Jd(t, e, l, a, n, u, i) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(a, u, i) : e.prototype && e.prototype.isPureReactComponent ? !Ni(l, a) || !Ni(n, u) : !0;
  }
  function Fd(t, e, l, a) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(l, a), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(l, a), e.state !== t && Bf.enqueueReplaceState(e, e.state, null);
  }
  function _u(t, e) {
    var l = e;
    if ("ref" in e) {
      l = {};
      for (var a in e)
        a !== "ref" && (l[a] = e[a]);
    }
    if (t = t.defaultProps) {
      l === e && (l = ft({}, l));
      for (var n in t)
        l[n] === void 0 && (l[n] = t[n]);
    }
    return l;
  }
  function kd(t) {
    To(t);
  }
  function Wd(t) {
    console.error(t);
  }
  function $d(t) {
    To(t);
  }
  function ko(t, e) {
    try {
      var l = t.onUncaughtError;
      l(e.value, { componentStack: e.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Id(t, e, l) {
    try {
      var a = t.onCaughtError;
      a(l.value, {
        componentStack: l.stack,
        errorBoundary: e.tag === 1 ? e.stateNode : null
      });
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  function Uf(t, e, l) {
    return l = Kn(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      ko(t, e);
    }, l;
  }
  function Pd(t) {
    return t = Kn(t), t.tag = 3, t;
  }
  function th(t, e, l, a) {
    var n = l.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var u = a.value;
      t.payload = function() {
        return n(u);
      }, t.callback = function() {
        Id(e, l, a);
      };
    }
    var i = l.stateNode;
    i !== null && typeof i.componentDidCatch == "function" && (t.callback = function() {
      Id(e, l, a), typeof n != "function" && (eu === null ? eu = /* @__PURE__ */ new Set([this]) : eu.add(this));
      var c = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: c !== null ? c : ""
      });
    });
  }
  function Qg(t, e, l, a, n) {
    if (l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (e = l.alternate, e !== null && Mu(
        e,
        l,
        n,
        !0
      ), l = _l.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return ql === null ? vc() : l.alternate === null && ke === 0 && (ke = 3), l.flags &= -257, l.flags |= 65536, l.lanes = n, a === Uo ? l.flags |= 16384 : (e = l.updateQueue, e === null ? l.updateQueue = /* @__PURE__ */ new Set([a]) : e.add(a), ps(t, a, n)), !1;
          case 22:
            return l.flags |= 65536, a === Uo ? l.flags |= 16384 : (e = l.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, l.updateQueue = e) : (l = e.retryQueue, l === null ? e.retryQueue = /* @__PURE__ */ new Set([a]) : l.add(a)), ps(t, a, n)), !1;
        }
        throw Error(d(435, l.tag));
      }
      return ps(t, a, n), vc(), !1;
    }
    if (Qt)
      return e = _l.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = n, a !== tf && (t = Error(d(422), { cause: a }), Di(Na(t, l)))) : (a !== tf && (e = Error(d(423), {
        cause: a
      }), Di(
        Na(e, l)
      )), t = t.current.alternate, t.flags |= 65536, n &= -n, t.lanes |= n, a = Na(a, l), n = Uf(
        t.stateNode,
        a,
        n
      ), rf(t, n), ke !== 4 && (ke = 2)), !1;
    var u = Error(d(520), { cause: a });
    if (u = Na(u, l), Ii === null ? Ii = [u] : Ii.push(u), ke !== 4 && (ke = 2), e === null) return !0;
    a = Na(a, l), l = e;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, t = n & -n, l.lanes |= t, t = Uf(l.stateNode, a, t), rf(l, t), !1;
        case 1:
          if (e = l.type, u = l.stateNode, (l.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (eu === null || !eu.has(u))))
            return l.flags |= 65536, n &= -n, l.lanes |= n, n = Pd(n), th(
              n,
              t,
              l,
              a
            ), rf(l, n), !1;
          break;
        case 22:
          if (l.memoizedState !== null)
            return l.flags |= 65536, !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var Hf = Error(d(461)), ol = !1;
  function bl(t, e, l, a) {
    e.child = t === null ? nd(e, null, l, a) : Ou(
      e,
      t.child,
      l,
      a
    );
  }
  function eh(t, e, l, a, n) {
    l = l.render;
    var u = e.ref;
    if ("ref" in a) {
      var i = {};
      for (var c in a)
        c !== "ref" && (i[c] = a[c]);
    } else i = a;
    return Eu(e), a = bf(
      t,
      e,
      l,
      i,
      u,
      n
    ), c = pf(), t !== null && !ol ? (Sf(t, e, n), Cn(t, e, n)) : (Qt && c && Ro(e), e.flags |= 1, bl(t, e, a, n), e.child);
  }
  function lh(t, e, l, a, n) {
    if (t === null) {
      var u = l.type;
      return typeof u == "function" && !Wc(u) && u.defaultProps === void 0 && l.compare === null ? (e.tag = 15, e.type = u, ah(
        t,
        e,
        u,
        a,
        n
      )) : (t = zo(
        l.type,
        null,
        a,
        e,
        e.mode,
        n
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (u = t.child, !Vf(t, n)) {
      var i = u.memoizedProps;
      if (l = l.compare, l = l !== null ? l : Ni, l(i, a) && t.ref === e.ref)
        return Cn(t, e, n);
    }
    return e.flags |= 1, t = zn(u, a), t.ref = e.ref, t.return = e, e.child = t;
  }
  function ah(t, e, l, a, n) {
    if (t !== null) {
      var u = t.memoizedProps;
      if (Ni(u, a) && t.ref === e.ref)
        if (ol = !1, e.pendingProps = a = u, Vf(t, n))
          (t.flags & 131072) !== 0 && (ol = !0);
        else
          return e.lanes = t.lanes, Cn(t, e, n);
    }
    return Lf(
      t,
      e,
      l,
      a,
      n
    );
  }
  function nh(t, e, l, a) {
    var n = a.children, u = t !== null ? t.memoizedState : null;
    if (t === null && e.stateNode === null && (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((e.flags & 128) !== 0) {
        if (u = u !== null ? u.baseLanes | l : l, t !== null) {
          for (a = e.child = t.child, n = 0; a !== null; )
            n = n | a.lanes | a.childLanes, a = a.sibling;
          a = n & ~u;
        } else a = 0, e.child = null;
        return uh(
          t,
          e,
          u,
          l,
          a
        );
      }
      if ((l & 536870912) !== 0)
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && Do(
          e,
          u !== null ? u.cachePool : null
        ), u !== null ? od(e, u) : hf(), cd(e);
      else
        return a = e.lanes = 536870912, uh(
          t,
          e,
          u !== null ? u.baseLanes | l : l,
          l,
          a
        );
    } else
      u !== null ? (Do(e, u.cachePool), od(e, u), Wn(), e.memoizedState = null) : (t !== null && Do(e, null), hf(), Wn());
    return bl(t, e, n, l), e.child;
  }
  function Zi(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function uh(t, e, l, a, n) {
    var u = of();
    return u = u === null ? null : { parent: ul._currentValue, pool: u }, e.memoizedState = {
      baseLanes: l,
      cachePool: u
    }, t !== null && Do(e, null), hf(), cd(e), t !== null && Mu(t, e, a, !0), e.childLanes = n, null;
  }
  function Wo(t, e) {
    return e = $o(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function ih(t, e, l) {
    return Ou(e, t.child, null, l), t = Wo(e, e.pendingProps), t.flags |= 2, ya(e), e.memoizedState = null, t;
  }
  function Vg(t, e, l) {
    var a = e.pendingProps, n = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (Qt) {
        if (a.mode === "hidden")
          return t = Wo(e, a), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, Zi(null, t);
        if (gf(e), (t = ze) ? (t = C0(
          t,
          Da
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: qn !== null ? { id: an, overflow: nn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = Qr(t), l.return = e, e.child = l, Sl = e, ze = null)) : t = null, t === null) throw jn(e);
        return e.lanes = 536870912, null;
      }
      return Wo(e, a);
    }
    var u = t.memoizedState;
    if (u !== null) {
      var i = u.dehydrated;
      if (gf(e), n)
        if (e.flags & 256)
          e.flags &= -257, e = ih(
            t,
            e,
            l
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(d(558));
      else if (ol || Mu(t, e, l, !1), n = (l & t.childLanes) !== 0, ol || n) {
        if (Fn.current === null) {
          if (a = Te, a !== null && (i = Ee(a, l), i !== 0 && i !== u.retryLane))
            throw u.retryLane = i, pu(t, i), ua(a, t, i), Hf;
          vc();
        }
        e = ih(
          t,
          e,
          l
        );
      } else
        t = u.treeContext, ze = Ua(i.nextSibling), Sl = e, Qt = !0, Gn = null, Da = !1, t !== null && Kr(e, t), e = Wo(e, a), e.flags |= 134221824;
      return e;
    }
    return t = zn(t.child, {
      mode: a.mode,
      children: a.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function ei(t, e) {
    var l = e.ref;
    if (l === null)
      t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(d(284));
      (t === null || t.ref !== l) && (e.flags |= 4194816);
    }
  }
  function Lf(t, e, l, a, n) {
    return Eu(e), l = bf(
      t,
      e,
      l,
      a,
      void 0,
      n
    ), a = pf(), t !== null && !ol ? (Sf(t, e, n), Cn(t, e, n)) : (Qt && a && Ro(e), e.flags |= 1, bl(t, e, l, n), e.child);
  }
  function oh(t, e, l, a, n, u) {
    return Eu(e), e.updateQueue = null, l = sd(
      e,
      a,
      l,
      n
    ), fd(t), a = pf(), t !== null && !ol ? (Sf(t, e, u), Cn(t, e, u)) : (Qt && a && Ro(e), e.flags |= 1, bl(t, e, l, u), e.child);
  }
  function ch(t, e, l, a, n) {
    if (Eu(e), e.stateNode === null) {
      var u = Zu, i = l.contextType;
      typeof i == "object" && i !== null && (u = Nl(i)), u = new l(a, u), e.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = Bf, e.stateNode = u, u._reactInternals = e, u = e.stateNode, u.props = a, u.state = e.memoizedState, u.refs = {}, ff(e), i = l.contextType, u.context = typeof i == "object" && i !== null ? Nl(i) : Zu, u.state = e.memoizedState, i = l.getDerivedStateFromProps, typeof i == "function" && (Df(
        e,
        l,
        i,
        a
      ), u.state = e.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (i = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), i !== u.state && Bf.enqueueReplaceState(u, u.state, null), qi(e, a, u, n), Yi(), u.state = e.memoizedState), typeof u.componentDidMount == "function" && (e.flags |= 4194308), a = !0;
    } else if (t === null) {
      u = e.stateNode;
      var c = e.memoizedProps, h = _u(l, c);
      u.props = h;
      var x = u.context, A = l.contextType;
      i = Zu, typeof A == "object" && A !== null && (i = Nl(A));
      var U = l.getDerivedStateFromProps;
      A = typeof U == "function" || typeof u.getSnapshotBeforeUpdate == "function", c = e.pendingProps !== c, A || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (c || x !== i) && Fd(
        e,
        u,
        a,
        i
      ), Zn = !1;
      var b = e.memoizedState;
      u.state = b, qi(e, a, u, n), Yi(), x = e.memoizedState, c || b !== x || Zn ? (typeof U == "function" && (Df(
        e,
        l,
        U,
        a
      ), x = e.memoizedState), (h = Zn || Jd(
        e,
        l,
        h,
        a,
        b,
        x,
        i
      )) ? (A || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = a, e.memoizedState = x), u.props = a, u.state = x, u.context = i, a = h) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), a = !1);
    } else {
      u = e.stateNode, sf(t, e), i = e.memoizedProps, A = _u(l, i), u.props = A, U = e.pendingProps, b = u.context, x = l.contextType, h = Zu, typeof x == "object" && x !== null && (h = Nl(x)), c = l.getDerivedStateFromProps, (x = typeof c == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (i !== U || b !== h) && Fd(
        e,
        u,
        a,
        h
      ), Zn = !1, b = e.memoizedState, u.state = b, qi(e, a, u, n), Yi();
      var w = e.memoizedState;
      i !== U || b !== w || Zn || t !== null && t.dependencies !== null && _o(t.dependencies) ? (typeof c == "function" && (Df(
        e,
        l,
        c,
        a
      ), w = e.memoizedState), (A = Zn || Jd(
        e,
        l,
        A,
        a,
        b,
        w,
        h
      ) || t !== null && t.dependencies !== null && _o(t.dependencies)) ? (x || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(a, w, h), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        a,
        w,
        h
      )), typeof u.componentDidUpdate == "function" && (e.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || i === t.memoizedProps && b === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === t.memoizedProps && b === t.memoizedState || (e.flags |= 1024), e.memoizedProps = a, e.memoizedState = w), u.props = a, u.state = w, u.context = h, a = A) : (typeof u.componentDidUpdate != "function" || i === t.memoizedProps && b === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === t.memoizedProps && b === t.memoizedState || (e.flags |= 1024), a = !1);
    }
    return u = a, ei(t, e), a = (e.flags & 128) !== 0, u || a ? (u = e.stateNode, l = a && typeof l.getDerivedStateFromError != "function" ? null : u.render(), e.flags |= 1, t !== null && a ? (e.child = Ou(
      e,
      t.child,
      null,
      n
    ), e.child = Ou(
      e,
      null,
      l,
      n
    )) : bl(t, e, l, n), e.memoizedState = u.state, t = e.child) : t = Cn(
      t,
      e,
      n
    ), t;
  }
  function fh(t, e, l, a) {
    return xu(), e.flags |= 256, bl(t, e, l, a), e.child;
  }
  var Xf = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Yf(t) {
    return { baseLanes: t, cachePool: Ir() };
  }
  function qf(t, e, l) {
    return t = t !== null ? t.childLanes & ~l : 0, e && (t |= Sa), t;
  }
  function sh(t, e, l) {
    var a = e.pendingProps, n = !1, u = (e.flags & 128) !== 0, i;
    if ((i = u) || (i = t !== null && t.memoizedState === null ? !1 : (Cl.current & 2) !== 0), i && (n = !0, e.flags &= -129), i = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (Qt) {
        if (n ? kn(e) : Wn(), (t = ze) ? (t = C0(
          t,
          Da
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: qn !== null ? { id: an, overflow: nn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = Qr(t), l.return = e, e.child = l, Sl = e, ze = null)) : t = null, t === null) throw jn(e);
        return Ys(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return u = a.children, a = a.fallback, n ? (Wn(), n = e.mode, u = $o(
        { mode: "hidden", children: u },
        n
      ), a = Su(
        a,
        n,
        l,
        null
      ), u.return = e, a.return = e, u.sibling = a, e.child = u, a = e.child, a.memoizedState = Yf(l), a.childLanes = qf(
        t,
        i,
        l
      ), e.memoizedState = Xf, Zi(null, a)) : (kn(e), Gf(e, u));
    }
    var c = t.memoizedState;
    if (c !== null) {
      var h = c.dehydrated;
      if (h !== null)
        return Zg(
          t,
          e,
          u,
          i,
          a,
          h,
          c,
          l
        );
    }
    return n ? (Wn(), n = a.fallback, u = e.mode, c = t.child, h = c.sibling, a = zn(c, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = c.subtreeFlags & 1206910976, h !== null ? n = zn(h, n) : (n = Su(
      n,
      u,
      l,
      null
    ), n.flags |= 2), n.return = e, a.return = e, a.sibling = n, e.child = a, Zi(null, a), a = e.child, n = t.child.memoizedState, n === null ? n = Yf(l) : (u = n.cachePool, u !== null ? (c = ul._currentValue, u = u.parent !== c ? { parent: c, pool: c } : u) : u = Ir(), n = {
      baseLanes: n.baseLanes | l,
      cachePool: u
    }), a.memoizedState = n, a.childLanes = qf(
      t,
      i,
      l
    ), e.memoizedState = Xf, Zi(t.child, a)) : (kn(e), l = t.child, t = l.sibling, l = zn(l, {
      mode: "visible",
      children: a.children
    }), l.return = e, l.sibling = null, t !== null && (i = e.deletions, i === null ? (e.deletions = [t], e.flags |= 16) : i.push(t)), e.child = l, e.memoizedState = null, l);
  }
  function Gf(t, e) {
    return e = $o(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function $o(t, e) {
    return t = ea(22, t, null, e), t.lanes = 0, t;
  }
  function Io(t, e, l) {
    return Ou(e, t.child, null, l), t = Gf(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function Zg(t, e, l, a, n, u, i, c) {
    if (l)
      return e.flags & 256 ? (kn(e), e.flags &= -257, Io(
        t,
        e,
        c
      )) : e.memoizedState !== null ? (Wn(), e.child = t.child, e.flags |= 128, null) : (Wn(), u = n.fallback, i = e.mode, n = $o(
        { mode: "visible", children: n.children },
        i
      ), u = Su(
        u,
        i,
        c,
        null
      ), u.flags |= 2, n.return = e, u.return = e, n.sibling = u, e.child = n, Ou(e, t.child, null, c), n = e.child, n.memoizedState = Yf(c), n.childLanes = qf(
        t,
        a,
        c
      ), e.memoizedState = Xf, Zi(null, n));
    if (kn(e), Ys(u)) {
      if (a = u.nextSibling && u.nextSibling.dataset, a) var h = a.dgst;
      return a = h, a !== "" && (n = Error(d(419)), n.stack = "", n.digest = a, Di({ value: n, source: null, stack: null })), Io(
        t,
        e,
        c
      );
    }
    if (ol || Mu(t, e, c, !1), a = (c & t.childLanes) !== 0, ol || a) {
      if (Fn.current !== null)
        return Io(
          t,
          e,
          c
        );
      if (a = Te, a !== null && (n = Ee(
        a,
        c
      ), n !== 0 && n !== i.retryLane))
        throw i.retryLane = n, pu(t, n), ua(a, t, n), Hf;
      return Xs(u) || vc(), Io(
        t,
        e,
        c
      );
    }
    return Xs(u) ? (e.flags |= 192, e.child = t.child, null) : (t = i.treeContext, ze = Ua(u.nextSibling), Sl = e, Qt = !0, Gn = null, Da = !1, t !== null && Kr(e, t), e = Gf(
      e,
      n.children
    ), e.flags |= 134221824, e);
  }
  function rh(t, e, l) {
    t.lanes |= e;
    var a = t.alternate;
    a !== null && (a.lanes |= e), No(t.return, e, l);
  }
  function dh(t) {
    for (var e = null; t !== null; ) {
      var l = t.alternate;
      l !== null && Yo(l) === null && (e = t), t = t.sibling;
    }
    return e;
  }
  function Po(t, e, l, a, n, u) {
    var i = t.memoizedState;
    i === null ? t.memoizedState = {
      isBackwards: e,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: l,
      tailMode: n,
      treeForkCount: u
    } : (i.isBackwards = e, i.rendering = null, i.renderingStartTime = 0, i.last = a, i.tail = l, i.tailMode = n, i.treeForkCount = u);
  }
  function jf(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var l = e.sibling;
      e.sibling = t.child, t.child = e, e = l;
    }
  }
  function Qf(t, e, l) {
    var a = e.pendingProps, n = a.revealOrder, u = a.tail;
    a = a.children;
    var i = Cl.current;
    if (e.flags & 128)
      return Gi(e, i), null;
    var c = (i & 2) !== 0;
    if (c ? (i = i & 1 | 2, e.flags |= 128) : i &= 1, Gi(e, i), n === "backwards" && t !== null ? (jf(t), bl(t, e, a, l), jf(t)) : bl(t, e, a, l), a = Qt ? Ci : 0, !c && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && rh(t, l, e);
        else if (t.tag === 19)
          rh(t, l, e);
        else if (t.child !== null) {
          t.child.return = t, t = t.child;
          continue;
        }
        if (t === e) break t;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e)
            break t;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    switch (n) {
      case "backwards":
        l = dh(e.child), l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null, jf(e)), Po(
          e,
          !0,
          n,
          null,
          u,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (l = null, n = e.child, e.child = null; n !== null; ) {
          if (t = n.alternate, t !== null && Yo(t) === null) {
            e.child = n;
            break;
          }
          t = n.sibling, n.sibling = l, l = n, n = t;
        }
        Po(
          e,
          !0,
          l,
          null,
          u,
          a
        );
        break;
      case "together":
        Po(
          e,
          !1,
          null,
          null,
          void 0,
          a
        );
        break;
      case "independent":
        e.memoizedState = null;
        break;
      default:
        l = dh(e.child), l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null), Po(
          e,
          !1,
          n,
          l,
          u,
          a
        );
    }
    return e.child;
  }
  function hh(t, e, l) {
    var a = e.pendingProps;
    return Qn(e, e.type, a.value), bl(t, e, a.children, l), e.child;
  }
  function Cn(t, e, l) {
    if (t !== null && (e.dependencies = t.dependencies), tu |= e.lanes, (l & e.childLanes) === 0)
      if (t !== null) {
        if (Mu(
          t,
          e,
          l,
          !1
        ), (l & e.childLanes) === 0)
          return null;
      } else return null;
    if (t !== null && e.child !== t.child)
      throw Error(d(153));
    if (e.child !== null) {
      for (t = e.child, l = zn(t, t.pendingProps), e.child = l, l.return = e; t.sibling !== null; )
        t = t.sibling, l = l.sibling = zn(t, t.pendingProps), l.return = e;
      l.sibling = null;
    }
    return e.child;
  }
  function Vf(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && _o(t)));
  }
  function Kg(t, e, l) {
    switch (e.tag) {
      case 3:
        fl(e, e.stateNode.containerInfo), Qn(e, ul, t.memoizedState.cache), xu();
        break;
      case 27:
      case 5:
        Pl(e);
        break;
      case 4:
        fl(e, e.stateNode.containerInfo);
        break;
      case 10:
        Qn(
          e,
          e.type,
          e.memoizedProps.value
        );
        break;
      case 31:
        if (e.memoizedState !== null)
          return e.flags |= 128, gf(e), null;
        break;
      case 13:
        var a = e.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return kn(e), e.flags |= 128, null;
          a = Mu(
            t,
            e,
            l,
            !1
          );
          var n = e.child.childLanes;
          return a || (l & n) !== 0 ? sh(t, e, l) : (kn(e), t = Cn(
            t,
            e,
            l
          ), t !== null ? t.sibling : null);
        }
        kn(e);
        break;
      case 19:
        if (e.flags & 128)
          return Qf(
            t,
            e,
            l
          );
        if (n = (t.flags & 128) !== 0, a = (l & e.childLanes) !== 0, a || (Mu(
          t,
          e,
          l,
          !1
        ), a = (l & e.childLanes) !== 0), n) {
          if (a)
            return Qf(
              t,
              e,
              l
            );
          e.flags |= 128;
        }
        if (n = e.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), Gi(e, Cl.current), a) break;
        return null;
      case 22:
        return e.lanes = 0, nh(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        Qn(e, ul, t.memoizedState.cache);
    }
    return Cn(t, e, l);
  }
  function mh(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        ol = !0;
      else {
        if (!Vf(t, l) && (e.flags & 128) === 0)
          return ol = !1, Kg(
            t,
            e,
            l
          );
        ol = (t.flags & 131072) !== 0;
      }
    else
      ol = !1, Qt && (e.flags & 1048576) !== 0 && Zr(e, Ci, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var a = e.pendingProps;
          if (t = Au(e.elementType), e.type = t, typeof t == "function")
            Wc(t) ? (a = _u(t, a), e.tag = 1, e = ch(
              null,
              e,
              t,
              a,
              l
            )) : (e.tag = 0, e = Lf(
              null,
              e,
              t,
              a,
              l
            ));
          else {
            if (t != null) {
              var n = t.$$typeof;
              if (n === L) {
                e.tag = 11, e = eh(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              } else if (n === rt) {
                e.tag = 14, e = lh(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              } else if (n === dt) {
                e.tag = 10, e.type = t, e = hh(
                  null,
                  e,
                  l
                );
                break t;
              }
            }
            throw e = qt(t) || t, Error(d(306, e, ""));
          }
        }
        return e;
      case 0:
        return Lf(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 1:
        return a = e.type, n = _u(
          a,
          e.pendingProps
        ), ch(
          t,
          e,
          a,
          n,
          l
        );
      case 3:
        t: {
          if (fl(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(d(387));
          a = e.pendingProps;
          var u = e.memoizedState;
          n = u.element, sf(t, e), qi(e, a, null, l);
          var i = e.memoizedState;
          if (a = i.cache, Qn(e, ul, a), a !== u.cache && af(
            e,
            [ul],
            l,
            !0
          ), Yi(), a = i.element, u.isDehydrated)
            if (u = {
              element: a,
              isDehydrated: !1,
              cache: i.cache
            }, e.updateQueue.baseState = u, e.memoizedState = u, e.flags & 256) {
              e = fh(
                t,
                e,
                a,
                l
              );
              break t;
            } else if (a !== n) {
              n = Na(
                Error(d(424)),
                e
              ), Di(n), e = fh(
                t,
                e,
                a,
                l
              );
              break t;
            } else
              for (t = e.stateNode.containerInfo, t.nodeType === 9 ? t = t.body : t = t.nodeName === "HTML" ? t.ownerDocument.body : t, ze = Ua(t.firstChild), Sl = e, Qt = !0, Gn = null, Da = !0, l = nd(
                e,
                null,
                a,
                l
              ), e.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
          else {
            if (xu(), a === n) {
              e = Cn(
                t,
                e,
                l
              );
              break t;
            }
            bl(t, e, a, l);
          }
          e = e.child;
        }
        return e;
      case 26:
        return ei(t, e), t === null ? (l = Y0(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = l : Qt || (e.stateNode = b0(
          e.type,
          e.pendingProps,
          $l.current,
          e
        )) : e.memoizedState = Y0(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return Pl(e), t === null && Qt && (a = e.stateNode = U0(
          e.type,
          e.pendingProps,
          $l.current
        ), Sl = e, Da = !0, n = ze, nu(e.type) ? (qs = n, ze = Ua(a.firstChild)) : ze = n), bl(
          t,
          e,
          e.pendingProps.children,
          l
        ), ei(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && Qt && ((n = a = ze) && (a = qv(
          a,
          e.type,
          e.pendingProps,
          Da
        ), a !== null ? (e.stateNode = a, Sl = e, ze = Ua(a.firstChild), Da = !1, n = !0) : n = !1), n || jn(e)), Pl(e), n = e.type, u = e.pendingProps, i = t !== null ? t.memoizedProps : null, a = u.children, _s(n, u) ? a = null : i !== null && _s(n, i) && (e.flags |= 32), e.memoizedState !== null && (n = bf(
          t,
          e,
          Ug,
          null,
          null,
          l
        ), pi._currentValue = n), ei(t, e), bl(t, e, a, l), e.child;
      case 6:
        return t === null && Qt && ((t = l = ze) && (l = Gv(
          l,
          e.pendingProps,
          Da
        ), l !== null ? (e.stateNode = l, Sl = e, ze = null, t = !0) : t = !1), t || jn(e)), null;
      case 13:
        return sh(t, e, l);
      case 4:
        return fl(
          e,
          e.stateNode.containerInfo
        ), a = e.pendingProps, t === null ? e.child = Ou(
          e,
          null,
          a,
          l
        ) : bl(t, e, a, l), e.child;
      case 11:
        return eh(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 7:
        return a = e.pendingProps, ei(t, e), bl(t, e, a, l), e.child;
      case 8:
        return bl(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 12:
        return bl(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 10:
        return hh(t, e, l);
      case 9:
        return n = e.type._context, a = e.pendingProps.children, Eu(e), n = Nl(n), a = a(n), e.flags |= 1, bl(t, e, a, l), e.child;
      case 14:
        return lh(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 15:
        return ah(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 19:
        return Qf(t, e, l);
      case 31:
        return Vg(t, e, l);
      case 22:
        return nh(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        return Eu(e), a = Nl(ul), t === null ? (n = of(), n === null && (n = Te, u = nf(), n.pooledCache = u, u.refCount++, u !== null && (n.pooledCacheLanes |= l), n = u), e.memoizedState = { parent: a, cache: n }, ff(e), Qn(e, ul, n)) : ((t.lanes & l) !== 0 && (sf(t, e), qi(e, null, null, l), Yi()), n = t.memoizedState, u = e.memoizedState, n.parent !== a ? (n = { parent: a, cache: a }, e.memoizedState = n, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = n), Qn(e, ul, a)) : (a = u.cache, Qn(e, ul, a), a !== n.cache && af(
          e,
          [ul],
          l,
          !0
        ))), bl(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 30:
        return e.stateNode === null && (e.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), a = e.pendingProps, a.name != null && a.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : Qt && Ro(e), t !== null && t.memoizedProps.name !== a.name ? e.flags |= 4194816 : ei(t, e), bl(t, e, a.children, l), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(d(156, e.tag));
  }
  function Dn(t) {
    t.flags |= 4;
  }
  function Zf(t, e, l, a, n) {
    var u;
    if ((u = (t.mode & 32) !== 0) && (u = l === null ? Q0(e, a) : Q0(e, a) && (a.src !== l.src || a.srcSet !== l.srcSet)), u) {
      if (t.flags |= 16777216, (n & 335544128) === n)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (kh()) t.flags |= 8192;
        else
          throw Ru = Uo, cf;
    } else t.flags &= -16777217;
  }
  function gh(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !V0(e))
      if (kh()) t.flags |= 8192;
      else
        throw Ru = Uo, cf;
  }
  function tc(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? Sn() : 536870912, t.lanes |= e, ii |= e);
  }
  function Ki(t, e) {
    if (!Qt)
      switch (t.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var l = t.tail, a = null; l !== null; )
            l.alternate !== null && (a = l), l = l.sibling;
          a === null ? e || t.tail === null ? t.tail = null : t.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (e = t.tail, l = null; e !== null; )
            e.alternate !== null && (l = e), e = e.sibling;
          l === null ? t.tail = null : l.sibling = null;
      }
  }
  function Ae(t) {
    var e = t.alternate !== null && t.alternate.child === t.child, l = 0, a = 0;
    if (e)
      for (var n = t.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags & 1206910976, a |= n.flags & 1206910976, n.return = t, n = n.sibling;
    else
      for (n = t.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags, a |= n.flags, n.return = t, n = n.sibling;
    return t.subtreeFlags |= a, t.childLanes = l, e;
  }
  function Jg(t, e, l) {
    var a = e.pendingProps;
    switch (Pc(e), e.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Ae(e), null;
      case 1:
        return Ae(e), null;
      case 3:
        return l = e.stateNode, a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), On(ul), Il(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (t === null || t.child === null) && (Fu(e) ? Dn(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, ef())), Ae(e), null;
      case 26:
        var n = e.type, u = e.memoizedState;
        return t === null ? (Dn(e), u !== null ? (Ae(e), gh(e, u)) : (Ae(e), Zf(
          e,
          n,
          null,
          a,
          l
        ))) : u ? u !== t.memoizedState ? (Dn(e), Ae(e), gh(e, u)) : (Ae(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== a && Dn(e), Ae(e), Zf(
          e,
          n,
          t,
          a,
          l
        )), null;
      case 27:
        if (Ea(e), l = $l.current, n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && Dn(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(d(166));
            return Ae(e), e.subtreeFlags &= -33554433, null;
          }
          t = j.current, Fu(e) ? Jr(e) : (t = U0(n, a, l), e.stateNode = t, Dn(e));
        }
        return Ae(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (Ea(e), n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && Dn(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(d(166));
            return Ae(e), e.subtreeFlags &= -33554433, null;
          }
          if (u = j.current, Fu(e))
            Jr(e);
          else {
            var i = ao(
              $l.current
            );
            switch (u) {
              case 1:
                u = i.createElementNS(
                  "http://www.w3.org/2000/svg",
                  n
                );
                break;
              case 2:
                u = i.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  n
                );
                break;
              default:
                switch (n) {
                  case "svg":
                    u = i.createElementNS(
                      "http://www.w3.org/2000/svg",
                      n
                    );
                    break;
                  case "math":
                    u = i.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      n
                    );
                    break;
                  case "script":
                    u = i.createElement("div"), u.innerHTML = "<script><\/script>", u = u.removeChild(
                      u.firstChild
                    );
                    break;
                  case "select":
                    u = typeof a.is == "string" ? i.createElement("select", {
                      is: a.is
                    }) : i.createElement("select"), a.multiple ? u.multiple = !0 : a.size && (u.size = a.size);
                    break;
                  default:
                    u = typeof a.is == "string" ? i.createElement(n, { is: a.is }) : i.createElement(n);
                }
            }
            u[Oe] = e, u[gl] = a;
            t: for (i = e.child; i !== null; ) {
              if (i.tag === 5 || i.tag === 6)
                u.appendChild(i.stateNode);
              else if (i.tag !== 4 && i.tag !== 27 && i.child !== null) {
                i.child.return = i, i = i.child;
                continue;
              }
              if (i === e) break t;
              for (; i.sibling === null; ) {
                if (i.return === null || i.return === e)
                  break t;
                i = i.return;
              }
              i.sibling.return = i.return, i = i.sibling;
            }
            e.stateNode = u;
            t: switch (Bl(u, n, a), n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break t;
              case "img":
                a = !0;
                break t;
              default:
                a = !1;
            }
            a && Dn(e);
          }
        }
        return Ae(e), e.subtreeFlags &= -33554433, Zf(
          e,
          e.type,
          t === null ? null : t.memoizedProps,
          e.pendingProps,
          l
        ), null;
      case 6:
        if (t && e.stateNode != null)
          t.memoizedProps !== a && Dn(e);
        else {
          if (typeof a != "string" && e.stateNode === null)
            throw Error(d(166));
          if (t = $l.current, Fu(e)) {
            if (t = e.stateNode, l = e.memoizedProps, a = null, n = Sl, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            t[Oe] = e, t = !!(t.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || m0(t.nodeValue, l)), t || jn(e, !0);
          } else
            t = ao(t).createTextNode(
              a
            ), t[Oe] = e, e.stateNode = t;
        }
        return Ae(e), null;
      case 31:
        if (l = e.memoizedState, t === null || t.memoizedState !== null) {
          if (a = Fu(e), l !== null) {
            if (t === null) {
              if (!a) throw Error(d(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(d(557));
              t[Oe] = e;
            } else
              xu(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Ae(e), t = !1;
          } else
            l = ef(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = l), t = !0;
          if (!t)
            return e.flags & 256 ? (ya(e), e) : (ya(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(d(558));
        }
        return Ae(e), null;
      case 13:
        if (a = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (n = Fu(e), a !== null && a.dehydrated !== null) {
            if (t === null) {
              if (!n) throw Error(d(318));
              if (n = e.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(d(317));
              n[Oe] = e;
            } else
              xu(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Ae(e), n = !1;
          } else
            n = ef(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return e.flags & 256 ? (ya(e), e) : (ya(e), null);
        }
        return ya(e), (e.flags & 128) !== 0 ? (e.lanes = l, e) : (l = a !== null, t = t !== null && t.memoizedState !== null, l && (a = e.child, n = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool), u = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (u = a.memoizedState.cachePool.pool), u !== n && (a.flags |= 2048)), l !== t && l && (e.child.flags |= 8192), tc(e, e.updateQueue), Ae(e), null);
      case 4:
        return Il(), t === null && zs(e.stateNode.containerInfo), e.flags |= 67108864, Ae(e), null;
      case 10:
        return On(e.type), Ae(e), null;
      case 19:
        if (vf(e), a = e.memoizedState, a === null) return Ae(e), null;
        if (n = (e.flags & 128) !== 0, u = a.rendering, u === null)
          if (n) Ki(a, !1);
          else {
            if (ke !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (u = Yo(t), u !== null) {
                  for (e.flags |= 128, Ki(a, !1), t = u.updateQueue, e.updateQueue = t, tc(e, t), e.subtreeFlags = 0, t = l, l = e.child; l !== null; )
                    jr(l, t), l = l.sibling;
                  return Gi(
                    e,
                    Cl.current & 1 | 2
                  ), Qt && An(e, a.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            a.tail !== null && rl() > dc && (e.flags |= 128, n = !0, Ki(a, !1), e.lanes = 4194304);
          }
        else {
          if (!n)
            if (t = Yo(u), t !== null) {
              if (e.flags |= 128, n = !0, t = t.updateQueue, e.updateQueue = t, tc(e, t), Ki(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !u.alternate && !Qt)
                return Ae(e), null;
            } else
              2 * rl() - a.renderingStartTime > dc && l !== 536870912 && (e.flags |= 128, n = !0, Ki(a, !1), e.lanes = 4194304);
          a.isBackwards ? (u.sibling = e.child, e.child = u) : (t = a.last, t !== null ? t.sibling = u : e.child = u, a.last = u);
        }
        if (a.tail !== null) {
          t = a.tail;
          t: {
            for (l = t; l !== null; ) {
              if (l.alternate !== null) {
                l = !1;
                break t;
              }
              l = l.sibling;
            }
            l = !0;
          }
          return a.rendering = t, a.tail = t.sibling, a.renderingStartTime = rl(), t.sibling = null, u = Cl.current, u = n ? u & 1 | 2 : u & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !l || Qt ? Gi(e, u) : (l = u, Zt(_l, e), Zt(Cl, l), ql === null && (ql = e)), Qt && An(e, a.treeForkCount), t;
        }
        return Ae(e), null;
      case 22:
      case 23:
        return ya(e), mf(), a = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== a && (e.flags |= 8192) : a && (e.flags |= 8192), a ? (l & 536870912) !== 0 && (e.flags & 128) === 0 && (Ae(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : Ae(e), l = e.updateQueue, l !== null && tc(e, l.retryQueue), l = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), a = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), a !== l && (e.flags |= 2048), t !== null && te(zu), null;
      case 24:
        return l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), On(ul), Ae(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, Ae(e), null;
    }
    throw Error(d(156, e.tag));
  }
  function Fg(t, e) {
    switch (Pc(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return On(ul), Il(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return Ea(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (ya(e), e.alternate === null)
            throw Error(d(340));
          xu();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (ya(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(d(340));
          xu();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return vf(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return Il(), null;
      case 10:
        return On(e.type), null;
      case 22:
      case 23:
        return ya(e), mf(), t !== null && te(zu), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return On(ul), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function vh(t, e) {
    switch (Pc(e), e.tag) {
      case 3:
        On(ul), Il();
        break;
      case 26:
      case 27:
      case 5:
        Ea(e);
        break;
      case 4:
        Il();
        break;
      case 31:
        e.memoizedState !== null && ya(e);
        break;
      case 13:
        ya(e);
        break;
      case 19:
        vf(e);
        break;
      case 10:
        On(e.type);
        break;
      case 22:
      case 23:
        ya(e), mf(), t !== null && te(zu);
        break;
      case 24:
        On(ul);
    }
  }
  function Ji(t, e) {
    try {
      var l = e.updateQueue, a = l !== null ? l.lastEffect : null;
      if (a !== null) {
        var n = a.next;
        l = n;
        do {
          if ((l.tag & t) === t) {
            a = void 0;
            var u = l.create, i = l.inst;
            a = u(), i.destroy = a;
          }
          l = l.next;
        } while (l !== n);
      }
    } catch (c) {
      me(e, e.return, c);
    }
  }
  function $n(t, e, l) {
    try {
      var a = e.updateQueue, n = a !== null ? a.lastEffect : null;
      if (n !== null) {
        var u = n.next;
        a = u;
        do {
          if ((a.tag & t) === t) {
            var i = a.inst, c = i.destroy;
            if (c !== void 0) {
              i.destroy = void 0, n = e;
              var h = l, x = c;
              try {
                x();
              } catch (A) {
                me(
                  n,
                  h,
                  A
                );
              }
            }
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (A) {
      me(e, e.return, A);
    }
  }
  function yh(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var l = t.stateNode;
      try {
        id(e, l);
      } catch (a) {
        me(t, t.return, a);
      }
    }
  }
  function bh(t, e, l) {
    l.props = _u(
      t.type,
      t.memoizedProps
    ), l.state = t.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (a) {
      me(t, e, a);
    }
  }
  function un(t, e) {
    try {
      var l = t.ref;
      if (l !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var a = t.stateNode;
            break;
          case 30:
            var n = t.stateNode, u = En(t.memoizedProps, n);
            (n.ref === null || n.ref.name !== u) && (n.ref = w0(u)), a = n.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var i = new Ta(t);
              g(
                t.child,
                !1,
                Xv,
                i,
                void 0,
                void 0
              ), t.stateNode = i;
            }
            a = t.stateNode;
            break;
          default:
            a = t.stateNode;
        }
        typeof l == "function" ? t.refCleanup = l(a) : l.current = a;
      }
    } catch (c) {
      me(t, e, c);
    }
  }
  function Dl(t, e) {
    var l = t.ref, a = t.refCleanup;
    if (l !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (n) {
          me(t, e, n);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (n) {
          me(t, e, n);
        }
      else l.current = null;
  }
  function ec(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var l = 0; l < e.length; l++)
        _0(
          t.stateNode,
          e[l]
        );
  }
  function ph(t) {
    for (var e = t.return; e !== null && (Jf(e) && _0(t.stateNode, e.stateNode), !Kf(e)); )
      e = e.return;
  }
  function Fi(t) {
    for (var e = t.return; e !== null && (Jf(e) && Yv(t.stateNode, e.stateNode), !Kf(e)); )
      e = e.return;
  }
  function Kf(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function Jf(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function Ff(t) {
    var e = t.type, l = t.memoizedProps, a = t.stateNode;
    try {
      t: switch (e) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          l.autoFocus && a.focus();
          break t;
        case "img":
          l.src ? a.src = l.src : l.srcSet && (a.srcset = l.srcSet);
      }
    } catch (n) {
      me(t, t.return, n);
    }
  }
  function kf(t, e, l) {
    try {
      var a = t.stateNode;
      Sv(a, t.type, l, e), a[gl] = e;
    } catch (n) {
      me(t, t.return, n);
    }
  }
  function Sh(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && nu(t.type) || t.tag === 4;
  }
  function Wf(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || Sh(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && nu(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function $f(t, e, l, a) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, e ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(n, e) : (e = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, e.appendChild(n), l = l._reactRootContainer, l != null || e.onclick !== null || (e.onclick = Je)), ec(t, a), O = !0;
    else if (n !== 4 && (n === 27 && (ec(t, a), a = null, nu(t.type) && (l = t.stateNode, e = null)), t = t.child, t !== null))
      for ($f(
        t,
        e,
        l,
        a
      ), t = t.sibling; t !== null; )
        $f(
          t,
          e,
          l,
          a
        ), t = t.sibling;
  }
  function lc(t, e, l, a) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, e ? l.insertBefore(n, e) : l.appendChild(n), ec(t, a), O = !0;
    else if (n !== 4 && (n === 27 && (ec(t, a), a = null, nu(t.type) && (l = t.stateNode)), t = t.child, t !== null))
      for (lc(
        t,
        e,
        l,
        a
      ), t = t.sibling; t !== null; )
        lc(
          t,
          e,
          l,
          a
        ), t = t.sibling;
  }
  function xh(t) {
    var e = t.stateNode, l = t.memoizedProps;
    try {
      for (var a = t.type, n = e.attributes; n.length; )
        e.removeAttributeNode(n[0]);
      Bl(e, a, l), e[Oe] = t, e[gl] = l;
    } catch (u) {
      me(t, t.return, u);
    }
  }
  var ac = !1, ba = null;
  function Th(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (ac = !0);
  }
  var on = null;
  function Mh() {
    var t = on;
    return on = null, t;
  }
  var la = 0;
  function li(t, e, l, a, n) {
    return la = 0, Eh(
      t.child,
      e,
      l,
      a,
      n
    );
  }
  function Eh(t, e, l, a, n) {
    for (var u = !1; t !== null; ) {
      if (t.tag === 5) {
        var i = t.stateNode;
        if (a !== null) {
          var c = Bs(i);
          a.push(c), c.view && (u = !0);
        } else
          u || Bs(i).view && (u = !0);
        ac = !0, M0(
          i,
          la === 0 ? e : e + "_" + la,
          l
        ), la++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && n || Eh(
        t.child,
        e,
        l,
        a,
        n
      ) && (u = !0));
      t = t.sibling;
    }
    return u;
  }
  function cn(t, e) {
    for (; t !== null; )
      t.tag === 5 ? E0(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || cn(
        t.child,
        e
      )), t = t.sibling;
  }
  function nc(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (nc(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var e = t.memoizedProps;
          if (e.name == null || e.name === "auto")
            throw Error(d(544));
          var l = e.name;
          e = wn(e.default, e.share), e !== "none" && (li(
            t,
            l,
            e,
            null,
            !1
          ) || cn(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function If(t, e) {
    if (t.tag === 30) {
      var l = t.stateNode, a = t.memoizedProps, n = En(a, l), u = wn(
        a.default,
        l.paired ? a.share : a.enter
      );
      u !== "none" ? li(t, n, u, null, !1) ? (nc(t), l.paired || e || si(t, a.onEnter)) : cn(t.child, !1) : nc(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        If(t, e), t = t.sibling;
    else nc(t);
  }
  function Pf(t) {
    if (ba !== null && ba.size !== 0) {
      var e = ba;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var l = t.memoizedProps, a = l.name;
              if (a != null && a !== "auto") {
                var n = e.get(a);
                if (n !== void 0) {
                  var u = wn(
                    l.default,
                    l.share
                  );
                  if (u !== "none" && (li(
                    t,
                    a,
                    u,
                    null,
                    !1
                  ) ? (u = t.stateNode, n.paired = u, u.paired = n, si(t, l.onShare)) : cn(t.child, !1)), e.delete(a), e.size === 0) break;
                }
              }
            }
            Pf(t);
          }
          t = t.sibling;
        }
    }
  }
  function ts(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps, l = En(e, t.stateNode), a = ba !== null ? ba.get(l) : void 0, n = wn(
        e.default,
        a !== void 0 ? e.share : e.exit
      );
      n !== "none" && (li(t, l, n, null, !1) ? a !== void 0 ? (n = t.stateNode, a.paired = n, n.paired = a, ba.delete(l), si(t, e.onShare)) : si(t, e.onExit) : cn(t.child, !1)), ba !== null && Pf(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        ts(t), t = t.sibling;
    else
      ba !== null && Pf(t);
  }
  function wh(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, l = En(e, t.stateNode);
        e = wn(e.default, e.update), t.flags &= -5, e !== "none" && li(
          t,
          l,
          e,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && wh(t);
      t = t.sibling;
    }
  }
  function es(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, cn(t.child, !1));
          }
          es(t);
        }
        t = t.sibling;
      }
  }
  function uc(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, cn(t.child, !1), es(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        uc(t), t = t.sibling;
    else es(t);
  }
  function zh(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? cn(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && zh(t), t = t.sibling;
  }
  function ls(t, e, l, a, n, u, i) {
    for (var c = !1; e !== null; ) {
      if (e.tag === 5) {
        var h = e.stateNode;
        if (u !== null && la < u.length) {
          var x = u[la], A = Bs(h);
          (x.view || A.view) && (c = !0);
          var U;
          if (U = (t.flags & 4) === 0)
            if (A.clip) U = !0;
            else {
              U = x.rect;
              var b = A.rect;
              U = U.y !== b.y || U.x !== b.x || U.height !== b.height || U.width !== b.width;
            }
          U && (t.flags |= 4), A.abs ? A = !x.abs : (x = x.rect, A = A.rect, A = x.height !== A.height || x.width !== A.width), A && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && M0(
          h,
          la === 0 ? l : l + "_" + la,
          n
        ), c && (t.flags & 4) !== 0 || (on === null && (on = []), on.push(
          h,
          la === 0 ? a : a + "_" + la,
          e.memoizedProps
        )), la++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && i ? t.flags |= e.flags & 32 : ls(
        t,
        e.child,
        l,
        a,
        n,
        u,
        i
      ) && (c = !0));
      e = e.sibling;
    }
    return c;
  }
  function Ah(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var l = t.memoizedProps, a = t.stateNode, n = En(l, a), u = wn(l.default, l.update), i;
        i = t.memoizedState, t.memoizedState = null, a = t;
        var c = t.child;
        la = 0, n = ls(
          a,
          c,
          n,
          n,
          u,
          i,
          !1
        ), (t.flags & 4) !== 0 && n && si(t, l.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && Ah(t);
      t = t.sibling;
    }
  }
  var xl = !1, ce = !1, fn = !1, as = !1, Rh = typeof WeakSet == "function" ? WeakSet : Set, Tl = null, sn = !1, ki = !1, ic = !1, ns = !1;
  function kg(t, e, l) {
    if (t = t.containerInfo, Os = Si, t = Cr(t), Qc(t)) {
      if ("selectionStart" in t)
        var a = {
          start: t.selectionStart,
          end: t.selectionEnd
        };
      else
        t: {
          a = (a = t.ownerDocument) && a.defaultView || window;
          var n = a.getSelection && a.getSelection();
          if (n && n.rangeCount !== 0) {
            a = n.anchorNode;
            var u = n.anchorOffset, i = n.focusNode;
            n = n.focusOffset;
            try {
              a.nodeType, i.nodeType;
            } catch {
              a = null;
              break t;
            }
            var c = 0, h = -1, x = -1, A = 0, U = 0, b = t, w = null;
            e: for (; ; ) {
              for (var P; b !== a || u !== 0 && b.nodeType !== 3 || (h = c + u), b !== i || n !== 0 && b.nodeType !== 3 || (x = c + n), b.nodeType === 3 && (c += b.nodeValue.length), (P = b.firstChild) !== null; )
                w = b, b = P;
              for (; ; ) {
                if (b === t) break e;
                if (w === a && ++A === u && (h = c), w === i && ++U === n && (x = c), (P = b.nextSibling) !== null) break;
                b = w, w = b.parentNode;
              }
              b = P;
            }
            a = h === -1 || x === -1 ? null : { start: h, end: x };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (Ns = { focusedElem: t, selectionRange: a }, Si = !1, l = (l & 335544064) === l, Tl = e, e = l ? 9270 : 1024; Tl !== null; ) {
      if (t = Tl, l && (a = t.deletions, a !== null))
        for (u = 0; u < a.length; u++)
          l && ts(a[u]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        l && Th(t), oc(l);
      else {
        if (t.tag === 22) {
          if (a = t.alternate, t.memoizedState !== null) {
            a !== null && a.memoizedState === null && l && ts(a), oc(l);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            l && Th(t), oc(l);
            continue;
          }
        }
        a = t.child, (t.subtreeFlags & e) !== 0 && a !== null ? (a.return = t, Tl = a) : (l && wh(t), oc(l));
      }
    }
    ba = null;
  }
  function oc(t) {
    for (; Tl !== null; ) {
      var e = Tl, l = t, a = e.alternate, n = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((n & 1024) !== 0 && a !== null) {
            l = void 0, n = a.memoizedProps, a = a.memoizedState;
            var u = e.stateNode;
            try {
              var i = _u(
                e.type,
                n
              );
              l = u.getSnapshotBeforeUpdate(
                i,
                a
              ), u.__reactInternalSnapshotBeforeUpdate = l;
            } catch (c) {
              me(e, e.return, c);
            }
          }
          break;
        case 3:
          if ((n & 1024) !== 0) {
            if (a = e.stateNode.containerInfo, l = a.nodeType, l === 9)
              Ls(a);
            else if (l === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Ls(a);
                  break;
                default:
                  a.textContent = "";
              }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          l && a !== null && (l = En(
            a.memoizedProps,
            a.stateNode
          ), n = e.memoizedProps, n = wn(n.default, n.update), n !== "none" && li(
            a,
            l,
            n,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((n & 1024) !== 0) throw Error(d(163));
      }
      if (a = e.sibling, a !== null) {
        a.return = e.return, Tl = a;
        break;
      }
      Tl = e.return;
    }
  }
  function Oh(t, e, l) {
    var a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        rn(t, l), a & 4 && Ji(5, l);
        break;
      case 1:
        if (rn(t, l), a & 4)
          if (t = l.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (i) {
              me(l, l.return, i);
            }
          else {
            var n = _u(
              l.type,
              e.memoizedProps
            );
            e = e.memoizedState;
            try {
              t.componentDidUpdate(
                n,
                e,
                t.__reactInternalSnapshotBeforeUpdate
              );
            } catch (i) {
              me(
                l,
                l.return,
                i
              );
            }
          }
        a & 64 && yh(l), a & 512 && un(l, l.return);
        break;
      case 3:
        if (rn(t, l), a & 64 && (t = l.updateQueue, t !== null)) {
          if (e = null, l.child !== null)
            switch (l.child.tag) {
              case 27:
              case 5:
                e = l.child.stateNode;
                break;
              case 1:
                e = l.child.stateNode;
            }
          try {
            id(t, e);
          } catch (i) {
            me(l, l.return, i);
          }
        }
        break;
      case 27:
        e === null && a & 4 && xh(l);
      case 26:
      case 5:
        rn(t, l), e === null && a & 4 && Ff(l), a & 512 && un(l, l.return);
        break;
      case 12:
        rn(t, l);
        break;
      case 31:
        rn(t, l), a & 4 && Dh(t, l);
        break;
      case 13:
        rn(t, l), a & 4 && Bh(t, l), a & 64 && (t = l.memoizedState, t !== null && (t = t.dehydrated, t !== null && (l = ov.bind(
          null,
          l
        ), jv(t, l))));
        break;
      case 22:
        if (a = l.memoizedState !== null || xl, !a) {
          var u = e !== null && e.memoizedState !== null || ce;
          e = xl, n = ce, xl = a, (ce = u) && !n ? (a = 2, (l.subtreeFlags & 8772) !== 0 && (a |= 1), Wa(
            t,
            l,
            a
          )) : rn(t, l), xl = e, ce = n;
        }
        break;
      case 30:
        rn(t, l), a & 512 && un(l, l.return);
        break;
      case 7:
        a & 512 && un(l, l.return);
      default:
        rn(t, l);
    }
  }
  function us(t, e) {
    for (t = t.child; t !== null; )
      Nh(t, e), t = t.sibling;
  }
  function Nh(t, e) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var l = t.stateNode;
          if (e) {
            var a = l.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var n = t.stateNode, u = t.memoizedProps.style, i = u != null && u.hasOwnProperty("display") ? u.display : null;
            n.style.display = i == null || typeof i == "boolean" ? "" : ("" + i).trim();
          }
        } catch (h) {
          me(t, t.return, h);
        }
        is(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, O = !0;
        } catch (h) {
          me(t, t.return, h);
        }
        break;
      case 18:
        try {
          var c = t.stateNode;
          e ? T0(c, !0) : T0(t.stateNode, !1);
        } catch (h) {
          me(t, t.return, h);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && us(t, e);
        break;
      default:
        us(t, e);
    }
  }
  function is(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var l = t, a = e;
          switch (l.tag) {
            case 4:
              Nh(l, a);
              break t;
            case 22:
              l.memoizedState === null && is(l, a);
              break t;
            default:
              is(l, a);
          }
        }
        t = t.sibling;
      }
  }
  function _h(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, _h(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && Ge(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var Le = null, aa = !1;
  function Fa(t, e, l) {
    for (l = l.child; l !== null; )
      Ch(t, e, l), l = l.sibling;
  }
  function Ch(t, e, l) {
    if (dl && typeof dl.onCommitFiberUnmount == "function")
      try {
        dl.onCommitFiberUnmount(We, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        ce || Dl(l, e), Fa(
          t,
          e,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !ce && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        ce || Dl(l, e), Fi(l);
        var a = Le, n = aa;
        nu(l.type) && (Le = l.stateNode, aa = !1), Fa(
          t,
          e,
          l
        ), H0(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), Le = a, aa = n;
        break;
      case 5:
        ce || Dl(l, e), Fi(l);
      case 6:
        if (l.tag === 6 && Fi(l), a = Le, n = aa, Le = null, Fa(
          t,
          e,
          l
        ), Le = a, aa = n, Le !== null)
          if (aa)
            try {
              (Le.nodeType === 9 ? Le.body : Le.nodeName === "HTML" ? Le.ownerDocument.body : Le).removeChild(l.stateNode), O = !0;
            } catch (u) {
              me(
                l,
                e,
                u
              );
            }
          else
            try {
              Le.removeChild(l.stateNode), O = !0;
            } catch (u) {
              me(
                l,
                e,
                u
              );
            }
        break;
      case 18:
        Le !== null && (aa ? (t = Le, x0(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          l.stateNode
        ), xi(t)) : x0(Le, l.stateNode));
        break;
      case 4:
        a = Le, n = aa, Le = l.stateNode.containerInfo, aa = !0, Fa(
          t,
          e,
          l
        ), Le = a, aa = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        $n(2, l, e), ce || $n(4, l, e), Fa(
          t,
          e,
          l
        );
        break;
      case 1:
        ce || (Dl(l, e), a = l.stateNode, typeof a.componentWillUnmount == "function" && bh(
          l,
          e,
          a
        )), Fa(
          t,
          e,
          l
        );
        break;
      case 21:
        Fa(
          t,
          e,
          l
        );
        break;
      case 22:
        ce = (a = ce) || l.memoizedState !== null, Fa(
          t,
          e,
          l
        ), ce = a;
        break;
      case 30:
        Dl(l, e), Fa(
          t,
          e,
          l
        );
        break;
      case 7:
        ce || Dl(l, e), Fa(
          t,
          e,
          l
        );
        break;
      default:
        Fa(
          t,
          e,
          l
        );
    }
  }
  function Dh(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        xi(t);
      } catch (l) {
        me(e, e.return, l);
      }
    }
  }
  function Bh(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        xi(t);
      } catch (l) {
        me(e, e.return, l);
      }
  }
  function Wg(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new Rh()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new Rh()), e;
      default:
        throw Error(d(435, t.tag));
    }
  }
  function cc(t, e) {
    var l = Wg(t);
    e.forEach(function(a) {
      if (!l.has(a)) {
        l.add(a);
        var n = cv.bind(null, t, a);
        a.then(n, n);
      }
    });
  }
  function Fl(t, e, l) {
    var a = e.deletions;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var u = a[n], i = t, c = e, h = c;
        t: for (; h !== null; ) {
          switch (h.tag) {
            case 27:
              if (nu(h.type)) {
                Le = h.stateNode, aa = !1;
                break t;
              }
              break;
            case 5:
              Le = h.stateNode, aa = !1;
              break t;
            case 3:
            case 4:
              Le = h.stateNode.containerInfo, aa = !0;
              break t;
          }
          h = h.return;
        }
        if (Le === null) throw Error(d(160));
        Ch(i, c, u), Le = null, aa = !1, i = u.alternate, i !== null && (i.return = null), u.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        Uh(e, t, l), e = e.sibling;
  }
  var ka = null;
  function Uh(t, e, l) {
    var a = t.alternate, n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (n & 4 && (a = t.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var u = 0; u < a.length; u++) {
            var i = a[u];
            i.ref.impl = i.nextImpl;
          }
        Fl(e, t, l), kl(t), n & 4 && ($n(3, t, t.return), Ji(3, t), $n(5, t, t.return));
        break;
      case 1:
        Fl(e, t, l), kl(t), n & 512 && (ce || a === null || Dl(a, a.return)), n & 64 && xl && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (l = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = l === null ? e : l.concat(e))));
        break;
      case 26:
        if (u = ka, Fl(e, t, l), kl(t), n & 512 && (ce || a === null || Dl(a, a.return)), n & 4)
          if (n = a !== null ? a.memoizedState : null, l = t.memoizedState, a === null)
            if (l === null)
              if (t.stateNode === null)
                if (xl)
                  t.stateNode = b0(
                    t.type,
                    t.memoizedProps,
                    e.containerInfo,
                    t
                  );
                else {
                  t: {
                    e = t.type, l = t.memoizedProps, n = u.ownerDocument || u;
                    e: switch (e) {
                      case "title":
                        a = n.getElementsByTagName("title")[0], (!a || a[sa] || a[Oe] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = n.createElement(e), n.head.insertBefore(
                          a,
                          n.querySelector("head > title")
                        )), Bl(a, e, l), a[Oe] = t, Be(a), e = a;
                        break t;
                      case "link":
                        if (u = j0(
                          "link",
                          "href",
                          n
                        ).get(e + (l.href || ""))) {
                          for (i = 0; i < u.length; i++)
                            if (a = u[i], a.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && a.getAttribute("rel") === (l.rel == null ? null : l.rel) && a.getAttribute("title") === (l.title == null ? null : l.title) && a.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                              u.splice(i, 1);
                              break e;
                            }
                        }
                        a = n.createElement(e), Bl(a, e, l), n.head.appendChild(a);
                        break;
                      case "meta":
                        if (u = j0(
                          "meta",
                          "content",
                          n
                        ).get(e + (l.content || ""))) {
                          for (i = 0; i < u.length; i++)
                            if (a = u[i], a.getAttribute("content") === (l.content == null ? null : "" + l.content) && a.getAttribute("name") === (l.name == null ? null : l.name) && a.getAttribute("property") === (l.property == null ? null : l.property) && a.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && a.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                              u.splice(i, 1);
                              break e;
                            }
                        }
                        a = n.createElement(e), Bl(a, e, l), n.head.appendChild(a);
                        break;
                      default:
                        throw Error(d(468, e));
                    }
                    a[Oe] = t, Be(a), e = a;
                  }
                  t.stateNode = e;
                }
              else
                xl || Vs(u, t.type, t.stateNode);
            else
              t.stateNode = G0(
                u,
                l,
                t.memoizedProps
              );
          else
            n !== l ? (n === null ? (e = a.stateNode, e === null || ce || e.parentNode.removeChild(e)) : n.count--, l === null ? xl || Vs(u, t.type, t.stateNode) : G0(u, l, t.memoizedProps)) : l === null && t.stateNode !== null && kf(
              t,
              t.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        Fl(e, t, l), kl(t), n & 512 && (ce || a === null || Dl(a, a.return)), a !== null && n & 4 && kf(
          t,
          t.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (u = fn, fn = !1, Fl(e, t, l), fn = u, kl(t), n & 512 && (ce || a === null || Dl(a, a.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            Ne(e, ""), O = !0;
          } catch (A) {
            me(t, t.return, A);
          }
        }
        n & 4 && t.stateNode != null && (e = t.memoizedProps, kf(
          t,
          e,
          a !== null ? a.memoizedProps : e
        )), n & 1024 && (as = !0);
        break;
      case 6:
        if (Fl(e, t, l), kl(t), n & 4) {
          if (t.stateNode === null)
            throw Error(d(162));
          e = t.memoizedProps, l = t.stateNode;
          try {
            l.nodeValue = e, O = !0;
          } catch (A) {
            me(t, t.return, A);
          }
        }
        break;
      case 3:
        if (O = !1, Mc = null, u = ka, ka = no(e.containerInfo), Fl(e, t, l), ka = u, kl(t), n & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            xi(e.containerInfo);
          } catch (A) {
            me(t, t.return, A);
          }
        as && (as = !1, Hh(t)), O = !1;
        break;
      case 4:
        n = fn, fn = xl, a = tt(), u = ka, ka = no(
          t.stateNode.containerInfo
        ), Fl(e, t, l), kl(t), ka = u, O && ki && (ic = !0), O = a, fn = n;
        break;
      case 12:
        Fl(e, t, l), kl(t);
        break;
      case 31:
        Fl(e, t, l), kl(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, cc(t, e)));
        break;
      case 13:
        Fl(e, t, l), kl(t), t.child.flags & 8192 && t.memoizedState !== null != (a !== null && a.memoizedState !== null) && (rc = rl()), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, cc(t, e)));
        break;
      case 22:
        u = t.memoizedState !== null, i = a !== null && a.memoizedState !== null;
        var c = xl, h = ce, x = fn;
        xl = c || u, fn = x || u, ce = h || i, Fl(e, t, l), ce = h, fn = x, xl = c, kl(t), n & 8192 && (e = t.stateNode, e._visibility = u ? e._visibility & -2 : e._visibility | 1, !u || a === null || i || xl || ce || (e = i || ce, l = xl, a = ce, xl = u || xl, ce = e, In(t, 2), xl = l, ce = a), !u && fn || us(t, u)), n & 4 && (e = t.updateQueue, e !== null && (l = e.retryQueue, l !== null && (e.retryQueue = null, cc(t, l))));
        break;
      case 19:
        Fl(e, t, l), kl(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, cc(t, e)));
        break;
      case 30:
        n & 512 && (ce || a === null || Dl(a, a.return)), n = tt(), u = ki, i = (l & 335544064) === l, c = t.memoizedProps, ki = i && wn(
          c.default,
          c.update
        ) !== "none", Fl(e, t, l), kl(t), i && a !== null && O && (t.flags |= 4), ki = u, O = n;
        break;
      case 21:
        break;
      case 7:
        n & 512 && (ce || a === null || Dl(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = t);
      default:
        Fl(e, t, l), kl(t);
    }
  }
  function kl(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var l, a = t.return; a !== null; ) {
          if (Sh(a)) {
            l = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var n = t.return; n !== null; ) {
          if (Jf(n)) {
            var u = n.stateNode;
            a === null ? a = [u] : a.push(u);
          }
          if (Kf(n)) break;
          n = n.return;
        }
        var i = a;
        if (l == null) throw Error(d(160));
        switch (l.tag) {
          case 27:
            var c = l.stateNode, h = Wf(t);
            lc(
              t,
              h,
              c,
              i
            );
            break;
          case 5:
            var x = l.stateNode;
            l.flags & 32 && (Ne(x, ""), l.flags &= -33);
            var A = Wf(t);
            lc(
              t,
              A,
              x,
              i
            );
            break;
          case 3:
          case 4:
            var U = l.stateNode.containerInfo, b = Wf(t);
            $f(
              t,
              b,
              U,
              i
            );
            break;
          default:
            throw Error(d(161));
        }
      } catch (w) {
        me(t, t.return, w);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function Hh(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        Hh(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, Si = !0, e.reset(), Si = !1), t = t.sibling;
      }
  }
  function ai(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        Lh(e, t), e = e.sibling;
    else Ah(e);
  }
  function Lh(t, e) {
    var l = t.alternate;
    if (l === null) If(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (ns = sn = !1, Mh(), ai(e, t), !sn && !ic) {
            if (t = on, t !== null)
              for (var a = 0; a < t.length; a += 3) {
                l = t[a];
                var n = t[a + 1];
                E0(l, t[a + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + n + ")"
                  }
                );
              }
            t = e.containerInfo, t = t.nodeType === 9 ? t.documentElement : t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "" && (t.style.viewTransitionName = "none", t.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), t.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), ns = !0;
          }
          on = null;
          break;
        case 5:
          ai(e, t);
          break;
        case 4:
          a = sn, sn = !1, ai(e, t), sn && (ic = !0), sn = a;
          break;
        case 22:
          t.memoizedState === null && (l.memoizedState !== null ? If(t, !1) : ai(e, t));
          break;
        case 30:
          a = sn, n = Mh(), sn = !1, ai(e, t), sn && (t.flags |= 4);
          var u = t.memoizedProps, i = t.stateNode;
          e = En(u, i), i = En(l.memoizedProps, i);
          var c = wn(u.default, u.update);
          c === "none" ? e = !1 : (u = l.memoizedState, l.memoizedState = null, l = t.child, la = 0, e = ls(
            t,
            l,
            e,
            i,
            c,
            u,
            !0
          ), la !== (u === null ? 0 : u.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (si(
            t,
            t.memoizedProps.onUpdate
          ), on = n) : n !== null && (n.push.apply(n, on), on = n), sn = (t.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          ai(e, t);
      }
  }
  function rn(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        Oh(t, e.alternate, e), e = e.sibling;
  }
  function In(t, e) {
    for (t = t.child; t !== null; ) {
      var l = t, a = e;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          $n(4, l, l.return), In(
            l,
            a
          );
          break;
        case 1:
          Dl(l, l.return);
          var n = l.stateNode;
          typeof n.componentWillUnmount == "function" && bh(
            l,
            l.return,
            n
          ), In(
            l,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && H0(
            l.stateNode,
            l.type,
            l.memoizedProps
          );
        case 5:
          Dl(l, l.return), l.tag !== 5 && l.tag !== 27 || Fi(l), In(
            l,
            a
          );
          break;
        case 6:
          Fi(l);
          break;
        case 26:
          Dl(l, l.return), n = l.stateNode, l.memoizedState !== null || n === null || ce || n.parentNode.removeChild(n), In(
            l,
            a
          );
          break;
        case 22:
          l.memoizedState === null && In(
            l,
            a
          );
          break;
        case 30:
          Dl(l, l.return), In(
            l,
            a
          );
          break;
        case 7:
          Dl(l, l.return);
        default:
          In(
            l,
            a
          );
      }
      t = t.sibling;
    }
  }
  function Wa(t, e, l) {
    for (l = (e.subtreeFlags & 8772) !== 0 ? l : l & -2, e = e.child; e !== null; ) {
      var a = e.alternate, n = t, u = e, i = u.flags, c = (l & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          Wa(
            n,
            u,
            l
          ), Ji(4, u);
          break;
        case 1:
          if (Wa(
            n,
            u,
            l
          ), a = u, n = a.stateNode, typeof n.componentDidMount == "function")
            try {
              n.componentDidMount();
            } catch (A) {
              me(a, a.return, A);
            }
          if (a = u, n = a.updateQueue, n !== null) {
            var h = a.stateNode;
            try {
              var x = n.shared.hiddenCallbacks;
              if (x !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < x.length; n++)
                  ud(x[n], h);
            } catch (A) {
              me(a, a.return, A);
            }
          }
          c && i & 64 && yh(u), un(u, u.return);
          break;
        case 27:
          (l & 2) !== 0 && xh(u);
        case 5:
          u.tag !== 5 && u.tag !== 27 || ph(u), Wa(
            n,
            u,
            l
          ), c && a === null && i & 4 && Ff(u), un(u, u.return);
          break;
        case 6:
          ph(u);
          break;
        case 26:
          h = u.stateNode, u.memoizedState !== null || h === null || xl || Vs(
            no(h.ownerDocument),
            u.type,
            h
          ), Wa(
            n,
            u,
            l
          ), c && a === null && i & 4 && Ff(u), un(u, u.return);
          break;
        case 12:
          Wa(
            n,
            u,
            l
          );
          break;
        case 31:
          Wa(
            n,
            u,
            l
          ), c && i & 4 && Dh(n, u);
          break;
        case 13:
          Wa(
            n,
            u,
            l
          ), c && i & 4 && Bh(n, u);
          break;
        case 22:
          u.memoizedState === null && Wa(
            n,
            u,
            l
          ), un(u, u.return);
          break;
        case 30:
          Wa(
            n,
            u,
            l
          ), un(u, u.return);
          break;
        case 7:
          un(u, u.return);
        default:
          Wa(
            n,
            u,
            l
          );
      }
      e = e.sibling;
    }
  }
  function os(t, e) {
    var l = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== l && (t != null && t.refCount++, l != null && Bi(l));
  }
  function cs(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Bi(t));
  }
  function Ba(t, e, l, a) {
    var n = (l & 335544064) === l;
    if (e.subtreeFlags & (n ? 10262 : 10256))
      for (e = e.child; e !== null; )
        Xh(
          t,
          e,
          l,
          a
        ), e = e.sibling;
    else n && zh(e);
  }
  function Xh(t, e, l, a) {
    var n = (l & 335544064) === l;
    n && e.alternate === null && e.return !== null && e.return.alternate !== null && uc(e);
    var u = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Ba(
          t,
          e,
          l,
          a
        ), u & 2048 && Ji(9, e);
        break;
      case 1:
        Ba(
          t,
          e,
          l,
          a
        );
        break;
      case 3:
        Ba(
          t,
          e,
          l,
          a
        ), n && ns && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), u & 2048 && (u = null, e.alternate !== null && (u = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== u && (e.refCount++, u != null && Bi(u)));
        break;
      case 12:
        if (u & 2048) {
          Ba(
            t,
            e,
            l,
            a
          ), u = e.stateNode;
          try {
            var i = e.memoizedProps, c = i.id, h = i.onPostCommit;
            typeof h == "function" && h(
              c,
              e.alternate === null ? "mount" : "update",
              u.passiveEffectDuration,
              -0
            );
          } catch (x) {
            me(e, e.return, x);
          }
        } else
          Ba(
            t,
            e,
            l,
            a
          );
        break;
      case 31:
        Ba(
          t,
          e,
          l,
          a
        );
        break;
      case 13:
        Ba(
          t,
          e,
          l,
          a
        );
        break;
      case 23:
        break;
      case 22:
        i = e.stateNode, c = e.alternate, e.memoizedState !== null ? (n && c !== null && c.memoizedState === null && uc(c), i._visibility & 2 ? Ba(
          t,
          e,
          l,
          a
        ) : Wi(
          t,
          e
        )) : (n && c !== null && c.memoizedState !== null && uc(e), i._visibility & 2 ? Ba(
          t,
          e,
          l,
          a
        ) : (i._visibility |= 2, ni(
          t,
          e,
          l,
          a,
          (e.subtreeFlags & 10256) !== 0 || !1
        ))), u & 2048 && os(c, e);
        break;
      case 24:
        Ba(
          t,
          e,
          l,
          a
        ), u & 2048 && cs(e.alternate, e);
        break;
      case 30:
        n && (u = e.alternate, u !== null && (cn(u.child, !0), cn(e.child, !0))), Ba(
          t,
          e,
          l,
          a
        );
        break;
      default:
        Ba(
          t,
          e,
          l,
          a
        );
    }
  }
  function ni(t, e, l, a, n) {
    for (n = n && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var u = t, i = e, c = l, h = a, x = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          ni(
            u,
            i,
            c,
            h,
            n
          ), Ji(8, i);
          break;
        case 23:
          break;
        case 22:
          var A = i.stateNode;
          i.memoizedState !== null ? A._visibility & 2 ? ni(
            u,
            i,
            c,
            h,
            n
          ) : Wi(
            u,
            i
          ) : (A._visibility |= 2, ni(
            u,
            i,
            c,
            h,
            n
          )), n && x & 2048 && os(
            i.alternate,
            i
          );
          break;
        case 24:
          ni(
            u,
            i,
            c,
            h,
            n
          ), n && x & 2048 && cs(i.alternate, i);
          break;
        default:
          ni(
            u,
            i,
            c,
            h,
            n
          );
      }
      e = e.sibling;
    }
  }
  function Wi(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var l = t, a = e, n = a.flags;
        switch (a.tag) {
          case 22:
            Wi(l, a), n & 2048 && os(
              a.alternate,
              a
            );
            break;
          case 24:
            Wi(l, a), n & 2048 && cs(a.alternate, a);
            break;
          default:
            Wi(l, a);
        }
        e = e.sibling;
      }
  }
  var Cu = 8192;
  function Du(t, e, l) {
    if (t.subtreeFlags & Cu)
      for (t = t.child; t !== null; )
        Yh(
          t,
          e,
          l
        ), t = t.sibling;
  }
  function Yh(t, e, l) {
    switch (t.tag) {
      case 26:
        Du(
          t,
          e,
          l
        ), t.flags & Cu && (t.memoizedState !== null ? l1(
          l,
          ka,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && K0(l, t)));
        break;
      case 5:
        Du(
          t,
          e,
          l
        ), t.flags & Cu && (t = t.stateNode, (e & 335544128) === e && K0(l, t));
        break;
      case 3:
      case 4:
        var a = ka;
        ka = no(t.stateNode.containerInfo), Du(
          t,
          e,
          l
        ), ka = a;
        break;
      case 22:
        t.memoizedState === null && (a = t.alternate, a !== null && a.memoizedState !== null ? (a = Cu, Cu = 16777216, Du(
          t,
          e,
          l
        ), Cu = a) : Du(
          t,
          e,
          l
        ));
        break;
      case 30:
        if ((t.flags & Cu) !== 0 && (a = t.memoizedProps.name, a != null && a !== "auto")) {
          var n = t.stateNode;
          n.paired = null, ba === null && (ba = /* @__PURE__ */ new Map()), ba.set(a, n);
        }
        Du(
          t,
          e,
          l
        );
        break;
      default:
        Du(
          t,
          e,
          l
        );
    }
  }
  function qh(t) {
    var e = t.alternate;
    if (e !== null && (t = e.child, t !== null)) {
      e.child = null;
      do
        e = t.sibling, t.sibling = null, t = e;
      while (t !== null);
    }
  }
  function $i(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          Tl = a, jh(
            a,
            t
          );
        }
      qh(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        Gh(t), t = t.sibling;
  }
  function Gh(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        $i(t), t.flags & 2048 && $n(9, t, t.return);
        break;
      case 3:
        $i(t);
        break;
      case 12:
        $i(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, fc(t)) : $i(t);
        break;
      default:
        $i(t);
    }
  }
  function fc(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          Tl = a, jh(
            a,
            t
          );
        }
      qh(t);
    }
    for (t = t.child; t !== null; ) {
      switch (e = t, e.tag) {
        case 0:
        case 11:
        case 15:
          $n(8, e, e.return), fc(e);
          break;
        case 22:
          l = e.stateNode, l._visibility & 2 && (l._visibility &= -3, fc(e));
          break;
        default:
          fc(e);
      }
      t = t.sibling;
    }
  }
  function jh(t, e) {
    for (; Tl !== null; ) {
      var l = Tl;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          $n(8, l, e);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var a = l.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          Bi(l.memoizedState.cache);
      }
      if (a = l.child, a !== null) a.return = l, Tl = a;
      else
        t: for (l = t; Tl !== null; ) {
          a = Tl;
          var n = a.sibling, u = a.return;
          if (_h(a), a === l) {
            Tl = null;
            break t;
          }
          if (n !== null) {
            n.return = u, Tl = n;
            break t;
          }
          Tl = u;
        }
    }
  }
  var $g = {
    getCacheForType: function(t) {
      var e = Nl(ul), l = e.data.get(t);
      return l === void 0 && (l = t(), e.data.set(t, l)), l;
    },
    cacheSignal: function() {
      return Nl(ul).controller.signal;
    }
  }, Ig = typeof WeakMap == "function" ? WeakMap : Map, oe = 0, Te = null, Jt = null, Wt = 0, he = 0, pa = null, Pn = !1, ui = !1, fs = !1, Bn = 0, ke = 0, tu = 0, Bu = 0, sc = 0, Sa = 0, ii = 0, Ii = null, na = null, ss = !1, rc = 0, Qh = 0, dc = 1 / 0, hc = null, eu = null, Ze = 0, $a = null, Uu = null, dn = 0, rs = 0, ds = null, Vh = null, oi = null, ci = null, fi = null, Pi = 0, mc = null;
  function xa() {
    return (oe & 2) !== 0 && Wt !== 0 ? Wt & -Wt : ut.T !== null ? Ts() : qa();
  }
  function Zh() {
    if (Sa === 0)
      if ((Wt & 536870912) === 0 || Qt) {
        var t = fe;
        fe <<= 1, (fe & 3932160) === 0 && (fe = 262144), Sa = t;
      } else Sa = 536870912;
    return t = _l.current, t !== null && (t.flags |= 32), Sa;
  }
  function si(t, e) {
    if (e != null) {
      var l = t.stateNode, a = l.ref;
      a === null && (a = l.ref = w0(
        En(t.memoizedProps, l)
      )), ci === null && (ci = []), ci.push(e.bind(null, a));
    }
  }
  function ua(t, e, l) {
    (t === Te && (he === 2 || he === 9) || t.cancelPendingCommit !== null) && (ri(t, 0), lu(
      t,
      Wt,
      Sa,
      !1
    )), ml(t, l), ((oe & 2) === 0 || t !== Te) && (t === Te && ((oe & 2) === 0 && (Bu |= l), ke === 4 && lu(
      t,
      Wt,
      Sa,
      !1
    )), hn(t));
  }
  function Kh(t, e, l) {
    if ((oe & 6) !== 0) throw Error(d(327));
    var a = !l && (e & 127) === 0 && (e & t.expiredLanes) === 0 || Zl(t, e), n = a ? ev(t, e) : ms(t, e, !0), u = a;
    do {
      if (n === 0) {
        ui && !a && lu(t, e, 0, !1);
        break;
      } else {
        if (l = t.current.alternate, u && !Pg(l)) {
          n = ms(t, e, !1), u = !1;
          continue;
        }
        if (n === 2) {
          if (u = e, t.errorRecoveryDisabledLanes & u)
            var i = 0;
          else
            i = t.pendingLanes & -536870913, i = i !== 0 ? i : i & 536870912 ? 536870912 : 0;
          if (i !== 0) {
            e = i;
            t: {
              var c = t;
              n = Ii;
              var h = c.current.memoizedState.isDehydrated;
              if (h && (ri(c, i).flags |= 256), i = ms(
                c,
                i,
                !1
              ), i !== 2 && i !== 6) {
                if (fs && !h) {
                  c.errorRecoveryDisabledLanes |= u, Bu |= u, n = 4;
                  break t;
                }
                u = na, na = n, u !== null && (na === null ? na = u : na.push.apply(
                  na,
                  u
                ));
              }
              n = i;
            }
            if (u = !1, n !== 2) continue;
          }
        }
        if (n === 1) {
          ri(t, 0), lu(t, e, 0, !0);
          break;
        }
        t: {
          switch (a = t, u = n, u) {
            case 0:
            case 1:
              throw Error(d(345));
            case 4:
              if ((e & 4194048) !== e && (e & 62914560) !== e)
                break;
            case 6:
              lu(
                a,
                e,
                Sa,
                !Pn
              );
              break t;
            case 2:
              na = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(d(329));
          }
          if ((e & 62914560) === e && (n = rc + 300 - rl(), 10 < n)) {
            if (lu(
              a,
              e,
              Sa,
              !Pn
            ), Re(a, 0, !0) !== 0) break t;
            dn = e, a.timeoutHandle = Ds(
              Jh.bind(
                null,
                a,
                l,
                na,
                hc,
                ss,
                e,
                Sa,
                Bu,
                ii,
                Pn,
                u,
                "Throttled",
                -0,
                0
              ),
              n
            );
            break t;
          }
          Jh(
            a,
            l,
            na,
            hc,
            ss,
            e,
            Sa,
            Bu,
            ii,
            Pn,
            u,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    hn(t);
  }
  function Jh(t, e, l, a, n, u, i, c, h, x, A, U, b, w) {
    t.timeoutHandle = -1;
    var P = e.subtreeFlags, mt = (u & 335544064) === u;
    if (U = null, (mt || P & 8192 || (P & 16785408) === 16785408) && (U = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Je
    }, ba = null, Yh(
      e,
      u,
      U
    ), mt && (P = U, mt = t.containerInfo, mt = (mt.nodeType === 9 ? mt : mt.ownerDocument).__reactViewTransition, mt != null && (P.count++, P.waitingForViewTransition = !0, P = oo.bind(P), mt.finished.then(P, P))), P = (u & 62914560) === u ? rc - rl() : (u & 4194048) === u ? Qh - rl() : 0, P = a1(
      U,
      P
    ), P !== null)) {
      dn = u, t.cancelPendingCommit = P(
        e0.bind(
          null,
          t,
          e,
          u,
          l,
          a,
          n,
          i,
          c,
          h,
          x,
          A,
          U,
          null,
          b,
          w
        )
      ), lu(t, u, i, !x);
      return;
    }
    e0(
      t,
      e,
      u,
      l,
      a,
      n,
      i,
      c,
      h,
      x,
      A,
      U
    );
  }
  function Pg(t) {
    for (var e = t; ; ) {
      var l = e.tag;
      if ((l === 0 || l === 11 || l === 15) && e.flags & 16384 && (l = e.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var a = 0; a < l.length; a++) {
          var n = l[a], u = n.getSnapshot;
          n = n.value;
          try {
            if (!va(u(), n)) return !1;
          } catch {
            return !1;
          }
        }
      if (l = e.child, e.subtreeFlags & 16384 && l !== null)
        l.return = e, e = l;
      else {
        if (e === t) break;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) return !0;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    }
    return !0;
  }
  function lu(t, e, l, a) {
    e = ca(t, e), e &= ~sc, e &= ~Bu, t.suspendedLanes |= e, t.pingedLanes &= ~e, a && (t.warmLanes |= e), a = t.expirationTimes;
    for (var n = e; 0 < n; ) {
      var u = 31 - hl(n), i = 1 << u;
      a[u] = -1, n &= ~i;
    }
    l !== 0 && xn(t, l, e);
  }
  function gc() {
    return (oe & 6) === 0 ? (to(0), !1) : !0;
  }
  function hs() {
    if (Jt !== null) {
      if (he === 0)
        var t = Jt.return;
      else
        t = Jt, Rn = Tu = null, xf(t), $u = null, Li = 0, t = Jt;
      for (; t !== null; )
        vh(t.alternate, t), t = t.return;
      Jt = null;
    }
  }
  function ri(t, e) {
    var l = t.timeoutHandle;
    return l !== -1 && (t.timeoutHandle = -1, Mv(l)), l = t.cancelPendingCommit, l !== null && (t.cancelPendingCommit = null, l()), dn = 0, hs(), Te = t, Jt = l = zn(t.current, null), Wt = e, he = 0, pa = null, Pn = !1, ui = Zl(t, e), fs = !1, ii = Sa = sc = Bu = tu = ke = 0, na = Ii = null, ss = !1, Bn = ca(t, e), Mo(), l;
  }
  function Fh(t, e) {
    Ht = null, ut.H = Fo, e === Wu || e === Bo ? (e = ed(), he = 3) : e === cf ? (e = ed(), he = 4) : he = e === Hf ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, pa = e, Jt === null && (ke = 1, ko(
      t,
      Na(e, t.current)
    ));
  }
  function kh() {
    var t = _l.current;
    return t === null ? !0 : (Wt & 4194048) === Wt ? ql === null : (Wt & 62914560) === Wt || (Wt & 536870912) !== 0 ? t === ql : !1;
  }
  function Wh() {
    var t = ut.H;
    return ut.H = Fo, t === null ? Fo : t;
  }
  function $h() {
    var t = ut.A;
    return ut.A = $g, t;
  }
  function vc() {
    ke = 4, Pn || (Wt & 4194048) !== Wt && _l.current !== null || (ui = !0), (tu & 134217727) === 0 && (Bu & 134217727) === 0 || Te === null || lu(
      Te,
      Wt,
      Sa,
      !1
    );
  }
  function ms(t, e, l) {
    var a = oe;
    oe |= 2;
    var n = Wh(), u = $h();
    (Te !== t || Wt !== e) && (hc = null, ri(t, e)), e = !1;
    var i = ke;
    t: do
      try {
        if (he !== 0 && Jt !== null) {
          var c = Jt, h = pa;
          switch (he) {
            case 8:
              hs(), i = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              _l.current === null && (e = !0);
              var x = he;
              if (he = 0, pa = null, di(t, c, h, x), l && ui) {
                i = 0;
                break t;
              }
              break;
            default:
              x = he, he = 0, pa = null, di(t, c, h, x);
          }
        }
        tv(), i = ke;
        break;
      } catch (A) {
        Fh(t, A);
      }
    while (!0);
    return e && t.shellSuspendCounter++, Rn = Tu = null, oe = a, ut.H = n, ut.A = u, Jt === null && (Te = null, Wt = 0, Mo()), i;
  }
  function tv() {
    for (; Jt !== null; ) Ih(Jt);
  }
  function ev(t, e) {
    var l = oe;
    oe |= 2;
    var a = Wh(), n = $h();
    Te !== t || Wt !== e ? (hc = null, dc = rl() + 500, ri(t, e)) : ui = Zl(
      t,
      e
    );
    t: do
      try {
        if (he !== 0 && Jt !== null) {
          e = Jt;
          var u = pa;
          e: switch (he) {
            case 1:
              he = 0, pa = null, di(t, e, u, 1);
              break;
            case 2:
            case 9:
              if (Pr(u)) {
                he = 0, pa = null, Ph(e);
                break;
              }
              e = function() {
                he !== 2 && he !== 9 || Te !== t || (he = 7), hn(t);
              }, u.then(e, e);
              break t;
            case 3:
              he = 7;
              break t;
            case 4:
              he = 5;
              break t;
            case 7:
              Pr(u) ? (he = 0, pa = null, Ph(e)) : (he = 0, pa = null, di(t, e, u, 7));
              break;
            case 5:
              var i = null;
              switch (Jt.tag) {
                case 26:
                  i = Jt.memoizedState;
                case 5:
                case 27:
                  var c = Jt;
                  if (i ? V0(i) : c.stateNode.complete) {
                    he = 0, pa = null;
                    var h = c.sibling;
                    if (h !== null) Jt = h;
                    else {
                      var x = c.return;
                      x !== null ? (Jt = x, yc(x)) : Jt = null;
                    }
                    break e;
                  }
              }
              he = 0, pa = null, di(t, e, u, 5);
              break;
            case 6:
              he = 0, pa = null, di(t, e, u, 6);
              break;
            case 8:
              hs(), ke = 6;
              break t;
            default:
              throw Error(d(462));
          }
        }
        lv();
        break;
      } catch (A) {
        Fh(t, A);
      }
    while (!0);
    return Rn = Tu = null, ut.H = a, ut.A = n, oe = l, Jt !== null ? 0 : (Te = null, Wt = 0, Mo(), ke);
  }
  function lv() {
    for (; Jt !== null && !du(); )
      Ih(Jt);
  }
  function Ih(t) {
    var e = mh(t.alternate, t, Bn);
    t.memoizedProps = t.pendingProps, e === null ? yc(t) : Jt = e;
  }
  function Ph(t) {
    var e = t, l = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = oh(
          l,
          e,
          e.pendingProps,
          e.type,
          void 0,
          Wt
        );
        break;
      case 11:
        e = oh(
          l,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          Wt
        );
        break;
      case 5:
        xf(e);
        var a = e;
        a === Sl && (Qt ? (Oo(a), a.tag === 5 && a.stateNode != null && (ze = a.stateNode)) : (Oo(a), Qt = !0));
      default:
        vh(l, e), e = Jt = jr(e, Bn), e = mh(l, e, Bn);
    }
    t.memoizedProps = t.pendingProps, e === null ? yc(t) : Jt = e;
  }
  function di(t, e, l, a) {
    Rn = Tu = null, xf(e), $u = null, Li = 0;
    var n = e.return;
    try {
      if (Qg(
        t,
        n,
        e,
        l,
        Wt
      )) {
        ke = 1, ko(
          t,
          Na(l, t.current)
        ), Jt = null;
        return;
      }
    } catch (u) {
      if (n !== null) throw Jt = n, u;
      ke = 1, ko(
        t,
        Na(l, t.current)
      ), Jt = null;
      return;
    }
    e.flags & 32768 ? (Qt || a === 1 ? t = !0 : ui || (Wt & 536870912) !== 0 ? t = !1 : (Pn = t = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = _l.current, a !== null && a.tag === 13 && (a.flags |= 16384))), t0(e, t)) : yc(e);
  }
  function yc(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        t0(
          e,
          Pn
        );
        return;
      }
      t = e.return;
      var l = Jg(
        e.alternate,
        e,
        Bn
      );
      if (l !== null) {
        Jt = l;
        return;
      }
      if (e = e.sibling, e !== null) {
        Jt = e;
        return;
      }
      Jt = e = t;
    } while (e !== null);
    ke === 0 && (ke = 5);
  }
  function t0(t, e) {
    do {
      var l = Fg(t.alternate, t);
      if (l !== null) {
        l.flags &= 32767, Jt = l;
        return;
      }
      if (l = t.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !e && (t = t.sibling, t !== null)) {
        Jt = t;
        return;
      }
      Jt = t = l;
    } while (t !== null);
    ke = 6, Jt = null;
  }
  function e0(t, e, l, a, n, u, i, c, h, x, A, U) {
    t.cancelPendingCommit = null;
    do
      bc();
    while (Ze !== 0);
    if ((oe & 6) !== 0) throw Error(d(327));
    if (e !== null) {
      if (e === t.current) throw Error(d(177));
      t === Te && (Jt = Te = null, Wt = 0), Uu = e, $a = t, dn = l, ds = n, Vh = a, av(
        t,
        e,
        l,
        i,
        c,
        h,
        U
      );
    }
  }
  function av(t, e, l, a, n, u, i) {
    var c = e.lanes | e.childLanes;
    if (rs = c, c |= Fc, Xa(
      t,
      l,
      c,
      a,
      n,
      u
    ), ci = null, (l & 335544064) === l ? (fi = _g(t), a = 10262) : (fi = null, a = 10256), (e.subtreeFlags & a) !== 0 || (e.flags & a) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, fv(wa, function() {
      return bs(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), ac = !1, a = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || a) {
      a = ut.T, ut.T = null, n = at.p, at.p = 2, u = oe, oe |= 4;
      try {
        kg(t, e, l);
      } finally {
        oe = u, at.p = n, ut.T = a;
      }
    }
    Ze = 1, ac ? oi = Ov(
      i,
      t.containerInfo,
      fi,
      gs,
      vs,
      uv,
      ys,
      bs,
      nv
    ) : (gs(), vs(), ys());
  }
  function nv(t) {
    if (Ze !== 0) {
      var e = $a.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function uv() {
    Ze === 3 && (Ze = 0, Lh(Uu, $a), Ze = 4);
  }
  function gs() {
    if (Ze === 1) {
      Ze = 0;
      var t = $a, e = Uu, l = dn, a = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || a) {
        a = ut.T, ut.T = null;
        var n = at.p;
        at.p = 2;
        var u = oe;
        oe |= 4;
        try {
          ki = ic = !1, Uh(e, t, l), l = Ns;
          var i = Cr(t.containerInfo), c = l.focusedElem, h = l.selectionRange;
          if (i !== c && c && c.ownerDocument && _r(
            c.ownerDocument.documentElement,
            c
          )) {
            if (h !== null && Qc(c)) {
              var x = h.start, A = h.end;
              if (A === void 0 && (A = x), "selectionStart" in c)
                c.selectionStart = x, c.selectionEnd = Math.min(
                  A,
                  c.value.length
                );
              else {
                var U = c.ownerDocument || document, b = U && U.defaultView || window;
                if (b.getSelection) {
                  var w = b.getSelection(), P = c.textContent.length, mt = Math.min(h.start, P), Lt = h.end === void 0 ? mt : Math.min(h.end, P);
                  !w.extend && mt > Lt && (i = Lt, Lt = mt, mt = i);
                  var S = Nr(
                    c,
                    mt
                  ), y = Nr(
                    c,
                    Lt
                  );
                  if (S && y && (w.rangeCount !== 1 || w.anchorNode !== S.node || w.anchorOffset !== S.offset || w.focusNode !== y.node || w.focusOffset !== y.offset)) {
                    var E = U.createRange();
                    E.setStart(S.node, S.offset), w.removeAllRanges(), mt > Lt ? (w.addRange(E), w.extend(y.node, y.offset)) : (E.setEnd(y.node, y.offset), w.addRange(E));
                  }
                }
              }
            }
            for (U = [], w = c; w = w.parentNode; )
              w.nodeType === 1 && U.push({
                element: w,
                left: w.scrollLeft,
                top: w.scrollTop
              });
            for (typeof c.focus == "function" && c.focus(), c = 0; c < U.length; c++) {
              var D = U[c];
              D.element.scrollLeft = D.left, D.element.scrollTop = D.top;
            }
          }
          Si = !!Os, Ns = Os = null;
        } finally {
          oe = u, at.p = n, ut.T = a;
        }
      }
      t.current = e, Ze = 2;
    }
  }
  function vs() {
    if (Ze === 2) {
      Ze = 0;
      var t = $a, e = Uu, l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        l = ut.T, ut.T = null;
        var a = at.p;
        at.p = 2;
        var n = oe;
        oe |= 4;
        try {
          Oh(t, e.alternate, e);
        } finally {
          oe = n, at.p = a, ut.T = l;
        }
      }
      Ze = 3;
    }
  }
  function ys() {
    if (Ze === 4 || Ze === 3) {
      Ze = 0;
      var t = oi;
      oi = null, Xu();
      var e = $a, l = Uu, a = dn, n = Vh, u = (a & 335544064) === a ? 10262 : 10256;
      if ((l.subtreeFlags & u) !== 0 || (l.flags & u) !== 0 ? Ze = 5 : (Ze = 0, Uu = $a = null, l0(e, e.pendingLanes)), u = e.pendingLanes, u === 0 && (eu = null), Ya(a), l = l.stateNode, dl && typeof dl.onCommitFiberRoot == "function")
        try {
          dl.onCommitFiberRoot(
            We,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (n !== null) {
        l = ut.T, u = at.p, at.p = 2, ut.T = null;
        try {
          for (var i = e.onRecoverableError, c = 0; c < n.length; c++) {
            var h = n[c];
            i(h.value, {
              componentStack: h.stack
            });
          }
        } finally {
          ut.T = l, at.p = u;
        }
      }
      if (n = ci, i = fi, fi = null, n !== null && (ci = null, i === null && (i = []), t !== null))
        for (h = 0; h < n.length; h++)
          l = (0, n[h])(
            i
          ), l !== void 0 && t.finished.finally(l);
      (dn & 3) !== 0 && bc(), hn(e), u = e.pendingLanes, (a & 261930) !== 0 && (u & 42) !== 0 ? e === mc ? Pi++ : (Pi = 0, mc = e) : (Pi = 0, mc = null), to(0);
    }
  }
  function l0(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Bi(e)));
  }
  function bc() {
    return oi !== null && (oi.skipTransition(), oi = null), gs(), vs(), ys(), bs();
  }
  function bs() {
    if (Ze !== 5) return !1;
    var t = $a, e = rs;
    rs = 0;
    var l = Ya(dn), a = ut.T, n = at.p;
    try {
      at.p = 32 > l ? 32 : l, ut.T = null, l = ds, ds = null;
      var u = $a, i = dn;
      if (Ze = 0, Uu = $a = null, dn = 0, (oe & 6) !== 0) throw Error(d(331));
      var c = oe;
      if (oe |= 4, Gh(u.current), Xh(
        u,
        u.current,
        i,
        l
      ), oe = c, to(0, !1), dl && typeof dl.onPostCommitFiberRoot == "function")
        try {
          dl.onPostCommitFiberRoot(We, u);
        } catch {
        }
      return !0;
    } finally {
      at.p = n, ut.T = a, l0(t, e);
    }
  }
  function a0(t, e, l) {
    e = Na(l, e), e = Uf(t.stateNode, e, 2), t = Jn(t, e, 2), t !== null && (ml(t, 2), hn(t));
  }
  function me(t, e, l) {
    if (t.tag === 3)
      a0(t, t, l);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          a0(
            e,
            t,
            l
          );
          break;
        } else if (e.tag === 1) {
          var a = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (eu === null || !eu.has(a))) {
            t = Na(l, t), l = Pd(2), a = Jn(e, l, 2), a !== null && (th(
              l,
              a,
              e,
              t
            ), ml(a, 2), hn(a));
            break;
          }
        }
        e = e.return;
      }
  }
  function ps(t, e, l) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new Ig();
      var n = /* @__PURE__ */ new Set();
      a.set(e, n);
    } else
      n = a.get(e), n === void 0 && (n = /* @__PURE__ */ new Set(), a.set(e, n));
    n.has(l) || (fs = !0, n.add(l), t = iv.bind(null, t, e, l), e.then(t, t));
  }
  function iv(t, e, l) {
    var a = t.pingCache;
    a !== null && a.delete(e), t.pingedLanes |= t.suspendedLanes & l, t.warmLanes &= ~l, Te === t && (Wt & l) === l && ((ke === 4 || ke === 3 && (Wt & 62914560) === Wt && 300 > rl() - rc) && (oe & 2) === 0 ? ri(t, 0) : sc |= l, ii === Wt && (ii = 0)), hn(t);
  }
  function n0(t, e) {
    e === 0 && (e = Sn()), t = pu(t, e), t !== null && (ml(t, e), hn(t));
  }
  function ov(t) {
    var e = t.memoizedState, l = 0;
    e !== null && (l = e.retryLane), n0(t, l);
  }
  function cv(t, e) {
    var l = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var a = t.stateNode, n = t.memoizedState;
        n !== null && (l = n.retryLane);
        break;
      case 19:
        a = t.stateNode;
        break;
      case 22:
        a = t.stateNode._retryCache;
        break;
      default:
        throw Error(d(314));
    }
    a !== null && a.delete(e), n0(t, l);
  }
  function fv(t, e) {
    return tl(t, e);
  }
  var hi = null, mi = null, Ss = !1, pc = !1, xs = !1, au = 0;
  function hn(t) {
    t !== mi && t.next === null && (mi === null ? hi = mi = t : mi = mi.next = t), pc = !0, Ss || (Ss = !0, rv());
  }
  function to(t, e) {
    if (!xs && pc) {
      xs = !0;
      do
        for (var l = !1, a = hi; a !== null; ) {
          if (t !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var u = 0;
            else {
              var i = a.suspendedLanes, c = a.pingedLanes;
              u = (1 << 31 - hl(42 | t) + 1) - 1, u &= n & ~(i & ~c), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (l = !0, c0(a, u));
          } else
            u = Wt, u = Re(
              a,
              a === Te ? u : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (u & 3) === 0 || Zl(a, u) || (l = !0, c0(a, u));
          a = a.next;
        }
      while (l);
      xs = !1;
    }
  }
  function sv() {
    u0();
  }
  function u0() {
    pc = Ss = !1;
    var t = 0;
    au !== 0 && Tv() && (t = au);
    for (var e = rl(), l = null, a = hi; a !== null; ) {
      var n = a.next, u = i0(a, e);
      u === 0 ? (a.next = null, l === null ? hi = n : l.next = n, n === null && (mi = l)) : (l = a, (t !== 0 || (u & 3) !== 0) && (pc = !0)), a = n;
    }
    Ze !== 0 && Ze !== 5 || to(t), au !== 0 && (au = 0);
  }
  function i0(t, e) {
    for (var l = t.suspendedLanes, a = t.pingedLanes, n = t.expirationTimes, u = t.pendingLanes & -62914561; 0 < u; ) {
      var i = 31 - hl(u), c = 1 << i, h = n[i];
      h === -1 ? ((c & l) === 0 || (c & a) !== 0) && (n[i] = Xn(c, e)) : h <= e && (t.expiredLanes |= c), u &= ~c;
    }
    if (e = Te, l = Wt, l = Re(
      t,
      t === e ? l : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a = t.callbackNode, l === 0 || t === e && (he === 2 || he === 9) || t.cancelPendingCommit !== null)
      return a !== null && a !== null && pn(a), t.callbackNode = null, t.callbackPriority = 0;
    if ((l & 3) === 0 || Zl(t, l)) {
      if (e = l & -l, e === t.callbackPriority) return e;
      switch (a !== null && pn(a), Ya(l)) {
        case 2:
        case 8:
          l = el;
          break;
        case 32:
          l = wa;
          break;
        case 268435456:
          l = en;
          break;
        default:
          l = wa;
      }
      return a = o0.bind(null, t), l = tl(l, a), t.callbackPriority = e, t.callbackNode = l, e;
    }
    return a !== null && a !== null && pn(a), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function o0(t, e) {
    if (Ze !== 0 && Ze !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var l = t.callbackNode;
    if (bc() && t.callbackNode !== l)
      return null;
    var a = Wt;
    return a = Re(
      t,
      t === Te ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a === 0 ? null : (Kh(t, a, e), i0(t, rl()), t.callbackNode != null && t.callbackNode === l ? o0.bind(null, t) : null);
  }
  function c0(t, e) {
    if (bc()) return null;
    Kh(t, e, !0);
  }
  function rv() {
    Ev(function() {
      (oe & 6) !== 0 ? tl(
        Ql,
        sv
      ) : u0();
    });
  }
  function Ts() {
    if (au === 0) {
      var t = wu;
      t === 0 && (t = De, De <<= 1, (De & 261888) === 0 && (De = 256)), au = t;
    }
    return au;
  }
  function f0(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : zl(t);
  }
  function dv(t, e, l, a, n) {
    if (e === "submit" && l && l.stateNode === n) {
      var u = f0(
        (n[gl] || null).action
      ), i = a.submitter;
      i && (e = (e = i[gl] || null) ? f0(e.formAction) : i.getAttribute("formAction"), e !== null && (u = e, i = null));
      var c = new vu(
        "action",
        "action",
        null,
        a,
        n
      );
      t.push({
        event: c,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (au !== 0) {
                  var h = new FormData(n, i);
                  Nf(
                    l,
                    {
                      pending: !0,
                      data: h,
                      method: n.method,
                      action: u
                    },
                    null,
                    h
                  );
                }
              } else
                typeof u == "function" && (c.preventDefault(), h = new FormData(n, i), Nf(
                  l,
                  {
                    pending: !0,
                    data: h,
                    method: n.method,
                    action: u
                  },
                  u,
                  h
                ));
            },
            currentTarget: n
          }
        ]
      });
    }
  }
  for (var Ms = 0; Ms < Jc.length; Ms++) {
    var Es = Jc[Ms], hv = Es.toLowerCase(), mv = Es[0].toUpperCase() + Es.slice(1);
    Ja(
      hv,
      "on" + mv
    );
  }
  Ja(Ur, "onAnimationEnd"), Ja(Hr, "onAnimationIteration"), Ja(Lr, "onAnimationStart"), Ja("dblclick", "onDoubleClick"), Ja("focusin", "onFocus"), Ja("focusout", "onBlur"), Ja(Mg, "onTransitionRun"), Ja(Eg, "onTransitionStart"), Ja(wg, "onTransitionCancel"), Ja(Xr, "onTransitionEnd"), p("onMouseEnter", ["mouseout", "mouseover"]), p("onMouseLeave", ["mouseout", "mouseover"]), p("onPointerEnter", ["pointerout", "pointerover"]), p("onPointerLeave", ["pointerout", "pointerover"]), r(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), r(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), r("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), r(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), r(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), r(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var eo = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), gv = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(eo)
  );
  function s0(t, e) {
    e = (e & 4) !== 0;
    for (var l = 0; l < t.length; l++) {
      var a = t[l], n = a.event;
      a = a.listeners;
      t: {
        var u = void 0;
        if (e)
          for (var i = a.length - 1; 0 <= i; i--) {
            var c = a[i], h = c.instance, x = c.currentTarget;
            if (c = c.listener, h !== u && n.isPropagationStopped())
              break t;
            u = c, n.currentTarget = x;
            try {
              u(n);
            } catch (A) {
              To(A);
            }
            n.currentTarget = null, u = h;
          }
        else
          for (i = 0; i < a.length; i++) {
            if (c = a[i], h = c.instance, x = c.currentTarget, c = c.listener, h !== u && n.isPropagationStopped())
              break t;
            u = c, n.currentTarget = x;
            try {
              u(n);
            } catch (A) {
              To(A);
            }
            n.currentTarget = null, u = h;
          }
      }
    }
  }
  function Ft(t, e) {
    var l = e[Ga];
    l === void 0 && (l = e[Ga] = /* @__PURE__ */ new Set());
    var a = t + "__bubble";
    l.has(a) || (r0(e, t, 2, !1), l.add(a));
  }
  function ws(t, e, l) {
    var a = 0;
    e && (a |= 4), r0(
      l,
      t,
      a,
      e
    );
  }
  var Sc = "_reactListening" + Math.random().toString(36).slice(2);
  function zs(t) {
    if (!t[Sc]) {
      t[Sc] = !0, Va.forEach(function(l) {
        l !== "selectionchange" && (gv.has(l) || ws(l, !1, t), ws(l, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Sc] || (e[Sc] = !0, ws("selectionchange", !1, e));
    }
  }
  function r0(t, e, l, a) {
    switch (tm(e)) {
      case 2:
        var n = o1;
        break;
      case 8:
        n = c1;
        break;
      default:
        n = Ks;
    }
    l = n.bind(
      null,
      e,
      l,
      t
    ), n = void 0, !ln || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (n = !0), a ? n !== void 0 ? t.addEventListener(e, l, {
      capture: !0,
      passive: n
    }) : t.addEventListener(e, l, !0) : n !== void 0 ? t.addEventListener(e, l, {
      passive: n
    }) : t.addEventListener(e, l, !1);
  }
  function As(t, e, l, a, n) {
    var u = a;
    if ((e & 1) === 0 && (e & 2) === 0 && a !== null)
      t: for (; ; ) {
        if (a === null) return;
        var i = a.tag;
        if (i === 3 || i === 4) {
          var c = a.stateNode.containerInfo;
          if (c === n) break;
          if (i === 4)
            for (i = a.return; i !== null; ) {
              var h = i.tag;
              if ((h === 3 || h === 4) && i.stateNode.containerInfo === n)
                return;
              i = i.return;
            }
          for (; c !== null; ) {
            if (i = vl(c), i === null) return;
            if (h = i.tag, h === 5 || h === 6 || h === 26 || h === 27) {
              a = u = i;
              continue t;
            }
            c = c.parentNode;
          }
        }
        a = a.return;
      }
    Qe(function() {
      var x = u, A = Za(l), U = [];
      t: {
        var b = Yr.get(t);
        if (b !== void 0) {
          var w = vu, P = t;
          switch (t) {
            case "keypress":
              if (de(l) === 0) break t;
            case "keydown":
            case "keyup":
              w = Pm;
              break;
            case "focusin":
              P = "focus", w = _e;
              break;
            case "focusout":
              P = "blur", w = _e;
              break;
            case "beforeblur":
            case "afterblur":
              w = _e;
              break;
            case "click":
              if (l.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              w = nl;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              w = ma;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              w = ng;
              break;
            case Ur:
            case Hr:
            case Lr:
              w = So;
              break;
            case Xr:
              w = ig;
              break;
            case "scroll":
            case "scrollend":
              w = bo;
              break;
            case "wheel":
              w = cg;
              break;
            case "copy":
            case "cut":
            case "paste":
              w = Km;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              w = vr;
              break;
            case "submit":
              w = lg;
              break;
            case "toggle":
            case "beforetoggle":
              w = sg;
          }
          var mt = (e & 4) !== 0, Lt = !mt && (t === "scroll" || t === "scrollend"), S = mt ? b !== null ? b + "Capture" : null : b;
          mt = [];
          for (var y = x, E; y !== null; ) {
            var D = y;
            if (E = D.stateNode, D = D.tag, D !== 5 && D !== 26 && D !== 27 || E === null || S === null || (D = ie(y, S), D != null && mt.push(
              lo(y, D, E)
            )), Lt) break;
            y = y.return;
          }
          0 < mt.length && (b = new w(
            b,
            P,
            null,
            l,
            A
          ), U.push({ event: b, listeners: mt }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (w = t === "mouseover" || t === "pointerover", b = t === "mouseout" || t === "pointerout", w && l !== Ll && (P = l.relatedTarget || l.fromElement) && (vl(P) || P[fa]))
            break t;
          (b || w) && (P = A.window === A ? A : (w = A.ownerDocument) ? w.defaultView || w.parentWindow : window, b ? (w = l.relatedTarget || l.toElement, b = x, w = w ? vl(w) : null, w !== null && (Lt = _(w), mt = w.tag, w !== Lt || mt !== 5 && mt !== 27 && mt !== 6) && (w = null)) : (b = null, w = x), b !== w && (mt = nl, D = "onMouseLeave", S = "onMouseEnter", y = "mouse", (t === "pointerout" || t === "pointerover") && (mt = vr, D = "onPointerLeave", S = "onPointerEnter", y = "pointer"), Lt = b == null ? P : Qa(b), E = w == null ? P : Qa(w), P = new mt(
            D,
            y + "leave",
            b,
            l,
            A
          ), P.target = Lt, P.relatedTarget = E, D = null, vl(A) === x && (mt = new mt(
            S,
            y + "enter",
            w,
            l,
            A
          ), mt.target = E, mt.relatedTarget = Lt, D = mt), Lt = D, mt = b && w ? nt(
            b,
            w,
            vv
          ) : null, b !== null && d0(
            U,
            P,
            b,
            mt,
            !1
          ), w !== null && Lt !== null && d0(
            U,
            Lt,
            w,
            mt,
            !0
          )));
        }
        t: {
          if (b = x ? Qa(x) : window, w = b.nodeName && b.nodeName.toLowerCase(), w === "select" || w === "input" && b.type === "file")
            var ot = Er;
          else if (Tr(b))
            if (wr)
              ot = Sg;
            else {
              ot = bg;
              var $t = yg;
            }
          else
            w = b.nodeName, !w || w.toLowerCase() !== "input" || b.type !== "checkbox" && b.type !== "radio" ? x && xe(x.elementType) && (ot = Er) : ot = pg;
          if (ot && (ot = ot(t, x))) {
            Mr(
              U,
              ot,
              l,
              A
            );
            break t;
          }
          $t && $t(t, b, x);
        }
        switch ($t = x ? Qa(x) : window, t) {
          case "focusin":
            (Tr($t) || $t.contentEditable === "true") && (ju = $t, Vc = x, _i = null);
            break;
          case "focusout":
            _i = Vc = ju = null;
            break;
          case "mousedown":
            Zc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Zc = !1, Dr(U, l, A);
            break;
          case "selectionchange":
            if (Tg) break;
          case "keydown":
          case "keyup":
            Dr(U, l, A);
        }
        var St;
        if (Yc)
          t: {
            switch (t) {
              case "compositionstart":
                var Rt = "onCompositionStart";
                break t;
              case "compositionend":
                Rt = "onCompositionEnd";
                break t;
              case "compositionupdate":
                Rt = "onCompositionUpdate";
                break t;
            }
            Rt = void 0;
          }
        else
          Gu ? Sr(t, l) && (Rt = "onCompositionEnd") : t === "keydown" && l.keyCode === 229 && (Rt = "onCompositionStart");
        Rt && (yr && l.locale !== "ko" && (Gu || Rt !== "onCompositionStart" ? Rt === "onCompositionEnd" && Gu && (St = Ve()) : (Ol = A, Aa = "value" in Ol ? Ol.value : Ol.textContent, Gu = !0)), $t = xc(x, Rt), 0 < $t.length && (Rt = new gr(
          Rt,
          t,
          null,
          l,
          A
        ), U.push({ event: Rt, listeners: $t }), St ? Rt.data = St : (St = xr(l), St !== null && (Rt.data = St)))), (St = dg ? hg(t, l) : mg(t, l)) && (Rt = xc(x, "onBeforeInput"), 0 < Rt.length && ($t = new gr(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          A
        ), U.push({
          event: $t,
          listeners: Rt
        }), $t.data = St)), dv(
          U,
          t,
          x,
          l,
          A
        );
      }
      s0(U, e);
    });
  }
  function lo(t, e, l) {
    return {
      instance: t,
      listener: e,
      currentTarget: l
    };
  }
  function xc(t, e) {
    for (var l = e + "Capture", a = []; t !== null; ) {
      var n = t, u = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || u === null || (n = ie(t, l), n != null && a.unshift(
        lo(t, n, u)
      ), n = ie(t, e), n != null && a.push(
        lo(t, n, u)
      )), t.tag === 3) return a;
      t = t.return;
    }
    return [];
  }
  function vv(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function d0(t, e, l, a, n) {
    for (var u = e._reactName, i = []; l !== null && l !== a; ) {
      var c = l, h = c.alternate, x = c.stateNode;
      if (c = c.tag, h !== null && h === a) break;
      c !== 5 && c !== 26 && c !== 27 || x === null || (h = x, n ? (x = ie(l, u), x != null && i.unshift(
        lo(l, x, h)
      )) : n || (x = ie(l, u), x != null && i.push(
        lo(l, x, h)
      ))), l = l.return;
    }
    i.length !== 0 && t.push({ event: e, listeners: i });
  }
  var yv = /\r\n?/g, bv = /\u0000|\uFFFD/g;
  function h0(t) {
    return (typeof t == "string" ? t : "" + t).replace(yv, `
`).replace(bv, "");
  }
  function m0(t, e) {
    return e = h0(e), h0(t) === e;
  }
  function ge(t, e, l, a, n, u) {
    switch (l) {
      case "children":
        if (typeof a == "string")
          e === "body" || e === "textarea" && a === "" || Ne(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          e !== "body" && Ne(t, "" + a);
        else return;
        break;
      case "className":
        Mt(t, "class", a);
        break;
      case "tabIndex":
        Mt(t, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Mt(t, l, a);
        break;
      case "style":
        zt(t, a, u);
        return;
      case "data":
        if (e !== "object") {
          Mt(t, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (e !== "a" || l !== "href")) {
          t.removeAttribute(l);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(l);
          break;
        }
        a = zl(a), t.setAttribute(l, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          t.setAttribute(
            l,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof u == "function" && (l === "formAction" ? (e !== "input" && ge(t, e, "name", n.name, n, null), ge(
            t,
            e,
            "formEncType",
            n.formEncType,
            n,
            null
          ), ge(
            t,
            e,
            "formMethod",
            n.formMethod,
            n,
            null
          ), ge(
            t,
            e,
            "formTarget",
            n.formTarget,
            n,
            null
          )) : (ge(t, e, "encType", n.encType, n, null), ge(t, e, "method", n.method, n, null), ge(t, e, "target", n.target, n, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(l);
          break;
        }
        a = zl(a), t.setAttribute(l, a);
        break;
      case "onClick":
        a != null && (t.onclick = Je);
        return;
      case "onScroll":
        a != null && Ft("scroll", t);
        return;
      case "onScrollEnd":
        a != null && Ft("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(d(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(d(60));
            u?.__html !== l && (t.innerHTML = l);
          }
        }
        break;
      case "multiple":
        t.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        t.muted = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (a == null || typeof a == "function" || typeof a == "boolean" || typeof a == "symbol") {
          t.removeAttribute("xlink:href");
          break;
        }
        l = zl(a), t.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          l
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        a != null && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(l, a) : t.removeAttribute(l);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        a && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(l, "") : t.removeAttribute(l);
        break;
      case "capture":
      case "download":
        a === !0 ? t.setAttribute(l, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(l, a) : t.removeAttribute(l);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? t.setAttribute(l, a) : t.removeAttribute(l);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? t.removeAttribute(l) : t.setAttribute(l, a);
        break;
      case "popover":
        Ft("beforetoggle", t), Ft("toggle", t), it(t, "popover", a);
        break;
      case "xlinkActuate":
        I(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        I(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        I(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        I(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        I(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        I(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        I(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        I(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        I(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        it(t, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N")
          l = da.get(l) || l, it(t, l, a);
        else return;
    }
    O = !0;
  }
  function Rs(t, e, l, a, n, u) {
    switch (l) {
      case "style":
        zt(t, a, u);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(d(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(d(60));
            u?.__html !== l && (t.innerHTML = l);
          }
        }
        break;
      case "children":
        if (typeof a == "string") Ne(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          Ne(t, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && Ft("scroll", t);
        return;
      case "onScrollEnd":
        a != null && Ft("scrollend", t);
        return;
      case "onClick":
        a != null && (t.onclick = Je);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!f.hasOwnProperty(l))
          t: {
            if (l[0] === "o" && l[1] === "n" && (n = l.endsWith("Capture"), u = l.slice(2, n ? l.length - 7 : void 0), e = t[gl] || null, e = e != null ? e[l] : null, typeof e == "function" && t.removeEventListener(u, e, n), typeof a == "function")) {
              typeof e != "function" && e !== null && (l in t ? t[l] = null : t.hasAttribute(l) && t.removeAttribute(l)), t.addEventListener(u, a, n);
              break t;
            }
            O = !0, l in t ? t[l] = a : a === !0 ? t.setAttribute(l, "") : it(t, l, a);
          }
        return;
    }
    O = !0;
  }
  function Bl(t, e, l) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        Ft("error", t), Ft("load", t);
        var a = !1, n = !1, u;
        for (u in l)
          if (l.hasOwnProperty(u)) {
            var i = l[u];
            if (i != null)
              switch (u) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  n = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(d(137, e));
                default:
                  ge(t, e, u, i, l, null);
              }
          }
        n && ge(t, e, "srcSet", l.srcSet, l, null), a && ge(t, e, "src", l.src, l, null);
        return;
      case "input":
        Ft("invalid", t);
        var c = u = i = n = null, h = null, x = null;
        for (a in l)
          if (l.hasOwnProperty(a)) {
            var A = l[a];
            if (A != null)
              switch (a) {
                case "name":
                  n = A;
                  break;
                case "type":
                  i = A;
                  break;
                case "checked":
                  h = A;
                  break;
                case "defaultChecked":
                  x = A;
                  break;
                case "value":
                  u = A;
                  break;
                case "defaultValue":
                  c = A;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (A != null)
                    throw Error(d(137, e));
                  break;
                default:
                  ge(t, e, a, A, l, null);
              }
          }
        ue(
          t,
          u,
          c,
          h,
          x,
          i,
          n,
          !1
        );
        return;
      case "select":
        Ft("invalid", t), a = i = u = null;
        for (n in l)
          if (l.hasOwnProperty(n) && (c = l[n], c != null))
            switch (n) {
              case "value":
                u = c;
                break;
              case "defaultValue":
                i = c;
                break;
              case "multiple":
                a = c;
              default:
                ge(t, e, n, c, l, null);
            }
        e = u, l = i, t.multiple = !!a, e != null ? Nt(t, !!a, e, !1) : l != null && Nt(t, !!a, l, !0);
        return;
      case "textarea":
        Ft("invalid", t), u = n = a = null;
        for (i in l)
          if (l.hasOwnProperty(i) && (c = l[i], c != null))
            switch (i) {
              case "value":
                a = c;
                break;
              case "defaultValue":
                n = c;
                break;
              case "children":
                u = c;
                break;
              case "dangerouslySetInnerHTML":
                if (c != null) throw Error(d(91));
                break;
              default:
                ge(t, e, i, c, l, null);
            }
        re(t, a, n, u);
        return;
      case "option":
        for (h in l)
          l.hasOwnProperty(h) && (a = l[h], a != null) && (h === "selected" ? t.selected = a && typeof a != "function" && typeof a != "symbol" : ge(t, e, h, a, l, null));
        return;
      case "dialog":
        Ft("beforetoggle", t), Ft("toggle", t), Ft("cancel", t), Ft("close", t);
        break;
      case "iframe":
      case "object":
        Ft("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < eo.length; a++)
          Ft(eo[a], t);
        break;
      case "image":
        Ft("error", t), Ft("load", t);
        break;
      case "details":
        Ft("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        Ft("error", t), Ft("load", t);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (x in l)
          if (l.hasOwnProperty(x) && (a = l[x], a != null))
            switch (x) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(d(137, e));
              default:
                ge(t, e, x, a, l, null);
            }
        return;
      default:
        if (xe(e)) {
          for (A in l)
            l.hasOwnProperty(A) && (a = l[A], a !== void 0 && Rs(
              t,
              e,
              A,
              a,
              l,
              void 0
            ));
          return;
        }
    }
    for (c in l)
      l.hasOwnProperty(c) && (a = l[c], a != null && ge(t, e, c, a, l, null));
  }
  var pv = {};
  function Sv(t, e, l, a) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var n = null, u = null, i = null, c = null, h = null, x = null, A = null;
        for (w in l) {
          var U = l[w];
          if (l.hasOwnProperty(w) && U != null)
            switch (w) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                h = U;
              default:
                a.hasOwnProperty(w) || ge(t, e, w, null, a, U);
            }
        }
        for (var b in a) {
          var w = a[b];
          if (U = l[b], a.hasOwnProperty(b) && (w != null || U != null))
            switch (b) {
              case "type":
                w !== U && (O = !0), u = w;
                break;
              case "name":
                w !== U && (O = !0), n = w;
                break;
              case "checked":
                w !== U && (O = !0), x = w;
                break;
              case "defaultChecked":
                w !== U && (O = !0), A = w;
                break;
              case "value":
                w !== U && (O = !0), i = w;
                break;
              case "defaultValue":
                w !== U && (O = !0), c = w;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (w != null)
                  throw Error(d(137, e));
                break;
              default:
                w !== U && ge(
                  t,
                  e,
                  b,
                  w,
                  a,
                  U
                );
            }
        }
        Kt(
          t,
          i,
          c,
          h,
          x,
          A,
          u,
          n
        );
        return;
      case "select":
        w = i = c = b = null;
        for (u in l)
          if (h = l[u], l.hasOwnProperty(u) && h != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                w = h;
              default:
                a.hasOwnProperty(u) || ge(
                  t,
                  e,
                  u,
                  null,
                  a,
                  h
                );
            }
        for (n in a)
          if (u = a[n], h = l[n], a.hasOwnProperty(n) && (u != null || h != null))
            switch (n) {
              case "value":
                u !== h && (O = !0), b = u;
                break;
              case "defaultValue":
                u !== h && (O = !0), c = u;
                break;
              case "multiple":
                u !== h && (O = !0), i = u;
              default:
                u !== h && ge(
                  t,
                  e,
                  n,
                  u,
                  a,
                  h
                );
            }
        e = c, l = i, a = w, b != null ? Nt(t, !!l, b, !1) : !!a != !!l && (e != null ? Nt(t, !!l, e, !0) : Nt(t, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        w = b = null;
        for (c in l)
          if (n = l[c], l.hasOwnProperty(c) && n != null && !a.hasOwnProperty(c))
            switch (c) {
              case "value":
                break;
              case "children":
                break;
              default:
                ge(t, e, c, null, a, n);
            }
        for (i in a)
          if (n = a[i], u = l[i], a.hasOwnProperty(i) && (n != null || u != null))
            switch (i) {
              case "value":
                n !== u && (O = !0), b = n;
                break;
              case "defaultValue":
                n !== u && (O = !0), w = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(d(91));
                break;
              default:
                n !== u && ge(t, e, i, n, a, u);
            }
        pt(t, b, w);
        return;
      case "option":
        for (var P in l)
          b = l[P], l.hasOwnProperty(P) && b != null && !a.hasOwnProperty(P) && (P === "selected" ? t.selected = !1 : ge(
            t,
            e,
            P,
            null,
            a,
            b
          ));
        for (h in a)
          b = a[h], w = l[h], a.hasOwnProperty(h) && b !== w && (b != null || w != null) && (h === "selected" ? (b !== w && (O = !0), t.selected = b && typeof b != "function" && typeof b != "symbol") : ge(
            t,
            e,
            h,
            b,
            a,
            w
          ));
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var mt in l)
          b = l[mt], l.hasOwnProperty(mt) && b != null && !a.hasOwnProperty(mt) && ge(t, e, mt, null, a, b);
        for (x in a)
          if (b = a[x], w = l[x], a.hasOwnProperty(x) && b !== w && (b != null || w != null))
            switch (x) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (b != null)
                  throw Error(d(137, e));
                break;
              default:
                ge(
                  t,
                  e,
                  x,
                  b,
                  a,
                  w
                );
            }
        return;
      default:
        if (xe(e)) {
          for (var Lt in l)
            b = l[Lt], l.hasOwnProperty(Lt) && b !== void 0 && !a.hasOwnProperty(Lt) && Rs(
              t,
              e,
              Lt,
              void 0,
              a,
              b
            );
          for (A in a)
            b = a[A], w = l[A], !a.hasOwnProperty(A) || b === w || b === void 0 && w === void 0 || Rs(
              t,
              e,
              A,
              b,
              a,
              w
            );
          return;
        }
    }
    for (var S in l)
      b = l[S], l.hasOwnProperty(S) && b != null && !a.hasOwnProperty(S) && ge(t, e, S, null, a, b);
    for (U in a)
      b = a[U], w = l[U], !a.hasOwnProperty(U) || b === w || b == null && w == null || ge(t, e, U, b, a, w);
  }
  function g0(t) {
    switch (t) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function xv() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, l = performance.getEntriesByType("resource"), a = 0; a < l.length; a++) {
        var n = l[a], u = n.transferSize, i = n.initiatorType, c = n.duration;
        if (u && c && g0(i)) {
          for (i = 0, c = n.responseEnd, a += 1; a < l.length; a++) {
            var h = l[a], x = h.startTime;
            if (x > c) break;
            var A = h.transferSize, U = h.initiatorType;
            A && g0(U) && (h = h.responseEnd, i += A * (h < c ? 1 : (c - x) / (h - x)));
          }
          if (--a, e += 8 * (u + i) / (n.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var Os = null, Ns = null;
  function ao(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function v0(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function y0(t, e) {
    if (t === 0)
      switch (e) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && e === "foreignObject" ? 0 : t;
  }
  function b0(t, e, l, a) {
    return l = ao(
      l
    ).createElement(t), l[Oe] = a, l[gl] = e, Bl(l, t, e), Be(l), l;
  }
  function _s(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var Cs = null;
  function Tv() {
    var t = window.event;
    return t && t.type === "popstate" ? t === Cs ? !1 : (Cs = t, !0) : (Cs = null, !1);
  }
  var Ds = typeof setTimeout == "function" ? setTimeout : void 0, Mv = typeof clearTimeout == "function" ? clearTimeout : void 0, p0 = typeof Promise == "function" ? Promise : void 0, S0 = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Ds, Ev = typeof queueMicrotask == "function" ? queueMicrotask : typeof p0 < "u" ? function(t) {
    return p0.resolve(null).then(t).catch(wv);
  } : Ds;
  function wv(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function nu(t) {
    return t === "head";
  }
  function x0(t, e) {
    var l = e, a = 0;
    do {
      var n = l.nextSibling;
      if (t.removeChild(l), n && n.nodeType === 8)
        if (l = n.data, l === "/$" || l === "/&") {
          if (a === 0) {
            t.removeChild(n), xi(e);
            return;
          }
          a--;
        } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&")
          a++;
        else if (l === "html")
          Gs(
            t.ownerDocument.documentElement
          );
        else if (l === "head") {
          l = t.ownerDocument.head, Gs(l);
          for (var u = l.firstChild; u; ) {
            var i = u.nextSibling, c = u.nodeName;
            u[sa] || c === "SCRIPT" || c === "STYLE" || c === "LINK" && u.rel.toLowerCase() === "stylesheet" || l.removeChild(u), u = i;
          }
        } else
          l === "body" && Gs(t.ownerDocument.body);
      l = n;
    } while (l);
    xi(e);
  }
  function T0(t, e) {
    var l = t;
    t = 0;
    do {
      var a = l.nextSibling;
      if (l.nodeType === 1 ? e ? (l._stashedDisplay = l.style.display, l.style.display = "none") : (l.style.display = l._stashedDisplay || "", l.getAttribute("style") === "" && l.removeAttribute("style")) : l.nodeType === 3 && (e ? (l._stashedText = l.nodeValue, l.nodeValue = "") : l.nodeValue = l._stashedText || ""), a && a.nodeType === 8)
        if (l = a.data, l === "/$") {
          if (t === 0) break;
          t--;
        } else
          l !== "$" && l !== "$?" && l !== "$~" && l !== "$!" || t++;
      l = a;
    } while (l);
  }
  function M0(t, e, l) {
    if (e = CSS.escape(e) !== e ? "r-" + btoa(e).replace(/=/g, "") : e, t.style.viewTransitionName = e, l != null && (t.style.viewTransitionClass = l), l = getComputedStyle(t), l.display === "inline") {
      if (e = t.getClientRects(), e.length === 1) var a = 1;
      else
        for (var n = a = 0; n < e.length; n++) {
          var u = e[n];
          0 < u.width && 0 < u.height && a++;
        }
      a === 1 && (t = t.style, t.display = e.length === 1 ? "inline-block" : "block", t.marginTop = "-" + l.paddingTop, t.marginBottom = "-" + l.paddingBottom);
    }
  }
  function E0(t, e) {
    t = t.style, e = e.style;
    var l = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
    t.viewTransitionName = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), l = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (l = e.display, t.display = l == null || typeof l == "boolean" ? "" : l, l = e.margin, l != null ? t.margin = l : (l = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = l == null || typeof l == "boolean" ? "" : l, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)));
  }
  function zv(t, e, l) {
    return l = l.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= l.innerHeight && t.left <= l.innerWidth
    };
  }
  function Bs(t) {
    var e = t.getBoundingClientRect(), l = getComputedStyle(t);
    return zv(e, l, t);
  }
  function Av(t) {
    return t.documentElement.clientHeight;
  }
  function Rv(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function Ov(t, e, l, a, n, u, i, c, h) {
    var x = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var A = x.startViewTransition({
        update: function() {
          var b = x.defaultView, w = b.navigation && b.navigation.transition, P = x.fonts.status;
          a();
          var mt = [];
          if (P === "loaded" && (Av(x), x.fonts.status === "loading" && mt.push(x.fonts.ready)), P = mt.length, t !== null)
            for (var Lt = t.suspenseyImages, S = 0, y = 0; y < Lt.length; y++) {
              var E = Lt[y];
              if (!E.complete) {
                var D = E.getBoundingClientRect();
                if (0 < D.bottom && 0 < D.right && D.top < b.innerHeight && D.left < b.innerWidth) {
                  if (S += Z0(E), S > Ec) {
                    mt.length = P;
                    break;
                  }
                  E = new Promise(
                    Rv.bind(E)
                  ), mt.push(E);
                }
              }
            }
          if (0 < mt.length)
            return b = Promise.race([
              Promise.all(mt),
              new Promise(function(ot) {
                return setTimeout(ot, 500);
              })
            ]).then(n, n), (w ? Promise.allSettled([w.finished, b]) : b).then(u, u);
          if (n(), w)
            return w.finished.then(
              u,
              u
            );
          u();
        },
        types: l
      });
      x.__reactViewTransition = A;
      var U = [];
      return A.ready.then(
        function() {
          for (var b = x.documentElement.getAnimations({
            subtree: !0
          }), w = 0; w < b.length; w++) {
            var P = b[w], mt = P.effect, Lt = mt.pseudoElement;
            if (Lt != null && Lt.startsWith("::view-transition")) {
              U.push(P), P = mt.getKeyframes();
              for (var S = Lt = void 0, y = !0, E = 0; E < P.length; E++) {
                var D = P[E], ot = D.width;
                if (Lt === void 0) Lt = ot;
                else if (Lt !== ot) {
                  y = !1;
                  break;
                }
                if (ot = D.height, S === void 0) S = ot;
                else if (S !== ot) {
                  y = !1;
                  break;
                }
                delete D.width, delete D.height, D.transform === "none" && delete D.transform;
              }
              y && Lt !== void 0 && S !== void 0 && (mt.setKeyframes(P), y = getComputedStyle(
                mt.target,
                mt.pseudoElement
              ), y.width !== Lt || y.height !== S) && (y = P[0], y.width = Lt, y.height = S, y = P[P.length - 1], y.width = Lt, y.height = S, mt.setKeyframes(P));
            }
          }
          i();
        },
        function(b) {
          x.__reactViewTransition === A && (x.__reactViewTransition = null);
          try {
            typeof b == "object" && b !== null && b.name === "InvalidStateError" && (b.message === "View transition was skipped because document visibility state is hidden." || b.message === "Skipping view transition because document visibility state has become hidden." || b.message === "Skipping view transition because viewport size changed." || b.message === "Transition was aborted because of invalid state") && (b = null), b !== null && h(b);
          } finally {
            a(), n(), i();
          }
        }
      ), A.finished.finally(function() {
        for (var b = 0; b < U.length; b++)
          U[b].cancel();
        x.__reactViewTransition === A && (x.__reactViewTransition = null), c();
      }), A;
    } catch {
      return a(), n(), i(), null;
    }
  }
  function Hu(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  Hu.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : ft({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, Hu.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, l = t.getAnimations({ subtree: !0 }), a = [], n = 0; n < l.length; n++) {
      var u = l[n].effect;
      u !== null && u.target === t && u.pseudoElement === e && a.push(l[n]);
    }
    return a;
  }, Hu.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function w0(t) {
    return {
      name: t,
      group: new Hu("group", t),
      imagePair: new Hu("image-pair", t),
      old: new Hu("old", t),
      new: new Hu("new", t)
    };
  }
  function Ta(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  Ta.prototype.addEventListener = function(t, e, l) {
    var a = null, n = null;
    if (!(l != null && typeof l != "boolean" && (a = l.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var u = this._eventListeners;
      if (A0(u, t, e, l) === -1) {
        var i = this, c = e;
        l != null && typeof l != "boolean" && l.once === !0 && (c = function(h) {
          i.removeEventListener(
            t,
            e,
            l
          ), typeof e == "function" ? e.call(this, h) : e.handleEvent(h);
        }), a !== null && (n = i.removeEventListener.bind(
          i,
          t,
          e,
          l
        ), a.addEventListener("abort", n, { once: !0 }), n = a.removeEventListener.bind(a, "abort", n)), a = gi(l), u.push({
          type: t,
          listener: e,
          optionsOrUseCapture: l,
          attachedListener: c,
          cleanup: n
        }), g(
          this._fragmentFiber.child,
          !1,
          Nv,
          t,
          c,
          a
        );
      }
      this._eventListeners = u;
    }
  };
  function Nv(t, e, l, a) {
    return yt(t).addEventListener(
      e,
      l,
      a
    ), !1;
  }
  Ta.prototype.removeEventListener = function(t, e, l) {
    var a = this._eventListeners;
    if (a !== null && (e = A0(
      a,
      t,
      e,
      l
    ), e !== -1)) {
      var n = a[e];
      l = n.attachedListener;
      var u = n.cleanup;
      n = gi(n.optionsOrUseCapture), g(
        this._fragmentFiber.child,
        !1,
        _v,
        t,
        l,
        n
      ), a.splice(e, 1), u !== null && u();
    }
  };
  function _v(t, e, l, a) {
    return yt(t).removeEventListener(
      e,
      l,
      a
    ), !1;
  }
  function gi(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function z0(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function A0(t, e, l, a) {
    if (t.length === 0) return -1;
    a = z0(a);
    for (var n = 0; n < t.length; n++) {
      var u = t[n];
      if (u.type === e && u.listener === l && z0(u.optionsOrUseCapture) === a)
        return n;
    }
    return -1;
  }
  Ta.prototype.dispatchEvent = function(t) {
    var e = B(
      this._fragmentFiber
    );
    if (e === null) return !0;
    e = yt(e);
    var l = this._eventListeners;
    if (l !== null && 0 < l.length || !t.bubbles) {
      var a = e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
      if (l)
        for (var n = 0; n < l.length; n++) {
          var u = l[n];
          a.addEventListener(
            u.type,
            u.attachedListener,
            gi(u.optionsOrUseCapture)
          );
        }
      if (e.appendChild(a), t = a.dispatchEvent(t), l)
        for (n = 0; n < l.length; n++)
          u = l[n], a.removeEventListener(
            u.type,
            u.attachedListener,
            gi(u.optionsOrUseCapture)
          );
      return e.removeChild(a), t;
    }
    return e.dispatchEvent(t);
  }, Ta.prototype.focus = function(t) {
    g(
      this._fragmentFiber.child,
      !0,
      R0,
      t,
      void 0,
      void 0
    );
  };
  function R0(t, e) {
    return t.tag === 6 ? !1 : (t = yt(t), Qv(t, e));
  }
  Ta.prototype.focusLast = function(t) {
    var e = [];
    g(
      this._fragmentFiber.child,
      !0,
      Us,
      e,
      void 0,
      void 0
    );
    for (var l = e.length - 1; 0 <= l && !R0(e[l], t); l--) ;
  };
  function Us(t, e) {
    return e.push(t), !1;
  }
  Ta.prototype.blur = function() {
    var t = B(
      this._fragmentFiber
    );
    t !== null && (t = yt(t), t = ao(t).activeElement, t !== null && g(
      this._fragmentFiber.child,
      !1,
      Cv,
      t,
      void 0,
      void 0
    ));
  };
  function Cv(t, e) {
    return t.tag === 6 ? !1 : (t = yt(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  Ta.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), g(
      this._fragmentFiber.child,
      !1,
      Dv,
      t,
      void 0,
      void 0
    );
  };
  function Dv(t, e) {
    return t.tag === 6 || (t = yt(t), e.observe(t)), !1;
  }
  Ta.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), g(
        this._fragmentFiber.child,
        !1,
        Bv,
        t,
        void 0,
        void 0
      );
      for (var l = e = 0; l < Ia.length; l++) {
        var a = Ia[l];
        a.fragmentInstance === this && a.observer === t ? t.unobserve(a.instance) : Ia[e++] = a;
      }
      Ia.length = e;
    }
  };
  function Bv(t, e) {
    return t.tag === 6 || (t = yt(t), e.unobserve(t)), !1;
  }
  var Ia = [], Hs = !1;
  function Uv(t, e, l) {
    Ia.push({
      fragmentInstance: t,
      observer: e,
      instance: l
    }), Hs || (Hs = !0, Vv(function() {
      Hs = !1;
      var a = Ia;
      Ia = [];
      for (var n = 0; n < a.length; n++) {
        var u = a[n];
        u.observer.unobserve(u.instance);
      }
    }));
  }
  Ta.prototype.getClientRects = function() {
    var t = [];
    return g(
      this._fragmentFiber.child,
      !1,
      Hv,
      t,
      void 0,
      void 0
    ), t;
  };
  function Hv(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var l = t.ownerDocument.createRange();
      l.selectNodeContents(t), e.push.apply(e, l.getClientRects());
    } else
      t = yt(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  Ta.prototype.getRootNode = function(t) {
    var e = B(
      this._fragmentFiber
    );
    return e === null ? this : yt(e).getRootNode(t);
  }, Ta.prototype.compareDocumentPosition = function(t) {
    var e = B(
      this._fragmentFiber
    );
    if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var l = [];
    g(
      this._fragmentFiber.child,
      !1,
      Us,
      l,
      void 0,
      void 0
    );
    var a = yt(e);
    if (l.length === 0) {
      if (l = a, $(this._fragmentFiber)) {
        t: {
          for (e = this._fragmentFiber.return; e !== null; ) {
            if (e.tag === 4) {
              e = e.stateNode.containerInfo;
              break t;
            }
            if (e.tag === 3 || e.tag === 5 || e.tag === 27)
              break;
            e = e.return;
          }
          e = null;
        }
        e != null && (l = e);
      }
      e = this._fragmentFiber;
      var n = a = l.compareDocumentPosition(t);
      return l === t ? n = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = vt(e)[1], l === null ? n = Node.DOCUMENT_POSITION_PRECEDING : (t = yt(l).compareDocumentPosition(
        t
      ), n = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = yt(l[0]), n = yt(l[l.length - 1]);
    var u = $(this._fragmentFiber) ? e.parentElement : a;
    if (u == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = u.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, u = u.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var i = e.compareDocumentPosition(t), c = n.compareDocumentPosition(t), h = i & Node.DOCUMENT_POSITION_CONTAINED_BY || c & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return c = a && u && i & Node.DOCUMENT_POSITION_FOLLOWING && c & Node.DOCUMENT_POSITION_PRECEDING, e = a && e === t || u && n === t || h || c ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && e === t || !u && n === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : i, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Lv(
      e,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Lv(t, e, l, a, n) {
    var u = vl(n);
    if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (l = !!u)
        t: {
          for (; u !== null; ) {
            if (u.tag === 7 && (u === e || u.alternate === e)) {
              l = !0;
              break t;
            }
            u = u.return;
          }
          l = !1;
        }
      return l;
    }
    if (t & Node.DOCUMENT_POSITION_CONTAINS) {
      if (u === null)
        return u = n.ownerDocument, n === u || n === u.documentElement || n === u.body;
      t: {
        for (u = e, e = B(e); u !== null; ) {
          if (!(u.tag !== 5 && u.tag !== 3 && u.tag !== 27 || u !== e && u.alternate !== e)) {
            u = !0;
            break t;
          }
          u = u.return;
        }
        u = !1;
      }
      return u;
    }
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!u) && !(e = u === l) && (e = nt(
      l,
      u,
      Ct
    ), e === null ? e = !1 : (g(
      e,
      !0,
      J,
      u,
      l
    ), u = Bt, Bt = null, e = u !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!u) && !(e = u === a) && (e = nt(
      a,
      u,
      Ct
    ), e === null ? e = !1 : (g(
      e,
      !0,
      K,
      u,
      a
    ), u = Bt, Ot = Bt = null, e = u !== null)), e) : !1;
  }
  function O0(t, e) {
    var l = t.ownerDocument.createRange();
    l.selectNodeContents(t), t = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  Ta.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(d(566));
    var e = [];
    g(
      this._fragmentFiber.child,
      !1,
      Us,
      e,
      void 0,
      void 0
    );
    var l = t !== !1;
    if (e.length === 0) {
      var a = vt(
        this._fragmentFiber
      );
      if (a = l ? a[1] || a[0] || B(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        t = yt(a), O0(t, l);
        return;
      }
      if (a = yt(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          l = "host" in a ? a.host : null, l !== null && l.scrollIntoView(t);
          return;
        }
        a.scrollIntoView(t);
      }
    }
    for (a = l ? e.length - 1 : 0; a !== (l ? -1 : e.length); ) {
      var n = e[a];
      n.tag === 6 ? (n = yt(n), O0(n, l)) : yt(n).scrollIntoView(t), a += l ? -1 : 1;
    }
  };
  function Xv(t, e) {
    return t = yt(t), N0(t, e), !1;
  }
  function N0(t, e) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(e);
  }
  function _0(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        t.addEventListener(
          n.type,
          n.attachedListener,
          gi(n.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(u) {
      for (var i = 0, c = 0; c < Ia.length; c++) {
        var h = Ia[c];
        (h.fragmentInstance !== e || h.observer !== u || h.instance !== t) && (Ia[i++] = h);
      }
      Ia.length = i, u.observe(t);
    }), N0(t, e));
  }
  function Yv(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        t.removeEventListener(
          n.type,
          n.attachedListener,
          gi(n.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(u) {
      typeof u.rootMargin == "string" ? Uv(
        e,
        u,
        t
      ) : u.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(e));
  }
  function Ls(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var l = e;
      switch (e = e.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Ls(l), Ge(l);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (l.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(l);
    }
  }
  function qv(t, e, l, a) {
    for (; t.nodeType === 1; ) {
      var n = l;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!a && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (a) {
        if (!t[sa])
          switch (e) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (u = t.getAttribute("rel"), u === "stylesheet" && t.hasAttribute("data-precedence"))
                break;
              if (u !== n.rel || t.getAttribute("href") !== (n.href == null || n.href === "" ? null : n.href) || t.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin) || t.getAttribute("title") !== (n.title == null ? null : n.title))
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (u = t.getAttribute("src"), (u !== (n.src == null ? null : n.src) || t.getAttribute("type") !== (n.type == null ? null : n.type) || t.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin)) && u && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var u = n.name == null ? null : "" + n.name;
        if (n.type === "hidden" && t.getAttribute("name") === u)
          return t;
      } else return t;
      if (t = Ua(t.nextSibling), t === null) break;
    }
    return null;
  }
  function Gv(t, e, l) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !l || (t = Ua(t.nextSibling), t === null)) return null;
    return t;
  }
  function C0(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Ua(t.nextSibling), t === null)) return null;
    return t;
  }
  function Xs(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function Ys(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function jv(t, e) {
    var l = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = e;
    else if (t.data !== "$?" || l.readyState !== "loading")
      e();
    else {
      var a = function() {
        e(), l.removeEventListener("DOMContentLoaded", a);
      };
      l.addEventListener("DOMContentLoaded", a), t._reactRetry = a;
    }
  }
  function Ua(t) {
    for (; t != null; t = t.nextSibling) {
      var e = t.nodeType;
      if (e === 1 || e === 3) break;
      if (e === 8) {
        if (e = t.data, e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&" || e === "F!" || e === "F")
          break;
        if (e === "/$" || e === "/&") return null;
      }
    }
    return t;
  }
  var qs = null;
  function D0(t) {
    t = t.nextSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "/$" || l === "/&") {
          if (e === 0)
            return Ua(t.nextSibling);
          e--;
        } else
          l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&" || e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function B0(t) {
    t = t.previousSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&") {
          if (e === 0) return t;
          e--;
        } else l !== "/$" && l !== "/&" || e++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function Qv(t, e) {
    function l() {
      a = !0;
    }
    if (t.ownerDocument.activeElement === t) return !0;
    var a = !1;
    try {
      t.ownerDocument.addEventListener("focus", l, !0), (t.focus || HTMLElement.prototype.focus).call(t, e);
    } finally {
      t.ownerDocument.removeEventListener("focus", l, !0);
    }
    return a;
  }
  function Vv(t) {
    S0(function() {
      S0(function(e) {
        return t(e);
      });
    });
  }
  function U0(t, e, l) {
    switch (e = ao(l), t) {
      case "html":
        if (t = e.documentElement, !t) throw Error(d(452));
        return t;
      case "head":
        if (t = e.head, !t) throw Error(d(453));
        return t;
      case "body":
        if (t = e.body, !t) throw Error(d(454));
        return t;
      default:
        throw Error(d(451));
    }
  }
  function H0(t, e, l) {
    for (var a in l) {
      var n = l[a];
      l.hasOwnProperty(a) && n != null && ge(t, e, a, null, pv, n);
    }
    l.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === Je && (t.onclick = null), Ge(t);
  }
  function Gs(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    Ge(t);
  }
  var Ha = /* @__PURE__ */ new Map(), L0 = /* @__PURE__ */ new Set();
  function no(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var Un = at.d;
  at.d = {
    f: Zv,
    r: Kv,
    D: Jv,
    C: Fv,
    L: kv,
    m: Wv,
    X: Iv,
    S: $v,
    M: Pv
  };
  function Zv() {
    var t = Un.f(), e = gc();
    return t || e;
  }
  function Kv(t) {
    var e = je(t);
    e !== null && e.tag === 5 && e.type === "form" ? Yd(e) : Un.r(t);
  }
  var vi = typeof document > "u" ? null : document;
  function X0(t, e, l) {
    var a = vi;
    if (a && typeof e == "string" && e) {
      var n = wt(e);
      n = 'link[rel="' + t + '"][href="' + n + '"]', typeof l == "string" && (n += '[crossorigin="' + l + '"]'), L0.has(n) || (L0.add(n), t = { rel: t, crossOrigin: l, href: e }, a.querySelector(n) === null && (e = a.createElement("link"), Bl(e, "link", t), Be(e), a.head.appendChild(e)));
    }
  }
  function Jv(t) {
    Un.D(t), X0("dns-prefetch", t, null);
  }
  function Fv(t, e) {
    Un.C(t, e), X0("preconnect", t, e);
  }
  function kv(t, e, l) {
    Un.L(t, e, l);
    var a = vi;
    if (a && t && e) {
      var n = 'link[rel="preload"][as="' + wt(e) + '"]';
      e === "image" && l && l.imageSrcSet ? (n += '[imagesrcset="' + wt(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (n += '[imagesizes="' + wt(
        l.imageSizes
      ) + '"]')) : n += '[href="' + wt(t) + '"]';
      var u = n;
      switch (e) {
        case "style":
          u = yi(t);
          break;
        case "script":
          u = bi(t);
      }
      if (!(Ha.has(u) || (t = ft(
        {
          rel: "preload",
          href: e === "image" && l && l.imageSrcSet ? void 0 : t,
          as: e
        },
        l
      ), Ha.set(u, t), a.querySelector(n) !== null || e === "style" && a.querySelector(uo(u)) || e === "script" && a.querySelector(io(u))))) {
        var i = a.createElement("link");
        Bl(i, "link", t), e === "style" && (i[Se] = !0, i.onload = i.onerror = function() {
          Mn(i);
        }), Be(i), a.head.appendChild(i);
      }
    }
  }
  function Wv(t, e) {
    Un.m(t, e);
    var l = vi;
    if (l && t) {
      var a = e && typeof e.as == "string" ? e.as : "script", n = 'link[rel="modulepreload"][as="' + wt(a) + '"][href="' + wt(t) + '"]', u = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = bi(t);
      }
      if (!Ha.has(u) && (t = ft({ rel: "modulepreload", href: t }, e), Ha.set(u, t), l.querySelector(n) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(io(u)))
              return;
        }
        a = l.createElement("link"), Bl(a, "link", t), Be(a), l.head.appendChild(a);
      }
    }
  }
  function $v(t, e, l) {
    Un.S(t, e, l);
    var a = vi;
    if (a && t) {
      var n = ra(a).hoistableStyles, u = yi(t);
      e = e || "default";
      var i = n.get(u);
      if (!i) {
        var c = { loading: 0, preload: null };
        if (i = a.querySelector(
          uo(u)
        ))
          c.loading = 5;
        else {
          t = ft(
            { rel: "stylesheet", href: t, "data-precedence": e },
            l
          ), (l = Ha.get(u)) && js(t, l);
          var h = i = a.createElement("link");
          Be(h), Bl(h, "link", t), h._p = new Promise(function(x, A) {
            h.onload = x, h.onerror = A;
          }), h.addEventListener("load", function() {
            c.loading |= 1;
          }), h.addEventListener("error", function() {
            c.loading |= 2;
          }), c.loading |= 4, Tc(i, e, a);
        }
        i = {
          type: "stylesheet",
          instance: i,
          count: 1,
          state: c
        }, n.set(u, i);
      }
    }
  }
  function Iv(t, e) {
    Un.X(t, e);
    var l = vi;
    if (l && t) {
      var a = ra(l).hoistableScripts, n = bi(t), u = a.get(n);
      u || (u = l.querySelector(io(n)), u || (t = ft({ src: t, async: !0 }, e), (e = Ha.get(n)) && Qs(t, e), u = l.createElement("script"), Be(u), Bl(u, "link", t), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function Pv(t, e) {
    Un.M(t, e);
    var l = vi;
    if (l && t) {
      var a = ra(l).hoistableScripts, n = bi(t), u = a.get(n);
      u || (u = l.querySelector(io(n)), u || (t = ft({ src: t, async: !0, type: "module" }, e), (e = Ha.get(n)) && Qs(t, e), u = l.createElement("script"), Be(u), Bl(u, "link", t), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function Y0(t, e, l, a) {
    var n = (n = $l.current) ? no(n) : null;
    if (!n) throw Error(d(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = yi(l.href), e = ra(
          n
        ).hoistableStyles, a = e.get(l), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, e.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          t = yi(l.href);
          var u = ra(
            n
          ).hoistableStyles, i = u.get(t);
          if (i || (n = n.ownerDocument || n, i = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(t, i), (u = n.querySelector(
            uo(t)
          )) ? u._p || (i.instance = u, i.state.loading = 5) : (u = Ha.get(t), u || (u = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, Ha.set(t, u)), t1(
            n,
            t,
            u,
            i.state
          ))), e && a === null)
            throw Error(d(528, ""));
          return i;
        }
        if (e && a !== null)
          throw Error(d(529, ""));
        return null;
      case "script":
        return e = l.async, l = l.src, typeof l == "string" && e && typeof e != "function" && typeof e != "symbol" ? (l = bi(l), e = ra(
          n
        ).hoistableScripts, a = e.get(l), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, e.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(d(444, t));
    }
  }
  function yi(t) {
    return 'href="' + wt(t) + '"';
  }
  function uo(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function q0(t) {
    return ft({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function t1(t, e, l, a) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[Se] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[Se] = !0, e.onload = e.onerror = Mn.bind(null, e), Bl(e, "link", l), Be(e), t.head.appendChild(e);
    a.preload = e, e.addEventListener("load", function() {
      return a.loading |= 1;
    }), e.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function bi(t) {
    return '[src="' + wt(t) + '"]';
  }
  function io(t) {
    return "script[async]" + t;
  }
  function G0(t, e, l) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var a = t.querySelector(
            'style[data-href~="' + wt(l.href) + '"]'
          );
          if (a)
            return e.instance = a, Be(a), a;
          var n = ft({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return a = (t.ownerDocument || t).createElement(
            "style"
          ), Be(a), Bl(a, "style", n), Tc(a, l.precedence, t), e.instance = a;
        case "stylesheet":
          n = yi(l.href);
          var u = t.querySelector(
            uo(n)
          );
          if (u)
            return e.state.loading |= 4, e.instance = u, Be(u), u;
          a = q0(l), (n = Ha.get(n)) && js(a, n), u = (t.ownerDocument || t).createElement("link"), Be(u);
          var i = u;
          return i._p = new Promise(function(c, h) {
            i.onload = c, i.onerror = h;
          }), Bl(u, "link", a), e.state.loading |= 4, Tc(u, l.precedence, t), e.instance = u;
        case "script":
          return u = bi(l.src), (n = t.querySelector(
            io(u)
          )) ? (e.instance = n, Be(n), n) : (a = l, (n = Ha.get(u)) && (a = ft({}, l), Qs(a, n)), t = t.ownerDocument || t, n = t.createElement("script"), Be(n), Bl(n, "link", a), t.head.appendChild(n), e.instance = n);
        case "void":
          return null;
        default:
          throw Error(d(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (a = e.instance, e.state.loading |= 4, Tc(a, l.precedence, t));
    return e.instance;
  }
  function Tc(t, e, l) {
    for (var a = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = a.length ? a[a.length - 1] : null, u = n, i = 0; i < a.length; i++) {
      var c = a[i];
      if (c.dataset.precedence === e) u = c;
      else if (u !== n) break;
    }
    u ? u.parentNode.insertBefore(t, u.nextSibling) : (e = l.nodeType === 9 ? l.head : l, e.insertBefore(t, e.firstChild));
  }
  function js(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function Qs(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var Mc = null;
  function j0(t, e, l) {
    if (Mc === null) {
      var a = /* @__PURE__ */ new Map(), n = Mc = /* @__PURE__ */ new Map();
      n.set(l, a);
    } else
      n = Mc, a = n.get(l), a || (a = /* @__PURE__ */ new Map(), n.set(l, a));
    if (a.has(t)) return a;
    for (a.set(t, null), l = l.getElementsByTagName(t), n = 0; n < l.length; n++) {
      var u = l[n];
      if (!(u[sa] || u[Oe] || t === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var i = u.getAttribute(e) || "";
        i = t + i;
        var c = a.get(i);
        c ? c.push(u) : a.set(i, [u]);
      }
    }
    return a;
  }
  function Vs(t, e, l) {
    t = t.ownerDocument || t, t.head.insertBefore(
      l,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function e1(t, e, l) {
    if (l === 1 || e.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof e.precedence != "string" || typeof e.href != "string" || e.href === "")
          break;
        return !0;
      case "link":
        if (typeof e.rel != "string" || typeof e.href != "string" || e.href === "" || e.onLoad || e.onError)
          break;
        return e.rel === "stylesheet" ? (t = e.disabled, typeof e.precedence == "string" && t == null) : !0;
      case "script":
        if (e.async && typeof e.async != "function" && typeof e.async != "symbol" && !e.onLoad && !e.onError && e.src && typeof e.src == "string")
          return !0;
    }
    return !1;
  }
  function Q0(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
  }
  function V0(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function Z0(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function K0(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += Z0(e), t.suspenseyImages.push(e)), t = n1.bind(t), e.decode().then(t, t));
  }
  function l1(t, e, l, a) {
    if (l.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var n = yi(a.href), u = e.querySelector(
          uo(n)
        );
        if (u) {
          e = u._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = oo.bind(t), e.then(t, t)), l.state.loading |= 4, l.instance = u, Be(u);
          return;
        }
        u = e.ownerDocument || e, a = q0(a), (n = Ha.get(n)) && js(a, n), u = u.createElement("link"), Be(u);
        var i = u;
        i._p = new Promise(function(c, h) {
          i.onload = c, i.onerror = h;
        }), Bl(u, "link", a), l.instance = u;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(l, e), (e = l.state.preload) && (l.state.loading & 3) === 0 && (t.count++, l = oo.bind(t), e.addEventListener("load", l), e.addEventListener("error", l));
    }
  }
  var Ec = 0;
  function a1(t, e) {
    return t.stylesheets && t.count === 0 && zc(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(l) {
      var a = setTimeout(function() {
        if (t.stylesheets && zc(t, t.stylesheets), t.unsuspend) {
          var u = t.unsuspend;
          t.unsuspend = null, u();
        }
      }, 6e4 + e);
      0 < t.imgBytes && Ec === 0 && (Ec = 62500 * xv());
      var n = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && zc(t, t.stylesheets), t.unsuspend)) {
            var u = t.unsuspend;
            t.unsuspend = null, u();
          }
        },
        (t.imgBytes > Ec ? 50 : 800) + e
      );
      return t.unsuspend = l, function() {
        t.unsuspend = null, clearTimeout(a), clearTimeout(n);
      };
    } : null;
  }
  function J0(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) zc(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function oo() {
    this.count--, J0(this);
  }
  function n1() {
    this.imgCount--, J0(this);
  }
  var wc = null;
  function zc(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, wc = /* @__PURE__ */ new Map(), e.forEach(u1, t), wc = null, oo.call(t));
  }
  function u1(t, e) {
    if (!(e.state.loading & 4)) {
      var l = wc.get(t);
      if (l) var a = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), wc.set(t, l);
        for (var n = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < n.length; u++) {
          var i = n[u];
          (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") && (l.set(i.dataset.precedence, i), a = i);
        }
        a && l.set(null, a);
      }
      n = e.instance, i = n.getAttribute("data-precedence"), u = l.get(i) || a, u === a && l.set(null, n), l.set(i, n), this.count++, a = oo.bind(this), n.addEventListener("load", a), n.addEventListener("error", a), u ? u.parentNode.insertBefore(n, u.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(n, t.firstChild)), e.state.loading |= 4;
    }
  }
  var pi = {
    $$typeof: dt,
    Provider: null,
    Consumer: null,
    _currentValue: Hl,
    _currentValue2: Hl,
    _threadCount: 0
  };
  function i1(t, e, l, a, n, u, i, c, h) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = ll(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ll(0), this.hiddenUpdates = ll(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = u, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = h, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function F0(t, e, l, a, n, u, i, c, h, x, A, U) {
    return t = new i1(
      t,
      e,
      l,
      i,
      h,
      x,
      A,
      U,
      c
    ), e = 1, u === !0 && (e |= 24), u = ea(3, null, null, e), t.current = u, u.stateNode = t, e = nf(), e.refCount++, t.pooledCache = e, e.refCount++, u.memoizedState = {
      element: a,
      isDehydrated: l,
      cache: e
    }, ff(u), t;
  }
  function k0(t) {
    return t ? (t = Zu, t) : Zu;
  }
  function W0(t, e, l, a, n, u) {
    n = k0(n), a.context === null ? a.context = n : a.pendingContext = n, a = Kn(e), a.payload = { element: l }, u = u === void 0 ? null : u, u !== null && (a.callback = u), l = Jn(t, a, e), l !== null && (ua(l, t, e), Xi(l, t, e));
  }
  function $0(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var l = t.retryLane;
      t.retryLane = l !== 0 && l < e ? l : e;
    }
  }
  function Zs(t, e) {
    $0(t, e), (t = t.alternate) && $0(t, e);
  }
  function I0(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = pu(t, 67108864);
      e !== null && ua(e, t, 67108864), Zs(t, 67108864);
    }
  }
  function P0(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = xa();
      e = pl(e);
      var l = pu(t, e);
      l !== null && ua(l, t, e), Zs(t, e);
    }
  }
  var Si = !0;
  function o1(t, e, l, a) {
    var n = ut.T;
    ut.T = null;
    var u = at.p;
    try {
      at.p = 2, Ks(t, e, l, a);
    } finally {
      at.p = u, ut.T = n;
    }
  }
  function c1(t, e, l, a) {
    var n = ut.T;
    ut.T = null;
    var u = at.p;
    try {
      at.p = 8, Ks(t, e, l, a);
    } finally {
      at.p = u, ut.T = n;
    }
  }
  function Ks(t, e, l, a) {
    if (Si) {
      var n = Js(a);
      if (n === null)
        As(
          t,
          e,
          a,
          Ac,
          l
        ), em(t, a);
      else if (s1(
        n,
        t,
        e,
        l,
        a
      ))
        a.stopPropagation();
      else if (em(t, a), e & 4 && -1 < f1.indexOf(t)) {
        for (; n !== null; ) {
          var u = je(n);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var i = qe(u.pendingLanes);
                  if (i !== 0) {
                    var c = u;
                    for (c.pendingLanes |= 2, c.entangledLanes |= 2; i; ) {
                      var h = 1 << 31 - hl(i);
                      c.entanglements[1] |= h, i &= ~h;
                    }
                    hn(u), (oe & 6) === 0 && (dc = rl() + 500, to(0));
                  }
                }
                break;
              case 31:
              case 13:
                c = pu(u, 2), c !== null && ua(c, u, 2), gc(), Zs(u, 2);
            }
          if (u = Js(a), u === null && As(
            t,
            e,
            a,
            Ac,
            l
          ), u === n) break;
          n = u;
        }
        n !== null && a.stopPropagation();
      } else
        As(
          t,
          e,
          a,
          null,
          l
        );
    }
  }
  function Js(t) {
    return t = Za(t), Fs(t);
  }
  var Ac = null;
  function Fs(t) {
    if (Ac = null, t = vl(t), t !== null) {
      var e = _(t);
      if (e === null) t = null;
      else {
        var l = e.tag;
        if (l === 13) {
          if (t = V(e), t !== null) return t;
          t = null;
        } else if (l === 31) {
          if (t = q(e), t !== null) return t;
          t = null;
        } else if (l === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return Ac = t, null;
  }
  function tm(t) {
    switch (t) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (pe()) {
          case Ql:
            return 2;
          case el:
            return 8;
          case wa:
          case Yu:
            return 32;
          case en:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var ks = !1, uu = null, iu = null, ou = null, co = /* @__PURE__ */ new Map(), fo = /* @__PURE__ */ new Map(), cu = [], f1 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function em(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        uu = null;
        break;
      case "dragenter":
      case "dragleave":
        iu = null;
        break;
      case "mouseover":
      case "mouseout":
        ou = null;
        break;
      case "pointerover":
      case "pointerout":
        co.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        fo.delete(e.pointerId);
    }
  }
  function so(t, e, l, a, n, u) {
    return t === null || t.nativeEvent !== u ? (t = {
      blockedOn: e,
      domEventName: l,
      eventSystemFlags: a,
      nativeEvent: u,
      targetContainers: [n]
    }, e !== null && (e = je(e), e !== null && I0(e)), t) : (t.eventSystemFlags |= a, e = t.targetContainers, n !== null && e.indexOf(n) === -1 && e.push(n), t);
  }
  function s1(t, e, l, a, n) {
    switch (e) {
      case "focusin":
        return uu = so(
          uu,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "dragenter":
        return iu = so(
          iu,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "mouseover":
        return ou = so(
          ou,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "pointerover":
        var u = n.pointerId;
        return co.set(
          u,
          so(
            co.get(u) || null,
            t,
            e,
            l,
            a,
            n
          )
        ), !0;
      case "gotpointercapture":
        return u = n.pointerId, fo.set(
          u,
          so(
            fo.get(u) || null,
            t,
            e,
            l,
            a,
            n
          )
        ), !0;
    }
    return !1;
  }
  function lm(t) {
    var e = vl(t.target);
    if (e !== null) {
      var l = _(e);
      if (l !== null) {
        if (e = l.tag, e === 13) {
          if (e = V(l), e !== null) {
            t.blockedOn = e, El(t.priority, function() {
              P0(l);
            });
            return;
          }
        } else if (e === 31) {
          if (e = q(l), e !== null) {
            t.blockedOn = e, El(t.priority, function() {
              P0(l);
            });
            return;
          }
        } else if (e === 3 && l.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function Rc(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var l = Js(t.nativeEvent);
      if (l === null) {
        l = t.nativeEvent;
        var a = new l.constructor(
          l.type,
          l
        );
        Ll = a, l.target.dispatchEvent(a), Ll = null;
      } else
        return e = je(l), e !== null && I0(e), t.blockedOn = l, !1;
      e.shift();
    }
    return !0;
  }
  function am(t, e, l) {
    Rc(t) && l.delete(e);
  }
  function r1() {
    ks = !1, uu !== null && Rc(uu) && (uu = null), iu !== null && Rc(iu) && (iu = null), ou !== null && Rc(ou) && (ou = null), co.forEach(am), fo.forEach(am);
  }
  function Oc(t, e) {
    t.blockedOn === e && (t.blockedOn = null, ks || (ks = !0, s.unstable_scheduleCallback(
      s.unstable_NormalPriority,
      r1
    )));
  }
  var Nc = null;
  function nm(t) {
    Nc !== t && (Nc = t, s.unstable_scheduleCallback(
      s.unstable_NormalPriority,
      function() {
        Nc === t && (Nc = null);
        for (var e = 0; e < t.length; e += 3) {
          var l = t[e], a = t[e + 1], n = t[e + 2];
          if (typeof a != "function") {
            if (Fs(a || l) === null)
              continue;
            break;
          }
          var u = je(l);
          u !== null && (t.splice(e, 3), e -= 3, Nf(
            u,
            {
              pending: !0,
              data: n,
              method: l.method,
              action: a
            },
            a,
            n
          ));
        }
      }
    ));
  }
  function xi(t) {
    function e(h) {
      return Oc(h, t);
    }
    uu !== null && Oc(uu, t), iu !== null && Oc(iu, t), ou !== null && Oc(ou, t), co.forEach(e), fo.forEach(e);
    for (var l = 0; l < cu.length; l++) {
      var a = cu[l];
      a.blockedOn === t && (a.blockedOn = null);
    }
    for (; 0 < cu.length && (l = cu[0], l.blockedOn === null); )
      lm(l), l.blockedOn === null && cu.shift();
    if (l = (t.ownerDocument || t).$$reactFormReplay, l != null)
      for (a = 0; a < l.length; a += 3) {
        var n = l[a], u = l[a + 1], i = n[gl] || null;
        if (typeof u == "function")
          i || nm(l);
        else if (i) {
          var c = null;
          if (u && u.hasAttribute("formAction")) {
            if (n = u, i = u[gl] || null)
              c = i.formAction;
            else if (Fs(n) !== null) continue;
          } else c = i.action;
          typeof c == "function" ? l[a + 1] = c : (l.splice(a, 3), a -= 3), nm(l);
        }
      }
  }
  function um() {
    function t(u) {
      u.canIntercept && u.info === "react-transition" && u.intercept({
        handler: function() {
          return new Promise(function(i) {
            return n = i;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function e() {
      n !== null && (n(), n = null), a || setTimeout(l, 20);
    }
    function l() {
      if (!a && !navigation.transition) {
        var u = navigation.currentEntry;
        u && u.url != null && navigation.navigate(u.url, {
          state: u.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, n = null;
      return navigation.addEventListener("navigate", t), navigation.addEventListener("navigatesuccess", e), navigation.addEventListener("navigateerror", e), setTimeout(l, 100), function() {
        a = !0, navigation.removeEventListener("navigate", t), navigation.removeEventListener("navigatesuccess", e), navigation.removeEventListener("navigateerror", e), n !== null && (n(), n = null);
      };
    }
  }
  function Ws(t) {
    this._internalRoot = t;
  }
  _c.prototype.render = Ws.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(d(409));
    var l = e.current, a = xa();
    W0(l, a, t, e, null, null);
  }, _c.prototype.unmount = Ws.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      W0(t.current, 2, null, t, null, null), gc(), e[fa] = null;
    }
  };
  function _c(t) {
    this._internalRoot = t;
  }
  _c.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = qa();
      t = { blockedOn: null, target: t, priority: e };
      for (var l = 0; l < cu.length && e !== 0 && e < cu[l].priority; l++) ;
      cu.splice(l, 0, t), l === 0 && lm(t);
    }
  };
  var im = o.version;
  if (im !== "19.3.1")
    throw Error(
      d(
        527,
        im,
        "19.3.1"
      )
    );
  at.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(d(188)) : (t = Object.keys(t).join(","), Error(d(268, t)));
    return t = Q(e), t = t !== null ? R(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var d1 = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: ut,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Cc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Cc.isDisabled && Cc.supportsFiber)
      try {
        We = Cc.inject(
          d1
        ), dl = Cc;
      } catch {
      }
  }
  return ho.createRoot = function(t, e) {
    if (!M(t)) throw Error(d(299));
    var l = !1, a = "", n = kd, u = Wd, i = $d;
    return e != null && (e.unstable_strictMode === !0 && (l = !0), e.identifierPrefix !== void 0 && (a = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (u = e.onCaughtError), e.onRecoverableError !== void 0 && (i = e.onRecoverableError)), e = F0(
      t,
      1,
      !1,
      null,
      null,
      l,
      a,
      null,
      n,
      u,
      i,
      um
    ), t[fa] = e.current, zs(t), new Ws(e);
  }, ho.hydrateRoot = function(t, e, l) {
    if (!M(t)) throw Error(d(299));
    var a = !1, n = "", u = kd, i = Wd, c = $d, h = null;
    return l != null && (l.unstable_strictMode === !0 && (a = !0), l.identifierPrefix !== void 0 && (n = l.identifierPrefix), l.onUncaughtError !== void 0 && (u = l.onUncaughtError), l.onCaughtError !== void 0 && (i = l.onCaughtError), l.onRecoverableError !== void 0 && (c = l.onRecoverableError), l.formState !== void 0 && (h = l.formState)), e = F0(
      t,
      1,
      !0,
      e,
      l ?? null,
      a,
      n,
      h,
      u,
      i,
      c,
      um
    ), e.context = k0(null), l = e.current, a = xa(), a = pl(a), n = Kn(a), n.callback = null, Jn(l, n, a), l = a, e.current.lanes = l, ml(e, l), hn(e), t[fa] = e.current, zs(t), new _c(e);
  }, ho.version = "19.3.1", ho;
}
var vm;
function x1() {
  if (vm) return Is.exports;
  vm = 1;
  function s() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (o) {
        console.error(o);
      }
  }
  return s(), Is.exports = S1(), Is.exports;
}
var T1 = x1(), M1 = Hm(), Ma = dr();
const E1 = ["TopLeft", "TopRight", "BottomRight", "BottomLeft"];
function ym(s, o, T) {
  const d = s.borderRadius;
  if (d && !d.includes("%") && !d.includes(" ") && !d.includes("/")) return Math.min(parseFloat(d) || 0, o / 2, T / 2);
  const M = s.borderTopLeftRadius;
  return !M.includes("%") && !M.includes(" ") && M === s.borderTopRightRadius && M === s.borderBottomRightRadius && M === s.borderBottomLeftRadius ? Math.min(parseFloat(M) || 0, o / 2, T / 2) : E1.map((_) => {
    const [V = "0", q = V] = s[`border${_}Radius`].split(" ");
    return { x: Math.max(0, Lu(V, o)), y: Math.max(0, Lu(q, T)) };
  });
}
const Lm = (s) => typeof s == "number" ? s > 0 : s.some((o) => o.x > 0 && o.y > 0), w1 = (s, o) => typeof s == "number" ? Math.max(0, s - o) : s.map((T) => ({ x: Math.max(0, T.x - o), y: Math.max(0, T.y - o) })), vo = (s) => !!s && s !== "transparent" && !/rgba\(.*,\s*0\)$/.test(s) && !/\/\s*0\)$/.test(s);
function Ln(s, o) {
  const T = [];
  let d = 0, M = 0;
  for (let _ = 0; _ < s.length; _++) {
    const V = s[_];
    V === "(" ? d++ : V === ")" ? d-- : V === o && d === 0 && (T.push(s.slice(M, _)), M = _ + 1);
  }
  return T.push(s.slice(M)), T.map((_) => _.trim()).filter(Boolean);
}
const Lu = (s, o) => s.endsWith("%") ? o * parseFloat(s) / 100 : parseFloat(s) || 0;
function Ti(s, o) {
  if (!s) return o / 2;
  const T = /^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(s);
  return T ? o * Number(T[1]) / 100 + (T[2] === "-" ? -1 : 1) * Number(T[3]) : /^-?[\d.]/.test(s) ? Lu(s, o) : s === "left" || s === "top" ? 0 : s === "right" || s === "bottom" ? o : o / 2;
}
function hr(s, o, T) {
  let [d, M, _, V] = Ln(s, " ");
  return V ? [d === "right" ? o - Ti(M, o) : Ti(M, o), _ === "bottom" ? T - Ti(V, T) : Ti(V, T)] : ((d === "top" || d === "bottom" || M === "left" || M === "right") && ([d, M] = [M, d]), [Ti(d, o), Ti(M, T)]);
}
const bm = /* @__PURE__ */ new WeakMap();
function wi(s, o = "") {
  const T = bm.get(s);
  if (T && T.key === o) return T.ok;
  let d = !1;
  try {
    const M = document.createElement("canvas");
    M.width = M.height = 1;
    const _ = M.getContext("2d", { willReadFrequently: !0 });
    _ && (_.drawImage(s, 0, 0, 1, 1), _.getImageData(0, 0, 1, 1), d = !0);
  } catch {
  }
  return bm.set(s, { key: o, ok: d }), d;
}
const ar = /* @__PURE__ */ new WeakMap();
function mr(s, o) {
  if (s.complete) return s.naturalWidth > 0;
  if (!o) return !1;
  let T = ar.get(s);
  if (!T) {
    const d = T = /* @__PURE__ */ new Set();
    ar.set(s, d), s.addEventListener(
      "load",
      () => {
        ar.delete(s), d.forEach((M) => M());
      },
      { once: !0 }
    );
  }
  return T.add(o), !1;
}
const z1 = (s) => {
  try {
    const o = new URL(s, location.href);
    return o.protocol === "data:" || o.protocol === "blob:" || o.origin === location.origin;
  } catch {
    return !1;
  }
}, Dc = /* @__PURE__ */ new Map();
function Xm(s) {
  let o = Dc.get(s);
  return o || (Dc.size > 200 && Dc.clear(), o = new Image(), z1(s) || (o.crossOrigin = "anonymous"), o.decoding = "async", o.src = s, Dc.set(s, o)), o;
}
function pm(s, o, T, d, M, _, V) {
  const q = V.objectFit;
  let Z = M.w, Q = M.h;
  if (q !== "fill") {
    const $ = Math.min(M.w / T, M.h / d), vt = q === "cover" ? Math.max(M.w / T, M.h / d) : q === "none" ? 1 : q === "scale-down" ? Math.min(1, $) : $;
    Z = T * vt, Q = d * vt;
  }
  const [R, g] = hr(V.objectPosition, M.w - Z, M.h - Q), B = Lm(_) || Z > M.w + 0.5 || Q > M.h + 0.5;
  B && (s.save(), s.beginPath(), s.roundRect(M.x, M.y, M.w, M.h, _), s.clip()), s.drawImage(o, M.x + R, M.y + g, Z, Q), B && s.restore();
}
const Sm = /* @__PURE__ */ new WeakMap();
let xm = !1;
function A1(s, o, T, d, M, _) {
  if (xm) return;
  const V = `${T}|${_}|${Math.round(d.w)}x${Math.round(d.h)}`;
  let q = Sm.get(o);
  if (!q || q.key !== V) {
    const Z = o.cloneNode(!0), Q = [o, ...o.querySelectorAll("*")], R = [Z, ...Z.querySelectorAll("*")];
    Q.forEach((B, $) => {
      const vt = getComputedStyle(B), Et = R[$];
      Et.removeAttribute("class"), Et.style.fill = vt.fill, Et.style.stroke = vt.stroke, Et.style.animation = "none";
    }), Z.setAttribute("xmlns", "http://www.w3.org/2000/svg"), Z.setAttribute("width", String(d.w)), Z.setAttribute("height", String(d.h)), Z.style.color = T;
    const g = new Image();
    g.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(Z))}`, q = { key: V, image: g }, Sm.set(o, q);
  }
  mr(q.image, M) && (wi(q.image) ? s.drawImage(q.image, d.x, d.y, d.w, d.h) : xm = !0);
}
function Tm(s, o) {
  const T = [];
  for (const d of s) {
    const M = Ln(d, " "), _ = [];
    for (; M.length && /^-?[\d.]+(%|px)$/.test(M[M.length - 1]); ) _.unshift(M.pop());
    if (!M.length) continue;
    const V = M.join(" ").replace(/currentcolor/gi, o);
    _.length || T.push({ color: V, at: null, px: !1 });
    for (const q of _) T.push({ color: V, at: parseFloat(q), px: q.endsWith("px") });
  }
  return T.length > 1 ? T : null;
}
function Ym(s, o) {
  const T = /^url\((['"]?)(.*)\1\)$/.exec(s);
  if (T) return { kind: "url", src: T[2] };
  const d = /^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(s);
  if (!d) return null;
  const M = !!d[1], _ = Ln(d[3], ","), V = _[0] ?? "", q = V.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i, "").trim(), Z = q === "" && V !== "";
  if (d[2] === "linear") {
    let vt = Math.PI, Et = "", yt = Z;
    if (/^to\s/.test(q)) {
      const Ot = /top/.test(q) ? "t" : /bottom/.test(q) ? "b" : "", J = /left/.test(q) ? "l" : /right/.test(q) ? "r" : "";
      Ot && J ? Et = Ot + J : vt = { t: 0, r: Math.PI / 2, b: Math.PI, l: Math.PI * 1.5 }[Ot || J] ?? Math.PI, yt = !0;
    } else if (/^-?[\d.]+(deg|grad|rad|turn)$/.test(q)) {
      const Ot = parseFloat(q);
      vt = q.endsWith("turn") ? Ot * Math.PI * 2 : q.endsWith("grad") ? Ot * Math.PI / 200 : q.endsWith("rad") ? Ot : Ot * Math.PI / 180, yt = !0;
    }
    const Bt = Tm(yt ? _.slice(1) : _, o);
    return Bt && { kind: "linear", repeating: M, stops: Bt, angle: vt, corner: Et };
  }
  const Q = Z || /^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(q), [R = "", g = "center"] = Q ? q.split(/\s*\bat\s+/) : [], B = R.match(/-?[\d.]+(px|%)/g) ?? [], $ = Tm(Q ? _.slice(1) : _, o);
  return $ && {
    kind: "radial",
    repeating: M,
    stops: $,
    circle: /circle/.test(R) || B.length === 1,
    extent: /(closest|farthest)-(side|corner)/.exec(R)?.[0] ?? "farthest-corner",
    size: B,
    at: g
  };
}
const Bc = /* @__PURE__ */ new Map();
function R1(s) {
  const o = s.backgroundImage, T = /currentcolor/i.test(o) ? `${o}|${s.color}` : o;
  let d = Bc.get(T);
  return d || (Bc.size > 300 && Bc.clear(), d = Ln(o, ",").map((M) => Ym(M, s.color)), Bc.set(T, d)), d;
}
function Mm(s) {
  const o = /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(s);
  if (o) return `rgba(${o[1]}, ${o[2]}, ${o[3]}, 0)`;
  const T = /^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(s);
  return T ? `${T[1]} / 0)` : s;
}
function Em(s, o, T, d = 1) {
  const M = s.map((R) => R.at === null ? null : R.px ? R.at / Math.max(o, 1e-6) : R.at / 100);
  M[0] === null && (M[0] = 0), M[M.length - 1] === null && (M[M.length - 1] = 1);
  for (let R = 1; R < M.length; R++) {
    if (M[R] === null) {
      let g = R;
      for (; M[g] === null; ) g++;
      const B = M[R - 1], $ = Math.max(M[g], B);
      for (let vt = R; vt < g; vt++) M[vt] = B + ($ - B) * (vt - R + 1) / (g - R + 1);
    }
    M[R] = Math.max(M[R], M[R - 1]);
  }
  let _ = [];
  s.forEach((R, g) => {
    const B = M[g], $ = s[g - 1], vt = s[g + 1], Et = !vo(R.color), yt = Et && !!$ && vo($.color), Bt = Et && !!vt && vo(vt.color);
    yt && _.push([B, Mm($.color)]), Bt && _.push([B, Mm(vt.color)]), !yt && !Bt && _.push([B, R.color]);
  });
  let V = _[0][0], q = _[_.length - 1][0];
  const Z = q - V;
  if (T && Z > 1e-4) {
    const R = Math.floor(-V / Z), g = Math.ceil((d - V) / Z) - R;
    if (g > 200) return null;
    const B = _;
    _ = [];
    for (let $ = R; $ < R + g; $++) for (const [vt, Et] of B) _.push([vt + $ * Z, Et]);
    V += R * Z, q = V + g * Z;
  }
  const Q = Math.max(q - V, 0.02 / Math.max(o, 1e-6));
  return { from: V, to: V + Q, stops: _.map(([R, g]) => [Math.min(1, Math.max(0, (R - V) / Q)), g]) };
}
function qm(s, o, T, d) {
  if (o.kind === "linear") {
    let vt = o.angle;
    if (o.corner) {
      const nt = Math.atan2(d, T);
      vt = { tr: nt, br: Math.PI - nt, bl: Math.PI + nt, tl: -nt }[o.corner] ?? nt;
    }
    const Et = Math.sin(vt), yt = Math.cos(vt), Bt = Math.abs(T * Et) + Math.abs(d * yt), Ot = Em(o.stops, Bt, o.repeating);
    if (!Ot) return;
    const J = (nt) => T / 2 + Et * Bt * (nt - 0.5), K = (nt) => d / 2 - yt * Bt * (nt - 0.5), Ct = s.createLinearGradient(J(Ot.from), K(Ot.from), J(Ot.to), K(Ot.to));
    for (const [nt, ft] of Ot.stops) Ct.addColorStop(nt, ft);
    s.fillStyle = Ct, s.fillRect(0, 0, T, d);
    return;
  }
  const [M, _] = hr(o.at, T, d), V = [Math.abs(M), Math.abs(T - M)], q = [Math.abs(_), Math.abs(d - _)], Z = o.extent.startsWith("closest") ? Math.min : Math.max;
  let Q = Z(...V), R = Z(...q);
  if (o.size.length ? (Q = Lu(o.size[0], T), R = o.size[1] ? Lu(o.size[1], d) : Q) : o.circle ? Q = R = o.extent.endsWith("corner") ? Math.hypot(Q, R) : Z(Q, R) : o.extent.endsWith("corner") && (Q *= Math.SQRT2, R *= Math.SQRT2), Q < 0.01 || R < 0.01) return;
  const g = Em(o.stops, Q, o.repeating, Math.hypot(Math.max(...V) / Q, Math.max(...q) / R));
  if (!g) return;
  const B = Math.max(0, Q * g.from), $ = s.createRadialGradient(0, 0, B, 0, 0, Math.max(Q * g.to, B + 1e-3));
  for (const [vt, Et] of g.stops) $.addColorStop(vt, Et);
  s.save(), s.translate(M, _), s.scale(1, R / Q), s.fillStyle = $, s.fillRect(-M, -_ * Q / R, T, d * Q / R), s.restore();
}
function O1(s, o, T, d, M) {
  const _ = R1(o), V = Ln(o.backgroundSize, ","), q = Ln(o.backgroundPosition, ","), Z = Ln(o.backgroundRepeat, ",");
  for (let Q = _.length - 1; Q >= 0; Q--) {
    const R = _[Q];
    if (!R) continue;
    let g = null, B = T.w, $ = T.h;
    if (R.kind === "url") {
      if (g = Xm(R.src), !mr(g, M) || !wi(g)) continue;
      B = g.naturalWidth, $ = g.naturalHeight;
    }
    const vt = V[Q % V.length] ?? "auto";
    if (vt === "cover" || vt === "contain") {
      const bt = (vt === "cover" ? Math.max : Math.min)(T.w / B, T.h / $);
      B *= bt, $ *= bt;
    } else {
      const [bt = "auto", W = "auto"] = Ln(vt, " "), ae = B / $;
      bt !== "auto" && (B = Lu(bt, T.w)), W !== "auto" && ($ = Lu(W, T.h)), g && bt !== "auto" && W === "auto" && ($ = B / ae), g && bt === "auto" && W !== "auto" && (B = $ * ae);
    }
    if (!(B >= 0.5 && $ >= 0.5)) continue;
    const [Et, yt] = hr(q[Q % q.length] ?? "0% 0%", T.w - B, T.h - $), Bt = Z[Q % Z.length] ?? "repeat", [Ot, J = Ot] = Bt.split(" "), K = Bt !== "repeat-y" && Ot !== "no-repeat", Ct = Bt !== "repeat-x" && J !== "no-repeat", nt = T.x + Et, ft = T.y + yt, st = K ? Math.floor((d.x - nt) / B) : 0, Ut = K ? Math.floor((d.x + d.w - nt - 0.01) / B) : 0, Vt = Ct ? Math.floor((d.y - ft) / $) : 0, kt = Ct ? Math.floor((d.y + d.h - ft - 0.01) / $) : 0;
    if (!((Ut - st + 1) * (kt - Vt + 1) > 400))
      try {
        for (let bt = Vt; bt <= kt; bt++)
          for (let W = st; W <= Ut; W++)
            s.save(), s.translate(nt + W * B, ft + bt * $), g ? s.drawImage(g, 0, 0, B, $) : qm(s, R, B, $), s.restore();
      } catch {
        s.restore();
      }
  }
}
function N1(s, o, T, d, M, _, V, q) {
  const Z = o.textContent ?? "";
  let Q = Z.replace(/\s+/g, " ").trim();
  if (!Q) return;
  q.selectNodeContents(o);
  const R = [...q.getClientRects()].filter((J) => J.width > 0.5);
  if (!R.some(V)) return;
  const g = T.textTransform;
  g === "uppercase" ? Q = Q.toLocaleUpperCase(_) : g === "lowercase" ? Q = Q.toLocaleLowerCase(_) : g === "capitalize" && (Q = Q.replace(/(^|\s)(\S)/g, (J, K, Ct) => K + Ct.toUpperCase()));
  const B = T.direction === "rtl";
  s.font = `${T.fontStyle} ${T.fontWeight} ${T.fontSize} ${T.fontFamily}`, "letterSpacing" in s && (s.letterSpacing = T.letterSpacing === "normal" ? "0px" : T.letterSpacing), s.direction = B ? "rtl" : "ltr", s.textAlign = "left", s.fillStyle = T.color, s.textBaseline = "alphabetic";
  const $ = s.measureText("Hgİş"), vt = $.fontBoundingBoxAscent, Et = $.fontBoundingBoxDescent, yt = s.measureText(" ").width, Bt = Q.split(" ");
  let Ot = 0;
  R.forEach((J, K) => {
    let Ct = "";
    if (K === R.length - 1) Ct = Bt.slice(Ot).join(" ");
    else
      for (; Ot < Bt.length; ) {
        const st = Ct ? `${Ct} ${Bt[Ot]}` : Bt[Ot];
        if (Ct && s.measureText(st).width > J.width + 1) break;
        Ct = st, Ot++;
      }
    if (!Ct || !V(J)) return;
    const nt = K === 0 && !B && /^\s/.test(Z) && J.width - s.measureText(Ct).width > yt * 0.5 ? yt : 0, ft = J.top - M + (J.height - (vt + Et)) / 2 + vt;
    s.fillText(Ct, J.left - d + nt, ft);
  });
}
let Hn;
function _1(s, o, T, d) {
  const M = s.getTransform(), _ = M.a, V = M.d, q = Math.max(0, Math.floor(o.x * _ + M.e)), Z = Math.max(0, Math.floor(o.y * V + M.f)), Q = Math.min(s.canvas.width, Math.ceil((o.x + o.w) * _ + M.e)) - q, R = Math.min(s.canvas.height, Math.ceil((o.y + o.h) * V + M.f)) - Z;
  if (Q < 1 || R < 1) return;
  const g = Math.ceil(d * _ * 3);
  Hn ??= document.createElement("canvas"), Hn.width = Q + 2 * g, Hn.height = R + 2 * g;
  const B = Hn.getContext("2d");
  B && (B.imageSmoothingEnabled = !1, B.drawImage(s.canvas, q, Z, Q, R, g, g, Q, R), B.drawImage(Hn, g, g, 1, R, 0, g, g, R), B.drawImage(Hn, g + Q - 1, g, 1, R, g + Q, g, g, R), B.drawImage(Hn, 0, g, Q + 2 * g, 1, 0, 0, Q + 2 * g, g), B.drawImage(Hn, 0, g + R - 1, Q + 2 * g, 1, 0, g + R, Q + 2 * g, g), s.save(), s.beginPath(), s.roundRect(o.x, o.y, o.w, o.h, T), s.clip(), s.setTransform(1, 0, 0, 1, 0, 0), s.globalAlpha = 1, s.clearRect(q, Z, Q, R), s.filter = `blur(${d * _}px)`, s.drawImage(Hn, q - g, Z - g), s.restore());
}
function C1(s, o) {
  const T = s.maskImage || s.webkitMaskImage;
  if (!T || T === "none" || !T.includes("gradient(") || Ln(T, ",").length !== 1) return null;
  const d = s.maskSize || "auto", M = s.maskPosition || "0% 0%";
  if (d !== "auto" && d !== "auto auto" || !/^(0%|0px) (0%|0px)$/.test(M)) return null;
  const V = /gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(T) ? o.w : o.h, q = T.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g, (Q, R, g, B) => `${V * Number(R) / 100 + (g === "-" ? -1 : 1) * Number(B)}px`);
  if (q.includes("calc(")) return null;
  const Z = Ym(q, s.color);
  return Z && Z.kind !== "url" ? Z : null;
}
const D1 = [];
let nr = 0;
function B1(s, o, T, d) {
  const M = s.getTransform(), _ = Math.max(0, Math.floor(o.x * M.a + M.e)), V = Math.max(0, Math.floor(o.y * M.d + M.f)), q = Math.min(s.canvas.width, Math.ceil((o.x + o.w) * M.a + M.e)) - _, Z = Math.min(s.canvas.height, Math.ceil((o.y + o.h) * M.d + M.f)) - V;
  if (q < 1 || Z < 1) return;
  const Q = D1[nr] ??= [document.createElement("canvas"), document.createElement("canvas")], R = Q.map(($) => ($.width = q, $.height = Z, $.getContext("2d"))), [g, B] = R;
  if (!g || !B) return void d();
  g.drawImage(s.canvas, _, V, q, Z, 0, 0, q, Z), s.save(), s.beginPath(), s.rect(o.x, o.y, o.w, o.h), s.clip(), nr++;
  try {
    d();
  } finally {
    nr--, s.restore();
  }
  B.drawImage(s.canvas, _, V, q, Z, 0, 0, q, Z);
  try {
    for (const [$, vt] of [
      [g, "destination-out"],
      [B, "destination-in"]
    ])
      $.globalCompositeOperation = vt, $.setTransform(M.a, 0, 0, M.d, M.e - _ + o.x * M.a, M.f - V + o.y * M.d), qm($, T, o.w, o.h), $.setTransform(1, 0, 0, 1, 0, 0), $.globalCompositeOperation = "source-over";
  } catch {
    return;
  }
  s.save(), s.setTransform(1, 0, 0, 1, 0, 0), s.globalAlpha = 1, s.filter = "none", s.clearRect(_, V, q, Z), s.drawImage(Q[0], _, V), s.globalCompositeOperation = "lighter", s.drawImage(Q[1], _, V), s.restore();
}
function U1(s, o) {
  const T = s.position !== "static", d = (T || o) && s.zIndex !== "auto" && parseInt(s.zIndex, 10) || 0;
  return d ? [d < 0 ? 0 : 3, d] : [T || s.opacity !== "1" || s.transform !== "none" || s.filter !== "none" || s.isolation === "isolate" || (s.backdropFilter || "none") !== "none" ? 2 : 1, 0];
}
function H1(s, o) {
  if (!s || s === "none") return null;
  const T = /^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(s);
  if (T) {
    const Et = new Path2D();
    return Et.addPath(new Path2D(T[1]), new DOMMatrix().translate(o.x, o.y)), Et;
  }
  const d = /^inset\((.*)\)$/s.exec(s);
  if (!d) return null;
  const [M, _ = ""] = d[1].split(/\s+round\s+/), V = (Et, yt) => Et.endsWith("%") ? parseFloat(Et) / 100 * yt : parseFloat(Et) || 0, q = M.trim().split(/\s+/), Z = V(q[0], o.h), Q = V(q[1] ?? q[0], o.w), R = V(q[2] ?? q[0], o.h), g = V(q[3] ?? q[1] ?? q[0], o.w), B = Math.max(0, o.w - g - Q), $ = Math.max(0, o.h - Z - R), vt = new Path2D();
  return vt.roundRect(o.x + g, o.y + Z, B, $, Math.min(_ ? V(_.trim().split(/\s+/)[0], Math.min(B, $)) : 0, B / 2, $ / 2)), vt;
}
const L1 = ["Top", "Right", "Bottom", "Left"], Mi = (s, o) => [2 * s[0] - o[0], 2 * s[1] - o[1]], wm = (s) => s.width <= 0 || s.height <= 0 || s.width <= 1 && s.height <= 1;
let ur;
function X1(s) {
  if (ur?.of === s) return ur.is;
  let o;
  try {
    o = Intl.getCanonicalLocales(s)[0];
  } catch {
  }
  return ur = { of: s, is: o }, o;
}
function Gm(s, o, T) {
  const { origin: d, region: M, pinnedIn: _, skip: V, onStale: q, cacheKey: Z = document.documentElement.className, found: Q } = T, R = d.left, g = d.top, B = [], $ = (J) => !M || J.right > M.left && J.left < M.right && J.bottom > M.top && J.top < M.bottom, vt = X1(document.documentElement.lang), Et = document.createRange(), yt = (J, K, Ct = !1, nt = getComputedStyle(J), ft) => {
    if (V?.(J)) return;
    const st = nt.display;
    if (st === "none" || nt.visibility === "hidden") return;
    const Ut = K * Number(nt.opacity);
    if (Ut < 0.01) return;
    const Vt = Ct || J === o ? "" : nt.position;
    if (Vt === "fixed" || Vt === "sticky") {
      B.push({ element: J, opacity: K }), Q?.pinned.push(J);
      return;
    }
    const kt = () => {
      const dt = /flex|grid/.test(st), L = [];
      if (nt.contentVisibility === "hidden") return;
      const F = J instanceof HTMLDetailsElement && !J.open ? J.querySelector(":scope > summary") : void 0;
      for (const X of J.childNodes) {
        if (F !== void 0 && X !== F) continue;
        if (!(X instanceof Element)) {
          L.push({ node: X, childStyle: null, layer: 1, z: 0 });
          continue;
        }
        const rt = getComputedStyle(X);
        let ht;
        const be = rt.position;
        if (be !== "fixed" && be !== "sticky" && rt.display !== "contents" && (ht = X.getBoundingClientRect(), wm(ht) || !$(ht)))
          continue;
        const [ve, Ye] = U1(rt, dt);
        L.push({ node: X, childStyle: rt, layer: ve, z: Ye, rect: ht });
      }
      L.sort((X, rt) => X.layer - rt.layer || X.z - rt.z);
      for (const { node: X, childStyle: rt, rect: ht } of L)
        rt ? yt(X, Ut, !1, rt, ht) : X.nodeType === Node.TEXT_NODE && (s.globalAlpha = Ut, N1(s, X, nt, R, g, vt, $, Et));
    };
    if (st === "contents") {
      kt();
      return;
    }
    const bt = ft ?? J.getBoundingClientRect();
    if (wm(bt) || !$(bt)) return;
    if (Q) {
      if (Ct) Q.touched = !0;
      else if (!Q.loose) {
        const dt = J.style;
        Q.loose = nt.animationName !== "none" || nt.backgroundImage !== "none" && nt.backgroundAttachment.includes("fixed") || !!dt && !!(dt.transform || dt.translate || dt.rotate || dt.scale);
      }
    }
    const W = { x: bt.left - R, y: bt.top - g, w: bt.width, h: bt.height }, ae = H1(nt.clipPath, W);
    ae && (s.save(), s.clip(ae));
    try {
      const dt = C1(nt, W);
      dt ? B1(s, W, dt, () => Ot(J, nt, bt, W, Ut, kt, st === "inline")) : Ot(J, nt, bt, W, Ut, kt, st === "inline");
    } finally {
      ae && s.restore();
    }
  }, Bt = (J, K, Ct) => {
    const nt = J.backgroundClip !== "text", ft = nt ? J.backgroundColor : "";
    if (nt && vo(ft) && (s.beginPath(), s.roundRect(K.x, K.y, K.w, K.h, Ct()), s.fillStyle = ft, s.fill()), nt && J.backgroundImage !== "none") {
      const st = { ...K };
      M && (st.x = Math.max(K.x, M.left - R), st.y = Math.max(K.y, M.top - g), st.w = Math.min(K.x + K.w, M.right - R) - st.x, st.h = Math.min(K.y + K.h, M.bottom - g) - st.y);
      const Ut = J.backgroundAttachment.includes("fixed") ? { x: -R, y: -g, w: innerWidth, h: innerHeight } : K;
      s.save(), s.beginPath(), s.roundRect(K.x, K.y, K.w, K.h, Ct()), s.clip(), O1(s, J, Ut, st, q), s.restore();
    }
    if (J.borderWidth !== "0px") {
      const st = L1.map((L) => ({ width: parseFloat(J[`border${L}Width`]) || 0, line: J[`border${L}Style`], color: J[`border${L}Color`] })), [Ut, Vt, kt, bt] = st.map((L) => L.width), W = st.every((L) => L.width === Ut && L.line === st[0].line && L.color === st[0].color), ae = [[K.x, K.y], [K.x + K.w, K.y], [K.x + K.w, K.y + K.h], [K.x, K.y + K.h]], dt = [[K.x + bt, K.y + Ut], [K.x + K.w - Vt, K.y + Ut], [K.x + K.w - Vt, K.y + K.h - kt], [K.x + bt, K.y + K.h - kt]];
      st.forEach(({ width: L, line: F, color: X }, rt) => {
        if (!(!(L > 0) || F === "none" || !vo(X) || W && rt > 0)) {
          if (s.save(), s.beginPath(), W) s.roundRect(K.x + L / 2, K.y + L / 2, K.w - L, K.h - L, w1(Ct(), L / 2));
          else {
            const [ht, be, ve, Ye] = [ae[rt], ae[(rt + 1) % 4], dt[(rt + 1) % 4], dt[rt]];
            Lm(Ct()) && (s.roundRect(K.x, K.y, K.w, K.h, Ct()), s.clip(), s.beginPath());
            for (const [ct, gt] of [Mi(ht, Ye), Mi(be, ve), Mi(ve, be), Mi(Ye, ht)]) s.lineTo(ct, gt);
            s.clip(), s.beginPath();
            const v = [(ht[0] + Ye[0]) / 2, (ht[1] + Ye[1]) / 2], G = [(be[0] + ve[0]) / 2, (be[1] + ve[1]) / 2];
            s.moveTo(...Mi(v, G)), s.lineTo(...Mi(G, v));
          }
          s.lineWidth = L, s.strokeStyle = X, s.setLineDash(F === "dashed" ? [4, 3] : []), s.stroke(), s.restore();
        }
      });
    }
  }, Ot = (J, K, Ct, nt, ft, st, Ut) => {
    let Vt;
    const kt = () => Vt ??= ym(K, Ct.width, Ct.height), bt = /blur\(([\d.]+)px\)/.exec(K.backdropFilter);
    bt && _1(s, nt, kt(), Number(bt[1])), s.globalAlpha = ft;
    const W = Ut ? J.getClientRects() : void 0;
    if (W && W.length > 1) {
      const dt = (K.boxDecorationBreak || K.getPropertyValue("-webkit-box-decoration-break")) === "clone", L = K.direction === "rtl";
      let F = 0;
      for (const rt of W) F += rt.width;
      let X = 0;
      for (const rt of W) {
        const ht = { x: rt.left - R, y: rt.top - g, w: rt.width, h: rt.height };
        s.save(), s.beginPath(), s.rect(ht.x, ht.y, ht.w, ht.h), s.clip(), dt || (ht.x -= L ? F - X - rt.width : X, ht.w = F), X += rt.width;
        let be;
        Bt(K, ht, () => be ??= ym(K, ht.w, ht.h)), s.restore();
      }
    } else Bt(K, nt, kt);
    if (J instanceof SVGSVGElement) {
      A1(s, J, K.color, nt, q, Z);
      return;
    }
    if (J instanceof HTMLCanvasElement) {
      J.width && J.height && wi(J) && s.drawImage(J, nt.x, nt.y, nt.w, nt.h);
      return;
    }
    if (J instanceof HTMLImageElement) {
      const dt = J.currentSrc || J.src;
      if (!dt) return;
      const L = J.complete && J.naturalWidth && wi(J, dt) ? J : Xm(dt);
      mr(L, q) && wi(L, dt) && pm(s, L, L.naturalWidth, L.naturalHeight, nt, kt(), K);
      return;
    }
    if (J instanceof HTMLVideoElement) {
      J.readyState >= 2 && J.videoWidth && wi(J, J.currentSrc) && pm(s, J, J.videoWidth, J.videoHeight, nt, kt(), K);
      return;
    }
    const ae = J !== o && K.overflow !== "visible" && J !== document.body && J !== document.documentElement;
    ae && (s.save(), s.beginPath(), s.roundRect(nt.x, nt.y, nt.w, nt.h, kt()), s.clip()), st(), ae && s.restore();
  };
  yt(o, 1);
  for (let J = 0; J < B.length; J++) {
    if (_) {
      const K = B[J].element.getBoundingClientRect();
      if (!(K.right > _.left && K.left < _.right && K.bottom > _.top && K.top < _.bottom)) continue;
    }
    yt(B[J].element, B[J].opacity, !0);
  }
  s.globalAlpha = 1;
}
function Y1(s, o, T, d, M) {
  Gm(s, o, {
    ...M,
    origin: T,
    region: { left: T.left - d, top: T.top - d, right: T.left + T.width + d, bottom: T.top + T.height + d }
  });
}
function Pa(s, o, { omega: T, zeta: d }, M) {
  const _ = s.x - o;
  if (d > 0.9995) {
    const Z = s.v + T * _, Q = Math.exp(-T * M);
    s.x = o + (_ + Z * M) * Q, s.v = (s.v - T * Z * M) * Q;
  } else {
    const Z = T * Math.sqrt(1 - d * d), Q = (s.v + d * T * _) / Z, R = Math.exp(-d * T * M), g = Math.cos(Z * M), B = Math.sin(Z * M), $ = (_ * g + Q * B) * R;
    s.x = o + $, s.v = R * Z * (Q * g - _ * B) - d * T * $;
  }
  const V = Math.max(1, Math.abs(o)), q = Math.abs(s.x - o) < 5e-4 * V && Math.abs(s.v) < 5e-3 * V;
  return q && (s.x = o, s.v = 0), !q;
}
const yo = {
  /** One press, at the centre of the light. Presses that land before the last has faded add up, to `stack` presses at most. */
  amount: 3.55,
  stack: 3,
  /**
   * A choice made inside an open surface: this much of a press, and a light of its own size. It
   * is a wide, soft light around the choice (`selectReach` at first, `selectSpread` more as it
   * fades, both × the control's height) and it leaves as the surface starts back in.
   */
  select: 0.45,
  selectReach: 1.6,
  selectSpread: 1.2,
  /** A choice's light is gone once the surface is this far back in (0–1 of the way open; higher = it leaves sooner). */
  selectLeave: 0.5,
  /** The light's reach at first, and how much further it spreads as it fades (both × the control's height). */
  reach: 1.65,
  spread: 3,
  /** It stays for at least this long (seconds), comes up at `riseSpeed`, fades at `fadeSpeed` and spreads at `spreadSpeed` (springs: higher = faster). */
  hold: 0.2,
  riseSpeed: 60,
  fadeSpeed: 5.5,
  spreadSpeed: 5,
  /**
   * The press that opens a surface: its light grows with the surface until it covers it whole
   * (its reach ends at `cover` × the surface's diagonal). It lets go once the surface is this
   * far open (0–1) and fades at `coverFadeSpeed`: a flash, not a wash.
   */
  cover: 0.9,
  coverUntil: 0.1,
  coverFadeSpeed: 10,
  /** How much of the light spills past an open surface's edge (0 = none). */
  halo: 0.35
}, Pt = {
  /**
   * How much of a neighbour shows on the rim's line (1 at most: the line is the rim light's own,
   * as thin as the one that leans towards the cursor), and in the band that begins inside it.
   */
  line: 1,
  band: 0.7,
  /**
   * How deep that band goes: this × the glass's shorter half (or its reach, on taller glass).
   * The rim's edge looks `reach` far; the look shortens with depth and ends here, so a
   * neighbour's picture fills the band where it is near and thins out where the rim turns
   * away from it: a crescent on a round glass.
   */
  depth: 0.58,
  /** How fast the picture fades from the rim inwards, an exponent (1 = evenly, higher = it keeps closer to the rim). */
  fall: 1,
  /** How soft the picture is: the patch each point gathers, × the reach (0 = a sharp mirror). */
  soft: 1,
  /** How much more than its plain difference from the surface a neighbour counts. */
  gain: 1.8,
  /** How much a darker neighbour dims the rim (× the above; 0 = not at all). */
  dim: 0.65,
  /**
   * Glass that lies on a picture (a photo, a coloured block) mirrors what differs from that
   * picture, not from the page: what is under it shows through and is no neighbour, so the tint
   * covers the glass to its edge. The picture counts from this much difference from the page's
   * surface (0–1; below it, it is a neighbour's colour reaching in), and in full from `underFull`.
   */
  under: 0.08,
  underFull: 0.24,
  /** How far the rim's edge looks: this × the glass's height, between `reachMin` and `reachMax` px. */
  reach: 0.55,
  reachMin: 24,
  reachMax: 96,
  /** What a point gathers along its look: shares from its near part, from further out and from its far end. */
  near: 0.25,
  mid: 0.35,
  far: 0.4,
  /** The rim light's far side: its brightness (× the lit side's), and how much of the surroundings' colour it takes (0 = always white). */
  bounce: 0.6,
  tint: 1,
  /**
   * A new picture of the surroundings does not take the old one's place at once: the rim goes
   * over to it in this long (ms), slowly out of the old colours and slowly into the new ones, as
   * a breath (0 = at once). The two pictures are mixed into the one the glass reads, a few
   * thousand texels: the glass itself reads no more than before. A picture that shows what the
   * last one showed starts nothing.
   */
  fade: 600
}, rr = { ...yo, reach: 0.7, spread: 0.7, riseSpeed: 24, coverUntil: 0.5 }, q1 = { hold: 0.05, riseSpeed: 90, fadeSpeed: 11, spreadSpeed: 10 };
({ ...yo });
({ ...rr });
const mn = {
  /** How white the glass is under the pointer at full light (0–1): on a light page, and on a dark one. */
  strength: 0.3,
  strengthDark: 0.16,
  /** How much of the full light a press brings. */
  press: 1,
  /** The light's radius: `size ×` the glass's longer side, between `sizeMin` and `sizeMax` px. */
  size: 0.9,
  sizeMin: 36,
  sizeMax: 180,
  /** A press comes up in about `rise` seconds, overshooting a little (`riseBounce`: 0 = none), and sinks back in `fade` seconds, without bounce. */
  rise: 0.24,
  riseBounce: 0.2,
  fade: 0.42
}, gn = {
  press: { omega: 16, zeta: 0.6 },
  hoverX: { omega: 17, zeta: 0.42 },
  hoverY: { omega: 12, zeta: 0.34 },
  /** A droplet separating from the body: slow, one small overshoot. */
  dropletOut: { omega: 5, zeta: 0.72 },
  /** The droplet melting back in (pointer leaves or presses). */
  dropletIn: { omega: 13, zeta: 0.7 },
  /** A row of droplets budding off (BUD): the body pulling back, a droplet on its way out, and all of it going back in. */
  budBody: { omega: 9, zeta: 0.6 },
  budOut: { omega: 10.8, zeta: 0.75 },
  budIn: { omega: 31.46, zeta: 1 }
}, Xe = {
  /**
   * Glass whose longer side is at most this (px) is small: it follows the pointer from the point
   * it was pressed at. Larger glass moves only once the pointer is past its edge, by how far past.
   */
  smallUntil: 72,
  /** The furthest the pull moves small glass, px: `smallReach + smallReachPerPx × its longer side`. */
  smallReach: 4,
  smallReachPerPx: 0.15,
  /** The same for larger glass, `reachMax` at most. */
  reach: 3,
  reachPerPx: 0.04,
  reachMax: 10,
  /** How fast the band stiffens: 0.55 is a scroll view's. */
  resistance: 0.55,
  /** Following the pointer takes `follow + followPerPx × the longer side` seconds, without bounce (larger glass is heavier). */
  follow: 0.18,
  followPerPx: 5e-4,
  /** Let go: back to rest in about `release` seconds, overshooting like gel (`releaseBounce`: 0 = none, towards 1 = more). */
  release: 0.5,
  releaseBounce: 0.42,
  /**
   * The stretch along one axis: `stretch × the pull ÷ the glass's size that way`, plus
   * `stretchPerSpeed ×` the pull's own speed and `stretchPerDrift ×` the speed the glass's place
   * on the page moves at (px/s). Small glass stretches by `smallStretchMax` at most, larger by
   * `stretchMax`. Across, the glass thins by the square root of the stretch.
   */
  stretch: 0.5,
  stretchPerSpeed: 7e-5,
  stretchPerDrift: 5e-5,
  smallStretchMax: 0.2,
  stretchMax: 0.12,
  /** The drift speed is smoothed in at this rate while held, and dies out at `driftOut` (per second). */
  driftIn: 12,
  driftOut: 10
}, ru = {
  on: !0,
  /**
   * How soft the bridge is: `reach ×` the shorter glass's height, between `reachMin` and
   * `reachMax` px. Two glasses begin to melt once the gap between them is under this (it eases in
   * until the gap is half of it), and join into one once the gap is under half of it.
   */
  reach: 1.2,
  reachMin: 2,
  reachMax: 6,
  /**
   * How much of the light of a press on one glass runs on into a glass it has melted into, once
   * the bridge between them has some body (0 = none: each keeps its own light; 1 = all of it, as
   * one body). Short of that, the light crosses only where the two meet.
   */
  light: 0.07,
  /** That light fades as it goes into the other glass, as a reflection would: it is down to a third this far from where the two meet (× that glass's half height). */
  lightFade: 1
};
function jm(s) {
  return Math.min(Math.max(ru.reach * s, ru.reachMin), Math.max(ru.reachMin, ru.reachMax));
}
const vn = {
  /**
   * The body has pulled back for this long (seconds) before the first droplet shows. The others
   * follow it together, `lead` later, each of them `stagger` after the one before: the first is
   * out and free of the body while the rest are still a small cluster at its end.
   */
  wait: 0.117,
  lead: 0.05,
  stagger: 0.02,
  /** Where the others start from: this share of the way from the first droplet's place to their own (0 = all out of the first, 1 = each in its place). */
  from: 0.5,
  /** A droplet's size as it comes out (× its own). It is full size this far along its way (0–1), each one after the first that much later. */
  seed: 0.35,
  grown: 0.55,
  grownStep: 0.05,
  /** The furthest a droplet swings past its place (× its way there). The canvas keeps room for it. */
  overshoot: 0.06,
  /** The bridge between a droplet and what it buds from: its softness at most, × the glass's height at rest. */
  softness: 0.26
}, ir = /* @__PURE__ */ new WeakSet(), G1 = `[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;
function zm(s, o, T = 0.55) {
  return o > 0 ? Math.sign(s) * o * (1 - 1 / (Math.abs(s) * T / o + 1)) : 0;
}
const Gl = (s, o, T) => s + (o - s) * T, _t = (s, o = 0, T = 1) => Math.max(o, Math.min(T, s)), yn = (s, o, T) => {
  const d = _t((T - s) / (o - s));
  return d * d * (3 - 2 * d);
}, Ei = (s, o, T) => [Gl(s[0], o[0], T), Gl(s[1], o[1], T), Gl(s[2], o[2], T)], j1 = (s) => `rgb(${Math.round(s[0] * 255)} ${Math.round(s[1] * 255)} ${Math.round(s[2] * 255)})`, Q1 = (s) => !!s && s !== "transparent" && !/rgba\(.*,\s*0\)$/.test(s) && !/\/\s*0\)$/.test(s);
function V1(s) {
  for (let o = s; o; o = o.parentElement) {
    const T = getComputedStyle(o).backgroundColor;
    if (Q1(T)) return T;
  }
  return getComputedStyle(document.documentElement).colorScheme.includes("dark") ? "black" : "white";
}
const go = 120, Am = ["uDrops[0]", "uDrops[1]", "uDrops[2]", "uDrops[3]"], Z1 = `#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`, K1 = `#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`, J1 = `#version 300 es
precision highp float;
uniform vec2 uSize, uCenter, uHalf, uLightDir, uRoom;
uniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;
// The body's four corners, where they differ (GlassLens.corners): top left, top right, bottom
// right, bottom left. uCorners is their radius, uFieldCorners the radius the bend follows at each
// (as uRadius and uFieldRadius, which all four equal on every other glass).
uniform vec4 uCorners, uFieldCorners;
uniform vec3 uDrop;
// More droplets (GlassLens.droplets), four at most: centre, radius, bridge softness.
uniform vec4 uDrops[4];
uniform float uDropCount;
uniform vec4 uBlob;
uniform vec2 uBlobShape, uBlobNeck, uBlobFade;
uniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;
uniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;
uniform float uLightMix, uEdgeClear;
uniform vec3 uSurface, uColor, uBorder;
uniform float uBorderWidth, uBorderAlpha;
// An outline (GlassLens.outline): its colour and opacity, and its width.
uniform vec4 uOutline;
uniform float uOutlineWidth;
uniform sampler2D uBack, uFront;
uniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;
uniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;
uniform vec2 uRadial;
uniform vec4 uBezel;
uniform float uBezelShine;
uniform vec4 uGlow;
uniform vec2 uGlowHalo;
uniform float uGlowBlob;
uniform vec4 uLight;
uniform vec4 uBlobMat;
uniform vec4 uBlobLine;
uniform vec4 uBlobLook;
// The frost of large glass, worked out beforehand at a fraction of the size (FROST_PASS in the
// engine). uFrostPass.x: 0 = no such picture, the frost is worked out here as ever; 1 = this draw
// is that picture; 2 = this draw reads it. Then how many pixels one of its texels covers each
// way, and 1 / (that x the picture's size), to find a pixel in it.
uniform sampler2D uFrostPic;
uniform vec4 uFrostPass;
// How many halvings smaller the picture of the page was painted (BACK_SKIP in the engine): its
// mip levels are read that many lower.
uniform float uBackSkip;
uniform float uCssPx;
uniform sampler2D uAround;
uniform vec4 uAroundBox;
uniform float uAroundScale, uReach;
uniform vec4 uMirror, uSeen;
uniform vec2 uBounce;
uniform float uFall, uSoft;
uniform vec2 uUnder;
// The glass this one melts into (COHESION), up to four, in this glass's design units. uNear: centre
// (from the lens centre) and half size. uNearShape: corner radius, the radius its bend follows (as
// uFieldRadius), the bridge's softness, bevel. What the two share across the bridge: uNearTint
// (tint colour and how much of it covers clear glass, or the colour of tinted glass), uNearLine
// (rim line colour and opacity), uNearLook (bend, 1 = clear, rim line width, cursor light angle),
// uNearShade (shadow, its softness and offset, its design unit in this glass's), uNearMirror (as
// uMirror.z, uReach and uSoft, and how much it mirrors, × this glass's) and the light of a press,
// uNearGlow and uNearLight (as uGlow and uLight).
// uNearPair: 1 = that glass's canvas lies over this one's; how joined the two are (0 = apart, 1 =
// the bridge between them has some body: the light of a press on either fills both).
uniform float uNearCount;
uniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];
uniform vec2 uNearPair[4];
// How far the light of a press runs into the glass it reaches before it has faded (× its half height).
uniform float uNearFade;
out vec4 outColor;

// design units -> texture uv (textures are uploaded flipped: top row at v = 1)
vec2 toUv(vec2 d) {
  vec2 q = d * uUnit;
  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));
}
vec3 backdrop(vec2 st, float lod) {
  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// What surrounds the glass (GlassLens.reflection), at a point of the canvas in design units and
// blurred over spread. Where the picture is empty, or there is none, it is the surface colour.
vec3 around(vec2 d, float spread) {
  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));
  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// Frosted glass: the backdrop under a gaussian blur of deviation sigma (design units),
// gathered from 32 taps on a golden-angle spiral out to 2.5 deviations. Each tap reads a
// mip about as wide as the gap between taps, so the frost stays smooth while the backdrop moves.
vec3 frosted(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;
    total += w;
  }
  return sum / total;
}
// The sharp bend: the backdrop at p pushed by bend, its colours split slightly.
vec3 bent(vec2 p, vec2 bend, float split, float lod) {
  return vec3(
    backdrop(toUv(p + bend * (1.0 + split)), lod).r,
    backdrop(toUv(p + bend), lod).g,
    backdrop(toUv(p + bend * (1.0 - split)), lod).b);
}
float roundRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
// The body: a rounded box with a radius of its own in each corner. (The four distances agree
// where the quadrants meet: away from a corner, a rounded box does not depend on its radius.)
float bodyRect(vec2 p, vec4 r) {
  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));
}
float melt(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
  return mix(a, b, h) - k * h * (1.0 - h);
}
// The glass shape: a pill body, smoothly unioned with a separating droplet.
float bodyShape(vec2 p) {
  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);
  if (uDrop.y > 0.0) {
    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;
    float k = max(uDrop.z, 1e-3);
    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);
    body = mix(d, body, h) - k * h * (1.0 - h);
  }
  // A row of droplets: each melts into the body and the droplets before it, so they leave as a chain.
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uDropCount) break;
    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));
  }
  return body;
}
// ...and with the optional second box (uBlobShape.y = its bridge softness, 0 = none).
float blobSoft(vec2 p) {
  float k = uBlobShape.y;
  if (uBlobNeck.y > 0.0) {
    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;
    // A peaked falloff: as the softness drops, the bridge thins into a thread before it breaks.
    k *= exp(0.2 - sqrt(n * n + 0.04));
  }
  // On a small body the bridge belongs to the side that faces the second box: towards the far
  // edge the softness fades out (uBlobFade: how much, and how far in), or it raises a ridge there.
  if (uBlobFade.x > 0.0) {
    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));
    k *= mix(1.0, back, uBlobFade.x);
  }
  return max(k, 1e-3);
}
// The glass's own shape: the body, its droplet and its blob.
float selfShape(vec2 p) {
  float s = bodyShape(p);
  if (uBlobShape.y <= 0.0) return s;
  return melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), s, blobSoft(p));
}
// A glass this one melts into (COHESION): a rounded box.
float nearBox(int i, vec2 p) {
  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);
}
// The shape: its own, melted into every glass within reach.
float shape(vec2 p) {
  float s = selfShape(p);
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));
  }
  return s;
}
// What casts the drop shadow: the body alone once a blob has a glass of its own.
float caster(vec2 p) {
  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);
}
// The body with corners at least as round as the bend is deep (see uBand in main).
float field(vec2 p) {
  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);
  if (uBlobShape.y > 0.0) f = melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), f, blobSoft(p));
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));
  }
  return f;
}
// The reference darkens linear colour; on sRGB values the same factor is k^(1/2.2).
float dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }
vec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }
float height(vec2 p, float bevel) {
  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);
  return sqrt(1.0 - (1.0 - t) * (1.0 - t));
}
// Radial bend (the SVG card's): towards the centre, strongest at the rim, fading over the
// half size. uRadial is the full bend per axis (design units); uEdgeBand / 0.35 = bendDepth.
float radialRatio(float d) {
  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);
}
// d = shape(q): the caller has it already.
vec2 radialBend(vec2 q, float d) {
  vec2 c = q - vec2(uBodyX, 0.0);
  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);
  return -c / max(length(c), 1e-4) * k * uRadial;
}
// Frost after the bend: every tap is bent on its own, and taps outside the glass are left
// out (the SVG filter saw nothing beyond the card), so the rim keeps its colour.
vec3 frostedRadial(vec2 q, float dq, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    vec2 t = q + r * vec2(cos(a), sin(a));
    // One shape per tap: it masks the tap and bends it.
    float dt = shape(t);
    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);
    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;
    total += w;
  }
  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);
}
// How much of the frost this deep in the glass is read from the picture (0 = worked out here).
// Within four of the picture's texels of the rim it is worked out in full: it changes too fast
// there for a smaller picture. The picture fades in over the inner half of that band.
float frostDeep(float d) {
  if (uFrostPass.x < 1.5) return 0.0;
  float band = 4.0 * uFrostPass.y * uDevicePx;
  return 1.0 - smoothstep(-band, -0.5 * band, d);
}
vec3 frostPicture() {
  return texture(uFrostPic, gl_FragCoord.xy * uFrostPass.zw).rgb;
}

void main() {
  // The frost's own pass draws one texel for every uFrostPass.y pixels each way, and a little
  // past the rim, so that a pixel on the rim finds its neighbours in the picture.
  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;
  vec2 fc = pre ? gl_FragCoord.xy * uFrostPass.y : gl_FragCoord.xy;
  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;
  vec2 px = vec2(fc.x, uSize.y - fc.y);
  vec2 local = px / uUnit - uCenter;
  float dist = shape(local);

  // Melted into other glass (COHESION), both canvases draw one body: each its own side of the line
  // where the two glasses are as near (side: how much nearer the nearest neighbour is here). What
  // the look depends on is shared across the bridge: a neighbour takes r / (1 + Σ r) of it, none
  // deep in this glass, half on that line, all of it deep in its own glass. Both canvases work out
  // the same values on the line, so it does not show. Without neighbours, each is this glass's own.
  float side = -1.0;
  float share = 1.0;
  float mine = dist;
  float nearTotal = 1.0;
  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float scale = 1.0;
  float bevel = uBevel;
  float refract = uRefract;
  float blurShift = uBlurShift;
  float shadowAmount = uShadow;
  float shadowSoft = uShadowSoft;
  float shadowOffset = uShadowOffset;
  float ny = local.y / uHalf.y;
  float nx = (local.x - uBodyX) / uHalf.x;
  float ly = local.y;
  vec2 lightDir = uLightDir;
  vec3 lineColor = uBorder;
  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;
  float lineWidth = uBorderWidth;
  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);
  float glowNear = 0.0;
  float lightNear = 0.0;
  float ownLight = 1.0;
  if (uNearCount > 0.0) {
    mine = selfShape(local);
    float nearest = 1e9;
    float sumScale = 1.0;
    float sumBevel = uBevel;
    float sumRefract = uRefract;
    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);
    vec3 sumPlace = vec3(ny, nx, ly);
    vec2 sumDir = uLightDir;
    vec3 sumLine = uBorder * lineAlpha;
    float sumAlpha = lineAlpha;
    float sumWidth = uBorderWidth * lineAlpha;
    vec3 sumMirror = mirrorShape;
    float apartAll = 0.0;
    float glowJoined = 0.0;
    float lightJoined = 0.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float d = nearBox(i, local);
      nearD[i] = d;
      nearest = min(nearest, d);
      // How far this point has gone over to the neighbour: 0 to 1 across the bridge's softness.
      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);
      nearT[i] = t;
      float r = t / max(1.0 - t, 1e-4);
      nearTotal += r;
      vec4 n = uNear[i];
      sumScale += r * uNearShade[i].w;
      sumBevel += r * uNearShape[i].w;
      sumRefract += r * uNearLook[i].x;
      sumShadow += r * uNearShade[i].xyz;
      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);
      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));
      float a = uNearLine[i].w;
      sumLine += r * a * uNearLine[i].rgb;
      sumAlpha += r * a;
      sumWidth += r * a * uNearLook[i].z;
      sumMirror += r * uNearMirror[i].xyz;
      // The light of a press on either glass: shared like the rest while they are apart, and all of
      // it everywhere once they are joined, so it runs on through the whole body.
      // ...fading as it goes deeper into this glass from the line between them, as a reflection would.
      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));
      float apart = r * (1.0 - join);
      apartAll += apart;
      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);
      float glow = uNearGlow[i].w * exp(-dot(gd, gd));
      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);
      glowNear += apart * glow;
      lightNear += apart * light;
      glowJoined += join * glow;
      lightJoined += join * light;
    }
    side = mine - nearest;
    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);
    // Lengths built into the look (in design units) follow the shared design unit.
    scale = sumScale / nearTotal;
    bevel = sumBevel / nearTotal;
    refract = sumRefract / nearTotal;
    blurShift = uBlurShift + log2(max(scale, 1e-3));
    shadowAmount = sumShadow.x / nearTotal;
    shadowSoft = sumShadow.y / nearTotal;
    shadowOffset = sumShadow.z / nearTotal;
    ny = sumPlace.x / nearTotal;
    nx = sumPlace.y / nearTotal;
    ly = sumPlace.z / nearTotal;
    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);
    lineAlpha = sumAlpha / nearTotal;
    if (sumAlpha > 1e-4) {
      lineColor = sumLine / sumAlpha;
      lineWidth = sumWidth / sumAlpha;
    }
    mirrorShape = sumMirror / nearTotal;
    glowNear = glowNear / nearTotal + glowJoined;
    lightNear = lightNear / nearTotal + lightJoined;
    ownLight = 1.0 - apartAll / nearTotal;
  }

  // Drop shadow: tight + ambient, kept near the glass, faded before the canvas edge.
  float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;
  // (uShadowFlush: the shadow is whole from the edge on, with no lighter band between it and the glass.)
  float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);
  float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));
  float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));
  // (uRoom: what the canvas keeps at its sides and top for the glass alone. The shadow ends before it.)
  float border = min(min(px.x - uRoom.x, px.y - uRoom.y), min(uSize.x - px.x - uRoom.x, uSize.y - px.y));
  float sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
  // One glass over the other, the upper one's shadow falls across the line between the two, onto
  // the lower one's side, and the shared place (ny) there says "above my middle: no shadow": the
  // shadow would stop at the line. So stacked glasses each cast their own shadow whole, on both
  // sides of the line, as two that have not melted do (see share below). stacked: 0 for glasses
  // side by side, where nothing of this is done, to 1 for one right over the other.
  float stacked = 0.0;
  if (uNearCount > 0.0) {
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      vec4 n = uNear[i];
      float gapX = abs(n.x - uBodyX) - uHalf.x - n.z;
      float gapY = abs(n.y) - uHalf.y - n.w;
      stacked = max(stacked, smoothstep(0.0, 1.0, (gapY - gapX) / max(min(uHalf.y, n.w), 1e-3)));
    }
    if (stacked > 0.0) {
      bool alone = uBlobShape.y > 0.0 && uBlobLine.z > 0.5;
      vec2 nearAt = local - vec2(0.0, uShadowOffset);
      vec2 farAt = local - vec2(0.0, uShadowOffset * 1.6);
      float ownNear = 1.0 - smoothstep(-6.0, uShadowSoft, alone ? bodyShape(nearAt) : selfShape(nearAt));
      float ownFar = 1.0 - smoothstep(-10.0, uShadowSoft * 1.5, alone ? bodyShape(farAt) : selfShape(farAt));
      float ownFade = smoothstep(-0.1, 0.9, local.y / uHalf.y) * 0.92 + 0.08;
      float ownOutside = mix(smoothstep(-4.0, 14.0, mine), 1.0, uShadowFlush);
      float own = clamp((ownNear + ownFar) * uShadow * ownFade * ownOutside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
      sh = mix(sh, own, stacked);
    }
  }
  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));

  // Glow (see below): its strength here. It stays inside the glass unless a halo is asked for
  // (uGlowHalo: 1 = around the body, 2 = around the blob; and how much).
  float glowAt = 0.0;
  if (uGlow.w > 0.0) {
    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);
    glowAt = uGlow.w * exp(-dot(gd, gd));
    if (uGlowHalo.x > 0.5) {
      // Past that edge it brightens the page the same way: the page's own colour at its
      // brightest, laid over just thick enough to lift the surface colour to L^(1 / (1 + halo)).
      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);
      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);
      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);
      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);
      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));
    }
  }

  // Outside the glass the shadow (and the halo) is the whole pixel: about half of every canvas
  // stops here, before the bevel, the bend and the light are worked out.
  float aa = max(fwidth(dist), 1e-4);
  float mask = 1.0 - smoothstep(-aa, aa, dist);
  // Past the line, the neighbour's own canvas draws the body: here only this glass's share of the
  // shadow the two cast together. Along the line the two canvases cross-fade over a few px: the
  // one beneath draws its glass a little past the line, and the one above fades in over it, so
  // what little the two pictures differ by (each blurs its own picture of the page) does not show
  // as a line. cover: how much of the glass this canvas draws here.
  float cover = 1.0;
  if (uNearCount > 0.0) {
    // (Stacked, each casts its own shadow on both sides: see stacked above.)
    outsideCol *= stacked > 0.0 ? mix(share, 1.0, stacked) : share;
    float fade = 4.0 * uCssPx;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float s = mine - nearD[i];
      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);
      else cover *= smoothstep(fade, -fade, s);
    }
    if (cover <= 0.0 && !pre) {
      outColor = outsideCol * (1.0 - mask);
      return;
    }
  }
  if (mask <= 0.0 && !pre) {
    outColor = outsideCol;
    return;
  }

  // The lighting belongs to the body. A melted blob takes none of it (no reflection, inner
  // shading, rim light or caustic): its face stays flat, and the light fades out where it begins.
  float lit = 1.0;
  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));
  // A blob with a glass of its own: its tint, frost and bend take over where the light leaves.
  float own = (1.0 - lit) * uBlobLine.z;
  float frostCover = mix(uFrost, uBlobMat.x, own);
  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);
  float bendCurve = mix(uBendCurve, uBlobMat.z, own);
  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);

  // Surface normal from the bevel height field.
  float e = 1.25 * scale;
  float h = height(local, bevel);
  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;
  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));
  float depth = clamp(1.0 - h, 0.0, 1.0);
  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);
  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);

  vec3 glass;
  if (uTextured > 0.5 && uBezel.x > 0.0) {
    // Bezel bend (Glisse's optics, MIT). uBezel: the bevel's width, the pull at the very edge
    // (design units), the zoom, and how far apart the colours are read along the pull.
    // The way in from the rim turns smoothly round each corner: that of a shape whose corners
    // are at least as round as the bevel is wide (the field; see uFieldRadius).
    float fd = field(local);
    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
    float x = clamp(-dist / uBezel.x, 0.0, 1.0);
    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));
    vec2 middle = uCenter + vec2(uBodyX, 0.0);
    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;
    vec2 spread = way * pull * uBezel.w;
    // (Read apart by under a fifth of a device px, the colours are one reading.)
    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted: each colour gathers its own patch, where the weight of its readings lies.
      // (Deep in large glass it is read from the frost's own picture, as on every other bend.)
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) {
        vec3 here = split
          ? vec3(frosted(base + spread * 0.7778, frostBlur).r, frosted(base, frostBlur).g, frosted(base - spread * 0.7778, frostBlur).b)
          : frosted(base, frostBlur);
        frost = mix(here, frost, deep);
      }
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = frost;
    } else if (split) {
      // Seven readings along the bend: red weighted to the far end, blue to the near, green
      // between, each as soft as the readings are apart, so the colours run into each other.
      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);
      vec3 a = backdrop(toUv(base + spread), wide);
      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);
      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);
      vec3 d = backdrop(toUv(base), wide);
      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);
      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);
      vec3 k = backdrop(toUv(base - spread), wide);
      glass = vec3(
        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,
        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,
        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5);
    } else {
      glass = backdrop(toUv(base), 0.0);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {
    // Radial bend, then frost: the old SVG card's rim.
    float ratio = radialRatio(dist);
    float sharpLod = max(uBlurShift, 0.0);
    if (uFrostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;
    } else {
      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5) {
    // Refraction: magnify the middle, bend inwards at the rim, split colours slightly.
    // A lens with square corners (uBand > 0) bends deeper than its corner radius. The
    // bend then follows a shape whose corners are at least that round: on the real
    // shape its direction would break along the diagonals. Mask and light keep the real shape.
    float bendEdge = edge;
    vec2 bendDir = dir;
    if (uBand > 0.0) {
      float fd = field(local);
      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);
    }
    vec2 magnified = local / (uMag * h + 1.0);
    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);
    float split = uDisp * 0.35 * (1.0 - own);
    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);
    vec2 at = uCenter + magnified;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted (inside the glass only: outside, nothing of it shows). The frost hides the
      // colour split, so one bent point is enough; uFrostMix lets the sharp bend show through.
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;
    } else {
      glass = bent(at, bend, split, lod);
    }
    // Vibrancy: what shows through, more (or less) saturated; a blob's own glass has its own.
    float vivid = mix(uSaturation, uBlobLook.w, own);
    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);
  } else {
    // Tinted glass: its own colour in the middle, thinning towards the rim.
    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);
  }

  // (The frost's own pass ends here: where there is no frost, its picture is empty.)
  if (pre) {
    outColor = vec4(0.0);
    return;
  }

  // Top reflection.
  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;
  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);
  glass *= topDim;
  vec3 seenThrough = glass;

  // Frosted resting state: a still lens is the flat highlight colour.
  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));
  // Melted into a neighbour (COHESION), the glass turns into that one's tint or colour across the
  // bridge. Clear glass beside tinted turns all the way by the line, for the tinted side cannot
  // draw what lies behind: that one keeps its own look, and the clear side meets it there.
  float mirrorShare = 1.0;
  if (uNearCount > 0.0) {
    vec3 sumLook = glass;
    float sumW = 1.0;
    float sumMirrors = 1.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      bool clearNear = uNearLook[i].y > 0.5;
      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));
      float w = t / max(1.0 - t, 1e-4);
      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;
      sumLook += w * look;
      sumW += w;
      sumMirrors += w * uNearMirror[i].w;
    }
    glass = sumLook / sumW;
    // What it mirrors is shared the same way: towards tinted glass, which mirrors nothing, it fades
    // out. Each canvas mirrors its own picture of the surroundings, so the mirror fades out across
    // the bridge too, to nothing on the line: the middle of one body mirrors nothing anyway.
    mirrorShare = sumMirrors / sumW;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);
    }
  }

  // Inner shading: just inside the rim, a wide band on the left, a deep ring.
  float up = clamp(-dir.y, 0.0, 1.0);
  float right = clamp(dir.x, 0.0, 1.0);
  float left = clamp(-dir.x, 0.0, 1.0);
  float down = clamp(dir.y, 0.0, 1.0);
  float inner = uInner * lit;
  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);
  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);
  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);
  glass *= dim(1.0 - deepBand * left * inner * 2.0);
  float hx = (dist + bevel * 0.45) / (bevel * 0.26);
  float ring = exp(-hx * hx);
  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);

  // Rim light + fresnel; leans a little towards the cursor when there is one.
  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);
  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;
  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));
  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));
  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;
  float lightCos = dot(dir, lightDir);
  float facing = clamp(lightCos, 0.0, 1.0);
  float away = clamp(-lightCos, 0.0, 1.0);
  float aimed = facing * facing * 0.9 + away * away * 0.55;
  float lean = uLightMix * 0.4;
  float rimDir = mix(studio, aimed, lean);
  float front = mix(right, facing, lean);
  float back = mix(left, away, lean);
  // What this point of the glass mirrors. The bevel is a curved mirror: its very edge looks far
  // out, the way the rim faces there, and the look shortens with depth, down to nothing at the
  // band's inner end (uMirror.z). So a neighbour's picture is squeezed into the rim, deepest
  // where it is nearest and thinner as the rim turns away from it: a crescent on a round glass,
  // on a pill a band that tapers round the ends. Each point gathers a soft patch of the
  // surroundings (uSoft wide) at three places along its look, so the picture has no hard edge.
  // What the glass lies on is gathered the same way on the rim's inner side, as far in as the
  // look goes out (no further than the glass's shorter half): the mirror shows what differs from
  // that, so a picture the glass lies on is not taken for a neighbour. It counts once it differs
  // from the page's surface by more than a neighbour's colour can reach in through those soft
  // patches (uUnder: from where, and where in full): on a plain page it is the surface itself.
  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);
  float look = mirrorShape.y * (1.0 - into);
  vec2 rimAt = uCenter + local - dir * dist;
  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;
  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;
  float inside = min(uHalf.x, uHalf.y);
  vec3 seen = vec3(0.0);
  vec3 under = mirrors ? vec3(0.0) : uSurface;
  for (int i = 0; i < 3; i++) {
    float ahead = look * (0.4 + 0.3 * float(i));
    vec2 at = rimAt + dir * ahead;
    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];
    if (mirrors) {
      vec2 below = rimAt - dir * min(ahead, inside);
      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];
    }
  }
  vec3 lies = abs(under - uSurface);
  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));
  // The light is white where it lands; the far side and the bottom are lit by what bounces back
  // from the surroundings, and take their colour (white from anything dark or grey).
  float seenMax = max(max(seen.r, seen.g), seen.b);
  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);
  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);
  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);
  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;

  // Reflection: the rim mirrors what differs from what the glass lies on (the page's surface, or
  // the picture under it). A neighbour of another colour shows on the rim that faces it; a darker
  // one dims it a little. What lies under the glass itself shows through it and is mirrored
  // nowhere: the tint covers the glass to its edge.
  // (uMirror: on the line, in the band inside it, that band's depth, the dimming. uSeen.w: the gain.)
  // much: how far what is seen differs from what is under; hue: that difference at full strength.
  vec3 differs = (seen - under) * uSeen.w;
  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));
  vec3 hue = differs / max(much, 1e-4);
  much = min(much, 1.0);
  // On the rim it is the rim light's own line, no thicker; the band begins inside that line.
  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);
  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;
  // What it lacks of the colour under the glass is taken out of the glass; then the glass is
  // lifted towards the neighbour's colour: dark glass mirrors it on any page.
  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;
  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;

  // Glow: light let in at one point, fading smoothly with distance. It brightens whatever glass
  // is near, evenly from the middle to the rim, a melted blob included (the halo is above),
  // unless the light is kept to the body (uGlowBlob: how much of it the blob takes).
  // Melted, the light of a press on a neighbour runs on into this side of the bridge.
  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);
  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;
  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;

  // Pointer light (LIGHT): white laid over the glass, strongest where the press landed and falling
  // off evenly to nothing at its radius. (uLight: its centre, its radius, how white.)
  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
  if (uNearCount > 0.0) white = white * ownLight + lightNear;
  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));

  // Caustic: warm light gathering inside the bottom edge.
  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;

  // Bordered body (outline buttons): a flat line just inside the edge.
  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);
  // An outline on the very edge, over that line: what is left of the line shows just inside it.
  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);
  // The light on a bezel's rim (Glisse's, as iOS draws it): a line brightest at the very edge
  // and gone 1.22px in, slightly bowed. A light from the upper left lights the left side and the
  // top, its echo the right side and the bottom; it fades out over the corners between and is a
  // little wider on the two it faces.
  if (uBezelShine > 0.0) {
    float toLight = abs(dir.x + dir.y);
    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));
    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));
  }
  // ...and the line of a blob with its own glass, in its own shade.
  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);
  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);
  // Front layer (selected labels) sits on the frosted pill and fades as the lens clears.
  vec4 fg = texture(uFront, gl_FragCoord.xy / uSize) * mask * cover * uFrost * step(0.5, uTextured);
  outColor = fg + col * (1.0 - fg.a);
}
`;
function F1() {
  const s = document.createElement("canvas"), o = s.getContext("webgl2", { alpha: !0, premultipliedAlpha: !0, antialias: !1, depth: !1, stencil: !1 });
  if (!o) return null;
  const T = (f, r) => {
    const p = o.createShader(f);
    return p ? (o.shaderSource(p, r), o.compileShader(p), p) : null;
  }, d = T(o.VERTEX_SHADER, Z1), M = T(o.FRAGMENT_SHADER, J1), _ = o.createProgram();
  if (!d || !M || !_) return null;
  if (o.attachShader(_, d), o.attachShader(_, M), o.linkProgram(_), !o.getProgramParameter(_, o.LINK_STATUS)) {
    for (const f of [d, M]) o.getShaderParameter(f, o.COMPILE_STATUS) || console.warn("[liquid-glass] shader failed to compile", o.getShaderInfoLog(f));
    return null;
  }
  o.useProgram(_), o.bindBuffer(o.ARRAY_BUFFER, o.createBuffer()), o.bufferData(o.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), o.STATIC_DRAW);
  const V = o.getAttribLocation(_, "a");
  o.enableVertexAttribArray(V), o.vertexAttribPointer(V, 2, o.FLOAT, !1, 0, 0);
  const q = () => {
    const f = document.createElement("canvas");
    return { canvas: f, ctx: f.getContext("2d") };
  }, Z = (f) => {
    o.texParameteri(o.TEXTURE_2D, o.TEXTURE_WRAP_S, o.CLAMP_TO_EDGE), o.texParameteri(o.TEXTURE_2D, o.TEXTURE_WRAP_T, o.CLAMP_TO_EDGE), o.texParameteri(o.TEXTURE_2D, o.TEXTURE_MAG_FILTER, o.LINEAR), o.texParameteri(o.TEXTURE_2D, o.TEXTURE_MIN_FILTER, f ? o.LINEAR_MIPMAP_LINEAR : o.LINEAR);
  }, Q = (f) => {
    const r = o.createTexture();
    return o.bindTexture(o.TEXTURE_2D, r), o.texImage2D(o.TEXTURE_2D, 0, o.RGBA, 1, 1, 0, o.RGBA, o.UNSIGNED_BYTE, new Uint8Array(4)), Z(f), f && o.generateMipmap(o.TEXTURE_2D), r;
  }, R = q(), g = (f, r, p, z) => f.tex && f.w === r && f.h === p ? (o.bindTexture(o.TEXTURE_2D, f.tex), !1) : (f.tex && o.deleteTexture(f.tex), f.tex = o.createTexture(), o.bindTexture(o.TEXTURE_2D, f.tex), Z(z), o.texStorage2D(o.TEXTURE_2D, z ? Math.floor(Math.log2(Math.max(r, p))) + 1 : 1, o.RGBA8, r, p), f.w = r, f.h = p, !0), B = (f, r, p, z) => {
    const H = r.width, N = r.height;
    if (g(f, H, N, p) && (z = null), z && R.ctx) {
      const m = Math.min(H, Math.max(R.canvas.width, z.w)), O = Math.min(N, Math.max(R.canvas.height, z.h));
      (R.canvas.width !== m || R.canvas.height !== O) && (R.canvas.width = m, R.canvas.height = O), z = { x: Math.min(z.x, H - m), y: Math.min(z.y, N - O), w: m, h: O };
      const tt = R.ctx;
      tt.globalCompositeOperation = "copy", tt.imageSmoothingEnabled = !1, tt.drawImage(r, z.x, z.y, z.w, z.h, 0, 0, z.w, z.h), o.texSubImage2D(o.TEXTURE_2D, 0, z.x, N - z.y - z.h, o.RGBA, o.UNSIGNED_BYTE, R.canvas);
    } else
      z = null, o.texSubImage2D(o.TEXTURE_2D, 0, 0, 0, o.RGBA, o.UNSIGNED_BYTE, r);
    return p && o.generateMipmap(o.TEXTURE_2D), z ?? null;
  }, $ = q(), vt = q();
  if (!$.ctx || !vt.ctx) return null;
  const Et = 12, yt = /* @__PURE__ */ new Map();
  let Bt = 0;
  const Ot = (f, r) => {
    const p = q();
    return p.canvas.width = f, p.canvas.height = r, p;
  }, J = (f, r, p, z) => {
    const H = `${f}x${r}|${p}x${z}`;
    let N = yt.get(H);
    if (!N) {
      if (yt.size >= Et) {
        let m = "", O = 1 / 0;
        for (const [it, Mt] of yt) Mt.used < O && ([m, O] = [it, Mt.used]);
        const tt = yt.get(m);
        for (const it of tt ? [tt.back, tt.front] : []) it && (it.canvas.width = it.canvas.height = 0);
        yt.delete(m);
      }
      yt.set(H, N = { back: Ot(f, r), front: null, used: 0 });
    }
    return p && !N.front && (N.front = Ot(p, z)), N.used = ++Bt, N;
  }, K = { most: 2 }, Ct = (f, r) => {
    const p = f.refraction;
    if (!p || f.blob?.material || _t(p.blurMix ?? 1) < 1) return 0;
    const z = Math.max(0, p.blur ?? 0) * Math.min(1, Math.max(0.05, f.tune?.frostEdge ?? 1)) * r;
    return z > 0 ? _t(Math.floor(Math.log2(z * 0.8) - 0.5), 0, K.most) : 0;
  }, nt = /* @__PURE__ */ new Map(), ft = q();
  if (!ft.ctx) return null;
  const st = [], Ut = /* @__PURE__ */ new Map(), Vt = 0.5, kt = /* @__PURE__ */ new Set(), bt = 0.25, W = 2, ae = document.createElement("canvas"), dt = ae.getContext("2d", { willReadFrequently: !0 }), L = (f) => {
    if (!dt) return null;
    const r = Math.max(1, Math.round(f.width * bt)), p = Math.max(1, Math.round(f.height * bt));
    return (ae.width < r || ae.height < p) && (ae.width = Math.max(ae.width, r), ae.height = Math.max(ae.height, p)), dt.globalCompositeOperation = "copy", dt.imageSmoothingQuality = "high", dt.drawImage(f, 0, 0, f.width, f.height, 0, 0, r, p), dt.getImageData(0, 0, r, p).data;
  }, F = (f, r) => {
    if (f.length !== r.length) return !0;
    for (let p = 0; p < f.length; p++) if (Math.abs(f[p] - r[p]) > W) return !0;
    return !1;
  };
  let X;
  const rt = () => {
    if (X !== void 0) return X;
    X = null;
    const f = T(o.FRAGMENT_SHADER, K1), r = o.createProgram(), p = o.createFramebuffer();
    return !f || !r || !p || (o.attachShader(r, d), o.attachShader(r, f), o.bindAttribLocation(r, V, "a"), o.linkProgram(r), !o.getProgramParameter(r, o.LINK_STATUS)) ? null : (o.useProgram(r), o.uniform1i(o.getUniformLocation(r, "uWas"), 4), o.uniform1i(o.getUniformLocation(r, "uNext"), 5), o.useProgram(_), X = { program: r, at: o.getUniformLocation(r, "uMix"), fbo: p, sure: !1 });
  }, ht = (f) => {
    [f.pic, f.next] = [f.next, f.pic], f.since = 0;
  }, be = (f, r, p, z) => {
    const H = rt();
    if (!H) return ht(f);
    if (o.activeTexture(o.TEXTURE4), o.bindTexture(o.TEXTURE_2D, f.was.tex), o.activeTexture(o.TEXTURE5), o.bindTexture(o.TEXTURE_2D, f.next.tex), o.activeTexture(o.TEXTURE2), g(f.pic, f.w, f.h, !0), o.bindFramebuffer(o.FRAMEBUFFER, H.fbo), o.framebufferTexture2D(o.FRAMEBUFFER, o.COLOR_ATTACHMENT0, o.TEXTURE_2D, f.pic.tex, 0), !H.sure && (H.sure = !0, o.checkFramebufferStatus(o.FRAMEBUFFER) !== o.FRAMEBUFFER_COMPLETE))
      return o.bindFramebuffer(o.FRAMEBUFFER, null), X = null, ht(f);
    o.viewport(0, 0, f.w, f.h), o.useProgram(H.program), o.uniform4f(H.at, f.dx, f.dy, r, 0), o.drawArrays(o.TRIANGLES, 0, 3), o.bindFramebuffer(o.FRAMEBUFFER, null), o.useProgram(_), o.viewport(0, 0, p, z), o.generateMipmap(o.TEXTURE_2D);
  }, ve = 400, Ye = 2e3;
  let v = !1, G = !1;
  const ct = { back: Q(!0), front: Q(!1) };
  o.activeTexture(o.TEXTURE3), o.bindTexture(o.TEXTURE_2D, ct.front), o.activeTexture(o.TEXTURE0);
  const gt = 120, At = { reach: 48, after: 600 };
  o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL, !0), o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !0), o.uniform1i(o.getUniformLocation(_, "uBack"), 0), o.uniform1i(o.getUniformLocation(_, "uFront"), 1), o.uniform1i(o.getUniformLocation(_, "uAround"), 2);
  const qt = { area: 15e4, sigma: 5, texel: 2.5, most: 3 };
  o.uniform1i(o.getUniformLocation(_, "uFrostPic"), 3);
  const Xt = o.getUniformLocation(_, "uFrostPass");
  let ut = 0;
  const at = { tex: null, fbo: null, w: 0, h: 0, broken: !1 }, Hl = (f, r) => {
    if (at.broken) return !1;
    if (at.tex && at.w >= f && at.h >= r) return !0;
    const p = Math.max(at.w, f), z = Math.max(at.h, r);
    return at.tex && o.deleteTexture(at.tex), at.tex = o.createTexture(), o.activeTexture(o.TEXTURE3), o.bindTexture(o.TEXTURE_2D, at.tex), Z(!1), o.texStorage2D(o.TEXTURE_2D, 1, o.RGBA8, p, z), at.fbo ??= o.createFramebuffer(), o.bindFramebuffer(o.FRAMEBUFFER, at.fbo), o.framebufferTexture2D(o.FRAMEBUFFER, o.COLOR_ATTACHMENT0, o.TEXTURE_2D, at.tex, 0), at.broken = o.checkFramebufferStatus(o.FRAMEBUFFER) !== o.FRAMEBUFFER_COMPLETE, o.bindFramebuffer(o.FRAMEBUFFER, null), at.w = p, at.h = z, !at.broken;
  }, k = /* @__PURE__ */ new Map(), Wl = (f) => (k.has(f) || k.set(f, o.getUniformLocation(_, f)), k.get(f) ?? null), ne = [], te = [], Zt = [], j = (f, r, p, z, H) => {
    te.push(f), Zt.push(p === void 0 ? 1 : z === void 0 ? 2 : H === void 0 ? 3 : 4), ne.push(r, p ?? 0, z ?? 0, H ?? 0);
  }, ee = /* @__PURE__ */ new Map(), $l = () => {
    for (let f = 0; f < te.length; f++) {
      const r = f * 4, p = ne[r], z = ne[r + 1], H = ne[r + 2], N = ne[r + 3];
      let m = ee.get(te[f]);
      if (m && m[0] === p && m[1] === z && m[2] === H && m[3] === N) continue;
      m ? [m[0], m[1], m[2], m[3]] = [p, z, H, N] : ee.set(te[f], m = [p, z, H, N]);
      const O = Wl(te[f]);
      Zt[f] === 1 ? o.uniform1f(O, p) : Zt[f] === 2 ? o.uniform2f(O, p, z) : Zt[f] === 3 ? o.uniform3f(O, p, z, H) : o.uniform4f(O, p, z, H, N);
    }
  }, bn = /* @__PURE__ */ new WeakMap(), fl = /* @__PURE__ */ new Set(), Il = window.matchMedia("(prefers-reduced-motion: reduce)");
  let Pl = !1;
  const Ea = document.createElement("canvas");
  Ea.width = Ea.height = 1;
  const ia = Ea.getContext("2d", { willReadFrequently: !0 }), tn = /^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i, sl = /* @__PURE__ */ new Map(), La = (f) => {
    if (!ia) return [1, 1, 1, 1];
    const r = tn.test(f) && !/currentcolor/i.test(f), p = r ? sl.get(f) : void 0;
    if (p) return [p[0], p[1], p[2], p[3]];
    const z = document.createElement("span");
    z.style.color = f, document.body.appendChild(z);
    const H = getComputedStyle(z).color;
    z.remove(), ia.clearRect(0, 0, 1, 1), ia.fillStyle = H, ia.fillRect(0, 0, 1, 1);
    const [N, m, O, tt] = ia.getImageData(0, 0, 1, 1).data;
    return r && (sl.size > 400 && sl.clear(), sl.set(f, [N / 255, m / 255, O / 255, tt / 255])), [N / 255, m / 255, O / 255, tt / 255];
  }, le = { x: 0, y: 0, active: !1, moved: !1, mix: 0 }, Me = { x: 0, y: 0, over: null, id: -1 }, Ce = /* @__PURE__ */ new Map();
  let jl = !1;
  const tl = (f) => f.canvas.parentElement, pn = (f) => !!f.blob && Math.abs(Me.x - (f.sx - f.bodyX + f.blob.x)) <= f.blob.hx && Math.abs(Me.y - (f.sy + f.blob.y)) <= f.blob.hy, du = (f, r) => {
    if ((Math.abs(Me.x - r.sx) > r.hx || Math.abs(Me.y - r.sy) > r.hy) && !pn(r)) return !1;
    if (r.free) return !0;
    const p = tl(f);
    return !!p && Me.over instanceof Node && p.contains(Me.over) && !p.matches(':disabled, [data-disabled], [aria-disabled="true"]');
  }, Xu = (f) => {
    const r = tl(f);
    for (const [p, z] of Ce) {
      const H = tl(p);
      if (p !== f && !z.free && p.visible && r && H && H !== r && r.contains(H) && du(p, z)) return !1;
    }
    return !0;
  }, rl = (f, r, p) => {
    const z = Ce.get(f);
    if (!z) return !1;
    const H = z.press || z.key, N = H ? mn.press : 0;
    if (p) {
      const m = z.glow.x !== N;
      return z.glow.x = N, z.glow.v = 0, m;
    }
    return Pa(z.glow, N, H ? { omega: 2 * Math.PI / Math.max(mn.rise, 0.01), zeta: _t(1 - mn.riseBounce, 0.05, 1) } : { omega: 2 * Math.PI / Math.max(mn.fade, 0.01), zeta: 1 }, r);
  }, pe = ":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])", Ql = /* @__PURE__ */ new Map(), el = (f, r = !1) => {
    if (r) return { ...el(f), ...q1 };
    if (f <= 0) return yo;
    if (f >= 1) return rr;
    const p = { ...yo };
    for (const z of Object.keys(p)) p[z] = Gl(yo[z], rr[z], f);
    return p;
  }, wa = (f, r, p, z, H, N = !1, m = !1) => {
    const O = tl(f);
    if (!O) return null;
    let tt = Ql.get(f);
    tt || Ql.set(f, tt = { glow: { x: 0, v: 0 }, spread: { x: 0, v: 0 }, x: 0, y: 0, hold: 0, level: 0, small: 0, height: 0, by: -1, key: !1, choice: !1, halo: !1, brief: !1 });
    const it = O.getBoundingClientRect();
    tt.glow.x < 0.08 && (tt.spread.x = tt.spread.v = 0), tt.x = r === void 0 ? 0 : _t(r - (it.left + it.width / 2), -it.width / 2, it.width / 2), tt.y = p === void 0 ? 0 : _t(p - (it.top + it.height / 2), -it.height / 2, it.height / 2), tt.choice = !!z, tt.halo = N, tt.brief = m, tt.height = (z ?? H ?? O).offsetHeight, tt.small = z ? 0 : 1 - yn(2, 2.4, (H ?? O).offsetWidth / Math.max(tt.height, 1));
    const Mt = el(tt.small, tt.brief);
    return tt.level = Math.min(Math.max(tt.glow.x, 0) + (z ? Mt.select : 1), Mt.stack), tt.hold = Mt.hold, se(), tt;
  }, Yu = (f, r, p) => {
    const z = Ql.get(f);
    if (!z) return !1;
    if (p) {
      const it = z.glow.x !== 0;
      return z.glow.x = z.glow.v = z.spread.x = z.spread.v = z.hold = 0, it;
    }
    const H = z.by !== -1 || z.key || z.hold > 0, N = z.hold > 0;
    z.hold = Math.max(0, z.hold - r);
    const m = el(z.small, z.brief), O = Pa(z.glow, H ? z.level : 0, { omega: H ? m.riseSpeed : m.fadeSpeed, zeta: 1 }, r), tt = Pa(z.spread, H || z.glow.x > 4e-3 ? 1 : 0, { omega: m.spreadSpeed, zeta: 1 }, r);
    return N || O || tt && z.glow.x > 4e-3;
  }, en = (f) => {
    const r = Ql.get(f);
    if (!r || r.glow.x <= 4e-3) return;
    const p = el(r.small, r.brief), z = Math.max(0.5, f.grow ?? 1), H = _t(r.spread.x), N = r.choice ? p.selectReach + p.selectSpread * H : p.reach + p.spread * H;
    return { x: r.x / z, y: r.y / z, r: r.height * N, amount: Math.max(0, r.glow.x) * p.amount, blob: 1, halo: r.halo ? { around: "body", amount: p.halo } : void 0 };
  }, Vl = /* @__PURE__ */ new Map(), hu = (f) => {
    let r = Vl.get(f);
    return r || Vl.set(f, r = { x: { x: 0, v: 0 }, y: { x: 0, v: 0 }, by: null, driftX: 0, driftY: 0, own: null, moved: "", scaled: "" }), r;
  }, We = (f, r) => {
    const p = f.getBoundingClientRect();
    return { x: p.left + p.width / 2 - r.x.x, y: p.top + p.height / 2 - r.y.x };
  }, dl = (f, r) => {
    r.by = null, f.held = !1;
  }, oa = (f, r, p) => {
    const z = Vl.get(f);
    if (!z && f.grow === void 0) return !1;
    const H = tl(f);
    if (!H) return !1;
    const N = z ?? hu(f);
    N.by && f.pull !== !0 && dl(f, N);
    let m = 1, O = 1, tt = !1;
    if (p)
      N.x.x = N.x.v = N.y.x = N.y.v = N.driftX = N.driftY = 0;
    else if (N.by || N.x.x !== 0 || N.y.x !== 0 || N.x.v !== 0 || N.y.v !== 0 || N.driftX !== 0 || N.driftY !== 0) {
      const Yt = Math.max(H.offsetWidth, 1), wt = Math.max(H.offsetHeight, 1), Kt = Math.max(Yt, wt), ue = Kt <= Xe.smallUntil;
      let Tt = 0, Nt = 0;
      const pt = N.by;
      if (pt) {
        const we = We(H, N), zl = ue ? pt.nowX - pt.x - (we.x - pt.cx) : pt.nowX - _t(pt.nowX, we.x - Yt / 2, we.x + Yt / 2), Je = ue ? pt.nowY - pt.y - (we.y - pt.cy) : pt.nowY - _t(pt.nowY, we.y - wt / 2, we.y + wt / 2), Ll = ue ? Xe.smallReach + Xe.smallReachPerPx * Kt : Math.min(Xe.reachMax, Xe.reach + Xe.reachPerPx * Kt);
        Tt = zm(zl, Ll, Xe.resistance), Nt = zm(Je, Ll, Xe.resistance), r > 0 && (N.driftX += ((we.x - pt.lastX) / r - N.driftX) * Math.min(1, r * Xe.driftIn), N.driftY += ((we.y - pt.lastY) / r - N.driftY) * Math.min(1, r * Xe.driftIn)), pt.lastX = we.x, pt.lastY = we.y;
      } else
        N.driftX = Math.abs(N.driftX) < 1 ? 0 : N.driftX * Math.exp(-r * Xe.driftOut), N.driftY = Math.abs(N.driftY) < 1 ? 0 : N.driftY * Math.exp(-r * Xe.driftOut);
      const re = pt ? { omega: 2 * Math.PI / (Xe.follow + Xe.followPerPx * pt.size), zeta: 1 } : { omega: 2 * Math.PI / Xe.release, zeta: 1 - Xe.releaseBounce }, Ne = Pa(N.x, Tt, re, r), al = Pa(N.y, Nt, re, r), $e = ue ? Xe.smallStretchMax : Xe.stretchMax, zt = (we, zl, Je) => Math.min($e, Xe.stretch * Math.abs(we.x) / zl + Xe.stretchPerSpeed * Math.abs(we.v) + Xe.stretchPerDrift * Math.abs(Je)), xe = zt(N.x, Yt, N.driftX), da = zt(N.y, wt, N.driftY);
      m = (1 + xe) / Math.sqrt(1 + da), O = (1 + da) / Math.sqrt(1 + xe), tt = !!pt || Ne || al || N.driftX !== 0 || N.driftY !== 0;
    }
    const it = Math.abs(N.x.x) > 0.01 || Math.abs(N.y.x) > 0.01, Mt = `${N.x.x.toFixed(3)}px`, I = `${N.y.x.toFixed(3)}px`, C = it ? N.own ? `calc(${N.own[0]} + ${Mt}) calc(${N.own[1] ?? "0px"} + ${I})` : `${Mt} ${I}` : "", et = f.grow ?? 1, lt = Math.abs(m - 1) < 1e-4 && Math.abs(O - 1) < 1e-4, xt = lt ? et === 1 ? "" : et.toFixed(4) : `${(et * m).toFixed(5)} ${(et * O).toFixed(5)}`;
    (C !== N.moved || xt !== N.scaled) && (tt = !0), C !== N.moved && (H.style.translate = N.moved = C), xt !== N.scaled && (H.style.scale = N.scaled = xt);
    const jt = f.pulled ?? (f.pulled = { x: 0, y: 0, sx: 1, sy: 1 });
    return jt.x = it ? N.x.x : 0, jt.y = it ? N.y.x : 0, jt.sx = lt ? 1 : m, jt.sy = lt ? 1 : O, tt;
  }, hl = (f) => {
    const r = le.x - f.screenX, p = le.y - f.screenY, z = Math.hypot(r, p), H = f.cursorLight ? le.mix : 0;
    return { aim: H > 0 && z > 0.5 ? Math.round(Math.atan2(p, r) * (360 / Math.PI)) * Math.PI / 360 : -Math.PI / 2, mix: H };
  }, mu = (f, r) => {
    const p = r.pointerLight !== !1 ? _t(f.glow.x) : 0;
    if (p <= 0) return null;
    const z = 0.2126 * r.surface[0] + 0.7152 * r.surface[1] + 0.0722 * r.surface[2], H = f.onBlob && f.blob ? Math.max(f.blob.hx, f.blob.hy) : Math.max(r.hx, r.hy), N = _t(mn.size * 2 * H, mn.sizeMin, Math.max(mn.sizeMin, mn.sizeMax));
    return [f.x, f.y, N, p * _t(Gl(mn.strengthDark, mn.strength, yn(0.25, 0.6, z)))];
  }, Gt = 4, Ml = Array.from(
    { length: Gt },
    (f, r) => ["uNear", "uNearShape", "uNearTint", "uNearLine", "uNearLook", "uNearShade", "uNearMirror", "uNearGlow", "uNearLight"].map((p) => `${p}[${r}]`)
  ), De = Array.from({ length: Gt }, (f, r) => `uNearPair[${r}]`), fe = Ml[0].length * 4 + 2, Ke = (f) => f.refraction ? f.strength * Math.max(0, f.tune?.mirror ?? 1) * _t((1 - f.refraction.frost) / 0.4) : 0, qe = (f) => {
    const r = f.reflection ? _t(f.reflection.height * Pt.reach, Pt.reachMin, Math.max(Pt.reachMin, Pt.reachMax)) : 0;
    return { deep: Math.max(0.01, Pt.depth) * Math.max(1, Math.min(f.hx, f.hy, r || 1 / 0)), reach: Ke(f) > 0 && f.reflection ? r : 0, soft: Math.max(0, Pt.soft) * r };
  }, Re = /* @__PURE__ */ new Map();
  let Zl = /* @__PURE__ */ new Set(), ca = !1;
  const Xn = (f, r) => {
    const p = tl(f);
    if (!p || !r || r.width < 2 || r.height < 2) return null;
    const z = r.scale && r.scale > 0 ? r.scale : 1, H = Math.max(0, Math.min(r.radius, r.hx - 0.5, r.hy - 0.5)), N = r.refraction ? (r.band ?? 0) * r.unit : 0;
    return {
      v: f,
      m: r,
      host: p,
      g: z,
      sx: r.screenX,
      sy: r.screenY,
      x: r.screenX + r.bodyX * z,
      y: r.screenY,
      hx: Math.max(r.hx, 0.5 * r.unit) * z,
      hy: Math.max(r.hy, 0.5 * r.unit) * z,
      r: H * z,
      fr: Math.min(Math.max(H, N), Math.max(0, Math.min(r.hx, r.hy) - 0.5)) * z,
      rest: go * r.unit * z,
      du: r.unit * z
    };
  }, Sn = (f) => Number.parseInt(getComputedStyle(f).zIndex) || 0, ll = (f, r, p, z, H) => {
    const N = 1 / f.du, m = r.m, O = m.refraction, tt = m.border ? Math.max(0, m.borderWidth ?? 1) : 0, it = m.border ?? m.color;
    H.push((r.x - f.sx) * N, (r.y - f.sy) * N, r.hx * N, r.hy * N), H.push(r.r * N, r.fr * N, Math.max(p * N, 1e-3), Math.max(m.bevel, 2) * r.du * N), H.push(m.color[0], m.color[1], m.color[2], O ? _t(O.frost) : 0), H.push(it[0], it[1], it[2], tt > 0 ? _t(m.borderAlpha ?? 1) : 0), H.push((O?.refract ?? 0) * r.du * N, O ? 1 : 0, tt * r.g * N, hl(m).aim), H.push(m.shadow * m.strength, m.shadowSoftness * r.du * N, m.shadowOffset * r.du * N, r.du * N);
    const Mt = qe(m), I = Ke(f.m);
    H.push(Mt.deep * r.g * N, Mt.reach * r.g * N, Mt.soft * r.g * N, I > 0 ? Ke(m) / I : 0);
    const C = m.glow ?? en(r.v);
    C ? H.push((r.sx + C.x * r.g - f.sx) * N, (r.sy + C.y * r.g - f.sy) * N, C.r * r.g * N, Math.max(0, C.amount)) : H.push(0, 0, 1, 0);
    const et = Ce.get(r.v), lt = et ? mu(et, m) : null;
    lt ? H.push((r.sx + lt[0] * r.g - f.sx) * N, (r.sy + lt[1] * r.g - f.sy) * N, lt[2] * r.g * N, lt[3]) : H.push(0, 0, 1, 0);
    const [xt, jt] = [Sn(f.host), Sn(r.host)];
    H.push((xt !== jt ? jt > xt : f.host.compareDocumentPosition(r.host) & Node.DOCUMENT_POSITION_FOLLOWING) ? 1 : 0, z);
  }, ml = (f) => {
    const r = [], p = /* @__PURE__ */ new Set();
    for (const m of fl) {
      if (m.button !== !0 || !m.visible) continue;
      p.add(m);
      let O = f.get(m);
      O === void 0 && f.set(m, O = m.lens(!1));
      const tt = Xn(m, O);
      tt && r.push(tt);
    }
    Zl = p;
    const z = /* @__PURE__ */ new Set(), H = /* @__PURE__ */ new Set(), N = /* @__PURE__ */ new Set();
    for (const m of r) {
      const O = [];
      for (const C of r) {
        if (C === m || m.host.contains(C.host) || C.host.contains(m.host)) continue;
        const et = jm(Math.min(m.rest, C.rest));
        if (et <= 0) continue;
        const lt = Math.max(Math.abs(C.x - m.x) - m.hx - C.hx, Math.abs(C.y - m.y) - m.hy - C.hy), xt = et * (1 - yn(0.5, 1, lt / et));
        xt > 0.05 && O.push({ b: C, gap: lt, k: xt, join: (1 - yn(et / 4, et / 2, lt)) * _t(ru.light) });
      }
      O.sort((C, et) => C.gap - et.gap);
      const tt = [], it = [];
      for (const { b: C, k: et, join: lt } of O.slice(0, Gt))
        ll(m, C, et, lt, tt), it.push(C.host);
      const Mt = Re.get(m.v);
      ((Mt?.length ?? 0) !== tt.length || tt.some((C, et) => C !== Mt[et])) && z.add(m.v), tt.length ? (Re.set(m.v, tt), N.add(m.v)) : Re.delete(m.v);
      const I = m.v.near ?? [];
      (I.length !== it.length || it.some((C) => !I.includes(C))) && (m.v.near = it.length ? it : void 0, H.add(m.v));
    }
    for (const m of [...Re.keys()])
      N.has(m) || (Re.delete(m), z.add(m));
    return { changed: z, regrouped: H };
  }, Xa = { grain: 32, most: 0.85 }, xn = (f, r, p, z, H, N) => {
    const m = r.refraction;
    if (!m?.part || N || (m.blur ?? 0) > 0 || (m.radial ?? 0) > 0 || m.bezel && m.bezel.depth > 0 || m.magnify <= -1 || r.blob || r.droplet && r.droplet.r > 0 || r.droplets?.length || f.button === !0 && ru.on && Re.get(f)?.length) return null;
    const O = r.unit, tt = m.magnify >= 0 ? 1 : 1 / (1 + m.magnify), it = Math.max(r.hx, O / 2) + 2, Mt = Math.max(r.hy, O / 2) + 2, I = Math.abs(m.refract) * (1 + 0.35 * Math.abs(m.dispersion)) * O, C = Math.max(m.blurCenter, m.blurEdge) + Math.log2(Math.max(O * p / 2.27, 1e-3)), et = 2 ** (Math.ceil(Math.max(C, 0)) + 2) + 4, lt = (Kt, ue, Tt) => {
      const Nt = Math.max(0, Math.floor(_t(Kt * p, 0, Tt) - et)), pt = Math.min(Tt, Math.ceil(_t(ue * p, 0, Tt) + et)), re = Math.min(Tt, Math.ceil((pt - Nt) / Xa.grain) * Xa.grain);
      return [Math.max(0, Math.min(Nt, Tt - re)), re];
    }, [xt, jt] = lt(r.cx + Math.min(0, tt * (r.bodyX - it)) - I, r.cx + Math.max(0, tt * (r.bodyX + it)) + I, z), [Yt, wt] = lt(r.cy - tt * Mt - I, r.cy + tt * Mt + I, H);
    return jt * wt < Xa.most * z * H ? { x: xt, y: Yt, w: jt, h: wt } : null;
  }, Tn = (f, r) => !f || !!r && f.x <= r.x && f.y <= r.y && f.x + f.w >= r.x + r.w && f.y + f.h >= r.y + r.h, Ee = { pad: 3, most: 0.85 }, pl = (f, r, p, z, H, N) => {
    if (H || N || f.blob || f.droplet && f.droplet.r > 0 || f.droplets?.length) return null;
    const m = f.unit, O = Math.max(f.hx / m, 0.5), tt = Math.max(f.hy / m, 0.5);
    let it = O, Mt = tt, I = tt;
    if (f.shadow * f.strength > 0) {
      const Kt = f.shadowSoftness, ue = f.shadowOffset;
      if (!(Kt > 0) || !Number.isFinite(ue)) return null;
      it = O + 1.5 * Kt, Mt = tt + Math.max(0, Kt - ue, 1.5 * Kt - 1.6 * ue), I = tt + Math.max(0, Kt + ue, 1.5 * Kt + 1.6 * ue);
    }
    const C = m * r, et = (f.cx + f.bodyX) / m, lt = f.cy / m, xt = Math.max(0, Math.floor((et - it) * C) - Ee.pad), jt = Math.min(p, Math.ceil((et + it) * C) + Ee.pad), Yt = Math.max(0, Math.floor((lt - Mt) * C) - Ee.pad), wt = Math.min(z, Math.ceil((lt + I) * C) + Ee.pad);
    return jt > xt && wt > Yt && (jt - xt) * (wt - Yt) < Ee.most * p * z ? { x: xt, y: Yt, w: jt - xt, h: wt - Yt } : null;
  }, Ya = (f, r, p, z, H = !1, N = !1) => {
    const m = z !== void 0 ? z : f.lens(r);
    let O = bn.get(f);
    if (O || bn.set(f, O = { sent: [], box: "" }), !m || m.width < 2 || m.height < 2) {
      f.ctx.clearRect(0, 0, f.canvas.width, f.canvas.height), O.sent.length = 0;
      return;
    }
    const tt = `${m.left}|${m.top}|${m.width}|${m.height}`;
    if (tt !== O.box) {
      O.box = tt;
      const Y = f.canvas.style;
      Y.left = `${m.left}px`, Y.top = `${m.top}px`, Y.width = `${m.width}px`, Y.height = `${m.height}px`;
    }
    const it = Math.min(window.devicePixelRatio || 1, 2), Mt = Math.max(2, Math.round(m.width * it)), I = Math.max(2, Math.round(m.height * it));
    (f.canvas.width !== Mt || f.canvas.height !== I) && (f.canvas.width = Mt, f.canvas.height = I, O.sent.length = 0);
    const C = m.unit, et = m.refraction;
    let lt = !0, xt, jt;
    const Yt = !!et && et.paint.length > 1, wt = Ct(m, it), Kt = et?.part ? xn(f, m, it, Mt, I, wt) : null;
    if (et) {
      xt = nt.get(f), xt || nt.set(f, xt = { back: { tex: null, w: 0, h: 0 }, front: { tex: null, w: 0, h: 0 }, w: 0, h: 0, skip: 0, at: 0, held: null, near: -1 / 0 });
      const Y = performance.now(), Ie = xt.w === Mt && xt.h === I && xt.skip === wt, nl = Tn(xt.held, Kt);
      le.active && Math.abs(le.x - m.screenX) <= m.width / 2 + At.reach && Math.abs(le.y - m.screenY) <= m.height / 2 + At.reach && (xt.near = Y);
      const Yl = N && Y - xt.near > At.after;
      if (lt = !p && Ie && nl && (H || Yl || Y - xt.at < gt), !lt) {
        const ma = wt ? Math.max(2, Math.ceil(Mt / 2 ** wt)) : Mt, ga = wt ? Math.max(2, Math.ceil(I / 2 ** wt)) : I, _e = J(ma, ga, Yt ? Mt : 0, Yt ? I : 0);
        _e.back.ctx.setTransform(1, 0, 0, 1, 0, 0), _e.back.ctx.clearRect(0, 0, ma, ga), wt ? _e.back.ctx.setTransform(ma / m.width, 0, 0, ga / m.height, 0, 0) : _e.back.ctx.setTransform(it, 0, 0, it, 0, 0), Yt && _e.front && (_e.front.ctx.setTransform(1, 0, 0, 1, 0, 0), _e.front.ctx.clearRect(0, 0, Mt, I), _e.front.ctx.setTransform(it, 0, 0, it, 0, 0)), lt = et.paint(_e.back.ctx, (_e.front ?? vt).ctx) === !1 && Ie && nl, lt || (jt = _e, xt.w = Mt, xt.h = I, xt.skip = wt, xt.at = Y);
      }
    }
    ne.length = te.length = Zt.length = 0;
    const ue = et ? _t((1 - et.frost) / 0.4) : 0, Tt = m.strength * Math.max(0, m.tune?.mirror ?? 1) * ue, Nt = Tt > 1e-3 ? m.reflection : void 0;
    if (r && m.reflection && !Nt) {
      const Y = Ut.get(f);
      Y && (Y.due = !0);
    }
    let pt, re = !1, Ne, al = -1;
    if (Nt) {
      let Y = Ut.get(f);
      Y || (rt(), Ut.set(
        f,
        Y = {
          pic: { tex: null, w: 0, h: 0 },
          was: { tex: null, w: 0, h: 0 },
          next: { tex: null, w: 0, h: 0 },
          since: 0,
          over: 0,
          even: !1,
          dx: 0,
          dy: 0,
          glance: null,
          w: 0,
          h: 0,
          at: 0,
          left: 0,
          top: 0,
          reach: 0,
          due: !0,
          timer: 0,
          busy: !1
        }
      )), Ne = Y;
      const Ie = Y, nl = _t(Nt.height * Pt.reach, Pt.reachMin, Math.max(Pt.reachMin, Pt.reachMax)), Yl = Math.max(2, Math.ceil((m.width + 2 * nl) * Vt)), ma = Math.max(2, Math.ceil((m.height + 2 * nl) * Vt)), ga = performance.now();
      if ((r || Nt.live && p || Y.w !== Yl || Y.h !== ma || Y.reach !== nl) && (Y.due = !0), !(Y.due && Y.w && f.around === "moving" && !Nt.live)) {
        if (Y.due && Y.w && v && !Nt.live && ga - Y.at < Ye)
          Y.busy = !0;
        else if (Y.due && Y.w && ga - Y.at < ve)
          Y.timer || (Y.timer = window.setTimeout(
            () => {
              Ie.timer = 0, Ut.get(f) === Ie && (f.repaint = !0, se());
            },
            ve - (ga - Y.at)
          ));
        else if (Y.due) {
          Y.due = !1, (ft.canvas.width !== Yl || ft.canvas.height !== ma) && (ft.canvas.width = Yl, ft.canvas.height = ma);
          const _e = ft.ctx;
          _e.setTransform(1, 0, 0, 1, 0, 0), _e.clearRect(0, 0, Yl, ma), _e.setTransform(Vt, 0, 0, Vt, nl * Vt, nl * Vt), Nt.paint(_e, nl), pt = Y, Y.since && ga - Y.since >= Y.over && ht(Y);
          const po = Math.max(0, Nt.live ? Math.min(Pt.fade, ve) : Pt.fade), So = Y.pic.tex !== null && Y.w === Yl && Y.h === ma && Y.reach === nl, zi = po > 0 ? L(ft.canvas) : null;
          So && zi && Y.glance && F(zi, Y.glance) && rt() ? (re = !0, Y.since = ga, Y.over = po, Y.even = !!Nt.live, Y.dx = (m.left - Y.left) * Vt / Yl, Y.dy = -(m.top - Y.top) * Vt / ma) : So || (Y.since = 0), Y.glance = zi, Y.w = Yl, Y.h = ma, Y.at = ga, Y.left = m.left, Y.top = m.top, Y.reach = nl, st.push(Y), lt = !1;
        }
      }
      if (Y.since) {
        lt = !1;
        const _e = (ga - Y.since) / Y.over;
        al = _e >= 1 ? 1 : Y.even ? _e : 0.5 - 0.5 * Math.cos(Math.PI * _e), _e < 1 && kt.add(f);
      }
      j("uAroundBox", (Y.left - m.left - Y.reach) / C, (Y.top - m.top - Y.reach) / C, Y.w / Vt / C, Y.h / Vt / C), j("uAroundScale", Vt * C), j("uReach", nl / C);
    } else
      j("uAroundBox", 0, 0, 1, 1), j("uAroundScale", 1), j("uReach", 0);
    j("uTextured", et ? 1 : 0), j("uRefract", et?.refract ?? 0), j("uMag", et?.magnify ?? 0), j("uDisp", et?.dispersion ?? 0), j("uBlurCenter", et?.blurCenter ?? 0), j("uBlurEdge", et?.blurEdge ?? 0), j("uBlurShift", Math.log2(Math.max(C * it / 2.27, 1e-3))), j("uFrost", et?.frost ?? 0), j("uBackSkip", wt), j("uFrostBlur", Math.max(0, et?.blur ?? 0) / C), j("uFrostMix", _t(et?.blurMix ?? 1));
    const $e = Math.max(0, et?.radial ?? 0);
    j("uRadial", $e * window.innerWidth / C, $e * window.innerHeight / C);
    const zt = et?.bezel && et.bezel.depth > 0 ? et.bezel : void 0;
    j("uBezel", zt ? zt.depth / C : 0, zt ? zt.bend / C : 0, zt ? _t(zt.zoom ?? 1, 0.25, 8) : 1, zt ? Math.max(0, zt.split ?? 0) : 0), j("uBezelShine", zt ? _t(zt.shine ?? 0) : 0), j("uCssPx", 1 / C), j("uSize", Mt, I), j("uRoom", Math.max(0, m.room?.x ?? 0) * it, Math.max(0, m.room?.top ?? 0) * it), j("uUnit", C * it), j("uDevicePx", 1 / (C * it)), j("uCenter", m.cx / C, m.cy / C), j("uHalf", Math.max(m.hx / C, 0.5), Math.max(m.hy / C, 0.5));
    const xe = Math.max(0, Math.min(m.radius, m.hx - 0.5, m.hy - 0.5) / C);
    j("uRadius", xe);
    const da = et ? zt ? zt.depth / C : m.band ?? 0 : 0;
    j("uBand", da);
    const we = (Y) => Math.min(Math.max(Y, da), Math.max(0, (Math.min(m.hx, m.hy) - 0.5) / C));
    j("uFieldRadius", we(xe));
    const [zl, Je, Ll, Za] = m.corners ? m.corners.map((Y) => Math.max(0, Math.min(Y, m.hx - 0.5, m.hy - 0.5) / C)) : [xe, xe, xe, xe];
    j("uCorners", zl, Je, Ll, Za), j("uFieldCorners", we(zl), we(Je), we(Ll), we(Za)), j("uBodyX", m.bodyX / C), j("uDrop", (m.droplet?.x ?? 0) / C, (m.droplet?.r ?? 0) / C, (m.droplet?.k ?? 0) / C);
    const Xl = m.droplets, za = Xl ? Math.min(Am.length, Xl.length) : 0;
    j("uDropCount", za);
    for (let Y = 0; Y < za; Y++) j(Am[Y], Xl[Y].x / C, Xl[Y].y / C, Xl[Y].r / C, Xl[Y].k / C);
    const Ue = m.blob;
    j("uBlob", (Ue?.x ?? 0) / C, (Ue?.y ?? 0) / C, (Ue?.hx ?? 0) / C, (Ue?.hy ?? 0) / C), j("uBlobShape", (Ue?.r ?? 0) / C, (Ue?.k ?? 0) / C), j("uBlobNeck", (Ue?.neck?.x ?? 0) / C, (Ue?.neck?.w ?? 0) / C), j("uBlobFade", Ue?.fade?.amount ?? 0, Ue?.fade?.reach ?? 0.5);
    const Al = Ue?.material;
    j("uBlobMat", _t(Al?.frost ?? 0), Math.max(0, Al?.blur ?? 0) / C, Math.max(0.05, Al?.bendCurve ?? 1.6), 0.35 * Math.max(0.05, Al?.bendDepth ?? 1)), j("uBlobLine", Math.max(0, Al?.borderWidth ?? 0) / C, _t(Al?.borderAlpha ?? 0), Al ? 1 : 0, _t(Al?.borderShade ?? 1));
    const Qe = Al?.color ?? m.color;
    j("uBlobLook", Qe[0], Qe[1], Qe[2], Math.max(0, Al?.saturation ?? m.tune?.saturation ?? 1)), j("uBevel", Math.max(m.bevel, 2));
    const ie = m.tune ?? {};
    j("uRim", 0.55 * m.strength * (ie.rim ?? 1)), j("uCaustic", 0.08 * m.strength * (ie.caustic ?? 1)), j("uInner", 0.1 * m.strength * (ie.inner ?? 1)), j("uTopRefl", 0.3 * m.strength * (ie.reflection ?? 1)), j("uTopBase", 0.02 * m.strength * (ie.reflection ?? 1)), j("uRimWidth", Math.max(0.05, ie.rimWidth ?? 1)), j("uFresnel", 0.02 * (ie.fresnel ?? 1));
    const Rl = m.reflection ? _t(m.reflection.height * Pt.reach, Pt.reachMin, Math.max(Pt.reachMin, Pt.reachMax)) : 0, ln = Math.max(0.01, Pt.depth) * Math.max(1, Math.min(m.hx, m.hy, Rl || 1 / 0)) / C;
    j("uMirror", _t(Pt.line) * Tt, Pt.band * Tt, ln, _t(Pt.dim)), j("uSoft", Math.max(0, Pt.soft) * Rl / C);
    const Ka = Math.max(Pt.near + Pt.mid + Pt.far, 1e-3);
    j("uSeen", Pt.near / Ka, Pt.mid / Ka, Pt.far / Ka, Math.max(0, Pt.gain)), j("uBounce", Math.max(0, Pt.bounce), _t(Pt.tint) * ue), j("uFall", Math.max(0.05, Pt.fall)), j("uUnder", Math.max(0, Pt.under), Math.max(Pt.under + 1e-3, Pt.underFull)), j("uBendCurve", Math.max(0.05, ie.bendCurve ?? 1.6)), j("uEdgeBand", 0.35 * Math.max(0.05, ie.bendDepth ?? 1)), j("uSaturation", Math.max(0, ie.saturation ?? 1)), j("uFrostEdge", Math.max(0.05, ie.frostEdge ?? 1)), j("uShadow", m.shadow * m.strength), j("uShadowSoft", m.shadowSoftness), j("uShadowOffset", m.shadowOffset), j("uShadowFlush", m.shadowFlush ? 1 : 0), j("uSurface", ...m.surface), j("uColor", ...m.color), j("uEdgeClear", m.edgeClear), j("uBorder", ...m.border ?? m.color);
    const Ol = m.outline && m.outline.alpha > 0 ? Math.max(0, m.outline.width) : 0;
    j("uBorderWidth", m.border ? (Math.max(0, m.borderWidth ?? 1) + Ol) / C : 0), j("uOutline", ...m.outline?.color ?? m.color, Ol ? _t(m.outline.alpha) : 0), j("uOutlineWidth", Ol / C), j("uBorderAlpha", _t(m.borderAlpha ?? 1));
    const { aim: Aa, mix: ta } = hl(m);
    j("uLightDir", Math.cos(Aa), Math.sin(Aa)), j("uLightMix", ta);
    const Ve = m.glow ?? en(f);
    j("uGlow", (Ve?.x ?? 0) / C, (Ve?.y ?? 0) / C, (Ve?.r ?? 0) / C, Math.max(0, Ve?.amount ?? 0)), j("uGlowHalo", Ve?.halo ? Ve.halo.around === "blob" && Ue ? 2 : 1 : 0, _t(Ve?.halo?.amount ?? 0)), j("uGlowBlob", _t(Ve?.blob ?? 1));
    let de = Ce.get(f);
    const Ra = m.lightOf && m.lightOf !== f ? Ce.get(m.lightOf) : void 0;
    if (Ra)
      de = { ...Ra, x: Ra.x + Ra.sx - Ra.bodyX - m.screenX, y: Ra.y + Ra.sy - m.screenY };
    else if (m.pointerLight !== !1) {
      if (!de) {
        const Ie = tl(f);
        de = { glow: { x: 0, v: 0 }, x: 0, y: 0, press: !1, key: !1, free: !!Ie && getComputedStyle(Ie).pointerEvents === "none", sx: 0, sy: 0, hx: 0, hy: 0, bodyX: 0, blob: null, onBlob: !1 }, Ce.set(f, de);
      }
      de.sx = m.screenX + m.bodyX, de.sy = m.screenY, de.hx = m.hx, de.hy = m.hy, de.bodyX = m.bodyX, de.blob = Ue ? { x: Ue.x, y: Ue.y, hx: Ue.hx, hy: Ue.hy } : null;
      const Y = de.press || Me.id !== -1 && du(f, de) && Xu(f);
      Y !== de.press && (jl = !0, Y && (de.x = Me.x - m.screenX, de.y = Me.y - m.screenY, de.onBlob = pn(de) && (Math.abs(Me.x - de.sx) > de.hx || Math.abs(Me.y - de.sy) > de.hy))), de.press = Y;
    }
    const Yn = de ? mu(de, m) : null;
    Yn ? j("uLight", Yn[0] / C, Yn[1] / C, Yn[2] / C, Yn[3]) : j("uLight", 0, 0, 1, 0);
    const He = f.button === !0 && ru.on ? Re.get(f) : void 0, ha = He ? Math.min(Gt, He.length / fe) : 0;
    j("uNearCount", ha), ha && j("uNearFade", Math.max(0.01, ru.lightFade));
    for (let Y = 0; Y < ha; Y++) {
      const Ie = Ml[Y];
      for (let nl = 0; nl < Ie.length; nl++) {
        const Yl = Y * fe + nl * 4;
        j(Ie[nl], He[Yl], He[Yl + 1], He[Yl + 2], He[Yl + 3]);
      }
      j(De[Y], He[Y * fe + fe - 2], He[Y * fe + fe - 1]);
    }
    if (lt && O.sent.length === ne.length && ne.every((Y, Ie) => Y === O.sent[Ie])) return;
    O.sent = ne.slice(), (s.width < Mt || s.height < I) && (s.width = Math.max(s.width, Mt), s.height = Math.max(s.height, I)), o.viewport(0, 0, Mt, I), o.activeTexture(o.TEXTURE0), xt && jt ? xt.held = B(xt.back, jt.back.canvas, !0, Kt) : o.bindTexture(o.TEXTURE_2D, xt?.back.tex ?? ct.back), o.activeTexture(o.TEXTURE1), xt && jt?.front && Yt ? B(xt.front, jt.front.canvas, !1) : o.bindTexture(o.TEXTURE_2D, Yt && xt?.front.tex || ct.front), pt && re ? ([pt.pic, pt.was] = [pt.was, pt.pic], o.activeTexture(o.TEXTURE5), B(pt.next, ft.canvas, !0)) : pt && (o.activeTexture(pt.since ? o.TEXTURE5 : o.TEXTURE2), B(pt.since ? pt.next : pt.pic, ft.canvas, !0)), Ne?.since && (al >= 1 ? ht(Ne) : be(Ne, al, Mt, I)), o.activeTexture(o.TEXTURE2), o.bindTexture(o.TEXTURE_2D, Ne?.pic.tex || ct.back), $l();
    const vu = et && !Ue?.material ? Math.max(0, et.blur ?? 0) * Math.min(1, Math.max(0.05, ie.frostEdge ?? 1)) * it : 0, Kl = vu >= qt.sigma && 4 * m.hx * m.hy * it * it >= qt.area ? Math.min(qt.most, Math.floor(vu / qt.texel)) : 0, bo = Kl >= 2 ? Math.ceil(Mt / Kl) + 1 : 0, qu = Kl >= 2 ? Math.ceil(I / Kl) + 1 : 0;
    if (Kl >= 2 && Hl(bo, qu)) {
      const Y = 1 / (Kl * at.w), Ie = 1 / (Kl * at.h);
      o.activeTexture(o.TEXTURE3), o.bindTexture(o.TEXTURE_2D, ct.front), o.bindFramebuffer(o.FRAMEBUFFER, at.fbo), o.invalidateFramebuffer(o.FRAMEBUFFER, [o.COLOR_ATTACHMENT0]), o.viewport(0, 0, bo, qu), o.uniform4f(Xt, 1, Kl, Y, Ie), o.drawArrays(o.TRIANGLES, 0, 3), o.bindFramebuffer(o.FRAMEBUFFER, null), o.viewport(0, 0, Mt, I), o.bindTexture(o.TEXTURE_2D, at.tex), o.uniform4f(Xt, 2, Kl, Y, Ie), ut = 2;
    } else ut && (o.uniform4f(Xt, 0, 1, 0, 0), ut = 0);
    const yl = pl(m, it, Mt, I, ha, !!Ve?.halo);
    yl && (o.enable(o.SCISSOR_TEST), o.scissor(yl.x, I - yl.y - yl.h, yl.w, yl.h)), o.drawArrays(o.TRIANGLES, 0, 3), f.ctx.clearRect(0, 0, Mt, I), yl ? (o.disable(o.SCISSOR_TEST), f.ctx.drawImage(s, yl.x, s.height - I + yl.y, yl.w, yl.h, yl.x, yl.y, yl.w, yl.h)) : f.ctx.drawImage(s, 0, s.height - I, Mt, I, 0, 0, Mt, I), f.drawn?.();
  }, qa = /* @__PURE__ */ new Set(), El = (f) => {
    let r = !1;
    for (const p of [...qa])
      p(f) ? r = !0 : qa.delete(p);
    return r;
  };
  let wl = !1, Oe = 0;
  const gl = (f) => {
    const r = Oe ? Math.min((f - Oe) / 1e3, 0.03333333333333333) : 0.016666666666666666;
    Oe = f, wl = El(r), wl ? requestAnimationFrame(gl) : Oe = 0;
  }, fa = () => {
    wl || !qa.size || (wl = !0, requestAnimationFrame(gl));
  };
  let Ga = 0, ja = 0;
  const gu = (f) => {
    if (Ga = 0, Pl) return;
    const r = ja ? Math.min((f - ja) / 1e3, 1 / 30) : 1 / 60;
    ja = f;
    const p = Il.matches, z = le.active && !p ? 1 : 0, H = le.mix;
    le.mix += (z - le.mix) * Math.min(1, r * 6), Math.abs(le.mix - z) < 2e-3 && (le.mix = z);
    const N = le.moved || le.mix !== H;
    le.moved = !1;
    let m = le.mix !== z;
    v = G || m, El(r) && (m = v = !0);
    const O = [];
    let tt = !1, it = !1, Mt = ca;
    ca = !1;
    for (const I of fl) {
      const C = I.step(r, p), et = oa(I, r, p), lt = C || et, xt = rl(I, r, p), jt = Yu(I, r, p), Yt = xt || jt;
      (lt || Yt) && (m = v = !0);
      const wt = I.button === !0;
      wt && I.visible !== Zl.has(I) && (Mt = !0);
      let Kt = kt.delete(I);
      if (!I.visible) continue;
      const ue = I.repaint === !0;
      if (I.around === "changed") {
        const Tt = Ut.get(I);
        Tt && tt ? it = !0 : (I.around = void 0, Tt && (tt = Kt = Tt.due = !0));
      }
      if (lt || Yt || I.dirty || ue || N || Kt) {
        const Tt = !(lt || Yt || I.dirty || ue || N), Nt = I.dirty;
        I.dirty = !1, I.repaint = !1;
        const pt = !(lt || Yt || Nt || ue);
        wt ? O.push({ v: I, refresh: Nt, repaint: lt || Nt || ue, kept: Tt, lightOnly: pt }) : Ya(I, Nt, lt || Nt || ue, void 0, Tt, pt);
      }
    }
    if (O.length || Mt) {
      const I = /* @__PURE__ */ new Map();
      for (const lt of O) I.set(lt.v, lt.v.lens(lt.refresh));
      const { changed: C, regrouped: et } = ml(I);
      for (const lt of O) Ya(lt.v, lt.refresh, lt.repaint || et.has(lt.v), I.get(lt.v), lt.kept, lt.lightOnly && !C.has(lt.v) && !et.has(lt.v));
      for (const lt of C) lt.visible && !O.some((xt) => xt.v === lt) && Ya(lt, !1, et.has(lt), I.get(lt));
    }
    if (jl && (m = !0), jl = !1, m) for (const I of st) I.busy = !0;
    if (st.length = 0, G = m, m) se();
    else {
      Ga || (ja = 0);
      let I = !1;
      for (const [C, et] of Ut)
        et.busy && (et.busy = !1, et.due = !0, et.at = 0, C.repaint = !0, I = !0);
      I && se();
    }
    (kt.size || it) && se();
  }, se = () => {
    !Ga && !Pl && (Ga = requestAnimationFrame(gu));
  }, sa = () => {
    for (const f of fl) f.dirty = !0;
    se();
  }, Se = 120, Ge = { at: 0, timer: 0, boxes: /* @__PURE__ */ new Set(), beside: /* @__PURE__ */ new Set() }, vl = () => {
    const f = Se - (performance.now() - Ge.at);
    if (f > 1) {
      Ge.timer = window.setTimeout(vl, f);
      return;
    }
    Ge.timer = 0, Ge.boxes.clear();
    let r = !1;
    for (const p of Ge.beside)
      fl.has(p) && (p.around = "changed", r = !0);
    Ge.beside.clear(), r && se();
  };
  window.addEventListener(
    "scroll",
    (f) => {
      const r = f.target instanceof Element ? f.target : null;
      if (!(!r || !Ut.size)) {
        if (!Ge.boxes.has(r)) {
          Ge.boxes.add(r);
          let p;
          for (const [z, H] of Ut) {
            if (!z.visible || !H.w || Ge.beside.has(z) || r.contains(z.canvas)) continue;
            p ??= r.getBoundingClientRect();
            const N = z.canvas.getBoundingClientRect();
            p.right > N.left - H.reach && p.left < N.right + H.reach && p.bottom > N.top - H.reach && p.top < N.bottom + H.reach && (Ge.beside.add(z), z.around = "moving");
          }
        }
        Ge.at = f.timeStamp, Ge.timer || (Ge.timer = window.setTimeout(vl, Se));
      }
    },
    { passive: !0, capture: !0 }
  ), window.addEventListener(
    "pointermove",
    (f) => {
      f.pointerType === "mouse" && (le.x = f.clientX, le.y = f.clientY, le.active = !0, le.moved = !0, se());
    },
    { passive: !0 }
  ), document.documentElement.addEventListener("pointerleave", () => {
    le.active = !1, le.moved = !0, se();
  }), window.addEventListener(
    "pointerdown",
    (f) => {
      if (f.button !== 0 || Il.matches || !(f.target instanceof Node) || ir.has(f)) return;
      let r = null, p = null;
      for (const N of fl) {
        const m = tl(N);
        if (!(N.pull !== !0 || !m || !m.contains(f.target) || m.matches(':disabled, [data-disabled], [aria-disabled="true"]'))) {
          if (Vl.get(N)?.by) return;
          (!p || p.contains(m)) && (r = N, p = m);
        }
      }
      if (!r || !p) return;
      const z = hu(r);
      if (!z.moved) {
        const N = getComputedStyle(p).translate;
        z.own = !N || N === "none" ? null : N.split(" ");
      }
      const H = We(p, z);
      z.by = { id: f.pointerId, x: f.clientX, y: f.clientY, nowX: f.clientX, nowY: f.clientY, cx: H.x, cy: H.y, lastX: H.x, lastY: H.y, size: Math.max(p.offsetWidth, p.offsetHeight) }, z.driftX = z.driftY = 0, r.held = !0, se();
    },
    { passive: !0, capture: !0 }
  ), window.addEventListener(
    "pointermove",
    (f) => {
      for (const r of Vl.values())
        r.by?.id === f.pointerId && (r.by.nowX = f.clientX, r.by.nowY = f.clientY, se());
    },
    { passive: !0, capture: !0 }
  );
  const je = (f) => {
    for (const [r, p] of Vl)
      p.by?.id === f.pointerId && (dl(r, p), se());
  };
  window.addEventListener("pointerup", je, { passive: !0, capture: !0 }), window.addEventListener("pointercancel", je, { passive: !0, capture: !0 });
  const Qa = () => {
    le.moved = !0, se();
  };
  window.addEventListener(
    "pointermove",
    (f) => {
      f.pointerId === Me.id && (Me.x = f.clientX, Me.y = f.clientY, Me.over = f.target, Qa());
    },
    { passive: !0, capture: !0 }
  ), window.addEventListener(
    "pointerdown",
    (f) => {
      f.button !== 0 || ir.has(f) || (Me.x = f.clientX, Me.y = f.clientY, Me.over = f.target, Me.id = f.pointerId, Qa());
    },
    { passive: !0, capture: !0 }
  );
  const ra = (f) => {
    if (f.pointerId === Me.id) {
      Me.id = -1;
      for (const r of Ce.values()) r.press = !1;
      Qa();
    }
  };
  window.addEventListener("pointerup", ra, { passive: !0, capture: !0 }), window.addEventListener("pointercancel", ra, { passive: !0, capture: !0 }), window.addEventListener(
    "pointerdown",
    (f) => {
      if (f.button !== 0 || ir.has(f) || !(f.target instanceof Node)) return;
      const r = f.target instanceof Element ? f.target.closest(pe) : null, p = r && !r.matches('[data-disabled], [aria-disabled="true"]') ? r : null;
      let z = null, H = null;
      for (const m of fl) {
        const O = tl(m);
        !O || O.matches(':disabled, [data-disabled], [aria-disabled="true"]') || (m.button === !0 ? !(m.pressArea ?? O).contains(f.target) : !p || m.choices === !1 || !m.visible || !O.contains(p)) || (!H || H.contains(O)) && (z = m, H = O);
      }
      const N = z && wa(z, f.clientX, f.clientY, z.button === !0 ? void 0 : p ?? void 0);
      N && (N.by = f.pointerId);
    },
    { passive: !0, capture: !0 }
  );
  const Be = (f) => {
    for (const r of Ql.values())
      r.by === f.pointerId && (r.by = -1, se());
  };
  window.addEventListener("pointerup", Be, { passive: !0, capture: !0 }), window.addEventListener("pointercancel", Be, { passive: !0, capture: !0 });
  const Mn = (f) => {
    if (f.key !== " " && f.key !== "Enter") return;
    const r = f.type === "keydown";
    if (r && f.repeat) return;
    if (!r) {
      for (const O of Ql.values()) O.key = !1;
      return se();
    }
    const p = document.activeElement;
    if (!p) return;
    const z = p.closest(pe), H = z && !z.matches('[data-disabled], [aria-disabled="true"]') ? z : null;
    let N = null, m = null;
    for (const O of fl) {
      const tt = tl(O);
      if (!(!tt || tt.matches(':disabled, [data-disabled], [aria-disabled="true"]')))
        if (O.button === !0) {
          if (!p.contains(O.canvas)) continue;
          const it = wa(O);
          it && (it.key = !0);
        } else H && O.choices !== !1 && O.visible && tt.contains(H) && (!m || m.contains(tt)) && (N = O, m = tt);
    }
    if (N && H) {
      const O = H.getBoundingClientRect(), tt = wa(N, O.left + O.width / 2, O.top + O.height / 2, H);
      tt && (tt.key = !0);
    }
    se();
  };
  window.addEventListener("keydown", Mn, !0), window.addEventListener("keyup", Mn, !0), window.addEventListener(
    "focusout",
    () => {
      for (const f of Ql.values()) f.key = !1;
      se();
    },
    !0
  );
  const Va = (f) => {
    if (f.key !== " " && f.key !== "Enter") return;
    const r = f.type === "keydown";
    if (r && f.repeat) return;
    const p = document.activeElement;
    for (const [z, H] of Ce) {
      const N = r && !H.free && !!p && p.contains(z.canvas);
      N && !H.key && !H.press && (H.x = H.bodyX, H.y = 0), H.key = N;
    }
    se();
  };
  return window.addEventListener("keydown", Va, !0), window.addEventListener("keyup", Va, !0), window.addEventListener(
    "focusout",
    () => {
      for (const f of Ce.values()) f.key = !1;
      se();
    },
    !0
  ), new MutationObserver(sa).observe(document.documentElement, {
    attributes: !0,
    attributeFilter: ["class", "data-theme", "style"]
  }), new MutationObserver(sa).observe(document.body, { attributes: !0, attributeFilter: ["data-theme"], subtree: !0 }), window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", sa), window.addEventListener("resize", sa, { passive: !0 }), s.addEventListener("webglcontextlost", () => {
    Pl = !0;
    for (const f of fl)
      f.lost(), f.ctx.clearRect(0, 0, f.canvas.width, f.canvas.height);
    for (const [f, r] of Vl) {
      const p = tl(f);
      f.held = !1, p && r.moved && (p.style.translate = ""), p && r.scaled && (p.style.scale = "");
    }
    Vl.clear(), fa(), Hc = void 0;
  }), {
    add: (f) => {
      fl.add(f), ca = !0, se();
    },
    remove: (f) => {
      fl.delete(f), Ce.delete(f), Ql.delete(f), f.button === !0 && (ca = !0, se()), Re.delete(f), Zl.delete(f), f.near = void 0;
      const r = Vl.get(f);
      if (r) {
        Vl.delete(f), f.held = !1;
        const H = tl(f);
        H && r.moved && (H.style.translate = ""), H && r.scaled && (H.style.scale = "");
      }
      const p = Ut.get(f);
      p && (Ut.delete(f), kt.delete(f), clearTimeout(p.timer), o.deleteTexture(p.pic.tex), o.deleteTexture(p.was.tex), o.deleteTexture(p.next.tex));
      const z = nt.get(f);
      z && (nt.delete(f), o.deleteTexture(z.back.tex), o.deleteTexture(z.front.tex));
    },
    wake: se,
    light: (f, r) => {
      f.button === !0 || r?.press ? wa(f, void 0, void 0, void 0, r?.on, r?.press === !0 && f.button !== !0, r?.brief) : wa(f, void 0, void 0, r?.on ?? tl(f) ?? void 0, void 0, !1, r?.brief);
    },
    lit: (f) => (Ql.get(f)?.glow.x ?? 0) > 4e-3 || (Ce.get(f)?.glow.x ?? 0) > 4e-3,
    drive: (f) => (qa.add(f), Pl ? fa() : se(), () => {
      qa.delete(f);
    }),
    resolveColor: La
  };
}
let Hc;
function Qm() {
  return typeof window > "u" ? null : (Hc === void 0 && (Hc = F1()), Hc);
}
const Rm = 1.08, k1 = 1.04, Om = 0.08, W1 = 6, $1 = 0.25, Nm = /* @__PURE__ */ new WeakMap(), _m = 0.16, Cm = 0.15, Uc = { x: 24, y: 20 }, mo = { amount: 0.5, in: 30, out: 5, even: 4, back: 12 }, Lc = { after: 120, apart: 50 };
let Dm = 0, Vm = 0;
function I1(s, o) {
  const T = () => {
    const d = Math.max(Dm, Vm + Lc.after) - performance.now();
    if (d > 0) return s(window.setTimeout(T, d));
    Dm = performance.now() + Lc.apart, s(0), o();
  };
  s(window.setTimeout(T, Lc.after));
}
const or = 24, cr = 128, Zm = `
${G1}
/* Layered, so a utility class on the host (absolute, fixed) still wins over relative. */
@layer components{:where([data-glass-host]){position:relative;isolation:isolate}}
/* Unlayered on purpose: once the glass draws, it must beat the host's own fill utilities. */
/* No grey flash on a tap: the glass answers the press itself. */
[data-glass-host],[data-glass-anchor]{-webkit-tap-highlight-color:transparent}
[data-glass-host][data-glass-ready]{background:transparent!important;border-color:transparent!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
@keyframes glass-marquee{to{transform:translateX(-50%)}}
[data-glass-marquee]{animation:glass-marquee var(--glass-marquee-duration,5s) linear infinite}
/* Swapped labels and icons rise from a soft blur; a check draws itself in. */
@keyframes glass-in{from{opacity:0;filter:blur(3px);transform:translateY(4px)}}
[data-glass-in]{animation:glass-in var(--glass-swap-time,.38s) var(--glass-swap-ease,cubic-bezier(.2,.8,.2,1)) both}
/* What a button says changes letter by letter, each letter out of a blur and the dark (GlassSwap). */
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-draw{from{stroke-dashoffset:25}}
[data-glass-draw]{stroke-dasharray:25;animation:glass-draw .42s cubic-bezier(.65,0,.35,1) .12s both}
@keyframes glass-spin{to{transform:rotate(1turn)}}
[data-glass-spin]{animation:glass-spin .8s linear infinite}
[data-glass-ready] [data-glass-fallback]{visibility:hidden}
/* A hidden fallback stops moving too. Its marquee ran on unseen, on the main thread, and made the browser work out the page's layers again on every frame of anything else on the page. */
[data-glass-ready] [data-glass-fallback] [data-glass-marquee]{animation:none}
/* Reduced motion keeps what is not movement: a swap fades, a spinner breathes instead of turning. */
@keyframes glass-fade{from{opacity:0}}
@keyframes glass-breathe{50%{opacity:.35}}
@media (prefers-reduced-motion:reduce){[data-glass-marquee],[data-glass-draw]{animation:none}[data-glass-in],[data-glass-letter]{animation:glass-fade .15s ease-out both}[data-glass-spin]{animation:glass-breathe 1.6s ease-in-out infinite}}
`, fr = /* @__PURE__ */ new WeakSet();
function Bm(s) {
  const o = Qm();
  if (!o || fr.has(s)) return;
  fr.add(s);
  const T = /* @__PURE__ */ new Map();
  let d = 0;
  o.drive((M) => {
    let _ = !1;
    const V = s.querySelectorAll("[data-glass-host]");
    for (const q of s.matches("[data-glass-host]") ? [s, ...V] : V) {
      const Z = q.getBoundingClientRect(), Q = `${Z.left.toFixed(2)}|${Z.top.toFixed(2)}|${Z.width.toFixed(2)}|${Z.height.toFixed(2)}`;
      Q !== T.get(q) && (T.set(q, Q), q.dispatchEvent(new Event("glass-measure")), _ = !0);
    }
    return d = _ ? 0 : d + M, d < 0.25 && s.isConnected ? !0 : (fr.delete(s), !1);
  });
}
function P1() {
  return /* @__PURE__ */ su.jsx("style", { href: "liquid-glass", precedence: "default", children: Zm });
}
function ty({
  material: s = "clear",
  droplet: o = "none",
  tint: T = 0.6,
  blur: d = 0,
  backdrop: M,
  live: _ = !1,
  slack: V = 0,
  except: q,
  trigger: Z,
  disabled: Q = !1,
  swell: R = !0,
  pulse: g,
  pulseHold: B,
  pull: $ = !0,
  restHeight: vt,
  optics: Et
}) {
  const yt = Ma.useRef(null), Bt = Ma.useRef(o);
  Bt.current = o;
  const Ot = Math.max(0, typeof V == "number" ? V : V.x ?? 0), J = Math.max(0, typeof V == "number" ? V : V.y ?? 0), K = typeof V == "object" && !!V.fixedWidth, Ct = Ma.useRef({ tint: T, blur: d, optics: Et, restHeight: vt });
  Ct.current = { tint: T, blur: d, optics: Et, restHeight: vt };
  const nt = Ma.useRef(null);
  Ma.useEffect(() => nt.current?.(), [o, T, d, Et, vt]);
  const ft = Ma.useRef(null), st = Ma.useRef(B);
  st.current = B;
  const Ut = Ma.useRef(null), Vt = Ma.useRef(o);
  Ma.useEffect(() => {
    const bt = Vt.current;
    Vt.current = o, bt !== o && bt !== "none" && o !== "none" && Ut.current?.();
  }, [o]);
  const kt = Ma.useRef(g);
  return Ma.useEffect(() => {
    Object.is(kt.current, g) || (kt.current = g, ft.current?.());
  }, [g]), Ma.useEffect(() => {
    const bt = yt.current, W = bt?.parentElement, ae = bt?.getContext("2d"), dt = Q ? null : Qm();
    if (!bt || !W || !ae || !dt) return;
    const L = s === "clear";
    let F = 0, X = 0, rt = !1, ht = null, be = null, ve = [1, 1, 1], Ye = [
      [1, 1, 1],
      [1, 1, 1]
    ], v = null, G = 1, ct = null, gt = !1, At = 1, qt = !1, Xt = !1, ut = !1, at = !1, Hl = !1;
    const k = {
      canvas: document.createElement("canvas"),
      ctx: null,
      key: "",
      at: 0,
      stale: !0,
      /** The surface colour the picture was last filled with. */
      fill: "",
      // Where the glass and the page were when the picture was taken, and what the walk found:
      // elements pinned to the viewport, and whether everything else scrolls as one piece.
      size: "",
      lx: 0,
      ly: 0,
      sx: 0,
      sy: 0,
      pinned: [],
      /** Those of them the glass touched when the picture was taken, the only ones painted into it, and where, measured from the glass's place then. */
      painted: [],
      pins: [],
      rigid: !1,
      // A picture with room to spare (`slack`): how much each way (device px), the scale and offset
      // it was drawn at, and the part of the page it holds, measured from where the glass was.
      ex: 0,
      ey: 0,
      a: 1,
      d: 1,
      e: 0,
      f: 0,
      box: { left: 0, top: 0, right: 0, bottom: 0 },
      /** The size of the glass's canvas and the place the picture was read from, the last time it was. */
      read: "",
      /** A scroll asked for the frame being drawn: the page went by as one piece, nothing behind the glass changed. */
      scrolled: !1,
      timer: 0,
      /** The glass this one melted into when the picture was taken (COHESION): left out of it. */
      near: void 0
    }, Wl = { x: 0, v: 0 }, ne = { x: 0, v: 0 }, te = { x: 0, v: 0 }, Zt = { x: 1, v: 0 }, j = { x: 0, v: 0 };
    let ee = [];
    const $l = [], bn = (Gt, Ml, De, fe) => {
      const Ke = `${Ml.toFixed(1)}|${De.toFixed(3)}|${fe.toFixed(3)}`;
      if ($l[Gt] === Ke) return;
      $l[Gt] = Ke;
      const qe = ee[Gt].el.style;
      qe.setProperty("--glass-drop-x", `${Ml.toFixed(1)}px`), qe.setProperty("--glass-drop-size", De.toFixed(3)), qe.setProperty("--glass-drop-out", fe.toFixed(3));
    };
    let fl = 0, Il = 0, Pl = 0, Ea = 0;
    const ia = [];
    let tn = 0, sl = 0, La = 0, le = !1;
    const Me = () => {
      le = !1, at ? (ne.v += Uc.x, te.v += Uc.y) : La = _m;
    };
    let Ce = 0, jl = 0, tl = "", pn = "", du = "";
    const Xu = (Gt) => {
      tl !== Gt && (tl = Gt, Gt ? W.style.setProperty("--glass-bend", Gt) : W.style.removeProperty("--glass-bend"));
    }, rl = () => 1 + 2 * W1 / Math.max(F, 1), pe = {
      canvas: bt,
      ctx: ae,
      dirty: !0,
      visible: !1,
      // What this glass is, for the light of a press (see GLOW in engine.ts): one that swells is a
      // button and takes the flash of a press; one that holds still (a card) is a surface.
      button: R,
      // A button is pulled after the pointer that holds it (PULL); glass that holds still (a card) is not.
      pull: $ && R,
      grow: 1,
      step: (Gt, Ml) => {
        if (Ml) {
          Wl.x = ne.x = te.x = Wl.v = ne.v = te.v = 0, j.x = rt && Bt.current === "apart" ? 1 : 0, j.v = 0;
          for (const Ee of ia)
            Ee.x = j.x, Ee.v = 0;
          return tn = j.x ? 0 : 1, jl = at ? 1 : 0, sl = La = Ce = 0, le = !1, Xu(""), Zt.x = 1, pe.grow = 1, At !== 1 && (pe.dirty = !0), At = 1, !1;
        }
        const De = sl > 0;
        sl = Math.max(0, sl - Gt);
        const fe = La > 0;
        La = Math.max(0, La - Gt);
        const Ke = at || De || fe ? 1 : 0, qe = ut || R && pe.held === !0 || De, Re = qe ? Math.min(Rm, rl()) : Ke ? Math.min(k1, rl()) : 1, Zl = Pa(Wl, qe ? 1 : 0, gn.press, Gt), ca = Pa(ne, Ke, gn.hoverX, Gt), Xn = Pa(te, Ke, gn.hoverY, Gt), Sn = Pa(Zt, Re, gn.press, Gt), ll = Bt.current === "apart" && pe.visible && !ut, ml = ee.length > 0;
        let Xa = rt ? Pa(j, ll ? 1 : 0, ml ? ll ? gn.budBody : gn.budIn : ll ? gn.dropletOut : gn.dropletIn, Gt) : !1;
        Ea = ml && ll ? Ea + Gt : 0;
        for (let Ee = 0; Ee < ee.length; Ee++) {
          const pl = ll && Ea >= vn.wait + (Ee ? vn.lead + (Ee - 1) * vn.stagger : 0);
          (Pa(ia[Ee] ??= { x: 0, v: 0 }, pl ? 1 : 0, pl ? gn.budOut : gn.budIn, Gt) || ll && !pl) && (Xa = !0);
        }
        tn = _t(tn + (ll ? -1 : 1) * Gt * 12), le && (ll || j.x < Cm) && Me(), Ce = _t(Ce + ((De ? 1 : 0) - Ce) * Math.min(1, Gt * (De ? mo.in : mo.out))), !De && Ce < 4e-3 && (Ce = 0), jl = _t(jl + (Ke - jl) * Math.min(1, Gt * (Ke > jl ? mo.even : mo.back)));
        const xn = Ce * mo.amount * 2 * Om;
        Xu(Ce ? `${(1 + xn * (ne.x - jl) * X / Math.max(F, 1)).toFixed(4)} ${(1 + xn * (te.x - jl)).toFixed(4)}` : ""), pe.grow = Zt.x;
        const Tn = 1 - At > 4e-3;
        return At = Tn ? At + (1 - At) * Math.min(1, Gt * 14) : 1, Zl || ca || Xn || Sn || Xa || De || fe || le || Ce > 0 || Tn || L && _ && pe.visible;
      },
      lens: (Gt) => {
        if (Gt) {
          F = W.offsetWidth, X = W.offsetHeight;
          const C = getComputedStyle(W), et = (Tt) => Tt.endsWith("%") ? Math.min(F, X) * parseFloat(Tt) / 100 : parseFloat(Tt) || 0, lt = et(C.borderTopLeftRadius);
          ht = lt >= Math.min(F, X) / 2 - 0.5 ? null : lt;
          const xt = [lt, et(C.borderTopRightRadius), et(C.borderBottomRightRadius), et(C.borderBottomLeftRadius)];
          be = ht !== null && xt.some((Tt) => Math.abs(Tt - lt) > 0.01) ? xt : null;
          const jt = rt, Yt = Bt.current === "none" ? [] : [...W.children].filter((Tt) => Tt.hasAttribute("data-glass-drop"));
          rt = Yt.length > 0;
          const wt = Yt.length === 1 ? Yt[0].dataset.glassDrop : "", Kt = wt === "above" || wt === "beside";
          ee = Yt.length > 1 || Kt ? Yt.map((Tt) => ({ x: Tt.offsetLeft + W.clientLeft + Tt.offsetWidth / 2 - F / 2, y: Tt.offsetTop + W.clientTop + Tt.offsetHeight / 2 - X / 2, r: Tt.offsetWidth / 2, el: Tt })).sort((Tt, Nt) => Tt.x - Nt.x).slice(0, 4) : [], $l.length = 0, fl = ee.length > 1 ? Math.max(0, F / 2 - (ee[0].x - ee[0].r - Math.max(0, ee[1].x - ee[1].r - ee[0].x - ee[0].r))) : 0, Il = wt === "above" ? Math.max(0, -X / 2 - (ee[0].y - ee[0].r)) : 0, Pl = wt !== "beside" ? 0 : ee[0].x < 0 ? -Math.max(0, -F / 2 - (ee[0].x - ee[0].r)) : Math.max(0, ee[0].x + ee[0].r - F / 2), rt !== jt && dt.wake();
          const ue = dt.resolveColor(V1(W.parentElement));
          if (ve = [ue[0], ue[1], ue[2]], L) {
            const Tt = Ct.current.optics, Nt = 0.2126 * ve[0] + 0.7152 * ve[1] + 0.0722 * ve[2], pt = Tt?.tintColor || getComputedStyle(W).getPropertyValue("--glass-tint").trim() || (Nt > 0.5 ? "" : Tt?.dark?.tintColor ?? ""), re = pt ? dt.resolveColor(pt) : null, Ne = re ? [re[0], re[1], re[2]] : Nt > 0.5 ? [1, 1, 1] : [0, 0, 0], al = 0.2126 * Ne[0] + 0.7152 * Ne[1] + 0.0722 * Ne[2] > 0.5 ? "light" : "dark";
            W.dataset.glassTone !== al && (W.dataset.glassTone = al), gt = al === "dark", Ye = [Ne, Ne];
            const $e = gt ? { ...Tt, ...Tt?.dark } : Tt, zt = $e?.borderColor && ($e.borderAlpha ?? 0) > 0 ? dt.resolveColor($e.borderColor) : null;
            v = zt ? [[zt[0], zt[1], zt[2]], [zt[0], zt[1], zt[2]]] : null, G = zt ? _t(($e?.borderAlpha ?? 0) * zt[3]) : 1;
            const xe = ($e?.outlineAlpha ?? 0) > 0 ? dt.resolveColor($e?.outlineColor || "#000000") : null;
            ct = xe ? { color: [xe[0], xe[1], xe[2]], alpha: _t(($e?.outlineAlpha ?? 0) * xe[3]) } : null, At = 1, Xt = !0;
          } else {
            const Tt = "glassReady" in W.dataset, Nt = W.style.transition;
            W.style.transition = "none", Tt && delete W.dataset.glassReady;
            const pt = getComputedStyle(W), re = dt.resolveColor(pt.backgroundColor), Ne = pt.borderTopStyle === "solid" && parseFloat(pt.borderTopWidth) || 0, al = dt.resolveColor(pt.borderTopColor), $e = pt.backgroundImage !== "none" || pt.borderTopStyle !== "solid" && pt.borderTopStyle !== "none";
            Tt && (W.dataset.glassReady = "", getComputedStyle(W).backgroundColor), W.style.transition = Nt;
            const zt = Ei(ve, [re[0], re[1], re[2]], re[3]), xe = Ne > 0 && al[3] > 0.02 ? Ei(zt, [al[0], al[1], al[2]], al[3]) : null;
            qt = $e || re[3] < 0.02 && !xe;
            const da = Xt ? Ei(Ye[0], Ye[1], At) : zt, we = Xt && v ? Ei(v[0], v[1], At) : xe ?? zt, zl = Xt && (da.some((Je, Ll) => Math.abs(Je - zt[Ll]) > 4e-3) || !!v != !!xe);
            Ye = [da, zt], v = xe ? [we, xe] : null, At = zl ? 0 : 1, Xt = !0, zl && dt.wake();
          }
        }
        if (F < 2 || X < 2) return null;
        if (qt)
          return Hl && (Hl = !1, delete W.dataset.glassReady), null;
        const Ml = _t(Wl.x, -0.12, 1.15), De = Math.max(0.5, Zt.x), fe = Gl(1, Math.min(Rm, rl()), Ml) / De, Ke = X * Om / De, qe = ee.length > 0, Re = rt ? _t(j.x, 0, qe ? 1.2 : 1.06) : 0, Zl = qe ? fl * Re : X * (1 + $1) * Re, ca = Il * (1 - Re), Xn = Math.abs(Pl) * (1 - Re), Sn = Math.sign(Pl), ll = Math.max(1, Ct.current.restHeight ?? X), ml = X / 2 * fe + Ke * te.x, Xa = (F / 2 - X / 2) * fe + Ke * Gl(ne.x - te.x, ne.x * 0.5, yn(0, 0.15, Re)), xn = qe ? Math.ceil((ee[ee.length - 1].x - (F / 2 - fl)) * vn.overshoot) + 2 : 0, Tn = Math.max(F / 2 * fe + Ke * ne.x, !qe && Re > 1e-3 ? Xa + ml : 0), Ee = pe.pulled?.sx ?? 1, pl = pe.pulled?.sy ?? 1, Ya = Ee === 1 && pl === 1 ? 0 : Math.max(F, X) <= Xe.smallUntil ? Xe.smallStretchMax : Xe.stretchMax, qa = R ? Math.ceil(jm(X) / 4) + 3 : 0, El = Ct.current.optics, wl = (El?.shadow ?? 1) > 0, Oe = (R ? 34 : 34 * 0.6) * Math.max(0.05, El?.shadowSoftness ?? 1) * 1.5, gl = ((R ? 22 : 22 * 0.5) * Math.max(0, El?.shadowOffset ?? 1) * 1.6 + Oe) / go, fa = wl && (El?.shadowSoftness ?? 1) > 1 ? Math.ceil(ll * Oe / go) + 8 : 0, Ga = El?.bendMode !== "bezel" ? 0 : El.bendDepth === void 0 ? Math.min(0.3 * Math.min(F, X), 36) : _t(El.bendDepth) * Math.min(F, X) / 2, ja = Ga > 0 ? { depth: Ga, bend: (El?.refraction ?? 2) * 0.5 * Ga, zoom: El?.zoom, split: 0.2 * Math.max(0, El?.dispersion ?? 0.6), shine: El?.rimShine } : void 0, gu = ja && ja.bend < 0 ? Math.ceil(-ja.bend) + 2 : 0, se = (C) => Math.max(8, Math.ceil(Tn * (1 + C) - F / 2 + 2), qa, xn, fa, gu, Pl ? Math.ceil(Math.abs(Pl)) + 10 : 0), sa = (C) => Math.max(10, Math.ceil(ml * (1 + C) - X / 2 + 2), qa, Math.ceil(fa / 3), gu, Il ? Math.ceil(Il) + 10 : 0), Se = se(Ya), Ge = sa(Ya), vl = Math.max(wl ? Math.round(ll * Math.max(0.8, gl + 0.08) + 4) + (fa ? 8 : 0) : Ge, gu), je = Ge + (Ot > 0 || J > 0 ? (or - (Math.ceil(X) + Ge + vl) % or) % or : 0), Qa = Ya ? { x: Se - se(0), top: Ge - sa(0) } : void 0, ra = Ot > 0 && !K ? (cr - (Math.ceil(F) + 2 * Se) % cr) % cr : 0, Be = `${Se + F / 2}px ${je + X / 2}px`, Mn = Ee === 1 && pl === 1 ? "" : `${(1 / Ee).toFixed(6)} ${(1 / pl).toFixed(6)}`;
        (Mn !== pn || Mn && Be !== du) && (bt.style.transformOrigin = du = Be, bt.style.scale = pn = Mn);
        const Va = W.getBoundingClientRect(), f = _t(Wl.x), r = ll / go, p = Gl(go * 0.42, 62, f), z = ht === null ? 999 : ht * (ml / (X / 2)), H = be ? be.map((C) => C * (ml / (X / 2))) : void 0, { tint: N, blur: m, optics: O } = Ct.current, tt = Math.max(_t(O?.light ?? 1, 0, 3), 1e-4), it = X * 0.34 * pl * yn(0, 0.15, Re) * (1 - yn(0.8, 1, Re)), Mt = Math.hypot(ml * pl, Zl * fe * Ee / 2) - ml * pl, I = qe ? ee.flatMap((C, et) => {
          const lt = Math.min(ia[et]?.x ?? 0, 1 + vn.overshoot), xt = Gl(vn.seed, 1, yn(0, Math.min(1, vn.grown + et * vn.grownStep), lt)), jt = Gl(Gl(ee[0].x, C.x, _t(vn.from)), C.x, lt);
          if (bn(et, jt - C.x, xt, _t(lt)), lt <= 1e-3) return [];
          const Yt = ll * vn.softness * yn(0, 0.15, lt) * (1 - yn(0.8, 1, lt));
          return [{ x: jt, y: C.y + ca / 2, r: C.r * xt, k: Yt * (1 - 0.6 * tn) }];
        }) : void 0;
        return {
          // The canvas is placed against the padding box; the glass is measured on the border box.
          left: -Se - W.clientLeft,
          top: -je - W.clientTop,
          width: F + 2 * Se + ra,
          height: X + je + vl,
          room: Qa,
          unit: r,
          cx: Se + F / 2,
          cy: je + X / 2 - ca / 2,
          hx: ((F / 2 - Zl / 2) * fe + Ke * ne.x) * Ee + Xn / 2,
          hy: ml * pl + ca / 2,
          radius: z,
          corners: H,
          bodyX: -Zl / 2 * fe * Ee + Sn * Xn / 2,
          droplets: I,
          droplet: !qe && Re > 1e-3 ? {
            x: Xa * Ee,
            r: ml * pl,
            k: Gl(it, Math.min(it, 4 * Mt), tn)
          } : void 0,
          // Shading bands deeper than a square corner would meet in diagonal seams: the bevel
          // stays within the corner, and the bend keeps the depth it has on a pill.
          bevel: (ht === null ? p : Math.min(p, z / r * 1.2)) * Math.max(0.05, O?.bevel ?? 1),
          band: ht === null || rt ? void 0 : p * 0.35 * Math.max(0.05, O?.bendDepth ?? 1),
          shadow: 0.12 * Gl(0.55, 1, f) * Math.max(0, O?.shadow ?? 1) / tt,
          shadowSoftness: 34 * Gl(0.6, 1, f) * Math.max(0.05, O?.shadowSoftness ?? 1),
          shadowOffset: 22 * Gl(0.5, 1, f) * Math.max(0, O?.shadowOffset ?? 1),
          shadowFlush: O?.shadowFlush,
          strength: tt,
          tune: O && {
            rim: O.rim,
            rimWidth: O.rimWidth,
            fresnel: O.fresnel,
            inner: O.inner,
            reflection: O.reflection,
            caustic: O.caustic,
            mirror: O.mirror,
            bendCurve: O.bendCurve,
            bendDepth: O.bendDepth,
            saturation: O.saturation,
            frostEdge: O.frostEdge
          },
          color: Ei(Ye[0], Ye[1], At),
          border: v ? Ei(v[0], v[1], At) : void 0,
          borderAlpha: L ? G : void 0,
          borderWidth: L ? O?.borderWidth : void 0,
          outline: L && ct ? { ...ct, width: Math.max(0, O?.outlineWidth ?? 1) } : void 0,
          surface: ve,
          edgeClear: 0.2,
          cursorLight: O?.cursorLight ?? !0,
          pointerLight: !0,
          // What the rim of clear glass mirrors: the page around it. Tinted glass mirrors nothing.
          reflection: L ? {
            height: ll,
            live: _,
            paint: (C, et) => {
              const lt = W.getBoundingClientRect(), xt = { left: lt.left + (lt.width - F) / 2 - Se, top: lt.top + (lt.height - X) / 2 - je, width: F + 2 * Se + ra, height: X + je + vl };
              Y1(C, (M ? W.closest(M) : null) ?? document.body, xt, et, {
                skip: (jt) => jt === W || jt.hasAttribute("data-glass-skip") || !!q && jt.matches(q),
                onStale: el
              });
            }
          } : void 0,
          refraction: L ? {
            paint: (C) => {
              C.translate(Se, je);
              const et = j1(ve), lt = et !== k.fill;
              k.fill = et, C.fillStyle = et, C.fillRect(-Se, -je, F + 2 * Se + ra, X + je + vl);
              const xt = (M ? W.closest(M) : null) ?? document.body, jt = W.getBoundingClientRect(), Yt = jt.left + (jt.width - F) / 2, wt = jt.top + (jt.height - X) / 2, Kt = C.canvas, ue = `${Kt.width}:${Kt.height}:${Math.round(Yt * 2)}:${Math.round(wt * 2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`, Tt = performance.now();
              k.ctx || (k.ctx = k.canvas.getContext("2d"));
              const Nt = { left: Yt - Se, top: wt - je, right: Yt + F + Se, bottom: wt + X + vl }, pt = Yt - k.lx + scrollX - k.sx, re = wt - k.ly + scrollY - k.sy, Ne = k.pinned.filter((Qe) => {
                const ie = Qe.getBoundingClientRect();
                return ie.width > 0 && ie.height > 0 && ie.right > Nt.left && ie.left < Nt.right && ie.bottom > Nt.top && ie.top < Nt.bottom;
              }), al = scrollX === k.sx && scrollY === k.sy ? Ne.every((Qe) => k.painted.includes(Qe)) : k.rigid && !Ne.length && !k.pins.some((Qe) => Qe.right > pt - Se && Qe.left < pt + F + Se && Qe.bottom > re - je && Qe.top < re + X + vl), $e = !_ && al && k.size === `${Kt.width}:${Kt.height}` && Math.abs(pt) < 0.05 && Math.abs(re) < 0.05, zt = C.getTransform(), xe = ue !== k.key, da = !_ && k.ex + k.ey > 0 && al && zt.a === k.a && zt.d === k.d && pt - Se > k.box.left - 0.05 && re - je > k.box.top - 0.05 && pt + F + Se < k.box.right + 0.05 && re + X + vl < k.box.bottom + 0.05, we = k.scrolled;
              k.scrolled = !1, k.near !== pe.near && (k.near = pe.near, k.stale = !0);
              const zl = Tt - k.at > (_ ? 12 : 120), Je = $e && we, Ll = !!k.ctx && (k.stale || (da ? lt : xe && !$e || zl && !Je));
              if (clearTimeout(k.timer), k.timer = 0, k.ctx && Ll) {
                k.stale = !1, k.key = ue, k.at = Tt, k.size = `${Kt.width}:${Kt.height}`, k.lx = Yt, k.ly = wt, k.sx = scrollX, k.sy = scrollY;
                const Qe = _ ? 0 : Ot, ie = _ ? 0 : J, Rl = Math.round(Qe * zt.a), ln = Math.round(ie * zt.d);
                k.ex = Rl, k.ey = ln, k.a = zt.a, k.d = zt.d, k.e = zt.e, k.f = zt.f, k.box = { left: -Se - Qe, top: -je - ie, right: F + Se + Qe, bottom: X + vl + ie };
                const Ka = { left: Nt.left - Qe, top: Nt.top - ie, right: Nt.right + Qe, bottom: Nt.bottom + ie };
                (k.canvas.width !== Kt.width + 2 * Rl || k.canvas.height !== Kt.height + 2 * ln) && (k.canvas.width = Kt.width + 2 * Rl, k.canvas.height = Kt.height + 2 * ln);
                const Ol = k.ctx;
                Ol.setTransform(1, 0, 0, 1, 0, 0), Ol.clearRect(0, 0, k.canvas.width, k.canvas.height), Ol.setTransform(zt.a, zt.b, zt.c, zt.d, zt.e + Rl, zt.f + ln);
                const Aa = { pinned: [], touched: !1, loose: !1 };
                Gm(Ol, xt, {
                  origin: { left: Yt, top: wt },
                  region: Ka,
                  // (What is pinned to the viewport is pictured where the glass itself is, not in the room around it.)
                  pinnedIn: Nt,
                  skip: (ta) => ta === W || ta.hasAttribute("data-glass-skip") || !!pe.near?.includes(ta) || !!q && ta.matches(q),
                  onStale: () => {
                    k.stale = !0, pe.dirty = !0, dt.wake();
                  },
                  found: Aa
                }), k.pinned = Aa.pinned, k.rigid = !Aa.loose, k.painted = [], k.pins = [];
                for (const ta of Aa.touched ? Aa.pinned : []) {
                  const Ve = ta.getBoundingClientRect();
                  Ve.width > 0 && Ve.height > 0 && Ve.right > Nt.left && Ve.left < Nt.right && Ve.bottom > Nt.top && Ve.top < Nt.bottom && (k.painted.push(ta), k.pins.push({ left: Ve.left - Yt, top: Ve.top - wt, right: Ve.right - Yt, bottom: Ve.bottom - wt }));
                }
              }
              C.save(), C.setTransform(1, 0, 0, 1, 0, 0);
              const Za = da && !Ll, Xl = Za ? -Math.round(k.ex + k.a * pt + k.e - zt.e) : -k.ex, za = Za ? -Math.round(k.ey + k.d * re + k.f - zt.f) : -k.ey;
              C.drawImage(k.canvas, Xl, za), C.restore(), (Za ? !$e || !we && Tt - k.at > Lc.after : Je && zl && !Ll) && I1(
                (Qe) => k.timer = Qe,
                () => {
                  k.stale = !0, pe.repaint = !0, dt.wake();
                }
              );
              const Ue = `${Kt.width}:${Kt.height}:${Xl}:${za}`, Al = Ue !== k.read;
              return k.read = Ue, Za && Al && (Vm = Tt), Ll || lt || Al;
            },
            refract: Gl(44, 37, f) * Math.max(0, O?.refraction ?? 1),
            magnify: Math.max(0, O?.magnify ?? 0),
            dispersion: Math.max(0, O?.dispersion ?? 0.12),
            blurCenter: Math.max(0, O?.clearBlur ?? 0.35),
            blurEdge: Math.max(0, O?.clearBlurEdge ?? 2.2),
            frost: _t(gt ? O?.dark?.tint ?? N : N),
            blur: m,
            blurMix: O?.frostMix,
            radial: O?.bendMode === "radial" ? 0.065 * Math.max(0, O?.refraction ?? 1) : void 0,
            bezel: ja
          } : void 0,
          screenX: Va.left + Va.width / 2,
          screenY: Va.top + Va.height / 2,
          // The host's scale on screen (its own and its ancestors'), without a pull's stretch, which the canvas undoes.
          scale: Va.width / Math.max(F * Ee, 1e-3)
        };
      },
      drawn: () => {
        Hl || (Hl = !0, W.dataset.glassReady = "");
      },
      lost: () => {
        delete W.dataset.glassReady, pe.grow = 1;
      }
    }, Ql = () => W.matches(":disabled, [aria-disabled='true']"), el = () => {
      pe.dirty = !0, dt.wake();
    };
    nt.current = el, Ut.current = () => {
      !R || W.matches(":disabled") || (rt && Bt.current === "merged" && j.x >= Cm ? le = !0 : Me(), el());
    }, ft.current = () => {
      !R || W.matches(":disabled") || (at && (ne.v += Uc.x, te.v += Uc.y), sl = Math.max(0, st.current ?? _m), dt.light(pe), el());
    }, Nm.set(W, () => {
      dt.light(pe), el();
    });
    const wa = () => Nm.delete(W), Yu = () => {
      !R || Ql() || (ut = !0, dt.wake());
    }, en = () => {
      ut = !1, dt.wake();
    }, Vl = (Gt) => {
      !R || Gt.pointerType !== "mouse" || Ql() || (at = !0, el());
    }, hu = () => {
      ut = !1, at = !1, el();
    }, We = (Z ? W.closest(Z) : null) ?? W;
    We !== W && (pe.pressArea = We), We.addEventListener("pointerdown", Yu), We.addEventListener("pointerup", en), We.addEventListener("pointercancel", en), We.addEventListener("pointerenter", Vl), We.addEventListener("pointerleave", hu);
    const dl = new IntersectionObserver(([Gt]) => {
      pe.visible = Gt.isIntersecting, el();
    });
    dl.observe(W);
    const oa = new ResizeObserver(el);
    oa.observe(W), W.addEventListener("glass-measure", el);
    const hl = new MutationObserver(el);
    hl.observe(W, {
      childList: !0,
      attributes: !0,
      attributeFilter: ["class", "disabled", "aria-pressed", "aria-checked", "aria-selected", "aria-expanded", "data-state"]
    });
    const mu = (Gt) => {
      const Ml = Gt.target instanceof Element ? Gt.target : null;
      if (!Ml) k.scrolled = !0;
      else if (Ml.contains(W)) k.stale = !0;
      else {
        const De = Ml.getBoundingClientRect(), fe = bt.getBoundingClientRect();
        if (!(De.right > fe.left && De.left < fe.right && De.bottom > fe.top && De.top < fe.bottom)) return;
      }
      pe.repaint = !0, dt.wake();
    };
    return L && addEventListener("scroll", mu, { passive: !0, capture: !0 }), dt.add(pe), () => {
      dt.remove(pe), clearTimeout(k.timer), ae.clearRect(0, 0, bt.width, bt.height), dl.disconnect(), oa.disconnect(), W.removeEventListener("glass-measure", el), hl.disconnect(), removeEventListener("scroll", mu, { capture: !0 }), We.removeEventListener("pointerdown", Yu), We.removeEventListener("pointerup", en), We.removeEventListener("pointercancel", en), We.removeEventListener("pointerenter", Vl), We.removeEventListener("pointerleave", hu), delete W.dataset.glassReady, delete W.dataset.glassTone, W.style.removeProperty("--glass-bend");
      for (const Gt of ee) for (const Ml of ["--glass-drop-x", "--glass-drop-size", "--glass-drop-out"]) Gt.el.style.removeProperty(Ml);
      bt.style.scale = "", nt.current = null, ft.current = null, Ut.current = null, wa();
    };
  }, [s, M, _, Ot, J, K, q, Z, Q, R, $]), /* @__PURE__ */ su.jsxs(su.Fragment, { children: [
    /* @__PURE__ */ su.jsx(P1, {}),
    /* @__PURE__ */ su.jsx(
      "canvas",
      {
        ref: yt,
        "aria-hidden": !0,
        style: { position: "absolute", zIndex: -1, maxWidth: "none", pointerEvents: "none", width: 0, height: 0 }
      }
    )
  ] });
}
const ey = [
  { sel: ".wreck-btn", material: "tinted" },
  { sel: ".ask-fab", material: "tinted" },
  { sel: ".top .nav .cta", material: "tinted" },
  { sel: ".btn.solid, .btn.sunny", material: "tinted" },
  { sel: ".btn:not(.solid):not(.sunny)", material: "clear", blur: 2, tint: 0.5 }
];
function sr() {
  if (document.documentElement.dataset.glass) return;
  document.documentElement.dataset.glass = "1";
  const s = document.createElement("style");
  s.id = "liquid-glass", s.textContent = Zm + `
[data-glass-host][data-glass-ready]{transition:transform .2s}
`, document.head.appendChild(s);
  const o = [], T = /* @__PURE__ */ new Set();
  for (const M of ey)
    document.querySelectorAll(M.sel).forEach((_) => {
      T.has(_) || (T.add(_), _.setAttribute("data-glass-host", ""), o.push({ el: _, pick: M }));
    });
  if (!o.length) return;
  for (const { el: M } of o)
    M.addEventListener("transitionrun", () => Bm(M)), requestAnimationFrame(() => Bm(M));
  const d = document.createElement("div");
  d.hidden = !0, document.body.appendChild(d), T1.createRoot(d).render(
    /* @__PURE__ */ su.jsx(su.Fragment, { children: o.map(
      ({ el: M, pick: _ }, V) => M1.createPortal(/* @__PURE__ */ su.jsx(ty, { material: _.material, blur: _.blur ?? 0, tint: _.tint ?? 0.6 }), M, `g${V}`)
    ) })
  );
}
function Um() {
  const s = document.documentElement, o = document.getElementById("boot");
  s.classList.contains("intro") || o && !o.hidden ? (addEventListener("introdone", () => setTimeout(sr, 1300), { once: !0 }), s.classList.contains("intro") || setTimeout(sr, 1600)) : sr();
}
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", Um, { once: !0 }) : Um();
