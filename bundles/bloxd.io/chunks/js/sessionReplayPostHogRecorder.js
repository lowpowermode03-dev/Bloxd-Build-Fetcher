export const id = 72;
export const ids = [72];
export const modules = {
  42929: () => {
    ! function() {
      function tt(rt) {
        return (tt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
          return typeof tt
        } : function(tt) {
          return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
        })(rt)
      }

      function rt(rt, Bt, kt) {
        return (Bt = function(rt) {
          var Bt = function(rt) {
            if ("object" != tt(rt) || !rt) return rt;
            var Bt = rt[Symbol.toPrimitive];
            if (void 0 !== Bt) {
              var kt = Bt.call(rt, "string");
              if ("object" != tt(kt)) return kt;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(rt)
          }(rt);
          return "symbol" == tt(Bt) ? Bt : Bt + ""
        }(Bt)) in rt ? Object.defineProperty(rt, Bt, {
          value: kt,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : rt[Bt] = kt, rt
      }

      function Bt(tt, rt) {
        var Bt = Object.keys(tt);
        if (Object.getOwnPropertySymbols) {
          var kt = Object.getOwnPropertySymbols(tt);
          rt && (kt = kt.filter((function(rt) {
            return Object.getOwnPropertyDescriptor(tt, rt).enumerable
          }))), Bt.push.apply(Bt, kt)
        }
        return Bt
      }

      function kt(tt) {
        for (var kt = 1; arguments.length > kt; kt++) {
          var St = null != arguments[kt] ? arguments[kt] : {};
          kt % 2 ? Bt(Object(St), !0).forEach((function(Bt) {
            rt(tt, Bt, St[Bt])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(St)) : Bt(Object(St)).forEach((function(rt) {
            Object.defineProperty(tt, rt, Object.getOwnPropertyDescriptor(St, rt))
          }))
        }
        return tt
      }

      function St(tt, rt, Bt, kt, St, Nt, gt) {
        try {
          var Lt = tt[Nt](gt),
            Yt = Lt.value
        } catch (tt) {
          return void Bt(tt)
        }
        Lt.done ? rt(Yt) : Promise.resolve(Yt).then(kt, St)
      }

      function Nt(tt) {
        return function() {
          var rt = this,
            Bt = arguments;
          return new Promise((function(kt, Nt) {
            var gt = tt.apply(rt, Bt);

            function Lt(tt) {
              St(gt, kt, Nt, Lt, Yt, "next", tt)
            }

            function Yt(tt) {
              St(gt, kt, Nt, Lt, Yt, "throw", tt)
            }
            Lt(void 0)
          }))
        }
      }
      const gt = ["type"];
      var Lt = function(tt) {
          return tt[tt.DomContentLoaded = 0] = "DomContentLoaded", tt[tt.Load = 1] = "Load", tt[tt.FullSnapshot = 2] = "FullSnapshot", tt[tt.IncrementalSnapshot = 3] = "IncrementalSnapshot", tt[tt.Meta = 4] = "Meta", tt[tt.Custom = 5] = "Custom", tt[tt.Plugin = 6] = "Plugin", tt
        }({}),
        Yt = function(tt) {
          return tt[tt.Mutation = 0] = "Mutation", tt[tt.MouseMove = 1] = "MouseMove", tt[tt.MouseInteraction = 2] = "MouseInteraction", tt[tt.Scroll = 3] = "Scroll", tt[tt.ViewportResize = 4] = "ViewportResize", tt[tt.Input = 5] = "Input", tt[tt.TouchMove = 6] = "TouchMove", tt[tt.MediaInteraction = 7] = "MediaInteraction", tt[tt.StyleSheetRule = 8] = "StyleSheetRule", tt[tt.CanvasMutation = 9] = "CanvasMutation", tt[tt.Font = 10] = "Font", tt[tt.Log = 11] = "Log", tt[tt.Drag = 12] = "Drag", tt[tt.StyleDeclaration = 13] = "StyleDeclaration", tt[tt.Selection = 14] = "Selection", tt[tt.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", tt[tt.CustomElement = 16] = "CustomElement", tt
        }({}),
        Dt = function(tt) {
          return tt[tt.MouseUp = 0] = "MouseUp", tt[tt.MouseDown = 1] = "MouseDown", tt[tt.Click = 2] = "Click", tt[tt.ContextMenu = 3] = "ContextMenu", tt[tt.DblClick = 4] = "DblClick", tt[tt.Focus = 5] = "Focus", tt[tt.Blur = 6] = "Blur", tt[tt.TouchStart = 7] = "TouchStart", tt[tt.TouchMove_Departed = 8] = "TouchMove_Departed", tt[tt.TouchEnd = 9] = "TouchEnd", tt[tt.TouchCancel = 10] = "TouchCancel", tt
        }({}),
        dt = function(tt) {
          return tt[tt.Mouse = 0] = "Mouse", tt[tt.Pen = 1] = "Pen", tt[tt.Touch = 2] = "Touch", tt
        }({}),
        xt = function(tt) {
          return tt[tt["2D"] = 0] = "2D", tt[tt.WebGL = 1] = "WebGL", tt[tt.WebGL2 = 2] = "WebGL2", tt
        }({}),
        nt = function(tt) {
          return tt[tt.Play = 0] = "Play", tt[tt.Pause = 1] = "Pause", tt[tt.Seeked = 2] = "Seeked", tt[tt.VolumeChange = 3] = "VolumeChange", tt[tt.RateChange = 4] = "RateChange", tt
        }({}),
        Ut = function(tt) {
          return tt[tt.Document = 0] = "Document", tt[tt.DocumentType = 1] = "DocumentType", tt[tt.Element = 2] = "Element", tt[tt.Text = 3] = "Text", tt[tt.CDATA = 4] = "CDATA", tt[tt.Comment = 5] = "Comment", tt
        }({});

      function Mt(tt, rt) {
        return -1 !== tt.indexOf(rt)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var it = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${it.source}`, "i"), new RegExp(it.source, "gi"), "0".repeat(32), "0".repeat(16);
      var Wt = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        ft = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        Kt = {};

      function Zt(tt) {
        if (Kt[tt]) return Kt[tt];
        const rt = function(tt) {
            var rt, Bt;
            const kt = null === (rt = globalThis) || void 0 === rt || null === (rt = rt.Zone) || void 0 === rt || null === (Bt = rt.__symbol__) || void 0 === Bt ? void 0 : Bt.call(rt, tt);
            return kt && globalThis[kt] ? globalThis[kt] : void 0
          }(tt) || globalThis[tt],
          Bt = rt.prototype,
          kt = tt in Wt ? Wt[tt] : void 0,
          St = Boolean(kt && kt.every((tt => {
            var rt;
            return Boolean(null === (rt = Object.getOwnPropertyDescriptor(Bt, tt)) || void 0 === rt || null === (rt = rt.get) || void 0 === rt ? void 0 : rt.toString().includes("[native code]"))
          }))),
          Nt = tt in ft ? ft[tt] : void 0,
          gt = Boolean(Nt && Nt.every((tt => {
            var rt;
            return "function" == typeof Bt[tt] && (null === (rt = Bt[tt]) || void 0 === rt ? void 0 : rt.toString().includes("[native code]"))
          })));
        if (St && gt) return Kt[tt] = rt.prototype, rt.prototype;
        const Lt = document.createElement("iframe");
        Lt.style.display = "none";
        let Yt = !1;
        try {
          document.body.appendChild(Lt);
          const kt = Lt.contentWindow;
          if (!kt) return rt.prototype;
          const St = kt[tt].prototype;
          return St ? (Mt(Dt = navigator.userAgent, "AppleWebKit") && !Mt(Dt, "Chrome") && (Lt.classList.add("rr-block", "ph-no-capture"), Lt.setAttribute("__rrwebUntaintedPrototype", tt), Yt = !0), Kt[tt] = St) : Bt
        } catch (tt) {
          return Bt
        } finally {
          !Yt && Lt.parentNode && document.body.removeChild(Lt)
        }
        var Dt
      }
      var Xt = Object.create(null);

      function Qt(tt, rt, Bt) {
        var kt;
        const St = Xt[tt],
          Nt = St[Bt];
        if (Nt) return Nt.call(rt);
        const gt = Zt(tt),
          Lt = null === (kt = Object.getOwnPropertyDescriptor(gt, Bt)) || void 0 === kt ? void 0 : kt.get;
        return Lt ? (St[Bt] = Lt, Lt.call(rt)) : rt[Bt]
      }
      Xt.Node = Object.create(null), Xt.ShadowRoot = Object.create(null), Xt.MutationObserver = Object.create(null), Xt.Element = Object.create(null);
      var wt, ht = {};

      function Ot(tt, rt, Bt) {
        const kt = `${tt}.${String(Bt)}`;
        if (ht[kt]) return ht[kt].bind(rt);
        const St = Zt(tt)[Bt];
        return "function" != typeof St ? rt[Bt] : (ht[kt] = St, St.bind(rt))
      }

      function jt() {
        return Zt("MutationObserver").constructor
      }

      function Pt(tt, rt, Bt) {
        try {
          if (!(rt in tt)) return () => {};
          const kt = tt[rt],
            St = {
              next: kt
            },
            Nt = Bt((function() {
              for (var tt = arguments.length, rt = new Array(tt), Bt = 0; Bt < tt; Bt++) rt[Bt] = arguments[Bt];
              return St.next.apply(this, rt)
            }));
          return "function" == typeof Nt && (Nt.prototype = Nt.prototype || {}, Object.defineProperties(Nt, {
            __rrweb_original__: {
              enumerable: !1,
              value: kt
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: St
            }
          })), tt[rt] = Nt, () => {
            if (tt[rt] === Nt) return void(tt[rt] = St.next);
            const Bt = tt => {
              var rt;
              return "function" == typeof tt ? null !== (rt = tt.__rrweb_layer__) && void 0 !== rt ? rt : tt.__posthog_layer__ : void 0
            };
            let kt = tt[rt],
              gt = Bt(kt);
            for (; gt;) {
              if (gt.next === Nt) return void(gt.next = St.next);
              kt = gt.next, gt = Bt(kt)
            }
          }
        } catch (tt) {
          return () => {}
        }
      }
      var ct = {
        childNodes: tt => Qt("Node", tt, "childNodes"),
        parentNode: tt => Qt("Node", tt, "parentNode"),
        parentElement: tt => Qt("Node", tt, "parentElement"),
        textContent: tt => Qt("Node", tt, "textContent"),
        isConnected(tt) {
          if (void 0 === wt) {
            var rt;
            const tt = null === (rt = Object.getOwnPropertyDescriptor(Zt("Node"), "isConnected")) || void 0 === rt ? void 0 : rt.get;
            wt = (null == tt ? void 0 : tt.toString().includes("[native code]")) ? tt : null
          }
          return null == wt ? void 0 : wt.call(tt)
        },
        contains: (tt, rt) => Ot("Node", tt, "contains")(rt),
        getRootNode: tt => Ot("Node", tt, "getRootNode")(),
        host: tt => tt && "host" in tt ? Qt("ShadowRoot", tt, "host") : null,
        styleSheets: tt => tt.styleSheets,
        shadowRoot: tt => tt && "shadowRoot" in tt ? Qt("Element", tt, "shadowRoot") : null,
        querySelector: (tt, rt) => Ot("Element", tt, "querySelector")(rt),
        querySelectorAll: (tt, rt) => Ot("Element", tt, "querySelectorAll")(rt),
        mutationObserver: jt,
        patch: Pt
      };

      function bt() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (tt) {}
        return Date.now()
      }
      var mt = 0,
        yt = 0;

      function Ft() {
        mt += 1
      }

      function pt() {
        return mt
      }

      function st(tt, rt) {
        return (rt !== mt || tt > 6e4) && (yt += 1, !0)
      }
      var Ct = 0,
        Vt = 0,
        Tt = 0,
        ut = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        Jt = null,
        At = null,
        qt = [],
        zt = 0,
        lt = 0,
        ot = {
          slowestBatchMs: 0
        },
        et = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function Ht(tt) {
        var rt;
        (Ct += 1) > 1 || (ut = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, qt = [], zt = 0, At = (rt = tt) && rt > 0 ? rt : null, Vt = bt(), Tt = mt)
      }

      function vt() {
        return 0 === Ct ? Jt || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (Ct -= 1) > 0 ? ut : (ut.durationMs = bt() - Vt, ut.deferredStylesheetCount = zt, et.deferredCount += zt, At = null, st(ut.durationMs, Tt) ? ut : Jt = ut)
      }

      function It(tt, rt, Bt) {
        let kt = tt.length;
        if (Bt >= 32) return kt;
        for (let St = 0; tt.length > St; St++) {
          const Nt = tt[St];
          try {
            const tt = Nt.cssRules;
            if (tt && tt.length) kt += It(tt, rt, Bt + 1);
            else if (rt && Nt.styleSheet) {
              const tt = Nt.styleSheet;
              if (!rt.has(tt)) {
                rt.add(tt);
                const St = tt.rules || tt.cssRules;
                St && (kt += It(St, rt, Bt + 1))
              }
            }
          } catch (tt) {}
        }
        return kt
      }

      function Gt(tt) {
        if (0 === Ct) return;
        const rt = It(tt, null, 0);
        ut.cssRuleCount += rt, lt > 0 && (ut.nonDeferrableCssRuleCount += rt)
      }

      function Rt(tt) {
        lt += 1;
        try {
          return tt()
        } finally {
          lt -= 1
        }
      }

      function Et(tt) {
        Ct > 0 && (ut.stylesheetMs += tt)
      }

      function tr(tt) {
        if (0 === Ct || null === At) return !1;
        const rt = ut.cssRuleCount - ut.nonDeferrableCssRuleCount;
        return rt >= At || rt + function(tt) {
          try {
            const rt = tt && (tt.rules || tt.cssRules);
            if (!rt) return 0;
            const Bt = new WeakSet;
            return Bt.add(tt), It(rt, Bt, 0)
          } catch (tt) {
            return 0
          }
        }(tt) > At
      }

      function rr() {
        const tt = qt;
        return qt = [], tt
      }

      function Br() {
        et.failedCount += 1
      }

      function kr(tt) {
        tt > 0 && (et.abandonedCount += tt)
      }

      function Sr(tt) {
        return Sr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
          return typeof tt
        } : function(tt) {
          return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
        }, Sr(tt)
      }

      function Nr(tt, rt, Bt) {
        return (rt = function(tt) {
          var rt = function(tt) {
            if ("object" != Sr(tt) || !tt) return tt;
            var rt = tt[Symbol.toPrimitive];
            if (void 0 !== rt) {
              var Bt = rt.call(tt, "string");
              if ("object" != Sr(Bt)) return Bt;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(tt)
          }(tt);
          return "symbol" == Sr(rt) ? rt : rt + ""
        }(rt)) in tt ? Object.defineProperty(tt, rt, {
          value: Bt,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : tt[rt] = Bt, tt
      }

      function gr(tt) {
        return tt.nodeType === tt.ELEMENT_NODE
      }

      function Lr(tt) {
        const rt = tt && "host" in tt && "mode" in tt && ct.host(tt) || null;
        return Boolean(rt && "shadowRoot" in rt && ct.shadowRoot(rt) === tt)
      }

      function Yr(tt) {
        return "[object ShadowRoot]" === {}.toString.call(tt)
      }

      function Dr(tt) {
        return tt.includes(" background-clip: text;") && !tt.includes(" -webkit-background-clip: text;") && (tt = tt.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), tt
      }

      function dr(tt) {
        const {
          cssText: rt
        } = tt;
        if (3 > rt.split('"').length) return rt;
        const Bt = ["@import", `url(${JSON.stringify(tt.href)})`];
        return "" === tt.layerName ? Bt.push("layer") : tt.layerName && Bt.push(`layer(${tt.layerName})`), tt.supportsText && Bt.push(`supports(${tt.supportsText})`), tt.media.length && Bt.push(tt.media.mediaText), Bt.join(" ") + ";"
      }
      var xr = 0;

      function nr(tt) {
        const rt = 0 === xr,
          Bt = rt ? bt() : 0;
        xr += 1;
        try {
          const rt = tt.rules || tt.cssRules;
          if (!rt) return null;
          Gt(rt);
          let Bt = tt.href;
          return !Bt && tt.ownerNode && (Bt = tt.ownerNode.baseURI), Dr(Array.from(rt, (tt => Ur(tt, Bt))).join(""))
        } catch (tt) {
          return null
        } finally {
          xr -= 1, rt && Et(bt() - Bt)
        }
      }

      function Ur(tt, rt) {
        if (ir(tt)) {
          let rt;
          try {
            rt = nr(tt.styleSheet) || dr(tt)
          } catch (Bt) {
            rt = tt.cssText
          }
          try {
            var Bt;
            if (rt && (null === (Bt = tt.styleSheet) || void 0 === Bt ? void 0 : Bt.href)) return yr(rt, tt.styleSheet.href)
          } catch (tt) {}
          return rt
        } {
          let Bt = tt.cssText;
          return Wr(tt) && tt.selectorText.includes(":") && (Bt = Mr(Bt)), rt ? yr(Bt, rt) : Bt
        }
      }

      function Mr(tt) {
        return tt.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function ir(tt) {
        return "styleSheet" in tt
      }

      function Wr(tt) {
        return "selectorText" in tt
      }
      var fr = /^-?[A-Za-z_][\w-]*$/,
        Kr = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
      var Zr = class {
        constructor() {
          Nr(this, "idNodeMap", new Map), Nr(this, "nodeMetaMap", new WeakMap)
        }
        getId(tt) {
          var rt, Bt;
          return tt && null !== (rt = null === (Bt = this.getMeta(tt)) || void 0 === Bt ? void 0 : Bt.id) && void 0 !== rt ? rt : -1
        }
        getNode(tt) {
          return this.idNodeMap.get(tt) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(tt) {
          return this.nodeMetaMap.get(tt) || null
        }
        removeNodeFromMap(tt) {
          const rt = this.getId(tt);
          if (this.idNodeMap.delete(rt), tt.childNodes && tt.childNodes.forEach((tt => this.removeNodeFromMap(tt))), gr(tt)) {
            const rt = ct.shadowRoot(tt);
            rt && this.removeNodeFromMap(rt), "IFRAME" === tt.nodeName && tt.contentDocument && this.removeNodeFromMap(tt.contentDocument)
          }
        }
        has(tt) {
          return this.idNodeMap.has(tt)
        }
        hasNode(tt) {
          return this.nodeMetaMap.has(tt)
        }
        add(tt, rt) {
          this.idNodeMap.set(rt.id, tt), this.nodeMetaMap.set(tt, rt)
        }
        replace(tt, rt) {
          const Bt = this.getNode(tt);
          if (Bt) {
            const tt = this.nodeMetaMap.get(Bt);
            tt && this.nodeMetaMap.set(rt, tt)
          }
          this.idNodeMap.set(tt, rt)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function Xr(tt) {
        let {
          element: rt,
          maskInputOptions: Bt,
          tagName: kt,
          type: St,
          value: Nt,
          maskInputFn: gt
        } = tt, Lt = Nt || "";
        const Yt = St && Qr(St);
        return (Bt[kt.toLowerCase()] || Yt && Bt[Yt]) && (Lt = gt ? gt(Lt, rt) : "*".repeat(Lt.length)), Lt
      }

      function Qr(tt) {
        return tt.toLowerCase()
      }
      var wr = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function hr(tt) {
        let {
          element: rt,
          name: Bt,
          value: kt,
          maskAllElementAttributes: St,
          maskAttributeFn: Nt,
          isGenerated: gt = !1
        } = tt;
        return kt ? St ? gt && wr.has(Qr(Bt)) ? kt : "*".repeat(kt.length) : Nt ? Nt(Bt, kt, rt) : kt : kt
      }
      var Or = "__rrweb_original__";

      function jr(tt) {
        try {
          const rt = tt.type;
          return tt.hasAttribute("data-rr-is-password") ? "password" : rt ? Qr(rt) : null
        } catch (tt) {
          return null
        }
      }
      var Pr = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        cr = /^(?:[a-z+]+:)?\/\//i,
        br = /^www\..*/i,
        mr = /^(data:)([^,]*),(.*)/i;

      function yr(tt, rt) {
        return (tt || "").replace(Pr, ((tt, Bt, kt, St, Nt, gt) => {
          const Lt = kt || Nt || gt,
            Yt = Bt || St || "";
          if (!Lt) return tt;
          if (cr.test(Lt) || br.test(Lt)) return `url(${Yt}${Lt}${Yt})`;
          if (mr.test(Lt)) return `url(${Yt}${Lt}${Yt})`;
          if ("/" === Lt[0]) return `url(${Yt}${function(tt){let rt="";return rt=tt.indexOf("//")>-1?tt.split("/").slice(0,3).join("/"):tt.split("/")[0],rt=rt.split("?")[0],rt}(rt)+Lt}${Yt})`;
          const Dt = rt.split("/"),
            dt = Lt.split("/");
          Dt.pop();
          for (const rt of dt) "." !== rt && (".." === rt ? Dt.pop() : Dt.push(rt));
          return `url(${Yt}${Dt.join("/")}${Yt})`
        }))
      }
      var Fr, pr, ar = new Map,
        sr = 1,
        Cr = new RegExp("[^a-z0-9-_:]");

      function Vr() {
        return sr++
      }
      var Tr = !1,
        ur = /^[^ \t\n\r\u000c]+/,
        Jr = /^[, \t\n\r\u000c]+/,
        Ar = new WeakMap;

      function qr(tt, rt) {
        return rt && "" !== rt.trim() ? zr(tt, rt) : rt
      }

      function zr(tt, rt) {
        let Bt = Ar.get(tt);
        if (Bt || (Bt = tt.createElement("a"), Ar.set(tt, Bt)), rt) {
          if (rt.startsWith("blob:") || rt.startsWith("data:")) return rt
        } else rt = "";
        return Bt.setAttribute("href", rt), Bt.href
      }

      function lr(tt, rt) {
        return (null == rt ? void 0 : rt.maxBase64ImageLength) ? function(tt, rt) {
          return rt && tt.length > rt ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : tt
        }(tt, rt.maxBase64ImageLength) : tt
      }

      function or(tt, rt, Bt, kt, St, Nt) {
        if (!kt) return kt;
        if ("src" === Bt || "href" === Bt && ("use" !== rt || "#" !== kt[0])) {
          if ("link" === rt && St) {
            var gt;
            const tt = null === (gt = St.sheet) || void 0 === gt ? void 0 : gt.href;
            if (tt) return tt
          }
          const Bt = qr(tt, kt);
          if (Bt.startsWith("data:")) {
            if ("img" === rt && St) {
              let tt = Bt;
              return ((null == Nt ? void 0 : Nt.type) || void 0 !== (null == Nt ? void 0 : Nt.quality)) && (tt = function(tt, rt, Bt, kt) {
                if (1e5 > rt.length) return rt;
                if (!tt.complete || 0 === tt.naturalWidth) return rt;
                if (tt.naturalWidth > 4096 || tt.naturalHeight > 4096) return rt;
                const St = ar.get(rt);
                if (St && St.type === Bt && St.quality === kt) return St.result;
                try {
                  const St = document.createElement("canvas");
                  St.width = tt.naturalWidth, St.height = tt.naturalHeight;
                  const Nt = St.getContext("2d");
                  if (!Nt) return rt;
                  Nt.drawImage(tt, 0, 0);
                  const gt = St.toDataURL(Bt || "image/webp", null != kt ? kt : .4),
                    Lt = rt.length > gt.length ? gt : rt;
                  if (ar.size >= 10) {
                    const tt = ar.keys().next().value;
                    void 0 !== tt && ar.delete(tt)
                  }
                  return ar.set(rt, {
                    type: Bt,
                    quality: kt,
                    result: Lt
                  }), Lt
                } catch (tt) {
                  return rt
                }
              }(St, Bt, Nt.type, Nt.quality)), lr(tt, Nt)
            }
            if ("image" === rt) return lr(Bt, Nt)
          }
          return Bt
        }
        if ("xlink:href" === Bt && "#" !== kt[0]) {
          const Bt = qr(tt, kt);
          return "image" === rt && Bt.startsWith("data:") ? lr(Bt, Nt) : Bt
        }
        return "background" !== Bt || "table" !== rt && "td" !== rt && "th" !== rt ? "srcset" === Bt ? function(tt, rt) {
          if ("" === rt.trim()) return rt;
          let Bt = 0;

          function kt(tt) {
            let kt;
            const St = tt.exec(rt.substring(Bt));
            return St ? (kt = St[0], Bt += kt.length, kt) : ""
          }
          const St = [];
          for (; kt(Jr), rt.length > Bt;) {
            let Nt = kt(ur);
            if ("," === Nt.slice(-1)) Nt = qr(tt, Nt.substring(0, Nt.length - 1)), St.push(Nt);
            else {
              let kt = "";
              Nt = qr(tt, Nt);
              let gt = !1;
              for (;;) {
                const tt = rt.charAt(Bt);
                if ("" === tt) {
                  St.push((Nt + kt).trim());
                  break
                }
                if (gt) ")" === tt && (gt = !1);
                else {
                  if ("," === tt) {
                    Bt += 1, St.push((Nt + kt).trim());
                    break
                  }
                  "(" === tt && (gt = !0)
                }
                kt += tt, Bt += 1
              }
            }
          }
          return St.join(", ")
        }(tt, kt) : "style" === Bt ? yr(kt, zr(tt)) : "object" === rt && "data" === Bt ? qr(tt, kt) : kt : qr(tt, kt)
      }

      function er(tt, rt, Bt) {
        return ("video" === tt || "audio" === tt) && "autoplay" === Qr(rt)
      }

      function Hr(tt) {
        return "string" == typeof tt && Qr(tt).split(/\s+/).includes("stylesheet")
      }

      function vr(tt, rt, Bt) {
        if (!tt) return !1;
        if (tt.nodeType !== tt.ELEMENT_NODE) return !!Bt && vr(ct.parentNode(tt), rt, Bt);
        for (let kt = tt.classList.length; kt--;)
          if (rt.test(tt.classList[kt])) return !0;
        return !!Bt && vr(ct.parentNode(tt), rt, Bt)
      }

      function Ir(tt, rt, Bt, kt) {
        let St;
        if (gr(tt)) {
          if (St = tt, !ct.childNodes(St).length) return !1
        } else {
          if (null === ct.parentElement(tt)) return !1;
          St = ct.parentElement(tt)
        }
        try {
          if ("string" == typeof rt) {
            if (kt) {
              if (St.closest(`.${rt}`)) return !0
            } else if (St.classList.contains(rt)) return !0
          } else if (vr(St, rt, kt)) return !0;
          if (Bt)
            if (kt) {
              if (St.closest(Bt)) return !0
            } else if (St.matches(Bt)) return !0
        } catch (tt) {}
        return !1
      }

      function Gr(tt, rt, Bt) {
        const kt = tt.removeEventListener;
        "function" == typeof kt && kt.call(tt, rt, Bt)
      }
      var Rr = new Map;

      function Er(tt, rt) {
        return Array.from(tt.styleSheets).find((tt => tt.href === rt))
      }

      function tB(tt) {
        return null == tt ? "" : tt.toLowerCase()
      }
      var rB = !1,
        BB = !1;

      function kB(tt, rt) {
        const {
          doc: Bt,
          mirror: kt,
          blockClass: St,
          blockSelector: Nt,
          maskTextClass: gt,
          maskTextSelector: Lt,
          skipChild: Yt = !1,
          inlineStylesheet: Dt = !0,
          maskInputOptions: dt = {},
          maskTextFn: xt,
          maskInputFn: nt,
          maskAllElementAttributes: Mt = !1,
          maskAttributeFn: it,
          slimDOMOptions: Wt,
          dataURLOptions: ft = {},
          inlineImages: Kt = !1,
          recordCanvas: Zt = !1,
          canvasMaskingConfigured: Xt,
          onSerialize: Qt,
          onIframeLoad: wt,
          iframeLoadTimeout: ht = 5e3,
          onIframeListenerRegistered: Ot,
          onStylesheetLoad: jt,
          stylesheetLoadTimeout: Pt = 5e3,
          keepIframeSrcFn: bt = () => !1,
          newlyAddedElement: mt = !1,
          depth: yt = 0,
          maxDepth: Ft = 50
        } = rt;
        let {
          needsMask: pt
        } = rt, {
          preserveWhiteSpace: st = !0
        } = rt;
        if (yt >= Ft) return BB = !0, rB || (rB = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${Ft}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        pt || (pt = Ir(tt, gt, Lt, void 0 === pt)), Ct > 0 && (ut.nodeCount += 1);
        const Vt = function(tt, rt) {
          const {
            doc: Bt,
            mirror: kt,
            blockClass: St,
            blockSelector: Nt,
            needsMask: gt,
            inlineStylesheet: Lt,
            maskInputOptions: Yt = {},
            maskTextFn: Dt,
            maskInputFn: dt,
            maskAllElementAttributes: xt = !1,
            maskAttributeFn: nt,
            dataURLOptions: Mt = {},
            inlineImages: it,
            recordCanvas: Wt,
            canvasMaskingConfigured: ft,
            keepIframeSrcFn: Kt,
            newlyAddedElement: Zt = !1
          } = rt, Xt = function(tt, rt) {
            if (!rt.hasNode(tt)) return;
            const Bt = rt.getId(tt);
            return 1 === Bt ? void 0 : Bt
          }(Bt, kt);
          switch (tt.nodeType) {
            case tt.DOCUMENT_NODE:
              return "CSS1Compat" !== tt.compatMode ? {
                type: Ut.Document,
                childNodes: [],
                compatMode: tt.compatMode
              } : {
                type: Ut.Document,
                childNodes: []
              };
            case tt.DOCUMENT_TYPE_NODE:
              return {
                type: Ut.DocumentType, name: tt.name, publicId: tt.publicId, systemId: tt.systemId, rootId: Xt
              };
            case tt.ELEMENT_NODE:
              return function(tt, rt) {
                const {
                  doc: Bt,
                  blockClass: kt,
                  blockSelector: St,
                  inlineStylesheet: Nt,
                  maskInputOptions: gt = {},
                  maskInputFn: Lt,
                  maskAllElementAttributes: Yt = !1,
                  maskAttributeFn: Dt,
                  dataURLOptions: dt = {},
                  inlineImages: xt,
                  recordCanvas: nt,
                  canvasMaskingConfigured: Mt,
                  keepIframeSrcFn: it,
                  newlyAddedElement: Wt = !1,
                  rootId: ft
                } = rt, Kt = function(tt, rt, Bt) {
                  try {
                    if ("string" == typeof rt) {
                      if (tt.classList.contains(rt)) return !0
                    } else
                      for (let Bt = tt.classList.length; Bt--;)
                        if (rt.test(tt.classList[Bt])) return !0;
                    if (Bt) return tt.matches(Bt)
                  } catch (tt) {}
                  return !1
                }(tt, kt, St), Zt = function(tt) {
                  if (tt instanceof HTMLFormElement) return "form";
                  const rt = Qr(tt.tagName);
                  return Cr.test(rt) ? "div" : rt
                }(tt), Xt = new Set;
                let Qt = {};
                const wt = tt.attributes.length;
                for (let Ut = 0; wt > Ut; Ut++) {
                  const rt = tt.attributes[Ut];
                  er(Zt, rt.name) || (Qt[rt.name] = or(Bt, Zt, Qr(rt.name), rt.value, tt, dt))
                }
                if ("link" === Zt && Nt && !Kt && Hr(Qt.rel)) {
                  let rt = tt.sheet;
                  if (!rt) {
                    const kt = function(tt) {
                      return tt.href
                    }(tt);
                    kt && (rt = Er(Bt, kt), !rt && kt.includes(".css")) && (rt = Er(Bt, window.location.origin + "/" + kt.replace(window.location.href, "")))
                  }
                  let kt = null;
                  rt && (tr(rt) ? Ct > 0 && (qt.push(tt), zt += 1) : kt = nr(rt)), kt && (delete Qt.rel, delete Qt.href, Qt._cssText = kt)
                }
                var ht;
                if ("style" === Zt && tt.sheet && !(tt.innerText || ct.textContent(tt) || "").trim().length) {
                  const rt = Rt((() => nr(tt.sheet)));
                  rt && (Qt._cssText = rt)
                }
                if ("input" === Zt || "textarea" === Zt || "select" === Zt) {
                  const rt = tt.value,
                    Bt = tt.checked;
                  "radio" !== Qt.type && "checkbox" !== Qt.type && "submit" !== Qt.type && "button" !== Qt.type && rt ? Qt.value = Xr({
                    element: tt,
                    type: jr(tt),
                    tagName: Zt,
                    value: rt,
                    maskInputOptions: gt,
                    maskInputFn: Lt
                  }) : Bt && (Qt.checked = Bt)
                }
                if ("option" === Zt && (tt.selected && !gt.select ? Qt.selected = !0 : delete Qt.selected), "dialog" === Zt && tt.open) {
                  try {
                    Qt.rr_open_mode = tt.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (tt) {
                    Qt.rr_open_mode = "modal", Qt.ph_rr_could_not_detect_modal = !0
                  }
                  Xt.add("rr_open_mode")
                }
                if ("canvas" === Zt && nt && !(null == Mt ? void 0 : Mt())) try {
                  if ("2d" === tt.__context)(function(tt) {
                    const rt = tt.getContext("2d");
                    if (!rt) return !0;
                    for (let Bt = 0; tt.width > Bt; Bt += 50)
                      for (let kt = 0; tt.height > kt; kt += 50) {
                        const St = rt.getImageData,
                          Nt = Or in St ? St[Or] : St;
                        let gt;
                        try {
                          gt = Nt.call(rt, Bt, kt, Math.min(50, tt.width - Bt), Math.min(50, tt.height - kt))
                        } catch (tt) {
                          return !1
                        }
                        if (new Uint32Array(gt.data.buffer).some((tt => 0 !== tt))) return !1
                      }
                    return !0
                  })(tt) || (Qt.rr_dataURL = tt.toDataURL(dt.type, dt.quality));
                  else if (!("__context" in tt)) {
                    const rt = tt.toDataURL(dt.type, dt.quality),
                      kt = Bt.createElement("canvas");
                    kt.width = tt.width, kt.height = tt.height, rt !== kt.toDataURL(dt.type, dt.quality) && (Qt.rr_dataURL = rt)
                  }
                } catch (tt) {
                  "SecurityError" === (null == (ht = tt) ? void 0 : ht.name) ? Tr || (Tr = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", ht)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", ht)
                }
                let Ot, jt = !1;
                if ("img" === Zt && xt) {
                  Fr || (Fr = Bt.createElement("canvas"), pr = Fr.getContext("2d"));
                  const rt = tt,
                    kt = rt.currentSrc || rt.getAttribute("src") || "<unknown-src>",
                    St = rt.crossOrigin,
                    Nt = (rt, Bt) => jt ? hr({
                      element: tt,
                      name: rt,
                      value: Bt,
                      maskAllElementAttributes: Yt,
                      maskAttributeFn: Dt
                    }) : Bt,
                    gt = () => {
                      Gr(rt, "load", gt);
                      try {
                        Fr.width = rt.naturalWidth, Fr.height = rt.naturalHeight, pr.drawImage(rt, 0, 0);
                        const tt = Fr.toDataURL(dt.type, dt.quality);
                        Qt.rr_dataURL = Nt("rr_dataURL", tt)
                      } catch (tt) {
                        if ("anonymous" !== rt.crossOrigin) return rt.crossOrigin = "anonymous", void(rt.complete && 0 !== rt.naturalWidth ? gt() : rt.addEventListener("load", gt));
                        console.warn(`Cannot inline img src=${kt}! Error: ${tt}`)
                      }
                      "anonymous" === rt.crossOrigin && (St ? Qt.crossOrigin = Nt("crossOrigin", St) : rt.removeAttribute("crossorigin"))
                    };
                  rt.complete && 0 !== rt.naturalWidth ? gt() : rt.addEventListener("load", gt)
                }
                if ("audio" === Zt || "video" === Zt) {
                  const rt = Qt;
                  rt.rr_mediaState = tt.paused ? "paused" : "played", Xt.add("rr_mediaState"), rt.rr_mediaCurrentTime = tt.currentTime, rt.rr_mediaPlaybackRate = tt.playbackRate, rt.rr_mediaMuted = tt.muted, rt.rr_mediaLoop = tt.loop, rt.rr_mediaVolume = tt.volume
                }
                if (Wt || (tt.scrollLeft && (Qt.rr_scrollLeft = tt.scrollLeft), tt.scrollTop && (Qt.rr_scrollTop = tt.scrollTop)), Kt) {
                  var Pt, bt, mt;
                  const {
                    width: rt,
                    height: kt,
                    left: St,
                    top: Nt
                  } = tt.getBoundingClientRect(), gt = null === (Pt = Bt.defaultView) || void 0 === Pt ? void 0 : Pt.getComputedStyle(tt);
                  Qt = {
                    class: Qt.class,
                    rr_width: `${rt}px`,
                    rr_height: `${kt}px`,
                    rr_left: `${Math.floor(St+((null===(bt=Bt.defaultView)||void 0===bt?void 0:bt.scrollX)||0))}px`,
                    rr_top: `${Math.floor(Nt+((null===(mt=Bt.defaultView)||void 0===mt?void 0:mt.scrollY)||0))}px`
                  }, Xt.add("rr_width"), Xt.add("rr_height"), Xt.add("rr_left"), Xt.add("rr_top"), gt && (Qt.rr_position = gt.position || "static", Xt.add("rr_position"), gt.transform && "none" !== gt.transform && (Qt.rr_transform = gt.transform, Xt.add("rr_transform")), gt.display && gt.display.startsWith("inline") && (Qt.rr_display = gt.display, Xt.add("rr_display")))
                }
                if ("iframe" !== Zt || it(Qt.src) || (tt.contentDocument || (Qt.rr_src = Qt.src), delete Qt.src), Yt || Dt)
                  for (const [Ut, ct] of Object.entries(Qt)) "string" != typeof ct && null !== ct || (Qt[Ut] = hr({
                    element: tt,
                    name: Ut,
                    value: ct,
                    maskAllElementAttributes: Yt,
                    maskAttributeFn: Dt,
                    isGenerated: Xt.has(Ut)
                  }));
                jt = !0;
                try {
                  customElements.get(Zt) && (Ot = !0)
                } catch (tt) {}
                return {
                  type: Ut.Element,
                  tagName: Zt,
                  attributes: Qt,
                  childNodes: [],
                  isSVG: (yt = tt, Boolean("svg" === yt.tagName || yt.ownerSVGElement) || void 0),
                  needBlock: Kt,
                  rootId: ft,
                  isCustom: Ot
                };
                var yt
              }(tt, {
                doc: Bt,
                blockClass: St,
                blockSelector: Nt,
                inlineStylesheet: Lt,
                maskInputOptions: Yt,
                maskInputFn: dt,
                maskAllElementAttributes: xt,
                maskAttributeFn: nt,
                dataURLOptions: Mt,
                inlineImages: it,
                recordCanvas: Wt,
                canvasMaskingConfigured: ft,
                keepIframeSrcFn: Kt,
                newlyAddedElement: Zt,
                rootId: Xt
              });
            case tt.TEXT_NODE:
              return function(tt, rt) {
                const {
                  needsMask: Bt,
                  maskTextFn: kt,
                  rootId: St
                } = rt, Nt = ct.parentNode(tt), gt = Nt && Nt.tagName;
                let Lt = ct.textContent(tt);
                const Yt = "STYLE" === gt || void 0,
                  Dt = "SCRIPT" === gt || void 0;
                if (Yt && Lt) {
                  try {
                    var dt;
                    if (tt.nextSibling || tt.previousSibling);
                    else if (tr(Nt.sheet));
                    else if (null === (dt = Nt.sheet) || void 0 === dt ? void 0 : dt.cssRules) {
                      const tt = nr(Nt.sheet);
                      tt && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(tt) && (Lt = tt)
                    }
                  } catch (rt) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${rt}`, tt)
                  }
                  Lt = yr(Lt, zr(rt.doc))
                }
                return Dt && (Lt = "SCRIPT_PLACEHOLDER"), !Yt && !Dt && Lt && Bt && (Lt = kt ? kt(Lt, ct.parentElement(tt)) : Lt.replace(/[\S]/g, "*")), {
                  type: Ut.Text,
                  textContent: Lt || "",
                  isStyle: Yt,
                  rootId: St
                }
              }(tt, {
                doc: Bt,
                needsMask: gt,
                maskTextFn: Dt,
                rootId: Xt
              });
            case tt.CDATA_SECTION_NODE:
              return {
                type: Ut.CDATA, textContent: "", rootId: Xt
              };
            case tt.COMMENT_NODE:
              return {
                type: Ut.Comment, textContent: ct.textContent(tt) || "", rootId: Xt
              };
            default:
              return !1
          }
        }(tt, {
          doc: Bt,
          mirror: kt,
          blockClass: St,
          blockSelector: Nt,
          needsMask: pt,
          inlineStylesheet: Dt,
          maskInputOptions: dt,
          maskTextFn: xt,
          maskInputFn: nt,
          maskAllElementAttributes: Mt,
          maskAttributeFn: it,
          dataURLOptions: ft,
          inlineImages: Kt,
          recordCanvas: Zt,
          canvasMaskingConfigured: Xt,
          keepIframeSrcFn: bt,
          newlyAddedElement: mt
        });
        if (!Vt) return console.warn(tt, "not serialized"), null;
        let Tt;
        Tt = kt.hasNode(tt) ? kt.getId(tt) : function(tt, rt) {
          if (rt.comment && tt.type === Ut.Comment) return !0;
          if (tt.type === Ut.Element) {
            if (rt.script && ("script" === tt.tagName || "link" === tt.tagName && ("preload" === tt.attributes.rel && "script" === tt.attributes.as || "modulepreload" === tt.attributes.rel) || "link" === tt.tagName && "prefetch" === tt.attributes.rel && "string" == typeof tt.attributes.href && "js" === function(tt) {
                var rt;
                let Bt;
                try {
                  Bt = new URL(tt, window.location.href)
                } catch (tt) {
                  return null
                }
                const kt = Bt.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (rt = null == kt ? void 0 : kt[1]) && void 0 !== rt ? rt : null
              }(tt.attributes.href))) return !0;
            if (rt.headFavicon && ("link" === tt.tagName && "shortcut icon" === tt.attributes.rel || "meta" === tt.tagName && (tB(tt.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === tB(tt.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(tB(tt.attributes.rel))))) return !0;
            if ("meta" === tt.tagName) {
              if (rt.headMetaDescKeywords && tB(tt.attributes.name).match(/^description|keywords$/)) return !0;
              if (rt.headMetaSocial && (tB(tt.attributes.property).match(/^(og|twitter|fb):/) || tB(tt.attributes.name).match(/^(og|twitter):/) || "pinterest" === tB(tt.attributes.name))) return !0;
              if (rt.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(tB(tt.attributes.name))) return !0;
              if (rt.headMetaHttpEquiv && void 0 !== tt.attributes["http-equiv"]) return !0;
              if (rt.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(tB(tt.attributes.name)) || tB(tt.attributes.property).match(/^article:/) || tB(tt.attributes.property).match(/^product:/))) return !0;
              if (rt.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(tB(tt.attributes.name))) return !0
            }
          }
          return !1
        }(Vt, Wt) || !st && Vt.type === Ut.Text && !Vt.isStyle && !Vt.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : Vr();
        const Jt = Object.assign(Vt, {
          id: Tt
        });
        if (kt.add(tt, Jt), -2 === Tt) return null;
        Qt && Qt(tt);
        let At = !Yt;
        if (Jt.type === Ut.Element) {
          At = At && !Jt.needBlock, delete Jt.needBlock;
          const rt = ct.shadowRoot(tt);
          rt && Yr(rt) && (Jt.isShadowHost = !0)
        }
        if ((Jt.type === Ut.Document || Jt.type === Ut.Element) && At) {
          Wt.headWhitespace && Jt.type === Ut.Element && "head" === Jt.tagName && (st = !1);
          const rt = {
            doc: Bt,
            mirror: kt,
            blockClass: St,
            blockSelector: Nt,
            needsMask: pt,
            maskTextClass: gt,
            maskTextSelector: Lt,
            skipChild: Yt,
            inlineStylesheet: Dt,
            maskInputOptions: dt,
            maskTextFn: xt,
            maskInputFn: nt,
            maskAllElementAttributes: Mt,
            maskAttributeFn: it,
            slimDOMOptions: Wt,
            dataURLOptions: ft,
            inlineImages: Kt,
            recordCanvas: Zt,
            canvasMaskingConfigured: Xt,
            preserveWhiteSpace: st,
            onSerialize: Qt,
            onIframeLoad: wt,
            iframeLoadTimeout: ht,
            onIframeListenerRegistered: Ot,
            onStylesheetLoad: jt,
            stylesheetLoadTimeout: Pt,
            keepIframeSrcFn: bt,
            depth: yt + 1,
            maxDepth: Ft
          };
          if (Jt.type === Ut.Element && "textarea" === Jt.tagName && void 0 !== Jt.attributes.value);
          else
            for (const Bt of Array.from(ct.childNodes(tt))) {
              const tt = kB(Bt, rt);
              tt && Jt.childNodes.push(tt)
            }
          let mt = null;
          if (gr(tt) && (mt = ct.shadowRoot(tt)))
            for (const tt of Array.from(ct.childNodes(mt))) {
              const Bt = kB(tt, rt);
              Bt && (Yr(mt) && (Bt.isShadow = !0), Jt.childNodes.push(Bt))
            }
        }
        const lt = ct.parentNode(tt);
        if (lt && Lr(lt) && Yr(lt) && (Jt.isShadow = !0), Jt.type === Ut.Element && "iframe" === Jt.tagName) {
          const rt = function(tt, rt, Bt) {
            const kt = () => {},
              St = tt.contentWindow;
            if (!St) return kt;
            let Nt;
            try {
              Nt = St.document.readyState
            } catch (tt) {
              return kt
            }
            const gt = () => rt();
            if ("complete" !== Nt) {
              let kt = !1,
                St = null;
              const Nt = () => {
                  kt || (kt = !0, null !== St && (clearTimeout(St), St = null), Gr(tt, "load", Lt), tt.addEventListener("load", gt), rt())
                },
                Lt = () => Nt();
              return St = setTimeout(Nt, Bt), tt.addEventListener("load", Lt), () => {
                null !== St && (clearTimeout(St), St = null), kt ? Gr(tt, "load", gt) : (kt = !0, Gr(tt, "load", Lt))
              }
            }
            const Lt = "about:blank";
            let Yt;
            try {
              Yt = St.location.href
            } catch (tt) {
              return kt
            }
            if (Yt !== Lt || tt.src === Lt || "" === tt.src) {
              const Bt = setTimeout(rt, 0);
              return tt.addEventListener("load", gt), () => {
                clearTimeout(Bt), Gr(tt, "load", gt)
              }
            }
            return tt.addEventListener("load", gt), () => {
              Gr(tt, "load", gt)
            }
          }(tt, (() => {
            const rt = tt.contentDocument;
            if (rt && wt) {
              const Bt = kB(rt, {
                doc: rt,
                mirror: kt,
                blockClass: St,
                blockSelector: Nt,
                needsMask: pt,
                maskTextClass: gt,
                maskTextSelector: Lt,
                skipChild: !1,
                inlineStylesheet: Dt,
                maskInputOptions: dt,
                maskTextFn: xt,
                maskInputFn: nt,
                maskAllElementAttributes: Mt,
                maskAttributeFn: it,
                slimDOMOptions: Wt,
                dataURLOptions: ft,
                inlineImages: Kt,
                recordCanvas: Zt,
                canvasMaskingConfigured: Xt,
                preserveWhiteSpace: st,
                onSerialize: Qt,
                onIframeLoad: wt,
                iframeLoadTimeout: ht,
                onIframeListenerRegistered: Ot,
                onStylesheetLoad: jt,
                stylesheetLoadTimeout: Pt,
                keepIframeSrcFn: bt,
                depth: yt + 1,
                maxDepth: Ft
              });
              Bt && wt(tt, Bt)
            }
          }), ht);
          null == Ot || Ot(tt, rt)
        }
        return Jt.type === Ut.Element && "link" === Jt.tagName && Hr(Jt.attributes.rel) && function(rt, Yt, Ut) {
          if (Rr.has(rt)) return;
          let Ot;
          try {
            Ot = rt.sheet
          } catch (tt) {
            return
          }
          if (Ot) return;
          const ct = new AbortController;
          let mt = !1;
          const Ct = () => {
              if (!mt) {
                mt = !0;
                try {
                  (() => {
                    if (jt) {
                      const rt = kB(tt, {
                        doc: Bt,
                        mirror: kt,
                        blockClass: St,
                        blockSelector: Nt,
                        needsMask: pt,
                        maskTextClass: gt,
                        maskTextSelector: Lt,
                        skipChild: !1,
                        inlineStylesheet: Dt,
                        maskInputOptions: dt,
                        maskTextFn: xt,
                        maskInputFn: nt,
                        maskAllElementAttributes: Mt,
                        maskAttributeFn: it,
                        slimDOMOptions: Wt,
                        dataURLOptions: ft,
                        inlineImages: Kt,
                        recordCanvas: Zt,
                        canvasMaskingConfigured: Xt,
                        preserveWhiteSpace: st,
                        onSerialize: Qt,
                        onIframeLoad: wt,
                        iframeLoadTimeout: ht,
                        onStylesheetLoad: jt,
                        stylesheetLoadTimeout: Pt,
                        keepIframeSrcFn: bt,
                        depth: yt,
                        maxDepth: Ft
                      });
                      rt && jt(tt, rt)
                    }
                  })()
                } finally {
                  Rr.delete(rt), ct.abort()
                }
              }
            },
            Vt = setTimeout(Ct, Ut);
          ct.signal.addEventListener("abort", (() => clearTimeout(Vt)), {
            once: !0
          }), rt.addEventListener("load", Ct, {
            signal: ct.signal,
            once: !0
          }), Rr.set(rt, ct)
        }(tt, 0, Pt), Jt
      }

      function SB(tt) {
        return !0 === tt || "all" === tt ? {
          script: !0,
          comment: !0,
          headFavicon: !0,
          headWhitespace: !0,
          headMetaSocial: !0,
          headMetaRobots: !0,
          headMetaHttpEquiv: !0,
          headMetaVerification: !0,
          headMetaAuthorship: "all" === tt,
          headMetaDescKeywords: "all" === tt,
          headTitleMutations: "all" === tt
        } : !1 === tt ? {} : tt
      }
      var NB = class tt {
        constructor() {
          Nr(this, "parentElement", null), Nr(this, "parentNode", null), Nr(this, "ownerDocument", void 0), Nr(this, "firstChild", null), Nr(this, "lastChild", null), Nr(this, "previousSibling", null), Nr(this, "nextSibling", null), Nr(this, "ELEMENT_NODE", 1), Nr(this, "TEXT_NODE", 3), Nr(this, "nodeType", void 0), Nr(this, "nodeName", void 0), Nr(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const tt = [];
          let rt = this.firstChild;
          for (; rt;) tt.push(rt), rt = rt.nextSibling;
          return tt
        }
        contains(rt) {
          if (!(rt instanceof tt)) return !1;
          if (rt.ownerDocument !== this.ownerDocument) return !1;
          if (rt === this) return !0;
          for (; rt.parentNode;) {
            if (rt.parentNode === this) return !0;
            rt = rt.parentNode
          }
          return !1
        }
        appendChild(tt) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(tt, rt) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(tt) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function gB(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const kt = {
          capture: !0,
          passive: !0
        };
        return Bt.addEventListener(tt, rt, kt), () => LB(Bt, tt, rt, kt)
      }

      function LB(tt, rt, Bt, kt) {
        YB((() => {
          const St = tt.removeEventListener;
          "function" == typeof St && (void 0 !== kt ? St.call(tt, rt, Bt, kt) : St.call(tt, rt, Bt))
        }))
      }

      function YB(tt) {
        try {
          tt()
        } catch (tt) {
          if (!(tt instanceof DOMException && "SecurityError" === tt.name)) throw tt
        }
      }

      function DB(tt) {
        tt.forEach((tt => {
          if ("function" == typeof tt) try {
            tt()
          } catch (tt) {}
        }))
      }
      var dB = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        xB = {
          map: {},
          getId: () => (console.warn(dB), -1),
          getNode: () => (console.warn(dB), null),
          removeNodeFromMap() {
            console.warn(dB)
          },
          has: () => (console.warn(dB), !1),
          reset() {
            console.warn(dB)
          }
        };

      function nB(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          kt = null,
          St = 0;
        return function() {
          for (var Nt = arguments.length, gt = new Array(Nt), Lt = 0; Lt < Nt; Lt++) gt[Lt] = arguments[Lt];
          const Yt = Date.now();
          St || !1 !== Bt.leading || (St = Yt);
          const Dt = rt - (Yt - St),
            dt = this;
          0 >= Dt || Dt > rt ? (kt && (clearTimeout(kt), kt = null), St = Yt, tt.apply(dt, gt)) : kt || !1 === Bt.trailing || (kt = setTimeout((() => {
            St = !1 === Bt.leading ? 0 : Date.now(), kt = null, tt.apply(dt, gt)
          }), Dt))
        }
      }

      function UB(tt, rt, Bt, kt) {
        let St = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const Nt = St.Object.getOwnPropertyDescriptor(tt, rt),
          gt = () => UB(tt, rt, Nt || {}, !0);
        if (kt) return St.Object.defineProperty(tt, rt, Bt), gt;
        const Lt = function(tt) {
          let rt = "function" == typeof tt.setTimeout ? tt.setTimeout : void 0;
          try {
            var Bt, kt;
            const St = null === (Bt = tt.Zone) || void 0 === Bt || null === (kt = Bt.__symbol__) || void 0 === kt ? void 0 : kt.call(Bt, "setTimeout"),
              Nt = St ? tt[St] : void 0;
            "function" == typeof Nt && (rt = Nt)
          } catch (tt) {}
          if (!rt) return () => {};
          const St = rt;
          return rt => {
            try {
              St.call(tt, rt, 0)
            } catch (tt) {}
          }
        }(St);
        return St.Object.defineProperty(tt, rt, {
          set(tt) {
            if (Lt((() => {
                try {
                  Bt.set.call(this, tt)
                } catch (tt) {}
              })), Nt && Nt.set) {
              if (Nt.get) try {
                Nt.get.call(this)
              } catch (tt) {
                return
              }
              Nt.set.call(this, tt)
            }
          }
        }), gt
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (xB = new Proxy(xB, {
        get: (tt, rt, Bt) => ("map" === rt && console.warn(dB), Reflect.get(tt, rt, Bt))
      }));
      var MB = Date.now;

      function iB(tt) {
        var rt, Bt, kt, St;
        const Nt = tt.document;
        return {
          left: Nt.scrollingElement ? Nt.scrollingElement.scrollLeft : void 0 !== tt.pageXOffset ? tt.pageXOffset : Nt.documentElement.scrollLeft || (null == Nt ? void 0 : Nt.body) && (null === (rt = ct.parentElement(Nt.body)) || void 0 === rt ? void 0 : rt.scrollLeft) || (null == Nt || null === (Bt = Nt.body) || void 0 === Bt ? void 0 : Bt.scrollLeft) || 0,
          top: Nt.scrollingElement ? Nt.scrollingElement.scrollTop : void 0 !== tt.pageYOffset ? tt.pageYOffset : (null == Nt ? void 0 : Nt.documentElement.scrollTop) || (null == Nt ? void 0 : Nt.body) && (null === (kt = ct.parentElement(Nt.body)) || void 0 === kt ? void 0 : kt.scrollTop) || (null == Nt || null === (St = Nt.body) || void 0 === St ? void 0 : St.scrollTop) || 0
        }
      }

      function WB() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function fB() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function KB(tt) {
        return tt ? tt.nodeType === tt.ELEMENT_NODE ? tt : ct.parentElement(tt) : null
      }

      function ZB(tt, rt, Bt, kt) {
        if (!tt) return !1;
        const St = KB(tt);
        if (!St) return !1;
        try {
          if ("string" == typeof rt) {
            if (St.classList.contains(rt)) return !0;
            if (kt && null !== St.closest("." + rt)) return !0
          } else if (vr(St, rt, kt)) return !0
        } catch (tt) {}
        if (Bt) {
          if (St.matches(Bt)) return !0;
          if (kt && null !== St.closest(Bt)) return !0
        }
        return !1
      }

      function XB(tt, rt, Bt) {
        return !("TITLE" !== tt.tagName || !Bt.headTitleMutations) || -2 === rt.getId(tt)
      }

      function QB(tt, rt) {
        if (Lr(tt)) return !1;
        const Bt = rt.getId(tt);
        if (!rt.has(Bt)) return !0;
        const kt = ct.parentNode(tt);
        return (!kt || kt.nodeType !== tt.DOCUMENT_NODE) && (!kt || QB(kt, rt))
      }

      function wB(tt) {
        return Boolean(tt.changedTouches)
      }

      function hB(tt, rt) {
        return Boolean("IFRAME" === tt.nodeName && rt.getMeta(tt))
      }

      function OB(tt, rt) {
        return Boolean("LINK" === tt.nodeName && tt.nodeType === tt.ELEMENT_NODE && tt.getAttribute && "stylesheet" === tt.getAttribute("rel") && rt.getMeta(tt))
      }

      function jB(tt) {
        return !!tt && (tt instanceof NB && "shadowRoot" in tt ? Boolean(tt.shadowRoot) : Boolean(ct.shadowRoot(tt)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (MB = () => (new Date).getTime());
      var PB = class {
        constructor() {
          Nr(this, "id", 1), Nr(this, "styleIDMap", new WeakMap), Nr(this, "idStyleMap", new Map)
        }
        getId(tt) {
          var rt;
          return null !== (rt = this.styleIDMap.get(tt)) && void 0 !== rt ? rt : -1
        }
        has(tt) {
          return this.styleIDMap.has(tt)
        }
        add(tt, rt) {
          if (this.has(tt)) return this.getId(tt);
          let Bt;
          return Bt = void 0 === rt ? this.id++ : rt, this.styleIDMap.set(tt, Bt), this.idStyleMap.set(Bt, tt), Bt
        }
        getStyle(tt) {
          return this.idStyleMap.get(tt) || null
        }
        reset() {
          this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
        }
        generateId() {
          return this.id++
        }
      };

      function cB(tt) {
        var rt;
        let Bt = null;
        return "getRootNode" in tt && (null === (rt = ct.getRootNode(tt)) || void 0 === rt ? void 0 : rt.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && ct.host(ct.getRootNode(tt)) && (Bt = ct.host(ct.getRootNode(tt))), Bt
      }

      function bB(tt) {
        const rt = tt.ownerDocument;
        if (!rt) return !1;
        if (ct.contains(rt, tt)) return !0;
        const Bt = ct.isConnected(tt);
        return "boolean" == typeof Bt ? Bt : function(tt) {
          const rt = tt.ownerDocument;
          if (!rt) return !1;
          const Bt = function(tt) {
            let rt, Bt = tt;
            for (; rt = cB(Bt);) Bt = rt;
            return Bt
          }(tt);
          return ct.contains(rt, Bt)
        }(tt)
      }

      function mB(tt) {
        return "__ln" in tt
      }
      var yB, FB = class {
          constructor() {
            Nr(this, "length", 0), Nr(this, "head", null), Nr(this, "tail", null)
          }
          get(tt) {
            if (tt >= this.length) throw new Error("Position outside of list range");
            let rt = this.head;
            for (let Bt = 0; tt > Bt; Bt++) rt = (null == rt ? void 0 : rt.next) || null;
            return rt
          }
          addNode(tt) {
            const rt = {
              value: tt,
              previous: null,
              next: null
            };
            if (tt.__ln = rt, tt.previousSibling && mB(tt.previousSibling)) {
              const Bt = tt.previousSibling.__ln.next;
              rt.next = Bt, rt.previous = tt.previousSibling.__ln, tt.previousSibling.__ln.next = rt, Bt && (Bt.previous = rt)
            } else if (tt.nextSibling && mB(tt.nextSibling) && tt.nextSibling.__ln.previous) {
              const Bt = tt.nextSibling.__ln.previous;
              rt.previous = Bt, rt.next = tt.nextSibling.__ln, tt.nextSibling.__ln.previous = rt, Bt && (Bt.next = rt)
            } else this.head && (this.head.previous = rt), rt.next = this.head, this.head = rt;
            null === rt.next && (this.tail = rt), this.length++
          }
          removeNode(tt) {
            const rt = tt.__ln;
            this.head && (rt.previous ? (rt.previous.next = rt.next, rt.next ? rt.next.previous = rt.previous : this.tail = rt.previous) : (this.head = rt.next, this.head ? this.head.previous = null : this.tail = null), tt.__ln && delete tt.__ln, this.length--)
          }
        },
        pB = (tt, rt) => `${tt}@${rt}`,
        aB = class {
          constructor() {
            Nr(this, "frozen", !1), Nr(this, "locked", !1), Nr(this, "texts", []), Nr(this, "attributes", []), Nr(this, "attributeMap", new WeakMap), Nr(this, "generatedAttributes", new WeakMap), Nr(this, "removes", []), Nr(this, "mapRemoves", new Set), Nr(this, "movedMap", {}), Nr(this, "addedSet", new Set), Nr(this, "movedSet", new Set), Nr(this, "droppedSet", new Set), Nr(this, "removesSubTreeCache", new Set), Nr(this, "mutationCb", void 0), Nr(this, "blockClass", void 0), Nr(this, "blockSelector", void 0), Nr(this, "maskTextClass", void 0), Nr(this, "maskTextSelector", void 0), Nr(this, "inlineStylesheet", void 0), Nr(this, "maskInputOptions", void 0), Nr(this, "maskTextFn", void 0), Nr(this, "maskInputFn", void 0), Nr(this, "maskAllElementAttributes", void 0), Nr(this, "maskAttributeFn", void 0), Nr(this, "keepIframeSrcFn", void 0), Nr(this, "recordCanvas", void 0), Nr(this, "canvasMaskingConfigured", void 0), Nr(this, "inlineImages", void 0), Nr(this, "slimDOMOptions", void 0), Nr(this, "dataURLOptions", void 0), Nr(this, "doc", void 0), Nr(this, "mirror", void 0), Nr(this, "iframeManager", void 0), Nr(this, "stylesheetManager", void 0), Nr(this, "shadowDomManager", void 0), Nr(this, "canvasManager", void 0), Nr(this, "processedNodeManager", void 0), Nr(this, "unattachedDoc", void 0), Nr(this, "canvasManagerReleased", !1), Nr(this, "processMutations", (tt => {
              tt.forEach(this.processMutation), this.emit()
            })), Nr(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const tt = bt(),
                rt = pt();
              try {
                this.processBufferedMutations()
              } finally {
                Bt = bt() - tt, kt = rt, Ct > 0 || st(Bt, null != kt ? kt : mt) || Bt > ot.slowestBatchMs && (ot.slowestBatchMs = Bt)
              }
              var Bt, kt
            })), Nr(this, "processBufferedMutations", (() => {
              const tt = [],
                rt = new Set,
                Bt = new FB,
                kt = tt => {
                  let rt = tt,
                    Bt = -2;
                  for (; - 2 === Bt;) rt = rt && rt.nextSibling, Bt = rt && this.mirror.getId(rt);
                  return Bt
                };
              let St;
              const Nt = Nt => {
                var gt;
                const Lt = ct.parentNode(Nt);
                if (!Lt || !bB(Nt) || "TEXTAREA" === Lt.tagName) return;
                if (this.isBlockedAtEmission(Lt)) return;
                const Yt = Lr(Lt) ? this.mirror.getId(cB(Nt)) : this.mirror.getId(Lt),
                  Dt = kt(Nt);
                if (-1 === Yt || -1 === Dt) return Bt.addNode(Nt);
                null !== (gt = St) && void 0 !== gt || (St = {
                  doc: this.doc,
                  mirror: this.mirror,
                  blockClass: this.blockClass,
                  blockSelector: this.blockSelector,
                  maskTextClass: this.maskTextClass,
                  maskTextSelector: this.maskTextSelector,
                  skipChild: !0,
                  newlyAddedElement: !0,
                  inlineStylesheet: this.inlineStylesheet,
                  maskInputOptions: this.maskInputOptions,
                  maskTextFn: this.maskTextFn,
                  maskInputFn: this.maskInputFn,
                  maskAllElementAttributes: this.maskAllElementAttributes,
                  maskAttributeFn: this.maskAttributeFn,
                  slimDOMOptions: this.slimDOMOptions,
                  dataURLOptions: this.dataURLOptions,
                  recordCanvas: this.recordCanvas,
                  canvasMaskingConfigured: this.canvasMaskingConfigured,
                  inlineImages: this.inlineImages,
                  onSerialize: tt => {
                    hB(tt, this.mirror) && this.iframeManager.addIframe(tt), OB(tt, this.mirror) && this.stylesheetManager.trackLinkElement(tt), jB(tt) && !ZB(tt, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(ct.shadowRoot(tt), this.doc)
                  },
                  onIframeLoad: (tt, rt) => {
                    this.iframeManager.attachIframe(tt, rt), this.shadowDomManager.observeAttachShadow(tt)
                  },
                  onIframeListenerRegistered: (tt, rt) => {
                    this.iframeManager.registerLoadListenerDisposer(tt, rt)
                  },
                  onStylesheetLoad: (tt, rt) => {
                    this.stylesheetManager.attachLinkElement(tt, rt)
                  }
                });
                const dt = kB(Nt, St);
                dt && (tt.push({
                  parentId: Yt,
                  nextId: Dt,
                  node: dt
                }), rt.add(dt.id))
              };
              for (const Yt of this.mapRemoves) this.mapRemoves.delete(Yt), this.mirror.removeNodeFromMap(Yt);
              for (const Yt of this.movedSet) CB(this.removesSubTreeCache, Yt) && !this.movedSet.has(ct.parentNode(Yt)) || Nt(Yt);
              for (const Yt of this.addedSet) VB(this.droppedSet, Yt) || CB(this.removesSubTreeCache, Yt) ? VB(this.movedSet, Yt) ? Nt(Yt) : this.droppedSet.add(Yt) : Nt(Yt);
              let gt = null;
              for (; Bt.length;) {
                let tt = null;
                if (gt) {
                  const rt = this.mirror.getId(ct.parentNode(gt.value)),
                    Bt = kt(gt.value); - 1 !== rt && -1 !== Bt && (tt = gt)
                }
                if (!tt) {
                  let rt = Bt.tail;
                  for (; rt;) {
                    const Bt = rt;
                    if (rt = rt.previous, Bt) {
                      const rt = this.mirror.getId(ct.parentNode(Bt.value));
                      if (-1 === kt(Bt.value)) continue;
                      if (-1 !== rt) {
                        tt = Bt;
                        break
                      } {
                        const rt = ct.parentNode(Bt.value);
                        if (rt && rt.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const kt = ct.host(rt);
                          if (-1 !== this.mirror.getId(kt)) {
                            tt = Bt;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!tt) {
                  for (; Bt.head;) Bt.removeNode(Bt.head.value);
                  break
                }
                gt = tt.previous, Bt.removeNode(tt.value), Nt(tt.value)
              }
              const Lt = {
                texts: this.texts.filter((tt => !this.isBlockedAtEmission(tt.node))).map((tt => {
                  const rt = tt.node,
                    Bt = ct.parentNode(rt);
                  return Bt && "TEXTAREA" === Bt.tagName && this.genTextAreaValueMutation(Bt), {
                    id: this.mirror.getId(rt),
                    value: tt.value
                  }
                })).filter((tt => !rt.has(tt.id))).filter((tt => this.mirror.has(tt.id))),
                attributes: this.attributes.filter((tt => !this.isBlockedAtEmission(tt.node))).map((tt => {
                  const {
                    attributes: rt
                  } = tt;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof rt.style) {
                    const Bt = JSON.stringify(tt.styleDiff),
                      kt = JSON.stringify(tt._unchangedStyles);
                    rt.style.length > Bt.length && (Bt + kt).split("var(").length === rt.style.split("var(").length && (rt.style = tt.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [kt, St] of Object.entries(rt))
                      if ("string" == typeof St || null === St) {
                        var Bt;
                        rt[kt] = hr({
                          element: tt.node,
                          name: kt,
                          value: St,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (Bt = this.generatedAttributes.get(tt.node)) || void 0 === Bt ? void 0 : Bt.has(kt)
                        })
                      } return {
                    id: this.mirror.getId(tt.node),
                    attributes: rt
                  }
                })).filter((tt => !rt.has(tt.id))).filter((tt => this.mirror.has(tt.id))),
                removes: this.removes,
                adds: tt
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (Lt.texts.length || Lt.attributes.length || Lt.removes.length || Lt.adds.length) && this.mutationCb(Lt)
            })), Nr(this, "bufferBelongsToIframe", (tt => this.doc === tt.contentDocument)), Nr(this, "genTextAreaValueMutation", (tt => {
              let rt = this.attributeMap.get(tt);
              rt || (rt = {
                node: tt,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(rt), this.attributeMap.set(tt, rt));
              const Bt = Array.from(ct.childNodes(tt), (tt => ct.textContent(tt) || "")).join("");
              rt.attributes.value = Xr({
                element: tt,
                maskInputOptions: this.maskInputOptions,
                tagName: tt.tagName,
                type: jr(tt),
                value: Bt,
                maskInputFn: this.maskInputFn
              })
            })), Nr(this, "processMutation", (tt => {
              if (!XB(tt.target, this.mirror, this.slimDOMOptions)) switch (tt.type) {
                case "characterData": {
                  const rt = ct.textContent(tt.target);
                  ZB(tt.target, this.blockClass, this.blockSelector, !1) || rt === tt.oldValue || this.texts.push({
                    value: Ir(tt.target, this.maskTextClass, this.maskTextSelector, !0) && rt ? this.maskTextFn ? this.maskTextFn(rt, KB(tt.target)) : rt.replace(/[\S]/g, "*") : rt,
                    node: tt.target
                  });
                  break
                }
                case "attributes": {
                  var rt;
                  const kt = tt.target,
                    St = Qr(kt.tagName),
                    Nt = tt.attributeName,
                    gt = null !== (rt = tt.attributeNamespace) && void 0 !== rt ? rt : null;
                  let Lt = function(tt, rt, Bt) {
                      if (!Bt) return rt;
                      const kt = tt.getAttributeNodeNS(Bt, rt);
                      if (kt) return kt.name;
                      if ("http://www.w3.org/1999/xlink" === Bt) return `xlink:${rt}`;
                      if ("http://www.w3.org/XML/1998/namespace" === Bt) return `xml:${rt}`;
                      if ("http://www.w3.org/2000/xmlns/" === Bt) return "xmlns" === rt ? rt : `xmlns:${rt}`;
                      const St = tt.lookupPrefix(Bt);
                      return St ? `${St}:${rt}` : rt
                    }(kt, Nt, gt),
                    Yt = gt ? kt.getAttributeNS(gt, Nt) : tt.target.getAttribute(Nt);
                  if ("value" === Lt) {
                    const tt = kt,
                      rt = jr(tt);
                    Yt = Xr({
                      element: tt,
                      maskInputOptions: this.maskInputOptions,
                      tagName: kt.tagName,
                      type: rt,
                      value: Yt,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (ZB(tt.target, this.blockClass, this.blockSelector, !1) || Yt === tt.oldValue) return;
                  let Dt = this.attributeMap.get(tt.target);
                  const dt = "iframe" === St && "src" === Lt;
                  if (dt && !this.keepIframeSrcFn(Yt) && kt.contentDocument) return;
                  if ("type" === Lt && "input" === St && "password" === (tt.oldValue || "").toLowerCase() && kt.setAttribute("data-rr-is-password", "true"), !er(St, Lt)) {
                    var Bt;
                    Dt || (Dt = {
                      node: tt.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(Dt), this.attributeMap.set(tt.target, Dt));
                    const rt = or(this.doc, St, Qr(Lt), Yt, kt, this.dataURLOptions);
                    if (dt && !this.keepIframeSrcFn(Yt) && (Lt = "rr_src"), Dt.attributes[Lt] = rt, null === (Bt = this.generatedAttributes.get(tt.target)) || void 0 === Bt || Bt.delete(Lt), "style" === Lt) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (tt) {
                        this.unattachedDoc = this.doc
                      }
                      const rt = this.unattachedDoc.createElement("span"),
                        Bt = kt.style;
                      tt.oldValue && (rt.style.cssText = tt.oldValue);
                      for (const tt of Array.from(Bt)) {
                        const kt = Bt.getPropertyValue(tt),
                          St = Bt.getPropertyPriority(tt);
                        kt !== rt.style.getPropertyValue(tt) || St !== rt.style.getPropertyPriority(tt) ? Dt.styleDiff[tt] = "" === St ? kt : [kt, St] : Dt._unchangedStyles[tt] = [kt, St]
                      }
                      for (const tt of Array.from(rt.style)) "" === Bt.getPropertyValue(tt) && (Dt.styleDiff[tt] = !1)
                    } else if ("open" === Lt && "dialog" === St) {
                      Dt.attributes.rr_open_mode = kt.matches("dialog:modal") ? "modal" : "non-modal";
                      let rt = this.generatedAttributes.get(tt.target);
                      rt || (rt = new Set, this.generatedAttributes.set(tt.target, rt)), rt.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (ZB(tt.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === tt.target.tagName) return void this.genTextAreaValueMutation(tt.target);
                  tt.addedNodes.forEach((rt => this.genAdds(rt, tt.target))), tt.removedNodes.forEach((rt => {
                    const Bt = this.mirror.getId(rt),
                      kt = Lr(tt.target) ? this.mirror.getId(ct.host(tt.target)) : this.mirror.getId(tt.target);
                    ZB(tt.target, this.blockClass, this.blockSelector, !1) || XB(rt, this.mirror, this.slimDOMOptions) || ! function(tt, rt) {
                      return -1 !== rt.getId(tt)
                    }(rt, this.mirror) || (this.addedSet.has(rt) ? (sB(this.addedSet, rt), this.droppedSet.add(rt)) : this.addedSet.has(tt.target) && -1 === Bt || QB(tt.target, this.mirror) || (this.movedSet.has(rt) && this.movedMap[pB(Bt, kt)] ? sB(this.movedSet, rt) : (this.removes.push({
                      parentId: kt,
                      id: Bt,
                      isShadow: !(!Lr(tt.target) || !Yr(tt.target)) || void 0
                    }), function(tt, rt) {
                      const Bt = [tt];
                      for (; Bt.length;) {
                        const tt = Bt.pop();
                        rt.has(tt) || (rt.add(tt), ct.childNodes(tt).forEach((tt => Bt.push(tt))))
                      }
                    }(rt, this.removesSubTreeCache))), this.mapRemoves.add(rt))
                  }))
              }
            })), Nr(this, "genAdds", ((tt, rt) => {
              if (!this.processedNodeManager.inOtherBuffer(tt, this)) {
                if (this.addedSet.has(tt)) return this.addedSet.delete(tt), void this.addedSet.add(tt);
                if (!this.movedSet.has(tt)) {
                  if (this.mirror.hasNode(tt)) {
                    if (XB(tt, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(tt);
                    let Bt = null;
                    rt && this.mirror.hasNode(rt) && (Bt = this.mirror.getId(rt)), Bt && -1 !== Bt && (this.movedMap[pB(this.mirror.getId(tt), Bt)] = !0)
                  } else this.addedSet.add(tt), this.droppedSet.delete(tt);
                  if (!ZB(tt, this.blockClass, this.blockSelector, !1)) {
                    if (tt.nodeType === tt.TEXT_NODE) return;
                    const rt = ct.childNodes(tt);
                    for (let tt = 0, Bt = rt.length; Bt > tt; tt++) {
                      const Bt = rt[tt];
                      Bt && this.genAdds(Bt)
                    }
                    if (jB(tt)) {
                      const rt = ct.childNodes(ct.shadowRoot(tt));
                      for (let Bt = 0, kt = rt.length; kt > Bt; Bt++) {
                        const kt = rt[Bt];
                        kt && (this.processedNodeManager.add(kt, this), this.genAdds(kt, tt))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(tt) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((rt => {
              this[rt] = tt[rt]
            })), this.canvasManager.acquire()
          }
          freeze() {
            this.frozen = !0, this.canvasManager.freeze()
          }
          unfreeze() {
            this.frozen = !1, this.canvasManager.unfreeze(), this.emit()
          }
          isFrozen() {
            return this.frozen
          }
          lock() {
            this.locked = !0, this.canvasManager.lock()
          }
          unlock() {
            this.locked = !1, this.canvasManager.unlock(), this.emit()
          }
          reset() {
            this.releaseCanvasManager()
          }
          releaseCanvasManager() {
            this.canvasManagerReleased || (this.canvasManagerReleased = !0, this.canvasManager.reset())
          }
          bufferDoc() {
            return this.doc
          }
          destroy() {
            for (const tt of this.mapRemoves) this.mapRemoves.delete(tt), this.mirror.removeNodeFromMap(tt)
          }
          isBlockedAtEmission(tt) {
            const rt = this.blockClass,
              Bt = rt && "string" != typeof rt && (rt.global || rt.sticky) ? new RegExp(rt) : null;
            for (; tt;) {
              if (Bt && (Bt.lastIndex = 0), ZB(tt, Bt || rt, this.blockSelector, !0)) return !0;
              const kt = "getRootNode" in tt ? ct.getRootNode(tt) : null;
              tt = (null == kt ? void 0 : kt.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? ct.host(kt) : null
            }
            return !1
          }
        };

      function sB(tt, rt) {
        const Bt = [rt];
        for (; Bt.length;) {
          const rt = Bt.pop();
          if (tt.delete(rt), rt.nodeType === rt.TEXT_NODE) continue;
          const kt = ct.childNodes(rt);
          for (let tt = 0, St = kt.length; St > tt; tt++) {
            const rt = kt[tt];
            rt && Bt.push(rt)
          }
        }
      }

      function CB(tt, rt, Bt) {
        return 0 !== tt.size && function(tt, rt) {
          const Bt = ct.parentNode(rt);
          return !!Bt && tt.has(Bt)
        }(tt, rt)
      }

      function VB(tt, rt) {
        if (0 === tt.size) return !1;
        let Bt = ct.parentNode(rt);
        for (; Bt;) {
          if (tt.has(Bt)) return !0;
          Bt = ct.parentNode(Bt)
        }
        return !1
      }
      var TB = function(tt) {
          let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return yB ? function() {
            try {
              return tt(...arguments)
            } catch (tt) {
              if (yB && !0 === yB(tt, rt)) return;
              throw tt
            }
          } : tt
        },
        uB = [];

      function JB(tt) {
        try {
          if ("composedPath" in tt) {
            const rt = tt.composedPath();
            if (rt.length) return rt[0]
          } else if ("path" in tt && tt.path.length) return tt.path[0]
        } catch (tt) {}
        return tt && tt.target
      }

      function AB(tt, rt) {
        const Bt = new aB;
        let kt;
        Bt.init(tt);
        try {
          kt = new(jt())(TB(Bt.processMutations.bind(Bt)));
          const St = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return tt.attributeFilter && tt.attributeFilter.length > 0 && (St.attributeFilter = tt.attributeFilter), kt.observe(rt, St), uB.push(Bt), {
            observer: kt,
            buffer: Bt
          }
        } catch (tt) {
          try {
            null == kt || kt.disconnect(), Bt.destroy(), Bt.reset()
          } catch (tt) {}
          throw tt
        }
      }

      function qB(tt) {
        let {
          scrollCb: rt,
          doc: Bt,
          mirror: kt,
          blockClass: St,
          blockSelector: Nt,
          sampling: gt
        } = tt;
        const Lt = new Map,
          Yt = tt => {
            const gt = JB(tt);
            if (!gt || ZB(gt, St, Nt, !0)) return;
            const Yt = kt.getId(gt);
            let Dt, dt;
            if (gt === Bt && Bt.defaultView) {
              const tt = iB(Bt.defaultView);
              Dt = tt.left, dt = tt.top
            } else Dt = gt.scrollLeft, dt = gt.scrollTop;
            const xt = `${Dt},${dt}`;
            Lt.get(Yt) !== xt && (Lt.set(Yt, xt), rt({
              id: Yt,
              x: Dt,
              y: dt
            }))
          },
          Dt = [gB("scroll", TB(nB(TB((tt => Yt(tt))), gt.scroll || 100)), Bt)];
        return "onscrollend" in Bt && Dt.push(gB("scrollend", TB(Yt), Bt)), () => Dt.forEach((tt => tt()))
      }

      function zB(tt, rt) {
        for (let Bt = uB.length - 1; Bt >= 0; Bt--) {
          const kt = uB[Bt];
          if (!kt) continue;
          let St = kt.bufferBelongsToIframe(tt);
          !St && rt && rt.has(kt.bufferDoc()) && (St = !0), St && (kt.reset(), uB.splice(Bt, 1))
        }
      }
      var lB = ["INPUT", "TEXTAREA", "SELECT"],
        oB = new WeakMap;

      function eB(tt) {
        return function tt(rt, Bt) {
          if (RB("CSSGroupingRule") && rt.parentRule instanceof CSSGroupingRule || RB("CSSMediaRule") && rt.parentRule instanceof CSSMediaRule || RB("CSSSupportsRule") && rt.parentRule instanceof CSSSupportsRule || RB("CSSConditionRule") && rt.parentRule instanceof CSSConditionRule) {
            const kt = Array.from(rt.parentRule.cssRules).indexOf(rt);
            return Bt.unshift(kt), tt(rt.parentRule, Bt)
          }
          if (rt.parentStyleSheet) {
            const tt = Array.from(rt.parentStyleSheet.cssRules).indexOf(rt);
            Bt.unshift(tt)
          }
          return Bt
        }(tt, [])
      }

      function HB(tt, rt, Bt) {
        let kt, St;
        return tt ? (tt.ownerNode ? kt = rt.getId(tt.ownerNode) : St = Bt.getId(tt), {
          styleId: St,
          id: kt
        }) : {}
      }

      function vB(tt, rt) {
        let {
          mirror: Bt,
          stylesheetManager: kt
        } = tt;
        var St, Nt;
        let gt = null;
        gt = Bt.getId("#document" === rt.nodeName ? rt : ct.host(rt));
        const Lt = "#document" === rt.nodeName ? null === (St = rt.defaultView) || void 0 === St ? void 0 : St.Document : null === (Nt = rt.ownerDocument) || void 0 === Nt || null === (Nt = Nt.defaultView) || void 0 === Nt ? void 0 : Nt.ShadowRoot,
          Yt = (null == Lt ? void 0 : Lt.prototype) ? Object.getOwnPropertyDescriptor(null == Lt ? void 0 : Lt.prototype, "adoptedStyleSheets") : void 0;
        return null !== gt && -1 !== gt && Lt && Yt ? (Object.defineProperty(rt, "adoptedStyleSheets", {
          configurable: Yt.configurable,
          enumerable: Yt.enumerable,
          get() {
            var tt;
            return null === (tt = Yt.get) || void 0 === tt ? void 0 : tt.call(this)
          },
          set(tt) {
            let rt;
            try {
              var Bt;
              rt = null === (Bt = Yt.set) || void 0 === Bt ? void 0 : Bt.call(this, tt)
            } catch (tt) {
              if (tt && "object" == typeof tt && "NotAllowedError" === tt.name) return;
              throw tt
            }
            if (null !== gt && -1 !== gt) try {
              kt.adoptStyleSheets(tt, gt)
            } catch (tt) {}
            return rt
          }
        }), TB((() => {
          Object.defineProperty(rt, "adoptedStyleSheets", {
            configurable: Yt.configurable,
            enumerable: Yt.enumerable,
            get: Yt.get,
            set: Yt.set
          })
        }))) : () => {}
      }
      var IB = new Set;

      function GB(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Bt = tt.doc.defaultView;
        if (!Bt) return () => {};
        let St, Nt;
        ! function(tt, rt) {
          const {
            mutationCb: Bt,
            mousemoveCb: kt,
            mouseInteractionCb: St,
            scrollCb: Nt,
            viewportResizeCb: gt,
            inputCb: Lt,
            mediaInteractionCb: Yt,
            styleSheetRuleCb: Dt,
            styleDeclarationCb: dt,
            canvasMutationCb: xt,
            fontCb: nt,
            selectionCb: Ut,
            customElementCb: Mt
          } = tt;
          tt.mutationCb = function() {
            rt.mutation && rt.mutation(...arguments), Bt(...arguments)
          }, tt.mousemoveCb = function() {
            rt.mousemove && rt.mousemove(...arguments), kt(...arguments)
          }, tt.mouseInteractionCb = function() {
            rt.mouseInteraction && rt.mouseInteraction(...arguments), St(...arguments)
          }, tt.scrollCb = function() {
            rt.scroll && rt.scroll(...arguments), Nt(...arguments)
          }, tt.viewportResizeCb = function() {
            rt.viewportResize && rt.viewportResize(...arguments), gt(...arguments)
          }, tt.inputCb = function() {
            rt.input && rt.input(...arguments), Lt(...arguments)
          }, tt.mediaInteractionCb = function() {
            rt.mediaInteaction && rt.mediaInteaction(...arguments), Yt(...arguments)
          }, tt.styleSheetRuleCb = function() {
            rt.styleSheetRule && rt.styleSheetRule(...arguments), Dt(...arguments)
          }, tt.styleDeclarationCb = function() {
            rt.styleDeclaration && rt.styleDeclaration(...arguments), dt(...arguments)
          }, tt.canvasMutationCb = function() {
            rt.canvasMutation && rt.canvasMutation(...arguments), xt(...arguments)
          }, tt.fontCb = function() {
            rt.font && rt.font(...arguments), nt(...arguments)
          }, tt.selectionCb = function() {
            rt.selection && rt.selection(...arguments), Ut(...arguments)
          }, tt.customElementCb = function() {
            rt.customElement && rt.customElement(...arguments), Mt(...arguments)
          }
        }(tt, rt);
        const gt = [],
          Lt = TB((() => {
            try {
              if (Nt) try {
                Nt.destroy(), Nt.reset()
              } finally {
                const tt = uB.indexOf(Nt); - 1 !== tt && uB.splice(tt, 1)
              }
              tt.shadowDomManager.resetForDoc(tt.doc), null == St || St.disconnect()
            } finally {
              DB(gt)
            }
          })),
          xt = (tt, rt) => {
            const Bt = TB((() => {
              try {
                return rt()
              } catch (rt) {
                throw IB.add(tt), rt
              }
            }))();
            "function" == typeof Bt && gt.push(Bt)
          };
        try {
          if (tt.recordDOM && xt("mutation", (() => {
              const rt = AB(tt, tt.doc);
              St = rt.observer, Nt = rt.buffer
            })), xt("move", (() => function(tt) {
              let {
                mousemoveCb: rt,
                sampling: Bt,
                doc: kt,
                mirror: St
              } = tt;
              if (!1 === Bt.mousemove) return () => {};
              const Nt = "number" == typeof Bt.mousemove ? Bt.mousemove : 50,
                gt = "number" == typeof Bt.mousemoveCallback ? Bt.mousemoveCallback : 500;
              let Lt, Dt = [];
              const dt = nB(TB((tt => {
                  const Bt = Date.now() - Lt;
                  rt(Dt.map((tt => (tt.timeOffset -= Bt, tt))), tt), Dt = [], Lt = null
                })), gt),
                xt = TB(nB(TB((tt => {
                  const rt = JB(tt),
                    {
                      clientX: Bt,
                      clientY: kt
                    } = wB(tt) ? tt.changedTouches[0] : tt;
                  Lt || (Lt = MB()), Dt.push({
                    x: Bt,
                    y: kt,
                    id: St.getId(rt),
                    timeOffset: MB() - Lt
                  }), dt("undefined" != typeof DragEvent && tt instanceof DragEvent ? Yt.Drag : tt instanceof MouseEvent ? Yt.MouseMove : Yt.TouchMove)
                })), Nt, {
                  trailing: !1
                })),
                nt = [gB("mousemove", xt, kt), gB("touchmove", xt, kt), gB("drag", xt, kt)];
              return TB((() => {
                nt.forEach((tt => tt()))
              }))
            }(tt))), xt("mouseInteraction", (() => function(tt) {
              let {
                mouseInteractionCb: rt,
                doc: Bt,
                mirror: St,
                blockClass: Nt,
                blockSelector: gt,
                sampling: Lt
              } = tt;
              if (!1 === Lt.mouseInteraction) return () => {};
              const Yt = !0 === Lt.mouseInteraction || void 0 === Lt.mouseInteraction ? {} : Lt.mouseInteraction,
                xt = [];
              let nt = null;
              return Object.keys(Dt).filter((tt => Number.isNaN(Number(tt)) && !tt.endsWith("_Departed") && !1 !== Yt[tt])).forEach((tt => {
                let Lt = Qr(tt);
                const Yt = (tt => Bt => {
                  const Lt = JB(Bt);
                  if (ZB(Lt, Nt, gt, !0)) return;
                  let Yt = null,
                    xt = tt;
                  if ("pointerType" in Bt) {
                    switch (Bt.pointerType) {
                      case "mouse":
                        Yt = dt.Mouse;
                        break;
                      case "touch":
                        Yt = dt.Touch;
                        break;
                      case "pen":
                        Yt = dt.Pen
                    }
                    Yt === dt.Touch && (Dt[tt] === Dt.MouseDown ? xt = "TouchStart" : Dt[tt] === Dt.MouseUp && (xt = "TouchEnd"))
                  } else wB(Bt) && (Yt = dt.Touch);
                  null !== Yt ? (nt = Yt, (xt.startsWith("Touch") && Yt === dt.Touch || xt.startsWith("Mouse") && Yt === dt.Mouse) && (Yt = null)) : Dt[tt] === Dt.Click && (Yt = nt, nt = null);
                  const Ut = wB(Bt) ? Bt.changedTouches[0] : Bt;
                  if (!Ut) return;
                  const Mt = St.getId(Lt),
                    {
                      clientX: it,
                      clientY: Wt
                    } = Ut;
                  TB(rt)(kt({
                    type: Dt[xt],
                    id: Mt,
                    x: it,
                    y: Wt
                  }, null !== Yt && {
                    pointerType: Yt
                  }))
                })(tt);
                if (window.PointerEvent) switch (Dt[tt]) {
                  case Dt.MouseDown:
                  case Dt.MouseUp:
                    Lt = Lt.replace("mouse", "pointer");
                    break;
                  case Dt.TouchStart:
                  case Dt.TouchEnd:
                    return
                }
                xt.push(gB(Lt, Yt, Bt))
              })), TB((() => {
                xt.forEach((tt => tt()))
              }))
            }(tt))), xt("scroll", (() => qB(tt))), xt("viewportResize", (() => function(tt, rt) {
              let {
                viewportResizeCb: Bt
              } = tt, {
                win: kt
              } = rt, St = -1, Nt = -1;
              return gB("resize", TB(nB(TB((() => {
                const tt = WB(),
                  rt = fB();
                St === tt && Nt === rt || (Bt({
                  width: Number(rt),
                  height: Number(tt)
                }), St = tt, Nt = rt)
              })), 200)), kt)
            }(tt, {
              win: Bt
            }))), xt("input", (() => function(tt) {
              let {
                inputCb: rt,
                doc: Bt,
                mirror: St,
                blockClass: Nt,
                blockSelector: gt,
                ignoreClass: Lt,
                ignoreSelector: Yt,
                maskInputOptions: Dt,
                maskInputFn: dt,
                sampling: xt,
                userTriggeredOnInput: nt
              } = tt;

              function Ut(tt) {
                let rt = JB(tt);
                const kt = tt.isTrusted,
                  St = Bt.defaultView;
                if (rt && St && !(rt instanceof St.HTMLElement)) return;
                const xt = rt && rt.tagName;
                if (rt && "OPTION" === xt && (rt = ct.parentElement(rt)), !rt || !xt || 0 > lB.indexOf(xt) || ZB(rt, Nt, gt, !0)) return;
                if (rt.classList.contains(Lt) || Yt && rt.matches(Yt)) return;
                let Ut = rt.value,
                  it = !1;
                const Wt = jr(rt) || "";
                "radio" === Wt || "checkbox" === Wt ? it = rt.checked : (Dt[xt.toLowerCase()] || Dt[Wt]) && (Ut = Xr({
                  element: rt,
                  maskInputOptions: Dt,
                  tagName: xt,
                  type: Wt,
                  value: Ut,
                  maskInputFn: dt
                })), Mt(rt, nt ? {
                  text: Ut,
                  isChecked: it,
                  userTriggered: kt
                } : {
                  text: Ut,
                  isChecked: it
                });
                const ft = rt.name;
                "radio" === Wt && ft && it && Bt.querySelectorAll(`input[type="radio"][name="${ft}"]`).forEach((tt => {
                  if (tt !== rt) {
                    const rt = tt.value;
                    Mt(tt, nt ? {
                      text: rt,
                      isChecked: !it,
                      userTriggered: !1
                    } : {
                      text: rt,
                      isChecked: !it
                    })
                  }
                }))
              }

              function Mt(tt, Bt) {
                const Nt = oB.get(tt);
                if (!Nt || Nt.text !== Bt.text || Nt.isChecked !== Bt.isChecked) {
                  oB.set(tt, Bt);
                  const Nt = St.getId(tt);
                  TB(rt)(kt(kt({}, Bt), {}, {
                    id: Nt
                  }))
                }
              }
              const it = ("last" === xt.input ? ["change"] : ["input", "change"]).map((tt => gB(tt, TB(Ut), Bt))),
                Wt = Bt.defaultView;
              if (!Wt) return () => {
                it.forEach((tt => tt()))
              };
              const ft = Wt.Object.getOwnPropertyDescriptor(Wt.HTMLInputElement.prototype, "value");
              return ft && ft.set && it.push(...[
                [Wt.HTMLInputElement.prototype, "value"],
                [Wt.HTMLInputElement.prototype, "checked"],
                [Wt.HTMLSelectElement.prototype, "value"],
                [Wt.HTMLTextAreaElement.prototype, "value"],
                [Wt.HTMLSelectElement.prototype, "selectedIndex"],
                [Wt.HTMLOptionElement.prototype, "selected"]
              ].map((tt => UB(tt[0], tt[1], {
                set() {
                  TB(Ut)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, Wt)))), TB((() => {
                DB(it)
              }))
            }(tt))), xt("mediaInteraction", (() => function(tt) {
              let {
                mediaInteractionCb: rt,
                blockClass: Bt,
                blockSelector: kt,
                mirror: St,
                sampling: Nt,
                doc: gt
              } = tt;
              const Lt = TB((tt => nB(TB((Nt => {
                  const gt = JB(Nt);
                  if (!gt || ZB(gt, Bt, kt, !0)) return;
                  const {
                    currentTime: Lt,
                    volume: Yt,
                    muted: Dt,
                    playbackRate: dt,
                    loop: xt
                  } = gt;
                  rt({
                    type: tt,
                    id: St.getId(gt),
                    currentTime: Lt,
                    volume: Yt,
                    muted: Dt,
                    playbackRate: dt,
                    loop: xt
                  })
                })), Nt.media || 500))),
                Yt = [gB("play", Lt(nt.Play), gt), gB("pause", Lt(nt.Pause), gt), gB("seeked", Lt(nt.Seeked), gt), gB("volumechange", Lt(nt.VolumeChange), gt), gB("ratechange", Lt(nt.RateChange), gt)];
              return TB((() => {
                Yt.forEach((tt => tt()))
              }))
            }(tt))), tt.recordDOM) {
            const rt = function(tt) {
              const rt = new Map,
                Bt = new Set;
              let kt = !0;
              const St = tt => {
                  if (kt) try {
                    tt()
                  } catch (tt) {}
                },
                Nt = tt => {
                  var Bt;
                  const kt = rt.get(tt);
                  if (kt) {
                    for (; null === (Bt = kt[0]) || void 0 === Bt ? void 0 : Bt.ready;) {
                      const tt = kt.shift();
                      (null == tt ? void 0 : tt.emit) && St(tt.emit)
                    }
                    0 === kt.length && rt.delete(tt)
                  }
                };
              return {
                queueMutation(tt, Bt) {
                  if (!tt) return void St(Bt);
                  const kt = rt.get(tt);
                  kt ? (kt.push({
                    emit: Bt,
                    ready: !0
                  }), Nt(tt)) : St(Bt)
                },
                queuePendingMutation(gt, Lt, Yt) {
                  if (!kt) return () => {};
                  let Dt = rt.get(gt);
                  Dt || (Dt = [], rt.set(gt, Dt));
                  const dt = {
                    emit: Lt,
                    ready: !1
                  };
                  Dt.push(dt);
                  let xt, nt = !1,
                    Ut = !1;
                  const Mt = () => {
                    nt || Ut || (nt = !0, void 0 !== xt && Bt.delete(xt), dt.ready = !0, dt.emit = void 0, Nt(gt))
                  };
                  try {
                    xt = tt.setTimeout(Mt, 5e3), nt || Ut ? tt.clearTimeout(xt) : Bt.add(xt)
                  } catch (tt) {
                    Mt()
                  }
                  return rt => {
                    !Ut && kt && (Ut = !0, void 0 !== xt && (tt.clearTimeout(xt), Bt.delete(xt)), nt ? rt && St(Yt) : (dt.ready = !0, rt || (dt.emit = void 0), Nt(gt)))
                  }
                },
                reset() {
                  kt = !1, Bt.forEach((rt => tt.clearTimeout(rt))), Bt.clear(), rt.clear()
                }
              }
            }(Bt);
            gt.push(rt.reset), xt("styleSheet", (() => function(tt, rt) {
              let {
                styleSheetRuleCb: Bt,
                mirror: kt,
                stylesheetManager: St
              } = tt, {
                win: Nt,
                mutationQueue: gt
              } = rt;
              if (!Nt.CSSStyleSheet || !Nt.CSSStyleSheet.prototype) return () => {};
              const Lt = Nt.CSSStyleSheet.prototype.insertRule;
              Nt.CSSStyleSheet.prototype.insertRule = new Proxy(Lt, {
                apply: TB(((tt, rt, Nt) => {
                  const [Lt] = Nt, Yt = tt.apply(rt, Nt);
                  St.onCssomSheetMutation(rt);
                  const {
                    id: Dt,
                    styleId: dt
                  } = HB(rt, kt, St.styleMirror);
                  return (Dt && -1 !== Dt || dt && -1 !== dt) && gt.queueMutation(rt, (() => Bt({
                    id: Dt,
                    styleId: dt,
                    adds: [{
                      rule: Lt,
                      index: Yt
                    }]
                  }))), Yt
                }), "host")
              }), Nt.CSSStyleSheet.prototype.addRule = function(tt, rt) {
                let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return Nt.CSSStyleSheet.prototype.insertRule.apply(this, [`${tt} { ${rt} }`, Bt])
              };
              const Yt = Nt.CSSStyleSheet.prototype.deleteRule;
              let Dt, dt;
              Nt.CSSStyleSheet.prototype.deleteRule = new Proxy(Yt, {
                apply: TB(((tt, rt, Nt) => {
                  const [Lt] = Nt, Yt = tt.apply(rt, Nt);
                  St.onCssomSheetMutation(rt);
                  const {
                    id: Dt,
                    styleId: dt
                  } = HB(rt, kt, St.styleMirror);
                  return (Dt && -1 !== Dt || dt && -1 !== dt) && gt.queueMutation(rt, (() => Bt({
                    id: Dt,
                    styleId: dt,
                    removes: [{
                      index: Lt
                    }]
                  }))), Yt
                }), "host")
              }), Nt.CSSStyleSheet.prototype.removeRule = function(tt) {
                return Nt.CSSStyleSheet.prototype.deleteRule.apply(this, [tt])
              }, Nt.CSSStyleSheet.prototype.replace && (Dt = Nt.CSSStyleSheet.prototype.replace, Nt.CSSStyleSheet.prototype.replace = new Proxy(Dt, {
                apply: TB(((tt, rt, Nt) => {
                  const [Lt] = Nt, Yt = tt.apply(rt, Nt);
                  try {
                    const tt = null == Yt ? void 0 : Yt.then;
                    if (rt.ownerNode || !Yt || "function" != typeof tt) return Yt;
                    St.onCssomSheetMutation(rt);
                    const {
                      id: Nt,
                      styleId: Dt
                    } = HB(rt, kt, St.styleMirror);
                    if (!(Nt && -1 !== Nt || Dt && -1 !== Dt)) return Yt;
                    const dt = gt.queuePendingMutation(rt, (() => Bt({
                      id: Nt,
                      styleId: Dt,
                      replace: Lt
                    })), (() => {
                      const tt = nr(rt);
                      null !== tt && Bt({
                        id: Nt,
                        styleId: Dt,
                        replace: tt
                      })
                    }));
                    try {
                      tt.call(Yt, (() => dt(!0)), (() => dt(!1)))
                    } catch (Bt) {
                      dt(!1)
                    }
                  } catch (Bt) {}
                  return Yt
                }), "host")
              })), Nt.CSSStyleSheet.prototype.replaceSync && (dt = Nt.CSSStyleSheet.prototype.replaceSync, Nt.CSSStyleSheet.prototype.replaceSync = new Proxy(dt, {
                apply: TB(((tt, rt, Nt) => {
                  const [Lt] = Nt, Yt = tt.apply(rt, Nt);
                  St.onCssomSheetMutation(rt);
                  const {
                    id: Dt,
                    styleId: dt
                  } = HB(rt, kt, St.styleMirror);
                  return (Dt && -1 !== Dt || dt && -1 !== dt) && gt.queueMutation(rt, (() => Bt({
                    id: Dt,
                    styleId: dt,
                    replaceSync: Lt
                  }))), Yt
                }), "host")
              }));
              const xt = {};
              EB("CSSGroupingRule") ? xt.CSSGroupingRule = Nt.CSSGroupingRule : (EB("CSSMediaRule") && (xt.CSSMediaRule = Nt.CSSMediaRule), EB("CSSConditionRule") && (xt.CSSConditionRule = Nt.CSSConditionRule), EB("CSSSupportsRule") && (xt.CSSSupportsRule = Nt.CSSSupportsRule));
              const nt = {};
              return Object.entries(xt).forEach((tt => {
                let [rt, Nt] = tt;
                nt[rt] = {
                  insertRule: Nt.prototype.insertRule,
                  deleteRule: Nt.prototype.deleteRule
                }, Nt.prototype.insertRule = new Proxy(nt[rt].insertRule, {
                  apply: TB(((tt, rt, Nt) => {
                    const [Lt] = Nt, Yt = tt.apply(rt, Nt);
                    St.onCssomSheetMutation(rt.parentStyleSheet);
                    const {
                      id: Dt,
                      styleId: dt
                    } = HB(rt.parentStyleSheet, kt, St.styleMirror);
                    if (rt.parentStyleSheet && (Dt && -1 !== Dt || dt && -1 !== dt)) {
                      const tt = [...eB(rt), Yt];
                      gt.queueMutation(rt.parentStyleSheet, (() => Bt({
                        id: Dt,
                        styleId: dt,
                        adds: [{
                          rule: Lt,
                          index: tt
                        }]
                      })))
                    }
                    return Yt
                  }), "host")
                }), Nt.prototype.deleteRule = new Proxy(nt[rt].deleteRule, {
                  apply: TB(((tt, rt, Nt) => {
                    const [Lt] = Nt, Yt = tt.apply(rt, Nt);
                    St.onCssomSheetMutation(rt.parentStyleSheet);
                    const {
                      id: Dt,
                      styleId: dt
                    } = HB(rt.parentStyleSheet, kt, St.styleMirror);
                    if (rt.parentStyleSheet && (Dt && -1 !== Dt || dt && -1 !== dt)) {
                      const tt = [...eB(rt), Lt];
                      gt.queueMutation(rt.parentStyleSheet, (() => Bt({
                        id: Dt,
                        styleId: dt,
                        removes: [{
                          index: tt
                        }]
                      })))
                    }
                    return Yt
                  }), "host")
                })
              })), TB((() => {
                Nt.CSSStyleSheet.prototype.insertRule = Lt, Nt.CSSStyleSheet.prototype.deleteRule = Yt, Dt && (Nt.CSSStyleSheet.prototype.replace = Dt), dt && (Nt.CSSStyleSheet.prototype.replaceSync = dt), Object.entries(xt).forEach((tt => {
                  let [rt, Bt] = tt;
                  Bt.prototype.insertRule = nt[rt].insertRule, Bt.prototype.deleteRule = nt[rt].deleteRule
                }))
              }))
            }(tt, {
              win: Bt,
              mutationQueue: rt
            }))), xt("adoptedStyleSheet", (() => vB(tt, tt.doc))), xt("styleDeclaration", (() => function(tt, rt) {
              let {
                styleDeclarationCb: Bt,
                mirror: kt,
                ignoreCSSAttributes: St,
                stylesheetManager: Nt
              } = tt, {
                win: gt,
                mutationQueue: Lt
              } = rt;
              const Yt = gt.CSSStyleDeclaration.prototype.setProperty;
              gt.CSSStyleDeclaration.prototype.setProperty = new Proxy(Yt, {
                apply: TB(((tt, rt, gt) => {
                  var Yt;
                  const [Dt, dt, xt] = gt, nt = tt.apply(rt, gt);
                  if (St.has(Dt)) return nt;
                  const Ut = null === (Yt = rt.parentRule) || void 0 === Yt ? void 0 : Yt.parentStyleSheet;
                  Nt.onCssomSheetMutation(Ut);
                  const {
                    id: Mt,
                    styleId: it
                  } = HB(Ut, kt, Nt.styleMirror);
                  if (Mt && -1 !== Mt || it && -1 !== it) {
                    const tt = eB(rt.parentRule);
                    Lt.queueMutation(Ut, (() => Bt({
                      id: Mt,
                      styleId: it,
                      set: {
                        property: Dt,
                        value: dt,
                        priority: xt
                      },
                      index: tt
                    })))
                  }
                  return nt
                }), "host")
              });
              const Dt = gt.CSSStyleDeclaration.prototype.removeProperty;
              return gt.CSSStyleDeclaration.prototype.removeProperty = new Proxy(Dt, {
                apply: TB(((tt, rt, gt) => {
                  var Yt;
                  const [Dt] = gt, dt = tt.apply(rt, gt);
                  if (St.has(Dt)) return dt;
                  const xt = null === (Yt = rt.parentRule) || void 0 === Yt ? void 0 : Yt.parentStyleSheet;
                  Nt.onCssomSheetMutation(xt);
                  const {
                    id: nt,
                    styleId: Ut
                  } = HB(xt, kt, Nt.styleMirror);
                  if (nt && -1 !== nt || Ut && -1 !== Ut) {
                    const tt = eB(rt.parentRule);
                    Lt.queueMutation(xt, (() => Bt({
                      id: nt,
                      styleId: Ut,
                      remove: {
                        property: Dt
                      },
                      index: tt
                    })))
                  }
                  return dt
                }), "host")
              }), TB((() => {
                gt.CSSStyleDeclaration.prototype.setProperty = Yt, gt.CSSStyleDeclaration.prototype.removeProperty = Dt
              }))
            }(tt, {
              win: Bt,
              mutationQueue: rt
            }))), tt.collectFonts && xt("font", (() => function(tt) {
              let {
                fontCb: rt,
                doc: Bt
              } = tt;
              const kt = Bt.defaultView;
              if (!kt) return () => {};
              const St = [],
                Nt = new WeakMap,
                gt = kt.FontFace;
              kt.FontFace = function(tt, rt, Bt) {
                const kt = new gt(tt, rt, Bt);
                return Nt.set(kt, {
                  family: tt,
                  buffer: "string" != typeof rt,
                  descriptors: Bt,
                  fontSource: "string" == typeof rt ? rt : JSON.stringify(Array.from(new Uint8Array(rt)))
                }), kt
              };
              const Lt = Pt(Bt.fonts, "add", (function(tt) {
                return function(Bt) {
                  return setTimeout(TB((() => {
                    const tt = Nt.get(Bt);
                    tt && (rt(tt), Nt.delete(Bt))
                  })), 0), tt.apply(this, [Bt])
                }
              }));
              return St.push((() => {
                kt.FontFace = gt
              })), St.push(Lt), TB((() => {
                St.forEach((tt => tt()))
              }))
            }(tt)))
          }
          xt("selection", (() => function(tt) {
            const {
              doc: rt,
              mirror: Bt,
              blockClass: kt,
              blockSelector: St,
              selectionCb: Nt
            } = tt;
            let gt = !0;
            const Lt = TB((() => {
              const tt = rt.getSelection();
              if (!tt || gt && (null == tt ? void 0 : tt.isCollapsed)) return;
              gt = tt.isCollapsed || !1;
              const Lt = [],
                Yt = tt.rangeCount || 0;
              for (let rt = 0; Yt > rt; rt++) {
                const {
                  startContainer: Nt,
                  startOffset: gt,
                  endContainer: Yt,
                  endOffset: Dt
                } = tt.getRangeAt(rt);
                ZB(Nt, kt, St, !0) || ZB(Yt, kt, St, !0) || Lt.push({
                  start: Bt.getId(Nt),
                  startOffset: gt,
                  end: Bt.getId(Yt),
                  endOffset: Dt
                })
              }
              Nt({
                Kn: Lt
              })
            }));
            return Lt(), gB("selectionchange", Lt)
          }(tt))), xt("customElement", (() => function(tt) {
            let {
              doc: rt,
              customElementCb: Bt
            } = tt;
            const kt = rt.defaultView;
            return kt && kt.customElements ? Pt(kt.customElements, "define", (function(tt) {
              return function(rt, kt, St) {
                try {
                  Bt({
                    define: {
                      name: rt
                    }
                  })
                } catch (tt) {
                  console.warn(`Custom element callback failed for ${rt}`)
                }
                return tt.apply(this, [rt, kt, St])
              }
            })) : () => {}
          }(tt)));
          for (const rt of tt.plugins) xt(`plugin:${rt.name}`, (() => rt.observer(rt.callback, Bt, rt.options)))
        } catch (tt) {
          try {
            Lt()
          } catch (tt) {}
          throw tt
        }
        return Lt
      }

      function RB(tt) {
        return void 0 !== window[tt]
      }

      function EB(tt) {
        return Boolean(void 0 !== window[tt] && window[tt].prototype && "insertRule" in window[tt].prototype && "deleteRule" in window[tt].prototype)
      }
      var tk = class {
          constructor(tt) {
            Nr(this, "generateIdFn", void 0), Nr(this, "iframeRemoteIdToLocalIdMap", new WeakMap), Nr(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = tt
          }
          getId(tt, rt, Bt, kt) {
            if (0 > rt) return rt;
            const St = Bt || this.getRemoteIdToLocalIdMap(tt),
              Nt = kt || this.getLocalIdToRemoteIdMap(tt);
            let gt = St.get(rt);
            return void 0 === gt && (gt = this.generateIdFn(), St.set(rt, gt), Nt.set(gt, rt)), gt
          }
          getIds(tt, rt) {
            const Bt = this.getRemoteIdToLocalIdMap(tt),
              kt = this.getLocalIdToRemoteIdMap(tt);
            return rt.map((rt => this.getId(tt, rt, Bt, kt)))
          }
          getRemoteId(tt, rt, Bt) {
            var kt;
            return "number" != typeof rt || 0 > rt ? rt : null !== (kt = (Bt || this.getLocalIdToRemoteIdMap(tt)).get(rt)) && void 0 !== kt ? kt : -1
          }
          getRemoteIds(tt, rt) {
            const Bt = this.getLocalIdToRemoteIdMap(tt);
            return rt.map((rt => this.getRemoteId(tt, rt, Bt)))
          }
          reset(tt) {
            if (!tt) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(tt), this.iframeLocalIdToRemoteIdMap.delete(tt)
          }
          getRemoteIdToLocalIdMap(tt) {
            let rt = this.iframeRemoteIdToLocalIdMap.get(tt);
            return rt || (rt = new Map, this.iframeRemoteIdToLocalIdMap.set(tt, rt)), rt
          }
          getLocalIdToRemoteIdMap(tt) {
            let rt = this.iframeLocalIdToRemoteIdMap.get(tt);
            return rt || (rt = new Map, this.iframeLocalIdToRemoteIdMap.set(tt, rt)), rt
          }
        },
        rk = class {
          constructor(tt) {
            Nr(this, "iframes", new WeakMap), Nr(this, "crossOriginIframeMap", new WeakMap), Nr(this, "crossOriginIframeMirror", new tk(Vr)), Nr(this, "crossOriginIframeStyleMirror", void 0), Nr(this, "crossOriginIframeRootIdMap", new WeakMap), Nr(this, "mirror", void 0), Nr(this, "mutationCb", void 0), Nr(this, "wrappedEmit", void 0), Nr(this, "loadListener", void 0), Nr(this, "pageHideListener", void 0), Nr(this, "stylesheetManager", void 0), Nr(this, "recordCrossOriginIframes", void 0), Nr(this, "messageHandler", void 0), Nr(this, "nestedIframeListeners", new Map), Nr(this, "attachedWindows", new WeakMap), Nr(this, "attachedDocuments", new WeakMap), Nr(this, "attachedIframes", new Map), Nr(this, "loadListenerDisposers", new WeakMap), Nr(this, "iframeElementsById", new Map), Nr(this, "pageHideHandlers", new WeakMap), this.mutationCb = tt.mutationCb, this.wrappedEmit = tt.wrappedEmit, this.stylesheetManager = tt.stylesheetManager, this.recordCrossOriginIframes = tt.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new tk(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = tt.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(tt) {
            this.iframes.set(tt, !0), tt.contentWindow && this.crossOriginIframeMap.set(tt.contentWindow, tt)
          }
          registerLoadListenerDisposer(tt, rt) {
            let Bt = this.loadListenerDisposers.get(tt);
            Bt || (Bt = new Set, this.loadListenerDisposers.set(tt, Bt)), Bt.add(rt);
            const kt = this.mirror.getId(tt); - 1 !== kt && this.iframeElementsById.set(kt, tt)
          }
          getIframeElementById(tt) {
            var rt, Bt, kt;
            return null !== (rt = null !== (Bt = null === (kt = this.attachedIframes.get(tt)) || void 0 === kt ? void 0 : kt.element) && void 0 !== Bt ? Bt : this.iframeElementsById.get(tt)) && void 0 !== rt ? rt : null
          }
          forgetIframeId(tt) {
            this.attachedIframes.delete(tt), this.iframeElementsById.delete(tt)
          }
          disposeLoadListeners(tt) {
            const rt = this.loadListenerDisposers.get(tt);
            rt && (rt.forEach((tt => YB(tt))), this.loadListenerDisposers.delete(tt))
          }
          removePageHideListener(tt) {
            const rt = this.pageHideHandlers.get(tt);
            rt && (rt.forEach((tt => {
              let {
                win: rt,
                handler: Bt
              } = tt;
              LB(rt, "pagehide", Bt)
            })), this.pageHideHandlers.delete(tt))
          }
          addLoadListener(tt) {
            this.loadListener = tt
          }
          addPageHideListener(tt) {
            this.pageHideListener = tt
          }
          removeLoadListener() {
            this.loadListener = void 0
          }
          trackIframeContent(tt, rt) {
            const Bt = this.mirror.getId(tt);
            return this.attachedIframes.set(Bt, {
              element: tt,
              content: rt
            }), Bt
          }
          attachIframe(tt, rt) {
            var Bt;
            const kt = this.trackIframeContent(tt, rt);
            if (tt.contentDocument) {
              let rt = this.attachedDocuments.get(tt);
              rt || (rt = new Set, this.attachedDocuments.set(tt, rt)), rt.add(tt.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: kt,
                nextId: null,
                node: rt
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const St = tt.contentWindow;
            if (this.recordCrossOriginIframes && St && !this.nestedIframeListeners.has(St)) {
              const rt = this.handleMessage.bind(this);
              YB((() => {
                St.addEventListener("message", rt), this.nestedIframeListeners.set(St, rt);
                let Bt = this.attachedWindows.get(tt);
                Bt || (Bt = new Set, this.attachedWindows.set(tt, Bt)), Bt.add(St)
              }))
            }
            YB((() => {
              const rt = tt.contentWindow;
              if (!rt) return;
              let Bt = this.pageHideHandlers.get(tt);
              if (Bt)
                for (const tt of Bt)
                  if (tt.win === rt) return;
              const kt = () => {
                var rt;
                null === (rt = this.pageHideListener) || void 0 === rt || rt.call(this, tt), tt.contentDocument && this.mirror.removeNodeFromMap(tt.contentDocument)
              };
              rt.addEventListener("pagehide", kt), Bt || (Bt = new Set, this.pageHideHandlers.set(tt, Bt)), Bt.add({
                win: rt,
                handler: kt
              })
            })), null === (Bt = this.loadListener) || void 0 === Bt || Bt.call(this, tt), tt.contentDocument && tt.contentDocument.adoptedStyleSheets && tt.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(tt.contentDocument.adoptedStyleSheets, this.mirror.getId(tt.contentDocument))
          }
          handleMessage(tt) {
            const rt = tt;
            if ("rrweb" !== rt.data.type || rt.origin !== rt.data.origin) return;
            if (!tt.source) return;
            const Bt = this.crossOriginIframeMap.get(tt.source);
            if (!Bt) return;
            const kt = this.transformCrossOriginEvent(Bt, rt.data.event);
            kt && this.wrappedEmit(kt, rt.data.isCheckout)
          }
          transformCrossOriginEvent(tt, rt) {
            switch (rt.type) {
              case Lt.FullSnapshot: {
                this.crossOriginIframeMirror.reset(tt), this.crossOriginIframeStyleMirror.reset(tt), this.replaceIdOnNode(rt.data.node, tt);
                const Bt = rt.data.node.id;
                return this.crossOriginIframeRootIdMap.set(tt, Bt), this.patchRootIdOnNode(rt.data.node, Bt), this.trackIframeContent(tt, rt.data.node), {
                  timestamp: rt.timestamp,
                  type: Lt.IncrementalSnapshot,
                  data: {
                    source: Yt.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(tt),
                      nextId: null,
                      node: rt.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case Lt.Meta:
              case Lt.Load:
              case Lt.DomContentLoaded:
                return !1;
              case Lt.Plugin:
                return rt;
              case Lt.Custom:
                return this.replaceIds(rt.data.payload, tt, ["id", "parentId", "previousId", "nextId"]), rt;
              case Lt.IncrementalSnapshot:
                switch (rt.data.source) {
                  case Yt.Mutation:
                    return rt.data.adds.forEach((rt => {
                      this.replaceIds(rt, tt, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(rt.node, tt);
                      const Bt = this.crossOriginIframeRootIdMap.get(tt);
                      Bt && this.patchRootIdOnNode(rt.node, Bt)
                    })), rt.data.removes.forEach((rt => {
                      this.replaceIds(rt, tt, ["parentId", "id"])
                    })), rt.data.attributes.forEach((rt => {
                      this.replaceIds(rt, tt, ["id"])
                    })), rt.data.texts.forEach((rt => {
                      this.replaceIds(rt, tt, ["id"])
                    })), rt;
                  case Yt.Drag:
                  case Yt.TouchMove:
                  case Yt.MouseMove:
                    return rt.data.positions.forEach((rt => {
                      this.replaceIds(rt, tt, ["id"])
                    })), rt;
                  case Yt.ViewportResize:
                    return !1;
                  case Yt.MediaInteraction:
                  case Yt.MouseInteraction:
                  case Yt.Scroll:
                  case Yt.CanvasMutation:
                  case Yt.Input:
                    return this.replaceIds(rt.data, tt, ["id"]), rt;
                  case Yt.StyleSheetRule:
                  case Yt.StyleDeclaration:
                    return this.replaceIds(rt.data, tt, ["id"]), this.replaceStyleIds(rt.data, tt, ["styleId"]), rt;
                  case Yt.Font:
                    return rt;
                  case Yt.Selection:
                    return rt.data.Kn.forEach((rt => {
                      this.replaceIds(rt, tt, ["start", "end"])
                    })), rt;
                  case Yt.AdoptedStyleSheet:
                    var Bt;
                    return this.replaceIds(rt.data, tt, ["id"]), this.replaceStyleIds(rt.data, tt, ["styleIds"]), null === (Bt = rt.data.styles) || void 0 === Bt || Bt.forEach((rt => {
                      this.replaceStyleIds(rt, tt, ["styleId"])
                    })), rt
                }
            }
            return !1
          }
          replace(tt, rt, Bt, kt) {
            for (const St of kt)(Array.isArray(rt[St]) || "number" == typeof rt[St]) && (rt[St] = Array.isArray(rt[St]) ? tt.getIds(Bt, rt[St]) : tt.getId(Bt, rt[St]));
            return rt
          }
          replaceIds(tt, rt, Bt) {
            return this.replace(this.crossOriginIframeMirror, tt, rt, Bt)
          }
          replaceStyleIds(tt, rt, Bt) {
            return this.replace(this.crossOriginIframeStyleMirror, tt, rt, Bt)
          }
          replaceIdOnNode(tt, rt) {
            this.replaceIds(tt, rt, ["id", "rootId"]), "childNodes" in tt && tt.childNodes.forEach((tt => {
              this.replaceIdOnNode(tt, rt)
            }))
          }
          patchRootIdOnNode(tt, rt) {
            tt.type === Ut.Document || tt.rootId || (tt.rootId = rt), "childNodes" in tt && tt.childNodes.forEach((tt => {
              this.patchRootIdOnNode(tt, rt)
            }))
          }
          removeIframeById(tt) {
            const rt = this.attachedIframes.get(tt),
              Bt = (null == rt ? void 0 : rt.element) || this.iframeElementsById.get(tt) || this.mirror.getNode(tt);
            if (this.iframeElementsById.delete(tt), Bt) {
              const tt = Bt.contentWindow,
                rt = this.attachedWindows.get(Bt);
              rt && (rt.forEach((tt => {
                const rt = this.nestedIframeListeners.get(tt);
                rt && (LB(tt, "message", rt), this.nestedIframeListeners.delete(tt)), this.crossOriginIframeMap.delete(tt)
              })), this.attachedWindows.delete(Bt)), tt && this.nestedIframeListeners.has(tt) && (LB(tt, "message", this.nestedIframeListeners.get(tt)), this.nestedIframeListeners.delete(tt)), tt && this.crossOriginIframeMap.delete(tt), this.iframes.delete(Bt), this.disposeLoadListeners(Bt), this.removePageHideListener(Bt);
              const kt = this.attachedDocuments.get(Bt);
              kt && (kt.forEach((tt => {
                YB((() => this.mirror.removeNodeFromMap(tt)))
              })), YB((() => zB(Bt, kt))), this.attachedDocuments.delete(Bt))
            }
            rt && this.attachedIframes.delete(tt)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const tt = [];
            this.attachedIframes.forEach(((rt, Bt) => {
              this.mirror.has(Bt) || tt.push(Bt)
            })), tt.forEach((tt => this.removeIframeById(tt)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((tt, rt) => {
              let {
                content: Bt
              } = tt;
              this.mirror.has(rt) ? this.mutationCb({
                adds: [{
                  parentId: rt,
                  nextId: null,
                  node: Bt
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(rt)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && LB(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((tt, rt) => {
              LB(rt, "message", tt)
            })), this.nestedIframeListeners.clear();
            const tt = new Set;
            this.iframeElementsById.forEach((rt => tt.add(rt))), this.attachedIframes.forEach((rt => {
              let {
                element: Bt
              } = rt;
              return tt.add(Bt)
            })), tt.forEach((tt => {
              this.disposeLoadListeners(tt), this.removePageHideListener(tt)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        Bk = class {
          constructor(tt) {
            Nr(this, "shadowDoms", new WeakSet), Nr(this, "mutationCb", void 0), Nr(this, "scrollCb", void 0), Nr(this, "bypassOptions", void 0), Nr(this, "mirror", void 0), Nr(this, "restoreHandlers", []), this.mutationCb = tt.mutationCb, this.scrollCb = tt.scrollCb, this.bypassOptions = tt.bypassOptions, this.mirror = tt.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(tt, rt) {
            var Bt, St;
            if (!Yr(tt)) return;
            if (this.shadowDoms.has(tt)) return;
            this.shadowDoms.add(tt);
            const Nt = null !== (Bt = null === (St = ct.host(tt)) || void 0 === St ? void 0 : St.ownerDocument) && void 0 !== Bt ? Bt : rt,
              {
                observer: gt,
                buffer: Lt
              } = AB(kt(kt({}, this.bypassOptions), {}, {
                doc: Nt,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), tt);
            this.restoreHandlers.push({
              doc: Nt,
              handler() {
                gt.disconnect(), Lt.destroy(), Lt.releaseCanvasManager();
                const tt = uB.indexOf(Lt); - 1 !== tt && uB.splice(tt, 1)
              }
            }), this.restoreHandlers.push({
              doc: Nt,
              handler: qB(kt(kt({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: tt,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              tt.adoptedStyleSheets && tt.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(tt.adoptedStyleSheets, this.mirror.getId(ct.host(tt))), this.restoreHandlers.push({
                doc: Nt,
                handler: vB({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, tt)
              })
            }), 0)
          }
          observeAttachShadow(tt) {
            YB((() => {
              const rt = tt.contentWindow,
                Bt = tt.contentDocument;
              rt && Bt && this.patchAttachShadow(rt.Element, Bt)
            }))
          }
          patchAttachShadow(tt, rt) {
            const Bt = this;
            this.restoreHandlers.push({
              doc: rt,
              handler: Pt(tt.prototype, "attachShadow", (function(tt) {
                return function(kt) {
                  const St = tt.call(this, kt),
                    Nt = ct.shadowRoot(this);
                  return Nt && bB(this) && Bt.addShadowRoot(Nt, rt), St
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((tt => {
              let {
                handler: rt
              } = tt;
              try {
                rt()
              } catch (rt) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(tt) {
            const rt = [];
            for (const Bt of this.restoreHandlers)
              if (Bt.doc === tt) try {
                Bt.handler()
              } catch (tt) {} else rt.push(Bt);
            this.restoreHandlers = rt
          }
        },
        kk = "skip-frame";

      function Sk(tt) {
        if ("object" != typeof tt || null === tt) return !1;
        const {
          x: rt,
          y: Bt,
          width: kt,
          height: St
        } = tt;
        return Number.isFinite(rt) && Number.isFinite(Bt) && Number.isFinite(kt) && Number.isFinite(St) && kt >= 0 && St >= 0
      }
      for (var Nk = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", gk = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), Lk = 0; 64 > Lk; Lk++) gk[Nk.charCodeAt(Lk)] = Lk;
      var Yk = function(tt) {
          var rt, Bt = new Uint8Array(tt),
            kt = Bt.length,
            St = "";
          for (rt = 0; kt > rt; rt += 3) St += Nk[Bt[rt] >> 2], St += Nk[(3 & Bt[rt]) << 4 | Bt[rt + 1] >> 4], St += Nk[(15 & Bt[rt + 1]) << 2 | Bt[rt + 2] >> 6], St += Nk[63 & Bt[rt + 2]];
          return kt % 3 == 2 ? St = St.substring(0, St.length - 1) + "=" : kt % 3 == 1 && (St = St.substring(0, St.length - 2) + "=="), St
        },
        Dk = !1,
        dk = new Map,
        xk = (tt, rt, Bt) => {
          if (!tt || !Mk(tt, rt) && "object" != typeof tt) return;
          const kt = function(tt, rt) {
            let Bt = dk.get(tt);
            return Bt || (Bt = new Map, dk.set(tt, Bt)), Bt.has(rt) || Bt.set(rt, []), Bt.get(rt)
          }(Bt, tt.constructor.name);
          let St = kt.indexOf(tt);
          return -1 === St && (St = kt.length, kt.push(tt)), St
        };

      function nk(tt, rt, Bt, kt) {
        if (tt instanceof Array) return tt.map((tt => nk(tt, rt, Bt, kt)));
        if (null === tt) return tt;
        if (tt instanceof Float32Array || tt instanceof Float64Array || tt instanceof Int32Array || tt instanceof Uint32Array || tt instanceof Uint8Array || tt instanceof Uint16Array || tt instanceof Int16Array || tt instanceof Int8Array || tt instanceof Uint8ClampedArray) return {
          rr_type: tt.constructor.name,
          args: [Object.values(tt)]
        };
        if (tt instanceof ArrayBuffer) return {
          rr_type: tt.constructor.name,
          base64: Yk(tt)
        };
        if (tt instanceof DataView) return {
          rr_type: tt.constructor.name,
          args: [nk(tt.buffer, rt, Bt, kt), tt.byteOffset, tt.byteLength]
        };
        if (tt instanceof HTMLImageElement) {
          const rt = tt.constructor.name,
            {
              src: Bt
            } = tt;
          return {
            rr_type: rt,
            src: Bt
          }
        }
        if (tt instanceof HTMLCanvasElement) {
          const rt = "HTMLImageElement";
          let Bt;
          try {
            Bt = tt.toDataURL(kt.type, kt.quality)
          } catch (tt) {
            throw function(tt) {
              "SecurityError" === (null == tt ? void 0 : tt.name) ? Dk || (Dk = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", tt)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", tt)
            }(tt), tt
          }
          return {
            rr_type: rt,
            src: Bt
          }
        }
        return tt instanceof ImageData ? {
          rr_type: tt.constructor.name,
          args: [nk(tt.data, rt, Bt, kt), tt.width, tt.height]
        } : Mk(tt, rt) || "object" == typeof tt ? {
          rr_type: tt.constructor.name,
          index: xk(tt, rt, Bt)
        } : tt
      }
      var Uk = (tt, rt, Bt, kt) => tt.map((tt => nk(tt, rt, Bt, kt))),
        Mk = (tt, rt) => {
          const Bt = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((tt => "function" == typeof rt[tt]));
          return Boolean(Bt.find((Bt => tt instanceof rt[Bt])))
        },
        ik = ["webgl", "webgl2"];

      function Wk(tt) {
        return "nodeType" in tt
      }

      function fk(tt, rt, Bt, St) {
        const Nt = [];
        try {
          if (St) {
            const St = function(tt, rt, Bt) {
              const St = tt.GPUCanvasContext;
              if ((null == St ? void 0 : St.prototype) && "function" == typeof St.prototype.configure) return Pt(St.prototype, "configure", (function(St) {
                return function(Nt) {
                  const gt = function(tt) {
                    const {
                      canvas: rt
                    } = tt;
                    return rt && "object" == typeof rt ? rt : null
                  }(this);
                  if (!gt || Wk(gt) && ZB(gt, rt, Bt, !0)) return St.call(this, Nt);
                  Wk(gt) && !("__context" in gt) && (gt.__context = "webgpu");
                  const Lt = function(tt) {
                    const rt = tt.GPUTextureUsage;
                    return rt ? rt.COPY_SRC | rt.RENDER_ATTACHMENT : null
                  }(tt);
                  return St.call(this, null !== Lt && Nt ? kt(kt({}, Nt), {}, {
                    usage: "number" == typeof Nt.usage ? Nt.usage | Lt : Lt
                  }) : Nt)
                }
              }))
            }(tt, rt, Bt);
            St && Nt.push(St)
          }
          const gt = Pt(tt.HTMLCanvasElement.prototype, "getContext", (function(tt) {
            return function(kt) {
              const Nt = function(tt) {
                return "experimental-webgl" === tt ? "webgl" : tt
              }(kt);
              for (var gt = arguments.length, Lt = new Array(gt > 1 ? gt - 1 : 0), Yt = 1; Yt < gt; Yt++) Lt[Yt - 1] = arguments[Yt];
              if (!ZB(this, rt, Bt, !0) && ("__context" in this || (this.__context = Nt), St && ik.includes(Nt)))
                if (Lt[0] && "object" == typeof Lt[0]) {
                  const tt = Lt[0];
                  tt.preserveDrawingBuffer || (tt.preserveDrawingBuffer = !0)
                } else Lt.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return tt.apply(this, [kt, ...Lt])
            }
          }));
          Nt.push(gt)
        } catch (tt) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          Nt.forEach((tt => tt()))
        }
      }

      function Kk(tt, rt, Bt, kt, St, Nt, gt) {
        const Lt = [],
          Yt = Object.getOwnPropertyNames(tt);
        for (const Dt of Yt)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(Dt)) try {
            if ("function" != typeof tt[Dt]) continue;
            const Yt = Pt(tt, Dt, (function(tt) {
              return function() {
                for (var Lt = arguments.length, Yt = new Array(Lt), dt = 0; dt < Lt; dt++) Yt[dt] = arguments[dt];
                const xt = tt.apply(this, Yt);
                if (xk(xt, Nt, this), this.canvas && "tagName" in this.canvas && !ZB(this.canvas, kt, St, !0)) {
                  let kt;
                  try {
                    kt = Uk(Yt, Nt, this, gt)
                  } catch (tt) {}
                  kt && Bt(this.canvas, {
                    type: rt,
                    property: Dt,
                    args: kt
                  })
                }
                return xt
              }
            }));
            Lt.push(Yt)
          } catch (Nt) {
            const gt = UB(tt, Dt, {
              set(tt) {
                this.canvas && "tagName" in this.canvas && !ZB(this.canvas, kt, St, !0) && Bt(this.canvas, {
                  type: rt,
                  property: Dt,
                  args: [tt],
                  setter: !0
                })
              }
            });
            Lt.push(gt)
          }
        return Lt
      }
      var Zk = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        Xk = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", Zk], {
          type: "text/javascript;charset=utf-8"
        });

      function Qk(tt) {
        let rt;
        try {
          if (rt = Xk && (self.URL || self.webkitURL).createObjectURL(Xk), !rt) throw "";
          const Bt = new Worker(rt, {
            name: null == tt ? void 0 : tt.name
          });
          return Bt.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(rt)
          })), Bt
        } catch (rt) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(Zk), {
            name: null == tt ? void 0 : tt.name
          })
        }
      }
      var wk = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function hk(tt) {
        for (var rt = arguments.length, Bt = new Array(rt > 1 ? rt - 1 : 0), kt = 1; kt < rt; kt++) Bt[kt - 1] = arguments[kt];
        console.warn(`[replay] canvas capture: ${tt}`, ...Bt)
      }
      var Ok, jk, Pk, ck = class {
          onFullSnapshot() {
            var tt;
            null === (tt = this.resetFrameDedup) || void 0 === tt || tt.call(this)
          }
          acquire() {
            this.refCount += 1
          }
          reset() {
            this.refCount > 0 && (this.refCount -= 1), this.refCount > 0 || this.teardown()
          }
          teardown() {
            this.torndown || (this.torndown = !0, this.pendingCanvasMutations.clear(), this.resetObservers && this.resetObservers(), null !== this.rafIdTimestamp && (cancelAnimationFrame(this.rafIdTimestamp), this.rafIdTimestamp = null), null !== this.rafIdFlush && (cancelAnimationFrame(this.rafIdFlush), this.rafIdFlush = null))
          }
          freeze() {
            this.frozen = !0
          }
          unfreeze() {
            this.frozen = !1
          }
          lock() {
            this.locked = !0
          }
          unlock() {
            this.locked = !1
          }
          constructor(tt) {
            Nr(this, "pendingCanvasMutations", new Map), Nr(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), Nr(this, "mirror", void 0), Nr(this, "mutationCb", void 0), Nr(this, "resetObservers", void 0), Nr(this, "frozen", !1), Nr(this, "locked", !1), Nr(this, "rafIdTimestamp", null), Nr(this, "rafIdFlush", null), Nr(this, "refCount", 0), Nr(this, "torndown", !1), Nr(this, "resetFrameDedup", null), Nr(this, "processMutation", ((tt, rt) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(tt) || this.pendingCanvasMutations.set(tt, []), this.pendingCanvasMutations.get(tt).push(rt)
            }));
            const {
              sampling: rt = "all",
              win: Bt,
              blockClass: kt,
              blockSelector: St,
              recordCanvas: Nt,
              dataURLOptions: gt,
              resolutionScale: Lt,
              canvasMasking: Yt
            } = tt;
            this.mutationCb = tt.mutationCb, this.mirror = tt.mirror, Nt && "all" === rt && this.initCanvasMutationObserver(Bt, kt, St, gt), Nt && "number" == typeof rt && this.initCanvasFPSObserver(rt, Bt, kt, St, {
              dataURLOptions: gt,
              resolutionScale: Lt,
              canvasMasking: Yt
            })
          }
          initCanvasFPSObserver(tt, rt, Bt, kt, St) {
            var gt = this;
            if (!("OffscreenCanvas" in rt)) return void hk("disabled because this browser does not support OffscreenCanvas");
            const Lt = "number" == typeof St.resolutionScale && Number.isFinite(St.resolutionScale) ? Math.min(1, Math.max(.1, St.resolutionScale)) : 1,
              Yt = fk(rt, Bt, kt, !0),
              Dt = new Map;
            let dt;
            try {
              dt = new Qk
            } catch (tt) {
              return hk(`disabled because the encode worker did not start. ${wk}`, tt), void Yt()
            }
            let nt = !1;
            dt.onerror = tt => {
              var rt;
              nt = !0, hk(`stopped because the encode worker failed. ${wk}`, tt), cancelAnimationFrame(Wt), null === (rt = dt.terminate) || void 0 === rt || rt.call(dt), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              dt.postMessage({
                resetFrameDedup: !0
              })
            }, dt.onmessage = tt => {
              const {
                id: rt
              } = tt.data;
              if (Dt.set(rt, !1), !("base64" in tt.data)) return;
              const {
                base64: Bt,
                type: kt,
                displayWidth: St,
                displayHeight: Nt
              } = tt.data;
              this.mutationCb({
                id: rt,
                type: xt["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, St, Nt]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: Bt
                      }],
                      type: kt
                    }]
                  }, 0, 0, St, Nt]
                }],
                displayWidth: St,
                displayHeight: Nt
              })
            };
            let Ut = !1,
              Mt = !1;
            const it = 1e3 / tt;
            let Wt, ft = 0;
            const Kt = tt => {
              var Yt;
              nt || (ft && it > tt - ft || (ft = tt, (() => {
                const tt = [],
                  St = rt => {
                    try {
                      rt.querySelectorAll("canvas").forEach((rt => {
                        ZB(rt, Bt, kt, !0) || tt.push(rt)
                      })), rt.querySelectorAll("*").forEach((tt => {
                        tt.shadowRoot && St(tt.shadowRoot)
                      }))
                    } catch (tt) {}
                  };
                return St(rt.document), tt
              })().forEach((Yt = Nt((function*(tt) {
                const rt = gt.mirror.getId(tt);
                if (-1 !== rt && !Dt.get(rt) && 0 !== tt.width && 0 !== tt.height) {
                  Dt.set(rt, !0);
                  try {
                    if (["webgl", "webgl2"].includes(tt.__context)) {
                      var Bt, kt;
                      const St = tt.getContext(tt.__context);
                      if (null == St || null === (Bt = St.isContextLost) || void 0 === Bt ? void 0 : Bt.call(St)) return void Dt.set(rt, !1);
                      !1 === (null == St || null === (kt = St.getContextAttributes()) || void 0 === kt ? void 0 : kt.preserveDrawingBuffer) && St.clear(St.COLOR_BUFFER_BIT)
                    }
                    const Nt = tt.clientWidth || tt.width,
                      gt = tt.clientHeight || tt.height,
                      Yt = Math.max(1, Math.round(Nt * Lt)),
                      xt = Math.max(1, Math.round(gt * Lt)),
                      nt = function(tt, rt, Bt, kt, St, Nt) {
                        if (!tt || "function" != typeof tt.regionsFn) return;
                        let gt;
                        try {
                          gt = tt.regionsFn(rt)
                        } catch (tt) {
                          return kk
                        }
                        if (void 0 === gt) return;
                        if (!Array.isArray(gt) || !gt.every(Sk)) return kk;
                        const Lt = Bt / St,
                          Yt = kt / Nt;
                        return gt.filter((tt => tt.width > 0 && tt.height > 0)).map((tt => {
                          const rt = Math.floor(tt.x * Lt),
                            Bt = Math.floor(tt.y * Yt);
                          return {
                            x: rt,
                            y: Bt,
                            width: Math.ceil((tt.x + tt.width) * Lt) - rt,
                            height: Math.ceil((tt.y + tt.height) * Yt) - Bt
                          }
                        }))
                      }(St.canvasMasking, tt, Yt, xt, Nt, gt);
                    if ("skip-frame" === nt) return Ut || (Ut = !0, hk("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void Dt.set(rt, !1);
                    const Mt = yield createImageBitmap(tt, 1 > Lt ? {
                      resizeWidth: Yt,
                      resizeHeight: xt,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: Yt,
                      resizeHeight: xt
                    });
                    dt.postMessage({
                      id: rt,
                      bitmap: Mt,
                      width: Yt,
                      height: xt,
                      displayWidth: Nt,
                      displayHeight: gt,
                      dataURLOptions: St.dataURLOptions,
                      maskRegions: nt
                    }, [Mt])
                  } catch (tt) {
                    Mt || (Mt = !0, hk("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", tt)), Dt.set(rt, !1)
                  }
                }
              })), function(tt) {
                return Yt.apply(this, arguments)
              }))), Wt = requestAnimationFrame(Kt))
            };
            Wt = requestAnimationFrame(Kt), this.resetObservers = () => {
              var tt;
              Yt(), cancelAnimationFrame(Wt), null === (tt = dt.terminate) || void 0 === tt || tt.call(dt), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(tt, rt, Bt, kt) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const St = fk(tt, rt, Bt, !1),
              Nt = function(tt, rt, Bt, kt, St) {
                const Nt = [],
                  gt = Object.getOwnPropertyNames(rt.CanvasRenderingContext2D.prototype);
                for (const Lt of gt) try {
                  if ("function" != typeof rt.CanvasRenderingContext2D.prototype[Lt]) continue;
                  const gt = Pt(rt.CanvasRenderingContext2D.prototype, Lt, (function(Nt) {
                    return function() {
                      for (var gt = arguments.length, Yt = new Array(gt), Dt = 0; Dt < gt; Dt++) Yt[Dt] = arguments[Dt];
                      return ZB(this.canvas, Bt, kt, !0) || setTimeout((() => {
                        let Bt;
                        try {
                          Bt = Uk(Yt, rt, this, St)
                        } catch (tt) {
                          return
                        }
                        tt(this.canvas, {
                          type: xt["2D"],
                          property: Lt,
                          args: Bt
                        })
                      }), 0), Nt.apply(this, Yt)
                    }
                  }));
                  Nt.push(gt)
                } catch (St) {
                  const gt = UB(rt.CanvasRenderingContext2D.prototype, Lt, {
                    set(rt) {
                      ZB(this.canvas, Bt, kt, !0) || tt(this.canvas, {
                        type: xt["2D"],
                        property: Lt,
                        args: [rt],
                        setter: !0
                      })
                    }
                  });
                  Nt.push(gt)
                }
                return () => {
                  Nt.forEach((tt => tt()))
                }
              }(this.processMutation.bind(this), tt, rt, Bt, kt),
              gt = function(tt, rt, Bt, kt, St) {
                const Nt = [];
                return void 0 !== rt.WebGLRenderingContext && Nt.push(...Kk(rt.WebGLRenderingContext.prototype, xt.WebGL, tt, Bt, kt, rt, St)), void 0 !== rt.WebGL2RenderingContext && Nt.push(...Kk(rt.WebGL2RenderingContext.prototype, xt.WebGL2, tt, Bt, kt, rt, St)), () => {
                  Nt.forEach((tt => tt()))
                }
              }(this.processMutation.bind(this), tt, rt, Bt, kt);
            this.resetObservers = () => {
              St(), Nt(), gt()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const tt = rt => {
              this.rafStamps.latestId = rt, this.rafIdTimestamp = requestAnimationFrame(tt)
            };
            this.rafIdTimestamp = requestAnimationFrame(tt)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((tt, rt) => {
              const Bt = this.mirror.getId(rt);
              this.flushPendingCanvasMutationFor(rt, Bt)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(tt, rt) {
            if (this.frozen || this.locked) return;
            const Bt = this.pendingCanvasMutations.get(tt);
            if (!Bt || -1 === rt) return;
            const kt = Bt.map((tt => function(tt, rt) {
                if (null == tt) return {};
                var Bt, kt, St = function(tt, rt) {
                  if (null == tt) return {};
                  var Bt = {};
                  for (var kt in tt)
                    if ({}.hasOwnProperty.call(tt, kt)) {
                      if (rt.includes(kt)) continue;
                      Bt[kt] = tt[kt]
                    } return Bt
                }(tt, rt);
                if (Object.getOwnPropertySymbols) {
                  var Nt = Object.getOwnPropertySymbols(tt);
                  for (kt = 0; Nt.length > kt; kt++) rt.includes(Bt = Nt[kt]) || {}.propertyIsEnumerable.call(tt, Bt) && (St[Bt] = tt[Bt])
                }
                return St
              }(tt, gt))),
              {
                type: St
              } = Bt[0];
            this.mutationCb({
              id: rt,
              type: St,
              commands: kt
            }), this.pendingCanvasMutations.delete(tt)
          }
        },
        bk = class {
          constructor(tt) {
            var rt;
            Nr(this, "trackedLinkElements", new WeakSet), Nr(this, "pendingDeferredSheets", new Set), Nr(this, "mutationCb", void 0), Nr(this, "adoptedStyleSheetCb", void 0), Nr(this, "maskAllElementAttributes", void 0), Nr(this, "maskAttributeFn", void 0), Nr(this, "styleMirror", new PB), this.mutationCb = tt.mutationCb, this.adoptedStyleSheetCb = tt.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (rt = tt.maskAllElementAttributes) && void 0 !== rt && rt, this.maskAttributeFn = tt.maskAttributeFn
          }
          attachLinkElement(tt, rt) {
            "_cssText" in rt.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: rt.id,
                attributes: rt.attributes
              }]
            }), this.trackLinkElement(tt)
          }
          beginDeferredLinkInlining(tt, rt) {
            if (-1 === rt || !tt.isConnected) return null;
            let Bt = null,
              kt = null;
            try {
              kt = tt.sheet, kt && (Bt = function(tt) {
                const rt = [];
                let Bt = !1,
                  kt = null;
                const St = new Map;

                function Nt(tt) {
                  const St = rt.pop();
                  if ("group" === St.kind) {
                    if (null === tt) {
                      for (; rt.length > 0 && "group" === rt[rt.length - 1].kind;) rt.pop();
                      return void Nt(null)
                    }
                    const Bt = rt[rt.length - 1];
                    return Bt.parts.push(tt), void(Bt.index += 1)
                  }
                  if (!St.importRule) return Bt = !0, void(kt = tt);
                  gt(rt[rt.length - 1], St.importRule, tt)
                }

                function gt(tt, rt, Bt) {
                  try {
                    let St;
                    try {
                      St = Bt || dr(rt)
                    } catch (tt) {
                      St = rt.cssText
                    }
                    try {
                      var kt;
                      St && (null === (kt = rt.styleSheet) || void 0 === kt ? void 0 : kt.href) && (St = yr(St, rt.styleSheet.href))
                    } catch (tt) {}
                    St && tt.parts.push(St), tt.index += 1
                  } catch (tt) {
                    Nt(null)
                  }
                }

                function Lt(tt) {
                  const Bt = tt.rules[tt.index];
                  if ("sheet" === tt.kind && ir(Bt)) {
                    const kt = St.get(Bt);
                    return null === kt ? (tt.parts.push(Bt.cssText), void(tt.index += 1)) : kt ? void rt.push({
                      kind: "sheet",
                      sheet: kt.sheet,
                      rules: kt.rules,
                      sheetHref: kt.sheetHref,
                      index: 0,
                      parts: [],
                      importRule: Bt
                    }) : void gt(tt, Bt, null)
                  }
                  if (function(tt, Bt) {
                      try {
                        const kt = function(tt) {
                          const rt = tt;
                          if (!rt.cssRules || 0 === rt.cssRules.length) return null;
                          if (rt.media && "string" == typeof rt.media.mediaText) return `@media ${rt.media.mediaText} {`;
                          if (Wr(tt)) {
                            if ("number" == typeof rt.type && 1 !== rt.type) return null;
                            const Bt = rt.style ? rt.style.cssText : "";
                            return `${tt.selectorText} {${Bt?" "+Bt:""}`
                          }
                          if ("containerName" in rt) return "string" != typeof rt.containerQuery || rt.containerName && !fr.test(rt.containerName) ? null : `@container ${rt.containerName?`${rt.containerName} `:""}${rt.containerQuery} {`;
                          if ("string" == typeof rt.conditionText) {
                            let kt = "";
                            try {
                              var Bt;
                              kt = (null === (Bt = tt.constructor) || void 0 === Bt ? void 0 : Bt.name) || ""
                            } catch (tt) {
                              return null
                            }
                            return "" === kt || "Object" === kt || "CSSSupportsRule" === kt ? `@supports ${rt.conditionText} {` : null
                          }
                          return "string" == typeof rt.name ? "keyText" in rt.cssRules[0] ? fr.test(rt.name) ? `@keyframes ${rt.name} {` : null : "" === rt.name ? "@layer {" : Kr.test(rt.name) ? `@layer ${rt.name} {` : null : null
                        }(tt);
                        if (null === kt) return !1;
                        const St = Bt.sheetHref;
                        return rt.push({
                          kind: "group",
                          rules: Array.from(tt.cssRules),
                          sheetHref: St,
                          index: 0,
                          parts: [],
                          prelude: St ? yr(kt, St) : kt,
                          fixColons: "sheet" === Bt.kind && Wr(tt) && tt.selectorText.includes(":")
                        }), !0
                      } catch (tt) {
                        return !1
                      }
                    }(Bt, tt)) return;
                  let kt = Bt.cssText;
                  "sheet" === tt.kind && Wr(Bt) && Bt.selectorText.includes(":") && (kt = Mr(kt)), tt.parts.push(tt.sheetHref ? yr(kt, tt.sheetHref) : kt), tt.index += 1
                }
                return function(tt) {
                  try {
                    const Bt = tt.rules || tt.cssRules;
                    if (!Bt) return !1;
                    Gt(Bt);
                    let kt = tt.href;
                    !kt && tt.ownerNode && (kt = tt.ownerNode.baseURI);
                    const Nt = Array.from(Bt);
                    return rt.push({
                        kind: "sheet",
                        sheet: tt,
                        rules: Nt,
                        sheetHref: kt,
                        index: 0,
                        parts: [],
                        importRule: null
                      }),
                      function(tt, rt) {
                        const Bt = [{
                          sheet: rt,
                          rules: tt,
                          index: 0
                        }];
                        for (; Bt.length > 0;) {
                          const rt = Bt[Bt.length - 1];
                          if (rt.index >= rt.rules.length) {
                            Bt.pop();
                            continue
                          }
                          const kt = rt.rules[rt.index];
                          if (rt.index += 1, !ir(kt) || St.has(kt)) continue;
                          let Nt = null;
                          try {
                            Nt = kt.styleSheet
                          } catch (tt) {
                            St.set(kt, null);
                            continue
                          }
                          if (Nt && !Bt.some((tt => tt.sheet === Nt))) try {
                            const tt = Nt.rules || Nt.cssRules;
                            if (!tt) continue;
                            Gt(tt);
                            let rt = Nt.href;
                            !rt && Nt.ownerNode && (rt = Nt.ownerNode.baseURI);
                            const gt = Array.from(tt);
                            St.set(kt, {
                              sheet: Nt,
                              rules: gt,
                              sheetHref: rt
                            }), Bt.push({
                              sheet: Nt,
                              rules: gt,
                              index: 0
                            })
                          } catch (tt) {}
                        }
                      }(Nt, tt), !0
                  } catch (tt) {
                    return !1
                  }
                }(tt) || (Bt = !0), {
                  advance(tt) {
                    if (Bt) return !0;
                    const St = bt();
                    let gt = tt > 0 ? tt : 1;
                    try {
                      for (; !Bt && gt > 0;) {
                        const Bt = rt[rt.length - 1];
                        if (Bt.index >= Bt.rules.length) {
                          let rt = null;
                          try {
                            if ("group" === Bt.kind) {
                              const tt = Bt.prelude + Bt.parts.join("") + "}";
                              rt = Bt.fixColons ? Mr(tt) : tt
                            } else rt = Dr(Bt.parts.join(""))
                          } catch (tt) {}
                          Nt(rt)
                        } else {
                          gt -= 1;
                          try {
                            Lt(Bt)
                          } catch (tt) {
                            Nt(null)
                          }
                        }
                      }
                    } catch (tt) {
                      Bt = !0, kt = null
                    } finally {
                      Et(bt() - St)
                    }
                    return Bt
                  },
                  text: () => Bt ? kt : null,
                  remainingRules() {
                    if (Bt) return 0;
                    let tt = 0;
                    for (const Bt of rt) tt += Bt.rules.length - Bt.index;
                    return tt
                  }
                }
              }(kt))
            } catch (tt) {}
            if (!Bt || !kt) return Br(), null;
            const St = Bt;
            let Nt = !1;
            const gt = {
              sheet: kt,
              invalidate() {
                Nt = !0
              }
            };
            this.pendingDeferredSheets.add(gt);
            let Lt = !1;
            return {
              advance: Bt => {
                if (Lt) return !0;
                const Yt = bt(),
                  Dt = pt();
                let dt = !0;
                try {
                  if (Nt) return Lt = !0, Br(), !0;
                  if (!St.advance(Bt)) return dt = !1, !1;
                  Lt = !0;
                  const gt = St.text();
                  if (!tt.isConnected) return !0;
                  let Yt = null;
                  try {
                    Yt = tt.sheet
                  } catch (tt) {}
                  return Yt !== kt ? (Br(), !0) : gt ? (this.emitCssTextMutation(tt, rt, gt), !0) : (Br(), !0)
                } finally {
                  dt && this.pendingDeferredSheets.delete(gt), st(xt = bt() - Yt, null != (nt = Dt) ? nt : mt) || (et.totalMs += xt, xt > et.slowestSliceMs && (et.slowestSliceMs = xt))
                }
                var xt, nt
              },
              remainingRules: () => St.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(gt)
              }
            }
          }
          onCssomSheetMutation(tt) {
            if (tt && 0 !== this.pendingDeferredSheets.size)
              for (const rt of this.pendingDeferredSheets) rt.sheet === tt && (this.pendingDeferredSheets.delete(rt), rt.invalidate())
          }
          inlineDeferredLinkElement(tt, rt) {
            var Bt;
            null === (Bt = this.beginDeferredLinkInlining(tt, rt)) || void 0 === Bt || Bt.advance(1 / 0)
          }
          emitCssTextMutation(tt, rt, Bt) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: rt,
                attributes: {
                  _cssText: hr({
                    element: tt,
                    name: "_cssText",
                    value: Bt,
                    maskAllElementAttributes: this.maskAllElementAttributes,
                    maskAttributeFn: this.maskAttributeFn
                  })
                }
              }]
            })
          }
          trackLinkElement(tt) {
            this.trackedLinkElements.has(tt) || (this.trackedLinkElements.add(tt), this.trackStylesheetInLinkElement(tt))
          }
          adoptStyleSheets(tt, rt) {
            if (0 === tt.length) return;
            const Bt = {
                id: rt,
                styleIds: []
              },
              kt = [];
            for (const St of tt) {
              let tt;
              if (this.styleMirror.has(St)) tt = this.styleMirror.getId(St);
              else {
                const rt = this.styleMirror.add(St);
                tt = rt;
                const Bt = bt();
                try {
                  Rt((() => {
                    try {
                      const tt = St.rules || St.cssRules;
                      tt && Gt(tt)
                    } catch (tt) {}
                    kt.push({
                      styleId: rt,
                      rules: Array.from(St.rules || CSSRule, ((tt, rt) => ({
                        rule: Ur(tt, St.href),
                        index: rt
                      })))
                    })
                  }))
                } finally {
                  Et(bt() - Bt)
                }
              }
              Bt.styleIds.push(tt)
            }
            kt.length > 0 && (Bt.styles = kt), this.adoptedStyleSheetCb(Bt)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), Rr.forEach((tt => tt.abort())), Rr.clear()
          }
          trackStylesheetInLinkElement(tt) {}
        },
        mk = class {
          constructor() {
            Nr(this, "nodeMap", new WeakMap), Nr(this, "active", !1)
          }
          inOtherBuffer(tt, rt) {
            const Bt = this.nodeMap.get(tt);
            return Bt && Array.from(Bt).some((tt => tt !== rt))
          }
          add(tt, rt) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(tt, (this.nodeMap.get(tt) || new Set).add(rt))
          }
          destroy() {}
        },
        yk = !1;
      try {
        if (2 !== Array.from([1], (tt => 2 * tt))[0]) {
          var Fk;
          const tt = document.createElement("iframe");
          document.body.appendChild(tt), Array.from = (null === (Fk = tt.contentWindow) || void 0 === Fk ? void 0 : Fk.Array.from) || Array.from, document.body.removeChild(tt)
        }
      } catch (tt) {
        console.debug("Unable to override Array.from", tt)
      }
      var pk = new Zr,
        ak = new Set([Yt.Mutation, Yt.MediaInteraction, Yt.StyleSheetRule, Yt.CanvasMutation, Yt.Font, Yt.Log, Yt.StyleDeclaration, Yt.AdoptedStyleSheet]);

      function sk(tt) {
        const rt = window;
        if ("function" == typeof rt.requestIdleCallback) {
          const Bt = rt.requestIdleCallback(tt, {
            timeout: 2e3
          });
          return {
            cancel() {
              var tt;
              return null === (tt = rt.cancelIdleCallback) || void 0 === tt ? void 0 : tt.call(rt, Bt)
            }
          }
        }
        const Bt = setTimeout(tt, 250);
        return {
          cancel: () => clearTimeout(Bt)
        }
      }

      function Ck() {
        let tt, rt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          Bt = !1,
          St = !1;
        const {
          emit: Nt,
          checkoutEveryNms: gt,
          checkoutEveryNth: Dt,
          blockClass: dt = "rr-block",
          blockSelector: xt = null,
          ignoreClass: nt = "rr-ignore",
          ignoreSelector: Ut = null,
          maskTextClass: Mt = "rr-mask",
          maskTextSelector: it = null,
          inlineStylesheet: Wt = !0,
          inlineStylesheetBudgetRules: ft,
          maskAllInputs: Kt,
          maskInputOptions: Zt,
          slimDOMOptions: Xt,
          maskInputFn: Qt,
          maskTextFn: wt,
          maskAllElementAttributes: ht = !1,
          maskAttributeFn: Ot,
          hooks: jt,
          packFn: Pt,
          sampling: bt = {},
          dataURLOptions: mt = {},
          canvasResolutionScale: yt,
          canvasMasking: pt,
          mousemoveWait: st,
          recordDOM: Ct = !0,
          recordCanvas: Vt = !1,
          recordCrossOriginIframes: Tt = !1,
          recordAfter: ut = ("DOMContentLoaded" === rt.recordAfter ? rt.recordAfter : "load"),
          userTriggeredOnInput: Jt = !1,
          collectFonts: At = !1,
          inlineImages: qt = !1,
          plugins: zt,
          keepIframeSrcFn: lt = () => !1,
          ignoreCSSAttributes: ot = new Set([]),
          attributeFilter: et,
          errorHandler: It
        } = rt;
        ! function(tt) {
          yB = tt
        }(It);
        const Gt = kt({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, mt),
          Rt = !Tt || window.parent === window;
        let Et = !1;
        if (!Rt) try {
          window.parent.document && (Et = !1)
        } catch (rt) {
          Et = !0
        }
        if (Rt && !Nt) throw new Error("emit function is required");
        if (!Rt && !Et) return () => {};
        void 0 !== st && void 0 === bt.mousemove && (bt.mousemove = st), pk.reset();
        const tr = !0 === Kt ? {
            color: !0,
            date: !0,
            "datetime-local": !0,
            email: !0,
            month: !0,
            number: !0,
            range: !0,
            search: !0,
            tel: !0,
            text: !0,
            time: !0,
            url: !0,
            week: !0,
            textarea: !0,
            select: !0,
            password: !0
          } : void 0 !== Zt ? Zt : {
            password: !0
          },
          Br = SB(void 0 !== Xt && Xt);
        let Sr;
        ! function() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in tt && !tt.NodeList.prototype.forEach && (tt.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in tt && !tt.DOMTokenList.prototype.forEach && (tt.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let Nr = 0;
        const gr = new Map;
        let Lr, Yr;
        const Dr = tt => {
          for (const rt of zt || []) rt.eventProcessor && (tt = rt.eventProcessor(tt));
          return Pt && !Et && (tt = Pt(tt)), tt
        };
        Ok = (tt, rt) => {
          var Bt;
          const kt = tt;
          if (kt.timestamp = MB(), !(null === (Bt = uB[0]) || void 0 === Bt ? void 0 : Bt.isFrozen()) || kt.type === Lt.FullSnapshot || kt.type === Lt.IncrementalSnapshot && ak.has(kt.data.source) || uB.forEach((tt => tt.unfreeze())), Rt) null == Nt || Nt(Dr(kt), rt);
          else if (Et) {
            const tt = {
              type: "rrweb",
              event: Dr(kt),
              origin: window.location.origin,
              isCheckout: rt
            };
            window.parent.postMessage(tt, "*")
          }
          if (kt.type === Lt.FullSnapshot) Sr = kt, Nr = 0;
          else if (kt.type === Lt.IncrementalSnapshot) {
            if (kt.data.source === Yt.Mutation && kt.data.isAttachIframe) return;
            Nr++, (Dt && Nr >= Dt || gt && kt.timestamp - Sr.timestamp > gt) && jk(!0)
          }
        };
        const dr = tt => {
            if (tt.removes && tt.removes.length > 0) {
              const rt = tt.adds.length > 0 ? new Set(tt.adds.map((tt => tt.node.id))) : null,
                Bt = new Set;
              if (tt.adds.length > 0)
                for (const kt of tt.adds) {
                  const tt = pk.getNode(kt.node.id);
                  tt && "IFRAME" === tt.nodeName && Bt.add(tt)
                }
              tt.removes.forEach((tt => {
                let {
                  id: kt
                } = tt;
                if (rt && rt.has(kt)) return;
                const St = Mr.getIframeElementById(kt);
                St && Bt.has(St) ? Mr.forgetIframeId(kt) : (null == Lr || Lr(kt), Mr.removeIframeById(kt))
              })), null == Yr || Yr(), Mr.cleanupDetachedIframes()
            }
            Ok({
              type: Lt.IncrementalSnapshot,
              data: kt({
                source: Yt.Mutation
              }, tt)
            })
          },
          xr = tt => Ok({
            type: Lt.IncrementalSnapshot,
            data: kt({
              source: Yt.Scroll
            }, tt)
          }),
          nr = tt => Ok({
            type: Lt.IncrementalSnapshot,
            data: kt({
              source: Yt.CanvasMutation
            }, tt)
          }),
          Ur = new bk({
            mutationCb: dr,
            adoptedStyleSheetCb: tt => Ok({
              type: Lt.IncrementalSnapshot,
              data: kt({
                source: Yt.AdoptedStyleSheet
              }, tt)
            }),
            maskAllElementAttributes: ht,
            maskAttributeFn: Ot
          }),
          Mr = new rk({
            mirror: pk,
            mutationCb: dr,
            stylesheetManager: Ur,
            recordCrossOriginIframes: Tt,
            wrappedEmit: Ok
          });
        for (const kt of zt || []) kt.getMirror && kt.getMirror({
          nodeMirror: pk,
          crossOriginIframeMirror: Mr.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: Mr.crossOriginIframeStyleMirror
        });
        const ir = new mk,
          Wr = null == pt ? void 0 : pt.configured;
        Pk = new ck({
          recordCanvas: Vt,
          mutationCb: nr,
          win: window,
          blockClass: dt,
          blockSelector: xt,
          mirror: pk,
          sampling: bt.canvas,
          dataURLOptions: Gt,
          resolutionScale: yt,
          canvasMasking: pt
        });
        const fr = new Bk({
          mutationCb: dr,
          scrollCb: xr,
          bypassOptions: {
            blockClass: dt,
            blockSelector: xt,
            maskTextClass: Mt,
            maskTextSelector: it,
            inlineStylesheet: Wt,
            maskInputOptions: tr,
            dataURLOptions: Gt,
            maskTextFn: wt,
            maskInputFn: Qt,
            maskAllElementAttributes: ht,
            maskAttributeFn: Ot,
            recordCanvas: Vt,
            canvasMaskingConfigured: Wr,
            inlineImages: qt,
            sampling: bt,
            slimDOMOptions: Br,
            iframeManager: Mr,
            stylesheetManager: Ur,
            canvasManager: Pk,
            keepIframeSrcFn: lt,
            processedNodeManager: ir,
            attributeFilter: et
          },
          mirror: pk
        });
        jk = function() {
          let rt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (Ct) {
            Ht(ft);
            try {
              if (Ok({
                  type: Lt.Meta,
                  data: {
                    href: window.location.href,
                    width: fB(),
                    height: WB()
                  }
                }, rt), Bt) return;
              null == tt || tt.cancel(), tt = void 0, Ur.reset(), fr.init(), uB.forEach((tt => tt.lock()));
              let kt = null,
                St = [];
              try {
                kt = function(tt, rt) {
                  const {
                    mirror: Bt = new Zr,
                    blockClass: kt = "rr-block",
                    blockSelector: St = null,
                    maskTextClass: Nt = "rr-mask",
                    maskTextSelector: gt = null,
                    inlineStylesheet: Lt = !0,
                    inlineImages: Yt = !1,
                    recordCanvas: Dt = !1,
                    canvasMaskingConfigured: dt,
                    maskAllInputs: xt = !1,
                    maskTextFn: nt,
                    maskInputFn: Ut,
                    maskAllElementAttributes: Mt = !1,
                    maskAttributeFn: it,
                    slimDOM: Wt = !1,
                    dataURLOptions: ft,
                    preserveWhiteSpace: Kt,
                    onSerialize: Zt,
                    onIframeLoad: Xt,
                    iframeLoadTimeout: Qt,
                    onIframeListenerRegistered: wt,
                    onStylesheetLoad: ht,
                    stylesheetLoadTimeout: Ot,
                    keepIframeSrcFn: jt = () => !1,
                    maxDepth: Pt,
                    inlineStylesheetBudgetRules: ct
                  } = rt || {}, bt = !0 === xt ? {
                    color: !0,
                    date: !0,
                    "datetime-local": !0,
                    email: !0,
                    month: !0,
                    number: !0,
                    range: !0,
                    search: !0,
                    tel: !0,
                    text: !0,
                    time: !0,
                    url: !0,
                    week: !0,
                    textarea: !0,
                    select: !0,
                    password: !0
                  } : !1 === xt ? {
                    password: !0
                  } : xt, mt = SB(Wt);
                  Ht(ct);
                  try {
                    return kB(tt, {
                      doc: tt,
                      mirror: Bt,
                      blockClass: kt,
                      blockSelector: St,
                      maskTextClass: Nt,
                      maskTextSelector: gt,
                      skipChild: !1,
                      inlineStylesheet: Lt,
                      maskInputOptions: bt,
                      maskTextFn: nt,
                      maskInputFn: Ut,
                      maskAllElementAttributes: Mt,
                      maskAttributeFn: it,
                      slimDOMOptions: mt,
                      dataURLOptions: ft,
                      inlineImages: Yt,
                      recordCanvas: Dt,
                      canvasMaskingConfigured: dt,
                      preserveWhiteSpace: Kt,
                      onSerialize: Zt,
                      onIframeLoad: Xt,
                      iframeLoadTimeout: Qt,
                      onIframeListenerRegistered: wt,
                      onStylesheetLoad: ht,
                      stylesheetLoadTimeout: Ot,
                      keepIframeSrcFn: jt,
                      newlyAddedElement: !1,
                      maxDepth: Pt
                    })
                  } finally {
                    vt()
                  }
                }(document, {
                  mirror: pk,
                  blockClass: dt,
                  blockSelector: xt,
                  maskTextClass: Mt,
                  maskTextSelector: it,
                  inlineStylesheet: Wt,
                  maskAllInputs: tr,
                  inlineStylesheetBudgetRules: ft,
                  maskTextFn: wt,
                  maskInputFn: Qt,
                  maskAllElementAttributes: ht,
                  maskAttributeFn: Ot,
                  slimDOM: Br,
                  dataURLOptions: Gt,
                  recordCanvas: Vt,
                  canvasMaskingConfigured: Wr,
                  inlineImages: qt,
                  onSerialize(tt) {
                    hB(tt, pk) && Mr.addIframe(tt), OB(tt, pk) && Ur.trackLinkElement(tt), jB(tt) && fr.addShadowRoot(ct.shadowRoot(tt), document)
                  },
                  onIframeLoad(tt, rt) {
                    Mr.attachIframe(tt, rt), fr.observeAttachShadow(tt)
                  },
                  onIframeListenerRegistered(tt, rt) {
                    Mr.registerLoadListenerDisposer(tt, rt)
                  },
                  onStylesheetLoad(tt, rt) {
                    Ur.attachLinkElement(tt, rt)
                  },
                  keepIframeSrcFn: lt
                })
              } finally {
                St = rr()
              }
              if (Bt) return;
              if (!kt) return console.warn("Failed to snapshot the document");
              if (Ok({
                  type: Lt.FullSnapshot,
                  data: {
                    node: kt,
                    initialOffset: iB(window)
                  }
                }, rt), Bt) return;
              if (uB.forEach((tt => tt.unlock())), Pk.onFullSnapshot(), St.length) {
                const rt = function(tt, rt, Bt) {
                  let kt = !1,
                    St = null,
                    Nt = 0,
                    gt = null;
                  const Lt = () => null !== gt || tt.length > Nt,
                    Yt = () => {
                      const Bt = tt[Nt];
                      tt[Nt] = null, Nt += 1, Bt && YB((() => {
                        gt = rt.beginDeferredLinkInlining(Bt, pk.getId(Bt))
                      }))
                    },
                    Dt = () => {
                      if (!gt) return;
                      const tt = gt;
                      let rt = !0;
                      YB((() => {
                        rt = tt.advance(200)
                      })), rt && (gt = null)
                    },
                    dt = tt => {
                      if (St = null, kt) return;
                      let rt = 0;
                      do {
                        try {
                          gt || Yt(), Dt()
                        } catch (tt) {
                          null == gt || gt.discard(), gt = null, kr(1)
                        }
                        rt += 1
                      } while (!kt && Lt() && (tt ? !tt.didTimeout && tt.timeRemaining() > 5 : 10 > rt));
                      kt || (Lt() ? St = sk(dt) : Bt())
                    };
                  return St = sk(dt), {
                    cancel() {
                      kt = !0, null == gt || gt.discard(), gt = null, null == St || St.cancel(), St = null
                    },
                    flush() {
                      if (kt) return;
                      kt = !0, null == St || St.cancel(), St = null;
                      let rt = 0,
                        dt = 0;
                      for (; Lt() && 50 > rt;) {
                        gt || Yt();
                        const Bt = gt;
                        if (Bt)
                          if (Math.floor(Bt.remainingRules() / 200) + 1 > 50 - rt) Bt.discard(), gt = null, dt += 1;
                          else {
                            try {
                              Dt()
                            } catch (tt) {
                              null == gt || gt.discard(), gt = null, dt += 1
                            }
                            rt += 1
                          }
                      }
                      if (Lt() || dt > 0) {
                        let rt = dt + (null !== gt ? 1 : 0);
                        for (let Bt = Nt; tt.length > Bt; Bt++) null !== tt[Bt] && (rt += 1);
                        kr(rt), null == gt || gt.discard(), gt = null
                      }
                      Bt()
                    }
                  }
                }(St, Ur, (() => {
                  tt === rt && (tt = void 0)
                }));
                tt = rt
              }
              Tt && Mr.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && Ur.adoptStyleSheets(document.adoptedStyleSheets, pk.getId(document))
            } finally {
              vt()
            }
          }
        };
        try {
          const rt = [];
          rt.push(gB("pagehide", (() => {
            try {
              null == tt || tt.flush()
            } catch (rt) {}
            tt = void 0
          }), window));
          for (const tt of ["visibilitychange", "freeze", "resume"]) rt.push(gB(tt, Ft, document));
          Lr = tt => {
            const Bt = gr.get(tt);
            Bt && (Bt.forEach((tt => {
              YB(tt);
              const Bt = rt.indexOf(tt); - 1 !== Bt && rt.splice(Bt, 1)
            })), gr.delete(tt))
          }, Yr = () => {
            for (const [rt] of gr) {
              const Bt = pk.getNode(rt);
              if (Bt) try {
                Bt.contentDocument && Bt.contentDocument.defaultView || null == Lr || Lr(rt)
              } catch (tt) {
                null == Lr || Lr(rt)
              } else null == Lr || Lr(rt)
            }
          };
          const Nt = tt => {
            var rt;
            return TB(GB)({
              mutationCb: dr,
              mousemoveCb: (tt, rt) => Ok({
                type: Lt.IncrementalSnapshot,
                data: {
                  source: rt,
                  positions: tt
                }
              }),
              mouseInteractionCb: tt => Ok({
                type: Lt.IncrementalSnapshot,
                data: kt({
                  source: Yt.MouseInteraction
                }, tt)
              }),
              scrollCb: xr,
              viewportResizeCb: tt => Ok({
                type: Lt.IncrementalSnapshot,
                data: kt({
                  source: Yt.ViewportResize
                }, tt)
              }),
              inputCb: tt => Ok({
                type: Lt.IncrementalSnapshot,
                data: kt({
                  source: Yt.Input
                }, tt)
              }),
              mediaInteractionCb: tt => Ok({
                type: Lt.IncrementalSnapshot,
                data: kt({
                  source: Yt.MediaInteraction
                }, tt)
              }),
              styleSheetRuleCb: tt => Ok({
                type: Lt.IncrementalSnapshot,
                data: kt({
                  source: Yt.StyleSheetRule
                }, tt)
              }),
              styleDeclarationCb: tt => Ok({
                type: Lt.IncrementalSnapshot,
                data: kt({
                  source: Yt.StyleDeclaration
                }, tt)
              }),
              canvasMutationCb: nr,
              fontCb: tt => Ok({
                type: Lt.IncrementalSnapshot,
                data: kt({
                  source: Yt.Font
                }, tt)
              }),
              selectionCb(tt) {
                Ok({
                  type: Lt.IncrementalSnapshot,
                  data: kt({
                    source: Yt.Selection
                  }, tt)
                })
              },
              customElementCb(tt) {
                Ok({
                  type: Lt.IncrementalSnapshot,
                  data: kt({
                    source: Yt.CustomElement
                  }, tt)
                })
              },
              blockClass: dt,
              ignoreClass: nt,
              ignoreSelector: Ut,
              maskTextClass: Mt,
              maskTextSelector: it,
              maskInputOptions: tr,
              inlineStylesheet: Wt,
              sampling: bt,
              recordDOM: Ct,
              recordCanvas: Vt,
              canvasMaskingConfigured: Wr,
              inlineImages: qt,
              userTriggeredOnInput: Jt,
              collectFonts: At,
              doc: tt,
              maskInputFn: Qt,
              maskTextFn: wt,
              maskAllElementAttributes: ht,
              maskAttributeFn: Ot,
              keepIframeSrcFn: lt,
              blockSelector: xt,
              slimDOMOptions: Br,
              dataURLOptions: Gt,
              mirror: pk,
              iframeManager: Mr,
              stylesheetManager: Ur,
              shadowDomManager: fr,
              processedNodeManager: ir,
              canvasManager: Pk,
              ignoreCSSAttributes: ot,
              attributeFilter: et,
              plugins: (null == zt || null === (rt = zt.filter((tt => tt.observer))) || void 0 === rt ? void 0 : rt.map((tt => ({
                name: tt.name,
                observer: tt.observer,
                options: tt.options,
                callback: rt => Ok({
                  type: Lt.Plugin,
                  data: {
                    plugin: tt.name,
                    payload: rt
                  }
                })
              })))) || []
            }, jt)
          };
          Mr.addLoadListener((tt => {
            try {
              const Bt = pk.getId(tt),
                kt = Nt(tt.contentDocument);
              if ("function" == typeof kt && (rt.push(kt), -1 !== Bt)) {
                let tt = gr.get(Bt);
                tt || (tt = new Set, gr.set(Bt, tt)), tt.add(kt)
              }
            } catch (rt) {
              console.warn(rt)
            }
          })), Mr.addPageHideListener((tt => {
            const rt = pk.getId(tt);
            null == Lr || Lr(rt), zB(tt)
          }));
          let gt = -1;
          const Dt = tt => Ok({
              type: Lt.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: tt
              }
            }),
            ft = () => {
              var tt, rt, Bt, kt;
              const St = document,
                Nt = null !== (tt = null !== (rt = null !== (Bt = null !== (kt = St.fullscreenElement) && void 0 !== kt ? kt : St.webkitFullscreenElement) && void 0 !== Bt ? Bt : St.mozFullScreenElement) && void 0 !== rt ? rt : St.msFullscreenElement) && void 0 !== tt ? tt : null,
                Lt = Nt ? pk.getId(Nt) : -1;
              Lt !== gt && (-1 !== gt && Dt({
                id: gt,
                enter: !1
              }), gt = Lt, -1 !== Lt && Dt({
                id: Lt,
                enter: !0
              }))
            },
            Kt = () => {
              if (Bt || St) return;
              if (St = !0, jk(), Bt) return;
              const tt = Nt(document);
              Bt ? "function" == typeof tt && DB([tt]) : ("function" == typeof tt && rt.push(tt), rt.push(gB("fullscreenchange", ft)), rt.push(gB("webkitfullscreenchange", ft)), rt.push(gB("mozfullscreenchange", ft)), rt.push(gB("MSFullscreenChange", ft)), yk = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? Kt() : (rt.push(gB("DOMContentLoaded", (() => {
            Ok({
              type: Lt.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === ut && setTimeout(Kt, 0)
          }))), rt.push(gB("load", (() => {
            Ok({
              type: Lt.Load,
              data: {}
            }), "load" === ut && Kt()
          }), window))), () => {
            Bt = !0;
            try {
              null == tt || tt.flush()
            } catch (rt) {}
            tt = void 0, DB(rt), ir.destroy(), Mr.removeLoadListener(), Mr.destroy(), gr.clear(), fr.reset(), pk.reset(), yk = !1, yB = void 0
          }
        } catch (rt) {
          console.warn(rt)
        }
      }
      Ck.addCustomEvent = (tt, rt) => {
        if (!yk) throw new Error("please add custom event after start recording");
        Ok({
          type: Lt.Custom,
          data: {
            tag: tt,
            payload: rt
          }
        })
      }, Ck.freezePage = () => {
        uB.forEach((tt => tt.freeze()))
      }, Ck.takeFullSnapshot = tt => {
        if (!yk) throw new Error("please take full snapshot after start recording");
        jk(tt)
      }, Ck.isRecording = () => yk, Ck.mirror = pk, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var Vk = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${Vk.source}`, "i"), new RegExp(Vk.source, "gi"), "0".repeat(32), "0".repeat(16);
      var Tk = Object.create(null);

      function uk(tt) {
        return uk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
          return typeof tt
        } : function(tt) {
          return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
        }, uk(tt)
      }

      function Jk(tt, rt, Bt) {
        return (rt = function(tt) {
          var rt = function(tt) {
            if ("object" != uk(tt) || !tt) return tt;
            var rt = tt[Symbol.toPrimitive];
            if (void 0 !== rt) {
              var Bt = rt.call(tt, "string");
              if ("object" != uk(Bt)) return Bt;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(tt)
          }(tt);
          return "symbol" == uk(rt) ? rt : rt + ""
        }(rt)) in tt ? Object.defineProperty(tt, rt, {
          value: Bt,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : tt[rt] = Bt, tt
      }
      Tk.Node = Object.create(null), Tk.ShadowRoot = Object.create(null), Tk.MutationObserver = Object.create(null), Tk.Element = Object.create(null);
      var Ak = class {
          constructor(tt) {
            Jk(this, "fileName", void 0), Jk(this, "functionName", void 0), Jk(this, "lineNumber", void 0), Jk(this, "columnNumber", void 0), this.fileName = tt.fileName || "", this.functionName = tt.functionName || "", this.lineNumber = tt.lineNumber, this.columnNumber = tt.columnNumber
          }
          toString() {
            const tt = this.lineNumber || "",
              rt = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${tt}:${rt})` : `${this.fileName}:${tt}:${rt}`
          }
        },
        qk = /(^|@)\S+:\d+/,
        zk = /^\s*at .*(\S+:\d+|\(native\))/m,
        lk = /^(eval@)?(\[native code])?$/,
        ek = {
          parse(tt) {
            return tt ? void 0 !== tt.stacktrace || void 0 !== tt["opera#sourceloc"] ? this.parseOpera(tt) : tt.stack && tt.stack.match(zk) ? this.parseV8OrIE(tt) : tt.stack ? this.parseFFOrSafari(tt) : [] : []
          },
          extractLocation(tt) {
            if (-1 === tt.indexOf(":")) return [tt];
            const rt = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(tt.replace(/[()]/g, ""));
            if (!rt) throw new Error(`Cannot parse given url: ${tt}`);
            return [rt[1], rt[2] || void 0, rt[3] || void 0]
          },
          parseV8OrIE(tt) {
            return tt.stack.split("\n").filter((function(tt) {
              return !!tt.match(zk)
            }), this).map((function(tt) {
              tt.indexOf("(eval ") > -1 && (tt = tt.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let rt = tt.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const Bt = rt.match(/ (\((.+):(\d+):(\d+)\)$)/);
              rt = Bt ? rt.replace(Bt[0], "") : rt;
              const kt = rt.split(/\s+/).slice(1),
                St = this.extractLocation(Bt ? Bt[1] : kt.pop());
              return new Ak({
                functionName: kt.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(St[0]) > -1 ? void 0 : St[0],
                lineNumber: St[1],
                columnNumber: St[2]
              })
            }), this)
          },
          parseFFOrSafari(tt) {
            return tt.stack.split("\n").filter((function(tt) {
              return !tt.match(lk)
            }), this).map((function(tt) {
              if (tt.indexOf(" > eval") > -1 && (tt = tt.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === tt.indexOf("@") && -1 === tt.indexOf(":")) return new Ak({
                functionName: tt
              });
              {
                const rt = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  Bt = tt.match(rt),
                  kt = Bt && Bt[1] ? Bt[1] : void 0,
                  St = this.extractLocation(tt.replace(rt, ""));
                return new Ak({
                  functionName: kt,
                  fileName: St[0],
                  lineNumber: St[1],
                  columnNumber: St[2]
                })
              }
            }), this)
          },
          parseOpera(tt) {
            return !tt.stacktrace || tt.message.indexOf("\n") > -1 && tt.message.split("\n").length > tt.stacktrace.split("\n").length ? this.parseOpera9(tt) : tt.stack ? this.parseOpera11(tt) : this.parseOpera10(tt)
          },
          parseOpera9(tt) {
            const rt = /Line (\d+).*script (?:in )?(\S+)/i,
              Bt = tt.message.split("\n"),
              kt = [];
            for (let St = 2, Nt = Bt.length; Nt > St; St += 2) {
              const tt = rt.exec(Bt[St]);
              tt && kt.push(new Ak({
                fileName: tt[2],
                lineNumber: parseFloat(tt[1])
              }))
            }
            return kt
          },
          parseOpera10(tt) {
            const rt = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              Bt = tt.stacktrace.split("\n"),
              kt = [];
            for (let St = 0, Nt = Bt.length; Nt > St; St += 2) {
              const tt = rt.exec(Bt[St]);
              tt && kt.push(new Ak({
                functionName: tt[3] || void 0,
                fileName: tt[2],
                lineNumber: parseFloat(tt[1])
              }))
            }
            return kt
          },
          parseOpera11(tt) {
            return tt.stack.split("\n").filter((function(tt) {
              return !!tt.match(qk) && !tt.match(/^Error created at/)
            }), this).map((function(tt) {
              const rt = tt.split("@"),
                Bt = this.extractLocation(rt.pop());
              return new Ak({
                functionName: (rt.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: Bt[0],
                lineNumber: Bt[1],
                columnNumber: Bt[2]
              })
            }), this)
          }
        };

      function Hk(tt) {
        if (!tt || !tt.outerHTML) return "";
        let rt = "";
        for (; tt.parentElement;) {
          let Bt = tt.localName;
          if (!Bt) break;
          Bt = Bt.toLowerCase();
          const kt = tt.parentElement,
            St = [];
          if (kt.children && kt.children.length > 0)
            for (let tt = 0; kt.children.length > tt; tt++) {
              const rt = kt.children[tt];
              rt.localName && rt.localName.toLowerCase && rt.localName.toLowerCase() === Bt && St.push(rt)
            }
          St.length > 1 && (Bt += `:eq(${St.indexOf(tt)})`), rt = Bt + (rt ? ">" + rt : ""), tt = kt
        }
        return rt
      }

      function vk(tt) {
        return Array.isArray(tt)
      }

      function Ik(tt) {
        return "object" == typeof tt && null !== tt && !vk(tt)
      }

      function Gk(tt, rt) {
        if (0 === rt) return !0;
        const Bt = Object.keys(tt);
        for (const kt of Bt)
          if (Ik(tt[kt]) && Gk(tt[kt], rt - 1)) return !0;
        return !1
      }

      function Rk(tt, rt) {
        const Bt = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(Bt, rt);
        const kt = [],
          St = [];
        return JSON.stringify(tt, (function(tt, rt) {
          if (kt.length > 0) {
            const Bt = kt.indexOf(this);
            ~Bt ? kt.splice(Bt + 1) : kt.push(this), ~Bt ? St.splice(Bt, 1 / 0, tt) : St.push(tt), ~kt.indexOf(rt) && (rt = kt[0] === rt ? "[Circular ~]" : "[Circular ~." + St.slice(0, kt.indexOf(rt)).join(".") + "]")
          } else kt.push(rt);
          if (null === rt) return rt;
          if (void 0 === rt) return "undefined";
          if (Ik(Nt = rt) && Object.keys(Nt).length > Bt.numOfKeysLimit || "function" == typeof Nt || Ik(Nt) && Gk(Nt, Bt.depthOfLimit)) return function(tt) {
            let rt = tt.toString();
            return Bt.stringLengthLimit && rt.length > Bt.stringLengthLimit && (rt = `${rt.slice(0,Bt.stringLengthLimit)}...`), rt
          }(rt);
          var Nt;
          if ("bigint" == typeof rt) return rt.toString() + "n";
          if (rt instanceof Event) {
            const tt = {};
            for (const Bt in rt) {
              const kt = rt[Bt];
              tt[Bt] = vk(kt) ? Hk(kt.length ? kt[0] : null) : kt
            }
            return tt
          }
          return rt instanceof Node ? rt instanceof HTMLElement ? rt ? rt.outerHTML : "" : rt.nodeName : rt instanceof Error ? rt.stack ? rt.stack + "\nEnd of stack for Error object" : rt.name + ": " + rt.message : rt
        }))
      }
      var Ek = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function tS(tt, rt, Bt) {
        const kt = Bt ? Object.assign({}, Ek, Bt) : Ek,
          St = kt.logger;
        if (!St) return () => {};
        let Nt;
        Nt = "string" == typeof St ? rt[St] : St;
        let gt = 0,
          Lt = !1,
          Yt = !0;
        const Dt = [];
        if (kt.level.includes("error")) {
          const Bt = rt => {
            const Bt = rt.message;
            tt({
              level: "error",
              trace: ek.parse(rt.error).map((tt => tt.toString())),
              payload: [Rk(Bt, kt.stringifyOptions)]
            })
          };
          rt.addEventListener("error", Bt), Dt.push((() => {
            rt.removeEventListener("error", Bt)
          }));
          const St = rt => {
            let Bt, St;
            rt.reason instanceof Error ? (Bt = rt.reason, St = [Rk(`Uncaught (in promise) ${Bt.name}: ${Bt.message}`, kt.stringifyOptions)]) : (Bt = new Error, St = [Rk("Uncaught (in promise)", kt.stringifyOptions), Rk(rt.reason, kt.stringifyOptions)]), tt({
              level: "error",
              trace: ek.parse(Bt).map((tt => tt.toString())),
              payload: St
            })
          };
          rt.addEventListener("unhandledrejection", St), Dt.push((() => {
            rt.removeEventListener("unhandledrejection", St)
          }))
        }
        for (const xt of kt.level) Dt.push(dt(Nt, xt));
        return () => {
          Yt = !1, Dt.forEach((tt => tt()))
        };

        function dt(rt, Bt) {
          return rt[Bt] ? function(St, Nt) {
            try {
              if (!(Nt in St)) return () => {};
              const Dt = St[Nt],
                dt = {
                  next: Dt
                },
                xt = (St => function() {
                  for (var Nt = arguments.length, Dt = new Array(Nt), dt = 0; dt < Nt; dt++) Dt[dt] = arguments[dt];
                  if (St.apply(rt, Dt), Yt && !("assert" === Bt && Dt[0] || Lt)) {
                    Lt = !0;
                    try {
                      const rt = ek.parse(new Error).map((tt => tt.toString())).splice(1),
                        St = ("assert" === Bt ? Dt.slice(1) : Dt).map((tt => Rk(tt, kt.stringifyOptions)));
                      gt++, kt.lengthThreshold > gt ? tt({
                        level: Bt,
                        trace: rt,
                        payload: St
                      }) : gt === kt.lengthThreshold && tt({
                        level: "warn",
                        trace: [],
                        payload: [Rk("The number of log records reached the threshold.")]
                      })
                    } catch (tt) {
                      St.apply(rt, ["rrweb logger error:", tt, ...Dt])
                    } finally {
                      Lt = !1
                    }
                  }
                })((function() {
                  for (var tt = arguments.length, rt = new Array(tt), Bt = 0; Bt < tt; Bt++) rt[Bt] = arguments[Bt];
                  return dt.next.apply(this, rt)
                }));
              return "function" == typeof xt && (xt.prototype = xt.prototype || {}, Object.defineProperties(xt, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: Dt
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: dt
                }
              })), St[Nt] = xt, () => {
                if (St[Nt] === xt) return void(St[Nt] = dt.next);
                const tt = tt => {
                  var rt;
                  return "function" == typeof tt ? null !== (rt = tt.__rrweb_layer__) && void 0 !== rt ? rt : tt.__posthog_layer__ : void 0
                };
                let rt = St[Nt],
                  Bt = tt(rt);
                for (; Bt;) {
                  if (Bt.next === xt) return void(Bt.next = dt.next);
                  rt = Bt.next, Bt = tt(rt)
                }
              }
            } catch (tt) {
              return () => {}
            }
          }(rt, Bt) : () => {}
        }
      }
      const rS = "u" > typeof window ? window : void 0,
        BS = "u" > typeof globalThis ? globalThis : rS,
        kS = null == BS ? void 0 : BS.document,
        SS = null == BS ? void 0 : BS.location;
      null != BS && BS.XMLHttpRequest && new BS.XMLHttpRequest;
      const NS = "undefined" != typeof globalThis ? globalThis : rS;
      NS && "undefined" == typeof self && (NS.self = NS), NS && "undefined" == typeof File && (NS.File = function() {});
      const gS = null != rS ? rS : {},
        LS = Object.prototype,
        YS = LS.hasOwnProperty,
        DS = LS.toString,
        dS = Array.isArray || function(tt) {
          return "[object Array]" === DS.call(tt)
        },
        xS = tt => "function" == typeof tt,
        nS = tt => tt === Object(tt) && !dS(tt),
        US = tt => void 0 === tt,
        MS = tt => "[object String]" == DS.call(tt),
        iS = tt => null === tt,
        WS = tt => US(tt) || iS(tt),
        fS = tt => "[object Number]" == DS.call(tt) && tt == tt,
        KS = tt => "[object Boolean]" === DS.call(tt),
        ZS = tt => tt instanceof FormData;

      function XS(tt, rt, Bt, kt, St) {
        return rt > Bt && (kt.warn("min cannot be greater than max."), rt = Bt), fS(tt) ? tt > Bt ? (kt.warn(" cannot be  greater than max: " + Bt + ". Using max value instead."), Bt) : rt > tt ? (kt.warn(" cannot be less than min: " + rt + ". Using min value instead."), rt) : tt : (kt.warn(" must be a number. using max or fallback. max: " + Bt + ", fallback: " + St), XS(null != St ? St : Bt, rt, Bt, kt))
      }
      var QS = class {
        constructor(tt) {
          this.C = {}, this.I = tt.I, this.R = XS(tt.bucketSize, 0, 100, tt.A), this.$ = XS(tt.refillRate, 0, this.R, tt.A), this.O = XS(tt.refillInterval, 0, 864e5, tt.A)
        }
        F(tt, rt) {
          const Bt = Math.floor((rt - tt.lastAccess) / this.O);
          Bt > 0 && (tt.tokens = Math.min(tt.tokens + Bt * this.$, this.R), tt.lastAccess = tt.lastAccess + Bt * this.O)
        }
        consumeRateLimit(tt) {
          var rt;
          const Bt = Date.now(),
            kt = String(tt);
          let St = this.C[kt];
          return St ? this.F(St, Bt) : (St = {
            tokens: this.R,
            lastAccess: Bt
          }, this.C[kt] = St), 0 === St.tokens || (St.tokens--, 0 === St.tokens && (null === (rt = this.I) || void 0 === rt || rt.call(this, tt)), 0 === St.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function wS(tt) {
        return tt ? tt.split("#")[0] : tt
      }
      const hS = "NativeGzipValidationError";
      let OS;
      const jS = tt => {
          throw function(tt, rt) {
            const Bt = new Error(rt);
            try {
              Object.defineProperty(Bt, "name", {
                value: tt,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (tt) {}
            return Bt
          }(hS, `Native gzip produced invalid output: ${tt}`)
        },
        PS = (cS = Nt((function*(tt, rt) {
          18 > tt.size && jS("too-short");
          const Bt = new Uint8Array(yield tt.slice(0, 10).arrayBuffer());
          var kt;
          (2 > (kt = Bt).length || 31 !== kt[0] || 139 !== kt[1] || 8 !== Bt[2]) && jS("invalid-header");
          const St = new DataView(yield tt.slice(tt.size - 8).arrayBuffer());
          St.getUint32(0, !0) !== (tt => {
            const rt = (() => {
              if (OS) return OS;
              OS = [];
              for (let tt = 0; 256 > tt; tt++) {
                let rt = tt;
                for (let tt = 0; 8 > tt; tt++) rt = 1 & rt ? 3988292384 ^ rt >>> 1 : rt >>> 1;
                OS[tt] = rt >>> 0
              }
              return OS
            })();
            let Bt = 4294967295;
            for (let kt = 0; tt.length > kt; kt++) Bt = rt[255 & (Bt ^ tt[kt])] ^ Bt >>> 8;
            return (4294967295 ^ Bt) >>> 0
          })(rt) && jS("invalid-crc");
          const Nt = rt.length >>> 0;
          St.getUint32(4, !0) !== Nt && jS("invalid-size")
        })), function(tt, rt) {
          return cS.apply(this, arguments)
        });
      var cS;

      function bS() {
        return bS = Nt((function*(tt) {
          let rt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            Bt = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const rt = (new TextEncoder).encode(tt),
              Bt = new globalThis.CompressionStream("gzip"),
              St = Bt.writable.getWriter(),
              gt = St.write(rt).then((() => St.close())).catch((kt = Nt((function*(tt) {
                try {
                  yield St.abort(tt)
                } catch (tt) {}
                throw tt
              })), function(tt) {
                return kt.apply(this, arguments)
              })),
              Lt = new Response(Bt.readable).blob(),
              [Yt] = yield Promise.all([Lt, gt]);
            return yield PS(Yt, rt), Yt
          } catch (tt) {
            if (null == Bt ? void 0 : Bt.rethrow) throw tt;
            return rt && console.error("Failed to gzip compress data", tt), null
          }
          var kt
        })), bS.apply(this, arguments)
      }
      const mS = "0.9.4",
        yS = {
          DEBUG: !1,
          LIB_VERSION: mS,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: mS
        },
        FS = function(tt) {
          let {
            debugEnabled: rt
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const Bt = {
            N(Bt) {
              let kt;
              try {
                kt = typeof window > "u" ? void 0 : window
              } catch (tt) {
                return
              }
              for (var St = arguments.length, Nt = new Array(St > 1 ? St - 1 : 0), gt = 1; gt < St; gt++) Nt[gt - 1] = arguments[gt];
              kt && (yS.DEBUG || kt.POSTHOG_DEBUG || rt) && !US(kt.console) && kt.console && ("__rrweb_original__" in kt.console[Bt] ? kt.console[Bt].__rrweb_original__ : kt.console[Bt])(tt, ...Nt)
            },
            debug() {
              for (var tt = arguments.length, rt = new Array(tt), kt = 0; kt < tt; kt++) rt[kt] = arguments[kt];
              Bt.N("debug", ...rt)
            },
            info() {
              for (var tt = arguments.length, rt = new Array(tt), kt = 0; kt < tt; kt++) rt[kt] = arguments[kt];
              Bt.N("log", ...rt)
            },
            warn() {
              for (var tt = arguments.length, rt = new Array(tt), kt = 0; kt < tt; kt++) rt[kt] = arguments[kt];
              Bt.N("warn", ...rt)
            },
            error() {
              for (var tt = arguments.length, rt = new Array(tt), kt = 0; kt < tt; kt++) rt[kt] = arguments[kt];
              Bt.N("error", ...rt)
            },
            critical() {
              for (var rt = arguments.length, Bt = new Array(rt), kt = 0; kt < rt; kt++) Bt[kt] = arguments[kt];
              console.error(tt, ...Bt)
            },
            uninitializedWarning(tt) {
              Bt.error(`You must initialize PostHog before calling ${tt}`)
            },
            createLogger: (rt, Bt) => FS(`${tt} ${rt}`, Bt)
          };
          return Bt
        },
        pS = FS("[PostHog.js]"),
        aS = pS.createLogger;

      function sS(tt, rt) {
        if (!WS(tt))
          if (dS(tt)) tt.forEach(rt);
          else if (ZS(tt)) tt.forEach(((tt, Bt) => rt(tt, Bt)));
        else
          for (const Bt in tt) YS.call(tt, Bt) && rt(tt[Bt], Bt)
      }

      function CS(tt, rt, Bt, kt) {
        const {
          capture: St = !1,
          passive: Nt = !0
        } = null != kt ? kt : {};
        null == tt || tt.addEventListener(rt, Bt, {
          capture: St,
          passive: Nt
        })
      }
      const VS = ["localhost", "127.0.0.1"],
        TS = tt => {
          const rt = null == kS ? void 0 : kS.createElement("a");
          return US(rt) ? null : (rt.href = tt, rt)
        },
        uS = () => {},
        JS = tt => {
          var rt;
          if (xS(tt)) return null !== (rt = tt.__posthog_layer__) && void 0 !== rt ? rt : tt.__rrweb_layer__
        };

      function AS(tt, rt, Bt) {
        try {
          if (!(rt in tt)) return uS;
          const kt = {
              next: tt[rt]
            },
            St = Bt((function() {
              for (var tt = arguments.length, rt = new Array(tt), Bt = 0; Bt < tt; Bt++) rt[Bt] = arguments[Bt];
              return kt.next.apply(this, rt)
            }));
          return xS(St) && (St.prototype = St.prototype || {}, Object.defineProperties(St, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: kt
            }
          })), tt[rt] = St, () => {
            if (tt[rt] === St) return void(tt[rt] = kt.next);
            let Bt = tt[rt],
              Nt = JS(Bt);
            for (; Nt;) {
              if (Nt.next === St) return void(Nt.next = kt.next);
              Bt = Nt.next, Nt = JS(Bt)
            }
          }
        } catch (tt) {
          return uS
        }
      }

      function qS(tt, rt) {
        var Bt;
        const kt = function(tt) {
            try {
              return "string" == typeof tt ? new URL(tt).hostname : "url" in tt ? new URL(tt.url).hostname : tt.hostname
            } catch (tt) {
              return null
            }
          }(tt),
          St = {
            hostname: kt,
            isHostDenied: !1
          };
        if (!(null === (Bt = rt.payloadHostDenyList) || void 0 === Bt ? void 0 : Bt.length) || !(null == kt ? void 0 : kt.trim().length)) return St;
        for (const Nt of rt.payloadHostDenyList)
          if (kt.endsWith(Nt)) return {
            hostname: kt,
            isHostDenied: !0
          };
        return St
      }

      function zS(tt) {
        var rt;
        const Bt = null == rS || null === (rt = rS.location) || void 0 === rt ? void 0 : rt.href;
        return US(Bt) ? void 0 : function(tt, rt) {
          var Bt;
          const kt = null == tt || null === (Bt = tt.config) || void 0 === Bt ? void 0 : Bt.get_current_url;
          if (!xS(kt)) return rt;
          try {
            const tt = kt(rt);
            return MS(tt) && tt ? tt : rt
          } catch (tt) {
            return pS.error("Error in get_current_url, falling back to window.location.href", tt), rt
          }
        }(tt, Bt)
      }
      const lS = "$stored_person_properties",
        oS = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        eS = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        HS = [16, 15, 14, 13],
        vS = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        IS = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        GS = /[0-9A-Za-z_]/;

      function RS(tt) {
        let rt = 0,
          Bt = !1;
        for (let kt = tt.length - 1; kt >= 0; kt--) {
          let St = tt.charCodeAt(kt) - 48;
          Bt && (St *= 2, St > 9 && (St -= 9)), rt += St, Bt = !Bt
        }
        return rt % 10 == 0
      }
      const ES = 1e6;

      function tN(tt) {
        var rt;
        return Math.min(ES, null !== (rt = tt.payloadSizeLimitBytes) && void 0 !== rt ? rt : ES)
      }
      const rN = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: tt => tt,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: ES,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        BN = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        kN = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        SN = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        NN = tt => {
          WS(tt) || sS(Object.keys(tt), (rt => {
            (tt => {
              const rt = tt.toLowerCase();
              return BN.includes(rt) || SN.some((tt => rt.includes(tt)))
            })(rt) && (tt[rt] = "redacted")
          }))
        },
        gN = ["/s/", "/e/", "/i/"];

      function LN(tt, rt, Bt, kt) {
        if (WS(tt)) return tt;
        let St = (null == rt ? void 0 : rt["content-length"]) || function(tt) {
          return new Blob([tt]).size
        }(tt);
        return MS(St) && (St = parseInt(St)), St > Bt ? `[SessionRecording] ${kt} body too large to record (${St} bytes)` : tt
      }

      function YN(tt, rt) {
        if (WS(tt)) return tt;
        let Bt = tt;
        return function(tt) {
          let rt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (WS(tt)) return !1;
          if (MS(tt)) {
            if (tt = tt.trim(), rt ? oS.test((tt || "").replace(/[- ]/g, "")) : function(tt) {
                let rt;
                for (eS.lastIndex = 0; rt = eS.exec(tt);) {
                  const tt = rt[2];
                  if (!tt) continue;
                  const Bt = tt.replace(/[- ]/g, "");
                  for (let rt = 0; Bt.length > rt; rt++)
                    for (const tt of HS) {
                      const kt = rt + tt;
                      if (Bt.length >= kt) {
                        const tt = Bt.slice(rt, kt);
                        if (oS.test(tt) && RS(tt)) return !0
                      }
                    }
                }
                return !1
              }(tt)) return !1;
            if (rt ? vS.test(tt) : function(tt) {
                let rt;
                for (IS.lastIndex = 0; rt = IS.exec(tt);) {
                  const tt = rt[1],
                    Bt = rt[3];
                  if (!(tt && Bt && GS.test(tt) && GS.test(Bt))) return !0
                }
                return !1
              }(tt)) return !1
          }
          return !0
        }(Bt, !1) || (Bt = "[SessionRecording] " + rt + " body redacted"), sS(kN, (tt => {
          (null == Bt ? void 0 : Bt.length) && -1 !== (null == Bt ? void 0 : Bt.indexOf(tt)) && (Bt = "[SessionRecording] " + rt + " body redacted as might contain: " + tt)
        })), Bt
      }
      const DN = new WeakSet,
        dN = aS("[Recorder]"),
        xN = tt => "navigation" === tt.entryType,
        nN = tt => "resource" === tt.entryType,
        UN = () => {};

      function MN(tt, rt) {
        var Bt;
        return xN(rt) && "complete" === (null === (Bt = tt.document) || void 0 === Bt ? void 0 : Bt.readyState) && rt.loadEventEnd > 0
      }

      function iN(tt, rt) {
        return rt.recordInitialRequests ? tt.performance.getEntries().filter((Bt => MN(tt, Bt) || nN(Bt) && rt.initiatorTypes.includes(Bt.initiatorType))) : rt.performanceEntryTypeToObserve.includes("navigation") ? function(tt) {
          var rt;
          return "complete" !== (null === (rt = tt.document) || void 0 === rt ? void 0 : rt.readyState) ? [] : tt.performance.getEntriesByType("navigation").filter((rt => MN(tt, rt)))
        }(tt) : []
      }

      function WN(tt, rt) {
        return !!rt && (KS(rt) || rt[tt])
      }

      function fN(tt) {
        if ("undefined" == typeof Request) return !1;
        if (tt instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(tt)
        } catch (tt) {
          return !1
        }
      }
      const KN = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function ZN(tt) {
        let {
          type: rt,
          recordBody: Bt,
          headers: kt,
          url: St
        } = tt;

        function Nt(tt) {
          const rt = Object.keys(kt).find((tt => "content-type" === tt.toLowerCase())),
            Bt = rt && kt[rt];
          return tt.some((tt => null == Bt ? void 0 : Bt.toLowerCase().includes(tt)))
        }
        if (!Bt) return !1;
        if (function tt(rt) {
            try {
              return "string" == typeof rt ? rt.startsWith("blob:") : rt instanceof URL ? "blob:" === rt.protocol : !!fN(rt) && tt(rt.url)
            } catch (tt) {
              return !1
            }
          }(St)) return !1;
        if (Nt(KN)) return !1;
        if (KS(Bt)) return !0;
        if (dS(Bt)) return Nt(Bt);
        const gt = Bt[rt];
        return KS(gt) ? gt : Nt(gt)
      }

      function XN(tt, rt, Bt, kt, St) {
        return QN.apply(this, arguments)
      }

      function QN() {
        return QN = Nt((function*(tt, rt, Bt, kt, St) {
          let Nt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (Nt > 10) return dN.warn("Failed to get performance entry for request", {
            url: Bt,
            initiatorType: rt
          }), null;
          const gt = function(tt, rt) {
            for (let Bt = tt.length - 1; Bt >= 0; Bt -= 1)
              if (rt(tt[Bt])) return tt[Bt]
          }(tt.performance.getEntriesByName(Bt), (tt => nN(tt) && tt.initiatorType === rt && (US(kt) || tt.startTime >= kt) && (US(St) || St >= tt.startTime)));
          return gt || (yield new Promise((tt => setTimeout(tt, 50 * Nt))), XN(tt, rt, Bt, kt, St, Nt + 1))
        })), QN.apply(this, arguments)
      }

      function wN(tt) {
        let {
          body: rt,
          options: Bt,
          url: kt
        } = tt;
        if (WS(rt)) return null;
        const {
          hostname: St,
          isHostDenied: Nt
        } = qS(kt, Bt);
        if (Nt) return St + " is in deny list";
        if (MS(rt)) return rt;
        if ((tt => "u" > typeof Document && tt instanceof Document)(rt)) return rt.textContent;
        if (ZS(rt)) return function(tt) {
          let rt, Bt, kt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const St = [];
          return sS(tt, (function(tt, kt) {
            US(tt) || US(kt) || "undefined" === kt || (rt = encodeURIComponent((tt => tt instanceof File)(tt) ? tt.name : tt.toString()), Bt = encodeURIComponent(kt), St[St.length] = Bt + "=" + rt)
          })), St.join(kt)
        }(rt);
        if (nS(rt)) try {
          return JSON.stringify(rt)
        } catch (rt) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(rt)
      }

      function hN(tt, rt) {
        let {
          entry: Bt,
          method: St,
          status: Nt,
          networkRequest: gt,
          isInitial: Lt,
          start: Yt,
          end: Dt,
          url: dt,
          initiatorType: xt
        } = rt;
        Yt = Bt ? Bt.startTime : Yt, Dt = Bt ? Bt.responseEnd : Dt;
        const nt = Math.floor(Date.now() - tt.performance.now()),
          Ut = Math.floor(nt + (Yt || 0)),
          Mt = [kt(kt({}, Bt ? JSON.parse(JSON.stringify(Bt.toJSON())) : {
            name: dt
          }), {}, {
            startTime: US(Yt) ? void 0 : Math.round(Yt),
            endTime: US(Dt) ? void 0 : Math.round(Dt),
            timeOrigin: nt,
            timestamp: Ut,
            method: St,
            initiatorType: xt || (Bt ? Bt.initiatorType : void 0),
            status: Nt,
            requestHeaders: gt.requestHeaders,
            requestBody: gt.requestBody,
            responseHeaders: gt.responseHeaders,
            responseBody: gt.responseBody,
            isInitial: Lt
          })];
        if ((tt => !iS(tt) && ("navigation" === tt.entryType || "resource" === tt.entryType))(Bt))
          for (const kt of Bt.serverTiming || []) Mt.push({
            timeOrigin: nt,
            timestamp: Ut,
            startTime: Math.round(Bt.startTime),
            name: kt.name,
            duration: kt.duration,
            entryType: "serverTiming"
          });
        return Mt
      }
      const ON = ["video/", "audio/"];

      function jN(tt) {
        return nS(tt) && xS(tt.getReader) && xS(tt.tee)
      }
      const PN = "[SessionReplay] Timeout while trying to read body",
        cN = "[SessionReplay] Failed to read body";

      function bN(tt) {
        return `${cN}: ${tt}`
      }

      function mN(tt) {
        return `[SessionReplay] Body too large to record (> ${tt} bytes)`
      }

      function yN(tt, rt) {
        if (!rt.streamNetworkBody) return function(tt) {
          return new Promise((rt => {
            const Bt = setTimeout((() => rt(PN)), 500);
            try {
              tt.clone().text().then((tt => rt(tt)), (tt => rt(bN(tt)))).finally((() => clearTimeout(Bt)))
            } catch (tt) {
              clearTimeout(Bt), rt(cN)
            }
          }))
        }(tt);
        const Bt = tN(rt);
        return function(tt, rt) {
          try {
            var Bt, kt;
            const St = null === (Bt = tt.headers) || void 0 === Bt || null === (kt = Bt.get) || void 0 === kt ? void 0 : kt.call(Bt, "content-length");
            if (!St) return !1;
            const Nt = parseInt(St, 10);
            return Number.isFinite(Nt) && Nt > rt
          } catch (tt) {
            return !1
          }
        }(tt, Bt) ? Promise.resolve(mN(Bt)) : function(tt, rt) {
          return new Promise((Bt => {
            let kt, St = !1;

            function Nt() {
              try {
                null == kt || kt.cancel().catch((() => {}))
              } catch (tt) {}
            }

            function gt(tt) {
              St || (St = !0, clearTimeout(Lt), Nt(), Bt(tt))
            }
            const Lt = setTimeout((() => gt(PN)), 500);
            let Yt;
            try {
              Yt = tt.clone()
            } catch (tt) {
              return void gt(cN)
            }
            const Dt = Yt.body;
            if (!jN(Dt) || "undefined" == typeof TextDecoder) {
              try {
                Yt.text().then((tt => gt(tt)), (tt => gt(bN(tt))))
              } catch (tt) {
                gt(cN)
              }
              return
            }
            try {
              kt = Dt.getReader()
            } catch (tt) {
              return void gt(cN)
            }
            const dt = [];
            let xt = 0;
            ! function tt() {
              kt.read().then((Bt => {
                let {
                  done: kt,
                  value: Lt
                } = Bt;
                if (St) Nt();
                else if (kt) gt((new TextDecoder).decode(function(tt, rt) {
                  const Bt = new Uint8Array(rt);
                  let kt = 0;
                  for (const St of tt) Bt.set(St, kt), kt += St.byteLength;
                  return Bt
                }(dt, xt)));
                else {
                  if (Lt) {
                    if (xt + Lt.byteLength > rt) return void gt(mN(rt));
                    xt += Lt.byteLength, dt.push(Lt)
                  }
                  tt()
                }
              }), (tt => gt(bN(tt))))
            }()
          }))
        }(tt, Bt)
      }

      function FN(tt) {
        return pN.apply(this, arguments)
      }

      function pN() {
        return (pN = Nt((function*(tt) {
          let {
            r: rt,
            options: Bt,
            url: kt
          } = tt;
          const {
            hostname: St,
            isHostDenied: Nt
          } = qS(kt, Bt);
          return Nt ? Promise.resolve(St + " is in deny list") : yN(rt, Bt)
        }))).apply(this, arguments)
      }

      function aN(tt) {
        return sN.apply(this, arguments)
      }

      function sN() {
        return (sN = Nt((function*(tt) {
          let {
            r: rt,
            options: Bt,
            url: kt
          } = tt;
          const St = function(tt) {
            let {
              r: rt,
              options: Bt,
              url: kt
            } = tt;
            var St;
            if ("chunked" === rt.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const Nt = null === (St = rt.headers.get("Content-Type")) || void 0 === St ? void 0 : St.toLowerCase(),
              gt = ON.some((tt => null == Nt ? void 0 : Nt.startsWith(tt)));
            if (Nt && gt) return `Content-Type ${Nt} is not supported`;
            const {
              hostname: Lt,
              isHostDenied: Yt
            } = qS(kt, Bt);
            return Yt ? Lt + " is in deny list" : null
          }({
            r: rt,
            options: Bt,
            url: kt
          });
          return iS(St) ? yN(rt, Bt) : Promise.resolve(St)
        }))).apply(this, arguments)
      }
      let CN = null;

      function VN(tt, rt, Bt) {
        if (!("performance" in rt)) return () => {};
        if (CN) return dN.warn("Network observer already initialised, doing nothing"), () => {};
        const St = Bt ? Object.assign({}, rN, Bt) : rN;
        let gt = !0,
          Lt = !1;
        const Yt = rt => {
            if (!gt) return;
            const Bt = [];
            let Nt = !1;
            rt.requests.forEach((tt => {
              const rt = "serverTiming" === tt.entryType;
              if (rt && Nt) return;
              let kt;
              try {
                kt = St.maskRequestFn(tt)
              } catch (tt) {
                return Lt || (Lt = !0, dN.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(rt || (Nt = !0))
              }
              rt || (Nt = !kt || (tt => !!tt && DN.has(tt))(kt)), kt && Bt.push(kt)
            })), Bt.length > 0 && tt(kt(kt({}, rt), {}, {
              requests: Bt
            }))
          },
          Dt = function(tt, rt, Bt) {
            try {
              tt({
                requests: iN(rt, Bt).flatMap((tt => hN(rt, {
                  entry: tt,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (tt) {
              dN.error("Failed to capture initial performance entries for network capture", tt)
            }
            const kt = rt.PerformanceObserver,
              St = null == kt ? void 0 : kt.supportedEntryTypes;
            if (!kt || !dS(St)) return;
            const Nt = St.filter((tt => Bt.performanceEntryTypeToObserve.includes(tt)));
            if (!Nt.length) return;
            const gt = new kt((kt => {
              tt({
                requests: kt.getEntries().filter((tt => xN(tt) || nN(tt) && Bt.initiatorTypes.includes(tt.initiatorType) && (tt => !Bt.recordBody && !Bt.recordHeaders || "xmlhttprequest" !== tt.initiatorType && "fetch" !== tt.initiatorType)(tt))).flatMap((tt => hN(rt, {
                  entry: tt,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return gt.observe({
              entryTypes: Nt
            }), () => {
              gt.disconnect()
            }
          }(Yt, rt, St),
          dt = St.recordHeaders || St.recordBody;
        if (!Dt && !dt) return gt = !1, UN;
        let xt = () => {},
          nt = () => {};
        return dt && (xt = function(tt, rt, Bt) {
          if (!Bt.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const kt = WN("request", Bt.recordHeaders),
            St = WN("response", Bt.recordHeaders),
            Nt = AS(rt.XMLHttpRequest.prototype, "open", (Nt => function(gt, Lt) {
              let Yt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                Dt = arguments.length > 3 ? arguments[3] : void 0,
                dt = arguments.length > 4 ? arguments[4] : void 0;
              const xt = this;
              try {
                const Nt = new Request(Lt),
                  Yt = {};
                let Dt, dt;
                const nt = {},
                  Ut = xt.setRequestHeader.bind(xt);
                xt.setRequestHeader = (tt, rt) => (nt[tt] = rt, Ut(tt, rt)), kt && (Yt.requestHeaders = nt);
                const Mt = xt.send.bind(xt);
                xt.send = tt => (ZN({
                  type: "request",
                  headers: nt,
                  url: Lt,
                  recordBody: Bt.recordBody
                }) && (Yt.requestBody = wN({
                  body: tt,
                  options: Bt,
                  url: Lt
                })), Dt = rt.performance.now(), Mt(tt));
                const it = () => {
                    xt.removeEventListener("readystatechange", Wt), xt.removeEventListener("error", it), xt.removeEventListener("abort", it), xt.removeEventListener("timeout", it)
                  },
                  Wt = () => {
                    if (xt.readyState !== xt.DONE) return;
                    it(), dt = rt.performance.now();
                    const kt = {};
                    xt.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((tt => {
                      const rt = tt.split(": "),
                        Bt = rt.shift(),
                        St = rt.join(": ");
                      Bt && (kt[Bt] = St)
                    })), St && (Yt.responseHeaders = kt), ZN({
                      type: "response",
                      headers: kt,
                      url: Lt,
                      recordBody: Bt.recordBody
                    }) && (Yt.responseBody = wN({
                      body: xt.response,
                      options: Bt,
                      url: Lt
                    })), XN(rt, "xmlhttprequest", Nt.url, Dt, dt).then((Bt => {
                      tt({
                        requests: hN(rt, {
                          entry: Bt,
                          method: gt,
                          status: null == xt ? void 0 : xt.status,
                          networkRequest: Yt,
                          start: Dt,
                          end: dt,
                          url: Lt.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                xt.addEventListener("readystatechange", Wt), xt.addEventListener("error", it), xt.addEventListener("abort", it), xt.addEventListener("timeout", it)
              } catch (tt) {
                dN.error("Failed to instrument XHR for network capture", tt)
              }
              Nt.call(xt, gt, Lt.toString(), Yt, Dt, dt)
            }));
          return () => {
            Nt()
          }
        }(Yt, rt, St), nt = !0 === St.captureFetchSynchronously ? function(tt, rt, Bt) {
          if (!Bt.initiatorTypes.includes("fetch")) return () => {};
          const kt = WN("request", Bt.recordHeaders),
            St = WN("response", Bt.recordHeaders),
            gt = AS(rt, "fetch", (gt => function(Lt, Yt) {
              let Dt;
              try {
                Dt = new Request(Lt, Yt)
              } catch (tt) {
                dN.error("Failed to instrument fetch for network capture", tt);
                try {
                  return Promise.resolve(gt(Lt, Yt))
                } catch (tt) {
                  return new Promise(((Bt, kt) => kt(tt)))
                }
              }
              const dt = {};
              let xt, nt;
              const Ut = Nt((function*() {
                  try {
                    const tt = {};
                    Dt.headers.forEach(((rt, Bt) => {
                      tt[Bt] = rt
                    })), kt && (dt.requestHeaders = tt), !jN(null == Yt ? void 0 : Yt.body) && ZN({
                      type: "request",
                      headers: tt,
                      url: Lt,
                      recordBody: Bt.recordBody
                    }) && (dt.requestBody = yield FN({
                      r: Dt,
                      options: Bt,
                      url: Lt
                    }))
                  } catch (tt) {
                    dN.error("Failed to record fetch request for network capture", tt)
                  }
                }))(),
                Mt = (it = Nt((function*(tt) {
                  try {
                    const rt = {};
                    tt.headers.forEach(((tt, Bt) => {
                      rt[Bt] = tt
                    })), St && (dt.responseHeaders = rt), ZN({
                      type: "response",
                      headers: rt,
                      url: Lt,
                      recordBody: Bt.recordBody
                    }) && (dt.responseBody = yield aN({
                      r: tt,
                      options: Bt,
                      url: Lt
                    }))
                  } catch (tt) {
                    dN.error("Failed to record fetch response for network capture", tt)
                  }
                })), function(tt) {
                  return it.apply(this, arguments)
                });
              var it;
              try {
                xt = rt.performance.now()
              } catch (tt) {}
              let Wt;
              try {
                Wt = fN(Lt) ? gt(Dt) : gt(Lt, Yt)
              } catch (tt) {
                Wt = new Promise(((Bt, kt) => kt(tt)))
              }
              const ft = Promise.resolve(Wt).then((tt => {
                try {
                  nt = rt.performance.now()
                } catch (tt) {}
                return {
                  status: "fulfilled",
                  response: tt
                }
              }), (tt => ({
                status: "rejected",
                error: tt
              })));
              return Nt((function*() {
                let Bt;
                try {
                  yield Ut;
                  const tt = yield ft;
                  if ("rejected" === tt.status) throw tt.error;
                  return Bt = tt.response, yield Mt(Bt), Bt
                } finally {
                  (kt = Bt, XN(rt, "fetch", Dt.url, xt, nt).then((Bt => {
                    tt({
                      requests: hN(rt, {
                        entry: Bt,
                        method: Dt.method,
                        status: null == kt ? void 0 : kt.status,
                        networkRequest: dt,
                        start: xt,
                        end: nt,
                        url: Dt.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var kt
              }))()
            }));
          return () => {
            gt()
          }
        }(Yt, rt, St) : function(tt, rt, Bt) {
          if (!Bt.initiatorTypes.includes("fetch")) return () => {};
          const kt = WN("request", Bt.recordHeaders),
            St = WN("response", Bt.recordHeaders),
            gt = AS(rt, "fetch", (gt => function() {
              var Lt = Nt((function*(Nt, Lt) {
                let Yt, Dt;
                try {
                  Yt = new Request(Nt, Lt)
                } catch (tt) {
                  return dN.error("Failed to instrument fetch for network capture", tt), gt(Nt, Lt)
                }
                const dt = {};
                let xt, nt;
                try {
                  try {
                    const tt = {};
                    Yt.headers.forEach(((rt, Bt) => {
                      tt[Bt] = rt
                    })), kt && (dt.requestHeaders = tt), !jN(null == Lt ? void 0 : Lt.body) && ZN({
                      type: "request",
                      headers: tt,
                      url: Nt,
                      recordBody: Bt.recordBody
                    }) && (dt.requestBody = yield FN({
                      r: Yt,
                      options: Bt,
                      url: Nt
                    }))
                  } catch (tt) {
                    dN.error("Failed to record fetch request for network capture", tt)
                  }
                  xt = rt.performance.now(), Dt = fN(Nt) ? yield gt(Yt): yield gt(Nt, Lt), nt = rt.performance.now();
                  try {
                    const tt = {};
                    Dt.headers.forEach(((rt, Bt) => {
                      tt[Bt] = rt
                    })), St && (dt.responseHeaders = tt), ZN({
                      type: "response",
                      headers: tt,
                      url: Nt,
                      recordBody: Bt.recordBody
                    }) && (dt.responseBody = yield aN({
                      r: Dt,
                      options: Bt,
                      url: Nt
                    }))
                  } catch (tt) {
                    dN.error("Failed to record fetch response for network capture", tt)
                  }
                  return Dt
                } finally {
                  XN(rt, "fetch", Yt.url, xt, nt).then((Bt => {
                    tt({
                      requests: hN(rt, {
                        entry: Bt,
                        method: Yt.method,
                        status: null == Dt ? void 0 : Dt.status,
                        networkRequest: dt,
                        start: xt,
                        end: nt,
                        url: Yt.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(tt, rt) {
                return Lt.apply(this, arguments)
              }
            }()));
          return () => {
            gt()
          }
        }(Yt, rt, St)), CN = () => {
          gt = !1, null == Dt || Dt(), xt(), nt(), CN = null
        }, CN
      }
      const TN = "$replay_override_sampling",
        uN = "$replay_override_linked_flag",
        JN = "$replay_override_url_trigger",
        AN = "$replay_override_event_trigger",
        qN = "$session_is_sampled",
        zN = "$session_recording_url_trigger_activated_session",
        lN = "$session_recording_event_trigger_activated_session",
        oN = "$posthog_sr_group_event_trigger_",
        eN = "$posthog_sr_group_url_trigger_",
        HN = "$sess_rec_flush_size",
        vN = "$sdk_debug_replay_event_trigger_status",
        IN = "$sdk_debug_replay_linked_flag_trigger_status",
        GN = "$sdk_debug_replay_matched_recording_trigger_groups",
        RN = "$sdk_debug_replay_pending_trigger_conditions",
        EN = "$sdk_debug_replay_remote_trigger_matching_config",
        tg = "$sdk_debug_replay_trigger_groups_count",
        rg = "$sdk_debug_replay_url_trigger_status",
        Bg = "$sdk_debug_rrweb_attached",
        kg = "$sdk_debug_rrweb_start_attempted",
        Sg = "$session_recording_start_reason",
        Ng = "disabled",
        gg = "sampled",
        Lg = "active",
        Yg = "buffering",
        Dg = "paused",
        dg = "rrweb_error",
        xg = "trigger_activated",
        ng = "trigger_pending",
        Ug = "trigger_disabled";

      function Mg(tt, rt, Bt, kt, St, Nt) {
        return 0 === rt ? Ug : (null == tt ? void 0 : tt.get_property(Bt ? kt + Bt : St)) === Nt ? xg : ng
      }

      function ig(tt, rt, Bt) {
        return rt.some((rt => {
          var kt;
          return "regex" === rt.matching && (null !== (kt = null == Bt ? void 0 : Bt.get(rt.url)) && void 0 !== kt ? kt : new RegExp(rt.url)).test(tt)
        }))
      }

      function Wg(tt) {
        return tt.includes("trigger_activated") ? xg : tt.includes("trigger_pending") ? ng : Ug
      }

      function fg(tt) {
        const rt = new Set(tt);
        switch (rt.delete(Ug), rt.size) {
          case 0:
            return Ug;
          case 1:
            return Array.from(rt)[0];
          default:
            return ng
        }
      }
      var Kg = class {
          constructor(tt) {
            this.q = tt
          }
          triggerStatus(tt) {
            return Wg(this.q.map((rt => rt.triggerStatus(tt))))
          }
          triggerStatusNoSideEffects(tt) {
            return Wg(this.q.map((rt => rt.triggerStatusNoSideEffects(tt))))
          }
          stop() {
            this.q.forEach((tt => tt.stop()))
          }
        },
        Zg = class {
          constructor(tt) {
            this.q = tt
          }
          triggerStatus(tt) {
            return fg(this.q.map((rt => rt.triggerStatus(tt))))
          }
          triggerStatusNoSideEffects(tt) {
            return fg(this.q.map((rt => rt.triggerStatusNoSideEffects(tt))))
          }
          stop() {
            this.q.forEach((tt => tt.stop()))
          }
        },
        Xg = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return xg
          }
          stop() {}
        };
      const Qg = tt => "sessionRecording" in tt;
      var wg = class {
          constructor(tt, rt) {
            this._instance = tt, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = rt
          }
          onConfig(tt) {
            var rt, Bt;
            this.j = (Qg(tt) ? nS(tt.sessionRecording) ? null === (rt = tt.sessionRecording) || void 0 === rt ? void 0 : rt.urlTriggers : [] : null == tt ? void 0 : tt.urlTriggers) || [], this.B = (Qg(tt) ? nS(tt.sessionRecording) ? null === (Bt = tt.sessionRecording) || void 0 === Bt ? void 0 : Bt.urlBlocklist : [] : null == tt ? void 0 : tt.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const tt of this.j)
              if ("regex" === tt.matching && !this.H.has(tt.url)) try {
                this.H.set(tt.url, new RegExp(tt.url))
              } catch (rt) {
                pS.error("Invalid URL trigger regex pattern:", tt.url, rt)
              }
            for (const tt of this.B)
              if ("regex" === tt.matching && !this.U.has(tt.url)) try {
                this.U.set(tt.url, new RegExp(tt.url))
              } catch (rt) {
                pS.error("Invalid URL blocklist regex pattern:", tt.url, rt)
              }
          }
          onRemoteConfig(tt) {
            this.onConfig(tt)
          }
          Z(tt) {
            return Mg(this._instance, this.j.length, this.V, eN, zN, tt)
          }
          triggerStatus(tt) {
            const rt = this.triggerStatusNoSideEffects(tt);
            return this._instance.register_for_session({
              [rg]: rt
            }), rt
          }
          triggerStatusNoSideEffects(tt) {
            return this.Z(tt)
          }
          isCurrentUrlBlocked() {
            const tt = zS(this._instance);
            if (!tt) return !1;
            try {
              return ig(tt, this.B, this.U)
            } catch (tt) {
              return !0
            }
          }
          checkUrlBlocklist(tt, rt) {
            const Bt = zS(this._instance);
            if (!Bt) return;
            if (Bt === this.W) return;
            this.W = Bt;
            const kt = this.urlBlocked,
              St = ig(Bt, this.B, this.U);
            kt && St || (St && !kt ? tt() : !St && kt && rt())
          }
          checkUrlTriggerConditions(tt, rt, Bt, kt) {
            const St = zS(this._instance);
            if (!St) return;
            if (St === this.W) return;
            this.W = St;
            const Nt = this.urlBlocked,
              gt = ig(St, this.B, this.U);
            gt && !Nt ? tt() : !gt && Nt && rt();
            const Lt = this.Z(kt) === xg,
              Yt = ig(St, this.j, this.H);
            !Lt && Yt && Bt("url", St)
          }
          stop() {
            this.W = ""
          }
        },
        hg = class {
          constructor(tt) {
            this._instance = tt, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const tt = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [IN]: tt
            }), tt
          }
          triggerStatusNoSideEffects() {
            let tt = ng;
            return WS(this.linkedFlag) && (tt = Ug), this.linkedFlagSeen && (tt = xg), tt
          }
          onConfig(tt, rt) {
            var Bt;
            if (this.linkedFlag = (Qg(tt) ? nS(tt.sessionRecording) ? null === (Bt = tt.sessionRecording) || void 0 === Bt ? void 0 : Bt.linkedFlag : null : null == tt ? void 0 : tt.linkedFlag) || null, !WS(this.linkedFlag) && !this.linkedFlagSeen) {
              const tt = MS(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                Bt = MS(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((kt, St) => {
                let Nt = !1;
                if (nS(St) && tt in St) {
                  const rt = St[tt];
                  Nt = KS(rt) ? !0 === rt : Bt ? rt === Bt : !!rt
                }
                const gt = Nt && !this.linkedFlagSeen;
                this.linkedFlagSeen = Nt, gt && rt(tt, Bt)
              }))
            }
          }
          onRemoteConfig(tt, rt) {
            this.onConfig(tt, rt)
          }
          stop() {
            this.J()
          }
        },
        Og = class {
          constructor(tt, rt) {
            this._instance = tt, this.K = [], this.V = rt
          }
          onConfig(tt) {
            var rt;
            this.K = (Qg(tt) ? nS(tt.sessionRecording) ? null === (rt = tt.sessionRecording) || void 0 === rt ? void 0 : rt.eventTriggers : [] : null == tt ? void 0 : tt.eventTriggers) || []
          }
          onRemoteConfig(tt) {
            this.onConfig(tt)
          }
          X(tt) {
            return Mg(this._instance, this.K.length, this.V, oN, lN, tt)
          }
          triggerStatus(tt) {
            const rt = this.triggerStatusNoSideEffects(tt);
            return this._instance.register_for_session({
              [vN]: rt
            }), rt
          }
          triggerStatusNoSideEffects(tt) {
            return this.X(tt)
          }
          checkEventTriggerConditions(tt, rt, Bt) {
            if (0 === this.K.length) return;
            const kt = this.X(Bt) === xg,
              St = this.K.includes(tt);
            !kt && St && rt("event", tt)
          }
          stop() {}
        },
        jg = class {
          constructor(tt, rt, Bt) {
            if (this._instance = tt, this.group = rt, this.Y = new wg(tt, rt.id), this.tt = new Og(tt, rt.id), this.et = new hg(tt), rt.conditions.events && rt.conditions.events.length > 0 || rt.conditions.urls && rt.conditions.urls.length > 0 || rt.conditions.flag) {
              const tt = (rt.conditions.events || []).map((tt => tt.name)),
                kt = {
                  urlTriggers: rt.conditions.urls || [],
                  eventTriggers: tt,
                  linkedFlag: rt.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(kt), this.tt.onConfig(kt), this.et.onConfig(kt, Bt);
              const St = [this.tt, this.Y, this.et];
              this.nt = "any" === rt.conditions.matchType ? new Kg(St) : new Zg(St)
            } else this.nt = new Xg
          }
          triggerStatus(tt) {
            return this.nt.triggerStatus(tt)
          }
          triggerStatusNoSideEffects(tt) {
            return this.nt.triggerStatusNoSideEffects(tt)
          }
          getPendingTriggerConditions(tt) {
            return "trigger_pending" !== this.triggerStatusNoSideEffects(tt) ? [] : [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(tt)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(tt)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((tt => {
              let {
                status: rt
              } = tt;
              return rt === ng
            })).map((tt => {
              let {
                label: rt
              } = tt;
              return rt
            }))
          }
          checkEventTriggerConditions(tt, rt, Bt) {
            this.tt.checkEventTriggerConditions(tt, rt, Bt)
          }
          checkUrlTriggerConditions(tt, rt, Bt, kt) {
            this.Y.checkUrlTriggerConditions(tt, rt, Bt, kt)
          }
          activateTrigger(tt, rt) {
            var Bt;
            const kt = "url" === tt ? eN + this.group.id : oN + this.group.id;
            null === (Bt = this._instance.persistence) || void 0 === Bt || Bt.register({
              [kt]: rt
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function Pg(tt) {
        if (tt.rrwebError) return dg;
        if (!tt.receivedFlags) return Yg;
        if (!tt.isRecordingEnabled) return Ng;
        if (tt.urlTriggerMatching.urlBlocked) return Dg;
        const rt = !0 === tt.isSampled,
          Bt = new Kg([tt.eventTriggerMatching, tt.urlTriggerMatching, tt.linkedFlagMatching]).triggerStatus(tt.sessionId);
        return rt ? gg : "trigger_activated" === Bt ? Lg : "trigger_pending" === Bt ? Yg : !1 === tt.isSampled ? Ng : Lg
      }

      function cg(tt) {
        if (tt.rrwebError) return dg;
        if (!tt.receivedFlags) return Yg;
        if (!tt.isRecordingEnabled) return Ng;
        if (tt.urlTriggerMatching.urlBlocked) return Dg;
        const rt = new Zg([tt.eventTriggerMatching, tt.urlTriggerMatching, tt.linkedFlagMatching]).triggerStatus(tt.sessionId),
          Bt = rt !== Ug,
          kt = KS(tt.isSampled);
        return Bt && "trigger_pending" === rt ? Yg : Bt && "trigger_disabled" === rt || kt && !tt.isSampled ? Ng : !0 === tt.isSampled ? gg : Lg
      }

      function bg() {
        const tt = [];
        return function(rt, Bt) {
          if (nS(Bt) || dS(Bt)) {
            for (; tt.length > 0 && tt[tt.length - 1] !== this;) tt.pop();
            return tt.includes(Bt) ? "[Circular]" : (tt.push(Bt), Bt)
          }
          return Bt
        }
      }

      function mg(tt) {
        try {
          const rt = JSON.stringify(tt, bg());
          return rt ? new Blob([rt]).size : 0
        } catch (tt) {
          return -1
        }
      }

      function yg(tt) {
        if (iS(tt)) return 4;
        if (US(tt)) return 0;
        switch (typeof tt) {
          case "string":
            return tt.length + 2;
          case "number":
            return String(tt).length;
          case "boolean":
            return tt ? 4 : 5;
          case "object": {
            if (dS(tt)) {
              let rt = 2;
              for (let Bt = 0; tt.length > Bt; Bt++) {
                Bt > 0 && (rt += 1);
                const kt = tt[Bt];
                rt += US(kt) || iS(kt) ? 4 : yg(kt)
              }
              return rt
            }
            const rt = tt;
            let Bt = 2,
              kt = !0;
            for (const tt in rt) {
              if (!{}.hasOwnProperty.call(rt, tt)) continue;
              const St = rt[tt];
              US(St) || (kt || (Bt += 1), kt = !1, Bt += tt.length + 3 + yg(St))
            }
            return Bt
          }
          default:
            return 0
        }
      }

      function Fg(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (tt.size >= rt && tt.data.length > 1) {
          const rt = Math.floor(tt.data.length / 2),
            Bt = tt.sizes.slice(0, rt),
            kt = tt.sizes.slice(rt);
          return [Fg({
            size: Bt.reduce(((tt, rt) => tt + rt), 0),
            data: tt.data.slice(0, rt),
            sizes: Bt,
            sessionId: tt.sessionId,
            windowId: tt.windowId
          }), Fg({
            size: kt.reduce(((tt, rt) => tt + rt), 0),
            data: tt.data.slice(rt),
            sizes: kt,
            sessionId: tt.sessionId,
            windowId: tt.windowId
          })].flatMap((tt => tt))
        }
        return [tt]
      }
      var pg = Uint8Array,
        ag = Uint16Array,
        sg = Uint32Array,
        Cg = new pg([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        Vg = new pg([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        Tg = new pg([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        ug = function(tt, rt) {
          for (var Bt = new ag(31), kt = 0; 31 > kt; ++kt) Bt[kt] = rt += 1 << tt[kt - 1];
          var St = new sg(Bt[30]);
          for (kt = 1; 30 > kt; ++kt)
            for (var Nt = Bt[kt]; Bt[kt + 1] > Nt; ++Nt) St[Nt] = Nt - Bt[kt] << 5 | kt;
          return [Bt, St]
        },
        Jg = ug(Cg, 2),
        Ag = Jg[1];
      Jg[0][28] = 258, Ag[258] = 28;
      for (var qg = ug(Vg, 0)[1], zg = new ag(32768), lg = 0; 32768 > lg; ++lg) {
        var og = (43690 & lg) >>> 1 | (21845 & lg) << 1;
        zg[lg] = ((65280 & (og = (61680 & (og = (52428 & og) >>> 2 | (13107 & og) << 2)) >>> 4 | (3855 & og) << 4)) >>> 8 | (255 & og) << 8) >>> 1
      }
      var eg = function(tt, rt, Bt) {
          for (var kt = tt.length, St = 0, Nt = new ag(rt); kt > St; ++St) ++Nt[tt[St] - 1];
          var gt, Lt = new ag(rt);
          for (St = 0; rt > St; ++St) Lt[St] = Lt[St - 1] + Nt[St - 1] << 1;
          if (Bt) {
            gt = new ag(1 << rt);
            var Yt = 15 - rt;
            for (St = 0; kt > St; ++St)
              if (tt[St])
                for (var Dt = St << 4 | tt[St], dt = rt - tt[St], xt = Lt[tt[St] - 1]++ << dt, nt = xt | (1 << dt) - 1; nt >= xt; ++xt) gt[zg[xt] >>> Yt] = Dt
          } else
            for (gt = new ag(kt), St = 0; kt > St; ++St) gt[St] = zg[Lt[tt[St] - 1]++] >>> 15 - tt[St];
          return gt
        },
        Hg = new pg(288);
      for (lg = 0; 144 > lg; ++lg) Hg[lg] = 8;
      for (lg = 144; 256 > lg; ++lg) Hg[lg] = 9;
      for (lg = 256; 280 > lg; ++lg) Hg[lg] = 7;
      for (lg = 280; 288 > lg; ++lg) Hg[lg] = 8;
      var vg = new pg(32);
      for (lg = 0; 32 > lg; ++lg) vg[lg] = 5;
      var Ig = eg(Hg, 9, 0),
        Gg = eg(vg, 5, 0),
        Rg = function(tt) {
          return (tt / 8 | 0) + (7 & tt && 1)
        },
        Eg = function(tt, rt, Bt) {
          (null == rt || 0 > rt) && (rt = 0), (null == Bt || Bt > tt.length) && (Bt = tt.length);
          var kt = new(tt instanceof ag ? ag : tt instanceof sg ? sg : pg)(Bt - rt);
          return kt.set(tt.subarray(rt, Bt)), kt
        },
        tL = function(tt, rt, Bt) {
          var kt = rt / 8 | 0;
          tt[kt] |= Bt <<= 7 & rt, tt[kt + 1] |= Bt >>> 8
        },
        rL = function(tt, rt, Bt) {
          var kt = rt / 8 | 0;
          tt[kt] |= Bt <<= 7 & rt, tt[kt + 1] |= Bt >>> 8, tt[kt + 2] |= Bt >>> 16
        },
        BL = function(tt, rt) {
          for (var Bt = [], kt = 0; tt.length > kt; ++kt) tt[kt] && Bt.push({
            s: kt,
            f: tt[kt]
          });
          var St = Bt.length,
            Nt = Bt.slice();
          if (!St) return [new pg(0), 0];
          if (1 == St) {
            var gt = new pg(Bt[0].s + 1);
            return gt[Bt[0].s] = 1, [gt, 1]
          }
          Bt.sort((function(tt, rt) {
            return tt.f - rt.f
          })), Bt.push({
            s: -1,
            f: 25001
          });
          var Lt = Bt[0],
            Yt = Bt[1],
            Dt = 0,
            dt = 1,
            xt = 2;
          for (Bt[0] = {
              s: -1,
              f: Lt.f + Yt.f,
              l: Lt,
              r: Yt
            }; dt != St - 1;) Lt = Bt[Bt[xt].f > Bt[Dt].f ? Dt++ : xt++], Yt = Bt[Dt != dt && Bt[xt].f > Bt[Dt].f ? Dt++ : xt++], Bt[dt++] = {
            s: -1,
            f: Lt.f + Yt.f,
            l: Lt,
            r: Yt
          };
          var nt = Nt[0].s;
          for (kt = 1; St > kt; ++kt) Nt[kt].s > nt && (nt = Nt[kt].s);
          var Ut = new ag(nt + 1),
            Mt = kL(Bt[dt - 1], Ut, 0);
          if (Mt > rt) {
            kt = 0;
            var it = 0,
              Wt = Mt - rt,
              ft = 1 << Wt;
            for (Nt.sort((function(tt, rt) {
                return Ut[rt.s] - Ut[tt.s] || tt.f - rt.f
              })); St > kt; ++kt) {
              var Kt = Nt[kt].s;
              if (rt >= Ut[Kt]) break;
              it += ft - (1 << Mt - Ut[Kt]), Ut[Kt] = rt
            }
            for (it >>>= Wt; it > 0;) {
              var Zt = Nt[kt].s;
              rt > Ut[Zt] ? it -= 1 << rt - Ut[Zt]++ - 1 : ++kt
            }
            for (; kt >= 0 && it; --kt) {
              var Xt = Nt[kt].s;
              Ut[Xt] == rt && (--Ut[Xt], ++it)
            }
            Mt = rt
          }
          return [new pg(Ut), Mt]
        },
        kL = function(tt, rt, Bt) {
          return -1 == tt.s ? Math.max(kL(tt.l, rt, Bt + 1), kL(tt.r, rt, Bt + 1)) : rt[tt.s] = Bt
        },
        SL = function(tt) {
          for (var rt = tt.length; rt && !tt[--rt];);
          for (var Bt = new ag(++rt), kt = 0, St = tt[0], Nt = 1, gt = function(tt) {
              Bt[kt++] = tt
            }, Lt = 1; rt >= Lt; ++Lt)
            if (tt[Lt] == St && Lt != rt) ++Nt;
            else {
              if (!St && Nt > 2) {
                for (; Nt > 138; Nt -= 138) gt(32754);
                Nt > 2 && (gt(Nt > 10 ? Nt - 11 << 5 | 28690 : Nt - 3 << 5 | 12305), Nt = 0)
              } else if (Nt > 3) {
                for (gt(St), --Nt; Nt > 6; Nt -= 6) gt(8304);
                Nt > 2 && (gt(Nt - 3 << 5 | 8208), Nt = 0)
              }
              for (; Nt--;) gt(St);
              Nt = 1, St = tt[Lt]
            } return [Bt.subarray(0, kt), rt]
        },
        NL = function(tt, rt) {
          for (var Bt = 0, kt = 0; rt.length > kt; ++kt) Bt += tt[kt] * rt[kt];
          return Bt
        },
        gL = function(tt, rt, Bt) {
          var kt = Bt.length,
            St = Rg(rt + 2);
          tt[St] = 255 & kt, tt[St + 1] = kt >>> 8, tt[St + 2] = 255 ^ tt[St], tt[St + 3] = 255 ^ tt[St + 1];
          for (var Nt = 0; kt > Nt; ++Nt) tt[St + Nt + 4] = Bt[Nt];
          return 8 * (St + 4 + kt)
        },
        LL = function(tt, rt, Bt, kt, St, Nt, gt, Lt, Yt, Dt, dt) {
          tL(rt, dt++, Bt), ++St[256];
          for (var xt = BL(St, 15), nt = xt[0], Ut = xt[1], Mt = BL(Nt, 15), it = Mt[0], Wt = Mt[1], ft = SL(nt), Kt = ft[0], Zt = ft[1], Xt = SL(it), Qt = Xt[0], wt = Xt[1], ht = new ag(19), Ot = 0; Kt.length > Ot; ++Ot) ht[31 & Kt[Ot]]++;
          for (Ot = 0; Qt.length > Ot; ++Ot) ht[31 & Qt[Ot]]++;
          for (var jt = BL(ht, 7), Pt = jt[0], ct = jt[1], bt = 19; bt > 4 && !Pt[Tg[bt - 1]]; --bt);
          var mt, yt, Ft, pt, st = Dt + 5 << 3,
            Ct = NL(St, Hg) + NL(Nt, vg) + gt,
            Vt = NL(St, nt) + NL(Nt, it) + gt + 14 + 3 * bt + NL(ht, Pt) + (2 * ht[16] + 3 * ht[17] + 7 * ht[18]);
          if (Ct >= st && Vt >= st) return gL(rt, dt, tt.subarray(Yt, Yt + Dt));
          if (tL(rt, dt, 1 + (Ct > Vt)), dt += 2, Ct > Vt) {
            mt = eg(nt, Ut, 0), yt = nt, Ft = eg(it, Wt, 0), pt = it;
            var Tt = eg(Pt, ct, 0);
            for (tL(rt, dt, Zt - 257), tL(rt, dt + 5, wt - 1), tL(rt, dt + 10, bt - 4), dt += 14, Ot = 0; bt > Ot; ++Ot) tL(rt, dt + 3 * Ot, Pt[Tg[Ot]]);
            dt += 3 * bt;
            for (var ut = [Kt, Qt], Jt = 0; 2 > Jt; ++Jt) {
              var At = ut[Jt];
              for (Ot = 0; At.length > Ot; ++Ot) tL(rt, dt, Tt[qt = 31 & At[Ot]]), dt += Pt[qt], qt > 15 && (tL(rt, dt, At[Ot] >>> 5 & 127), dt += At[Ot] >>> 12)
            }
          } else mt = Ig, yt = Hg, Ft = Gg, pt = vg;
          for (Ot = 0; Lt > Ot; ++Ot)
            if (kt[Ot] > 255) {
              var qt;
              rL(rt, dt, mt[257 + (qt = kt[Ot] >>> 18 & 31)]), dt += yt[qt + 257], qt > 7 && (tL(rt, dt, kt[Ot] >>> 23 & 31), dt += Cg[qt]);
              var zt = 31 & kt[Ot];
              rL(rt, dt, Ft[zt]), dt += pt[zt], zt > 3 && (rL(rt, dt, kt[Ot] >>> 5 & 8191), dt += Vg[zt])
            } else rL(rt, dt, mt[kt[Ot]]), dt += yt[kt[Ot]];
          return rL(rt, dt, mt[256]), dt + yt[256]
        },
        YL = new sg([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        DL = (new pg(0), function() {
          for (var tt = new sg(256), rt = 0; 256 > rt; ++rt) {
            for (var Bt = rt, kt = 9; --kt;) Bt = (1 & Bt && 3988292384) ^ Bt >>> 1;
            tt[rt] = Bt
          }
          return tt
        }()),
        dL = function(tt, rt, Bt) {
          for (; Bt; ++rt) tt[rt] = Bt, Bt >>>= 8
        };

      function xL(tt, rt) {
        var Bt = "";
        if (!rt && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(tt);
        for (var kt = 0; tt.length > kt;) {
          var St = tt[kt++];
          128 > St || rt ? Bt += String.fromCharCode(St) : 224 > St ? Bt += String.fromCharCode((31 & St) << 6 | 63 & tt[kt++]) : 240 > St ? Bt += String.fromCharCode((15 & St) << 12 | (63 & tt[kt++]) << 6 | 63 & tt[kt++]) : (St = ((15 & St) << 18 | (63 & tt[kt++]) << 12 | (63 & tt[kt++]) << 6 | 63 & tt[kt++]) - 65536, Bt += String.fromCharCode(55296 | St >> 10, 56320 | 1023 & St))
        }
        return Bt
      }
      var nL = class {
        constructor(tt) {
          let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var Bt, kt, St, Nt;
          this._rrweb = tt, this.it = rt, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const tt = Date.now(),
              rt = tt - this.ot;
            rt > 0 ? (this.ct = Math.min(this.dt, this.ct + rt / 1e3 * this.ht), this.ot = tt) : this.ot = tt
          }, this.ft = tt => {
            if (!this.rt[tt]) {
              var rt, Bt;
              this.rt[tt] = !0;
              const kt = this.vt(tt);
              null === (rt = (Bt = this.it).onBlockedNode) || void 0 === rt || rt.call(Bt, tt, kt)
            }
          }, this.yt = tt => {
            const rt = this.vt(tt);
            if ("svg" !== (null == rt ? void 0 : rt.nodeName) && rt instanceof Element) {
              const tt = rt.closest("svg");
              if (tt) return [this._rrweb.mirror.getId(tt), tt]
            }
            return [tt, rt]
          }, this.vt = tt => this._rrweb.mirror.getNode(tt), this.bt = tt => {
            var rt, Bt, kt, St, Nt, gt, Lt, Yt;
            return (null !== (rt = null === (Bt = tt.removes) || void 0 === Bt ? void 0 : Bt.length) && void 0 !== rt ? rt : 0) + (null !== (kt = null === (St = tt.attributes) || void 0 === St ? void 0 : St.length) && void 0 !== kt ? kt : 0) + (null !== (Nt = null === (gt = tt.texts) || void 0 === gt ? void 0 : gt.length) && void 0 !== Nt ? Nt : 0) + (null !== (Lt = null === (Yt = tt.adds) || void 0 === Yt ? void 0 : Yt.length) && void 0 !== Lt ? Lt : 0)
          }, this.throttleMutations = tt => {
            if (3 !== tt.type || 0 !== tt.data.source) return tt;
            const rt = tt.data,
              Bt = this.bt(rt);
            if (rt.attributes) {
              const tt = rt.attributes.length;
              rt.attributes = rt.attributes.filter((tt => {
                const [rt] = this.yt(tt.id);
                return !this.wt.consumeRateLimit(rt) && tt
              }));
              const Bt = tt - rt.attributes.length;
              var kt, St;
              Bt > 0 && (null === (kt = (St = this.it).onDroppedAttributeMutations) || void 0 === kt || kt.call(St, Bt))
            }
            const Nt = this.bt(rt);
            if (0 === Nt && Bt !== Nt) return;
            if (this.kt) return tt;
            this.ut();
            const gt = yg(tt);
            var Lt, Yt;
            return gt > this.ct ? (null === (Lt = (Yt = this.it).onDroppedOversizedMutation) || void 0 === Lt || Lt.call(Yt, gt), void this._t()) : (this.ct -= gt, tt)
          }, this._t = () => {
            if (this.St) return;
            const tt = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var tt, rt;
              this.St = void 0, this.st = Date.now(), null === (tt = (rt = this.it).requestFullSnapshot) || void 0 === tt || tt.call(rt)
            }), tt)
          }, this.wt = new QS({
            bucketSize: null !== (Bt = this.it.bucketSize) && void 0 !== Bt ? Bt : 100,
            refillRate: null !== (kt = this.it.refillRate) && void 0 !== kt ? kt : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: pS
          }), this.dt = null !== (St = this.it.bytesBucketSize) && void 0 !== St ? St : 0, this.ht = null !== (Nt = this.it.bytesRefillRate) && void 0 !== Nt ? Nt : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const gt = this.it.resyncIntervalMs;
          this.xt = fS(gt) && Number.isFinite(gt) && gt > 0 ? gt : 3e5
        }
        reset() {
          this.rt = {}, this.St && (clearTimeout(this.St), this.St = void 0), this.st = Date.now()
        }
        stop() {
          this.wt.stop(), this.reset(), this.ct = this.dt, this.ot = Date.now(), this.st = -1 / 0
        }
      };
      Math.trunc || (Math.trunc = function(tt) {
        return 0 > tt ? Math.ceil(tt) : Math.floor(tt)
      }), Number.isInteger || (Number.isInteger = function(tt) {
        return fS(tt) && isFinite(tt) && Math.floor(tt) === tt
      }), rS && !US(rS.crypto) && crypto;
      let UL = null;
      const ML = {
        At() {
          if (!iS(UL)) return UL;
          if (UL = !0, US(rS)) UL = !1;
          else try {
            const tt = "__support__";
            ML.$t(tt, "xyz"), '"xyz"' !== ML.Ot(tt) && (UL = !1), ML.Pt(tt)
          } catch (tt) {
            UL = !1
          }
          return UL
        },
        Lt(tt) {
          pS.error("sessionStorage error: ", tt)
        },
        Ot(tt) {
          try {
            return null == rS ? void 0 : rS.sessionStorage.getItem(tt)
          } catch (tt) {
            ML.Lt(tt)
          }
          return null
        },
        Dt(tt) {
          try {
            return JSON.parse(ML.Ot(tt)) || null
          } catch (tt) {}
          return null
        },
        $t(tt, rt) {
          try {
            return null == rS || rS.sessionStorage.setItem(tt, JSON.stringify(rt)), !0
          } catch (tt) {
            ML.Lt(tt)
          }
          return !1
        },
        Pt(tt) {
          try {
            null == rS || rS.sessionStorage.removeItem(tt)
          } catch (tt) {
            ML.Lt(tt)
          }
        }
      };
      yS.DEBUG = !1, yS.LIB_VERSION = "1.438.7", yS.LIB_NAME = "web";
      var iL = yS,
        WL = class {
          constructor(tt) {
            if (!tt.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = tt.get_property.bind(tt), this.Nt = tt.persistence.set_property.bind(tt.persistence)
          }
          trackSize(tt, rt) {
            this.Nt(HN, {
              sessionId: tt,
              size: this.currentTrackedSize(tt) + rt
            })
          }
          currentTrackedSize(tt) {
            const rt = this.Ft(HN);
            return nS(Bt = rt) && MS(Bt.sessionId) && fS(Bt.size) && rt.sessionId === tt ? rt.size : 0;
            var Bt
          }
        };

      function fL(tt, rt) {
        return function(tt) {
          let rt = 0;
          for (let Bt = 0; tt.length > Bt; Bt++) rt = (rt << 5) - rt + tt.charCodeAt(Bt), rt |= 0;
          return Math.abs(rt)
        }(tt) % 100 < XS(100 * rt, 0, 100, pS)
      }
      const KL = (tt, rt) => {
          if (!(tt => {
              try {
                new RegExp(tt)
              } catch (tt) {
                return !1
              }
              return !0
            })(rt)) return !1;
          try {
            return new RegExp(rt).test(tt)
          } catch (tt) {
            return !1
          }
        },
        ZL = tt => tt.toLowerCase(),
        XL = {
          exact: (tt, rt) => rt.some((rt => tt.some((tt => rt === tt)))),
          is_not: (tt, rt) => rt.every((rt => tt.every((tt => rt !== tt)))),
          regex: (tt, rt) => rt.some((rt => tt.some((tt => KL(rt, tt))))),
          not_regex: (tt, rt) => rt.every((rt => tt.every((tt => !KL(rt, tt))))),
          icontains: (tt, rt) => rt.map(ZL).some((rt => tt.map(ZL).some((tt => rt.includes(tt))))),
          not_icontains: (tt, rt) => rt.map(ZL).every((rt => tt.map(ZL).every((tt => !rt.includes(tt))))),
          gt: (tt, rt) => rt.some((rt => {
            const Bt = parseFloat(rt);
            return !isNaN(Bt) && tt.some((tt => Bt > parseFloat(tt)))
          })),
          lt: (tt, rt) => rt.some((rt => {
            const Bt = parseFloat(rt);
            return !isNaN(Bt) && tt.some((tt => Bt < parseFloat(tt)))
          }))
        },
        QL = new Set(["is_not", "not_icontains", "not_regex"]);

      function wL(tt, rt, Bt) {
        return !tt || 0 === tt.length || tt.every((tt => {
          const kt = "person" === tt.type ? Bt : rt,
            St = null == kt ? void 0 : kt[tt.key],
            Nt = tt.operator || "exact";
          if (US(St) || iS(St)) return QL.has(Nt);
          const gt = XL[Nt];
          return !!gt && !US(tt.value) && !iS(tt.value) && gt(dS(tt.value) ? tt.value.map(String) : [String(tt.value)], dS(St) ? St.map(String) : [String(St)])
        }))
      }
      const hL = aS("[SessionRecording]");

      function OL(tt, rt) {
        return rt ? tt : "!" + tt
      }

      function jL(tt, rt) {
        return tt === rt || tt !== "!" + rt && null
      }
      var PL = class {
          constructor(tt, rt, Bt, kt, St, Nt, gt) {
            this._instance = tt, this.Y = rt, this.tt = Bt, this.et = kt, this.qt = St, this.jt = Nt, this.Bt = gt, this.zt = null, this.Ht = cg
          }
          onRemoteConfig(tt) {
            this.zt = fS(tt.sampleRate) ? tt.sampleRate : null, "any" === tt.triggerMatchType ? (this.Ut = new Kg([this.tt, this.Y]), this.Ht = Pg) : (this.Ut = new Zg([this.tt, this.Y]), this.Ht = cg), this._instance.register_for_session({
              [EN]: tt.triggerMatchType
            }), this.Y.onConfig(tt), this.tt.onConfig(tt), this.et.onConfig(tt, ((tt, rt) => {
              this.qt("linked_flag_matched", {
                flag: tt,
                variant: rt
              }), this.Bt()
            }))
          }
          getStatus(tt) {
            return this.Ht({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: tt.isSampled,
              rrwebError: tt.rrwebError,
              urlTriggerMatching: tt.urlTriggerMatching,
              eventTriggerMatching: tt.eventTriggerMatching,
              linkedFlagMatching: tt.linkedFlagMatching,
              sessionId: tt.sessionId
            })
          }
          getMinimumDuration(tt) {
            const rt = this._instance.get_property("$session_recording_remote_config"),
              Bt = null == rt ? void 0 : rt.minimumDurationMilliseconds;
            return fS(Bt) ? Bt : null
          }
          checkUrlTriggers(tt, rt, Bt, kt) {
            this.Y.checkUrlTriggerConditions(rt, Bt, kt, tt)
          }
          setupEventTriggerListeners(tt, rt, Bt) {
            if (0 !== this.tt.K.length && WS(this.Wt)) return this.Wt = tt((tt => {
              try {
                this.tt.checkEventTriggerConditions(tt.event, Bt, rt)
              } catch (tt) {
                hL.error("Could not activate event trigger", tt)
              }
            })), this.Wt
          }
          makeSamplingDecisions(tt) {
            var rt;
            const Bt = this.zt;
            var kt, St;
            if (!fS(Bt)) return null === (kt = this._instance.persistence) || void 0 === kt || kt.unregister("$session_is_sampled"), void(null === (St = this._instance.persistence) || void 0 === St || St.unregister("$replay_sample_rate"));
            const Nt = this._instance.get_property(qN),
              gt = this._instance.get_property("$replay_sample_rate"),
              Lt = jL(Nt, tt),
              Yt = fS(gt) && gt !== Bt,
              Dt = US(gt) && Nt === tt,
              dt = Yt || Dt || !KS(Lt),
              xt = dt ? fL(tt, Bt) : Lt;
            dt && (xt ? this.qt("sampled") : hL.warn(`Sample rate (${Bt}) has determined that this sessionId (${tt}) will not be sent to the server.`)), null === (rt = this._instance.persistence) || void 0 === rt || rt.register({
              $session_is_sampled: OL(tt, xt),
              $replay_sample_rate: iS(gt) && Nt === tt ? null : Bt
            })
          }
          ensureSamplingDecision(tt) {
            if (!fS(this.zt)) return;
            const rt = this._instance.get_property(qN);
            KS(jL(rt, tt)) || this.makeSamplingDecisions(tt)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var tt, rt, Bt, kt, St;
            null === (tt = this._instance.persistence) || void 0 === tt || tt.unregister("$session_recording_event_trigger_activated_session"), null === (rt = this._instance.persistence) || void 0 === rt || rt.unregister("$session_recording_url_trigger_activated_session"), null === (Bt = this._instance.persistence) || void 0 === Bt || Bt.unregister("$session_is_sampled"), null === (kt = this._instance.persistence) || void 0 === kt || kt.unregister("$replay_sample_rate"), null === (St = this._instance.persistence) || void 0 === St || St.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(tt) {}
          hasPendingTriggers(tt) {
            var rt;
            return (null === (rt = this.Ut) || void 0 === rt ? void 0 : rt.triggerStatus(tt)) === ng
          }
          getPendingTriggerConditions(tt) {
            return [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(tt)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(tt)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((tt => {
              let {
                status: rt
              } = tt;
              return rt === ng
            })).map((tt => {
              let {
                label: rt
              } = tt;
              return rt
            }))
          }
          stop() {
            var tt;
            null === (tt = this.Wt) || void 0 === tt || tt.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        cL = class {
          constructor(tt, rt, Bt, kt, St) {
            this._instance = tt, this.Y = rt, this.qt = Bt, this.Vt = kt, this.Bt = St, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(tt) {
            tt.triggerGroups && 0 !== tt.triggerGroups.length ? (this.Jt(tt.triggerGroups), this._instance.register_for_session({
              [EN]: "v2_trigger_groups",
              [tg]: tt.triggerGroups.length
            }), this.Y.onConfig(tt)) : hL.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(tt) {
            return function(tt) {
              if (tt.rrwebError) return dg;
              if (!tt.receivedFlags) return Yg;
              if (!tt.isRecordingEnabled) return Ng;
              if (tt.urlTriggerMatching.urlBlocked) return Dg;
              const rt = tt.triggerGroupMatchers,
                Bt = tt.triggerGroupSamplingResults;
              if (0 === rt.length) return Ng;
              let kt = !1,
                St = !1;
              for (const Nt of rt) {
                const rt = Nt.triggerStatus(tt.sessionId);
                if ("trigger_activated" === rt) {
                  const tt = Nt.group.id,
                    rt = Bt.get(tt);
                  US(rt) ? pS.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: tt
                  }) : !0 === rt && (St = !0)
                } else "trigger_pending" === rt && (kt = !0)
              }
              return St ? gg : kt ? Yg : Ng
            }({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: tt.isSampled,
              rrwebError: tt.rrwebError,
              urlTriggerMatching: tt.urlTriggerMatching,
              eventTriggerMatching: tt.eventTriggerMatching,
              linkedFlagMatching: tt.linkedFlagMatching,
              sessionId: tt.sessionId,
              triggerGroupMatchers: this.Gt,
              triggerGroupSamplingResults: this.Qt,
              minimumDuration: this.getMinimumDuration(tt.sessionId)
            })
          }
          getMinimumDuration(tt) {
            let rt = null;
            for (const Bt of this.Gt)
              if ("trigger_activated" === Bt.triggerStatus(tt)) {
                const tt = Bt.group.minDurationMs;
                fS(tt) && (iS(rt) || rt > tt) && (rt = tt)
              } return rt
          }
          checkUrlTriggers(tt, rt, Bt, kt) {
            this.Y.checkUrlBlocklist(rt, Bt);
            for (const St of this.Gt) St.checkUrlTriggerConditions(rt, Bt, (rt => {
              this.Kt(St, void 0) && (St.activateTrigger(rt, tt), this.updateActiveTriggers(tt), this.Bt(rt))
            }), tt)
          }
          setupEventTriggerListeners(tt, rt, Bt) {
            return this.Wt = tt((tt => {
              var Bt;
              if (this.Zt) return hL.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (Bt = this.Wt) || void 0 === Bt || Bt.call(this), void(this.Wt = void 0);
              try {
                for (const Bt of this.Gt) Bt.checkEventTriggerConditions(tt.event, (kt => {
                  if (!this.Kt(Bt, tt.properties)) return;
                  const St = (Bt.group.conditions.events || []).filter((rt => rt.name === tt.event)),
                    Nt = this._instance.get_property(lS);
                  St.some((rt => !rt.properties || 0 === rt.properties.length || wL(rt.properties, tt.properties, Nt))) && (Bt.activateTrigger(kt, rt), this.updateActiveTriggers(rt), this.Bt(kt))
                }), rt)
              } catch (tt) {
                hL.error("Could not activate event trigger for trigger groups", tt)
              }
            })), this.Wt
          }
          makeSamplingDecisions(tt) {
            for (const Bt of this.Gt) {
              var rt;
              const kt = Bt.group,
                St = kt.id,
                Nt = kt.sampleRate,
                gt = "$posthog_sr_group_sampling_" + St,
                Lt = this._instance.get_property(gt);
              let Yt = null,
                Dt = !1,
                dt = !1,
                xt = !1;
              if (nS(Lt)) {
                const rt = Lt.sessionId,
                  Bt = Lt.sampleRate,
                  kt = Lt.sampled;
                Dt = "string" == typeof rt && rt !== tt, dt = fS(Bt) && Bt !== Nt, Yt = rt === tt && fS(Bt) && Bt === Nt && KS(kt) ? kt : null
              } else Yt = Lt === tt || null, Dt = "string" == typeof Lt && Lt !== tt, xt = Lt === tt;
              const nt = Dt || dt || xt || !KS(Yt),
                Ut = nt ? fL(tt + St, Nt) : Yt;
              nt && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: St,
                group_name: kt.name,
                sampleRate: Nt,
                isSampled: Ut
              }), this.Qt.set(St, Ut), null === (rt = this._instance.persistence) || void 0 === rt || rt.register({
                [gt]: {
                  sessionId: tt,
                  sampleRate: Nt,
                  sampled: Ut
                }
              })
            }
            this.updateActiveTriggers(tt)
          }
          ensureSamplingDecision(tt) {}
          onFlushComplete() {
            this.Zt = !0
          }
          clearConditionalRecordingPersistence() {
            var tt, rt, Bt;
            null === (tt = this._instance.persistence) || void 0 === tt || tt.unregister("$session_is_sampled"), null === (rt = this._instance.persistence) || void 0 === rt || rt.unregister("$replay_sample_rate"), null === (Bt = this._instance.persistence) || void 0 === Bt || Bt.unregister("$session_past_minimum_duration");
            for (const gt of this.Gt) {
              var kt, St, Nt;
              const tt = gt.group.id;
              null === (kt = this._instance.persistence) || void 0 === kt || kt.unregister("$posthog_sr_group_event_trigger_" + tt), null === (St = this._instance.persistence) || void 0 === St || St.unregister("$posthog_sr_group_url_trigger_" + tt), null === (Nt = this._instance.persistence) || void 0 === Nt || Nt.unregister("$posthog_sr_group_sampling_" + tt)
            }
          }
          updateActiveTriggers(tt) {
            const rt = [];
            for (const Bt of this.Gt) {
              const kt = Bt.group,
                St = kt.id,
                Nt = "trigger_activated" === Bt.triggerStatus(tt),
                gt = !0 === this.Qt.get(St);
              Nt && rt.push({
                id: St,
                name: kt.name,
                matched: !0,
                sampled: gt
              })
            }
            this._instance.register_for_session({
              [GN]: rt
            })
          }
          hasPendingTriggers(tt) {
            for (const rt of this.Gt)
              if ("trigger_pending" === rt.triggerStatus(tt)) return !0;
            return !1
          }
          getPendingTriggerConditions(tt) {
            return this.Gt.flatMap((rt => "trigger_pending" !== rt.triggerStatusNoSideEffects(tt) ? [] : rt.getPendingTriggerConditions(tt).map((tt => `trigger group "${rt.group.name}": ${tt}`))))
          }
          stop() {
            var tt;
            null === (tt = this.Wt) || void 0 === tt || tt.call(this), this.Wt = void 0, this.Gt.forEach((tt => tt.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(tt, rt) {
            const Bt = tt.group.conditions.properties;
            return !Bt || 0 === Bt.length || wL(Bt, rt, this._instance.get_property(lS))
          }
          Jt(tt) {
            this.Gt.forEach((tt => tt.stop())), this.Gt = [], this.Qt.clear();
            for (const rt of tt) {
              const tt = new jg(this._instance, rt, ((tt, Bt) => {
                this.qt("linked_flag_matched", {
                  flag: tt,
                  variant: Bt,
                  group_id: rt.id,
                  group_name: rt.name
                }), this.Bt()
              }));
              this.Gt.push(tt)
            }
          }
        };
      const bL = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        mL = 1e5,
        yL = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        FL = [],
        pL = () => !1,
        aL = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        sL = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        CL = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        VL = "Accommodation AdministrativeArea Country Place State".split(" "),
        TL = {
          AggregateOffer: {
            offers: ["Offer"]
          },
          Brand: {
            name: !0
          },
          BreadcrumbList: {
            itemListElement: ["ListItem"]
          },
          CreativeWork: {
            genre: !0,
            dateCreated: !0,
            dateModified: !0,
            datePublished: !0,
            expires: !0,
            learningResourceType: !0,
            educationalLevel: !0,
            educationalUse: !0,
            interactivityType: !0,
            aggregateRating: ["AggregateRating"],
            potentialAction: sL,
            publisher: CL
          },
          Event: {
            startDate: !0,
            endDate: !0,
            previousStartDate: !0,
            aggregateRating: ["AggregateRating"],
            offers: ["AggregateOffer", "Offer"]
          },
          ItemList: {
            itemListElement: ["ListItem"]
          },
          ListItem: {
            item: FL
          },
          Offer: {
            seller: CL
          },
          Organization: {
            name: !0,
            legalName: !0,
            foundingDate: !0,
            dissolutionDate: !0,
            aggregateRating: ["AggregateRating"],
            brand: ["Brand"]
          },
          Place: {
            aggregateRating: ["AggregateRating"]
          },
          Product: {
            name: !0,
            sku: !0,
            mpn: !0,
            gtin: !0,
            gtin8: !0,
            gtin12: !0,
            gtin13: !0,
            gtin14: !0,
            productID: !0,
            productGroupID: !0,
            asin: !0,
            model: !0,
            category: !0,
            color: !0,
            material: !0,
            pattern: !0,
            size: !0,
            productionDate: !0,
            releaseDate: !0,
            brand: ["Brand", "Organization"],
            manufacturer: CL,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: CL,
            areaServed: VL,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: FL
          }
        },
        uL = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), TL.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), TL.Event],
          [CL, TL.Organization],
          [VL, TL.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), TL.Product]
        ];

      function JL(tt, rt) {
        return YS.call(tt, rt) ? tt[rt] : void 0
      }

      function AL(tt) {
        const rt = typeof tt;
        return iS(tt) || "string" === rt || "number" === rt || "boolean" === rt
      }

      function qL(tt, rt) {
        return rt && function(tt) {
          return MS(tt) && /^(https?:\/\/|\/|\.\.?\/)/i.test(tt.trim())
        }(tt) ? rt(tt.trim()) || void 0 : tt
      }

      function zL(tt, rt) {
        return dS(tt) && tt.every(AL) ? tt.map((tt => qL(tt, rt))).filter((tt => !US(tt))) : AL(tt) ? qL(tt, rt) : void 0
      }

      function lL(tt, rt) {
        if ("string" != typeof tt) return;
        const Bt = tt.trim(),
          kt = Bt.indexOf("#"),
          St = 0 > kt ? Bt : Bt.slice(kt + 1);
        if (St && !(0 > kt && (/^[a-z][a-z\d+.-]*:/i.test(Bt) || Bt.includes("/") || Bt.includes("?")))) try {
          return rt(St) ? St : void 0
        } catch (tt) {
          return
        }
      }

      function oL(tt) {
        if (YS.call(TL, tt)) return TL[tt];
        for (const [rt, Bt] of uL)
          if (rt.includes(tt)) return Bt
      }

      function eL(tt, rt, Bt) {
        Object.defineProperty(tt, rt, {
          configurable: !0,
          enumerable: !0,
          value: Bt,
          writable: !0
        })
      }

      function HL(tt, rt, Bt, kt) {
        if (dS(tt)) {
          const St = tt.map((tt => HL(tt, rt, Bt, kt))).filter((tt => !US(tt)));
          return St.length ? St : void 0
        }
        return vL(tt, rt, Bt, kt) || void 0
      }

      function vL(tt, rt, Bt, kt) {
        if (!nS(tt) || ! function(tt) {
            return tt.remainingNodes ? (tt.remainingNodes--, !0) : (tt.exceeded = !0, !1)
          }(Bt)) return null;
        const St = JL(tt, "@type"),
          Nt = function(tt) {
            const rt = new Set,
              Bt = "string" == typeof tt ? [tt] : dS(tt) ? tt : [],
              kt = [];
            for (const St of Bt) {
              if ("string" != typeof St) continue;
              const tt = St.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= tt.length && yL.test(tt) && !rt.has(tt) && (rt.add(tt), kt.push(tt), 20 === kt.length)) break
            }
            return kt
          }(St),
          gt = Nt.filter((tt => !!oL(tt) && (!kt || !kt.length || kt.includes(tt)))),
          Lt = {};
        for (const Dt of aL) {
          const kt = "@type" === Dt ? Nt.length ? "string" == typeof St ? Nt[0] : Nt : void 0 : "@id" === Dt ? lL(JL(tt, Dt), rt) : zL(JL(tt, Dt), Bt.maskUrl);
          US(kt) || eL(Lt, Dt, kt)
        }
        for (const Dt of gt) {
          const kt = oL(Dt);
          for (const St of Object.keys(kt)) {
            const Nt = JL(tt, St),
              gt = kt[St];
            if (!0 === gt) {
              const tt = zL(Nt, Bt.maskUrl);
              US(tt) || eL(Lt, St, tt)
            } else {
              const tt = HL(Nt, rt, Bt, gt);
              US(tt) || eL(Lt, St, tt)
            }
          }
        }
        const Yt = HL(JL(tt, "@graph"), rt, Bt);
        return US(Yt) || eL(Lt, "@graph", Yt), Object.keys(Lt).length ? Lt : null
      }

      function IL(tt, rt, Bt) {
        if (!nS(tt)) return null;
        const St = JL(tt, "@context");
        if ("string" != typeof St || !/^https?:\/\/schema\.org\/?$/.test(St)) return null;
        const Nt = vL(tt, rt, Bt);
        return Nt ? kt({
          "@context": "https://schema.org"
        }, Nt) : null
      }

      function GL(tt) {
        var rt;
        return "SCRIPT" === tt.nodeName && "application/ld+json" === (null === (rt = tt.getAttribute("type")) || void 0 === rt ? void 0 : rt.trim().toLowerCase())
      }

      function RL(tt, rt, Bt) {
        if ("string" == typeof rt ? tt.classList.contains(rt) : rt && Array.from(tt.classList).some((tt => (rt.lastIndex = 0, rt.test(tt))))) return !0;
        try {
          return !!Bt && tt.matches(Bt)
        } catch (tt) {
          return !1
        }
      }

      function EL(tt, rt, Bt) {
        for (let kt = tt; kt;) {
          if (RL(kt, rt, Bt)) return !0;
          const tt = kt.parentNode;
          kt = kt.parentElement || (tt && tt.nodeType === tt.DOCUMENT_FRAGMENT_NODE ? tt.host : null)
        }
        return !1
      }

      function tY(tt) {
        return GL(tt) ? [tt] : tt.nodeType !== tt.ELEMENT_NODE ? [] : Array.from(tt.querySelectorAll("script")).filter(GL)
      }

      function rY(tt) {
        return nS(tt) ? tt.network_timing : tt
      }
      const BY = aS("[SessionRecording]"),
        kY = [1, 2, 3, 4, 5, 6, 7, 12],
        SY = tt => ({
          rrwebMethod: tt,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function NY() {
        var tt;
        return null == gS || null === (tt = gS.__PosthogExtensions__) || void 0 === tt ? void 0 : tt.rrweb
      }

      function gY() {
        var tt;
        return null === (tt = NY()) || void 0 === tt ? void 0 : tt.record
      }

      function LY(tt) {
        try {
          return JSON.stringify(tt)
        } catch (rt) {
          if (rt instanceof RangeError) throw rt;
          return JSON.stringify(tt, bg())
        }
      }

      function YY(tt) {
        return xL(function(tt, rt) {
          void 0 === rt && (rt = {});
          var Bt = function() {
              var tt = 4294967295;
              return {
                p(rt) {
                  for (var Bt = tt, kt = 0; rt.length > kt; ++kt) Bt = DL[255 & Bt ^ rt[kt]] ^ Bt >>> 8;
                  tt = Bt
                },
                d: () => 4294967295 ^ tt
              }
            }(),
            kt = tt.length;
          Bt.p(tt);
          var St, Nt, gt, Lt, Yt = (Lt = 10 + ((St = rt).filename && St.filename.length + 1 || 0), function(tt, rt, Bt, kt, St, Nt) {
              var gt = tt.length,
                Lt = new pg(kt + gt + 5 * (1 + Math.floor(gt / 7e3)) + 8),
                Yt = Lt.subarray(kt, Lt.length - 8),
                Dt = 0;
              if (!rt || 8 > gt)
                for (var dt = 0; gt >= dt; dt += 65535) {
                  var xt = dt + 65535;
                  gt > xt ? Dt = gL(Yt, Dt, tt.subarray(dt, xt)) : (Yt[dt] = Nt, Dt = gL(Yt, Dt, tt.subarray(dt, gt)))
                } else {
                  for (var nt = YL[rt - 1], Ut = nt >>> 13, Mt = 8191 & nt, it = (1 << Bt) - 1, Wt = new ag(32768), ft = new ag(it + 1), Kt = Math.ceil(Bt / 3), Zt = 2 * Kt, Xt = function(rt) {
                      return (tt[rt] ^ tt[rt + 1] << Kt ^ tt[rt + 2] << Zt) & it
                    }, Qt = new sg(25e3), wt = new ag(288), ht = new ag(32), Ot = 0, jt = 0, Pt = (dt = 0, 0), ct = 0, bt = 0; gt > dt; ++dt) {
                    var mt = Xt(dt),
                      yt = 32767 & dt,
                      Ft = ft[mt];
                    if (Wt[yt] = Ft, ft[mt] = yt, dt >= ct) {
                      var pt = gt - dt;
                      if ((Ot > 7e3 || Pt > 24576) && pt > 423) {
                        Dt = LL(tt, Yt, 0, Qt, wt, ht, jt, Pt, bt, dt - bt, Dt), Pt = Ot = jt = 0, bt = dt;
                        for (var st = 0; 286 > st; ++st) wt[st] = 0;
                        for (st = 0; 30 > st; ++st) ht[st] = 0
                      }
                      var Ct = 2,
                        Vt = 0,
                        Tt = Mt,
                        ut = yt - Ft & 32767;
                      if (pt > 2 && mt == Xt(dt - ut))
                        for (var Jt = Math.min(Ut, pt) - 1, At = Math.min(32767, dt), qt = Math.min(258, pt); At >= ut && --Tt && yt != Ft;) {
                          if (tt[dt + Ct] == tt[dt + Ct - ut]) {
                            for (var zt = 0; qt > zt && tt[dt + zt] == tt[dt + zt - ut]; ++zt);
                            if (zt > Ct) {
                              if (Ct = zt, Vt = ut, zt > Jt) break;
                              var lt = Math.min(ut, zt - 2),
                                ot = 0;
                              for (st = 0; lt > st; ++st) {
                                var et = dt - ut + st + 32768 & 32767,
                                  Ht = et - Wt[et] + 32768 & 32767;
                                Ht > ot && (ot = Ht, Ft = et)
                              }
                            }
                          }
                          ut += (yt = Ft) - (Ft = Wt[yt]) + 32768 & 32767
                        }
                      if (Vt) {
                        Qt[Pt++] = 268435456 | Ag[Ct] << 18 | qg[Vt];
                        var vt = 31 & Ag[Ct],
                          It = 31 & qg[Vt];
                        jt += Cg[vt] + Vg[It], ++wt[257 + vt], ++ht[It], ct = dt + Ct, ++Ot
                      } else Qt[Pt++] = tt[dt], ++wt[tt[dt]]
                    }
                  }
                  Dt = LL(tt, Yt, Nt, Qt, wt, ht, jt, Pt, bt, dt - bt, Dt)
                }
              return Eg(Lt, 0, kt + Rg(Dt) + 8)
            }(Nt = tt, null == (gt = rt).level ? 6 : gt.level, null == gt.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(Nt.length)))) : 12 + gt.mem, Lt, 0, !0)),
            Dt = Yt.length;
          return function(tt, rt) {
            var Bt = rt.filename;
            if (tt[0] = 31, tt[1] = 139, tt[2] = 8, tt[8] = 2 > rt.level ? 4 : 9 == rt.level ? 2 : 0, tt[9] = 3, 0 != rt.mtime && dL(tt, 4, Math.floor(new Date(rt.mtime || Date.now()) / 1e3)), Bt) {
              tt[3] = 8;
              for (var kt = 0; Bt.length >= kt; ++kt) tt[kt + 10] = Bt.charCodeAt(kt)
            }
          }(Yt, rt), dL(Yt, Dt - 8, Bt.d()), dL(Yt, Dt - 4, kt), Yt
        }(function(tt) {
          var rt = tt.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(tt);
          for (var Bt = new pg(tt.length + (tt.length >>> 1)), kt = 0, St = function(tt) {
              Bt[kt++] = tt
            }, Nt = 0; rt > Nt; ++Nt) {
            if (kt + 5 > Bt.length) {
              var gt = new pg(kt + 8 + (rt - Nt << 1));
              gt.set(Bt), Bt = gt
            }
            var Lt = tt.charCodeAt(Nt);
            128 > Lt ? St(Lt) : 2048 > Lt ? (St(192 | Lt >>> 6), St(128 | 63 & Lt)) : Lt > 55295 && 57344 > Lt ? (St(240 | (Lt = 65536 + (1047552 & Lt) | 1023 & tt.charCodeAt(++Nt)) >>> 18), St(128 | Lt >>> 12 & 63), St(128 | Lt >>> 6 & 63), St(128 | 63 & Lt)) : (St(224 | Lt >>> 12), St(128 | Lt >>> 6 & 63), St(128 | 63 & Lt))
          }
          return Eg(Bt, 0, kt)
        }(LY(tt))), !0)
      }

      function DY(tt) {
        return dY.apply(this, arguments)
      }

      function dY() {
        return dY = Nt((function*(tt) {
          const rt = yield function(tt) {
            return bS.apply(this, arguments)
          }(LY(tt), iL.DEBUG, {
            rethrow: !0
          });
          return xL(new Uint8Array(yield rt.arrayBuffer()), !0)
        })), dY.apply(this, arguments)
      }
      let xY, nY;
      const UY = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let MY = !1;

      function iY(tt) {
        var rt;
        return dS(tt) && 0 === tt.length ? (xY = null !== (rt = xY) && void 0 !== rt ? rt : YY([]), xY) : YY(tt)
      }

      function WY(tt) {
        return fY.apply(this, arguments)
      }

      function fY() {
        return (fY = Nt((function*(tt) {
          var rt;
          return dS(tt) && 0 === tt.length ? xY || (nY = null !== (rt = nY) && void 0 !== rt ? rt : DY([]).then((tt => (xY = tt, tt))).catch((tt => {
            throw xY = void 0, nY = void 0, tt
          })), nY) : DY(tt)
        }))).apply(this, arguments)
      }

      function KY(tt) {
        return UY && !MY && function(tt) {
          return 2 === tt.type || 3 === tt.type && (0 === tt.data.source || 8 === tt.data.source)
        }(tt)
      }

      function ZY(tt) {
        return {
          event: tt,
          size: yg(tt)
        }
      }

      function XY(tt, rt) {
        return kt(kt({}, tt), {}, {
          data: rt,
          cv: "2024-10"
        })
      }

      function QY(tt, rt) {
        return kt(kt({}, tt), {}, {
          cv: "2024-10",
          data: kt(kt({}, tt.data), rt)
        })
      }

      function wY(tt) {
        try {
          if (2 === tt.type) return ZY(XY(tt, YY(tt.data)));
          if (3 === tt.type && 0 === tt.data.source) return ZY(QY(tt, {
            texts: iY(tt.data.texts),
            attributes: iY(tt.data.attributes),
            removes: iY(tt.data.removes),
            adds: iY(tt.data.adds)
          }));
          if (3 === tt.type && 8 === tt.data.source) return ZY(QY(tt, {
            adds: tt.data.adds ? YY(tt.data.adds) : void 0,
            removes: tt.data.removes ? YY(tt.data.removes) : void 0
          }))
        } catch (tt) {
          BY.warn("could not compress event - will use uncompressed event", tt)
        }
        return {
          event: tt,
          size: mg(tt)
        }
      }

      function hY() {
        return (hY = Nt((function*(tt) {
          try {
            if (2 === tt.type) return ZY(XY(tt, yield DY(tt.data)));
            if (3 === tt.type && 0 === tt.data.source) {
              const [rt, Bt, kt, St] = yield Promise.all([WY(tt.data.texts), WY(tt.data.attributes), WY(tt.data.removes), WY(tt.data.adds)]);
              return ZY(QY(tt, {
                texts: rt,
                attributes: Bt,
                removes: kt,
                adds: St
              }))
            }
            if (3 === tt.type && 8 === tt.data.source) {
              const [rt, Bt] = yield Promise.all([tt.data.adds ? DY(tt.data.adds) : void 0, tt.data.removes ? DY(tt.data.removes) : void 0]);
              return ZY(QY(tt, {
                adds: rt,
                removes: Bt
              }))
            }
          } catch (rt) {
            return (tt => {
              if (!tt || "object" != typeof tt) return !1;
              const rt = "name" in tt ? String(tt.name) : "";
              return (tt => !(!tt || "object" != typeof tt) && "NotReadableError" === ("name" in tt ? String(tt.name) : ""))(tt) || rt === hS
            })(rt) && (MY = !0), BY.warn("could not compress event asynchronously - trying synchronous compression", rt), wY(tt)
          }
          return {
            event: tt,
            size: mg(tt)
          }
        }))).apply(this, arguments)
      }

      function OY(tt, rt) {
        return 5 === tt.type && tt.data.tag === rt
      }

      function jY(tt) {
        return OY(tt, "sessionIdle")
      }

      function PY(tt) {
        return OY(tt, "$session_ending")
      }

      function cY(tt) {
        return OY(tt, "$session_starting")
      }
      var bY = class {
        get sessionId() {
          return this.Xt
        }
        get Yt() {
          if (!this._instance.sessionManager) throw new Error("[SessionRecording] must be started with a valid sessionManager.");
          return this._instance.sessionManager
        }
        get te() {
          return this._instance.config.session_recording.session_idle_threshold_ms || 3e5
        }
        get ee() {
          return jL(this._instance.get_property(qN), this.sessionId)
        }
        get zt() {
          var tt;
          const rt = null === (tt = this.ne) || void 0 === tt ? void 0 : tt.sampleRate;
          return fS(rt) ? rt : null
        }
        get ie() {
          var tt, rt;
          return null !== (tt = null === (rt = this.re) || void 0 === rt ? void 0 : rt.getMinimumDuration(this.sessionId)) && void 0 !== tt ? tt : null
        }
        constructor(tt, rt) {
          this._instance = tt, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (tt, rt, Bt) => {
            var kt, St, Nt, gt;
            if (!Bt) return;
            if (tt === this.Xt && rt === this.je) return;
            const Lt = !Bt.noSessionId && (Bt.activityTimeout || Bt.sessionPastMaximumLength),
              Yt = this.Xt,
              Dt = this.je;
            var dt;
            if (Lt && this.Vt("$session_ending", {
                currentSessionId: Yt,
                currentWindowId: Dt,
                nextSessionId: tt,
                nextWindowId: rt,
                changeReason: Bt,
                lastActivityTimestamp: this.le,
                flushed_size: null === (dt = this.Be) || void 0 === dt ? void 0 : dt.currentTrackedSize(Yt)
              }), null === (kt = this._instance.persistence) || void 0 === kt || kt.unregister("$debug_first_full_snapshot_timestamp"), null === (St = NY()) || void 0 === St || null === (Nt = St.resetMaxDepthState) || void 0 === Nt || Nt.call(St), this.Vt("$session_id_change", {
                sessionId: tt,
                windowId: rt,
                changeReason: Bt
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === tt && this.je === rt)) {
              const rt = this.Xt !== tt && !1 !== this.de;
              this.de = "unknown", this.He(rt)
            }
            Lt && this.Vt("$session_starting", {
              previousSessionId: Yt,
              previousWindowId: Dt,
              nextSessionId: tt,
              nextWindowId: rt,
              changeReason: Bt,
              lastActivityTimestamp: this.le
            }), null === (gt = this.re) || void 0 === gt || gt.makeSamplingDecisions(tt)
          }, this.Ue = !1, this.We = () => {
            var tt;
            return (null === (tt = this._instance.persistence) || void 0 === tt ? void 0 : tt.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var tt, rt;
            if (0 === this.Rt.data.length) return null;
            const Bt = null === (tt = this.Rt.data[0]) || void 0 === tt ? void 0 : tt.timestamp,
              kt = null === (rt = this.Rt.data[this.Rt.data.length - 1]) || void 0 === rt ? void 0 : rt.timestamp;
            return fS(Bt) && fS(kt) ? kt - Bt : null
          }, this.Ge = () => {
            var tt, rt;
            const Bt = this.ie;
            if (!fS(Bt)) return !1;
            if (null === (tt = null === (rt = this._instance.config.session_recording) || void 0 === rt ? void 0 : rt.strictMinimumDuration) || void 0 === tt || !tt) {
              const tt = this.Qe;
              return fS(tt) && tt >= 0 && Bt > tt
            }
            if (this.We()) return !1;
            const kt = this.Ve();
            return !!iS(kt) || Bt > kt || (null === (St = this._instance.persistence) || void 0 === St || St.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var St
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == kS ? void 0 : kS.visibilityState) && ("visible" === kS.visibilityState && (this.Je = !0), this.Vt("window " + kS.visibilityState, {}))
          }, this.Je = null == rt || rt;
          const {
            sessionId: Bt,
            windowId: kt,
            sessionStartTimestamp: St
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = Bt, this.je = kt, this._sessionStartTimestamp = St, this.et = new hg(this._instance), this.Y = new wg(this._instance), this.tt = new Og(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || BY.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new WL(this._instance)
        }
        setDocumentWasEverVisible(tt) {
          tt && (this.Je = !0)
        }
        get ln() {
          var tt, rt, Bt, kt, St, Nt, gt, Lt, Yt;
          const Dt = null === (tt = this.ne) || void 0 === tt ? void 0 : tt.masking,
            dt = {
              maskAllInputs: null === (rt = this._instance.config.session_recording) || void 0 === rt ? void 0 : rt.maskAllInputs,
              maskTextSelector: null === (Bt = this._instance.config.session_recording) || void 0 === Bt ? void 0 : Bt.maskTextSelector,
              blockSelector: null === (kt = this._instance.config.session_recording) || void 0 === kt ? void 0 : kt.blockSelector,
              maskAllElementAttributes: null === (St = this._instance.config.session_recording) || void 0 === St ? void 0 : St.maskAllElementAttributes
            },
            xt = null !== (Nt = null == dt ? void 0 : dt.maskAllInputs) && void 0 !== Nt ? Nt : null == Dt ? void 0 : Dt.maskAllInputs,
            nt = null !== (gt = null == dt ? void 0 : dt.maskTextSelector) && void 0 !== gt ? gt : null == Dt ? void 0 : Dt.maskTextSelector,
            Ut = null !== (Lt = null == dt ? void 0 : dt.blockSelector) && void 0 !== Lt ? Lt : null == Dt ? void 0 : Dt.blockSelector,
            Mt = null !== (Yt = null == dt ? void 0 : dt.maskAllElementAttributes) && void 0 !== Yt ? Yt : null == Dt ? void 0 : Dt.maskAllElementAttributes;
          return US(xt) && US(nt) && US(Ut) && US(Mt) ? void 0 : {
            maskAllInputs: null == xt || xt,
            maskTextSelector: nt,
            blockSelector: Ut,
            maskAllElementAttributes: Mt
          }
        }
        un() {
          var tt;
          if (this.xe) return;
          const rt = null === (tt = this.ne) || void 0 === tt ? void 0 : tt.masking;
          if (WS(rt)) return;
          const Bt = this._instance.config.session_recording,
            kt = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((tt => {
              const kt = null == Bt ? void 0 : Bt[tt],
                St = rt[tt];
              return !US(kt) && kt !== St
            }));
          0 !== kt.length && (this.xe = !0, BY.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + kt.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == Bt ? void 0 : Bt.maskAllInputs,
              maskTextSelector: null == Bt ? void 0 : Bt.maskTextSelector,
              blockSelector: null == Bt ? void 0 : Bt.blockSelector,
              maskAllElementAttributes: null == Bt ? void 0 : Bt.maskAllElementAttributes
            },
            project: rt
          }))
        }
        get cn() {
          var tt;
          return XS(null === (tt = this._instance.config.session_recording.canvasCapture) || void 0 === tt ? void 0 : tt.resolutionScale, .1, 1, aS("canvas recording resolution scale"), 1)
        }
        get dn() {
          var tt, rt, Bt, kt, St, Nt, gt;
          const Lt = this._instance.config.session_recording.captureCanvas,
            Yt = null === (tt = this.ne) || void 0 === tt ? void 0 : tt.canvasRecording,
            Dt = null !== (rt = null !== (Bt = null == Lt ? void 0 : Lt.recordCanvas) && void 0 !== Bt ? Bt : null == Yt ? void 0 : Yt.enabled) && void 0 !== rt && rt,
            dt = null !== (kt = null !== (St = null == Lt ? void 0 : Lt.canvasFps) && void 0 !== St ? St : null == Yt ? void 0 : Yt.fps) && void 0 !== kt ? kt : 4;
          let xt = null !== (Nt = null !== (gt = null == Lt ? void 0 : Lt.canvasQuality) && void 0 !== gt ? gt : null == Yt ? void 0 : Yt.quality) && void 0 !== Nt ? Nt : .4;
          if ("string" == typeof xt) {
            const tt = parseFloat(xt);
            xt = isNaN(tt) ? .4 : tt
          }
          return {
            enabled: Dt,
            fps: XS(dt, 0, 12, aS("canvas recording fps"), 4),
            quality: XS(xt, 0, 1, aS("canvas recording quality"), .4)
          }
        }
        get hn() {
          var tt;
          const rt = !!(null === (tt = this.ne) || void 0 === tt ? void 0 : tt.consoleLogRecordingEnabled),
            Bt = this._instance.config.enable_recording_console_log;
          return null != Bt ? Bt : rt
        }
        get fn() {
          var tt, rt, Bt;
          const kt = null === (tt = this.ne) || void 0 === tt ? void 0 : tt.networkPayloadCapture,
            St = {
              recordHeaders: null === (rt = this._instance.config.session_recording) || void 0 === rt ? void 0 : rt.recordHeaders,
              recordBody: null === (Bt = this._instance.config.session_recording) || void 0 === Bt ? void 0 : Bt.recordBody
            },
            Nt = (null == St ? void 0 : St.recordHeaders) || (null == kt ? void 0 : kt.recordHeaders),
            gt = (null == St ? void 0 : St.recordBody) || (null == kt ? void 0 : kt.recordBody),
            Lt = rY(this._instance.config.capture_performance),
            Yt = rY(null == kt ? void 0 : kt.capturePerformance),
            Dt = !!(KS(Lt) ? Lt : Yt);
          return Nt || gt || Dt ? {
            recordHeaders: Nt,
            recordBody: gt,
            recordPerformance: Dt
          } : void 0
        }
        vn() {
          var tt, rt;
          const Bt = [],
            St = null === (tt = gS.__PosthogExtensions__) || void 0 === tt || null === (tt = tt.rrwebPlugins) || void 0 === tt ? void 0 : tt.getRecordConsolePlugin;
          St && this.hn && Bt.push(St());
          const Nt = null === (rt = gS.__PosthogExtensions__) || void 0 === rt || null === (rt = rt.rrwebPlugins) || void 0 === rt ? void 0 : rt.getRecordNetworkPlugin;
          if (this.fn && xS(Nt))
            if (!VS.includes(SS.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const tt = xS(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              Bt.push(Nt(kt(kt({}, ((tt, rt, Bt) => {
                const St = {
                    payloadSizeLimitBytes: rN.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...rN.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...rt.payloadHostDenyList || [], ...rN.payloadHostDenyList]
                  },
                  Nt = !1 !== tt.session_recording.recordHeaders && rt.recordHeaders,
                  gt = !1 !== tt.session_recording.recordBody && rt.recordBody,
                  Lt = !1 !== tt.capture_performance && rt.recordPerformance,
                  Yt = (tt => {
                    const rt = tN(tt);
                    return tt => ((null == tt ? void 0 : tt.requestBody) && (tt.requestBody = LN(tt.requestBody, tt.requestHeaders, rt, "Request")), (null == tt ? void 0 : tt.responseBody) && (tt.responseBody = LN(tt.responseBody, tt.responseHeaders, rt, "Response")), tt)
                  })(St),
                  Dt = rt => {
                    return Yt(((tt, rt, Bt) => {
                      var kt;
                      if (null == Bt ? void 0 : Bt(tt.name)) return;
                      const St = TS(tt.name);
                      let Nt = 0 === rt.indexOf("http") ? null === (kt = TS(rt)) || void 0 === kt ? void 0 : kt.pathname : rt;
                      "/" === Nt && (Nt = "");
                      const gt = null == St ? void 0 : St.pathname.replace(Nt || "", "");
                      return St && gt && gN.some((tt => 0 === gt.indexOf(tt))) ? void 0 : tt
                    })((NN((kt = rt).requestHeaders), NN(kt.responseHeaders), kt), tt.api_host, Bt));
                    var kt
                  },
                  dt = xS(tt.session_recording.maskNetworkRequestFn);
                return dt && xS(tt.session_recording.maskCapturedNetworkRequestFn) ? pS.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : dt && (tt.session_recording.maskCapturedNetworkRequestFn = rt => {
                  const Bt = tt.session_recording.maskNetworkRequestFn({
                    url: rt.name
                  });
                  return !Bt && rt.isInitial ? Bt : kt(kt({}, rt), {}, {
                    name: null == Bt ? void 0 : Bt.url
                  })
                }), St.maskRequestFn = xS(tt.session_recording.maskCapturedNetworkRequestFn) ? rt => {
                  var Bt, kt;
                  const St = Dt(rt);
                  if (!St) return;
                  const Nt = St.isInitial ? {
                      name: "",
                      entryType: St.entryType,
                      startTime: St.startTime,
                      duration: St.duration,
                      endTime: St.endTime,
                      timeOrigin: St.timeOrigin,
                      timestamp: St.timestamp,
                      isInitial: !0
                    } : void 0,
                    gt = null === (Bt = (kt = tt.session_recording).maskCapturedNetworkRequestFn) || void 0 === Bt ? void 0 : Bt.call(kt, St);
                  return WS(gt) && Nt ? (DN.add(Nt), Nt) : null != gt ? gt : void 0
                } : tt => function(tt) {
                  if (!US(tt)) return tt.requestBody = YN(tt.requestBody, "Request"), tt.responseBody = YN(tt.responseBody, "Response"), tt
                }(Dt(tt)), kt(kt(kt({}, rN), St), {}, {
                  recordHeaders: Nt,
                  recordBody: gt,
                  recordPerformance: Lt,
                  recordInitialRequests: Lt,
                  streamNetworkBody: !0 === tt.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.fn, tt)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else BY.info("NetworkCapture not started because we are on localhost.");
          return Bt
        }
        pn(tt) {
          return this._instance.config.disable_capture_url_hashes ? wS(tt) : tt
        }
        mn(tt) {
          const rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? wS(tt) : this.pn(tt),
            Bt = this._instance.config.mask_personal_data_properties ? [...bL, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(tt, rt) {
            if (!tt || !rt || !rt.length) return tt;
            const Bt = tt.split("#"),
              kt = Bt[1],
              St = (Bt[0] || "").split("?"),
              Nt = St[1],
              gt = St[0],
              Lt = (Nt || "").split("&"),
              Yt = [];
            for (let dt = 0; Lt.length > dt; dt++) {
              const tt = Lt[dt].split("=");
              dS(tt) && (rt.includes(tt[0]) ? Yt.push(tt[0] + "=<masked>") : Yt.push(Lt[dt]))
            }
            let Dt = gt;
            return null != Nt && (Dt += "?" + Yt.join("&")), null != kt && (Dt += "#" + kt), Dt
          }(rt, Bt))
        }
        gn(tt) {
          const rt = this._instance.config.session_recording;
          if (rt.maskCapturedNetworkRequestFn) {
            var Bt;
            const kt = rt.maskCapturedNetworkRequestFn({
              name: tt
            });
            return null !== (Bt = null == kt ? void 0 : kt.name) && void 0 !== Bt ? Bt : null == kt ? void 0 : kt.url
          }
          if (rt.maskNetworkRequestFn) {
            const Bt = rt.maskNetworkRequestFn({
              url: tt
            });
            return null == Bt ? void 0 : Bt.url
          }
          return tt
        }
        yn(tt) {
          try {
            return tt.rrwebMethod(), !0
          } catch (rt) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: tt.enqueuedAt || Date.now(),
              attempt: tt.attempt + 1,
              rrwebMethod: tt.rrwebMethod
            }) : BY.warn("could not emit queued rrweb event.", rt, tt), !1
          }
        }
        Vt(tt, rt) {
          return this.yn(SY((() => gY().addCustomEvent(tt, rt))))
        }
        bn() {
          var tt;
          return this.ae && !0 === (null === (tt = this._instance.config.session_recording) || void 0 === tt ? void 0 : tt.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(tt) {
          if (!this.bn()) return !1;
          try {
            const rt = gY();
            return !!rt && (rt.addCustomEvent("$json_ld", tt), this.bn())
          } catch (tt) {
            return !1
          }
        }
        kn() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var rt;
            return null === (rt = this._n) || void 0 === rt ? void 0 : rt.scan(tt)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !rS) return;
            const tt = new URL(rS.location.href),
              rt = this.mn(tt.origin + tt.pathname + tt.search);
            this.xn !== rt && (this.xn = rt, this.Vt("$url_changed", {
              href: rt
            }))
          } catch (tt) {}
        }
        Cn() {
          if (this.ce.length) {
            const tt = [...this.ce];
            this.ce = [], tt.forEach((tt => {
              Date.now() - tt.enqueuedAt > 2e3 || this.yn(tt)
            }))
          }
        }
        jt() {
          return this.yn(SY((() => gY().takeFullSnapshot())))
        }
        get In() {
          var tt, rt, Bt;
          if ((null === (tt = this.re) || void 0 === tt ? void 0 : tt.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var kt;
            const tt = null === (kt = this._instance.config.session_recording) || void 0 === kt ? void 0 : kt.trigger_pending_buffer_interval_millis;
            return fS(tt) && Number.isFinite(tt) && tt >= 1e3 && 36e5 >= tt ? tt : 6e4
          }
          return null !== (rt = null === (Bt = this._instance.config.session_recording) || void 0 === Bt ? void 0 : Bt.full_snapshot_interval_millis) && void 0 !== rt ? rt : 3e5
        }
        Mn() {
          if (this.Tn && clearInterval(this.Tn), !0 === this.de) return;
          const tt = this.In;
          tt && (this.Tn = setInterval((() => {
            this.jt()
          }), tt))
        }
        Bt(tt) {
          "event" === tt && this.Rn(), !this.Y.urlBlocked && ["sampled", "active"].includes(this.status) && this.Mn()
        }
        En() {
          var tt;
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (tt = this._n) || void 0 === tt || tt.scan(), clearInterval(this.Tn), BY.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var tt;
          this.Y.urlBlocked && (null === (tt = this._n) || void 0 === tt || tt.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), BY.info("recording resumed"))
        }
        $n(tt, rt) {
          var Bt;
          if ("event" === tt && this.Rn(), !this.ue && (null === (Bt = this.re) || void 0 === Bt ? void 0 : Bt.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var kt, St;
              const Bt = "url" === tt ? zN : lN;
              null === (kt = this._instance.persistence) || void 0 === kt || kt.register({
                [Bt]: this.sessionId
              }), null === (St = this.re) || void 0 === St || St.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(tt + "_trigger_matched", {
                ["url" === tt ? "matchedUrl" : "matchedEvent"]: rt
              })
            } finally {
              this.ue = !1
            }
          }
        }
        get isStarted() {
          return !!this.se
        }
        get ne() {
          const tt = this._instance.get_property("$session_recording_remote_config");
          if (!tt) return;
          let rt;
          try {
            rt = nS(tt) ? tt : JSON.parse(tt)
          } catch (tt) {
            return void BY.warn("persisted remote config for session recording is invalid and will be ignored", tt)
          }
          if (!this.isStarted && !this.Ue) {
            var Bt;
            const kt = null !== (Bt = rt.cache_timestamp) && void 0 !== Bt ? Bt : Date.now();
            if (Date.now() - kt > 36e5) return void BY.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: kt,
              persistedConfig: tt
            })
          }
          return rt
        }
        On(tt, rt, Bt) {
          this._instance.get_property(tt) && (rt(), Bt())
        }
        start(tt) {
          var rt, Bt;
          const kt = this.ne;
          if (!kt) return void BY.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const tt = !1 !== this.de && !this.we;
            this.Ke(tt ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = tt, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: St,
            windowId: Nt,
            sessionStartTimestamp: gt
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = St, this.je = Nt, this._sessionStartTimestamp = gt, this.Ln(), null === (rt = this._instance.persistence) || void 0 === rt || rt.unregister("$debug_first_full_snapshot_timestamp"), (null == kt ? void 0 : kt.endpoint) && (this.oe = null == kt ? void 0 : kt.endpoint), this.re = 2 === (null == kt ? void 0 : kt.version) && (null == kt ? void 0 : kt.triggerGroups) && kt.triggerGroups.length > 0 ? new cL(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new PL(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(kt), null === (Bt = this.Wt) || void 0 === Bt || Bt.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((tt, rt) => this.$n(tt, rt))), this.On(TN, (() => {
            this.overrideSampling()
          }), (() => {
            var tt;
            return null === (tt = this._instance.persistence) || void 0 === tt ? void 0 : tt.unregister(TN)
          })), this.On(uN, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var tt;
            return null === (tt = this._instance.persistence) || void 0 === tt ? void 0 : tt.unregister(uN)
          })), this.On(AN, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var tt;
            return null === (tt = this._instance.persistence) || void 0 === tt ? void 0 : tt.unregister(AN)
          })), this.On(JN, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var tt;
            return null === (tt = this._instance.persistence) || void 0 === tt ? void 0 : tt.unregister(JN)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (CS(rS, "beforeunload", this.Ze), CS(rS, "pagehide", this.en), CS(rS, "offline", this.nn), CS(rS, "online", this.rn), CS(kS, "visibilitychange", this.sn), !this.De && xS(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && xS(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((tt, rt, Bt) => {
              var kt;
              null === (kt = this.Ne) || void 0 === kt || kt.call(this), this.Ne = void 0, this.qe(tt, rt, Bt)
            }))
          })) : xS(this.Yt.on) || BY.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), WS(this.Le) && (this.Le = this._instance.on("eventCaptured", (tt => {
            try {
              if ("$pageview" === tt.event) {
                const rt = (null == tt ? void 0 : tt.properties.$current_url) ? this.mn(tt.properties.$current_url) : "";
                if (!rt) return;
                this.Vt("$pageview", {
                  href: rt
                })
              }
            } catch (tt) {
              BY.error("Could not add $pageview to rrweb session", tt)
            }
          }))), "active" === this.status && this.qt(tt || "recording_initialized"))
        }
        Fn() {
          var tt, rt, Bt, kt, St, Nt;
          null == rS || rS.removeEventListener("beforeunload", this.Ze), null == rS || rS.removeEventListener("pagehide", this.en), null == rS || rS.removeEventListener("offline", this.nn), null == rS || rS.removeEventListener("online", this.rn), null == kS || kS.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (tt = this.Le) || void 0 === tt || tt.call(this), this.Le = void 0, null === (rt = this.Wt) || void 0 === rt || rt.call(this), this.Wt = void 0, null === (Bt = this.De) || void 0 === Bt || Bt.call(this), this.De = void 0, null === (kt = this.Fe) || void 0 === kt || kt.call(this), this.Fe = void 0, null === (St = this.Ne) || void 0 === St || St.call(this), this.Ne = void 0, null === (Nt = this.re) || void 0 === Nt || Nt.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var tt, rt;
          null === (tt = this.Bn) || void 0 === tt || tt.stop(), this.ce = [], null === (rt = this._n) || void 0 === rt || rt.stop(), this._n = void 0, this.ae = !1;
          try {
            var Bt;
            null === (Bt = this.se) || void 0 === Bt || Bt.call(this)
          } catch (tt) {
            BY.warn("could not stop rrweb", tt)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const tt = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            tt === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), BY.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), BY.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), BY.info("stopped")
        }
        Un() {
          this.Ke(void 0, {
            preserveLogDedup: this.Ue
          }), this.ye = !1
        }
        flushBeforeIdentityReset() {
          (this.isStarted || this.Pe) && (this.Xe(), this.Ye())
        }
        He(tt) {
          this.Ue = !0, this.le = Date.now();
          try {
            var rt, Bt;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (rt = NY()) || void 0 === rt || null === (Bt = rt.resetSnapshotCostState) || void 0 === Bt || Bt.call(rt), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(tt ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(tt) {
          let {
            preserveLogDedup: rt = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !US(tt), this.Hn = tt, US(tt)) return void(rt || (this.Vn = void 0));
          if (this.Ue) return;
          const Bt = `${this.sessionId}:${tt}`;
          Bt !== this.Vn && (this.Vn = Bt, BY.info(`holding buffer: ${tt}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: tt = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, tt && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), BY.info("discarded")
        }
        Qn(tt, rt, Bt, kt, St) {
          if (-1 === Bt) return this.me += 1, void BY.warn("could not stringify event - dropping it to keep the rest of the recording");
          const Nt = {
            $snapshot_bytes: Bt,
            $snapshot_data: rt,
            $session_id: kt,
            $window_id: St
          };
          "disabled" !== this.status ? (this.Zn(tt, kt), this.Jn(Nt)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (tt) {
            this.Se || (this.Se = !0, BY.error("could not track full snapshot cost", tt))
          }
        }
        Xn() {
          var tt, rt;
          const Bt = null === (tt = NY()) || void 0 === tt || null === (rt = tt.getLastSnapshotCost) || void 0 === rt ? void 0 : rt.call(tt);
          Bt && Bt !== this.Wn && (this.Wn = Bt, 500 > Bt.durationMs || BY.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(Bt.durationMs),
            stylesheetMs: Math.round(Bt.stylesheetMs),
            nodeCount: Bt.nodeCount,
            cssRuleCount: Bt.cssRuleCount,
            nonDeferrableCssRuleCount: Bt.nonDeferrableCssRuleCount,
            deferredStylesheetCount: Bt.deferredStylesheetCount
          }))
        }
        Zn(tt, rt) {
          2 !== tt.type ? 3 === tt.type && (US(this.Te) || this.Te === rt || this.Re === rt || (this.Re = rt, BY.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: rt
          }), this.jt())) : this.Te = rt
        }
        Yn(tt) {
          tt.counted && tt.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), tt.counted = !1, this.Ae = this.Ae.filter((rt => rt !== tt))
        }
        ti(tt, rt, Bt) {
          tt.processed || tt.generation !== this.Oe || (tt.processed = !0, this.Qn(tt.event, rt, Bt, tt.targetSessionId, tt.targetWindowId))
        }
        ei(tt) {
          try {
            let rt, Bt = tt.event;
            if (tt.compressionEnabled) try {
              ({
                event: Bt,
                size: rt
              } = wY(tt.event))
            } catch (tt) {
              BY.warn("could not process queued compression event - will use uncompressed event", tt)
            }
            US(rt) && (rt = mg(tt.event));
            try {
              this.ti(tt, Bt, rt)
            } catch (tt) {
              BY.warn("could not capture queued compression event", tt)
            }
          } finally {
            this.Yn(tt)
          }
        }
        Xe() {
          [...this.Ae].forEach((tt => {
            try {
              this.ei(tt)
            } catch (tt) {
              BY.warn("could not drain queued compression event", tt)
            }
          }))
        }
        ni(tt, rt, Bt, kt) {
          var St = this;
          const gt = {
            event: tt,
            compressionEnabled: rt,
            targetSessionId: Bt,
            targetWindowId: kt,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(gt), this.$e += 1;
          const Lt = (Yt = Nt((function*() {
            try {
              if (gt.processed) return;
              let Bt, kt;
              try {
                const St = rt ? KY(tt) ? yield function(tt) {
                  return hY.apply(this, arguments)
                }(tt): wY(tt): {
                  event: tt,
                  size: mg(tt)
                };
                Bt = St.event, kt = St.size
              } catch (rt) {
                BY.warn("could not process queued compression event - will use uncompressed event", rt), Bt = tt, kt = mg(tt)
              }
              St.ti(gt, Bt, kt)
            } finally {
              St.Yn(gt)
            }
          })), function() {
            return Yt.apply(this, arguments)
          });
          var Yt;
          this.jn = this.jn ? this.jn.catch((() => {})).then(Lt) : Lt()
        }
        onRRwebEmit(tt) {
          var rt, Bt, kt, St, Nt, gt, Lt, Yt, Dt, dt, xt, nt;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !tt || !nS(tt)) return;
          if (4 === tt.type) {
            const rt = this.mn(tt.data.href);
            if (this.xn = rt, !rt) return;
            tt.data.href = rt
          } else this.Sn();
          if (null === (rt = this.re) || void 0 === rt || rt.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((tt, rt) => this.$n(tt, rt))), this.Y.urlBlocked && (5 !== (dt = tt).type || "recording paused" !== dt.data.tag)) return;
          2 === tt.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (xt = this.Bn) || void 0 === xt || xt.reset(), null === (nt = this._instance.persistence) || void 0 === nt || nt.register_once({
            $debug_first_full_snapshot_timestamp: tt.timestamp
          }, void 0));
          const Ut = 2 === tt.type && (null === (Bt = this.re) || void 0 === Bt ? void 0 : Bt.hasPendingTriggers(this.sessionId));
          Ut && this.ii();
          const Mt = this.Bn ? this.Bn.throttleMutations(tt) : tt;
          if (!Mt) return void(!0 === this.de && this.he++);
          const it = function(tt) {
              const rt = tt;
              if (rt && nS(rt) && 6 === rt.type && nS(rt.data) && "rrweb/console@1" === rt.data.plugin) {
                rt.data.payload.payload.length > 10 && (rt.data.payload.payload = rt.data.payload.payload.slice(0, 10), rt.data.payload.payload.push("...[truncated]"));
                const Bt = [];
                for (let tt = 0; rt.data.payload.payload.length > tt; tt++) Bt.push(rt.data.payload.payload[tt] && rt.data.payload.payload[tt].length > 2e3 ? rt.data.payload.payload[tt].slice(0, 2e3) + "...[truncated]" : rt.data.payload.payload[tt]);
                return rt.data.payload.payload = Bt, tt
              }
              return tt
            }(Mt),
            Wt = function(tt) {
              return PY(tt) ? tt.data.payload : null
            }(it),
            ft = function(tt) {
              return cY(tt) ? tt.data.payload : null
            }(it),
            Kt = function(tt) {
              return jY(tt) ? tt.data.payload : null
            }(it);
          Wt || ft ? (null == Wt ? void 0 : Wt.lastActivityTimestamp) && (it.timestamp = Wt.lastActivityTimestamp) : (null == Kt ? void 0 : Kt.sessionId) || this.ri(it);
          const Zt = null !== (kt = null !== (St = null !== (Nt = null == Wt ? void 0 : Wt.currentSessionId) && void 0 !== Nt ? Nt : null == ft ? void 0 : ft.nextSessionId) && void 0 !== St ? St : null == Kt ? void 0 : Kt.sessionId) && void 0 !== kt ? kt : this.Xt,
            Xt = null !== (gt = null !== (Lt = null !== (Yt = null == Wt ? void 0 : Wt.currentWindowId) && void 0 !== Yt ? Yt : null == ft ? void 0 : ft.nextWindowId) && void 0 !== Lt ? Lt : null == Kt ? void 0 : Kt.windowId) && void 0 !== gt ? gt : this.je;
          if (!0 === this.de && ! function(tt) {
              return jY(tt) || PY(tt) || cY(tt)
            }(it)) return void(function(tt) {
            return 2 === tt.type || 4 === tt.type || 3 === tt.type && 9 !== tt.data.source
          }(it) && this.he++);
          2 === it.type && (this.he = 0), Kt && (it.timestamp = Kt.lastActivityTimestamp + Kt.threshold);
          const Qt = this.ae;
          this.ae = !0, Ut ? this.kn(!0) : Qt || this.kn();
          const wt = null === (Dt = this._instance.config.session_recording.compress_events) || void 0 === Dt || Dt;
          if (5 === it.type && "$json_ld" === it.data.tag) {
            let rt;
            try {
              rt = rS ? this.mn(rS.location.href) : void 0
            } catch (tt) {}
            it.data.href = rt
          }
          if (this.$e > 0 || wt && KY(it)) return void this.ni(it, wt, Zt, Xt);
          const {
            event: ht,
            size: Ot
          } = wt ? wY(it) : {
            event: it,
            size: mg(it)
          };
          this.Qn(it, ht, Ot, Zt, Xt)
        }
        get status() {
          return this.re ? this.re.getStatus({
            instance: this._instance,
            sessionId: this.sessionId,
            isSampled: this.ee,
            rrwebError: this.ke,
            urlTriggerMatching: this.Y,
            eventTriggerMatching: this.tt,
            linkedFlagMatching: this.et,
            remoteConfig: this.ne
          }) : Ng
        }
        log(tt) {
          let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var Bt;
          null === (Bt = this._instance.sessionRecording) || void 0 === Bt || Bt.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: rt,
                trace: [],
                payload: [JSON.stringify(tt)]
              }
            },
            timestamp: Date.now()
          })
        }
        overrideLinkedFlag() {
          this.et.linkedFlagSeen = !0, this.jt(), this.Rn(), this.qt("linked_flag_overridden")
        }
        overrideSampling() {
          var tt;
          null === (tt = this._instance.persistence) || void 0 === tt || tt.register({
            $session_is_sampled: this.sessionId,
            $replay_sample_rate: null
          }), this.jt(), this.Rn(), this.qt("sampling_overridden")
        }
        overrideTrigger(tt) {
          this.$n(tt), this.Rn()
        }
        oi() {
          try {
            var tt;
            const rt = null == rS || null === (tt = rS.location) || void 0 === tt ? void 0 : tt.href;
            if (!rt) return;
            const Bt = this.mn(rt);
            if (!Bt) return;
            return new URL(Bt).hostname || void 0
          } catch (tt) {
            return
          }
        }
        Nn() {
          this.si && (clearTimeout(this.si), this.si = void 0)
        }
        Gn() {
          this.si || (this.si = setTimeout((() => {
            this.Ye()
          }), 2e3))
        }
        ai() {
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((tt => 5 === (null == tt ? void 0 : tt.type) && !PY(tt) && !cY(tt)))
        }
        li() {
          var tt, rt;
          return null !== (tt = null === (rt = this.re) || void 0 === rt ? void 0 : rt.getPendingTriggerConditions(this.sessionId)) && void 0 !== tt ? tt : []
        }
        ui(tt) {
          if ("buffering" !== tt) return US(this.ci) || this._instance.register_for_session({
            [RN]: []
          }), void(this.ci = void 0);
          const rt = this.li();
          if (0 === rt.length) return US(this.ci) || this._instance.register_for_session({
            [RN]: []
          }), void(this.ci = void 0);
          const Bt = rt.join(", "),
            kt = `${this.sessionId}:${Bt}`;
          kt !== this.ci && (this.ci = kt, this._instance.register_for_session({
            [RN]: rt
          }), BY.info(`buffering: ${Bt}`))
        }
        di() {
          var tt;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (tt = this._instance.persistence) || void 0 === tt ? void 0 : tt.hi) && ML.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, ML.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const tt = ML.Dt(this.an);
          ML.Pt(this.an), nS(tt) && dS(tt.data) && 0 !== tt.data.length && dS(tt.sizes) && tt.sizes.length === tt.data.length && fS(tt.size) && tt.sessionId === this.Xt && tt.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = tt))
        }
        Ye() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var rt;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (tt && this.fi(), this.Rt);
          const Bt = this.Rt;
          null === (rt = this.re) || void 0 === rt || rt.ensureSamplingDecision(this.sessionId);
          const St = this.Ge(),
            Nt = this.status;
          if (this.ui(Nt), "buffering" === Nt || "paused" === Nt || "disabled" === Nt || St) return !tt || "active" !== Nt && "sampled" !== Nt || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== Bt) return this.Rt;
          if (Bt.data.length > 0) {
            var gt;
            const tt = this.oi();
            Fg(Bt).forEach((rt => {
              try {
                var Bt;
                null === (Bt = this.Be) || void 0 === Bt || Bt.trackSize(rt.sessionId, rt.size), this.mi(kt(kt(kt(kt({
                  $snapshot_bytes: rt.size,
                  $snapshot_data: rt.data,
                  $session_id: rt.sessionId,
                  $window_id: rt.windowId,
                  $lib: iL.LIB_NAME,
                  $lib_version: iL.LIB_VERSION,
                  $snapshot_host: tt
                }, this.fe > 0 ? {
                  $sdk_debug_replay_throttled_mutations_dropped: this.fe
                } : {}), this.ve > 0 ? {
                  $sdk_debug_replay_oversized_mutations_dropped: this.ve
                } : {}), this.pe > 0 ? {
                  $sdk_debug_replay_oversized_mutation_bytes_dropped: this.pe
                } : {}), this.me > 0 ? {
                  $sdk_debug_replay_unstringifiable_events_dropped: this.me
                } : {}))
              } catch (tt) {
                BY.warn("could not capture snapshot chunk - skipping it", tt)
              }
            })), US(this.pi) || (ML.Pt(this.an), this.pi = void 0), null === (gt = this.re) || void 0 === gt || gt.onFlushComplete()
          }
          return this.tn()
        }
        Jn(tt) {
          var rt;
          const Bt = 2 + ((null === (rt = this.Rt) || void 0 === rt ? void 0 : rt.data.length) || 0),
            kt = tt.$session_id,
            St = this.Rt.sessionId !== kt;
          if (St || !0 !== this.de && !this.ge && this.Rt.size + tt.$snapshot_bytes + Bt > 943718.4) {
            const rt = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== rt) return;
            St && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = kt, this.Rt.windowId = tt.$window_id
          }
          this.ge && (this.be || this.Rt.size + tt.$snapshot_bytes + Bt > 943718.4) ? this.be = !0 : (this.Rt.size += tt.$snapshot_bytes, this.Rt.data.push(tt.$snapshot_data), this.Rt.sizes.push(tt.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
        }
        mi(tt) {
          this._instance.capture("$snapshot", tt, {
            _url: this._instance.requestRouter.endpointFor("api", this.oe),
            _noTruncate: !0,
            _batchKey: "recordings",
            skip_client_rate_limiting: !0
          })
        }
        get Qe() {
          var tt, rt;
          const Bt = null === (tt = this.Rt) || void 0 === tt ? void 0 : tt.data[(null === (rt = this.Rt) || void 0 === rt ? void 0 : rt.data.length) - 1];
          return Bt ? Bt.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let tt = -1;
          for (let rt = this.Rt.data.length - 1; rt >= 0; rt--)
            if (4 === this.Rt.data[rt].type) {
              tt = rt;
              break
            } return 0 > tt ? this.tn() : (this.Rt.data = this.Rt.data.slice(tt), this.Rt.sizes = this.Rt.sizes.slice(tt), this.Rt.size = this.Rt.sizes.reduce(((tt, rt) => tt + rt), 0), this.Rt)
        }
        tn() {
          return this.Rt = {
            size: 0,
            data: [],
            sizes: [],
            sessionId: this.Xt,
            windowId: this.je
          }, this.Rt
        }
        qt(tt, rt) {
          this._instance.register_for_session({
            [Sg]: tt
          }), BY.info(tt.replace("_", " "), rt), "session_id_changed" !== tt && this.Vt("$recording_started", kt({
            reason: tt
          }, rt))
        }
        gi(tt) {
          var rt;
          return 3 === tt.type && -1 !== kY.indexOf(null === (rt = tt.data) || void 0 === rt ? void 0 : rt.source)
        }
        ri(tt) {
          const rt = this.gi(tt);
          rt || !0 === this.de || tt.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: tt.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: Bt,
            sessionId: kt
          } = this.Yt.checkAndGetSessionAndWindowId(!rt, tt.timestamp);
          let St = !1;
          if (rt && (this.le = tt.timestamp, this.de)) {
            const rt = "unknown" === this.de;
            this.de = !1, rt || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: tt.type
            }), St = !0)
          }
          const Nt = this.Xt !== kt,
            gt = this.je !== Bt;
          if (this.je = Bt, this.Xt = kt, Nt || gt) {
            const tt = Nt && !1 !== this.de;
            tt && (this.de = "unknown"), this.He(tt)
          } else if (rt && this.Rn(), St) {
            var Lt;
            const tt = ["sampled", "active"].includes(this.status) || (null === (Lt = this.re) || void 0 === Lt ? void 0 : Lt.hasPendingTriggers(this.sessionId));
            this.he > 0 && tt && this.jt(), this.kn(), this.Mn()
          }
        }
        ze() {
          var tt;
          null === (tt = this.re) || void 0 === tt || tt.clearConditionalRecordingPersistence()
        }
        get sdkDebugProperties() {
          var tt;
          return {
            $recording_status: this.status,
            $sdk_debug_replay_flush_hold_reason: this.Hn,
            $sdk_debug_replay_internal_buffer_length: this.Rt.data.length,
            $sdk_debug_replay_internal_buffer_size: this.Rt.size,
            $sdk_debug_session_start: this._sessionStartTimestamp,
            $sdk_debug_replay_flushed_size: null === (tt = this.Be) || void 0 === tt ? void 0 : tt.currentTrackedSize(this.sessionId),
            $sdk_debug_replay_rrweb_error: this.ke,
            [Bg]: this.yi,
            [kg]: this._e
          }
        }
        get yi() {
          var tt, rt, Bt;
          return !!this.se && (null === (tt = null === (rt = gY()) || void 0 === rt || null === (Bt = rt.isRecording) || void 0 === Bt ? void 0 : Bt.call(rt)) || void 0 === tt || tt)
        }
        Dn() {
          var tt;
          if (this.se) return;
          this._e = !0;
          const rt = {
              blockClass: "ph-no-capture",
              blockSelector: void 0,
              ignoreClass: "ph-ignore-input",
              maskTextClass: "ph-mask",
              maskTextSelector: void 0,
              maskTextFn: void 0,
              maskAllInputs: !0,
              maskInputOptions: {
                password: !0
              },
              maskInputFn: void 0,
              maskAllElementAttributes: !1,
              maskAttributeFn: void 0,
              slimDOMOptions: {},
              collectFonts: !1,
              inlineStylesheet: !0,
              inlineStylesheetBudgetRules: 1e4,
              recordCrossOriginIframes: !1,
              sampling: void 0,
              attributeFilter: void 0
            },
            Bt = this._instance.config.session_recording;
          for (const [dt, xt] of Object.entries(Bt || {}))
            if (dt in rt)
              if ("maskInputOptions" === dt) rt.maskInputOptions = kt({
                password: !0
              }, xt);
              else if ("sampling" === dt) {
            const tt = null != xt ? xt : {},
              Bt = {};
            US(tt.mousemove) || (Bt.mousemove = tt.mousemove), US(tt.mouseInteraction) || (Bt.mouseInteraction = tt.mouseInteraction), rt.sampling = Bt
          } else rt[dt] = xt;
          var St, Nt, gt, Lt;
          !0 === (null == Bt ? void 0 : Bt.captureJsonLd) && !0 !== rt.slimDOMOptions && "all" !== rt.slimDOMOptions && (rt.slimDOMOptions = kt(kt({}, rt.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (rt.recordCanvas = !0, rt.sampling = kt(kt({}, rt.sampling), {}, {
            canvas: this.dn.fps
          }), rt.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, rt.canvasResolutionScale = this.cn, rt.canvasMasking = {
            configured: () => {
              var tt;
              return xS(null === (tt = this._instance.config.session_recording) || void 0 === tt || null === (tt = tt.canvasCapture) || void 0 === tt ? void 0 : tt.maskRegionsFn)
            },
            regionsFn: tt => {
              var rt;
              const Bt = null === (rt = this._instance.config.session_recording) || void 0 === rt || null === (rt = rt.canvasCapture) || void 0 === rt ? void 0 : rt.maskRegionsFn;
              if (xS(Bt)) try {
                var kt;
                return null !== (kt = Bt(tt)) && void 0 !== kt ? kt : null
              } catch (tt) {
                return this.Ie || (this.Ie = !0, BY.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", tt)), null
              }
            }
          }), this.ln && (rt.maskAllInputs = null === (St = this.ln.maskAllInputs) || void 0 === St || St, rt.maskTextSelector = null !== (Nt = this.ln.maskTextSelector) && void 0 !== Nt ? Nt : void 0, rt.blockSelector = null !== (gt = this.ln.blockSelector) && void 0 !== gt ? gt : void 0, rt.maskAllElementAttributes = null !== (Lt = this.ln.maskAllElementAttributes) && void 0 !== Lt && Lt), rt.maskAllElementAttributes && rt.maskAttributeFn && (rt.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, BY.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const Yt = gY();
          if (!Yt) return void BY.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (tt = this.Bn) && void 0 !== tt ? tt : new nL(Yt, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (tt, rt) => {
              const Bt = `Too many mutations on node '${tt}'. Rate limiting. This could be due to SVG animations or something similar`;
              BY.info(Bt, {
                node: rt
              }), this.log("[SessionRecording] " + Bt, "warn")
            },
            onDroppedAttributeMutations: tt => this.fe += tt,
            bytesRefillRate: this._instance.config.session_recording.__mutationBytesRefillRate,
            bytesBucketSize: this._instance.config.session_recording.__mutationBytesBucketSize,
            resyncIntervalMs: this.In,
            onDroppedOversizedMutation: tt => {
              0 === this.ve && this.log("[SessionRecording] Dropped an oversized DOM mutation to keep the recording playable. The recording will resync with a full snapshot.", "warn"), this.ve += 1, this.pe += tt
            },
            requestFullSnapshot: () => this.jt()
          });
          const Dt = this.vn();
          if (this.se = Yt(kt(kt({
              emit: tt => {
                this.onRRwebEmit(tt)
              },
              plugins: Dt,
              errorHandler: (tt, rt) => "rrweb" === rt && (this.Me || (this.Me = !0, BY.error("rrweb internal error - recording will continue but may be incomplete", tt)), !0)
            }, rt), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void BY.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == Bt ? void 0 : Bt.captureJsonLd) && kS && (null == rS ? void 0 : rS.MutationObserver) && !this._n && (this._n = function(tt, rt, Bt) {
            const kt = new WeakMap,
              St = Bt.getCaptureState || (() => !0);
            let Nt = mL;
            const gt = function(tt, rt) {
                const Bt = rt.attributeFilter;
                return rt.maskAllElementAttributes || rt.maskAttributeFn || (null == Bt ? void 0 : Bt.length) && !Bt.includes("id") ? pL : Bt => {
                  const kt = tt.getElementById(Bt);
                  return !!kt && "SCRIPT" !== kt.nodeName && (!rt.isRecordedElement || rt.isRecordedElement(kt)) && !EL(kt, rt.blockClass, rt.blockSelector)
                }
              }(tt, Bt),
              Lt = rt => {
                try {
                  const Lt = St();
                  if (!Nt || !1 === Lt || !rt.isConnected || rt.ownerDocument !== tt || function(tt, rt) {
                      return EL(tt, rt.blockClass, rt.blockSelector) || EL(tt, rt.maskTextClass, rt.maskTextSelector)
                    }(rt, Bt)) return;
                  const Yt = function(tt) {
                    let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pL,
                      Bt = arguments.length > 2 ? arguments[2] : void 0;
                    if (!tt || tt.length > mL) return null;
                    try {
                      const kt = JSON.parse(tt),
                        St = {
                          maskUrl: Bt,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        Nt = dS(kt) ? kt.map((tt => IL(tt, rt, St))) : IL(kt, rt, St);
                      if (St.exceeded || iS(Nt) || dS(Nt) && (!Nt.length || Nt.some(iS))) return null;
                      const gt = JSON.stringify(Nt);
                      return gt.length > 2e4 ? null : [Nt, gt]
                    } catch (tt) {
                      return null
                    }
                  }(rt.text, gt, Bt.maskUrl);
                  if (!Yt) return void kt.delete(rt);
                  const [Dt, dt] = Yt;
                  if (iS(Lt)) return void kt.set(rt, dt);
                  if (kt.get(rt) !== dt) {
                    if (dt.length > Nt) return void(Nt = 0);
                    Bt.emit(Dt) && (kt.set(rt, dt), Nt -= dt.length)
                  }
                } catch (tt) {
                  return
                }
              };
            try {
              const Bt = new rt((tt => {
                try {
                  if (!Nt || !1 === St()) return;
                  const rt = tt => {
                    for (const rt of tY(tt)) Lt(rt)
                  };
                  for (const Bt of tt)
                    if ("childList" === Bt.type) GL(Bt.target) && Lt(Bt.target), Bt.addedNodes.forEach(rt);
                    else if ("characterData" === Bt.type) {
                    const tt = Bt.target.parentNode;
                    tt && GL(tt) && Lt(tt)
                  } else "attributes" === Bt.type && GL(Bt.target) && Lt(Bt.target)
                } catch (tt) {
                  return
                }
              }));
              return Bt.observe(tt, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let rt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  Nt && !1 !== St() && tY(tt.documentElement).forEach((tt => {
                    rt && kt.delete(tt), Lt(tt)
                  }))
                },
                stop: () => Bt.disconnect()
              }
            } catch (tt) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(kS, rS.MutationObserver, {
            maskUrl: tt => this.mn(tt),
            attributeFilter: rt.attributeFilter,
            blockClass: rt.blockClass,
            blockSelector: rt.blockSelector,
            isRecordedElement: tt => Yt.mirror.getId(tt) > 0,
            maskAllElementAttributes: rt.maskAllElementAttributes,
            maskAttributeFn: rt.maskAttributeFn,
            maskTextClass: rt.maskTextClass,
            maskTextSelector: rt.maskTextSelector,
            getCaptureState: () => {
              var tt;
              return !0 !== (null === (tt = this._instance.config.session_recording) || void 0 === tt ? void 0 : tt.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: tt => this.wn(tt)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = KS(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: rt,
            activePlugins: Dt.map((tt => null == tt ? void 0 : tt.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(tt, rt) {
          return this.Vt(tt, rt)
        }
      };
      gS.__PosthogExtensions__ = gS.__PosthogExtensions__ || {}, gS.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: tt => ({
          name: "rrweb/console@1",
          observer: tS,
          options: tt
        }),
        getRecordNetworkPlugin: tt => ({
          name: "rrweb/network@1",
          observer: VN,
          options: tt
        })
      }, gS.__PosthogExtensions__.rrweb = {
        record: Ck,
        version: "v2",
        wasMaxDepthReached: () => BB,
        resetMaxDepthState() {
          BB = !1, rB = !1
        },
        getLastSnapshotCost: () => Jt,
        getMutationCost: () => kt({}, ot),
        getDeferredStylesheetStats: () => kt({}, et),
        getDiscardedDurationSamples: () => yt,
        getObserverInitFailures: () => IB.size ? Array.from(IB) : void 0,
        resetSnapshotCostState() {
          Ct = 0, Vt = 0, Tt = 0, mt = 0, yt = 0, ut = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, Jt = null, At = null, qt = [], zt = 0, lt = 0, ot = {
            slowestBatchMs: 0
          }, et = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, gS.__PosthogExtensions__.initSessionRecording = (tt, rt) => new bY(tt, rt)
    }()
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);