export const id = 71;
export const ids = [71];
export const modules = {
  42877: () => {
    ! function() {
      function kk(mk) {
        return (kk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
          return typeof kk
        } : function(kk) {
          return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
        })(mk)
      }

      function mk(mk, Gk, Qk) {
        return (Gk = function(mk) {
          var Gk = function(mk) {
            if ("object" != kk(mk) || !mk) return mk;
            var Gk = mk[Symbol.toPrimitive];
            if (void 0 !== Gk) {
              var Qk = Gk.call(mk, "string");
              if ("object" != kk(Qk)) return Qk;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(mk)
          }(mk);
          return "symbol" == kk(Gk) ? Gk : Gk + ""
        }(Gk)) in mk ? Object.defineProperty(mk, Gk, {
          value: Qk,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : mk[Gk] = Qk, mk
      }

      function Gk(kk, mk) {
        var Gk = Object.keys(kk);
        if (Object.getOwnPropertySymbols) {
          var Qk = Object.getOwnPropertySymbols(kk);
          mk && (Qk = Qk.filter((function(mk) {
            return Object.getOwnPropertyDescriptor(kk, mk).enumerable
          }))), Gk.push.apply(Gk, Qk)
        }
        return Gk
      }

      function Qk(kk) {
        for (var Qk = 1; arguments.length > Qk; Qk++) {
          var hk = null != arguments[Qk] ? arguments[Qk] : {};
          Qk % 2 ? Gk(Object(hk), !0).forEach((function(Gk) {
            mk(kk, Gk, hk[Gk])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(hk)) : Gk(Object(hk)).forEach((function(mk) {
            Object.defineProperty(kk, mk, Object.getOwnPropertyDescriptor(hk, mk))
          }))
        }
        return kk
      }

      function hk(kk, mk, Gk, Qk, hk, ck, xk) {
        try {
          var Hk = kk[ck](xk),
            Jk = Hk.value
        } catch (kk) {
          return void Gk(kk)
        }
        Hk.done ? mk(Jk) : Promise.resolve(Jk).then(Qk, hk)
      }

      function ck(kk) {
        return function() {
          var mk = this,
            Gk = arguments;
          return new Promise((function(Qk, ck) {
            var xk = kk.apply(mk, Gk);

            function Hk(kk) {
              hk(xk, Qk, ck, Hk, Jk, "next", kk)
            }

            function Jk(kk) {
              hk(xk, Qk, ck, Hk, Jk, "throw", kk)
            }
            Hk(void 0)
          }))
        }
      }
      const xk = ["type"];
      var Hk = function(kk) {
          return kk[kk.DomContentLoaded = 0] = "DomContentLoaded", kk[kk.Load = 1] = "Load", kk[kk.FullSnapshot = 2] = "FullSnapshot", kk[kk.IncrementalSnapshot = 3] = "IncrementalSnapshot", kk[kk.Meta = 4] = "Meta", kk[kk.Custom = 5] = "Custom", kk[kk.Plugin = 6] = "Plugin", kk
        }({}),
        Jk = function(kk) {
          return kk[kk.Mutation = 0] = "Mutation", kk[kk.MouseMove = 1] = "MouseMove", kk[kk.MouseInteraction = 2] = "MouseInteraction", kk[kk.Scroll = 3] = "Scroll", kk[kk.ViewportResize = 4] = "ViewportResize", kk[kk.Input = 5] = "Input", kk[kk.TouchMove = 6] = "TouchMove", kk[kk.MediaInteraction = 7] = "MediaInteraction", kk[kk.StyleSheetRule = 8] = "StyleSheetRule", kk[kk.CanvasMutation = 9] = "CanvasMutation", kk[kk.Font = 10] = "Font", kk[kk.Log = 11] = "Log", kk[kk.Drag = 12] = "Drag", kk[kk.StyleDeclaration = 13] = "StyleDeclaration", kk[kk.Selection = 14] = "Selection", kk[kk.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", kk[kk.CustomElement = 16] = "CustomElement", kk
        }({}),
        dk = function(kk) {
          return kk[kk.MouseUp = 0] = "MouseUp", kk[kk.MouseDown = 1] = "MouseDown", kk[kk.Click = 2] = "Click", kk[kk.ContextMenu = 3] = "ContextMenu", kk[kk.DblClick = 4] = "DblClick", kk[kk.Focus = 5] = "Focus", kk[kk.Blur = 6] = "Blur", kk[kk.TouchStart = 7] = "TouchStart", kk[kk.TouchMove_Departed = 8] = "TouchMove_Departed", kk[kk.TouchEnd = 9] = "TouchEnd", kk[kk.TouchCancel = 10] = "TouchCancel", kk
        }({}),
        Zk = function(kk) {
          return kk[kk.Mouse = 0] = "Mouse", kk[kk.Pen = 1] = "Pen", kk[kk.Touch = 2] = "Touch", kk
        }({}),
        jk = function(kk) {
          return kk[kk["2D"] = 0] = "2D", kk[kk.WebGL = 1] = "WebGL", kk[kk.WebGL2 = 2] = "WebGL2", kk
        }({}),
        Mk = function(kk) {
          return kk[kk.Play = 0] = "Play", kk[kk.Pause = 1] = "Pause", kk[kk.Seeked = 2] = "Seeked", kk[kk.VolumeChange = 3] = "VolumeChange", kk[kk.RateChange = 4] = "RateChange", kk
        }({}),
        nk = function(kk) {
          return kk[kk.Document = 0] = "Document", kk[kk.DocumentType = 1] = "DocumentType", kk[kk.Element = 2] = "Element", kk[kk.Text = 3] = "Text", kk[kk.CDATA = 4] = "CDATA", kk[kk.Comment = 5] = "Comment", kk
        }({});

      function ek(kk, mk) {
        return -1 !== kk.indexOf(mk)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var Xk = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${Xk.source}`, "i"), new RegExp(Xk.source, "gi"), "0".repeat(32), "0".repeat(16);
      var Uk = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        gk = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        lk = {};

      function pk(kk) {
        if (lk[kk]) return lk[kk];
        const mk = function(kk) {
            var mk, Gk;
            const Qk = null === (mk = globalThis) || void 0 === mk || null === (mk = mk.Zone) || void 0 === mk || null === (Gk = mk.__symbol__) || void 0 === Gk ? void 0 : Gk.call(mk, kk);
            return Qk && globalThis[Qk] ? globalThis[Qk] : void 0
          }(kk) || globalThis[kk],
          Gk = mk.prototype,
          Qk = kk in Uk ? Uk[kk] : void 0,
          hk = Boolean(Qk && Qk.every((kk => {
            var mk;
            return Boolean(null === (mk = Object.getOwnPropertyDescriptor(Gk, kk)) || void 0 === mk || null === (mk = mk.get) || void 0 === mk ? void 0 : mk.toString().includes("[native code]"))
          }))),
          ck = kk in gk ? gk[kk] : void 0,
          xk = Boolean(ck && ck.every((kk => {
            var mk;
            return "function" == typeof Gk[kk] && (null === (mk = Gk[kk]) || void 0 === mk ? void 0 : mk.toString().includes("[native code]"))
          })));
        if (hk && xk) return lk[kk] = mk.prototype, mk.prototype;
        const Hk = document.createElement("iframe");
        Hk.style.display = "none";
        let Jk = !1;
        try {
          document.body.appendChild(Hk);
          const Qk = Hk.contentWindow;
          if (!Qk) return mk.prototype;
          const hk = Qk[kk].prototype;
          return hk ? (ek(dk = navigator.userAgent, "AppleWebKit") && !ek(dk, "Chrome") && (Hk.classList.add("rr-block", "ph-no-capture"), Hk.setAttribute("__rrwebUntaintedPrototype", kk), Jk = !0), lk[kk] = hk) : Gk
        } catch (kk) {
          return Gk
        } finally {
          !Jk && Hk.parentNode && document.body.removeChild(Hk)
        }
        var dk
      }
      var qk = Object.create(null);

      function Ck(kk, mk, Gk) {
        var Qk;
        const hk = qk[kk],
          ck = hk[Gk];
        if (ck) return ck.call(mk);
        const xk = pk(kk),
          Hk = null === (Qk = Object.getOwnPropertyDescriptor(xk, Gk)) || void 0 === Qk ? void 0 : Qk.get;
        return Hk ? (hk[Gk] = Hk, Hk.call(mk)) : mk[Gk]
      }
      qk.Node = Object.create(null), qk.ShadowRoot = Object.create(null), qk.MutationObserver = Object.create(null), qk.Element = Object.create(null);
      var Rk, Pk = {};

      function Lk(kk, mk, Gk) {
        const Qk = `${kk}.${String(Gk)}`;
        if (Pk[Qk]) return Pk[Qk].bind(mk);
        const hk = pk(kk)[Gk];
        return "function" != typeof hk ? mk[Gk] : (Pk[Qk] = hk, hk.bind(mk))
      }

      function ik() {
        return pk("MutationObserver").constructor
      }

      function Ik(kk, mk, Gk) {
        try {
          if (!(mk in kk)) return () => {};
          const Qk = kk[mk],
            hk = {
              next: Qk
            },
            ck = Gk((function() {
              for (var kk = arguments.length, mk = new Array(kk), Gk = 0; Gk < kk; Gk++) mk[Gk] = arguments[Gk];
              return hk.next.apply(this, mk)
            }));
          return "function" == typeof ck && (ck.prototype = ck.prototype || {}, Object.defineProperties(ck, {
            __rrweb_original__: {
              enumerable: !1,
              value: Qk
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: hk
            }
          })), kk[mk] = ck, () => {
            if (kk[mk] === ck) return void(kk[mk] = hk.next);
            const Gk = kk => {
              var mk;
              return "function" == typeof kk ? null !== (mk = kk.__rrweb_layer__) && void 0 !== mk ? mk : kk.__posthog_layer__ : void 0
            };
            let Qk = kk[mk],
              xk = Gk(Qk);
            for (; xk;) {
              if (xk.next === ck) return void(xk.next = hk.next);
              Qk = xk.next, xk = Gk(Qk)
            }
          }
        } catch (kk) {
          return () => {}
        }
      }
      var Tk = {
        childNodes: kk => Ck("Node", kk, "childNodes"),
        parentNode: kk => Ck("Node", kk, "parentNode"),
        parentElement: kk => Ck("Node", kk, "parentElement"),
        textContent: kk => Ck("Node", kk, "textContent"),
        isConnected(kk) {
          if (void 0 === Rk) {
            var mk;
            const kk = null === (mk = Object.getOwnPropertyDescriptor(pk("Node"), "isConnected")) || void 0 === mk ? void 0 : mk.get;
            Rk = (null == kk ? void 0 : kk.toString().includes("[native code]")) ? kk : null
          }
          return null == Rk ? void 0 : Rk.call(kk)
        },
        contains: (kk, mk) => Lk("Node", kk, "contains")(mk),
        getRootNode: kk => Lk("Node", kk, "getRootNode")(),
        host: kk => kk && "host" in kk ? Ck("ShadowRoot", kk, "host") : null,
        styleSheets: kk => kk.styleSheets,
        shadowRoot: kk => kk && "shadowRoot" in kk ? Ck("Element", kk, "shadowRoot") : null,
        querySelector: (kk, mk) => Lk("Element", kk, "querySelector")(mk),
        querySelectorAll: (kk, mk) => Lk("Element", kk, "querySelectorAll")(mk),
        mutationObserver: ik,
        patch: Ik
      };

      function vk() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (kk) {}
        return Date.now()
      }
      var Sk = 0,
        uk = 0;

      function Dk() {
        Sk += 1
      }

      function ak() {
        return Sk
      }

      function wk(kk, mk) {
        return (mk !== Sk || kk > 6e4) && (uk += 1, !0)
      }
      var Ek = 0,
        Yk = 0,
        Ok = 0,
        Kk = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        bk = null,
        tk = null,
        Bk = [],
        Nk = 0,
        Wk = 0,
        Vk = {
          slowestBatchMs: 0
        },
        zk = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function Ak(kk) {
        var mk;
        (Ek += 1) > 1 || (Kk = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, Bk = [], Nk = 0, tk = (mk = kk) && mk > 0 ? mk : null, Yk = vk(), Ok = Sk)
      }

      function yk() {
        return 0 === Ek ? bk || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (Ek -= 1) > 0 ? Kk : (Kk.durationMs = vk() - Yk, Kk.deferredStylesheetCount = Nk, zk.deferredCount += Nk, tk = null, wk(Kk.durationMs, Ok) ? Kk : bk = Kk)
      }

      function Fk(kk, mk, Gk) {
        let Qk = kk.length;
        if (Gk >= 32) return Qk;
        for (let hk = 0; kk.length > hk; hk++) {
          const ck = kk[hk];
          try {
            const kk = ck.cssRules;
            if (kk && kk.length) Qk += Fk(kk, mk, Gk + 1);
            else if (mk && ck.styleSheet) {
              const kk = ck.styleSheet;
              if (!mk.has(kk)) {
                mk.add(kk);
                const hk = kk.rules || kk.cssRules;
                hk && (Qk += Fk(hk, mk, Gk + 1))
              }
            }
          } catch (kk) {}
        }
        return Qk
      }

      function fk(kk) {
        if (0 === Ek) return;
        const mk = Fk(kk, null, 0);
        Kk.cssRuleCount += mk, Wk > 0 && (Kk.nonDeferrableCssRuleCount += mk)
      }

      function rk(kk) {
        Wk += 1;
        try {
          return kk()
        } finally {
          Wk -= 1
        }
      }

      function sk(kk) {
        Ek > 0 && (Kk.stylesheetMs += kk)
      }

      function km(kk) {
        if (0 === Ek || null === tk) return !1;
        const mk = Kk.cssRuleCount - Kk.nonDeferrableCssRuleCount;
        return mk >= tk || mk + function(kk) {
          try {
            const mk = kk && (kk.rules || kk.cssRules);
            if (!mk) return 0;
            const Gk = new WeakSet;
            return Gk.add(kk), Fk(mk, Gk, 0)
          } catch (kk) {
            return 0
          }
        }(kk) > tk
      }

      function mm() {
        const kk = Bk;
        return Bk = [], kk
      }

      function Gm() {
        zk.failedCount += 1
      }

      function Qm(kk) {
        kk > 0 && (zk.abandonedCount += kk)
      }

      function hm(kk) {
        return hm = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
          return typeof kk
        } : function(kk) {
          return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
        }, hm(kk)
      }

      function cm(kk, mk, Gk) {
        return (mk = function(kk) {
          var mk = function(kk) {
            if ("object" != hm(kk) || !kk) return kk;
            var mk = kk[Symbol.toPrimitive];
            if (void 0 !== mk) {
              var Gk = mk.call(kk, "string");
              if ("object" != hm(Gk)) return Gk;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(kk)
          }(kk);
          return "symbol" == hm(mk) ? mk : mk + ""
        }(mk)) in kk ? Object.defineProperty(kk, mk, {
          value: Gk,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : kk[mk] = Gk, kk
      }

      function xm(kk) {
        return kk.nodeType === kk.ELEMENT_NODE
      }

      function Hm(kk) {
        const mk = kk && "host" in kk && "mode" in kk && Tk.host(kk) || null;
        return Boolean(mk && "shadowRoot" in mk && Tk.shadowRoot(mk) === kk)
      }

      function Jm(kk) {
        return "[object ShadowRoot]" === {}.toString.call(kk)
      }

      function dm(kk) {
        return kk.includes(" background-clip: text;") && !kk.includes(" -webkit-background-clip: text;") && (kk = kk.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), kk
      }

      function Zm(kk) {
        const {
          cssText: mk
        } = kk;
        if (3 > mk.split('"').length) return mk;
        const Gk = ["@import", `url(${JSON.stringify(kk.href)})`];
        return "" === kk.layerName ? Gk.push("layer") : kk.layerName && Gk.push(`layer(${kk.layerName})`), kk.supportsText && Gk.push(`supports(${kk.supportsText})`), kk.media.length && Gk.push(kk.media.mediaText), Gk.join(" ") + ";"
      }
      var jm = 0;

      function Mm(kk) {
        const mk = 0 === jm,
          Gk = mk ? vk() : 0;
        jm += 1;
        try {
          const mk = kk.rules || kk.cssRules;
          if (!mk) return null;
          fk(mk);
          let Gk = kk.href;
          return !Gk && kk.ownerNode && (Gk = kk.ownerNode.baseURI), dm(Array.from(mk, (kk => nm(kk, Gk))).join(""))
        } catch (kk) {
          return null
        } finally {
          jm -= 1, mk && sk(vk() - Gk)
        }
      }

      function nm(kk, mk) {
        if (Xm(kk)) {
          let mk;
          try {
            mk = Mm(kk.styleSheet) || Zm(kk)
          } catch (Gk) {
            mk = kk.cssText
          }
          try {
            var Gk;
            if (mk && (null === (Gk = kk.styleSheet) || void 0 === Gk ? void 0 : Gk.href)) return um(mk, kk.styleSheet.href)
          } catch (kk) {}
          return mk
        } {
          let Gk = kk.cssText;
          return Um(kk) && kk.selectorText.includes(":") && (Gk = em(Gk)), mk ? um(Gk, mk) : Gk
        }
      }

      function em(kk) {
        return kk.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function Xm(kk) {
        return "styleSheet" in kk
      }

      function Um(kk) {
        return "selectorText" in kk
      }
      var gm = /^-?[A-Za-z_][\w-]*$/,
        lm = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
      var pm = class {
        constructor() {
          cm(this, "idNodeMap", new Map), cm(this, "nodeMetaMap", new WeakMap)
        }
        getId(kk) {
          var mk, Gk;
          return kk && null !== (mk = null === (Gk = this.getMeta(kk)) || void 0 === Gk ? void 0 : Gk.id) && void 0 !== mk ? mk : -1
        }
        hK(kk) {
          return this.idNodeMap.get(kk) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(kk) {
          return this.nodeMetaMap.get(kk) || null
        }
        removeNodeFromMap(kk) {
          const mk = this.getId(kk);
          if (this.idNodeMap.delete(mk), kk.childNodes && kk.childNodes.forEach((kk => this.removeNodeFromMap(kk))), xm(kk)) {
            const mk = Tk.shadowRoot(kk);
            mk && this.removeNodeFromMap(mk), "IFRAME" === kk.nodeName && kk.contentDocument && this.removeNodeFromMap(kk.contentDocument)
          }
        }
        has(kk) {
          return this.idNodeMap.has(kk)
        }
        hasNode(kk) {
          return this.nodeMetaMap.has(kk)
        }
        add(kk, mk) {
          this.idNodeMap.set(mk.id, kk), this.nodeMetaMap.set(kk, mk)
        }
        replace(kk, mk) {
          const Gk = this.hK(kk);
          if (Gk) {
            const kk = this.nodeMetaMap.get(Gk);
            kk && this.nodeMetaMap.set(mk, kk)
          }
          this.idNodeMap.set(kk, mk)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function qm(kk) {
        let {
          element: mk,
          maskInputOptions: Gk,
          tagName: Qk,
          type: hk,
          value: ck,
          maskInputFn: xk
        } = kk, Hk = ck || "";
        const Jk = hk && Cm(hk);
        return (Gk[Qk.toLowerCase()] || Jk && Gk[Jk]) && (Hk = xk ? xk(Hk, mk) : "*".repeat(Hk.length)), Hk
      }

      function Cm(kk) {
        return kk.toLowerCase()
      }
      var om = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function Rm(kk) {
        let {
          element: mk,
          name: Gk,
          value: Qk,
          maskAllElementAttributes: hk,
          maskAttributeFn: ck,
          isGenerated: xk = !1
        } = kk;
        return Qk ? hk ? xk && om.has(Cm(Gk)) ? Qk : "*".repeat(Qk.length) : ck ? ck(Gk, Qk, mk) : Qk : Qk
      }
      var Pm = "__rrweb_original__";

      function Lm(kk) {
        try {
          const mk = kk.type;
          return kk.hasAttribute("data-rr-is-password") ? "password" : mk ? Cm(mk) : null
        } catch (kk) {
          return null
        }
      }
      var im = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        Im = /^(?:[a-z+]+:)?\/\//i,
        Tm = /^www\..*/i,
        Sm = /^(data:)([^,]*),(.*)/i;

      function um(kk, mk) {
        return (kk || "").replace(im, ((kk, Gk, Qk, hk, ck, xk) => {
          const Hk = Qk || ck || xk,
            Jk = Gk || hk || "";
          if (!Hk) return kk;
          if (Im.test(Hk) || Tm.test(Hk)) return `url(${Jk}${Hk}${Jk})`;
          if (Sm.test(Hk)) return `url(${Jk}${Hk}${Jk})`;
          if ("/" === Hk[0]) return `url(${Jk}${function(kk){let mk="";return mk=kk.indexOf("//")>-1?kk.split("/").slice(0,3).join("/"):kk.split("/")[0],mk=mk.split("?")[0],mk}(mk)+Hk}${Jk})`;
          const dk = mk.split("/"),
            Zk = Hk.split("/");
          dk.pop();
          for (const mk of Zk) "." !== mk && (".." === mk ? dk.pop() : dk.push(mk));
          return `url(${Jk}${dk.join("/")}${Jk})`
        }))
      }
      var Dm, am, wm = new Map,
        Em = 1,
        Ym = new RegExp("[^a-z0-9-_:]");

      function Om() {
        return Em++
      }
      var Km = !1,
        bm = /^[^ \t\n\r\u000c]+/,
        tm = /^[, \t\n\r\u000c]+/,
        Bm = new WeakMap;

      function Nm(kk, mk) {
        return mk && "" !== mk.trim() ? Wm(kk, mk) : mk
      }

      function Wm(kk, mk) {
        let Gk = Bm.get(kk);
        if (Gk || (Gk = kk.createElement("a"), Bm.set(kk, Gk)), mk) {
          if (mk.startsWith("blob:") || mk.startsWith("data:")) return mk
        } else mk = "";
        return Gk.setAttribute("href", mk), Gk.href
      }

      function Vm(kk, mk) {
        return (null == mk ? void 0 : mk.maxBase64ImageLength) ? function(kk, mk) {
          return mk && kk.length > mk ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : kk
        }(kk, mk.maxBase64ImageLength) : kk
      }

      function zm(kk, mk, Gk, Qk, hk, ck) {
        if (!Qk) return Qk;
        if ("src" === Gk || "href" === Gk && ("use" !== mk || "#" !== Qk[0])) {
          if ("link" === mk && hk) {
            var xk;
            const kk = null === (xk = hk.sheet) || void 0 === xk ? void 0 : xk.href;
            if (kk) return kk
          }
          const Gk = Nm(kk, Qk);
          if (Gk.startsWith("data:")) {
            if ("img" === mk && hk) {
              let kk = Gk;
              return ((null == ck ? void 0 : ck.type) || void 0 !== (null == ck ? void 0 : ck.quality)) && (kk = function(kk, mk, Gk, Qk) {
                if (1e5 > mk.length) return mk;
                if (!kk.complete || 0 === kk.naturalWidth) return mk;
                if (kk.naturalWidth > 4096 || kk.naturalHeight > 4096) return mk;
                const hk = wm.get(mk);
                if (hk && hk.type === Gk && hk.quality === Qk) return hk.result;
                try {
                  const hk = document.createElement("canvas");
                  hk.width = kk.naturalWidth, hk.height = kk.naturalHeight;
                  const ck = hk.getContext("2d");
                  if (!ck) return mk;
                  ck.drawImage(kk, 0, 0);
                  const xk = hk.toDataURL(Gk || "image/webp", null != Qk ? Qk : .4),
                    Hk = mk.length > xk.length ? xk : mk;
                  if (wm.size >= 10) {
                    const kk = wm.keys().next().value;
                    void 0 !== kk && wm.delete(kk)
                  }
                  return wm.set(mk, {
                    type: Gk,
                    quality: Qk,
                    result: Hk
                  }), Hk
                } catch (kk) {
                  return mk
                }
              }(hk, Gk, ck.type, ck.quality)), Vm(kk, ck)
            }
            if ("image" === mk) return Vm(Gk, ck)
          }
          return Gk
        }
        if ("xlink:href" === Gk && "#" !== Qk[0]) {
          const Gk = Nm(kk, Qk);
          return "image" === mk && Gk.startsWith("data:") ? Vm(Gk, ck) : Gk
        }
        return "background" !== Gk || "table" !== mk && "td" !== mk && "th" !== mk ? "srcset" === Gk ? function(kk, mk) {
          if ("" === mk.trim()) return mk;
          let Gk = 0;

          function Qk(kk) {
            let Qk;
            const hk = kk.exec(mk.substring(Gk));
            return hk ? (Qk = hk[0], Gk += Qk.length, Qk) : ""
          }
          const hk = [];
          for (; Qk(tm), mk.length > Gk;) {
            let ck = Qk(bm);
            if ("," === ck.slice(-1)) ck = Nm(kk, ck.substring(0, ck.length - 1)), hk.push(ck);
            else {
              let Qk = "";
              ck = Nm(kk, ck);
              let xk = !1;
              for (;;) {
                const kk = mk.charAt(Gk);
                if ("" === kk) {
                  hk.push((ck + Qk).trim());
                  break
                }
                if (xk) ")" === kk && (xk = !1);
                else {
                  if ("," === kk) {
                    Gk += 1, hk.push((ck + Qk).trim());
                    break
                  }
                  "(" === kk && (xk = !0)
                }
                Qk += kk, Gk += 1
              }
            }
          }
          return hk.join(", ")
        }(kk, Qk) : "style" === Gk ? um(Qk, Wm(kk)) : "object" === mk && "data" === Gk ? Nm(kk, Qk) : Qk : Nm(kk, Qk)
      }

      function Am(kk, mk, Gk) {
        return ("video" === kk || "audio" === kk) && "autoplay" === Cm(mk)
      }

      function ym(kk) {
        return "string" == typeof kk && Cm(kk).split(/\s+/).includes("stylesheet")
      }

      function Fm(kk, mk, Gk) {
        if (!kk) return !1;
        if (kk.nodeType !== kk.ELEMENT_NODE) return !!Gk && Fm(Tk.parentNode(kk), mk, Gk);
        for (let Qk = kk.classList.length; Qk--;)
          if (mk.test(kk.classList[Qk])) return !0;
        return !!Gk && Fm(Tk.parentNode(kk), mk, Gk)
      }

      function fm(kk, mk, Gk, Qk) {
        let hk;
        if (xm(kk)) {
          if (hk = kk, !Tk.childNodes(hk).length) return !1
        } else {
          if (null === Tk.parentElement(kk)) return !1;
          hk = Tk.parentElement(kk)
        }
        try {
          if ("string" == typeof mk) {
            if (Qk) {
              if (hk.closest(`.${mk}`)) return !0
            } else if (hk.classList.contains(mk)) return !0
          } else if (Fm(hk, mk, Qk)) return !0;
          if (Gk)
            if (Qk) {
              if (hk.closest(Gk)) return !0
            } else if (hk.matches(Gk)) return !0
        } catch (kk) {}
        return !1
      }

      function rm(kk, mk, Gk) {
        const Qk = kk.removeEventListener;
        "function" == typeof Qk && Qk.call(kk, mk, Gk)
      }
      var sm = new Map;

      function kG(kk, mk) {
        return Array.from(kk.styleSheets).find((kk => kk.href === mk))
      }

      function mG(kk) {
        return null == kk ? "" : kk.toLowerCase()
      }
      var GG = !1,
        QG = !1;

      function hG(kk, mk) {
        const {
          doc: Gk,
          mirror: Qk,
          blockClass: hk,
          blockSelector: ck,
          maskTextClass: xk,
          maskTextSelector: Hk,
          skipChild: Jk = !1,
          inlineStylesheet: dk = !0,
          maskInputOptions: Zk = {},
          maskTextFn: jk,
          maskInputFn: Mk,
          maskAllElementAttributes: ek = !1,
          maskAttributeFn: Xk,
          slimDOMOptions: Uk,
          dataURLOptions: gk = {},
          inlineImages: lk = !1,
          recordCanvas: pk = !1,
          canvasMaskingConfigured: qk,
          onSerialize: Ck,
          onIframeLoad: Rk,
          iframeLoadTimeout: Pk = 5e3,
          onIframeListenerRegistered: Lk,
          onStylesheetLoad: ik,
          stylesheetLoadTimeout: Ik = 5e3,
          keepIframeSrcFn: vk = () => !1,
          newlyAddedElement: Sk = !1,
          depth: uk = 0,
          maxDepth: Dk = 50
        } = mk;
        let {
          needsMask: ak
        } = mk, {
          preserveWhiteSpace: wk = !0
        } = mk;
        if (uk >= Dk) return QG = !0, GG || (GG = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${Dk}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        ak || (ak = fm(kk, xk, Hk, void 0 === ak)), Ek > 0 && (Kk.nodeCount += 1);
        const Yk = function(kk, mk) {
          const {
            doc: Gk,
            mirror: Qk,
            blockClass: hk,
            blockSelector: ck,
            needsMask: xk,
            inlineStylesheet: Hk,
            maskInputOptions: Jk = {},
            maskTextFn: dk,
            maskInputFn: Zk,
            maskAllElementAttributes: jk = !1,
            maskAttributeFn: Mk,
            dataURLOptions: ek = {},
            inlineImages: Xk,
            recordCanvas: Uk,
            canvasMaskingConfigured: gk,
            keepIframeSrcFn: lk,
            newlyAddedElement: pk = !1
          } = mk, qk = function(kk, mk) {
            if (!mk.hasNode(kk)) return;
            const Gk = mk.getId(kk);
            return 1 === Gk ? void 0 : Gk
          }(Gk, Qk);
          switch (kk.nodeType) {
            case kk.DOCUMENT_NODE:
              return "CSS1Compat" !== kk.compatMode ? {
                type: nk.Document,
                childNodes: [],
                compatMode: kk.compatMode
              } : {
                type: nk.Document,
                childNodes: []
              };
            case kk.DOCUMENT_TYPE_NODE:
              return {
                type: nk.DocumentType, name: kk.name, publicId: kk.publicId, systemId: kk.systemId, rootId: qk
              };
            case kk.ELEMENT_NODE:
              return function(kk, mk) {
                const {
                  doc: Gk,
                  blockClass: Qk,
                  blockSelector: hk,
                  inlineStylesheet: ck,
                  maskInputOptions: xk = {},
                  maskInputFn: Hk,
                  maskAllElementAttributes: Jk = !1,
                  maskAttributeFn: dk,
                  dataURLOptions: Zk = {},
                  inlineImages: jk,
                  recordCanvas: Mk,
                  canvasMaskingConfigured: ek,
                  keepIframeSrcFn: Xk,
                  newlyAddedElement: Uk = !1,
                  rootId: gk
                } = mk, lk = function(kk, mk, Gk) {
                  try {
                    if ("string" == typeof mk) {
                      if (kk.classList.contains(mk)) return !0
                    } else
                      for (let Gk = kk.classList.length; Gk--;)
                        if (mk.test(kk.classList[Gk])) return !0;
                    if (Gk) return kk.matches(Gk)
                  } catch (kk) {}
                  return !1
                }(kk, Qk, hk), pk = function(kk) {
                  if (kk instanceof HTMLFormElement) return "form";
                  const mk = Cm(kk.tagName);
                  return Ym.test(mk) ? "div" : mk
                }(kk), qk = new Set;
                let Ck = {};
                const Rk = kk.attributes.length;
                for (let nk = 0; Rk > nk; nk++) {
                  const mk = kk.attributes[nk];
                  Am(pk, mk.name) || (Ck[mk.name] = zm(Gk, pk, Cm(mk.name), mk.value, kk, Zk))
                }
                if ("link" === pk && ck && !lk && ym(Ck.rel)) {
                  let mk = kk.sheet;
                  if (!mk) {
                    const Qk = function(kk) {
                      return kk.href
                    }(kk);
                    Qk && (mk = kG(Gk, Qk), !mk && Qk.includes(".css")) && (mk = kG(Gk, window.location.origin + "/" + Qk.replace(window.location.href, "")))
                  }
                  let Qk = null;
                  mk && (km(mk) ? Ek > 0 && (Bk.push(kk), Nk += 1) : Qk = Mm(mk)), Qk && (delete Ck.rel, delete Ck.href, Ck._cssText = Qk)
                }
                var Pk;
                if ("style" === pk && kk.sheet && !(kk.innerText || Tk.textContent(kk) || "").trim().length) {
                  const mk = rk((() => Mm(kk.sheet)));
                  mk && (Ck._cssText = mk)
                }
                if ("input" === pk || "textarea" === pk || "select" === pk) {
                  const mk = kk.value,
                    Gk = kk.checked;
                  "radio" !== Ck.type && "checkbox" !== Ck.type && "submit" !== Ck.type && "button" !== Ck.type && mk ? Ck.value = qm({
                    element: kk,
                    type: Lm(kk),
                    tagName: pk,
                    value: mk,
                    maskInputOptions: xk,
                    maskInputFn: Hk
                  }) : Gk && (Ck.checked = Gk)
                }
                if ("option" === pk && (kk.selected && !xk.select ? Ck.selected = !0 : delete Ck.selected), "dialog" === pk && kk.open) {
                  try {
                    Ck.rr_open_mode = kk.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (kk) {
                    Ck.rr_open_mode = "modal", Ck.ph_rr_could_not_detect_modal = !0
                  }
                  qk.add("rr_open_mode")
                }
                if ("canvas" === pk && Mk && !(null == ek ? void 0 : ek())) try {
                  if ("2d" === kk.__context)(function(kk) {
                    const mk = kk.getContext("2d");
                    if (!mk) return !0;
                    for (let Gk = 0; kk.width > Gk; Gk += 50)
                      for (let Qk = 0; kk.height > Qk; Qk += 50) {
                        const hk = mk.getImageData,
                          ck = Pm in hk ? hk[Pm] : hk;
                        let xk;
                        try {
                          xk = ck.call(mk, Gk, Qk, Math.min(50, kk.width - Gk), Math.min(50, kk.height - Qk))
                        } catch (kk) {
                          return !1
                        }
                        if (new Uint32Array(xk.data.buffer).some((kk => 0 !== kk))) return !1
                      }
                    return !0
                  })(kk) || (Ck.rr_dataURL = kk.toDataURL(Zk.type, Zk.quality));
                  else if (!("__context" in kk)) {
                    const mk = kk.toDataURL(Zk.type, Zk.quality),
                      Qk = Gk.createElement("canvas");
                    Qk.width = kk.width, Qk.height = kk.height, mk !== Qk.toDataURL(Zk.type, Zk.quality) && (Ck.rr_dataURL = mk)
                  }
                } catch (kk) {
                  "SecurityError" === (null == (Pk = kk) ? void 0 : Pk.name) ? Km || (Km = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", Pk)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", Pk)
                }
                let Lk, ik = !1;
                if ("img" === pk && jk) {
                  Dm || (Dm = Gk.createElement("canvas"), am = Dm.getContext("2d"));
                  const mk = kk,
                    Qk = mk.currentSrc || mk.getAttribute("src") || "<unknown-src>",
                    hk = mk.crossOrigin,
                    ck = (mk, Gk) => ik ? Rm({
                      element: kk,
                      name: mk,
                      value: Gk,
                      maskAllElementAttributes: Jk,
                      maskAttributeFn: dk
                    }) : Gk,
                    xk = () => {
                      rm(mk, "load", xk);
                      try {
                        Dm.width = mk.naturalWidth, Dm.height = mk.naturalHeight, am.drawImage(mk, 0, 0);
                        const kk = Dm.toDataURL(Zk.type, Zk.quality);
                        Ck.rr_dataURL = ck("rr_dataURL", kk)
                      } catch (kk) {
                        if ("anonymous" !== mk.crossOrigin) return mk.crossOrigin = "anonymous", void(mk.complete && 0 !== mk.naturalWidth ? xk() : mk.addEventListener("load", xk));
                        console.warn(`Cannot inline img src=${Qk}! Error: ${kk}`)
                      }
                      "anonymous" === mk.crossOrigin && (hk ? Ck.crossOrigin = ck("crossOrigin", hk) : mk.removeAttribute("crossorigin"))
                    };
                  mk.complete && 0 !== mk.naturalWidth ? xk() : mk.addEventListener("load", xk)
                }
                if ("audio" === pk || "video" === pk) {
                  const mk = Ck;
                  mk.rr_mediaState = kk.paused ? "paused" : "played", qk.add("rr_mediaState"), mk.rr_mediaCurrentTime = kk.currentTime, mk.rr_mediaPlaybackRate = kk.playbackRate, mk.rr_mediaMuted = kk.muted, mk.rr_mediaLoop = kk.loop, mk.rr_mediaVolume = kk.volume
                }
                if (Uk || (kk.scrollLeft && (Ck.rr_scrollLeft = kk.scrollLeft), kk.scrollTop && (Ck.rr_scrollTop = kk.scrollTop)), lk) {
                  var Ik, vk, Sk;
                  const {
                    width: mk,
                    height: Qk,
                    left: hk,
                    top: ck
                  } = kk.getBoundingClientRect(), xk = null === (Ik = Gk.defaultView) || void 0 === Ik ? void 0 : Ik.getComputedStyle(kk);
                  Ck = {
                    class: Ck.class,
                    rr_width: `${mk}px`,
                    rr_height: `${Qk}px`,
                    rr_left: `${Math.floor(hk+((null===(vk=Gk.defaultView)||void 0===vk?void 0:vk.scrollX)||0))}px`,
                    rr_top: `${Math.floor(ck+((null===(Sk=Gk.defaultView)||void 0===Sk?void 0:Sk.scrollY)||0))}px`
                  }, qk.add("rr_width"), qk.add("rr_height"), qk.add("rr_left"), qk.add("rr_top"), xk && (Ck.rr_position = xk.position || "static", qk.add("rr_position"), xk.transform && "none" !== xk.transform && (Ck.rr_transform = xk.transform, qk.add("rr_transform")), xk.display && xk.display.startsWith("inline") && (Ck.rr_display = xk.display, qk.add("rr_display")))
                }
                if ("iframe" !== pk || Xk(Ck.src) || (kk.contentDocument || (Ck.rr_src = Ck.src), delete Ck.src), Jk || dk)
                  for (const [nk, Tk] of Object.entries(Ck)) "string" != typeof Tk && null !== Tk || (Ck[nk] = Rm({
                    element: kk,
                    name: nk,
                    value: Tk,
                    maskAllElementAttributes: Jk,
                    maskAttributeFn: dk,
                    isGenerated: qk.has(nk)
                  }));
                ik = !0;
                try {
                  customElements.get(pk) && (Lk = !0)
                } catch (kk) {}
                return {
                  type: nk.Element,
                  tagName: pk,
                  attributes: Ck,
                  childNodes: [],
                  isSVG: (uk = kk, Boolean("svg" === uk.tagName || uk.ownerSVGElement) || void 0),
                  needBlock: lk,
                  rootId: gk,
                  isCustom: Lk
                };
                var uk
              }(kk, {
                doc: Gk,
                blockClass: hk,
                blockSelector: ck,
                inlineStylesheet: Hk,
                maskInputOptions: Jk,
                maskInputFn: Zk,
                maskAllElementAttributes: jk,
                maskAttributeFn: Mk,
                dataURLOptions: ek,
                inlineImages: Xk,
                recordCanvas: Uk,
                canvasMaskingConfigured: gk,
                keepIframeSrcFn: lk,
                newlyAddedElement: pk,
                rootId: qk
              });
            case kk.TEXT_NODE:
              return function(kk, mk) {
                const {
                  needsMask: Gk,
                  maskTextFn: Qk,
                  rootId: hk
                } = mk, ck = Tk.parentNode(kk), xk = ck && ck.tagName;
                let Hk = Tk.textContent(kk);
                const Jk = "STYLE" === xk || void 0,
                  dk = "SCRIPT" === xk || void 0;
                if (Jk && Hk) {
                  try {
                    var Zk;
                    if (kk.nextSibling || kk.previousSibling);
                    else if (km(ck.sheet));
                    else if (null === (Zk = ck.sheet) || void 0 === Zk ? void 0 : Zk.cssRules) {
                      const kk = Mm(ck.sheet);
                      kk && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(kk) && (Hk = kk)
                    }
                  } catch (mk) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${mk}`, kk)
                  }
                  Hk = um(Hk, Wm(mk.doc))
                }
                return dk && (Hk = "SCRIPT_PLACEHOLDER"), !Jk && !dk && Hk && Gk && (Hk = Qk ? Qk(Hk, Tk.parentElement(kk)) : Hk.replace(/[\S]/g, "*")), {
                  type: nk.Text,
                  textContent: Hk || "",
                  isStyle: Jk,
                  rootId: hk
                }
              }(kk, {
                doc: Gk,
                needsMask: xk,
                maskTextFn: dk,
                rootId: qk
              });
            case kk.CDATA_SECTION_NODE:
              return {
                type: nk.CDATA, textContent: "", rootId: qk
              };
            case kk.COMMENT_NODE:
              return {
                type: nk.Comment, textContent: Tk.textContent(kk) || "", rootId: qk
              };
            default:
              return !1
          }
        }(kk, {
          doc: Gk,
          mirror: Qk,
          blockClass: hk,
          blockSelector: ck,
          needsMask: ak,
          inlineStylesheet: dk,
          maskInputOptions: Zk,
          maskTextFn: jk,
          maskInputFn: Mk,
          maskAllElementAttributes: ek,
          maskAttributeFn: Xk,
          dataURLOptions: gk,
          inlineImages: lk,
          recordCanvas: pk,
          canvasMaskingConfigured: qk,
          keepIframeSrcFn: vk,
          newlyAddedElement: Sk
        });
        if (!Yk) return console.warn(kk, "not serialized"), null;
        let Ok;
        Ok = Qk.hasNode(kk) ? Qk.getId(kk) : function(kk, mk) {
          if (mk.comment && kk.type === nk.Comment) return !0;
          if (kk.type === nk.Element) {
            if (mk.script && ("script" === kk.tagName || "link" === kk.tagName && ("preload" === kk.attributes.rel && "script" === kk.attributes.as || "modulepreload" === kk.attributes.rel) || "link" === kk.tagName && "prefetch" === kk.attributes.rel && "string" == typeof kk.attributes.href && "js" === function(kk) {
                var mk;
                let Gk;
                try {
                  Gk = new URL(kk, window.location.href)
                } catch (kk) {
                  return null
                }
                const Qk = Gk.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (mk = null == Qk ? void 0 : Qk[1]) && void 0 !== mk ? mk : null
              }(kk.attributes.href))) return !0;
            if (mk.headFavicon && ("link" === kk.tagName && "shortcut icon" === kk.attributes.rel || "meta" === kk.tagName && (mG(kk.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === mG(kk.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(mG(kk.attributes.rel))))) return !0;
            if ("meta" === kk.tagName) {
              if (mk.headMetaDescKeywords && mG(kk.attributes.name).match(/^description|keywords$/)) return !0;
              if (mk.headMetaSocial && (mG(kk.attributes.property).match(/^(og|twitter|fb):/) || mG(kk.attributes.name).match(/^(og|twitter):/) || "pinterest" === mG(kk.attributes.name))) return !0;
              if (mk.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(mG(kk.attributes.name))) return !0;
              if (mk.headMetaHttpEquiv && void 0 !== kk.attributes["http-equiv"]) return !0;
              if (mk.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(mG(kk.attributes.name)) || mG(kk.attributes.property).match(/^article:/) || mG(kk.attributes.property).match(/^product:/))) return !0;
              if (mk.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(mG(kk.attributes.name))) return !0
            }
          }
          return !1
        }(Yk, Uk) || !wk && Yk.type === nk.Text && !Yk.isStyle && !Yk.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : Om();
        const bk = Object.assign(Yk, {
          id: Ok
        });
        if (Qk.add(kk, bk), -2 === Ok) return null;
        Ck && Ck(kk);
        let tk = !Jk;
        if (bk.type === nk.Element) {
          tk = tk && !bk.needBlock, delete bk.needBlock;
          const mk = Tk.shadowRoot(kk);
          mk && Jm(mk) && (bk.isShadowHost = !0)
        }
        if ((bk.type === nk.Document || bk.type === nk.Element) && tk) {
          Uk.headWhitespace && bk.type === nk.Element && "head" === bk.tagName && (wk = !1);
          const mk = {
            doc: Gk,
            mirror: Qk,
            blockClass: hk,
            blockSelector: ck,
            needsMask: ak,
            maskTextClass: xk,
            maskTextSelector: Hk,
            skipChild: Jk,
            inlineStylesheet: dk,
            maskInputOptions: Zk,
            maskTextFn: jk,
            maskInputFn: Mk,
            maskAllElementAttributes: ek,
            maskAttributeFn: Xk,
            slimDOMOptions: Uk,
            dataURLOptions: gk,
            inlineImages: lk,
            recordCanvas: pk,
            canvasMaskingConfigured: qk,
            preserveWhiteSpace: wk,
            onSerialize: Ck,
            onIframeLoad: Rk,
            iframeLoadTimeout: Pk,
            onIframeListenerRegistered: Lk,
            onStylesheetLoad: ik,
            stylesheetLoadTimeout: Ik,
            keepIframeSrcFn: vk,
            depth: uk + 1,
            maxDepth: Dk
          };
          if (bk.type === nk.Element && "textarea" === bk.tagName && void 0 !== bk.attributes.value);
          else
            for (const Gk of Array.from(Tk.childNodes(kk))) {
              const kk = hG(Gk, mk);
              kk && bk.childNodes.push(kk)
            }
          let Sk = null;
          if (xm(kk) && (Sk = Tk.shadowRoot(kk)))
            for (const kk of Array.from(Tk.childNodes(Sk))) {
              const Gk = hG(kk, mk);
              Gk && (Jm(Sk) && (Gk.isShadow = !0), bk.childNodes.push(Gk))
            }
        }
        const Wk = Tk.parentNode(kk);
        if (Wk && Hm(Wk) && Jm(Wk) && (bk.isShadow = !0), bk.type === nk.Element && "iframe" === bk.tagName) {
          const mk = function(kk, mk, Gk) {
            const Qk = () => {},
              hk = kk.contentWindow;
            if (!hk) return Qk;
            let ck;
            try {
              ck = hk.document.readyState
            } catch (kk) {
              return Qk
            }
            const xk = () => mk();
            if ("complete" !== ck) {
              let Qk = !1,
                hk = null;
              const ck = () => {
                  Qk || (Qk = !0, null !== hk && (clearTimeout(hk), hk = null), rm(kk, "load", Hk), kk.addEventListener("load", xk), mk())
                },
                Hk = () => ck();
              return hk = setTimeout(ck, Gk), kk.addEventListener("load", Hk), () => {
                null !== hk && (clearTimeout(hk), hk = null), Qk ? rm(kk, "load", xk) : (Qk = !0, rm(kk, "load", Hk))
              }
            }
            const Hk = "about:blank";
            let Jk;
            try {
              Jk = hk.location.href
            } catch (kk) {
              return Qk
            }
            if (Jk !== Hk || kk.src === Hk || "" === kk.src) {
              const Gk = setTimeout(mk, 0);
              return kk.addEventListener("load", xk), () => {
                clearTimeout(Gk), rm(kk, "load", xk)
              }
            }
            return kk.addEventListener("load", xk), () => {
              rm(kk, "load", xk)
            }
          }(kk, (() => {
            const mk = kk.contentDocument;
            if (mk && Rk) {
              const Gk = hG(mk, {
                doc: mk,
                mirror: Qk,
                blockClass: hk,
                blockSelector: ck,
                needsMask: ak,
                maskTextClass: xk,
                maskTextSelector: Hk,
                skipChild: !1,
                inlineStylesheet: dk,
                maskInputOptions: Zk,
                maskTextFn: jk,
                maskInputFn: Mk,
                maskAllElementAttributes: ek,
                maskAttributeFn: Xk,
                slimDOMOptions: Uk,
                dataURLOptions: gk,
                inlineImages: lk,
                recordCanvas: pk,
                canvasMaskingConfigured: qk,
                preserveWhiteSpace: wk,
                onSerialize: Ck,
                onIframeLoad: Rk,
                iframeLoadTimeout: Pk,
                onIframeListenerRegistered: Lk,
                onStylesheetLoad: ik,
                stylesheetLoadTimeout: Ik,
                keepIframeSrcFn: vk,
                depth: uk + 1,
                maxDepth: Dk
              });
              Gk && Rk(kk, Gk)
            }
          }), Pk);
          null == Lk || Lk(kk, mk)
        }
        return bk.type === nk.Element && "link" === bk.tagName && ym(bk.attributes.rel) && function(mk, Jk, nk) {
          if (sm.has(mk)) return;
          let Lk;
          try {
            Lk = mk.sheet
          } catch (kk) {
            return
          }
          if (Lk) return;
          const Tk = new AbortController;
          let Sk = !1;
          const Ek = () => {
              if (!Sk) {
                Sk = !0;
                try {
                  (() => {
                    if (ik) {
                      const mk = hG(kk, {
                        doc: Gk,
                        mirror: Qk,
                        blockClass: hk,
                        blockSelector: ck,
                        needsMask: ak,
                        maskTextClass: xk,
                        maskTextSelector: Hk,
                        skipChild: !1,
                        inlineStylesheet: dk,
                        maskInputOptions: Zk,
                        maskTextFn: jk,
                        maskInputFn: Mk,
                        maskAllElementAttributes: ek,
                        maskAttributeFn: Xk,
                        slimDOMOptions: Uk,
                        dataURLOptions: gk,
                        inlineImages: lk,
                        recordCanvas: pk,
                        canvasMaskingConfigured: qk,
                        preserveWhiteSpace: wk,
                        onSerialize: Ck,
                        onIframeLoad: Rk,
                        iframeLoadTimeout: Pk,
                        onStylesheetLoad: ik,
                        stylesheetLoadTimeout: Ik,
                        keepIframeSrcFn: vk,
                        depth: uk,
                        maxDepth: Dk
                      });
                      mk && ik(kk, mk)
                    }
                  })()
                } finally {
                  sm.delete(mk), Tk.abort()
                }
              }
            },
            Yk = setTimeout(Ek, nk);
          Tk.signal.addEventListener("abort", (() => clearTimeout(Yk)), {
            once: !0
          }), mk.addEventListener("load", Ek, {
            signal: Tk.signal,
            once: !0
          }), sm.set(mk, Tk)
        }(kk, 0, Ik), bk
      }

      function cG(kk) {
        return !0 === kk || "all" === kk ? {
          script: !0,
          comment: !0,
          headFavicon: !0,
          headWhitespace: !0,
          headMetaSocial: !0,
          headMetaRobots: !0,
          headMetaHttpEquiv: !0,
          headMetaVerification: !0,
          headMetaAuthorship: "all" === kk,
          headMetaDescKeywords: "all" === kk,
          headTitleMutations: "all" === kk
        } : !1 === kk ? {} : kk
      }
      var xG = class kk {
        constructor() {
          cm(this, "parentElement", null), cm(this, "parentNode", null), cm(this, "ownerDocument", void 0), cm(this, "firstChild", null), cm(this, "lastChild", null), cm(this, "previousSibling", null), cm(this, "nextSibling", null), cm(this, "ELEMENT_NODE", 1), cm(this, "TEXT_NODE", 3), cm(this, "nodeType", void 0), cm(this, "nodeName", void 0), cm(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const kk = [];
          let mk = this.firstChild;
          for (; mk;) kk.push(mk), mk = mk.nextSibling;
          return kk
        }
        contains(mk) {
          if (!(mk instanceof kk)) return !1;
          if (mk.ownerDocument !== this.ownerDocument) return !1;
          if (mk === this) return !0;
          for (; mk.parentNode;) {
            if (mk.parentNode === this) return !0;
            mk = mk.parentNode
          }
          return !1
        }
        appendChild(kk) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(kk, mk) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(kk) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function HG(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const Qk = {
          capture: !0,
          passive: !0
        };
        return Gk.addEventListener(kk, mk, Qk), () => JG(Gk, kk, mk, Qk)
      }

      function JG(kk, mk, Gk, Qk) {
        dG((() => {
          const hk = kk.removeEventListener;
          "function" == typeof hk && (void 0 !== Qk ? hk.call(kk, mk, Gk, Qk) : hk.call(kk, mk, Gk))
        }))
      }

      function dG(kk) {
        try {
          kk()
        } catch (kk) {
          if (!(kk instanceof DOMException && "SecurityError" === kk.name)) throw kk
        }
      }

      function ZG(kk) {
        kk.forEach((kk => {
          if ("function" == typeof kk) try {
            kk()
          } catch (kk) {}
        }))
      }
      var jG = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        MG = {
          map: {},
          getId: () => (console.warn(jG), -1),
          hK: () => (console.warn(jG), null),
          removeNodeFromMap() {
            console.warn(jG)
          },
          has: () => (console.warn(jG), !1),
          reset() {
            console.warn(jG)
          }
        };

      function nG(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          Qk = null,
          hk = 0;
        return function() {
          for (var ck = arguments.length, xk = new Array(ck), Hk = 0; Hk < ck; Hk++) xk[Hk] = arguments[Hk];
          const Jk = Date.now();
          hk || !1 !== Gk.leading || (hk = Jk);
          const dk = mk - (Jk - hk),
            Zk = this;
          0 >= dk || dk > mk ? (Qk && (clearTimeout(Qk), Qk = null), hk = Jk, kk.apply(Zk, xk)) : Qk || !1 === Gk.trailing || (Qk = setTimeout((() => {
            hk = !1 === Gk.leading ? 0 : Date.now(), Qk = null, kk.apply(Zk, xk)
          }), dk))
        }
      }

      function eG(kk, mk, Gk, Qk) {
        let hk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const ck = hk.Object.getOwnPropertyDescriptor(kk, mk),
          xk = () => eG(kk, mk, ck || {}, !0);
        if (Qk) return hk.Object.defineProperty(kk, mk, Gk), xk;
        const Hk = function(kk) {
          let mk = "function" == typeof kk.setTimeout ? kk.setTimeout : void 0;
          try {
            var Gk, Qk;
            const hk = null === (Gk = kk.Zone) || void 0 === Gk || null === (Qk = Gk.__symbol__) || void 0 === Qk ? void 0 : Qk.call(Gk, "setTimeout"),
              ck = hk ? kk[hk] : void 0;
            "function" == typeof ck && (mk = ck)
          } catch (kk) {}
          if (!mk) return () => {};
          const hk = mk;
          return mk => {
            try {
              hk.call(kk, mk, 0)
            } catch (kk) {}
          }
        }(hk);
        return hk.Object.defineProperty(kk, mk, {
          set(kk) {
            if (Hk((() => {
                try {
                  Gk.set.call(this, kk)
                } catch (kk) {}
              })), ck && ck.set) {
              if (ck.get) try {
                ck.get.call(this)
              } catch (kk) {
                return
              }
              ck.set.call(this, kk)
            }
          }
        }), xk
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (MG = new Proxy(MG, {
        get: (kk, mk, Gk) => ("map" === mk && console.warn(jG), Reflect.get(kk, mk, Gk))
      }));
      var XG = Date.now;

      function UG(kk) {
        var mk, Gk, Qk, hk;
        const ck = kk.document;
        return {
          left: ck.scrollingElement ? ck.scrollingElement.scrollLeft : void 0 !== kk.pageXOffset ? kk.pageXOffset : ck.documentElement.scrollLeft || (null == ck ? void 0 : ck.body) && (null === (mk = Tk.parentElement(ck.body)) || void 0 === mk ? void 0 : mk.scrollLeft) || (null == ck || null === (Gk = ck.body) || void 0 === Gk ? void 0 : Gk.scrollLeft) || 0,
          top: ck.scrollingElement ? ck.scrollingElement.scrollTop : void 0 !== kk.pageYOffset ? kk.pageYOffset : (null == ck ? void 0 : ck.documentElement.scrollTop) || (null == ck ? void 0 : ck.body) && (null === (Qk = Tk.parentElement(ck.body)) || void 0 === Qk ? void 0 : Qk.scrollTop) || (null == ck || null === (hk = ck.body) || void 0 === hk ? void 0 : hk.scrollTop) || 0
        }
      }

      function gG() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function lG() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function pG(kk) {
        return kk ? kk.nodeType === kk.ELEMENT_NODE ? kk : Tk.parentElement(kk) : null
      }

      function qG(kk, mk, Gk, Qk) {
        if (!kk) return !1;
        const hk = pG(kk);
        if (!hk) return !1;
        try {
          if ("string" == typeof mk) {
            if (hk.classList.contains(mk)) return !0;
            if (Qk && null !== hk.closest("." + mk)) return !0
          } else if (Fm(hk, mk, Qk)) return !0
        } catch (kk) {}
        if (Gk) {
          if (hk.matches(Gk)) return !0;
          if (Qk && null !== hk.closest(Gk)) return !0
        }
        return !1
      }

      function CG(kk, mk, Gk) {
        return !("TITLE" !== kk.tagName || !Gk.headTitleMutations) || -2 === mk.getId(kk)
      }

      function oG(kk, mk) {
        if (Hm(kk)) return !1;
        const Gk = mk.getId(kk);
        if (!mk.has(Gk)) return !0;
        const Qk = Tk.parentNode(kk);
        return (!Qk || Qk.nodeType !== kk.DOCUMENT_NODE) && (!Qk || oG(Qk, mk))
      }

      function RG(kk) {
        return Boolean(kk.changedTouches)
      }

      function PG(kk, mk) {
        return Boolean("IFRAME" === kk.nodeName && mk.getMeta(kk))
      }

      function LG(kk, mk) {
        return Boolean("LINK" === kk.nodeName && kk.nodeType === kk.ELEMENT_NODE && kk.getAttribute && "stylesheet" === kk.getAttribute("rel") && mk.getMeta(kk))
      }

      function iG(kk) {
        return !!kk && (kk instanceof xG && "shadowRoot" in kk ? Boolean(kk.shadowRoot) : Boolean(Tk.shadowRoot(kk)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (XG = () => (new Date).getTime());
      var IG = class {
        constructor() {
          cm(this, "id", 1), cm(this, "styleIDMap", new WeakMap), cm(this, "idStyleMap", new Map)
        }
        getId(kk) {
          var mk;
          return null !== (mk = this.styleIDMap.get(kk)) && void 0 !== mk ? mk : -1
        }
        has(kk) {
          return this.styleIDMap.has(kk)
        }
        add(kk, mk) {
          if (this.has(kk)) return this.getId(kk);
          let Gk;
          return Gk = void 0 === mk ? this.id++ : mk, this.styleIDMap.set(kk, Gk), this.idStyleMap.set(Gk, kk), Gk
        }
        getStyle(kk) {
          return this.idStyleMap.get(kk) || null
        }
        reset() {
          this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
        }
        generateId() {
          return this.id++
        }
      };

      function TG(kk) {
        var mk;
        let Gk = null;
        return "getRootNode" in kk && (null === (mk = Tk.getRootNode(kk)) || void 0 === mk ? void 0 : mk.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && Tk.host(Tk.getRootNode(kk)) && (Gk = Tk.host(Tk.getRootNode(kk))), Gk
      }

      function vG(kk) {
        const mk = kk.ownerDocument;
        if (!mk) return !1;
        if (Tk.contains(mk, kk)) return !0;
        const Gk = Tk.isConnected(kk);
        return "boolean" == typeof Gk ? Gk : function(kk) {
          const mk = kk.ownerDocument;
          if (!mk) return !1;
          const Gk = function(kk) {
            let mk, Gk = kk;
            for (; mk = TG(Gk);) Gk = mk;
            return Gk
          }(kk);
          return Tk.contains(mk, Gk)
        }(kk)
      }

      function SG(kk) {
        return "__ln" in kk
      }
      var uG, DG = class {
          constructor() {
            cm(this, "length", 0), cm(this, "head", null), cm(this, "tail", null)
          }
          get(kk) {
            if (kk >= this.length) throw new Error("Position outside of list range");
            let mk = this.head;
            for (let Gk = 0; kk > Gk; Gk++) mk = (null == mk ? void 0 : mk.next) || null;
            return mk
          }
          addNode(kk) {
            const mk = {
              value: kk,
              previous: null,
              next: null
            };
            if (kk.__ln = mk, kk.previousSibling && SG(kk.previousSibling)) {
              const Gk = kk.previousSibling.__ln.next;
              mk.next = Gk, mk.previous = kk.previousSibling.__ln, kk.previousSibling.__ln.next = mk, Gk && (Gk.previous = mk)
            } else if (kk.nextSibling && SG(kk.nextSibling) && kk.nextSibling.__ln.previous) {
              const Gk = kk.nextSibling.__ln.previous;
              mk.previous = Gk, mk.next = kk.nextSibling.__ln, kk.nextSibling.__ln.previous = mk, Gk && (Gk.next = mk)
            } else this.head && (this.head.previous = mk), mk.next = this.head, this.head = mk;
            null === mk.next && (this.tail = mk), this.length++
          }
          removeNode(kk) {
            const mk = kk.__ln;
            this.head && (mk.previous ? (mk.previous.next = mk.next, mk.next ? mk.next.previous = mk.previous : this.tail = mk.previous) : (this.head = mk.next, this.head ? this.head.previous = null : this.tail = null), kk.__ln && delete kk.__ln, this.length--)
          }
        },
        aG = (kk, mk) => `${kk}@${mk}`,
        wG = class {
          constructor() {
            cm(this, "frozen", !1), cm(this, "locked", !1), cm(this, "texts", []), cm(this, "attributes", []), cm(this, "attributeMap", new WeakMap), cm(this, "generatedAttributes", new WeakMap), cm(this, "removes", []), cm(this, "mapRemoves", new Set), cm(this, "movedMap", {}), cm(this, "addedSet", new Set), cm(this, "movedSet", new Set), cm(this, "droppedSet", new Set), cm(this, "removesSubTreeCache", new Set), cm(this, "mutationCb", void 0), cm(this, "blockClass", void 0), cm(this, "blockSelector", void 0), cm(this, "maskTextClass", void 0), cm(this, "maskTextSelector", void 0), cm(this, "inlineStylesheet", void 0), cm(this, "maskInputOptions", void 0), cm(this, "maskTextFn", void 0), cm(this, "maskInputFn", void 0), cm(this, "maskAllElementAttributes", void 0), cm(this, "maskAttributeFn", void 0), cm(this, "keepIframeSrcFn", void 0), cm(this, "recordCanvas", void 0), cm(this, "canvasMaskingConfigured", void 0), cm(this, "inlineImages", void 0), cm(this, "slimDOMOptions", void 0), cm(this, "dataURLOptions", void 0), cm(this, "doc", void 0), cm(this, "mirror", void 0), cm(this, "iframeManager", void 0), cm(this, "stylesheetManager", void 0), cm(this, "shadowDomManager", void 0), cm(this, "canvasManager", void 0), cm(this, "processedNodeManager", void 0), cm(this, "unattachedDoc", void 0), cm(this, "canvasManagerReleased", !1), cm(this, "processMutations", (kk => {
              kk.forEach(this.processMutation), this.emit()
            })), cm(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const kk = vk(),
                mk = ak();
              try {
                this.processBufferedMutations()
              } finally {
                Gk = vk() - kk, Qk = mk, Ek > 0 || wk(Gk, null != Qk ? Qk : Sk) || Gk > Vk.slowestBatchMs && (Vk.slowestBatchMs = Gk)
              }
              var Gk, Qk
            })), cm(this, "processBufferedMutations", (() => {
              const kk = [],
                mk = new Set,
                Gk = new DG,
                Qk = kk => {
                  let mk = kk,
                    Gk = -2;
                  for (; - 2 === Gk;) mk = mk && mk.nextSibling, Gk = mk && this.mirror.getId(mk);
                  return Gk
                };
              let hk;
              const ck = ck => {
                var xk;
                const Hk = Tk.parentNode(ck);
                if (!Hk || !vG(ck) || "TEXTAREA" === Hk.tagName) return;
                if (this.isBlockedAtEmission(Hk)) return;
                const Jk = Hm(Hk) ? this.mirror.getId(TG(ck)) : this.mirror.getId(Hk),
                  dk = Qk(ck);
                if (-1 === Jk || -1 === dk) return Gk.addNode(ck);
                null !== (xk = hk) && void 0 !== xk || (hk = {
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
                  onSerialize: kk => {
                    PG(kk, this.mirror) && this.iframeManager.addIframe(kk), LG(kk, this.mirror) && this.stylesheetManager.trackLinkElement(kk), iG(kk) && !qG(kk, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(Tk.shadowRoot(kk), this.doc)
                  },
                  onIframeLoad: (kk, mk) => {
                    this.iframeManager.attachIframe(kk, mk), this.shadowDomManager.observeAttachShadow(kk)
                  },
                  onIframeListenerRegistered: (kk, mk) => {
                    this.iframeManager.registerLoadListenerDisposer(kk, mk)
                  },
                  onStylesheetLoad: (kk, mk) => {
                    this.stylesheetManager.attachLinkElement(kk, mk)
                  }
                });
                const Zk = hG(ck, hk);
                Zk && (kk.push({
                  parentId: Jk,
                  nextId: dk,
                  node: Zk
                }), mk.add(Zk.id))
              };
              for (const Jk of this.mapRemoves) this.mapRemoves.delete(Jk), this.mirror.removeNodeFromMap(Jk);
              for (const Jk of this.movedSet) YG(this.removesSubTreeCache, Jk) && !this.movedSet.has(Tk.parentNode(Jk)) || ck(Jk);
              for (const Jk of this.addedSet) OG(this.droppedSet, Jk) || YG(this.removesSubTreeCache, Jk) ? OG(this.movedSet, Jk) ? ck(Jk) : this.droppedSet.add(Jk) : ck(Jk);
              let xk = null;
              for (; Gk.length;) {
                let kk = null;
                if (xk) {
                  const mk = this.mirror.getId(Tk.parentNode(xk.value)),
                    Gk = Qk(xk.value); - 1 !== mk && -1 !== Gk && (kk = xk)
                }
                if (!kk) {
                  let mk = Gk.tail;
                  for (; mk;) {
                    const Gk = mk;
                    if (mk = mk.previous, Gk) {
                      const mk = this.mirror.getId(Tk.parentNode(Gk.value));
                      if (-1 === Qk(Gk.value)) continue;
                      if (-1 !== mk) {
                        kk = Gk;
                        break
                      } {
                        const mk = Tk.parentNode(Gk.value);
                        if (mk && mk.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const Qk = Tk.host(mk);
                          if (-1 !== this.mirror.getId(Qk)) {
                            kk = Gk;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!kk) {
                  for (; Gk.head;) Gk.removeNode(Gk.head.value);
                  break
                }
                xk = kk.previous, Gk.removeNode(kk.value), ck(kk.value)
              }
              const Hk = {
                texts: this.texts.filter((kk => !this.isBlockedAtEmission(kk.node))).map((kk => {
                  const mk = kk.node,
                    Gk = Tk.parentNode(mk);
                  return Gk && "TEXTAREA" === Gk.tagName && this.genTextAreaValueMutation(Gk), {
                    id: this.mirror.getId(mk),
                    value: kk.value
                  }
                })).filter((kk => !mk.has(kk.id))).filter((kk => this.mirror.has(kk.id))),
                attributes: this.attributes.filter((kk => !this.isBlockedAtEmission(kk.node))).map((kk => {
                  const {
                    attributes: mk
                  } = kk;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof mk.style) {
                    const Gk = JSON.stringify(kk.styleDiff),
                      Qk = JSON.stringify(kk._unchangedStyles);
                    mk.style.length > Gk.length && (Gk + Qk).split("var(").length === mk.style.split("var(").length && (mk.style = kk.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [Qk, hk] of Object.entries(mk))
                      if ("string" == typeof hk || null === hk) {
                        var Gk;
                        mk[Qk] = Rm({
                          element: kk.node,
                          name: Qk,
                          value: hk,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (Gk = this.generatedAttributes.get(kk.node)) || void 0 === Gk ? void 0 : Gk.has(Qk)
                        })
                      } return {
                    id: this.mirror.getId(kk.node),
                    attributes: mk
                  }
                })).filter((kk => !mk.has(kk.id))).filter((kk => this.mirror.has(kk.id))),
                removes: this.removes,
                adds: kk
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (Hk.texts.length || Hk.attributes.length || Hk.removes.length || Hk.adds.length) && this.mutationCb(Hk)
            })), cm(this, "bufferBelongsToIframe", (kk => this.doc === kk.contentDocument)), cm(this, "genTextAreaValueMutation", (kk => {
              let mk = this.attributeMap.get(kk);
              mk || (mk = {
                node: kk,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(mk), this.attributeMap.set(kk, mk));
              const Gk = Array.from(Tk.childNodes(kk), (kk => Tk.textContent(kk) || "")).join("");
              mk.attributes.value = qm({
                element: kk,
                maskInputOptions: this.maskInputOptions,
                tagName: kk.tagName,
                type: Lm(kk),
                value: Gk,
                maskInputFn: this.maskInputFn
              })
            })), cm(this, "processMutation", (kk => {
              if (!CG(kk.target, this.mirror, this.slimDOMOptions)) switch (kk.type) {
                case "characterData": {
                  const mk = Tk.textContent(kk.target);
                  qG(kk.target, this.blockClass, this.blockSelector, !1) || mk === kk.oldValue || this.texts.push({
                    value: fm(kk.target, this.maskTextClass, this.maskTextSelector, !0) && mk ? this.maskTextFn ? this.maskTextFn(mk, pG(kk.target)) : mk.replace(/[\S]/g, "*") : mk,
                    node: kk.target
                  });
                  break
                }
                case "attributes": {
                  var mk;
                  const Qk = kk.target,
                    hk = Cm(Qk.tagName),
                    ck = kk.attributeName,
                    xk = null !== (mk = kk.attributeNamespace) && void 0 !== mk ? mk : null;
                  let Hk = function(kk, mk, Gk) {
                      if (!Gk) return mk;
                      const Qk = kk.getAttributeNodeNS(Gk, mk);
                      if (Qk) return Qk.name;
                      if ("http://www.w3.org/1999/xlink" === Gk) return `xlink:${mk}`;
                      if ("http://www.w3.org/XML/1998/namespace" === Gk) return `xml:${mk}`;
                      if ("http://www.w3.org/2000/xmlns/" === Gk) return "xmlns" === mk ? mk : `xmlns:${mk}`;
                      const hk = kk.lookupPrefix(Gk);
                      return hk ? `${hk}:${mk}` : mk
                    }(Qk, ck, xk),
                    Jk = xk ? Qk.getAttributeNS(xk, ck) : kk.target.getAttribute(ck);
                  if ("value" === Hk) {
                    const kk = Qk,
                      mk = Lm(kk);
                    Jk = qm({
                      element: kk,
                      maskInputOptions: this.maskInputOptions,
                      tagName: Qk.tagName,
                      type: mk,
                      value: Jk,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (qG(kk.target, this.blockClass, this.blockSelector, !1) || Jk === kk.oldValue) return;
                  let dk = this.attributeMap.get(kk.target);
                  const Zk = "iframe" === hk && "src" === Hk;
                  if (Zk && !this.keepIframeSrcFn(Jk) && Qk.contentDocument) return;
                  if ("type" === Hk && "input" === hk && "password" === (kk.oldValue || "").toLowerCase() && Qk.setAttribute("data-rr-is-password", "true"), !Am(hk, Hk)) {
                    var Gk;
                    dk || (dk = {
                      node: kk.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(dk), this.attributeMap.set(kk.target, dk));
                    const mk = zm(this.doc, hk, Cm(Hk), Jk, Qk, this.dataURLOptions);
                    if (Zk && !this.keepIframeSrcFn(Jk) && (Hk = "rr_src"), dk.attributes[Hk] = mk, null === (Gk = this.generatedAttributes.get(kk.target)) || void 0 === Gk || Gk.delete(Hk), "style" === Hk) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (kk) {
                        this.unattachedDoc = this.doc
                      }
                      const mk = this.unattachedDoc.createElement("span"),
                        Gk = Qk.style;
                      kk.oldValue && (mk.style.cssText = kk.oldValue);
                      for (const kk of Array.from(Gk)) {
                        const Qk = Gk.getPropertyValue(kk),
                          hk = Gk.getPropertyPriority(kk);
                        Qk !== mk.style.getPropertyValue(kk) || hk !== mk.style.getPropertyPriority(kk) ? dk.styleDiff[kk] = "" === hk ? Qk : [Qk, hk] : dk._unchangedStyles[kk] = [Qk, hk]
                      }
                      for (const kk of Array.from(mk.style)) "" === Gk.getPropertyValue(kk) && (dk.styleDiff[kk] = !1)
                    } else if ("open" === Hk && "dialog" === hk) {
                      dk.attributes.rr_open_mode = Qk.matches("dialog:modal") ? "modal" : "non-modal";
                      let mk = this.generatedAttributes.get(kk.target);
                      mk || (mk = new Set, this.generatedAttributes.set(kk.target, mk)), mk.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (qG(kk.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === kk.target.tagName) return void this.genTextAreaValueMutation(kk.target);
                  kk.addedNodes.forEach((mk => this.genAdds(mk, kk.target))), kk.removedNodes.forEach((mk => {
                    const Gk = this.mirror.getId(mk),
                      Qk = Hm(kk.target) ? this.mirror.getId(Tk.host(kk.target)) : this.mirror.getId(kk.target);
                    qG(kk.target, this.blockClass, this.blockSelector, !1) || CG(mk, this.mirror, this.slimDOMOptions) || ! function(kk, mk) {
                      return -1 !== mk.getId(kk)
                    }(mk, this.mirror) || (this.addedSet.has(mk) ? (EG(this.addedSet, mk), this.droppedSet.add(mk)) : this.addedSet.has(kk.target) && -1 === Gk || oG(kk.target, this.mirror) || (this.movedSet.has(mk) && this.movedMap[aG(Gk, Qk)] ? EG(this.movedSet, mk) : (this.removes.push({
                      parentId: Qk,
                      id: Gk,
                      isShadow: !(!Hm(kk.target) || !Jm(kk.target)) || void 0
                    }), function(kk, mk) {
                      const Gk = [kk];
                      for (; Gk.length;) {
                        const kk = Gk.pop();
                        mk.has(kk) || (mk.add(kk), Tk.childNodes(kk).forEach((kk => Gk.push(kk))))
                      }
                    }(mk, this.removesSubTreeCache))), this.mapRemoves.add(mk))
                  }))
              }
            })), cm(this, "genAdds", ((kk, mk) => {
              if (!this.processedNodeManager.inOtherBuffer(kk, this)) {
                if (this.addedSet.has(kk)) return this.addedSet.delete(kk), void this.addedSet.add(kk);
                if (!this.movedSet.has(kk)) {
                  if (this.mirror.hasNode(kk)) {
                    if (CG(kk, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(kk);
                    let Gk = null;
                    mk && this.mirror.hasNode(mk) && (Gk = this.mirror.getId(mk)), Gk && -1 !== Gk && (this.movedMap[aG(this.mirror.getId(kk), Gk)] = !0)
                  } else this.addedSet.add(kk), this.droppedSet.delete(kk);
                  if (!qG(kk, this.blockClass, this.blockSelector, !1)) {
                    if (kk.nodeType === kk.TEXT_NODE) return;
                    const mk = Tk.childNodes(kk);
                    for (let kk = 0, Gk = mk.length; Gk > kk; kk++) {
                      const Gk = mk[kk];
                      Gk && this.genAdds(Gk)
                    }
                    if (iG(kk)) {
                      const mk = Tk.childNodes(Tk.shadowRoot(kk));
                      for (let Gk = 0, Qk = mk.length; Qk > Gk; Gk++) {
                        const Qk = mk[Gk];
                        Qk && (this.processedNodeManager.add(Qk, this), this.genAdds(Qk, kk))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(kk) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((mk => {
              this[mk] = kk[mk]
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
            for (const kk of this.mapRemoves) this.mapRemoves.delete(kk), this.mirror.removeNodeFromMap(kk)
          }
          isBlockedAtEmission(kk) {
            const mk = this.blockClass,
              Gk = mk && "string" != typeof mk && (mk.global || mk.sticky) ? new RegExp(mk) : null;
            for (; kk;) {
              if (Gk && (Gk.lastIndex = 0), qG(kk, Gk || mk, this.blockSelector, !0)) return !0;
              const Qk = "getRootNode" in kk ? Tk.getRootNode(kk) : null;
              kk = (null == Qk ? void 0 : Qk.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? Tk.host(Qk) : null
            }
            return !1
          }
        };

      function EG(kk, mk) {
        const Gk = [mk];
        for (; Gk.length;) {
          const mk = Gk.pop();
          if (kk.delete(mk), mk.nodeType === mk.TEXT_NODE) continue;
          const Qk = Tk.childNodes(mk);
          for (let kk = 0, hk = Qk.length; hk > kk; kk++) {
            const mk = Qk[kk];
            mk && Gk.push(mk)
          }
        }
      }

      function YG(kk, mk, Gk) {
        return 0 !== kk.size && function(kk, mk) {
          const Gk = Tk.parentNode(mk);
          return !!Gk && kk.has(Gk)
        }(kk, mk)
      }

      function OG(kk, mk) {
        if (0 === kk.size) return !1;
        let Gk = Tk.parentNode(mk);
        for (; Gk;) {
          if (kk.has(Gk)) return !0;
          Gk = Tk.parentNode(Gk)
        }
        return !1
      }
      var KG = function(kk) {
          let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return uG ? function() {
            try {
              return kk(...arguments)
            } catch (kk) {
              if (uG && !0 === uG(kk, mk)) return;
              throw kk
            }
          } : kk
        },
        bG = [];

      function tG(kk) {
        try {
          if ("composedPath" in kk) {
            const mk = kk.composedPath();
            if (mk.length) return mk[0]
          } else if ("path" in kk && kk.path.length) return kk.path[0]
        } catch (kk) {}
        return kk && kk.target
      }

      function BG(kk, mk) {
        const Gk = new wG;
        let Qk;
        Gk.init(kk);
        try {
          Qk = new(ik())(KG(Gk.processMutations.bind(Gk)));
          const hk = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return kk.attributeFilter && kk.attributeFilter.length > 0 && (hk.attributeFilter = kk.attributeFilter), Qk.observe(mk, hk), bG.push(Gk), {
            observer: Qk,
            buffer: Gk
          }
        } catch (kk) {
          try {
            null == Qk || Qk.disconnect(), Gk.destroy(), Gk.reset()
          } catch (kk) {}
          throw kk
        }
      }

      function NG(kk) {
        let {
          scrollCb: mk,
          doc: Gk,
          mirror: Qk,
          blockClass: hk,
          blockSelector: ck,
          sampling: xk
        } = kk;
        const Hk = new Map,
          Jk = kk => {
            const xk = tG(kk);
            if (!xk || qG(xk, hk, ck, !0)) return;
            const Jk = Qk.getId(xk);
            let dk, Zk;
            if (xk === Gk && Gk.defaultView) {
              const kk = UG(Gk.defaultView);
              dk = kk.left, Zk = kk.top
            } else dk = xk.scrollLeft, Zk = xk.scrollTop;
            const jk = `${dk},${Zk}`;
            Hk.get(Jk) !== jk && (Hk.set(Jk, jk), mk({
              id: Jk,
              x: dk,
              y: Zk
            }))
          },
          dk = [HG("scroll", KG(nG(KG((kk => Jk(kk))), xk.scroll || 100)), Gk)];
        return "onscrollend" in Gk && dk.push(HG("scrollend", KG(Jk), Gk)), () => dk.forEach((kk => kk()))
      }

      function WG(kk, mk) {
        for (let Gk = bG.length - 1; Gk >= 0; Gk--) {
          const Qk = bG[Gk];
          if (!Qk) continue;
          let hk = Qk.bufferBelongsToIframe(kk);
          !hk && mk && mk.has(Qk.bufferDoc()) && (hk = !0), hk && (Qk.reset(), bG.splice(Gk, 1))
        }
      }
      var VG = ["INPUT", "TEXTAREA", "SELECT"],
        zG = new WeakMap;

      function AG(kk) {
        return function kk(mk, Gk) {
          if (sG("CSSGroupingRule") && mk.parentRule instanceof CSSGroupingRule || sG("CSSMediaRule") && mk.parentRule instanceof CSSMediaRule || sG("CSSSupportsRule") && mk.parentRule instanceof CSSSupportsRule || sG("CSSConditionRule") && mk.parentRule instanceof CSSConditionRule) {
            const Qk = Array.from(mk.parentRule.cssRules).indexOf(mk);
            return Gk.unshift(Qk), kk(mk.parentRule, Gk)
          }
          if (mk.parentStyleSheet) {
            const kk = Array.from(mk.parentStyleSheet.cssRules).indexOf(mk);
            Gk.unshift(kk)
          }
          return Gk
        }(kk, [])
      }

      function yG(kk, mk, Gk) {
        let Qk, hk;
        return kk ? (kk.ownerNode ? Qk = mk.getId(kk.ownerNode) : hk = Gk.getId(kk), {
          styleId: hk,
          id: Qk
        }) : {}
      }

      function FG(kk, mk) {
        let {
          mirror: Gk,
          stylesheetManager: Qk
        } = kk;
        var hk, ck;
        let xk = null;
        xk = Gk.getId("#document" === mk.nodeName ? mk : Tk.host(mk));
        const Hk = "#document" === mk.nodeName ? null === (hk = mk.defaultView) || void 0 === hk ? void 0 : hk.Document : null === (ck = mk.ownerDocument) || void 0 === ck || null === (ck = ck.defaultView) || void 0 === ck ? void 0 : ck.ShadowRoot,
          Jk = (null == Hk ? void 0 : Hk.prototype) ? Object.getOwnPropertyDescriptor(null == Hk ? void 0 : Hk.prototype, "adoptedStyleSheets") : void 0;
        return null !== xk && -1 !== xk && Hk && Jk ? (Object.defineProperty(mk, "adoptedStyleSheets", {
          configurable: Jk.configurable,
          enumerable: Jk.enumerable,
          get() {
            var kk;
            return null === (kk = Jk.get) || void 0 === kk ? void 0 : kk.call(this)
          },
          set(kk) {
            let mk;
            try {
              var Gk;
              mk = null === (Gk = Jk.set) || void 0 === Gk ? void 0 : Gk.call(this, kk)
            } catch (kk) {
              if (kk && "object" == typeof kk && "NotAllowedError" === kk.name) return;
              throw kk
            }
            if (null !== xk && -1 !== xk) try {
              Qk.adoptStyleSheets(kk, xk)
            } catch (kk) {}
            return mk
          }
        }), KG((() => {
          Object.defineProperty(mk, "adoptedStyleSheets", {
            configurable: Jk.configurable,
            enumerable: Jk.enumerable,
            get: Jk.get,
            set: Jk.set
          })
        }))) : () => {}
      }
      var fG = new Set;

      function rG(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Gk = kk.doc.defaultView;
        if (!Gk) return () => {};
        let hk, ck;
        ! function(kk, mk) {
          const {
            mutationCb: Gk,
            mousemoveCb: Qk,
            mouseInteractionCb: hk,
            scrollCb: ck,
            viewportResizeCb: xk,
            inputCb: Hk,
            mediaInteractionCb: Jk,
            styleSheetRuleCb: dk,
            styleDeclarationCb: Zk,
            canvasMutationCb: jk,
            fontCb: Mk,
            selectionCb: nk,
            customElementCb: ek
          } = kk;
          kk.mutationCb = function() {
            mk.mutation && mk.mutation(...arguments), Gk(...arguments)
          }, kk.mousemoveCb = function() {
            mk.mousemove && mk.mousemove(...arguments), Qk(...arguments)
          }, kk.mouseInteractionCb = function() {
            mk.mouseInteraction && mk.mouseInteraction(...arguments), hk(...arguments)
          }, kk.scrollCb = function() {
            mk.scroll && mk.scroll(...arguments), ck(...arguments)
          }, kk.viewportResizeCb = function() {
            mk.viewportResize && mk.viewportResize(...arguments), xk(...arguments)
          }, kk.inputCb = function() {
            mk.input && mk.input(...arguments), Hk(...arguments)
          }, kk.mediaInteractionCb = function() {
            mk.mediaInteaction && mk.mediaInteaction(...arguments), Jk(...arguments)
          }, kk.styleSheetRuleCb = function() {
            mk.styleSheetRule && mk.styleSheetRule(...arguments), dk(...arguments)
          }, kk.styleDeclarationCb = function() {
            mk.styleDeclaration && mk.styleDeclaration(...arguments), Zk(...arguments)
          }, kk.canvasMutationCb = function() {
            mk.canvasMutation && mk.canvasMutation(...arguments), jk(...arguments)
          }, kk.fontCb = function() {
            mk.font && mk.font(...arguments), Mk(...arguments)
          }, kk.selectionCb = function() {
            mk.selection && mk.selection(...arguments), nk(...arguments)
          }, kk.customElementCb = function() {
            mk.customElement && mk.customElement(...arguments), ek(...arguments)
          }
        }(kk, mk);
        const xk = [],
          Hk = KG((() => {
            try {
              if (ck) try {
                ck.destroy(), ck.reset()
              } finally {
                const kk = bG.indexOf(ck); - 1 !== kk && bG.splice(kk, 1)
              }
              kk.shadowDomManager.resetForDoc(kk.doc), null == hk || hk.disconnect()
            } finally {
              ZG(xk)
            }
          })),
          jk = (kk, mk) => {
            const Gk = KG((() => {
              try {
                return mk()
              } catch (mk) {
                throw fG.add(kk), mk
              }
            }))();
            "function" == typeof Gk && xk.push(Gk)
          };
        try {
          if (kk.recordDOM && jk("mutation", (() => {
              const mk = BG(kk, kk.doc);
              hk = mk.observer, ck = mk.buffer
            })), jk("move", (() => function(kk) {
              let {
                mousemoveCb: mk,
                sampling: Gk,
                doc: Qk,
                mirror: hk
              } = kk;
              if (!1 === Gk.mousemove) return () => {};
              const ck = "number" == typeof Gk.mousemove ? Gk.mousemove : 50,
                xk = "number" == typeof Gk.mousemoveCallback ? Gk.mousemoveCallback : 500;
              let Hk, dk = [];
              const Zk = nG(KG((kk => {
                  const Gk = Date.now() - Hk;
                  mk(dk.map((kk => (kk.timeOffset -= Gk, kk))), kk), dk = [], Hk = null
                })), xk),
                jk = KG(nG(KG((kk => {
                  const mk = tG(kk),
                    {
                      clientX: Gk,
                      clientY: Qk
                    } = RG(kk) ? kk.changedTouches[0] : kk;
                  Hk || (Hk = XG()), dk.push({
                    x: Gk,
                    y: Qk,
                    id: hk.getId(mk),
                    timeOffset: XG() - Hk
                  }), Zk("undefined" != typeof DragEvent && kk instanceof DragEvent ? Jk.Drag : kk instanceof MouseEvent ? Jk.MouseMove : Jk.TouchMove)
                })), ck, {
                  trailing: !1
                })),
                Mk = [HG("mousemove", jk, Qk), HG("touchmove", jk, Qk), HG("drag", jk, Qk)];
              return KG((() => {
                Mk.forEach((kk => kk()))
              }))
            }(kk))), jk("mouseInteraction", (() => function(kk) {
              let {
                mouseInteractionCb: mk,
                doc: Gk,
                mirror: hk,
                blockClass: ck,
                blockSelector: xk,
                sampling: Hk
              } = kk;
              if (!1 === Hk.mouseInteraction) return () => {};
              const Jk = !0 === Hk.mouseInteraction || void 0 === Hk.mouseInteraction ? {} : Hk.mouseInteraction,
                jk = [];
              let Mk = null;
              return Object.keys(dk).filter((kk => Number.isNaN(Number(kk)) && !kk.endsWith("_Departed") && !1 !== Jk[kk])).forEach((kk => {
                let Hk = Cm(kk);
                const Jk = (kk => Gk => {
                  const Hk = tG(Gk);
                  if (qG(Hk, ck, xk, !0)) return;
                  let Jk = null,
                    jk = kk;
                  if ("pointerType" in Gk) {
                    switch (Gk.pointerType) {
                      case "mouse":
                        Jk = Zk.Mouse;
                        break;
                      case "touch":
                        Jk = Zk.Touch;
                        break;
                      case "pen":
                        Jk = Zk.Pen
                    }
                    Jk === Zk.Touch && (dk[kk] === dk.MouseDown ? jk = "TouchStart" : dk[kk] === dk.MouseUp && (jk = "TouchEnd"))
                  } else RG(Gk) && (Jk = Zk.Touch);
                  null !== Jk ? (Mk = Jk, (jk.startsWith("Touch") && Jk === Zk.Touch || jk.startsWith("Mouse") && Jk === Zk.Mouse) && (Jk = null)) : dk[kk] === dk.Click && (Jk = Mk, Mk = null);
                  const nk = RG(Gk) ? Gk.changedTouches[0] : Gk;
                  if (!nk) return;
                  const ek = hk.getId(Hk),
                    {
                      clientX: Xk,
                      clientY: Uk
                    } = nk;
                  KG(mk)(Qk({
                    type: dk[jk],
                    id: ek,
                    x: Xk,
                    y: Uk
                  }, null !== Jk && {
                    pointerType: Jk
                  }))
                })(kk);
                if (window.PointerEvent) switch (dk[kk]) {
                  case dk.MouseDown:
                  case dk.MouseUp:
                    Hk = Hk.replace("mouse", "pointer");
                    break;
                  case dk.TouchStart:
                  case dk.TouchEnd:
                    return
                }
                jk.push(HG(Hk, Jk, Gk))
              })), KG((() => {
                jk.forEach((kk => kk()))
              }))
            }(kk))), jk("scroll", (() => NG(kk))), jk("viewportResize", (() => function(kk, mk) {
              let {
                viewportResizeCb: Gk
              } = kk, {
                win: Qk
              } = mk, hk = -1, ck = -1;
              return HG("resize", KG(nG(KG((() => {
                const kk = gG(),
                  mk = lG();
                hk === kk && ck === mk || (Gk({
                  width: Number(mk),
                  height: Number(kk)
                }), hk = kk, ck = mk)
              })), 200)), Qk)
            }(kk, {
              win: Gk
            }))), jk("input", (() => function(kk) {
              let {
                inputCb: mk,
                doc: Gk,
                mirror: hk,
                blockClass: ck,
                blockSelector: xk,
                ignoreClass: Hk,
                ignoreSelector: Jk,
                maskInputOptions: dk,
                maskInputFn: Zk,
                sampling: jk,
                userTriggeredOnInput: Mk
              } = kk;

              function nk(kk) {
                let mk = tG(kk);
                const Qk = kk.isTrusted,
                  hk = Gk.defaultView;
                if (mk && hk && !(mk instanceof hk.HTMLElement)) return;
                const jk = mk && mk.tagName;
                if (mk && "OPTION" === jk && (mk = Tk.parentElement(mk)), !mk || !jk || 0 > VG.indexOf(jk) || qG(mk, ck, xk, !0)) return;
                if (mk.classList.contains(Hk) || Jk && mk.matches(Jk)) return;
                let nk = mk.value,
                  Xk = !1;
                const Uk = Lm(mk) || "";
                "radio" === Uk || "checkbox" === Uk ? Xk = mk.checked : (dk[jk.toLowerCase()] || dk[Uk]) && (nk = qm({
                  element: mk,
                  maskInputOptions: dk,
                  tagName: jk,
                  type: Uk,
                  value: nk,
                  maskInputFn: Zk
                })), ek(mk, Mk ? {
                  text: nk,
                  isChecked: Xk,
                  userTriggered: Qk
                } : {
                  text: nk,
                  isChecked: Xk
                });
                const gk = mk.name;
                "radio" === Uk && gk && Xk && Gk.querySelectorAll(`input[type="radio"][name="${gk}"]`).forEach((kk => {
                  if (kk !== mk) {
                    const mk = kk.value;
                    ek(kk, Mk ? {
                      text: mk,
                      isChecked: !Xk,
                      userTriggered: !1
                    } : {
                      text: mk,
                      isChecked: !Xk
                    })
                  }
                }))
              }

              function ek(kk, Gk) {
                const ck = zG.get(kk);
                if (!ck || ck.text !== Gk.text || ck.isChecked !== Gk.isChecked) {
                  zG.set(kk, Gk);
                  const ck = hk.getId(kk);
                  KG(mk)(Qk(Qk({}, Gk), {}, {
                    id: ck
                  }))
                }
              }
              const Xk = ("last" === jk.input ? ["change"] : ["input", "change"]).map((kk => HG(kk, KG(nk), Gk))),
                Uk = Gk.defaultView;
              if (!Uk) return () => {
                Xk.forEach((kk => kk()))
              };
              const gk = Uk.Object.getOwnPropertyDescriptor(Uk.HTMLInputElement.prototype, "value");
              return gk && gk.set && Xk.push(...[
                [Uk.HTMLInputElement.prototype, "value"],
                [Uk.HTMLInputElement.prototype, "checked"],
                [Uk.HTMLSelectElement.prototype, "value"],
                [Uk.HTMLTextAreaElement.prototype, "value"],
                [Uk.HTMLSelectElement.prototype, "selectedIndex"],
                [Uk.HTMLOptionElement.prototype, "selected"]
              ].map((kk => eG(kk[0], kk[1], {
                set() {
                  KG(nk)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, Uk)))), KG((() => {
                ZG(Xk)
              }))
            }(kk))), jk("mediaInteraction", (() => function(kk) {
              let {
                mediaInteractionCb: mk,
                blockClass: Gk,
                blockSelector: Qk,
                mirror: hk,
                sampling: ck,
                doc: xk
              } = kk;
              const Hk = KG((kk => nG(KG((ck => {
                  const xk = tG(ck);
                  if (!xk || qG(xk, Gk, Qk, !0)) return;
                  const {
                    currentTime: Hk,
                    volume: Jk,
                    muted: dk,
                    playbackRate: Zk,
                    loop: jk
                  } = xk;
                  mk({
                    type: kk,
                    id: hk.getId(xk),
                    currentTime: Hk,
                    volume: Jk,
                    muted: dk,
                    playbackRate: Zk,
                    loop: jk
                  })
                })), ck.media || 500))),
                Jk = [HG("play", Hk(Mk.Play), xk), HG("pause", Hk(Mk.Pause), xk), HG("seeked", Hk(Mk.Seeked), xk), HG("volumechange", Hk(Mk.VolumeChange), xk), HG("ratechange", Hk(Mk.RateChange), xk)];
              return KG((() => {
                Jk.forEach((kk => kk()))
              }))
            }(kk))), kk.recordDOM) {
            const mk = function(kk) {
              const mk = new Map,
                Gk = new Set;
              let Qk = !0;
              const hk = kk => {
                  if (Qk) try {
                    kk()
                  } catch (kk) {}
                },
                ck = kk => {
                  var Gk;
                  const Qk = mk.get(kk);
                  if (Qk) {
                    for (; null === (Gk = Qk[0]) || void 0 === Gk ? void 0 : Gk.ready;) {
                      const kk = Qk.shift();
                      (null == kk ? void 0 : kk.emit) && hk(kk.emit)
                    }
                    0 === Qk.length && mk.delete(kk)
                  }
                };
              return {
                queueMutation(kk, Gk) {
                  if (!kk) return void hk(Gk);
                  const Qk = mk.get(kk);
                  Qk ? (Qk.push({
                    emit: Gk,
                    ready: !0
                  }), ck(kk)) : hk(Gk)
                },
                queuePendingMutation(xk, Hk, Jk) {
                  if (!Qk) return () => {};
                  let dk = mk.get(xk);
                  dk || (dk = [], mk.set(xk, dk));
                  const Zk = {
                    emit: Hk,
                    ready: !1
                  };
                  dk.push(Zk);
                  let jk, Mk = !1,
                    nk = !1;
                  const ek = () => {
                    Mk || nk || (Mk = !0, void 0 !== jk && Gk.delete(jk), Zk.ready = !0, Zk.emit = void 0, ck(xk))
                  };
                  try {
                    jk = kk.setTimeout(ek, 5e3), Mk || nk ? kk.clearTimeout(jk) : Gk.add(jk)
                  } catch (kk) {
                    ek()
                  }
                  return mk => {
                    !nk && Qk && (nk = !0, void 0 !== jk && (kk.clearTimeout(jk), Gk.delete(jk)), Mk ? mk && hk(Jk) : (Zk.ready = !0, mk || (Zk.emit = void 0), ck(xk)))
                  }
                },
                reset() {
                  Qk = !1, Gk.forEach((mk => kk.clearTimeout(mk))), Gk.clear(), mk.clear()
                }
              }
            }(Gk);
            xk.push(mk.reset), jk("styleSheet", (() => function(kk, mk) {
              let {
                styleSheetRuleCb: Gk,
                mirror: Qk,
                stylesheetManager: hk
              } = kk, {
                win: ck,
                mutationQueue: xk
              } = mk;
              if (!ck.CSSStyleSheet || !ck.CSSStyleSheet.prototype) return () => {};
              const Hk = ck.CSSStyleSheet.prototype.insertRule;
              ck.CSSStyleSheet.prototype.insertRule = new Proxy(Hk, {
                apply: KG(((kk, mk, ck) => {
                  const [Hk] = ck, Jk = kk.apply(mk, ck);
                  hk.onCssomSheetMutation(mk);
                  const {
                    id: dk,
                    styleId: Zk
                  } = yG(mk, Qk, hk.styleMirror);
                  return (dk && -1 !== dk || Zk && -1 !== Zk) && xk.queueMutation(mk, (() => Gk({
                    id: dk,
                    styleId: Zk,
                    adds: [{
                      rule: Hk,
                      index: Jk
                    }]
                  }))), Jk
                }), "host")
              }), ck.CSSStyleSheet.prototype.addRule = function(kk, mk) {
                let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return ck.CSSStyleSheet.prototype.insertRule.apply(this, [`${kk} { ${mk} }`, Gk])
              };
              const Jk = ck.CSSStyleSheet.prototype.deleteRule;
              let dk, Zk;
              ck.CSSStyleSheet.prototype.deleteRule = new Proxy(Jk, {
                apply: KG(((kk, mk, ck) => {
                  const [Hk] = ck, Jk = kk.apply(mk, ck);
                  hk.onCssomSheetMutation(mk);
                  const {
                    id: dk,
                    styleId: Zk
                  } = yG(mk, Qk, hk.styleMirror);
                  return (dk && -1 !== dk || Zk && -1 !== Zk) && xk.queueMutation(mk, (() => Gk({
                    id: dk,
                    styleId: Zk,
                    removes: [{
                      index: Hk
                    }]
                  }))), Jk
                }), "host")
              }), ck.CSSStyleSheet.prototype.removeRule = function(kk) {
                return ck.CSSStyleSheet.prototype.deleteRule.apply(this, [kk])
              }, ck.CSSStyleSheet.prototype.replace && (dk = ck.CSSStyleSheet.prototype.replace, ck.CSSStyleSheet.prototype.replace = new Proxy(dk, {
                apply: KG(((kk, mk, ck) => {
                  const [Hk] = ck, Jk = kk.apply(mk, ck);
                  try {
                    const kk = null == Jk ? void 0 : Jk.then;
                    if (mk.ownerNode || !Jk || "function" != typeof kk) return Jk;
                    hk.onCssomSheetMutation(mk);
                    const {
                      id: ck,
                      styleId: dk
                    } = yG(mk, Qk, hk.styleMirror);
                    if (!(ck && -1 !== ck || dk && -1 !== dk)) return Jk;
                    const Zk = xk.queuePendingMutation(mk, (() => Gk({
                      id: ck,
                      styleId: dk,
                      replace: Hk
                    })), (() => {
                      const kk = Mm(mk);
                      null !== kk && Gk({
                        id: ck,
                        styleId: dk,
                        replace: kk
                      })
                    }));
                    try {
                      kk.call(Jk, (() => Zk(!0)), (() => Zk(!1)))
                    } catch (Gk) {
                      Zk(!1)
                    }
                  } catch (Gk) {}
                  return Jk
                }), "host")
              })), ck.CSSStyleSheet.prototype.replaceSync && (Zk = ck.CSSStyleSheet.prototype.replaceSync, ck.CSSStyleSheet.prototype.replaceSync = new Proxy(Zk, {
                apply: KG(((kk, mk, ck) => {
                  const [Hk] = ck, Jk = kk.apply(mk, ck);
                  hk.onCssomSheetMutation(mk);
                  const {
                    id: dk,
                    styleId: Zk
                  } = yG(mk, Qk, hk.styleMirror);
                  return (dk && -1 !== dk || Zk && -1 !== Zk) && xk.queueMutation(mk, (() => Gk({
                    id: dk,
                    styleId: Zk,
                    replaceSync: Hk
                  }))), Jk
                }), "host")
              }));
              const jk = {};
              kQ("CSSGroupingRule") ? jk.CSSGroupingRule = ck.CSSGroupingRule : (kQ("CSSMediaRule") && (jk.CSSMediaRule = ck.CSSMediaRule), kQ("CSSConditionRule") && (jk.CSSConditionRule = ck.CSSConditionRule), kQ("CSSSupportsRule") && (jk.CSSSupportsRule = ck.CSSSupportsRule));
              const Mk = {};
              return Object.entries(jk).forEach((kk => {
                let [mk, ck] = kk;
                Mk[mk] = {
                  insertRule: ck.prototype.insertRule,
                  deleteRule: ck.prototype.deleteRule
                }, ck.prototype.insertRule = new Proxy(Mk[mk].insertRule, {
                  apply: KG(((kk, mk, ck) => {
                    const [Hk] = ck, Jk = kk.apply(mk, ck);
                    hk.onCssomSheetMutation(mk.parentStyleSheet);
                    const {
                      id: dk,
                      styleId: Zk
                    } = yG(mk.parentStyleSheet, Qk, hk.styleMirror);
                    if (mk.parentStyleSheet && (dk && -1 !== dk || Zk && -1 !== Zk)) {
                      const kk = [...AG(mk), Jk];
                      xk.queueMutation(mk.parentStyleSheet, (() => Gk({
                        id: dk,
                        styleId: Zk,
                        adds: [{
                          rule: Hk,
                          index: kk
                        }]
                      })))
                    }
                    return Jk
                  }), "host")
                }), ck.prototype.deleteRule = new Proxy(Mk[mk].deleteRule, {
                  apply: KG(((kk, mk, ck) => {
                    const [Hk] = ck, Jk = kk.apply(mk, ck);
                    hk.onCssomSheetMutation(mk.parentStyleSheet);
                    const {
                      id: dk,
                      styleId: Zk
                    } = yG(mk.parentStyleSheet, Qk, hk.styleMirror);
                    if (mk.parentStyleSheet && (dk && -1 !== dk || Zk && -1 !== Zk)) {
                      const kk = [...AG(mk), Hk];
                      xk.queueMutation(mk.parentStyleSheet, (() => Gk({
                        id: dk,
                        styleId: Zk,
                        removes: [{
                          index: kk
                        }]
                      })))
                    }
                    return Jk
                  }), "host")
                })
              })), KG((() => {
                ck.CSSStyleSheet.prototype.insertRule = Hk, ck.CSSStyleSheet.prototype.deleteRule = Jk, dk && (ck.CSSStyleSheet.prototype.replace = dk), Zk && (ck.CSSStyleSheet.prototype.replaceSync = Zk), Object.entries(jk).forEach((kk => {
                  let [mk, Gk] = kk;
                  Gk.prototype.insertRule = Mk[mk].insertRule, Gk.prototype.deleteRule = Mk[mk].deleteRule
                }))
              }))
            }(kk, {
              win: Gk,
              mutationQueue: mk
            }))), jk("adoptedStyleSheet", (() => FG(kk, kk.doc))), jk("styleDeclaration", (() => function(kk, mk) {
              let {
                styleDeclarationCb: Gk,
                mirror: Qk,
                ignoreCSSAttributes: hk,
                stylesheetManager: ck
              } = kk, {
                win: xk,
                mutationQueue: Hk
              } = mk;
              const Jk = xk.CSSStyleDeclaration.prototype.setProperty;
              xk.CSSStyleDeclaration.prototype.setProperty = new Proxy(Jk, {
                apply: KG(((kk, mk, xk) => {
                  var Jk;
                  const [dk, Zk, jk] = xk, Mk = kk.apply(mk, xk);
                  if (hk.has(dk)) return Mk;
                  const nk = null === (Jk = mk.parentRule) || void 0 === Jk ? void 0 : Jk.parentStyleSheet;
                  ck.onCssomSheetMutation(nk);
                  const {
                    id: ek,
                    styleId: Xk
                  } = yG(nk, Qk, ck.styleMirror);
                  if (ek && -1 !== ek || Xk && -1 !== Xk) {
                    const kk = AG(mk.parentRule);
                    Hk.queueMutation(nk, (() => Gk({
                      id: ek,
                      styleId: Xk,
                      set: {
                        property: dk,
                        value: Zk,
                        priority: jk
                      },
                      index: kk
                    })))
                  }
                  return Mk
                }), "host")
              });
              const dk = xk.CSSStyleDeclaration.prototype.removeProperty;
              return xk.CSSStyleDeclaration.prototype.removeProperty = new Proxy(dk, {
                apply: KG(((kk, mk, xk) => {
                  var Jk;
                  const [dk] = xk, Zk = kk.apply(mk, xk);
                  if (hk.has(dk)) return Zk;
                  const jk = null === (Jk = mk.parentRule) || void 0 === Jk ? void 0 : Jk.parentStyleSheet;
                  ck.onCssomSheetMutation(jk);
                  const {
                    id: Mk,
                    styleId: nk
                  } = yG(jk, Qk, ck.styleMirror);
                  if (Mk && -1 !== Mk || nk && -1 !== nk) {
                    const kk = AG(mk.parentRule);
                    Hk.queueMutation(jk, (() => Gk({
                      id: Mk,
                      styleId: nk,
                      remove: {
                        property: dk
                      },
                      index: kk
                    })))
                  }
                  return Zk
                }), "host")
              }), KG((() => {
                xk.CSSStyleDeclaration.prototype.setProperty = Jk, xk.CSSStyleDeclaration.prototype.removeProperty = dk
              }))
            }(kk, {
              win: Gk,
              mutationQueue: mk
            }))), kk.collectFonts && jk("font", (() => function(kk) {
              let {
                fontCb: mk,
                doc: Gk
              } = kk;
              const Qk = Gk.defaultView;
              if (!Qk) return () => {};
              const hk = [],
                ck = new WeakMap,
                xk = Qk.FontFace;
              Qk.FontFace = function(kk, mk, Gk) {
                const Qk = new xk(kk, mk, Gk);
                return ck.set(Qk, {
                  family: kk,
                  buffer: "string" != typeof mk,
                  descriptors: Gk,
                  fontSource: "string" == typeof mk ? mk : JSON.stringify(Array.from(new Uint8Array(mk)))
                }), Qk
              };
              const Hk = Ik(Gk.fonts, "add", (function(kk) {
                return function(Gk) {
                  return setTimeout(KG((() => {
                    const kk = ck.get(Gk);
                    kk && (mk(kk), ck.delete(Gk))
                  })), 0), kk.apply(this, [Gk])
                }
              }));
              return hk.push((() => {
                Qk.FontFace = xk
              })), hk.push(Hk), KG((() => {
                hk.forEach((kk => kk()))
              }))
            }(kk)))
          }
          jk("selection", (() => function(kk) {
            const {
              doc: mk,
              mirror: Gk,
              blockClass: Qk,
              blockSelector: hk,
              selectionCb: ck
            } = kk;
            let xk = !0;
            const Hk = KG((() => {
              const kk = mk.getSelection();
              if (!kk || xk && (null == kk ? void 0 : kk.isCollapsed)) return;
              xk = kk.isCollapsed || !1;
              const Hk = [],
                Jk = kk.rangeCount || 0;
              for (let mk = 0; Jk > mk; mk++) {
                const {
                  startContainer: ck,
                  startOffset: xk,
                  endContainer: Jk,
                  endOffset: dk
                } = kk.getRangeAt(mk);
                qG(ck, Qk, hk, !0) || qG(Jk, Qk, hk, !0) || Hk.push({
                  start: Gk.getId(ck),
                  startOffset: xk,
                  end: Gk.getId(Jk),
                  endOffset: dk
                })
              }
              ck({
                RM: Hk
              })
            }));
            return Hk(), HG("selectionchange", Hk)
          }(kk))), jk("customElement", (() => function(kk) {
            let {
              doc: mk,
              customElementCb: Gk
            } = kk;
            const Qk = mk.defaultView;
            return Qk && Qk.customElements ? Ik(Qk.customElements, "define", (function(kk) {
              return function(mk, Qk, hk) {
                try {
                  Gk({
                    define: {
                      name: mk
                    }
                  })
                } catch (kk) {
                  console.warn(`Custom element callback failed for ${mk}`)
                }
                return kk.apply(this, [mk, Qk, hk])
              }
            })) : () => {}
          }(kk)));
          for (const mk of kk.plugins) jk(`plugin:${mk.name}`, (() => mk.observer(mk.callback, Gk, mk.options)))
        } catch (kk) {
          try {
            Hk()
          } catch (kk) {}
          throw kk
        }
        return Hk
      }

      function sG(kk) {
        return void 0 !== window[kk]
      }

      function kQ(kk) {
        return Boolean(void 0 !== window[kk] && window[kk].prototype && "insertRule" in window[kk].prototype && "deleteRule" in window[kk].prototype)
      }
      var mQ = class {
          constructor(kk) {
            cm(this, "generateIdFn", void 0), cm(this, "iframeRemoteIdToLocalIdMap", new WeakMap), cm(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = kk
          }
          getId(kk, mk, Gk, Qk) {
            if (0 > mk) return mk;
            const hk = Gk || this.getRemoteIdToLocalIdMap(kk),
              ck = Qk || this.getLocalIdToRemoteIdMap(kk);
            let xk = hk.get(mk);
            return void 0 === xk && (xk = this.generateIdFn(), hk.set(mk, xk), ck.set(xk, mk)), xk
          }
          getIds(kk, mk) {
            const Gk = this.getRemoteIdToLocalIdMap(kk),
              Qk = this.getLocalIdToRemoteIdMap(kk);
            return mk.map((mk => this.getId(kk, mk, Gk, Qk)))
          }
          getRemoteId(kk, mk, Gk) {
            var Qk;
            return "number" != typeof mk || 0 > mk ? mk : null !== (Qk = (Gk || this.getLocalIdToRemoteIdMap(kk)).get(mk)) && void 0 !== Qk ? Qk : -1
          }
          getRemoteIds(kk, mk) {
            const Gk = this.getLocalIdToRemoteIdMap(kk);
            return mk.map((mk => this.getRemoteId(kk, mk, Gk)))
          }
          reset(kk) {
            if (!kk) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(kk), this.iframeLocalIdToRemoteIdMap.delete(kk)
          }
          getRemoteIdToLocalIdMap(kk) {
            let mk = this.iframeRemoteIdToLocalIdMap.get(kk);
            return mk || (mk = new Map, this.iframeRemoteIdToLocalIdMap.set(kk, mk)), mk
          }
          getLocalIdToRemoteIdMap(kk) {
            let mk = this.iframeLocalIdToRemoteIdMap.get(kk);
            return mk || (mk = new Map, this.iframeLocalIdToRemoteIdMap.set(kk, mk)), mk
          }
        },
        GQ = class {
          constructor(kk) {
            cm(this, "iframes", new WeakMap), cm(this, "crossOriginIframeMap", new WeakMap), cm(this, "crossOriginIframeMirror", new mQ(Om)), cm(this, "crossOriginIframeStyleMirror", void 0), cm(this, "crossOriginIframeRootIdMap", new WeakMap), cm(this, "mirror", void 0), cm(this, "mutationCb", void 0), cm(this, "wrappedEmit", void 0), cm(this, "loadListener", void 0), cm(this, "pageHideListener", void 0), cm(this, "stylesheetManager", void 0), cm(this, "recordCrossOriginIframes", void 0), cm(this, "messageHandler", void 0), cm(this, "nestedIframeListeners", new Map), cm(this, "attachedWindows", new WeakMap), cm(this, "attachedDocuments", new WeakMap), cm(this, "attachedIframes", new Map), cm(this, "loadListenerDisposers", new WeakMap), cm(this, "iframeElementsById", new Map), cm(this, "pageHideHandlers", new WeakMap), this.mutationCb = kk.mutationCb, this.wrappedEmit = kk.wrappedEmit, this.stylesheetManager = kk.stylesheetManager, this.recordCrossOriginIframes = kk.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new mQ(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = kk.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(kk) {
            this.iframes.set(kk, !0), kk.contentWindow && this.crossOriginIframeMap.set(kk.contentWindow, kk)
          }
          registerLoadListenerDisposer(kk, mk) {
            let Gk = this.loadListenerDisposers.get(kk);
            Gk || (Gk = new Set, this.loadListenerDisposers.set(kk, Gk)), Gk.add(mk);
            const Qk = this.mirror.getId(kk); - 1 !== Qk && this.iframeElementsById.set(Qk, kk)
          }
          getIframeElementById(kk) {
            var mk, Gk, Qk;
            return null !== (mk = null !== (Gk = null === (Qk = this.attachedIframes.get(kk)) || void 0 === Qk ? void 0 : Qk.element) && void 0 !== Gk ? Gk : this.iframeElementsById.get(kk)) && void 0 !== mk ? mk : null
          }
          forgetIframeId(kk) {
            this.attachedIframes.delete(kk), this.iframeElementsById.delete(kk)
          }
          disposeLoadListeners(kk) {
            const mk = this.loadListenerDisposers.get(kk);
            mk && (mk.forEach((kk => dG(kk))), this.loadListenerDisposers.delete(kk))
          }
          removePageHideListener(kk) {
            const mk = this.pageHideHandlers.get(kk);
            mk && (mk.forEach((kk => {
              let {
                win: mk,
                handler: Gk
              } = kk;
              JG(mk, "pagehide", Gk)
            })), this.pageHideHandlers.delete(kk))
          }
          addLoadListener(kk) {
            this.loadListener = kk
          }
          addPageHideListener(kk) {
            this.pageHideListener = kk
          }
          removeLoadListener() {
            this.loadListener = void 0
          }
          trackIframeContent(kk, mk) {
            const Gk = this.mirror.getId(kk);
            return this.attachedIframes.set(Gk, {
              element: kk,
              content: mk
            }), Gk
          }
          attachIframe(kk, mk) {
            var Gk;
            const Qk = this.trackIframeContent(kk, mk);
            if (kk.contentDocument) {
              let mk = this.attachedDocuments.get(kk);
              mk || (mk = new Set, this.attachedDocuments.set(kk, mk)), mk.add(kk.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: Qk,
                nextId: null,
                node: mk
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const hk = kk.contentWindow;
            if (this.recordCrossOriginIframes && hk && !this.nestedIframeListeners.has(hk)) {
              const mk = this.handleMessage.bind(this);
              dG((() => {
                hk.addEventListener("message", mk), this.nestedIframeListeners.set(hk, mk);
                let Gk = this.attachedWindows.get(kk);
                Gk || (Gk = new Set, this.attachedWindows.set(kk, Gk)), Gk.add(hk)
              }))
            }
            dG((() => {
              const mk = kk.contentWindow;
              if (!mk) return;
              let Gk = this.pageHideHandlers.get(kk);
              if (Gk)
                for (const kk of Gk)
                  if (kk.win === mk) return;
              const Qk = () => {
                var mk;
                null === (mk = this.pageHideListener) || void 0 === mk || mk.call(this, kk), kk.contentDocument && this.mirror.removeNodeFromMap(kk.contentDocument)
              };
              mk.addEventListener("pagehide", Qk), Gk || (Gk = new Set, this.pageHideHandlers.set(kk, Gk)), Gk.add({
                win: mk,
                handler: Qk
              })
            })), null === (Gk = this.loadListener) || void 0 === Gk || Gk.call(this, kk), kk.contentDocument && kk.contentDocument.adoptedStyleSheets && kk.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(kk.contentDocument.adoptedStyleSheets, this.mirror.getId(kk.contentDocument))
          }
          handleMessage(kk) {
            const mk = kk;
            if ("rrweb" !== mk.data.type || mk.origin !== mk.data.origin) return;
            if (!kk.source) return;
            const Gk = this.crossOriginIframeMap.get(kk.source);
            if (!Gk) return;
            const Qk = this.transformCrossOriginEvent(Gk, mk.data.event);
            Qk && this.wrappedEmit(Qk, mk.data.isCheckout)
          }
          transformCrossOriginEvent(kk, mk) {
            switch (mk.type) {
              case Hk.FullSnapshot: {
                this.crossOriginIframeMirror.reset(kk), this.crossOriginIframeStyleMirror.reset(kk), this.replaceIdOnNode(mk.data.node, kk);
                const Gk = mk.data.node.id;
                return this.crossOriginIframeRootIdMap.set(kk, Gk), this.patchRootIdOnNode(mk.data.node, Gk), this.trackIframeContent(kk, mk.data.node), {
                  timestamp: mk.timestamp,
                  type: Hk.IncrementalSnapshot,
                  data: {
                    source: Jk.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(kk),
                      nextId: null,
                      node: mk.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case Hk.Meta:
              case Hk.Load:
              case Hk.DomContentLoaded:
                return !1;
              case Hk.Plugin:
                return mk;
              case Hk.Custom:
                return this.replaceIds(mk.data.payload, kk, ["id", "parentId", "previousId", "nextId"]), mk;
              case Hk.IncrementalSnapshot:
                switch (mk.data.source) {
                  case Jk.Mutation:
                    return mk.data.adds.forEach((mk => {
                      this.replaceIds(mk, kk, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(mk.node, kk);
                      const Gk = this.crossOriginIframeRootIdMap.get(kk);
                      Gk && this.patchRootIdOnNode(mk.node, Gk)
                    })), mk.data.removes.forEach((mk => {
                      this.replaceIds(mk, kk, ["parentId", "id"])
                    })), mk.data.attributes.forEach((mk => {
                      this.replaceIds(mk, kk, ["id"])
                    })), mk.data.texts.forEach((mk => {
                      this.replaceIds(mk, kk, ["id"])
                    })), mk;
                  case Jk.Drag:
                  case Jk.TouchMove:
                  case Jk.MouseMove:
                    return mk.data.positions.forEach((mk => {
                      this.replaceIds(mk, kk, ["id"])
                    })), mk;
                  case Jk.ViewportResize:
                    return !1;
                  case Jk.MediaInteraction:
                  case Jk.MouseInteraction:
                  case Jk.Scroll:
                  case Jk.CanvasMutation:
                  case Jk.Input:
                    return this.replaceIds(mk.data, kk, ["id"]), mk;
                  case Jk.StyleSheetRule:
                  case Jk.StyleDeclaration:
                    return this.replaceIds(mk.data, kk, ["id"]), this.replaceStyleIds(mk.data, kk, ["styleId"]), mk;
                  case Jk.Font:
                    return mk;
                  case Jk.Selection:
                    return mk.data.RM.forEach((mk => {
                      this.replaceIds(mk, kk, ["start", "end"])
                    })), mk;
                  case Jk.AdoptedStyleSheet:
                    var Gk;
                    return this.replaceIds(mk.data, kk, ["id"]), this.replaceStyleIds(mk.data, kk, ["styleIds"]), null === (Gk = mk.data.styles) || void 0 === Gk || Gk.forEach((mk => {
                      this.replaceStyleIds(mk, kk, ["styleId"])
                    })), mk
                }
            }
            return !1
          }
          replace(kk, mk, Gk, Qk) {
            for (const hk of Qk)(Array.isArray(mk[hk]) || "number" == typeof mk[hk]) && (mk[hk] = Array.isArray(mk[hk]) ? kk.getIds(Gk, mk[hk]) : kk.getId(Gk, mk[hk]));
            return mk
          }
          replaceIds(kk, mk, Gk) {
            return this.replace(this.crossOriginIframeMirror, kk, mk, Gk)
          }
          replaceStyleIds(kk, mk, Gk) {
            return this.replace(this.crossOriginIframeStyleMirror, kk, mk, Gk)
          }
          replaceIdOnNode(kk, mk) {
            this.replaceIds(kk, mk, ["id", "rootId"]), "childNodes" in kk && kk.childNodes.forEach((kk => {
              this.replaceIdOnNode(kk, mk)
            }))
          }
          patchRootIdOnNode(kk, mk) {
            kk.type === nk.Document || kk.rootId || (kk.rootId = mk), "childNodes" in kk && kk.childNodes.forEach((kk => {
              this.patchRootIdOnNode(kk, mk)
            }))
          }
          removeIframeById(kk) {
            const mk = this.attachedIframes.get(kk),
              Gk = (null == mk ? void 0 : mk.element) || this.iframeElementsById.get(kk) || this.mirror.hK(kk);
            if (this.iframeElementsById.delete(kk), Gk) {
              const kk = Gk.contentWindow,
                mk = this.attachedWindows.get(Gk);
              mk && (mk.forEach((kk => {
                const mk = this.nestedIframeListeners.get(kk);
                mk && (JG(kk, "message", mk), this.nestedIframeListeners.delete(kk)), this.crossOriginIframeMap.delete(kk)
              })), this.attachedWindows.delete(Gk)), kk && this.nestedIframeListeners.has(kk) && (JG(kk, "message", this.nestedIframeListeners.get(kk)), this.nestedIframeListeners.delete(kk)), kk && this.crossOriginIframeMap.delete(kk), this.iframes.delete(Gk), this.disposeLoadListeners(Gk), this.removePageHideListener(Gk);
              const Qk = this.attachedDocuments.get(Gk);
              Qk && (Qk.forEach((kk => {
                dG((() => this.mirror.removeNodeFromMap(kk)))
              })), dG((() => WG(Gk, Qk))), this.attachedDocuments.delete(Gk))
            }
            mk && this.attachedIframes.delete(kk)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const kk = [];
            this.attachedIframes.forEach(((mk, Gk) => {
              this.mirror.has(Gk) || kk.push(Gk)
            })), kk.forEach((kk => this.removeIframeById(kk)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((kk, mk) => {
              let {
                content: Gk
              } = kk;
              this.mirror.has(mk) ? this.mutationCb({
                adds: [{
                  parentId: mk,
                  nextId: null,
                  node: Gk
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(mk)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && JG(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((kk, mk) => {
              JG(mk, "message", kk)
            })), this.nestedIframeListeners.clear();
            const kk = new Set;
            this.iframeElementsById.forEach((mk => kk.add(mk))), this.attachedIframes.forEach((mk => {
              let {
                element: Gk
              } = mk;
              return kk.add(Gk)
            })), kk.forEach((kk => {
              this.disposeLoadListeners(kk), this.removePageHideListener(kk)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        QQ = class {
          constructor(kk) {
            cm(this, "shadowDoms", new WeakSet), cm(this, "mutationCb", void 0), cm(this, "scrollCb", void 0), cm(this, "bypassOptions", void 0), cm(this, "mirror", void 0), cm(this, "restoreHandlers", []), this.mutationCb = kk.mutationCb, this.scrollCb = kk.scrollCb, this.bypassOptions = kk.bypassOptions, this.mirror = kk.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(kk, mk) {
            var Gk, hk;
            if (!Jm(kk)) return;
            if (this.shadowDoms.has(kk)) return;
            this.shadowDoms.add(kk);
            const ck = null !== (Gk = null === (hk = Tk.host(kk)) || void 0 === hk ? void 0 : hk.ownerDocument) && void 0 !== Gk ? Gk : mk,
              {
                observer: xk,
                buffer: Hk
              } = BG(Qk(Qk({}, this.bypassOptions), {}, {
                doc: ck,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), kk);
            this.restoreHandlers.push({
              doc: ck,
              handler() {
                xk.disconnect(), Hk.destroy(), Hk.releaseCanvasManager();
                const kk = bG.indexOf(Hk); - 1 !== kk && bG.splice(kk, 1)
              }
            }), this.restoreHandlers.push({
              doc: ck,
              handler: NG(Qk(Qk({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: kk,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              kk.adoptedStyleSheets && kk.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(kk.adoptedStyleSheets, this.mirror.getId(Tk.host(kk))), this.restoreHandlers.push({
                doc: ck,
                handler: FG({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, kk)
              })
            }), 0)
          }
          observeAttachShadow(kk) {
            dG((() => {
              const mk = kk.contentWindow,
                Gk = kk.contentDocument;
              mk && Gk && this.patchAttachShadow(mk.Element, Gk)
            }))
          }
          patchAttachShadow(kk, mk) {
            const Gk = this;
            this.restoreHandlers.push({
              doc: mk,
              handler: Ik(kk.prototype, "attachShadow", (function(kk) {
                return function(Qk) {
                  const hk = kk.call(this, Qk),
                    ck = Tk.shadowRoot(this);
                  return ck && vG(this) && Gk.addShadowRoot(ck, mk), hk
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((kk => {
              let {
                handler: mk
              } = kk;
              try {
                mk()
              } catch (mk) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(kk) {
            const mk = [];
            for (const Gk of this.restoreHandlers)
              if (Gk.doc === kk) try {
                Gk.handler()
              } catch (kk) {} else mk.push(Gk);
            this.restoreHandlers = mk
          }
        },
        hQ = "skip-frame";

      function cQ(kk) {
        if ("object" != typeof kk || null === kk) return !1;
        const {
          x: mk,
          y: Gk,
          width: Qk,
          height: hk
        } = kk;
        return Number.isFinite(mk) && Number.isFinite(Gk) && Number.isFinite(Qk) && Number.isFinite(hk) && Qk >= 0 && hk >= 0
      }
      for (var xQ = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", HQ = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), JQ = 0; 64 > JQ; JQ++) HQ[xQ.charCodeAt(JQ)] = JQ;
      var dQ = function(kk) {
          var mk, Gk = new Uint8Array(kk),
            Qk = Gk.length,
            hk = "";
          for (mk = 0; Qk > mk; mk += 3) hk += xQ[Gk[mk] >> 2], hk += xQ[(3 & Gk[mk]) << 4 | Gk[mk + 1] >> 4], hk += xQ[(15 & Gk[mk + 1]) << 2 | Gk[mk + 2] >> 6], hk += xQ[63 & Gk[mk + 2]];
          return Qk % 3 == 2 ? hk = hk.substring(0, hk.length - 1) + "=" : Qk % 3 == 1 && (hk = hk.substring(0, hk.length - 2) + "=="), hk
        },
        ZQ = !1,
        jQ = new Map,
        MQ = (kk, mk, Gk) => {
          if (!kk || !XQ(kk, mk) && "object" != typeof kk) return;
          const Qk = function(kk, mk) {
            let Gk = jQ.get(kk);
            return Gk || (Gk = new Map, jQ.set(kk, Gk)), Gk.has(mk) || Gk.set(mk, []), Gk.get(mk)
          }(Gk, kk.constructor.name);
          let hk = Qk.indexOf(kk);
          return -1 === hk && (hk = Qk.length, Qk.push(kk)), hk
        };

      function nQ(kk, mk, Gk, Qk) {
        if (kk instanceof Array) return kk.map((kk => nQ(kk, mk, Gk, Qk)));
        if (null === kk) return kk;
        if (kk instanceof Float32Array || kk instanceof Float64Array || kk instanceof Int32Array || kk instanceof Uint32Array || kk instanceof Uint8Array || kk instanceof Uint16Array || kk instanceof Int16Array || kk instanceof Int8Array || kk instanceof Uint8ClampedArray) return {
          rr_type: kk.constructor.name,
          args: [Object.values(kk)]
        };
        if (kk instanceof ArrayBuffer) return {
          rr_type: kk.constructor.name,
          base64: dQ(kk)
        };
        if (kk instanceof DataView) return {
          rr_type: kk.constructor.name,
          args: [nQ(kk.buffer, mk, Gk, Qk), kk.byteOffset, kk.byteLength]
        };
        if (kk instanceof HTMLImageElement) {
          const mk = kk.constructor.name,
            {
              src: Gk
            } = kk;
          return {
            rr_type: mk,
            src: Gk
          }
        }
        if (kk instanceof HTMLCanvasElement) {
          const mk = "HTMLImageElement";
          let Gk;
          try {
            Gk = kk.toDataURL(Qk.type, Qk.quality)
          } catch (kk) {
            throw function(kk) {
              "SecurityError" === (null == kk ? void 0 : kk.name) ? ZQ || (ZQ = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", kk)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", kk)
            }(kk), kk
          }
          return {
            rr_type: mk,
            src: Gk
          }
        }
        return kk instanceof ImageData ? {
          rr_type: kk.constructor.name,
          args: [nQ(kk.data, mk, Gk, Qk), kk.width, kk.height]
        } : XQ(kk, mk) || "object" == typeof kk ? {
          rr_type: kk.constructor.name,
          index: MQ(kk, mk, Gk)
        } : kk
      }
      var eQ = (kk, mk, Gk, Qk) => kk.map((kk => nQ(kk, mk, Gk, Qk))),
        XQ = (kk, mk) => {
          const Gk = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((kk => "function" == typeof mk[kk]));
          return Boolean(Gk.find((Gk => kk instanceof mk[Gk])))
        },
        UQ = ["webgl", "webgl2"];

      function gQ(kk) {
        return "nodeType" in kk
      }

      function lQ(kk, mk, Gk, hk) {
        const ck = [];
        try {
          if (hk) {
            const hk = function(kk, mk, Gk) {
              const hk = kk.GPUCanvasContext;
              if ((null == hk ? void 0 : hk.prototype) && "function" == typeof hk.prototype.configure) return Ik(hk.prototype, "configure", (function(hk) {
                return function(ck) {
                  const xk = function(kk) {
                    const {
                      canvas: mk
                    } = kk;
                    return mk && "object" == typeof mk ? mk : null
                  }(this);
                  if (!xk || gQ(xk) && qG(xk, mk, Gk, !0)) return hk.call(this, ck);
                  gQ(xk) && !("__context" in xk) && (xk.__context = "webgpu");
                  const Hk = function(kk) {
                    const mk = kk.GPUTextureUsage;
                    return mk ? mk.COPY_SRC | mk.RENDER_ATTACHMENT : null
                  }(kk);
                  return hk.call(this, null !== Hk && ck ? Qk(Qk({}, ck), {}, {
                    usage: "number" == typeof ck.usage ? ck.usage | Hk : Hk
                  }) : ck)
                }
              }))
            }(kk, mk, Gk);
            hk && ck.push(hk)
          }
          const xk = Ik(kk.HTMLCanvasElement.prototype, "getContext", (function(kk) {
            return function(Qk) {
              const ck = function(kk) {
                return "experimental-webgl" === kk ? "webgl" : kk
              }(Qk);
              for (var xk = arguments.length, Hk = new Array(xk > 1 ? xk - 1 : 0), Jk = 1; Jk < xk; Jk++) Hk[Jk - 1] = arguments[Jk];
              if (!qG(this, mk, Gk, !0) && ("__context" in this || (this.__context = ck), hk && UQ.includes(ck)))
                if (Hk[0] && "object" == typeof Hk[0]) {
                  const kk = Hk[0];
                  kk.preserveDrawingBuffer || (kk.preserveDrawingBuffer = !0)
                } else Hk.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return kk.apply(this, [Qk, ...Hk])
            }
          }));
          ck.push(xk)
        } catch (kk) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          ck.forEach((kk => kk()))
        }
      }

      function pQ(kk, mk, Gk, Qk, hk, ck, xk) {
        const Hk = [],
          Jk = Object.getOwnPropertyNames(kk);
        for (const dk of Jk)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(dk)) try {
            if ("function" != typeof kk[dk]) continue;
            const Jk = Ik(kk, dk, (function(kk) {
              return function() {
                for (var Hk = arguments.length, Jk = new Array(Hk), Zk = 0; Zk < Hk; Zk++) Jk[Zk] = arguments[Zk];
                const jk = kk.apply(this, Jk);
                if (MQ(jk, ck, this), this.canvas && "tagName" in this.canvas && !qG(this.canvas, Qk, hk, !0)) {
                  let Qk;
                  try {
                    Qk = eQ(Jk, ck, this, xk)
                  } catch (kk) {}
                  Qk && Gk(this.canvas, {
                    type: mk,
                    property: dk,
                    args: Qk
                  })
                }
                return jk
              }
            }));
            Hk.push(Jk)
          } catch (ck) {
            const xk = eG(kk, dk, {
              set(kk) {
                this.canvas && "tagName" in this.canvas && !qG(this.canvas, Qk, hk, !0) && Gk(this.canvas, {
                  type: mk,
                  property: dk,
                  args: [kk],
                  setter: !0
                })
              }
            });
            Hk.push(xk)
          }
        return Hk
      }
      var qQ = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        CQ = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", qQ], {
          type: "text/javascript;charset=utf-8"
        });

      function oQ(kk) {
        let mk;
        try {
          if (mk = CQ && (self.URL || self.webkitURL).createObjectURL(CQ), !mk) throw "";
          const Gk = new Worker(mk, {
            name: null == kk ? void 0 : kk.name
          });
          return Gk.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(mk)
          })), Gk
        } catch (mk) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(qQ), {
            name: null == kk ? void 0 : kk.name
          })
        }
      }
      var RQ = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function PQ(kk) {
        for (var mk = arguments.length, Gk = new Array(mk > 1 ? mk - 1 : 0), Qk = 1; Qk < mk; Qk++) Gk[Qk - 1] = arguments[Qk];
        console.warn(`[replay] canvas capture: ${kk}`, ...Gk)
      }
      var LQ, iQ, IQ, TQ = class {
          onFullSnapshot() {
            var kk;
            null === (kk = this.resetFrameDedup) || void 0 === kk || kk.call(this)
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
          constructor(kk) {
            cm(this, "pendingCanvasMutations", new Map), cm(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), cm(this, "mirror", void 0), cm(this, "mutationCb", void 0), cm(this, "resetObservers", void 0), cm(this, "frozen", !1), cm(this, "locked", !1), cm(this, "rafIdTimestamp", null), cm(this, "rafIdFlush", null), cm(this, "refCount", 0), cm(this, "torndown", !1), cm(this, "resetFrameDedup", null), cm(this, "processMutation", ((kk, mk) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(kk) || this.pendingCanvasMutations.set(kk, []), this.pendingCanvasMutations.get(kk).push(mk)
            }));
            const {
              sampling: mk = "all",
              win: Gk,
              blockClass: Qk,
              blockSelector: hk,
              recordCanvas: ck,
              dataURLOptions: xk,
              resolutionScale: Hk,
              canvasMasking: Jk
            } = kk;
            this.mutationCb = kk.mutationCb, this.mirror = kk.mirror, ck && "all" === mk && this.initCanvasMutationObserver(Gk, Qk, hk, xk), ck && "number" == typeof mk && this.initCanvasFPSObserver(mk, Gk, Qk, hk, {
              dataURLOptions: xk,
              resolutionScale: Hk,
              canvasMasking: Jk
            })
          }
          initCanvasFPSObserver(kk, mk, Gk, Qk, hk) {
            var xk = this;
            if (!("OffscreenCanvas" in mk)) return void PQ("disabled because this browser does not support OffscreenCanvas");
            const Hk = "number" == typeof hk.resolutionScale && Number.isFinite(hk.resolutionScale) ? Math.min(1, Math.max(.1, hk.resolutionScale)) : 1,
              Jk = lQ(mk, Gk, Qk, !0),
              dk = new Map;
            let Zk;
            try {
              Zk = new oQ
            } catch (kk) {
              return PQ(`disabled because the encode worker did not start. ${RQ}`, kk), void Jk()
            }
            let Mk = !1;
            Zk.onerror = kk => {
              var mk;
              Mk = !0, PQ(`stopped because the encode worker failed. ${RQ}`, kk), cancelAnimationFrame(Uk), null === (mk = Zk.terminate) || void 0 === mk || mk.call(Zk), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              Zk.postMessage({
                resetFrameDedup: !0
              })
            }, Zk.onmessage = kk => {
              const {
                id: mk
              } = kk.data;
              if (dk.set(mk, !1), !("base64" in kk.data)) return;
              const {
                base64: Gk,
                type: Qk,
                displayWidth: hk,
                displayHeight: ck
              } = kk.data;
              this.mutationCb({
                id: mk,
                type: jk["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, hk, ck]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: Gk
                      }],
                      type: Qk
                    }]
                  }, 0, 0, hk, ck]
                }],
                displayWidth: hk,
                displayHeight: ck
              })
            };
            let nk = !1,
              ek = !1;
            const Xk = 1e3 / kk;
            let Uk, gk = 0;
            const lk = kk => {
              var Jk;
              Mk || (gk && Xk > kk - gk || (gk = kk, (() => {
                const kk = [],
                  hk = mk => {
                    try {
                      mk.querySelectorAll("canvas").forEach((mk => {
                        qG(mk, Gk, Qk, !0) || kk.push(mk)
                      })), mk.querySelectorAll("*").forEach((kk => {
                        kk.shadowRoot && hk(kk.shadowRoot)
                      }))
                    } catch (kk) {}
                  };
                return hk(mk.document), kk
              })().forEach((Jk = ck((function*(kk) {
                const mk = xk.mirror.getId(kk);
                if (-1 !== mk && !dk.get(mk) && 0 !== kk.width && 0 !== kk.height) {
                  dk.set(mk, !0);
                  try {
                    if (["webgl", "webgl2"].includes(kk.__context)) {
                      var Gk, Qk;
                      const hk = kk.getContext(kk.__context);
                      if (null == hk || null === (Gk = hk.isContextLost) || void 0 === Gk ? void 0 : Gk.call(hk)) return void dk.set(mk, !1);
                      !1 === (null == hk || null === (Qk = hk.getContextAttributes()) || void 0 === Qk ? void 0 : Qk.preserveDrawingBuffer) && hk.clear(hk.COLOR_BUFFER_BIT)
                    }
                    const ck = kk.clientWidth || kk.width,
                      xk = kk.clientHeight || kk.height,
                      Jk = Math.max(1, Math.round(ck * Hk)),
                      jk = Math.max(1, Math.round(xk * Hk)),
                      Mk = function(kk, mk, Gk, Qk, hk, ck) {
                        if (!kk || "function" != typeof kk.regionsFn) return;
                        let xk;
                        try {
                          xk = kk.regionsFn(mk)
                        } catch (kk) {
                          return hQ
                        }
                        if (void 0 === xk) return;
                        if (!Array.isArray(xk) || !xk.every(cQ)) return hQ;
                        const Hk = Gk / hk,
                          Jk = Qk / ck;
                        return xk.filter((kk => kk.width > 0 && kk.height > 0)).map((kk => {
                          const mk = Math.floor(kk.x * Hk),
                            Gk = Math.floor(kk.y * Jk);
                          return {
                            x: mk,
                            y: Gk,
                            width: Math.ceil((kk.x + kk.width) * Hk) - mk,
                            height: Math.ceil((kk.y + kk.height) * Jk) - Gk
                          }
                        }))
                      }(hk.canvasMasking, kk, Jk, jk, ck, xk);
                    if ("skip-frame" === Mk) return nk || (nk = !0, PQ("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void dk.set(mk, !1);
                    const ek = yield createImageBitmap(kk, 1 > Hk ? {
                      resizeWidth: Jk,
                      resizeHeight: jk,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: Jk,
                      resizeHeight: jk
                    });
                    Zk.postMessage({
                      id: mk,
                      bitmap: ek,
                      width: Jk,
                      height: jk,
                      displayWidth: ck,
                      displayHeight: xk,
                      dataURLOptions: hk.dataURLOptions,
                      maskRegions: Mk
                    }, [ek])
                  } catch (kk) {
                    ek || (ek = !0, PQ("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", kk)), dk.set(mk, !1)
                  }
                }
              })), function(kk) {
                return Jk.apply(this, arguments)
              }))), Uk = requestAnimationFrame(lk))
            };
            Uk = requestAnimationFrame(lk), this.resetObservers = () => {
              var kk;
              Jk(), cancelAnimationFrame(Uk), null === (kk = Zk.terminate) || void 0 === kk || kk.call(Zk), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(kk, mk, Gk, Qk) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const hk = lQ(kk, mk, Gk, !1),
              ck = function(kk, mk, Gk, Qk, hk) {
                const ck = [],
                  xk = Object.getOwnPropertyNames(mk.CanvasRenderingContext2D.prototype);
                for (const Hk of xk) try {
                  if ("function" != typeof mk.CanvasRenderingContext2D.prototype[Hk]) continue;
                  const xk = Ik(mk.CanvasRenderingContext2D.prototype, Hk, (function(ck) {
                    return function() {
                      for (var xk = arguments.length, Jk = new Array(xk), dk = 0; dk < xk; dk++) Jk[dk] = arguments[dk];
                      return qG(this.canvas, Gk, Qk, !0) || setTimeout((() => {
                        let Gk;
                        try {
                          Gk = eQ(Jk, mk, this, hk)
                        } catch (kk) {
                          return
                        }
                        kk(this.canvas, {
                          type: jk["2D"],
                          property: Hk,
                          args: Gk
                        })
                      }), 0), ck.apply(this, Jk)
                    }
                  }));
                  ck.push(xk)
                } catch (hk) {
                  const xk = eG(mk.CanvasRenderingContext2D.prototype, Hk, {
                    set(mk) {
                      qG(this.canvas, Gk, Qk, !0) || kk(this.canvas, {
                        type: jk["2D"],
                        property: Hk,
                        args: [mk],
                        setter: !0
                      })
                    }
                  });
                  ck.push(xk)
                }
                return () => {
                  ck.forEach((kk => kk()))
                }
              }(this.processMutation.bind(this), kk, mk, Gk, Qk),
              xk = function(kk, mk, Gk, Qk, hk) {
                const ck = [];
                return void 0 !== mk.WebGLRenderingContext && ck.push(...pQ(mk.WebGLRenderingContext.prototype, jk.WebGL, kk, Gk, Qk, mk, hk)), void 0 !== mk.WebGL2RenderingContext && ck.push(...pQ(mk.WebGL2RenderingContext.prototype, jk.WebGL2, kk, Gk, Qk, mk, hk)), () => {
                  ck.forEach((kk => kk()))
                }
              }(this.processMutation.bind(this), kk, mk, Gk, Qk);
            this.resetObservers = () => {
              hk(), ck(), xk()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const kk = mk => {
              this.rafStamps.latestId = mk, this.rafIdTimestamp = requestAnimationFrame(kk)
            };
            this.rafIdTimestamp = requestAnimationFrame(kk)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((kk, mk) => {
              const Gk = this.mirror.getId(mk);
              this.flushPendingCanvasMutationFor(mk, Gk)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(kk, mk) {
            if (this.frozen || this.locked) return;
            const Gk = this.pendingCanvasMutations.get(kk);
            if (!Gk || -1 === mk) return;
            const Qk = Gk.map((kk => function(kk, mk) {
                if (null == kk) return {};
                var Gk, Qk, hk = function(kk, mk) {
                  if (null == kk) return {};
                  var Gk = {};
                  for (var Qk in kk)
                    if ({}.hasOwnProperty.call(kk, Qk)) {
                      if (mk.includes(Qk)) continue;
                      Gk[Qk] = kk[Qk]
                    } return Gk
                }(kk, mk);
                if (Object.getOwnPropertySymbols) {
                  var ck = Object.getOwnPropertySymbols(kk);
                  for (Qk = 0; ck.length > Qk; Qk++) mk.includes(Gk = ck[Qk]) || {}.propertyIsEnumerable.call(kk, Gk) && (hk[Gk] = kk[Gk])
                }
                return hk
              }(kk, xk))),
              {
                type: hk
              } = Gk[0];
            this.mutationCb({
              id: mk,
              type: hk,
              commands: Qk
            }), this.pendingCanvasMutations.delete(kk)
          }
        },
        vQ = class {
          constructor(kk) {
            var mk;
            cm(this, "trackedLinkElements", new WeakSet), cm(this, "pendingDeferredSheets", new Set), cm(this, "mutationCb", void 0), cm(this, "adoptedStyleSheetCb", void 0), cm(this, "maskAllElementAttributes", void 0), cm(this, "maskAttributeFn", void 0), cm(this, "styleMirror", new IG), this.mutationCb = kk.mutationCb, this.adoptedStyleSheetCb = kk.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (mk = kk.maskAllElementAttributes) && void 0 !== mk && mk, this.maskAttributeFn = kk.maskAttributeFn
          }
          attachLinkElement(kk, mk) {
            "_cssText" in mk.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: mk.id,
                attributes: mk.attributes
              }]
            }), this.trackLinkElement(kk)
          }
          beginDeferredLinkInlining(kk, mk) {
            if (-1 === mk || !kk.isConnected) return null;
            let Gk = null,
              Qk = null;
            try {
              Qk = kk.sheet, Qk && (Gk = function(kk) {
                const mk = [];
                let Gk = !1,
                  Qk = null;
                const hk = new Map;

                function ck(kk) {
                  const hk = mk.pop();
                  if ("group" === hk.kind) {
                    if (null === kk) {
                      for (; mk.length > 0 && "group" === mk[mk.length - 1].kind;) mk.pop();
                      return void ck(null)
                    }
                    const Gk = mk[mk.length - 1];
                    return Gk.parts.push(kk), void(Gk.index += 1)
                  }
                  if (!hk.importRule) return Gk = !0, void(Qk = kk);
                  xk(mk[mk.length - 1], hk.importRule, kk)
                }

                function xk(kk, mk, Gk) {
                  try {
                    let hk;
                    try {
                      hk = Gk || Zm(mk)
                    } catch (kk) {
                      hk = mk.cssText
                    }
                    try {
                      var Qk;
                      hk && (null === (Qk = mk.styleSheet) || void 0 === Qk ? void 0 : Qk.href) && (hk = um(hk, mk.styleSheet.href))
                    } catch (kk) {}
                    hk && kk.parts.push(hk), kk.index += 1
                  } catch (kk) {
                    ck(null)
                  }
                }

                function Hk(kk) {
                  const Gk = kk.rules[kk.index];
                  if ("sheet" === kk.kind && Xm(Gk)) {
                    const Qk = hk.get(Gk);
                    return null === Qk ? (kk.parts.push(Gk.cssText), void(kk.index += 1)) : Qk ? void mk.push({
                      kind: "sheet",
                      sheet: Qk.sheet,
                      rules: Qk.rules,
                      sheetHref: Qk.sheetHref,
                      index: 0,
                      parts: [],
                      importRule: Gk
                    }) : void xk(kk, Gk, null)
                  }
                  if (function(kk, Gk) {
                      try {
                        const Qk = function(kk) {
                          const mk = kk;
                          if (!mk.cssRules || 0 === mk.cssRules.length) return null;
                          if (mk.media && "string" == typeof mk.media.mediaText) return `@media ${mk.media.mediaText} {`;
                          if (Um(kk)) {
                            if ("number" == typeof mk.type && 1 !== mk.type) return null;
                            const Gk = mk.style ? mk.style.cssText : "";
                            return `${kk.selectorText} {${Gk?" "+Gk:""}`
                          }
                          if ("containerName" in mk) return "string" != typeof mk.containerQuery || mk.containerName && !gm.test(mk.containerName) ? null : `@container ${mk.containerName?`${mk.containerName} `:""}${mk.containerQuery} {`;
                          if ("string" == typeof mk.conditionText) {
                            let Qk = "";
                            try {
                              var Gk;
                              Qk = (null === (Gk = kk.constructor) || void 0 === Gk ? void 0 : Gk.name) || ""
                            } catch (kk) {
                              return null
                            }
                            return "" === Qk || "Object" === Qk || "CSSSupportsRule" === Qk ? `@supports ${mk.conditionText} {` : null
                          }
                          return "string" == typeof mk.name ? "keyText" in mk.cssRules[0] ? gm.test(mk.name) ? `@keyframes ${mk.name} {` : null : "" === mk.name ? "@layer {" : lm.test(mk.name) ? `@layer ${mk.name} {` : null : null
                        }(kk);
                        if (null === Qk) return !1;
                        const hk = Gk.sheetHref;
                        return mk.push({
                          kind: "group",
                          rules: Array.from(kk.cssRules),
                          sheetHref: hk,
                          index: 0,
                          parts: [],
                          prelude: hk ? um(Qk, hk) : Qk,
                          fixColons: "sheet" === Gk.kind && Um(kk) && kk.selectorText.includes(":")
                        }), !0
                      } catch (kk) {
                        return !1
                      }
                    }(Gk, kk)) return;
                  let Qk = Gk.cssText;
                  "sheet" === kk.kind && Um(Gk) && Gk.selectorText.includes(":") && (Qk = em(Qk)), kk.parts.push(kk.sheetHref ? um(Qk, kk.sheetHref) : Qk), kk.index += 1
                }
                return function(kk) {
                  try {
                    const Gk = kk.rules || kk.cssRules;
                    if (!Gk) return !1;
                    fk(Gk);
                    let Qk = kk.href;
                    !Qk && kk.ownerNode && (Qk = kk.ownerNode.baseURI);
                    const ck = Array.from(Gk);
                    return mk.push({
                        kind: "sheet",
                        sheet: kk,
                        rules: ck,
                        sheetHref: Qk,
                        index: 0,
                        parts: [],
                        importRule: null
                      }),
                      function(kk, mk) {
                        const Gk = [{
                          sheet: mk,
                          rules: kk,
                          index: 0
                        }];
                        for (; Gk.length > 0;) {
                          const mk = Gk[Gk.length - 1];
                          if (mk.index >= mk.rules.length) {
                            Gk.pop();
                            continue
                          }
                          const Qk = mk.rules[mk.index];
                          if (mk.index += 1, !Xm(Qk) || hk.has(Qk)) continue;
                          let ck = null;
                          try {
                            ck = Qk.styleSheet
                          } catch (kk) {
                            hk.set(Qk, null);
                            continue
                          }
                          if (ck && !Gk.some((kk => kk.sheet === ck))) try {
                            const kk = ck.rules || ck.cssRules;
                            if (!kk) continue;
                            fk(kk);
                            let mk = ck.href;
                            !mk && ck.ownerNode && (mk = ck.ownerNode.baseURI);
                            const xk = Array.from(kk);
                            hk.set(Qk, {
                              sheet: ck,
                              rules: xk,
                              sheetHref: mk
                            }), Gk.push({
                              sheet: ck,
                              rules: xk,
                              index: 0
                            })
                          } catch (kk) {}
                        }
                      }(ck, kk), !0
                  } catch (kk) {
                    return !1
                  }
                }(kk) || (Gk = !0), {
                  advance(kk) {
                    if (Gk) return !0;
                    const hk = vk();
                    let xk = kk > 0 ? kk : 1;
                    try {
                      for (; !Gk && xk > 0;) {
                        const Gk = mk[mk.length - 1];
                        if (Gk.index >= Gk.rules.length) {
                          let mk = null;
                          try {
                            if ("group" === Gk.kind) {
                              const kk = Gk.prelude + Gk.parts.join("") + "}";
                              mk = Gk.fixColons ? em(kk) : kk
                            } else mk = dm(Gk.parts.join(""))
                          } catch (kk) {}
                          ck(mk)
                        } else {
                          xk -= 1;
                          try {
                            Hk(Gk)
                          } catch (kk) {
                            ck(null)
                          }
                        }
                      }
                    } catch (kk) {
                      Gk = !0, Qk = null
                    } finally {
                      sk(vk() - hk)
                    }
                    return Gk
                  },
                  text: () => Gk ? Qk : null,
                  remainingRules() {
                    if (Gk) return 0;
                    let kk = 0;
                    for (const Gk of mk) kk += Gk.rules.length - Gk.index;
                    return kk
                  }
                }
              }(Qk))
            } catch (kk) {}
            if (!Gk || !Qk) return Gm(), null;
            const hk = Gk;
            let ck = !1;
            const xk = {
              sheet: Qk,
              invalidate() {
                ck = !0
              }
            };
            this.pendingDeferredSheets.add(xk);
            let Hk = !1;
            return {
              advance: Gk => {
                if (Hk) return !0;
                const Jk = vk(),
                  dk = ak();
                let Zk = !0;
                try {
                  if (ck) return Hk = !0, Gm(), !0;
                  if (!hk.advance(Gk)) return Zk = !1, !1;
                  Hk = !0;
                  const xk = hk.text();
                  if (!kk.isConnected) return !0;
                  let Jk = null;
                  try {
                    Jk = kk.sheet
                  } catch (kk) {}
                  return Jk !== Qk ? (Gm(), !0) : xk ? (this.emitCssTextMutation(kk, mk, xk), !0) : (Gm(), !0)
                } finally {
                  Zk && this.pendingDeferredSheets.delete(xk), wk(jk = vk() - Jk, null != (Mk = dk) ? Mk : Sk) || (zk.totalMs += jk, jk > zk.slowestSliceMs && (zk.slowestSliceMs = jk))
                }
                var jk, Mk
              },
              remainingRules: () => hk.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(xk)
              }
            }
          }
          onCssomSheetMutation(kk) {
            if (kk && 0 !== this.pendingDeferredSheets.size)
              for (const mk of this.pendingDeferredSheets) mk.sheet === kk && (this.pendingDeferredSheets.delete(mk), mk.invalidate())
          }
          inlineDeferredLinkElement(kk, mk) {
            var Gk;
            null === (Gk = this.beginDeferredLinkInlining(kk, mk)) || void 0 === Gk || Gk.advance(1 / 0)
          }
          emitCssTextMutation(kk, mk, Gk) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: mk,
                attributes: {
                  _cssText: Rm({
                    element: kk,
                    name: "_cssText",
                    value: Gk,
                    maskAllElementAttributes: this.maskAllElementAttributes,
                    maskAttributeFn: this.maskAttributeFn
                  })
                }
              }]
            })
          }
          trackLinkElement(kk) {
            this.trackedLinkElements.has(kk) || (this.trackedLinkElements.add(kk), this.trackStylesheetInLinkElement(kk))
          }
          adoptStyleSheets(kk, mk) {
            if (0 === kk.length) return;
            const Gk = {
                id: mk,
                styleIds: []
              },
              Qk = [];
            for (const hk of kk) {
              let kk;
              if (this.styleMirror.has(hk)) kk = this.styleMirror.getId(hk);
              else {
                const mk = this.styleMirror.add(hk);
                kk = mk;
                const Gk = vk();
                try {
                  rk((() => {
                    try {
                      const kk = hk.rules || hk.cssRules;
                      kk && fk(kk)
                    } catch (kk) {}
                    Qk.push({
                      styleId: mk,
                      rules: Array.from(hk.rules || CSSRule, ((kk, mk) => ({
                        rule: nm(kk, hk.href),
                        index: mk
                      })))
                    })
                  }))
                } finally {
                  sk(vk() - Gk)
                }
              }
              Gk.styleIds.push(kk)
            }
            Qk.length > 0 && (Gk.styles = Qk), this.adoptedStyleSheetCb(Gk)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), sm.forEach((kk => kk.abort())), sm.clear()
          }
          trackStylesheetInLinkElement(kk) {}
        },
        SQ = class {
          constructor() {
            cm(this, "nodeMap", new WeakMap), cm(this, "active", !1)
          }
          inOtherBuffer(kk, mk) {
            const Gk = this.nodeMap.get(kk);
            return Gk && Array.from(Gk).some((kk => kk !== mk))
          }
          add(kk, mk) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(kk, (this.nodeMap.get(kk) || new Set).add(mk))
          }
          destroy() {}
        },
        uQ = !1;
      try {
        if (2 !== Array.from([1], (kk => 2 * kk))[0]) {
          var DQ;
          const kk = document.createElement("iframe");
          document.body.appendChild(kk), Array.from = (null === (DQ = kk.contentWindow) || void 0 === DQ ? void 0 : DQ.Array.from) || Array.from, document.body.removeChild(kk)
        }
      } catch (kk) {
        console.debug("Unable to override Array.from", kk)
      }
      var aQ = new pm,
        wQ = new Set([Jk.Mutation, Jk.MediaInteraction, Jk.StyleSheetRule, Jk.CanvasMutation, Jk.Font, Jk.Log, Jk.StyleDeclaration, Jk.AdoptedStyleSheet]);

      function EQ(kk) {
        const mk = window;
        if ("function" == typeof mk.requestIdleCallback) {
          const Gk = mk.requestIdleCallback(kk, {
            timeout: 2e3
          });
          return {
            cancel() {
              var kk;
              return null === (kk = mk.cancelIdleCallback) || void 0 === kk ? void 0 : kk.call(mk, Gk)
            }
          }
        }
        const Gk = setTimeout(kk, 250);
        return {
          cancel: () => clearTimeout(Gk)
        }
      }

      function YQ() {
        let kk, mk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          Gk = !1,
          hk = !1;
        const {
          emit: ck,
          checkoutEveryNms: xk,
          checkoutEveryNth: dk,
          blockClass: Zk = "rr-block",
          blockSelector: jk = null,
          ignoreClass: Mk = "rr-ignore",
          ignoreSelector: nk = null,
          maskTextClass: ek = "rr-mask",
          maskTextSelector: Xk = null,
          inlineStylesheet: Uk = !0,
          inlineStylesheetBudgetRules: gk,
          maskAllInputs: lk,
          maskInputOptions: pk,
          slimDOMOptions: qk,
          maskInputFn: Ck,
          maskTextFn: Rk,
          maskAllElementAttributes: Pk = !1,
          maskAttributeFn: Lk,
          hooks: ik,
          packFn: Ik,
          sampling: vk = {},
          dataURLOptions: Sk = {},
          canvasResolutionScale: uk,
          canvasMasking: ak,
          mousemoveWait: wk,
          recordDOM: Ek = !0,
          recordCanvas: Yk = !1,
          recordCrossOriginIframes: Ok = !1,
          recordAfter: Kk = ("DOMContentLoaded" === mk.recordAfter ? mk.recordAfter : "load"),
          userTriggeredOnInput: bk = !1,
          collectFonts: tk = !1,
          inlineImages: Bk = !1,
          plugins: Nk,
          keepIframeSrcFn: Wk = () => !1,
          ignoreCSSAttributes: Vk = new Set([]),
          attributeFilter: zk,
          errorHandler: Fk
        } = mk;
        ! function(kk) {
          uG = kk
        }(Fk);
        const fk = Qk({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, Sk),
          rk = !Ok || window.parent === window;
        let sk = !1;
        if (!rk) try {
          window.parent.document && (sk = !1)
        } catch (mk) {
          sk = !0
        }
        if (rk && !ck) throw new Error("emit function is required");
        if (!rk && !sk) return () => {};
        void 0 !== wk && void 0 === vk.mousemove && (vk.mousemove = wk), aQ.reset();
        const km = !0 === lk ? {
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
          } : void 0 !== pk ? pk : {
            password: !0
          },
          Gm = cG(void 0 !== qk && qk);
        let hm;
        ! function() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in kk && !kk.NodeList.prototype.forEach && (kk.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in kk && !kk.DOMTokenList.prototype.forEach && (kk.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let cm = 0;
        const xm = new Map;
        let Hm, Jm;
        const dm = kk => {
          for (const mk of Nk || []) mk.eventProcessor && (kk = mk.eventProcessor(kk));
          return Ik && !sk && (kk = Ik(kk)), kk
        };
        LQ = (kk, mk) => {
          var Gk;
          const Qk = kk;
          if (Qk.timestamp = XG(), !(null === (Gk = bG[0]) || void 0 === Gk ? void 0 : Gk.isFrozen()) || Qk.type === Hk.FullSnapshot || Qk.type === Hk.IncrementalSnapshot && wQ.has(Qk.data.source) || bG.forEach((kk => kk.unfreeze())), rk) null == ck || ck(dm(Qk), mk);
          else if (sk) {
            const kk = {
              type: "rrweb",
              event: dm(Qk),
              origin: window.location.origin,
              isCheckout: mk
            };
            window.parent.postMessage(kk, "*")
          }
          if (Qk.type === Hk.FullSnapshot) hm = Qk, cm = 0;
          else if (Qk.type === Hk.IncrementalSnapshot) {
            if (Qk.data.source === Jk.Mutation && Qk.data.isAttachIframe) return;
            cm++, (dk && cm >= dk || xk && Qk.timestamp - hm.timestamp > xk) && iQ(!0)
          }
        };
        const Zm = kk => {
            if (kk.removes && kk.removes.length > 0) {
              const mk = kk.adds.length > 0 ? new Set(kk.adds.map((kk => kk.node.id))) : null,
                Gk = new Set;
              if (kk.adds.length > 0)
                for (const Qk of kk.adds) {
                  const kk = aQ.hK(Qk.node.id);
                  kk && "IFRAME" === kk.nodeName && Gk.add(kk)
                }
              kk.removes.forEach((kk => {
                let {
                  id: Qk
                } = kk;
                if (mk && mk.has(Qk)) return;
                const hk = em.getIframeElementById(Qk);
                hk && Gk.has(hk) ? em.forgetIframeId(Qk) : (null == Hm || Hm(Qk), em.removeIframeById(Qk))
              })), null == Jm || Jm(), em.cleanupDetachedIframes()
            }
            LQ({
              type: Hk.IncrementalSnapshot,
              data: Qk({
                source: Jk.Mutation
              }, kk)
            })
          },
          jm = kk => LQ({
            type: Hk.IncrementalSnapshot,
            data: Qk({
              source: Jk.Scroll
            }, kk)
          }),
          Mm = kk => LQ({
            type: Hk.IncrementalSnapshot,
            data: Qk({
              source: Jk.CanvasMutation
            }, kk)
          }),
          nm = new vQ({
            mutationCb: Zm,
            adoptedStyleSheetCb: kk => LQ({
              type: Hk.IncrementalSnapshot,
              data: Qk({
                source: Jk.AdoptedStyleSheet
              }, kk)
            }),
            maskAllElementAttributes: Pk,
            maskAttributeFn: Lk
          }),
          em = new GQ({
            mirror: aQ,
            mutationCb: Zm,
            stylesheetManager: nm,
            recordCrossOriginIframes: Ok,
            wrappedEmit: LQ
          });
        for (const Qk of Nk || []) Qk.getMirror && Qk.getMirror({
          nodeMirror: aQ,
          crossOriginIframeMirror: em.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: em.crossOriginIframeStyleMirror
        });
        const Xm = new SQ,
          Um = null == ak ? void 0 : ak.configured;
        IQ = new TQ({
          recordCanvas: Yk,
          mutationCb: Mm,
          win: window,
          blockClass: Zk,
          blockSelector: jk,
          mirror: aQ,
          sampling: vk.canvas,
          dataURLOptions: fk,
          resolutionScale: uk,
          canvasMasking: ak
        });
        const gm = new QQ({
          mutationCb: Zm,
          scrollCb: jm,
          bypassOptions: {
            blockClass: Zk,
            blockSelector: jk,
            maskTextClass: ek,
            maskTextSelector: Xk,
            inlineStylesheet: Uk,
            maskInputOptions: km,
            dataURLOptions: fk,
            maskTextFn: Rk,
            maskInputFn: Ck,
            maskAllElementAttributes: Pk,
            maskAttributeFn: Lk,
            recordCanvas: Yk,
            canvasMaskingConfigured: Um,
            inlineImages: Bk,
            sampling: vk,
            slimDOMOptions: Gm,
            iframeManager: em,
            stylesheetManager: nm,
            canvasManager: IQ,
            keepIframeSrcFn: Wk,
            processedNodeManager: Xm,
            attributeFilter: zk
          },
          mirror: aQ
        });
        iQ = function() {
          let mk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (Ek) {
            Ak(gk);
            try {
              if (LQ({
                  type: Hk.Meta,
                  data: {
                    href: window.location.href,
                    width: lG(),
                    height: gG()
                  }
                }, mk), Gk) return;
              null == kk || kk.cancel(), kk = void 0, nm.reset(), gm.init(), bG.forEach((kk => kk.lock()));
              let Qk = null,
                hk = [];
              try {
                Qk = function(kk, mk) {
                  const {
                    mirror: Gk = new pm,
                    blockClass: Qk = "rr-block",
                    blockSelector: hk = null,
                    maskTextClass: ck = "rr-mask",
                    maskTextSelector: xk = null,
                    inlineStylesheet: Hk = !0,
                    inlineImages: Jk = !1,
                    recordCanvas: dk = !1,
                    canvasMaskingConfigured: Zk,
                    maskAllInputs: jk = !1,
                    maskTextFn: Mk,
                    maskInputFn: nk,
                    maskAllElementAttributes: ek = !1,
                    maskAttributeFn: Xk,
                    slimDOM: Uk = !1,
                    dataURLOptions: gk,
                    preserveWhiteSpace: lk,
                    onSerialize: pk,
                    onIframeLoad: qk,
                    iframeLoadTimeout: Ck,
                    onIframeListenerRegistered: Rk,
                    onStylesheetLoad: Pk,
                    stylesheetLoadTimeout: Lk,
                    keepIframeSrcFn: ik = () => !1,
                    maxDepth: Ik,
                    inlineStylesheetBudgetRules: Tk
                  } = mk || {}, vk = !0 === jk ? {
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
                  } : !1 === jk ? {
                    password: !0
                  } : jk, Sk = cG(Uk);
                  Ak(Tk);
                  try {
                    return hG(kk, {
                      doc: kk,
                      mirror: Gk,
                      blockClass: Qk,
                      blockSelector: hk,
                      maskTextClass: ck,
                      maskTextSelector: xk,
                      skipChild: !1,
                      inlineStylesheet: Hk,
                      maskInputOptions: vk,
                      maskTextFn: Mk,
                      maskInputFn: nk,
                      maskAllElementAttributes: ek,
                      maskAttributeFn: Xk,
                      slimDOMOptions: Sk,
                      dataURLOptions: gk,
                      inlineImages: Jk,
                      recordCanvas: dk,
                      canvasMaskingConfigured: Zk,
                      preserveWhiteSpace: lk,
                      onSerialize: pk,
                      onIframeLoad: qk,
                      iframeLoadTimeout: Ck,
                      onIframeListenerRegistered: Rk,
                      onStylesheetLoad: Pk,
                      stylesheetLoadTimeout: Lk,
                      keepIframeSrcFn: ik,
                      newlyAddedElement: !1,
                      maxDepth: Ik
                    })
                  } finally {
                    yk()
                  }
                }(document, {
                  mirror: aQ,
                  blockClass: Zk,
                  blockSelector: jk,
                  maskTextClass: ek,
                  maskTextSelector: Xk,
                  inlineStylesheet: Uk,
                  maskAllInputs: km,
                  inlineStylesheetBudgetRules: gk,
                  maskTextFn: Rk,
                  maskInputFn: Ck,
                  maskAllElementAttributes: Pk,
                  maskAttributeFn: Lk,
                  slimDOM: Gm,
                  dataURLOptions: fk,
                  recordCanvas: Yk,
                  canvasMaskingConfigured: Um,
                  inlineImages: Bk,
                  onSerialize(kk) {
                    PG(kk, aQ) && em.addIframe(kk), LG(kk, aQ) && nm.trackLinkElement(kk), iG(kk) && gm.addShadowRoot(Tk.shadowRoot(kk), document)
                  },
                  onIframeLoad(kk, mk) {
                    em.attachIframe(kk, mk), gm.observeAttachShadow(kk)
                  },
                  onIframeListenerRegistered(kk, mk) {
                    em.registerLoadListenerDisposer(kk, mk)
                  },
                  onStylesheetLoad(kk, mk) {
                    nm.attachLinkElement(kk, mk)
                  },
                  keepIframeSrcFn: Wk
                })
              } finally {
                hk = mm()
              }
              if (Gk) return;
              if (!Qk) return console.warn("Failed to snapshot the document");
              if (LQ({
                  type: Hk.FullSnapshot,
                  data: {
                    node: Qk,
                    initialOffset: UG(window)
                  }
                }, mk), Gk) return;
              if (bG.forEach((kk => kk.unlock())), IQ.onFullSnapshot(), hk.length) {
                const mk = function(kk, mk, Gk) {
                  let Qk = !1,
                    hk = null,
                    ck = 0,
                    xk = null;
                  const Hk = () => null !== xk || kk.length > ck,
                    Jk = () => {
                      const Gk = kk[ck];
                      kk[ck] = null, ck += 1, Gk && dG((() => {
                        xk = mk.beginDeferredLinkInlining(Gk, aQ.getId(Gk))
                      }))
                    },
                    dk = () => {
                      if (!xk) return;
                      const kk = xk;
                      let mk = !0;
                      dG((() => {
                        mk = kk.advance(200)
                      })), mk && (xk = null)
                    },
                    Zk = kk => {
                      if (hk = null, Qk) return;
                      let mk = 0;
                      do {
                        try {
                          xk || Jk(), dk()
                        } catch (kk) {
                          null == xk || xk.discard(), xk = null, Qm(1)
                        }
                        mk += 1
                      } while (!Qk && Hk() && (kk ? !kk.didTimeout && kk.timeRemaining() > 5 : 10 > mk));
                      Qk || (Hk() ? hk = EQ(Zk) : Gk())
                    };
                  return hk = EQ(Zk), {
                    cancel() {
                      Qk = !0, null == xk || xk.discard(), xk = null, null == hk || hk.cancel(), hk = null
                    },
                    flush() {
                      if (Qk) return;
                      Qk = !0, null == hk || hk.cancel(), hk = null;
                      let mk = 0,
                        Zk = 0;
                      for (; Hk() && 50 > mk;) {
                        xk || Jk();
                        const Gk = xk;
                        if (Gk)
                          if (Math.floor(Gk.remainingRules() / 200) + 1 > 50 - mk) Gk.discard(), xk = null, Zk += 1;
                          else {
                            try {
                              dk()
                            } catch (kk) {
                              null == xk || xk.discard(), xk = null, Zk += 1
                            }
                            mk += 1
                          }
                      }
                      if (Hk() || Zk > 0) {
                        let mk = Zk + (null !== xk ? 1 : 0);
                        for (let Gk = ck; kk.length > Gk; Gk++) null !== kk[Gk] && (mk += 1);
                        Qm(mk), null == xk || xk.discard(), xk = null
                      }
                      Gk()
                    }
                  }
                }(hk, nm, (() => {
                  kk === mk && (kk = void 0)
                }));
                kk = mk
              }
              Ok && em.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && nm.adoptStyleSheets(document.adoptedStyleSheets, aQ.getId(document))
            } finally {
              yk()
            }
          }
        };
        try {
          const mk = [];
          mk.push(HG("pagehide", (() => {
            try {
              null == kk || kk.flush()
            } catch (mk) {}
            kk = void 0
          }), window));
          for (const kk of ["visibilitychange", "freeze", "resume"]) mk.push(HG(kk, Dk, document));
          Hm = kk => {
            const Gk = xm.get(kk);
            Gk && (Gk.forEach((kk => {
              dG(kk);
              const Gk = mk.indexOf(kk); - 1 !== Gk && mk.splice(Gk, 1)
            })), xm.delete(kk))
          }, Jm = () => {
            for (const [mk] of xm) {
              const Gk = aQ.hK(mk);
              if (Gk) try {
                Gk.contentDocument && Gk.contentDocument.defaultView || null == Hm || Hm(mk)
              } catch (kk) {
                null == Hm || Hm(mk)
              } else null == Hm || Hm(mk)
            }
          };
          const ck = kk => {
            var mk;
            return KG(rG)({
              mutationCb: Zm,
              mousemoveCb: (kk, mk) => LQ({
                type: Hk.IncrementalSnapshot,
                data: {
                  source: mk,
                  positions: kk
                }
              }),
              mouseInteractionCb: kk => LQ({
                type: Hk.IncrementalSnapshot,
                data: Qk({
                  source: Jk.MouseInteraction
                }, kk)
              }),
              scrollCb: jm,
              viewportResizeCb: kk => LQ({
                type: Hk.IncrementalSnapshot,
                data: Qk({
                  source: Jk.ViewportResize
                }, kk)
              }),
              inputCb: kk => LQ({
                type: Hk.IncrementalSnapshot,
                data: Qk({
                  source: Jk.Input
                }, kk)
              }),
              mediaInteractionCb: kk => LQ({
                type: Hk.IncrementalSnapshot,
                data: Qk({
                  source: Jk.MediaInteraction
                }, kk)
              }),
              styleSheetRuleCb: kk => LQ({
                type: Hk.IncrementalSnapshot,
                data: Qk({
                  source: Jk.StyleSheetRule
                }, kk)
              }),
              styleDeclarationCb: kk => LQ({
                type: Hk.IncrementalSnapshot,
                data: Qk({
                  source: Jk.StyleDeclaration
                }, kk)
              }),
              canvasMutationCb: Mm,
              fontCb: kk => LQ({
                type: Hk.IncrementalSnapshot,
                data: Qk({
                  source: Jk.Font
                }, kk)
              }),
              selectionCb(kk) {
                LQ({
                  type: Hk.IncrementalSnapshot,
                  data: Qk({
                    source: Jk.Selection
                  }, kk)
                })
              },
              customElementCb(kk) {
                LQ({
                  type: Hk.IncrementalSnapshot,
                  data: Qk({
                    source: Jk.CustomElement
                  }, kk)
                })
              },
              blockClass: Zk,
              ignoreClass: Mk,
              ignoreSelector: nk,
              maskTextClass: ek,
              maskTextSelector: Xk,
              maskInputOptions: km,
              inlineStylesheet: Uk,
              sampling: vk,
              recordDOM: Ek,
              recordCanvas: Yk,
              canvasMaskingConfigured: Um,
              inlineImages: Bk,
              userTriggeredOnInput: bk,
              collectFonts: tk,
              doc: kk,
              maskInputFn: Ck,
              maskTextFn: Rk,
              maskAllElementAttributes: Pk,
              maskAttributeFn: Lk,
              keepIframeSrcFn: Wk,
              blockSelector: jk,
              slimDOMOptions: Gm,
              dataURLOptions: fk,
              mirror: aQ,
              iframeManager: em,
              stylesheetManager: nm,
              shadowDomManager: gm,
              processedNodeManager: Xm,
              canvasManager: IQ,
              ignoreCSSAttributes: Vk,
              attributeFilter: zk,
              plugins: (null == Nk || null === (mk = Nk.filter((kk => kk.observer))) || void 0 === mk ? void 0 : mk.map((kk => ({
                name: kk.name,
                observer: kk.observer,
                options: kk.options,
                callback: mk => LQ({
                  type: Hk.Plugin,
                  data: {
                    plugin: kk.name,
                    payload: mk
                  }
                })
              })))) || []
            }, ik)
          };
          em.addLoadListener((kk => {
            try {
              const Gk = aQ.getId(kk),
                Qk = ck(kk.contentDocument);
              if ("function" == typeof Qk && (mk.push(Qk), -1 !== Gk)) {
                let kk = xm.get(Gk);
                kk || (kk = new Set, xm.set(Gk, kk)), kk.add(Qk)
              }
            } catch (mk) {
              console.warn(mk)
            }
          })), em.addPageHideListener((kk => {
            const mk = aQ.getId(kk);
            null == Hm || Hm(mk), WG(kk)
          }));
          let xk = -1;
          const dk = kk => LQ({
              type: Hk.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: kk
              }
            }),
            gk = () => {
              var kk, mk, Gk, Qk;
              const hk = document,
                ck = null !== (kk = null !== (mk = null !== (Gk = null !== (Qk = hk.fullscreenElement) && void 0 !== Qk ? Qk : hk.webkitFullscreenElement) && void 0 !== Gk ? Gk : hk.mozFullScreenElement) && void 0 !== mk ? mk : hk.msFullscreenElement) && void 0 !== kk ? kk : null,
                Hk = ck ? aQ.getId(ck) : -1;
              Hk !== xk && (-1 !== xk && dk({
                id: xk,
                enter: !1
              }), xk = Hk, -1 !== Hk && dk({
                id: Hk,
                enter: !0
              }))
            },
            lk = () => {
              if (Gk || hk) return;
              if (hk = !0, iQ(), Gk) return;
              const kk = ck(document);
              Gk ? "function" == typeof kk && ZG([kk]) : ("function" == typeof kk && mk.push(kk), mk.push(HG("fullscreenchange", gk)), mk.push(HG("webkitfullscreenchange", gk)), mk.push(HG("mozfullscreenchange", gk)), mk.push(HG("MSFullscreenChange", gk)), uQ = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? lk() : (mk.push(HG("DOMContentLoaded", (() => {
            LQ({
              type: Hk.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === Kk && setTimeout(lk, 0)
          }))), mk.push(HG("load", (() => {
            LQ({
              type: Hk.Load,
              data: {}
            }), "load" === Kk && lk()
          }), window))), () => {
            Gk = !0;
            try {
              null == kk || kk.flush()
            } catch (mk) {}
            kk = void 0, ZG(mk), Xm.destroy(), em.removeLoadListener(), em.destroy(), xm.clear(), gm.reset(), aQ.reset(), uQ = !1, uG = void 0
          }
        } catch (mk) {
          console.warn(mk)
        }
      }
      YQ.addCustomEvent = (kk, mk) => {
        if (!uQ) throw new Error("please add custom event after start recording");
        LQ({
          type: Hk.Custom,
          data: {
            tag: kk,
            payload: mk
          }
        })
      }, YQ.freezePage = () => {
        bG.forEach((kk => kk.freeze()))
      }, YQ.takeFullSnapshot = kk => {
        if (!uQ) throw new Error("please take full snapshot after start recording");
        iQ(kk)
      }, YQ.isRecording = () => uQ, YQ.mirror = aQ, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var OQ = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${OQ.source}`, "i"), new RegExp(OQ.source, "gi"), "0".repeat(32), "0".repeat(16);
      var KQ = Object.create(null);

      function bQ(kk) {
        return bQ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
          return typeof kk
        } : function(kk) {
          return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
        }, bQ(kk)
      }

      function tQ(kk, mk, Gk) {
        return (mk = function(kk) {
          var mk = function(kk) {
            if ("object" != bQ(kk) || !kk) return kk;
            var mk = kk[Symbol.toPrimitive];
            if (void 0 !== mk) {
              var Gk = mk.call(kk, "string");
              if ("object" != bQ(Gk)) return Gk;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(kk)
          }(kk);
          return "symbol" == bQ(mk) ? mk : mk + ""
        }(mk)) in kk ? Object.defineProperty(kk, mk, {
          value: Gk,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : kk[mk] = Gk, kk
      }
      KQ.Node = Object.create(null), KQ.ShadowRoot = Object.create(null), KQ.MutationObserver = Object.create(null), KQ.Element = Object.create(null);
      var BQ = class {
          constructor(kk) {
            tQ(this, "fileName", void 0), tQ(this, "functionName", void 0), tQ(this, "lineNumber", void 0), tQ(this, "columnNumber", void 0), this.fileName = kk.fileName || "", this.functionName = kk.functionName || "", this.lineNumber = kk.lineNumber, this.columnNumber = kk.columnNumber
          }
          toString() {
            const kk = this.lineNumber || "",
              mk = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${kk}:${mk})` : `${this.fileName}:${kk}:${mk}`
          }
        },
        NQ = /(^|@)\S+:\d+/,
        WQ = /^\s*at .*(\S+:\d+|\(native\))/m,
        VQ = /^(eval@)?(\[native code])?$/,
        zQ = {
          parse(kk) {
            return kk ? void 0 !== kk.stacktrace || void 0 !== kk["opera#sourceloc"] ? this.parseOpera(kk) : kk.stack && kk.stack.match(WQ) ? this.parseV8OrIE(kk) : kk.stack ? this.parseFFOrSafari(kk) : [] : []
          },
          extractLocation(kk) {
            if (-1 === kk.indexOf(":")) return [kk];
            const mk = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(kk.replace(/[()]/g, ""));
            if (!mk) throw new Error(`Cannot parse given url: ${kk}`);
            return [mk[1], mk[2] || void 0, mk[3] || void 0]
          },
          parseV8OrIE(kk) {
            return kk.stack.split("\n").filter((function(kk) {
              return !!kk.match(WQ)
            }), this).map((function(kk) {
              kk.indexOf("(eval ") > -1 && (kk = kk.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let mk = kk.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const Gk = mk.match(/ (\((.+):(\d+):(\d+)\)$)/);
              mk = Gk ? mk.replace(Gk[0], "") : mk;
              const Qk = mk.split(/\s+/).slice(1),
                hk = this.extractLocation(Gk ? Gk[1] : Qk.pop());
              return new BQ({
                functionName: Qk.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(hk[0]) > -1 ? void 0 : hk[0],
                lineNumber: hk[1],
                columnNumber: hk[2]
              })
            }), this)
          },
          parseFFOrSafari(kk) {
            return kk.stack.split("\n").filter((function(kk) {
              return !kk.match(VQ)
            }), this).map((function(kk) {
              if (kk.indexOf(" > eval") > -1 && (kk = kk.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === kk.indexOf("@") && -1 === kk.indexOf(":")) return new BQ({
                functionName: kk
              });
              {
                const mk = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  Gk = kk.match(mk),
                  Qk = Gk && Gk[1] ? Gk[1] : void 0,
                  hk = this.extractLocation(kk.replace(mk, ""));
                return new BQ({
                  functionName: Qk,
                  fileName: hk[0],
                  lineNumber: hk[1],
                  columnNumber: hk[2]
                })
              }
            }), this)
          },
          parseOpera(kk) {
            return !kk.stacktrace || kk.message.indexOf("\n") > -1 && kk.message.split("\n").length > kk.stacktrace.split("\n").length ? this.parseOpera9(kk) : kk.stack ? this.parseOpera11(kk) : this.parseOpera10(kk)
          },
          parseOpera9(kk) {
            const mk = /Line (\d+).*script (?:in )?(\S+)/i,
              Gk = kk.message.split("\n"),
              Qk = [];
            for (let hk = 2, ck = Gk.length; ck > hk; hk += 2) {
              const kk = mk.exec(Gk[hk]);
              kk && Qk.push(new BQ({
                fileName: kk[2],
                lineNumber: parseFloat(kk[1])
              }))
            }
            return Qk
          },
          parseOpera10(kk) {
            const mk = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              Gk = kk.stacktrace.split("\n"),
              Qk = [];
            for (let hk = 0, ck = Gk.length; ck > hk; hk += 2) {
              const kk = mk.exec(Gk[hk]);
              kk && Qk.push(new BQ({
                functionName: kk[3] || void 0,
                fileName: kk[2],
                lineNumber: parseFloat(kk[1])
              }))
            }
            return Qk
          },
          parseOpera11(kk) {
            return kk.stack.split("\n").filter((function(kk) {
              return !!kk.match(NQ) && !kk.match(/^Error created at/)
            }), this).map((function(kk) {
              const mk = kk.split("@"),
                Gk = this.extractLocation(mk.pop());
              return new BQ({
                functionName: (mk.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: Gk[0],
                lineNumber: Gk[1],
                columnNumber: Gk[2]
              })
            }), this)
          }
        };

      function AQ(kk) {
        if (!kk || !kk.outerHTML) return "";
        let mk = "";
        for (; kk.parentElement;) {
          let Gk = kk.localName;
          if (!Gk) break;
          Gk = Gk.toLowerCase();
          const Qk = kk.parentElement,
            hk = [];
          if (Qk.children && Qk.children.length > 0)
            for (let kk = 0; Qk.children.length > kk; kk++) {
              const mk = Qk.children[kk];
              mk.localName && mk.localName.toLowerCase && mk.localName.toLowerCase() === Gk && hk.push(mk)
            }
          hk.length > 1 && (Gk += `:eq(${hk.indexOf(kk)})`), mk = Gk + (mk ? ">" + mk : ""), kk = Qk
        }
        return mk
      }

      function yQ(kk) {
        return Array.isArray(kk)
      }

      function FQ(kk) {
        return "object" == typeof kk && null !== kk && !yQ(kk)
      }

      function fQ(kk, mk) {
        if (0 === mk) return !0;
        const Gk = Object.keys(kk);
        for (const Qk of Gk)
          if (FQ(kk[Qk]) && fQ(kk[Qk], mk - 1)) return !0;
        return !1
      }

      function rQ(kk, mk) {
        const Gk = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(Gk, mk);
        const Qk = [],
          hk = [];
        return JSON.stringify(kk, (function(kk, mk) {
          if (Qk.length > 0) {
            const Gk = Qk.indexOf(this);
            ~Gk ? Qk.splice(Gk + 1) : Qk.push(this), ~Gk ? hk.splice(Gk, 1 / 0, kk) : hk.push(kk), ~Qk.indexOf(mk) && (mk = Qk[0] === mk ? "[Circular ~]" : "[Circular ~." + hk.slice(0, Qk.indexOf(mk)).join(".") + "]")
          } else Qk.push(mk);
          if (null === mk) return mk;
          if (void 0 === mk) return "undefined";
          if (FQ(ck = mk) && Object.keys(ck).length > Gk.numOfKeysLimit || "function" == typeof ck || FQ(ck) && fQ(ck, Gk.depthOfLimit)) return function(kk) {
            let mk = kk.toString();
            return Gk.stringLengthLimit && mk.length > Gk.stringLengthLimit && (mk = `${mk.slice(0,Gk.stringLengthLimit)}...`), mk
          }(mk);
          var ck;
          if ("bigint" == typeof mk) return mk.toString() + "n";
          if (mk instanceof Event) {
            const kk = {};
            for (const Gk in mk) {
              const Qk = mk[Gk];
              kk[Gk] = yQ(Qk) ? AQ(Qk.length ? Qk[0] : null) : Qk
            }
            return kk
          }
          return mk instanceof Node ? mk instanceof HTMLElement ? mk ? mk.outerHTML : "" : mk.nodeName : mk instanceof Error ? mk.stack ? mk.stack + "\nEnd of stack for Error object" : mk.name + ": " + mk.message : mk
        }))
      }
      var sQ = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function kh(kk, mk, Gk) {
        const Qk = Gk ? Object.assign({}, sQ, Gk) : sQ,
          hk = Qk.logger;
        if (!hk) return () => {};
        let ck;
        ck = "string" == typeof hk ? mk[hk] : hk;
        let xk = 0,
          Hk = !1,
          Jk = !0;
        const dk = [];
        if (Qk.level.includes("error")) {
          const Gk = mk => {
            const Gk = mk.message;
            kk({
              level: "error",
              trace: zQ.parse(mk.error).map((kk => kk.toString())),
              payload: [rQ(Gk, Qk.stringifyOptions)]
            })
          };
          mk.addEventListener("error", Gk), dk.push((() => {
            mk.removeEventListener("error", Gk)
          }));
          const hk = mk => {
            let Gk, hk;
            mk.reason instanceof Error ? (Gk = mk.reason, hk = [rQ(`Uncaught (in promise) ${Gk.name}: ${Gk.message}`, Qk.stringifyOptions)]) : (Gk = new Error, hk = [rQ("Uncaught (in promise)", Qk.stringifyOptions), rQ(mk.reason, Qk.stringifyOptions)]), kk({
              level: "error",
              trace: zQ.parse(Gk).map((kk => kk.toString())),
              payload: hk
            })
          };
          mk.addEventListener("unhandledrejection", hk), dk.push((() => {
            mk.removeEventListener("unhandledrejection", hk)
          }))
        }
        for (const jk of Qk.level) dk.push(Zk(ck, jk));
        return () => {
          Jk = !1, dk.forEach((kk => kk()))
        };

        function Zk(mk, Gk) {
          return mk[Gk] ? function(hk, ck) {
            try {
              if (!(ck in hk)) return () => {};
              const dk = hk[ck],
                Zk = {
                  next: dk
                },
                jk = (hk => function() {
                  for (var ck = arguments.length, dk = new Array(ck), Zk = 0; Zk < ck; Zk++) dk[Zk] = arguments[Zk];
                  if (hk.apply(mk, dk), Jk && !("assert" === Gk && dk[0] || Hk)) {
                    Hk = !0;
                    try {
                      const mk = zQ.parse(new Error).map((kk => kk.toString())).splice(1),
                        hk = ("assert" === Gk ? dk.slice(1) : dk).map((kk => rQ(kk, Qk.stringifyOptions)));
                      xk++, Qk.lengthThreshold > xk ? kk({
                        level: Gk,
                        trace: mk,
                        payload: hk
                      }) : xk === Qk.lengthThreshold && kk({
                        level: "warn",
                        trace: [],
                        payload: [rQ("The number of log records reached the threshold.")]
                      })
                    } catch (kk) {
                      hk.apply(mk, ["rrweb logger error:", kk, ...dk])
                    } finally {
                      Hk = !1
                    }
                  }
                })((function() {
                  for (var kk = arguments.length, mk = new Array(kk), Gk = 0; Gk < kk; Gk++) mk[Gk] = arguments[Gk];
                  return Zk.next.apply(this, mk)
                }));
              return "function" == typeof jk && (jk.prototype = jk.prototype || {}, Object.defineProperties(jk, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: dk
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: Zk
                }
              })), hk[ck] = jk, () => {
                if (hk[ck] === jk) return void(hk[ck] = Zk.next);
                const kk = kk => {
                  var mk;
                  return "function" == typeof kk ? null !== (mk = kk.__rrweb_layer__) && void 0 !== mk ? mk : kk.__posthog_layer__ : void 0
                };
                let mk = hk[ck],
                  Gk = kk(mk);
                for (; Gk;) {
                  if (Gk.next === jk) return void(Gk.next = Zk.next);
                  mk = Gk.next, Gk = kk(mk)
                }
              }
            } catch (kk) {
              return () => {}
            }
          }(mk, Gk) : () => {}
        }
      }
      const mh = "u" > typeof window ? window : void 0,
        Gh = "u" > typeof globalThis ? globalThis : mh,
        Qh = null == Gh ? void 0 : Gh.document,
        hh = null == Gh ? void 0 : Gh.location;
      null != Gh && Gh.XMLHttpRequest && new Gh.XMLHttpRequest;
      const ch = "undefined" != typeof globalThis ? globalThis : mh;
      ch && "undefined" == typeof self && (ch.self = ch), ch && "undefined" == typeof File && (ch.File = function() {});
      const xh = null != mh ? mh : {},
        Hh = Object.prototype,
        Jh = Hh.hasOwnProperty,
        dh = Hh.toString,
        Zh = Array.isArray || function(kk) {
          return "[object Array]" === dh.call(kk)
        },
        jh = kk => "function" == typeof kk,
        Mh = kk => kk === Object(kk) && !Zh(kk),
        nh = kk => void 0 === kk,
        eh = kk => "[object String]" == dh.call(kk),
        Xh = kk => null === kk,
        Uh = kk => nh(kk) || Xh(kk),
        gh = kk => "[object Number]" == dh.call(kk) && kk == kk,
        lh = kk => "[object Boolean]" === dh.call(kk),
        ph = kk => kk instanceof FormData;

      function qh(kk, mk, Gk, Qk, hk) {
        return mk > Gk && (Qk.warn("min cannot be greater than max."), mk = Gk), gh(kk) ? kk > Gk ? (Qk.warn(" cannot be  greater than max: " + Gk + ". Using max value instead."), Gk) : mk > kk ? (Qk.warn(" cannot be less than min: " + mk + ". Using min value instead."), mk) : kk : (Qk.warn(" must be a number. using max or fallback. max: " + Gk + ", fallback: " + hk), qh(null != hk ? hk : Gk, mk, Gk, Qk))
      }
      var Ch = class {
        constructor(kk) {
          this.C = {}, this.I = kk.I, this.R = qh(kk.bucketSize, 0, 100, kk.A), this.$ = qh(kk.refillRate, 0, this.R, kk.A), this.O = qh(kk.refillInterval, 0, 864e5, kk.A)
        }
        F(kk, mk) {
          const Gk = Math.floor((mk - kk.lastAccess) / this.O);
          Gk > 0 && (kk.tokens = Math.min(kk.tokens + Gk * this.$, this.R), kk.lastAccess = kk.lastAccess + Gk * this.O)
        }
        consumeRateLimit(kk) {
          var mk;
          const Gk = Date.now(),
            Qk = String(kk);
          let hk = this.C[Qk];
          return hk ? this.F(hk, Gk) : (hk = {
            tokens: this.R,
            lastAccess: Gk
          }, this.C[Qk] = hk), 0 === hk.tokens || (hk.tokens--, 0 === hk.tokens && (null === (mk = this.I) || void 0 === mk || mk.call(this, kk)), 0 === hk.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function oh(kk) {
        return kk ? kk.split("#")[0] : kk
      }
      const Rh = "NativeGzipValidationError";
      let Ph;
      const Lh = kk => {
          throw function(kk, mk) {
            const Gk = new Error(mk);
            try {
              Object.defineProperty(Gk, "name", {
                value: kk,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (kk) {}
            return Gk
          }(Rh, `Native gzip produced invalid output: ${kk}`)
        },
        ih = (Ih = ck((function*(kk, mk) {
          18 > kk.size && Lh("too-short");
          const Gk = new Uint8Array(yield kk.slice(0, 10).arrayBuffer());
          var Qk;
          (2 > (Qk = Gk).length || 31 !== Qk[0] || 139 !== Qk[1] || 8 !== Gk[2]) && Lh("invalid-header");
          const hk = new DataView(yield kk.slice(kk.size - 8).arrayBuffer());
          hk.getUint32(0, !0) !== (kk => {
            const mk = (() => {
              if (Ph) return Ph;
              Ph = [];
              for (let kk = 0; 256 > kk; kk++) {
                let mk = kk;
                for (let kk = 0; 8 > kk; kk++) mk = 1 & mk ? 3988292384 ^ mk >>> 1 : mk >>> 1;
                Ph[kk] = mk >>> 0
              }
              return Ph
            })();
            let Gk = 4294967295;
            for (let Qk = 0; kk.length > Qk; Qk++) Gk = mk[255 & (Gk ^ kk[Qk])] ^ Gk >>> 8;
            return (4294967295 ^ Gk) >>> 0
          })(mk) && Lh("invalid-crc");
          const ck = mk.length >>> 0;
          hk.getUint32(4, !0) !== ck && Lh("invalid-size")
        })), function(kk, mk) {
          return Ih.apply(this, arguments)
        });
      var Ih;

      function Th() {
        return Th = ck((function*(kk) {
          let mk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            Gk = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const mk = (new TextEncoder).encode(kk),
              Gk = new globalThis.CompressionStream("gzip"),
              hk = Gk.writable.getWriter(),
              xk = hk.write(mk).then((() => hk.close())).catch((Qk = ck((function*(kk) {
                try {
                  yield hk.abort(kk)
                } catch (kk) {}
                throw kk
              })), function(kk) {
                return Qk.apply(this, arguments)
              })),
              Hk = new Response(Gk.readable).blob(),
              [Jk] = yield Promise.all([Hk, xk]);
            return yield ih(Jk, mk), Jk
          } catch (kk) {
            if (null == Gk ? void 0 : Gk.rethrow) throw kk;
            return mk && console.error("Failed to gzip compress data", kk), null
          }
          var Qk
        })), Th.apply(this, arguments)
      }
      const vh = "0.9.4",
        Sh = {
          DEBUG: !1,
          LIB_VERSION: vh,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: vh
        },
        uh = function(kk) {
          let {
            debugEnabled: mk
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const Gk = {
            N(Gk) {
              let Qk;
              try {
                Qk = typeof window > "u" ? void 0 : window
              } catch (kk) {
                return
              }
              for (var hk = arguments.length, ck = new Array(hk > 1 ? hk - 1 : 0), xk = 1; xk < hk; xk++) ck[xk - 1] = arguments[xk];
              Qk && (Sh.DEBUG || Qk.POSTHOG_DEBUG || mk) && !nh(Qk.console) && Qk.console && ("__rrweb_original__" in Qk.console[Gk] ? Qk.console[Gk].__rrweb_original__ : Qk.console[Gk])(kk, ...ck)
            },
            debug() {
              for (var kk = arguments.length, mk = new Array(kk), Qk = 0; Qk < kk; Qk++) mk[Qk] = arguments[Qk];
              Gk.N("debug", ...mk)
            },
            info() {
              for (var kk = arguments.length, mk = new Array(kk), Qk = 0; Qk < kk; Qk++) mk[Qk] = arguments[Qk];
              Gk.N("log", ...mk)
            },
            warn() {
              for (var kk = arguments.length, mk = new Array(kk), Qk = 0; Qk < kk; Qk++) mk[Qk] = arguments[Qk];
              Gk.N("warn", ...mk)
            },
            error() {
              for (var kk = arguments.length, mk = new Array(kk), Qk = 0; Qk < kk; Qk++) mk[Qk] = arguments[Qk];
              Gk.N("error", ...mk)
            },
            critical() {
              for (var mk = arguments.length, Gk = new Array(mk), Qk = 0; Qk < mk; Qk++) Gk[Qk] = arguments[Qk];
              console.error(kk, ...Gk)
            },
            uninitializedWarning(kk) {
              Gk.error(`You must initialize PostHog before calling ${kk}`)
            },
            createLogger: (mk, Gk) => uh(`${kk} ${mk}`, Gk)
          };
          return Gk
        },
        Dh = uh("[PostHog.js]"),
        ah = Dh.createLogger;

      function wh(kk, mk) {
        if (!Uh(kk))
          if (Zh(kk)) kk.forEach(mk);
          else if (ph(kk)) kk.forEach(((kk, Gk) => mk(kk, Gk)));
        else
          for (const Gk in kk) Jh.call(kk, Gk) && mk(kk[Gk], Gk)
      }

      function Eh(kk, mk, Gk, Qk) {
        const {
          capture: hk = !1,
          passive: ck = !0
        } = null != Qk ? Qk : {};
        null == kk || kk.addEventListener(mk, Gk, {
          capture: hk,
          passive: ck
        })
      }
      const Yh = ["localhost", "127.0.0.1"],
        Oh = kk => {
          const mk = null == Qh ? void 0 : Qh.createElement("a");
          return nh(mk) ? null : (mk.href = kk, mk)
        },
        Kh = () => {},
        bh = kk => {
          var mk;
          if (jh(kk)) return null !== (mk = kk.__posthog_layer__) && void 0 !== mk ? mk : kk.__rrweb_layer__
        };

      function th(kk, mk, Gk) {
        try {
          if (!(mk in kk)) return Kh;
          const Qk = {
              next: kk[mk]
            },
            hk = Gk((function() {
              for (var kk = arguments.length, mk = new Array(kk), Gk = 0; Gk < kk; Gk++) mk[Gk] = arguments[Gk];
              return Qk.next.apply(this, mk)
            }));
          return jh(hk) && (hk.prototype = hk.prototype || {}, Object.defineProperties(hk, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: Qk
            }
          })), kk[mk] = hk, () => {
            if (kk[mk] === hk) return void(kk[mk] = Qk.next);
            let Gk = kk[mk],
              ck = bh(Gk);
            for (; ck;) {
              if (ck.next === hk) return void(ck.next = Qk.next);
              Gk = ck.next, ck = bh(Gk)
            }
          }
        } catch (kk) {
          return Kh
        }
      }

      function Bh(kk, mk) {
        var Gk;
        const Qk = function(kk) {
            try {
              return "string" == typeof kk ? new URL(kk).hostname : "url" in kk ? new URL(kk.url).hostname : kk.hostname
            } catch (kk) {
              return null
            }
          }(kk),
          hk = {
            hostname: Qk,
            isHostDenied: !1
          };
        if (!(null === (Gk = mk.payloadHostDenyList) || void 0 === Gk ? void 0 : Gk.length) || !(null == Qk ? void 0 : Qk.trim().length)) return hk;
        for (const ck of mk.payloadHostDenyList)
          if (Qk.endsWith(ck)) return {
            hostname: Qk,
            isHostDenied: !0
          };
        return hk
      }

      function Nh(kk) {
        var mk;
        const Gk = null == mh || null === (mk = mh.location) || void 0 === mk ? void 0 : mk.href;
        return nh(Gk) ? void 0 : function(kk, mk) {
          var Gk;
          const Qk = null == kk || null === (Gk = kk.config) || void 0 === Gk ? void 0 : Gk.get_current_url;
          if (!jh(Qk)) return mk;
          try {
            const kk = Qk(mk);
            return eh(kk) && kk ? kk : mk
          } catch (kk) {
            return Dh.error("Error in get_current_url, falling back to window.location.href", kk), mk
          }
        }(kk, Gk)
      }
      const Wh = "$stored_person_properties",
        Vh = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        zh = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        Ah = [16, 15, 14, 13],
        yh = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        Fh = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        fh = /[0-9A-Za-z_]/;

      function rh(kk) {
        let mk = 0,
          Gk = !1;
        for (let Qk = kk.length - 1; Qk >= 0; Qk--) {
          let hk = kk.charCodeAt(Qk) - 48;
          Gk && (hk *= 2, hk > 9 && (hk -= 9)), mk += hk, Gk = !Gk
        }
        return mk % 10 == 0
      }
      const sh = 1e6;

      function kc(kk) {
        var mk;
        return Math.min(sh, null !== (mk = kk.payloadSizeLimitBytes) && void 0 !== mk ? mk : sh)
      }
      const mc = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: kk => kk,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: sh,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        Gc = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        Qc = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        hc = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        cc = kk => {
          Uh(kk) || wh(Object.keys(kk), (mk => {
            (kk => {
              const mk = kk.toLowerCase();
              return Gc.includes(mk) || hc.some((kk => mk.includes(kk)))
            })(mk) && (kk[mk] = "redacted")
          }))
        },
        xc = ["/s/", "/e/", "/i/"];

      function Hc(kk, mk, Gk, Qk) {
        if (Uh(kk)) return kk;
        let hk = (null == mk ? void 0 : mk["content-length"]) || function(kk) {
          return new Blob([kk]).size
        }(kk);
        return eh(hk) && (hk = parseInt(hk)), hk > Gk ? `[SessionRecording] ${Qk} body too large to record (${hk} bytes)` : kk
      }

      function Jc(kk, mk) {
        if (Uh(kk)) return kk;
        let Gk = kk;
        return function(kk) {
          let mk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (Uh(kk)) return !1;
          if (eh(kk)) {
            if (kk = kk.trim(), mk ? Vh.test((kk || "").replace(/[- ]/g, "")) : function(kk) {
                let mk;
                for (zh.lastIndex = 0; mk = zh.exec(kk);) {
                  const kk = mk[2];
                  if (!kk) continue;
                  const Gk = kk.replace(/[- ]/g, "");
                  for (let mk = 0; Gk.length > mk; mk++)
                    for (const kk of Ah) {
                      const Qk = mk + kk;
                      if (Gk.length >= Qk) {
                        const kk = Gk.slice(mk, Qk);
                        if (Vh.test(kk) && rh(kk)) return !0
                      }
                    }
                }
                return !1
              }(kk)) return !1;
            if (mk ? yh.test(kk) : function(kk) {
                let mk;
                for (Fh.lastIndex = 0; mk = Fh.exec(kk);) {
                  const kk = mk[1],
                    Gk = mk[3];
                  if (!(kk && Gk && fh.test(kk) && fh.test(Gk))) return !0
                }
                return !1
              }(kk)) return !1
          }
          return !0
        }(Gk, !1) || (Gk = "[SessionRecording] " + mk + " body redacted"), wh(Qc, (kk => {
          (null == Gk ? void 0 : Gk.length) && -1 !== (null == Gk ? void 0 : Gk.indexOf(kk)) && (Gk = "[SessionRecording] " + mk + " body redacted as might contain: " + kk)
        })), Gk
      }
      const dc = new WeakSet,
        Zc = ah("[Recorder]"),
        jc = kk => "navigation" === kk.entryType,
        Mc = kk => "resource" === kk.entryType,
        nc = () => {};

      function ec(kk, mk) {
        var Gk;
        return jc(mk) && "complete" === (null === (Gk = kk.document) || void 0 === Gk ? void 0 : Gk.readyState) && mk.loadEventEnd > 0
      }

      function Xc(kk, mk) {
        return mk.recordInitialRequests ? kk.performance.getEntries().filter((Gk => ec(kk, Gk) || Mc(Gk) && mk.initiatorTypes.includes(Gk.initiatorType))) : mk.performanceEntryTypeToObserve.includes("navigation") ? function(kk) {
          var mk;
          return "complete" !== (null === (mk = kk.document) || void 0 === mk ? void 0 : mk.readyState) ? [] : kk.performance.getEntriesByType("navigation").filter((mk => ec(kk, mk)))
        }(kk) : []
      }

      function Uc(kk, mk) {
        return !!mk && (lh(mk) || mk[kk])
      }

      function gc(kk) {
        if ("undefined" == typeof Request) return !1;
        if (kk instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(kk)
        } catch (kk) {
          return !1
        }
      }
      const lc = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function pc(kk) {
        let {
          type: mk,
          recordBody: Gk,
          headers: Qk,
          url: hk
        } = kk;

        function ck(kk) {
          const mk = Object.keys(Qk).find((kk => "content-type" === kk.toLowerCase())),
            Gk = mk && Qk[mk];
          return kk.some((kk => null == Gk ? void 0 : Gk.toLowerCase().includes(kk)))
        }
        if (!Gk) return !1;
        if (function kk(mk) {
            try {
              return "string" == typeof mk ? mk.startsWith("blob:") : mk instanceof URL ? "blob:" === mk.protocol : !!gc(mk) && kk(mk.url)
            } catch (kk) {
              return !1
            }
          }(hk)) return !1;
        if (ck(lc)) return !1;
        if (lh(Gk)) return !0;
        if (Zh(Gk)) return ck(Gk);
        const xk = Gk[mk];
        return lh(xk) ? xk : ck(xk)
      }

      function qc(kk, mk, Gk, Qk, hk) {
        return Cc.apply(this, arguments)
      }

      function Cc() {
        return Cc = ck((function*(kk, mk, Gk, Qk, hk) {
          let ck = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (ck > 10) return Zc.warn("Failed to get performance entry for request", {
            url: Gk,
            initiatorType: mk
          }), null;
          const xk = function(kk, mk) {
            for (let Gk = kk.length - 1; Gk >= 0; Gk -= 1)
              if (mk(kk[Gk])) return kk[Gk]
          }(kk.performance.getEntriesByName(Gk), (kk => Mc(kk) && kk.initiatorType === mk && (nh(Qk) || kk.startTime >= Qk) && (nh(hk) || hk >= kk.startTime)));
          return xk || (yield new Promise((kk => setTimeout(kk, 50 * ck))), qc(kk, mk, Gk, Qk, hk, ck + 1))
        })), Cc.apply(this, arguments)
      }

      function oc(kk) {
        let {
          body: mk,
          options: Gk,
          url: Qk
        } = kk;
        if (Uh(mk)) return null;
        const {
          hostname: hk,
          isHostDenied: ck
        } = Bh(Qk, Gk);
        if (ck) return hk + " is in deny list";
        if (eh(mk)) return mk;
        if ((kk => "u" > typeof Document && kk instanceof Document)(mk)) return mk.textContent;
        if (ph(mk)) return function(kk) {
          let mk, Gk, Qk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const hk = [];
          return wh(kk, (function(kk, Qk) {
            nh(kk) || nh(Qk) || "undefined" === Qk || (mk = encodeURIComponent((kk => kk instanceof File)(kk) ? kk.name : kk.toString()), Gk = encodeURIComponent(Qk), hk[hk.length] = Gk + "=" + mk)
          })), hk.join(Qk)
        }(mk);
        if (Mh(mk)) try {
          return JSON.stringify(mk)
        } catch (mk) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(mk)
      }

      function Rc(kk, mk) {
        let {
          entry: Gk,
          method: hk,
          status: ck,
          networkRequest: xk,
          isInitial: Hk,
          start: Jk,
          end: dk,
          url: Zk,
          initiatorType: jk
        } = mk;
        Jk = Gk ? Gk.startTime : Jk, dk = Gk ? Gk.responseEnd : dk;
        const Mk = Math.floor(Date.now() - kk.performance.now()),
          nk = Math.floor(Mk + (Jk || 0)),
          ek = [Qk(Qk({}, Gk ? JSON.parse(JSON.stringify(Gk.toJSON())) : {
            name: Zk
          }), {}, {
            startTime: nh(Jk) ? void 0 : Math.round(Jk),
            endTime: nh(dk) ? void 0 : Math.round(dk),
            timeOrigin: Mk,
            timestamp: nk,
            method: hk,
            initiatorType: jk || (Gk ? Gk.initiatorType : void 0),
            status: ck,
            requestHeaders: xk.requestHeaders,
            requestBody: xk.requestBody,
            responseHeaders: xk.responseHeaders,
            responseBody: xk.responseBody,
            isInitial: Hk
          })];
        if ((kk => !Xh(kk) && ("navigation" === kk.entryType || "resource" === kk.entryType))(Gk))
          for (const Qk of Gk.serverTiming || []) ek.push({
            timeOrigin: Mk,
            timestamp: nk,
            startTime: Math.round(Gk.startTime),
            name: Qk.name,
            duration: Qk.duration,
            entryType: "serverTiming"
          });
        return ek
      }
      const Pc = ["video/", "audio/"];

      function Lc(kk) {
        return Mh(kk) && jh(kk.getReader) && jh(kk.tee)
      }
      const ic = "[SessionReplay] Timeout while trying to read body",
        Ic = "[SessionReplay] Failed to read body";

      function Tc(kk) {
        return `${Ic}: ${kk}`
      }

      function vc(kk) {
        return `[SessionReplay] Body too large to record (> ${kk} bytes)`
      }

      function Sc(kk, mk) {
        if (!mk.streamNetworkBody) return function(kk) {
          return new Promise((mk => {
            const Gk = setTimeout((() => mk(ic)), 500);
            try {
              kk.clone().text().then((kk => mk(kk)), (kk => mk(Tc(kk)))).finally((() => clearTimeout(Gk)))
            } catch (kk) {
              clearTimeout(Gk), mk(Ic)
            }
          }))
        }(kk);
        const Gk = kc(mk);
        return function(kk, mk) {
          try {
            var Gk, Qk;
            const hk = null === (Gk = kk.headers) || void 0 === Gk || null === (Qk = Gk.get) || void 0 === Qk ? void 0 : Qk.call(Gk, "content-length");
            if (!hk) return !1;
            const ck = parseInt(hk, 10);
            return Number.isFinite(ck) && ck > mk
          } catch (kk) {
            return !1
          }
        }(kk, Gk) ? Promise.resolve(vc(Gk)) : function(kk, mk) {
          return new Promise((Gk => {
            let Qk, hk = !1;

            function ck() {
              try {
                null == Qk || Qk.cancel().catch((() => {}))
              } catch (kk) {}
            }

            function xk(kk) {
              hk || (hk = !0, clearTimeout(Hk), ck(), Gk(kk))
            }
            const Hk = setTimeout((() => xk(ic)), 500);
            let Jk;
            try {
              Jk = kk.clone()
            } catch (kk) {
              return void xk(Ic)
            }
            const dk = Jk.body;
            if (!Lc(dk) || "undefined" == typeof TextDecoder) {
              try {
                Jk.text().then((kk => xk(kk)), (kk => xk(Tc(kk))))
              } catch (kk) {
                xk(Ic)
              }
              return
            }
            try {
              Qk = dk.getReader()
            } catch (kk) {
              return void xk(Ic)
            }
            const Zk = [];
            let jk = 0;
            ! function kk() {
              Qk.read().then((Gk => {
                let {
                  done: Qk,
                  value: Hk
                } = Gk;
                if (hk) ck();
                else if (Qk) xk((new TextDecoder).decode(function(kk, mk) {
                  const Gk = new Uint8Array(mk);
                  let Qk = 0;
                  for (const hk of kk) Gk.set(hk, Qk), Qk += hk.byteLength;
                  return Gk
                }(Zk, jk)));
                else {
                  if (Hk) {
                    if (jk + Hk.byteLength > mk) return void xk(vc(mk));
                    jk += Hk.byteLength, Zk.push(Hk)
                  }
                  kk()
                }
              }), (kk => xk(Tc(kk))))
            }()
          }))
        }(kk, Gk)
      }

      function uc(kk) {
        return Dc.apply(this, arguments)
      }

      function Dc() {
        return (Dc = ck((function*(kk) {
          let {
            r: mk,
            options: Gk,
            url: Qk
          } = kk;
          const {
            hostname: hk,
            isHostDenied: ck
          } = Bh(Qk, Gk);
          return ck ? Promise.resolve(hk + " is in deny list") : Sc(mk, Gk)
        }))).apply(this, arguments)
      }

      function ac(kk) {
        return wc.apply(this, arguments)
      }

      function wc() {
        return (wc = ck((function*(kk) {
          let {
            r: mk,
            options: Gk,
            url: Qk
          } = kk;
          const hk = function(kk) {
            let {
              r: mk,
              options: Gk,
              url: Qk
            } = kk;
            var hk;
            if ("chunked" === mk.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const ck = null === (hk = mk.headers.get("Content-Type")) || void 0 === hk ? void 0 : hk.toLowerCase(),
              xk = Pc.some((kk => null == ck ? void 0 : ck.startsWith(kk)));
            if (ck && xk) return `Content-Type ${ck} is not supported`;
            const {
              hostname: Hk,
              isHostDenied: Jk
            } = Bh(Qk, Gk);
            return Jk ? Hk + " is in deny list" : null
          }({
            r: mk,
            options: Gk,
            url: Qk
          });
          return Xh(hk) ? Sc(mk, Gk) : Promise.resolve(hk)
        }))).apply(this, arguments)
      }
      let Ec = null;

      function Yc(kk, mk, Gk) {
        if (!("performance" in mk)) return () => {};
        if (Ec) return Zc.warn("Network observer already initialised, doing nothing"), () => {};
        const hk = Gk ? Object.assign({}, mc, Gk) : mc;
        let xk = !0,
          Hk = !1;
        const Jk = mk => {
            if (!xk) return;
            const Gk = [];
            let ck = !1;
            mk.requests.forEach((kk => {
              const mk = "serverTiming" === kk.entryType;
              if (mk && ck) return;
              let Qk;
              try {
                Qk = hk.maskRequestFn(kk)
              } catch (kk) {
                return Hk || (Hk = !0, Zc.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(mk || (ck = !0))
              }
              mk || (ck = !Qk || (kk => !!kk && dc.has(kk))(Qk)), Qk && Gk.push(Qk)
            })), Gk.length > 0 && kk(Qk(Qk({}, mk), {}, {
              requests: Gk
            }))
          },
          dk = function(kk, mk, Gk) {
            try {
              kk({
                requests: Xc(mk, Gk).flatMap((kk => Rc(mk, {
                  entry: kk,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (kk) {
              Zc.error("Failed to capture initial performance entries for network capture", kk)
            }
            const Qk = mk.PerformanceObserver,
              hk = null == Qk ? void 0 : Qk.supportedEntryTypes;
            if (!Qk || !Zh(hk)) return;
            const ck = hk.filter((kk => Gk.performanceEntryTypeToObserve.includes(kk)));
            if (!ck.length) return;
            const xk = new Qk((Qk => {
              kk({
                requests: Qk.getEntries().filter((kk => jc(kk) || Mc(kk) && Gk.initiatorTypes.includes(kk.initiatorType) && (kk => !Gk.recordBody && !Gk.recordHeaders || "xmlhttprequest" !== kk.initiatorType && "fetch" !== kk.initiatorType)(kk))).flatMap((kk => Rc(mk, {
                  entry: kk,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return xk.observe({
              entryTypes: ck
            }), () => {
              xk.disconnect()
            }
          }(Jk, mk, hk),
          Zk = hk.recordHeaders || hk.recordBody;
        if (!dk && !Zk) return xk = !1, nc;
        let jk = () => {},
          Mk = () => {};
        return Zk && (jk = function(kk, mk, Gk) {
          if (!Gk.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const Qk = Uc("request", Gk.recordHeaders),
            hk = Uc("response", Gk.recordHeaders),
            ck = th(mk.XMLHttpRequest.prototype, "open", (ck => function(xk, Hk) {
              let Jk = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                dk = arguments.length > 3 ? arguments[3] : void 0,
                Zk = arguments.length > 4 ? arguments[4] : void 0;
              const jk = this;
              try {
                const ck = new Request(Hk),
                  Jk = {};
                let dk, Zk;
                const Mk = {},
                  nk = jk.setRequestHeader.bind(jk);
                jk.setRequestHeader = (kk, mk) => (Mk[kk] = mk, nk(kk, mk)), Qk && (Jk.requestHeaders = Mk);
                const ek = jk.send.bind(jk);
                jk.send = kk => (pc({
                  type: "request",
                  headers: Mk,
                  url: Hk,
                  recordBody: Gk.recordBody
                }) && (Jk.requestBody = oc({
                  body: kk,
                  options: Gk,
                  url: Hk
                })), dk = mk.performance.now(), ek(kk));
                const Xk = () => {
                    jk.removeEventListener("readystatechange", Uk), jk.removeEventListener("error", Xk), jk.removeEventListener("abort", Xk), jk.removeEventListener("timeout", Xk)
                  },
                  Uk = () => {
                    if (jk.readyState !== jk.DONE) return;
                    Xk(), Zk = mk.performance.now();
                    const Qk = {};
                    jk.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((kk => {
                      const mk = kk.split(": "),
                        Gk = mk.shift(),
                        hk = mk.join(": ");
                      Gk && (Qk[Gk] = hk)
                    })), hk && (Jk.responseHeaders = Qk), pc({
                      type: "response",
                      headers: Qk,
                      url: Hk,
                      recordBody: Gk.recordBody
                    }) && (Jk.responseBody = oc({
                      body: jk.response,
                      options: Gk,
                      url: Hk
                    })), qc(mk, "xmlhttprequest", ck.url, dk, Zk).then((Gk => {
                      kk({
                        requests: Rc(mk, {
                          entry: Gk,
                          method: xk,
                          status: null == jk ? void 0 : jk.status,
                          networkRequest: Jk,
                          start: dk,
                          end: Zk,
                          url: Hk.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                jk.addEventListener("readystatechange", Uk), jk.addEventListener("error", Xk), jk.addEventListener("abort", Xk), jk.addEventListener("timeout", Xk)
              } catch (kk) {
                Zc.error("Failed to instrument XHR for network capture", kk)
              }
              ck.call(jk, xk, Hk.toString(), Jk, dk, Zk)
            }));
          return () => {
            ck()
          }
        }(Jk, mk, hk), Mk = !0 === hk.captureFetchSynchronously ? function(kk, mk, Gk) {
          if (!Gk.initiatorTypes.includes("fetch")) return () => {};
          const Qk = Uc("request", Gk.recordHeaders),
            hk = Uc("response", Gk.recordHeaders),
            xk = th(mk, "fetch", (xk => function(Hk, Jk) {
              let dk;
              try {
                dk = new Request(Hk, Jk)
              } catch (kk) {
                Zc.error("Failed to instrument fetch for network capture", kk);
                try {
                  return Promise.resolve(xk(Hk, Jk))
                } catch (kk) {
                  return new Promise(((Gk, Qk) => Qk(kk)))
                }
              }
              const Zk = {};
              let jk, Mk;
              const nk = ck((function*() {
                  try {
                    const kk = {};
                    dk.headers.forEach(((mk, Gk) => {
                      kk[Gk] = mk
                    })), Qk && (Zk.requestHeaders = kk), !Lc(null == Jk ? void 0 : Jk.body) && pc({
                      type: "request",
                      headers: kk,
                      url: Hk,
                      recordBody: Gk.recordBody
                    }) && (Zk.requestBody = yield uc({
                      r: dk,
                      options: Gk,
                      url: Hk
                    }))
                  } catch (kk) {
                    Zc.error("Failed to record fetch request for network capture", kk)
                  }
                }))(),
                ek = (Xk = ck((function*(kk) {
                  try {
                    const mk = {};
                    kk.headers.forEach(((kk, Gk) => {
                      mk[Gk] = kk
                    })), hk && (Zk.responseHeaders = mk), pc({
                      type: "response",
                      headers: mk,
                      url: Hk,
                      recordBody: Gk.recordBody
                    }) && (Zk.responseBody = yield ac({
                      r: kk,
                      options: Gk,
                      url: Hk
                    }))
                  } catch (kk) {
                    Zc.error("Failed to record fetch response for network capture", kk)
                  }
                })), function(kk) {
                  return Xk.apply(this, arguments)
                });
              var Xk;
              try {
                jk = mk.performance.now()
              } catch (kk) {}
              let Uk;
              try {
                Uk = gc(Hk) ? xk(dk) : xk(Hk, Jk)
              } catch (kk) {
                Uk = new Promise(((Gk, Qk) => Qk(kk)))
              }
              const gk = Promise.resolve(Uk).then((kk => {
                try {
                  Mk = mk.performance.now()
                } catch (kk) {}
                return {
                  status: "fulfilled",
                  response: kk
                }
              }), (kk => ({
                status: "rejected",
                error: kk
              })));
              return ck((function*() {
                let Gk;
                try {
                  yield nk;
                  const kk = yield gk;
                  if ("rejected" === kk.status) throw kk.error;
                  return Gk = kk.response, yield ek(Gk), Gk
                } finally {
                  (Qk = Gk, qc(mk, "fetch", dk.url, jk, Mk).then((Gk => {
                    kk({
                      requests: Rc(mk, {
                        entry: Gk,
                        method: dk.method,
                        status: null == Qk ? void 0 : Qk.status,
                        networkRequest: Zk,
                        start: jk,
                        end: Mk,
                        url: dk.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var Qk
              }))()
            }));
          return () => {
            xk()
          }
        }(Jk, mk, hk) : function(kk, mk, Gk) {
          if (!Gk.initiatorTypes.includes("fetch")) return () => {};
          const Qk = Uc("request", Gk.recordHeaders),
            hk = Uc("response", Gk.recordHeaders),
            xk = th(mk, "fetch", (xk => function() {
              var Hk = ck((function*(ck, Hk) {
                let Jk, dk;
                try {
                  Jk = new Request(ck, Hk)
                } catch (kk) {
                  return Zc.error("Failed to instrument fetch for network capture", kk), xk(ck, Hk)
                }
                const Zk = {};
                let jk, Mk;
                try {
                  try {
                    const kk = {};
                    Jk.headers.forEach(((mk, Gk) => {
                      kk[Gk] = mk
                    })), Qk && (Zk.requestHeaders = kk), !Lc(null == Hk ? void 0 : Hk.body) && pc({
                      type: "request",
                      headers: kk,
                      url: ck,
                      recordBody: Gk.recordBody
                    }) && (Zk.requestBody = yield uc({
                      r: Jk,
                      options: Gk,
                      url: ck
                    }))
                  } catch (kk) {
                    Zc.error("Failed to record fetch request for network capture", kk)
                  }
                  jk = mk.performance.now(), dk = gc(ck) ? yield xk(Jk): yield xk(ck, Hk), Mk = mk.performance.now();
                  try {
                    const kk = {};
                    dk.headers.forEach(((mk, Gk) => {
                      kk[Gk] = mk
                    })), hk && (Zk.responseHeaders = kk), pc({
                      type: "response",
                      headers: kk,
                      url: ck,
                      recordBody: Gk.recordBody
                    }) && (Zk.responseBody = yield ac({
                      r: dk,
                      options: Gk,
                      url: ck
                    }))
                  } catch (kk) {
                    Zc.error("Failed to record fetch response for network capture", kk)
                  }
                  return dk
                } finally {
                  qc(mk, "fetch", Jk.url, jk, Mk).then((Gk => {
                    kk({
                      requests: Rc(mk, {
                        entry: Gk,
                        method: Jk.method,
                        status: null == dk ? void 0 : dk.status,
                        networkRequest: Zk,
                        start: jk,
                        end: Mk,
                        url: Jk.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(kk, mk) {
                return Hk.apply(this, arguments)
              }
            }()));
          return () => {
            xk()
          }
        }(Jk, mk, hk)), Ec = () => {
          xk = !1, null == dk || dk(), jk(), Mk(), Ec = null
        }, Ec
      }
      const Oc = "$replay_override_sampling",
        Kc = "$replay_override_linked_flag",
        bc = "$replay_override_url_trigger",
        tc = "$replay_override_event_trigger",
        Bc = "$session_is_sampled",
        Nc = "$session_recording_url_trigger_activated_session",
        Wc = "$session_recording_event_trigger_activated_session",
        Vc = "$posthog_sr_group_event_trigger_",
        zc = "$posthog_sr_group_url_trigger_",
        Ac = "$sess_rec_flush_size",
        yc = "$sdk_debug_replay_event_trigger_status",
        Fc = "$sdk_debug_replay_linked_flag_trigger_status",
        fc = "$sdk_debug_replay_matched_recording_trigger_groups",
        rc = "$sdk_debug_replay_pending_trigger_conditions",
        sc = "$sdk_debug_replay_remote_trigger_matching_config",
        kx = "$sdk_debug_replay_trigger_groups_count",
        mx = "$sdk_debug_replay_url_trigger_status",
        Gx = "$sdk_debug_rrweb_attached",
        Qx = "$sdk_debug_rrweb_start_attempted",
        hx = "$session_recording_start_reason",
        cx = "disabled",
        xx = "sampled",
        Hx = "active",
        Jx = "buffering",
        dx = "paused",
        Zx = "rrweb_error",
        jx = "trigger_activated",
        Mx = "trigger_pending",
        nx = "trigger_disabled";

      function ex(kk, mk, Gk, Qk, hk, ck) {
        return 0 === mk ? nx : (null == kk ? void 0 : kk.get_property(Gk ? Qk + Gk : hk)) === ck ? jx : Mx
      }

      function Xx(kk, mk, Gk) {
        return mk.some((mk => {
          var Qk;
          return "regex" === mk.matching && (null !== (Qk = null == Gk ? void 0 : Gk.get(mk.url)) && void 0 !== Qk ? Qk : new RegExp(mk.url)).test(kk)
        }))
      }

      function Ux(kk) {
        return kk.includes("trigger_activated") ? jx : kk.includes("trigger_pending") ? Mx : nx
      }

      function gx(kk) {
        const mk = new Set(kk);
        switch (mk.delete(nx), mk.size) {
          case 0:
            return nx;
          case 1:
            return Array.from(mk)[0];
          default:
            return Mx
        }
      }
      var lx = class {
          constructor(kk) {
            this.q = kk
          }
          triggerStatus(kk) {
            return Ux(this.q.map((mk => mk.triggerStatus(kk))))
          }
          triggerStatusNoSideEffects(kk) {
            return Ux(this.q.map((mk => mk.triggerStatusNoSideEffects(kk))))
          }
          stop() {
            this.q.forEach((kk => kk.stop()))
          }
        },
        px = class {
          constructor(kk) {
            this.q = kk
          }
          triggerStatus(kk) {
            return gx(this.q.map((mk => mk.triggerStatus(kk))))
          }
          triggerStatusNoSideEffects(kk) {
            return gx(this.q.map((mk => mk.triggerStatusNoSideEffects(kk))))
          }
          stop() {
            this.q.forEach((kk => kk.stop()))
          }
        },
        qx = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return jx
          }
          stop() {}
        };
      const Cx = kk => "sessionRecording" in kk;
      var ox = class {
          constructor(kk, mk) {
            this._instance = kk, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = mk
          }
          onConfig(kk) {
            var mk, Gk;
            this.j = (Cx(kk) ? Mh(kk.sessionRecording) ? null === (mk = kk.sessionRecording) || void 0 === mk ? void 0 : mk.urlTriggers : [] : null == kk ? void 0 : kk.urlTriggers) || [], this.B = (Cx(kk) ? Mh(kk.sessionRecording) ? null === (Gk = kk.sessionRecording) || void 0 === Gk ? void 0 : Gk.urlBlocklist : [] : null == kk ? void 0 : kk.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const kk of this.j)
              if ("regex" === kk.matching && !this.H.has(kk.url)) try {
                this.H.set(kk.url, new RegExp(kk.url))
              } catch (mk) {
                Dh.error("Invalid URL trigger regex pattern:", kk.url, mk)
              }
            for (const kk of this.B)
              if ("regex" === kk.matching && !this.U.has(kk.url)) try {
                this.U.set(kk.url, new RegExp(kk.url))
              } catch (mk) {
                Dh.error("Invalid URL blocklist regex pattern:", kk.url, mk)
              }
          }
          onRemoteConfig(kk) {
            this.onConfig(kk)
          }
          Z(kk) {
            return ex(this._instance, this.j.length, this.V, zc, Nc, kk)
          }
          triggerStatus(kk) {
            const mk = this.triggerStatusNoSideEffects(kk);
            return this._instance.register_for_session({
              [mx]: mk
            }), mk
          }
          triggerStatusNoSideEffects(kk) {
            return this.Z(kk)
          }
          isCurrentUrlBlocked() {
            const kk = Nh(this._instance);
            if (!kk) return !1;
            try {
              return Xx(kk, this.B, this.U)
            } catch (kk) {
              return !0
            }
          }
          checkUrlBlocklist(kk, mk) {
            const Gk = Nh(this._instance);
            if (!Gk) return;
            if (Gk === this.W) return;
            this.W = Gk;
            const Qk = this.urlBlocked,
              hk = Xx(Gk, this.B, this.U);
            Qk && hk || (hk && !Qk ? kk() : !hk && Qk && mk())
          }
          checkUrlTriggerConditions(kk, mk, Gk, Qk) {
            const hk = Nh(this._instance);
            if (!hk) return;
            if (hk === this.W) return;
            this.W = hk;
            const ck = this.urlBlocked,
              xk = Xx(hk, this.B, this.U);
            xk && !ck ? kk() : !xk && ck && mk();
            const Hk = this.Z(Qk) === jx,
              Jk = Xx(hk, this.j, this.H);
            !Hk && Jk && Gk("url", hk)
          }
          stop() {
            this.W = ""
          }
        },
        Rx = class {
          constructor(kk) {
            this._instance = kk, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const kk = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [Fc]: kk
            }), kk
          }
          triggerStatusNoSideEffects() {
            let kk = Mx;
            return Uh(this.linkedFlag) && (kk = nx), this.linkedFlagSeen && (kk = jx), kk
          }
          onConfig(kk, mk) {
            var Gk;
            if (this.linkedFlag = (Cx(kk) ? Mh(kk.sessionRecording) ? null === (Gk = kk.sessionRecording) || void 0 === Gk ? void 0 : Gk.linkedFlag : null : null == kk ? void 0 : kk.linkedFlag) || null, !Uh(this.linkedFlag) && !this.linkedFlagSeen) {
              const kk = eh(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                Gk = eh(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((Qk, hk) => {
                let ck = !1;
                if (Mh(hk) && kk in hk) {
                  const mk = hk[kk];
                  ck = lh(mk) ? !0 === mk : Gk ? mk === Gk : !!mk
                }
                const xk = ck && !this.linkedFlagSeen;
                this.linkedFlagSeen = ck, xk && mk(kk, Gk)
              }))
            }
          }
          onRemoteConfig(kk, mk) {
            this.onConfig(kk, mk)
          }
          stop() {
            this.J()
          }
        },
        Px = class {
          constructor(kk, mk) {
            this._instance = kk, this.K = [], this.V = mk
          }
          onConfig(kk) {
            var mk;
            this.K = (Cx(kk) ? Mh(kk.sessionRecording) ? null === (mk = kk.sessionRecording) || void 0 === mk ? void 0 : mk.eventTriggers : [] : null == kk ? void 0 : kk.eventTriggers) || []
          }
          onRemoteConfig(kk) {
            this.onConfig(kk)
          }
          X(kk) {
            return ex(this._instance, this.K.length, this.V, Vc, Wc, kk)
          }
          triggerStatus(kk) {
            const mk = this.triggerStatusNoSideEffects(kk);
            return this._instance.register_for_session({
              [yc]: mk
            }), mk
          }
          triggerStatusNoSideEffects(kk) {
            return this.X(kk)
          }
          checkEventTriggerConditions(kk, mk, Gk) {
            if (0 === this.K.length) return;
            const Qk = this.X(Gk) === jx,
              hk = this.K.includes(kk);
            !Qk && hk && mk("event", kk)
          }
          stop() {}
        },
        Lx = class {
          constructor(kk, mk, Gk) {
            if (this._instance = kk, this.group = mk, this.Y = new ox(kk, mk.id), this.tt = new Px(kk, mk.id), this.et = new Rx(kk), mk.conditions.events && mk.conditions.events.length > 0 || mk.conditions.urls && mk.conditions.urls.length > 0 || mk.conditions.flag) {
              const kk = (mk.conditions.events || []).map((kk => kk.name)),
                Qk = {
                  urlTriggers: mk.conditions.urls || [],
                  eventTriggers: kk,
                  linkedFlag: mk.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(Qk), this.tt.onConfig(Qk), this.et.onConfig(Qk, Gk);
              const hk = [this.tt, this.Y, this.et];
              this.nt = "any" === mk.conditions.matchType ? new lx(hk) : new px(hk)
            } else this.nt = new qx
          }
          triggerStatus(kk) {
            return this.nt.triggerStatus(kk)
          }
          triggerStatusNoSideEffects(kk) {
            return this.nt.triggerStatusNoSideEffects(kk)
          }
          getPendingTriggerConditions(kk) {
            return "trigger_pending" !== this.triggerStatusNoSideEffects(kk) ? [] : [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(kk)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(kk)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((kk => {
              let {
                status: mk
              } = kk;
              return mk === Mx
            })).map((kk => {
              let {
                label: mk
              } = kk;
              return mk
            }))
          }
          checkEventTriggerConditions(kk, mk, Gk) {
            this.tt.checkEventTriggerConditions(kk, mk, Gk)
          }
          checkUrlTriggerConditions(kk, mk, Gk, Qk) {
            this.Y.checkUrlTriggerConditions(kk, mk, Gk, Qk)
          }
          activateTrigger(kk, mk) {
            var Gk;
            const Qk = "url" === kk ? zc + this.group.id : Vc + this.group.id;
            null === (Gk = this._instance.persistence) || void 0 === Gk || Gk.register({
              [Qk]: mk
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function ix(kk) {
        if (kk.rrwebError) return Zx;
        if (!kk.receivedFlags) return Jx;
        if (!kk.isRecordingEnabled) return cx;
        if (kk.urlTriggerMatching.urlBlocked) return dx;
        const mk = !0 === kk.isSampled,
          Gk = new lx([kk.eventTriggerMatching, kk.urlTriggerMatching, kk.linkedFlagMatching]).triggerStatus(kk.sessionId);
        return mk ? xx : "trigger_activated" === Gk ? Hx : "trigger_pending" === Gk ? Jx : !1 === kk.isSampled ? cx : Hx
      }

      function Ix(kk) {
        if (kk.rrwebError) return Zx;
        if (!kk.receivedFlags) return Jx;
        if (!kk.isRecordingEnabled) return cx;
        if (kk.urlTriggerMatching.urlBlocked) return dx;
        const mk = new px([kk.eventTriggerMatching, kk.urlTriggerMatching, kk.linkedFlagMatching]).triggerStatus(kk.sessionId),
          Gk = mk !== nx,
          Qk = lh(kk.isSampled);
        return Gk && "trigger_pending" === mk ? Jx : Gk && "trigger_disabled" === mk || Qk && !kk.isSampled ? cx : !0 === kk.isSampled ? xx : Hx
      }

      function Tx() {
        const kk = [];
        return function(mk, Gk) {
          if (Mh(Gk) || Zh(Gk)) {
            for (; kk.length > 0 && kk[kk.length - 1] !== this;) kk.pop();
            return kk.includes(Gk) ? "[Circular]" : (kk.push(Gk), Gk)
          }
          return Gk
        }
      }

      function vx(kk) {
        try {
          const mk = JSON.stringify(kk, Tx());
          return mk ? new Blob([mk]).size : 0
        } catch (kk) {
          return -1
        }
      }

      function Sx(kk) {
        if (Xh(kk)) return 4;
        if (nh(kk)) return 0;
        switch (typeof kk) {
          case "string":
            return kk.length + 2;
          case "number":
            return String(kk).length;
          case "boolean":
            return kk ? 4 : 5;
          case "object": {
            if (Zh(kk)) {
              let mk = 2;
              for (let Gk = 0; kk.length > Gk; Gk++) {
                Gk > 0 && (mk += 1);
                const Qk = kk[Gk];
                mk += nh(Qk) || Xh(Qk) ? 4 : Sx(Qk)
              }
              return mk
            }
            const mk = kk;
            let Gk = 2,
              Qk = !0;
            for (const kk in mk) {
              if (!{}.hasOwnProperty.call(mk, kk)) continue;
              const hk = mk[kk];
              nh(hk) || (Qk || (Gk += 1), Qk = !1, Gk += kk.length + 3 + Sx(hk))
            }
            return Gk
          }
          default:
            return 0
        }
      }

      function ux(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (kk.size >= mk && kk.data.length > 1) {
          const mk = Math.floor(kk.data.length / 2),
            Gk = kk.sizes.slice(0, mk),
            Qk = kk.sizes.slice(mk);
          return [ux({
            size: Gk.reduce(((kk, mk) => kk + mk), 0),
            data: kk.data.slice(0, mk),
            sizes: Gk,
            sessionId: kk.sessionId,
            windowId: kk.windowId
          }), ux({
            size: Qk.reduce(((kk, mk) => kk + mk), 0),
            data: kk.data.slice(mk),
            sizes: Qk,
            sessionId: kk.sessionId,
            windowId: kk.windowId
          })].flatMap((kk => kk))
        }
        return [kk]
      }
      var Dx = Uint8Array,
        ax = Uint16Array,
        wx = Uint32Array,
        Ex = new Dx([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        Yx = new Dx([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        Ox = new Dx([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        Kx = function(kk, mk) {
          for (var Gk = new ax(31), Qk = 0; 31 > Qk; ++Qk) Gk[Qk] = mk += 1 << kk[Qk - 1];
          var hk = new wx(Gk[30]);
          for (Qk = 1; 30 > Qk; ++Qk)
            for (var ck = Gk[Qk]; Gk[Qk + 1] > ck; ++ck) hk[ck] = ck - Gk[Qk] << 5 | Qk;
          return [Gk, hk]
        },
        bx = Kx(Ex, 2),
        tx = bx[1];
      bx[0][28] = 258, tx[258] = 28;
      for (var Bx = Kx(Yx, 0)[1], Nx = new ax(32768), Wx = 0; 32768 > Wx; ++Wx) {
        var Vx = (43690 & Wx) >>> 1 | (21845 & Wx) << 1;
        Nx[Wx] = ((65280 & (Vx = (61680 & (Vx = (52428 & Vx) >>> 2 | (13107 & Vx) << 2)) >>> 4 | (3855 & Vx) << 4)) >>> 8 | (255 & Vx) << 8) >>> 1
      }
      var zx = function(kk, mk, Gk) {
          for (var Qk = kk.length, hk = 0, ck = new ax(mk); Qk > hk; ++hk) ++ck[kk[hk] - 1];
          var xk, Hk = new ax(mk);
          for (hk = 0; mk > hk; ++hk) Hk[hk] = Hk[hk - 1] + ck[hk - 1] << 1;
          if (Gk) {
            xk = new ax(1 << mk);
            var Jk = 15 - mk;
            for (hk = 0; Qk > hk; ++hk)
              if (kk[hk])
                for (var dk = hk << 4 | kk[hk], Zk = mk - kk[hk], jk = Hk[kk[hk] - 1]++ << Zk, Mk = jk | (1 << Zk) - 1; Mk >= jk; ++jk) xk[Nx[jk] >>> Jk] = dk
          } else
            for (xk = new ax(Qk), hk = 0; Qk > hk; ++hk) xk[hk] = Nx[Hk[kk[hk] - 1]++] >>> 15 - kk[hk];
          return xk
        },
        Ax = new Dx(288);
      for (Wx = 0; 144 > Wx; ++Wx) Ax[Wx] = 8;
      for (Wx = 144; 256 > Wx; ++Wx) Ax[Wx] = 9;
      for (Wx = 256; 280 > Wx; ++Wx) Ax[Wx] = 7;
      for (Wx = 280; 288 > Wx; ++Wx) Ax[Wx] = 8;
      var yx = new Dx(32);
      for (Wx = 0; 32 > Wx; ++Wx) yx[Wx] = 5;
      var Fx = zx(Ax, 9, 0),
        fx = zx(yx, 5, 0),
        rx = function(kk) {
          return (kk / 8 | 0) + (7 & kk && 1)
        },
        sx = function(kk, mk, Gk) {
          (null == mk || 0 > mk) && (mk = 0), (null == Gk || Gk > kk.length) && (Gk = kk.length);
          var Qk = new(kk instanceof ax ? ax : kk instanceof wx ? wx : Dx)(Gk - mk);
          return Qk.set(kk.subarray(mk, Gk)), Qk
        },
        kH = function(kk, mk, Gk) {
          var Qk = mk / 8 | 0;
          kk[Qk] |= Gk <<= 7 & mk, kk[Qk + 1] |= Gk >>> 8
        },
        mH = function(kk, mk, Gk) {
          var Qk = mk / 8 | 0;
          kk[Qk] |= Gk <<= 7 & mk, kk[Qk + 1] |= Gk >>> 8, kk[Qk + 2] |= Gk >>> 16
        },
        GH = function(kk, mk) {
          for (var Gk = [], Qk = 0; kk.length > Qk; ++Qk) kk[Qk] && Gk.push({
            s: Qk,
            f: kk[Qk]
          });
          var hk = Gk.length,
            ck = Gk.slice();
          if (!hk) return [new Dx(0), 0];
          if (1 == hk) {
            var xk = new Dx(Gk[0].s + 1);
            return xk[Gk[0].s] = 1, [xk, 1]
          }
          Gk.sort((function(kk, mk) {
            return kk.f - mk.f
          })), Gk.push({
            s: -1,
            f: 25001
          });
          var Hk = Gk[0],
            Jk = Gk[1],
            dk = 0,
            Zk = 1,
            jk = 2;
          for (Gk[0] = {
              s: -1,
              f: Hk.f + Jk.f,
              l: Hk,
              r: Jk
            }; Zk != hk - 1;) Hk = Gk[Gk[jk].f > Gk[dk].f ? dk++ : jk++], Jk = Gk[dk != Zk && Gk[jk].f > Gk[dk].f ? dk++ : jk++], Gk[Zk++] = {
            s: -1,
            f: Hk.f + Jk.f,
            l: Hk,
            r: Jk
          };
          var Mk = ck[0].s;
          for (Qk = 1; hk > Qk; ++Qk) ck[Qk].s > Mk && (Mk = ck[Qk].s);
          var nk = new ax(Mk + 1),
            ek = QH(Gk[Zk - 1], nk, 0);
          if (ek > mk) {
            Qk = 0;
            var Xk = 0,
              Uk = ek - mk,
              gk = 1 << Uk;
            for (ck.sort((function(kk, mk) {
                return nk[mk.s] - nk[kk.s] || kk.f - mk.f
              })); hk > Qk; ++Qk) {
              var lk = ck[Qk].s;
              if (mk >= nk[lk]) break;
              Xk += gk - (1 << ek - nk[lk]), nk[lk] = mk
            }
            for (Xk >>>= Uk; Xk > 0;) {
              var pk = ck[Qk].s;
              mk > nk[pk] ? Xk -= 1 << mk - nk[pk]++ - 1 : ++Qk
            }
            for (; Qk >= 0 && Xk; --Qk) {
              var qk = ck[Qk].s;
              nk[qk] == mk && (--nk[qk], ++Xk)
            }
            ek = mk
          }
          return [new Dx(nk), ek]
        },
        QH = function(kk, mk, Gk) {
          return -1 == kk.s ? Math.max(QH(kk.l, mk, Gk + 1), QH(kk.r, mk, Gk + 1)) : mk[kk.s] = Gk
        },
        hH = function(kk) {
          for (var mk = kk.length; mk && !kk[--mk];);
          for (var Gk = new ax(++mk), Qk = 0, hk = kk[0], ck = 1, xk = function(kk) {
              Gk[Qk++] = kk
            }, Hk = 1; mk >= Hk; ++Hk)
            if (kk[Hk] == hk && Hk != mk) ++ck;
            else {
              if (!hk && ck > 2) {
                for (; ck > 138; ck -= 138) xk(32754);
                ck > 2 && (xk(ck > 10 ? ck - 11 << 5 | 28690 : ck - 3 << 5 | 12305), ck = 0)
              } else if (ck > 3) {
                for (xk(hk), --ck; ck > 6; ck -= 6) xk(8304);
                ck > 2 && (xk(ck - 3 << 5 | 8208), ck = 0)
              }
              for (; ck--;) xk(hk);
              ck = 1, hk = kk[Hk]
            } return [Gk.subarray(0, Qk), mk]
        },
        cH = function(kk, mk) {
          for (var Gk = 0, Qk = 0; mk.length > Qk; ++Qk) Gk += kk[Qk] * mk[Qk];
          return Gk
        },
        xH = function(kk, mk, Gk) {
          var Qk = Gk.length,
            hk = rx(mk + 2);
          kk[hk] = 255 & Qk, kk[hk + 1] = Qk >>> 8, kk[hk + 2] = 255 ^ kk[hk], kk[hk + 3] = 255 ^ kk[hk + 1];
          for (var ck = 0; Qk > ck; ++ck) kk[hk + ck + 4] = Gk[ck];
          return 8 * (hk + 4 + Qk)
        },
        HH = function(kk, mk, Gk, Qk, hk, ck, xk, Hk, Jk, dk, Zk) {
          kH(mk, Zk++, Gk), ++hk[256];
          for (var jk = GH(hk, 15), Mk = jk[0], nk = jk[1], ek = GH(ck, 15), Xk = ek[0], Uk = ek[1], gk = hH(Mk), lk = gk[0], pk = gk[1], qk = hH(Xk), Ck = qk[0], Rk = qk[1], Pk = new ax(19), Lk = 0; lk.length > Lk; ++Lk) Pk[31 & lk[Lk]]++;
          for (Lk = 0; Ck.length > Lk; ++Lk) Pk[31 & Ck[Lk]]++;
          for (var ik = GH(Pk, 7), Ik = ik[0], Tk = ik[1], vk = 19; vk > 4 && !Ik[Ox[vk - 1]]; --vk);
          var Sk, uk, Dk, ak, wk = dk + 5 << 3,
            Ek = cH(hk, Ax) + cH(ck, yx) + xk,
            Yk = cH(hk, Mk) + cH(ck, Xk) + xk + 14 + 3 * vk + cH(Pk, Ik) + (2 * Pk[16] + 3 * Pk[17] + 7 * Pk[18]);
          if (Ek >= wk && Yk >= wk) return xH(mk, Zk, kk.subarray(Jk, Jk + dk));
          if (kH(mk, Zk, 1 + (Ek > Yk)), Zk += 2, Ek > Yk) {
            Sk = zx(Mk, nk, 0), uk = Mk, Dk = zx(Xk, Uk, 0), ak = Xk;
            var Ok = zx(Ik, Tk, 0);
            for (kH(mk, Zk, pk - 257), kH(mk, Zk + 5, Rk - 1), kH(mk, Zk + 10, vk - 4), Zk += 14, Lk = 0; vk > Lk; ++Lk) kH(mk, Zk + 3 * Lk, Ik[Ox[Lk]]);
            Zk += 3 * vk;
            for (var Kk = [lk, Ck], bk = 0; 2 > bk; ++bk) {
              var tk = Kk[bk];
              for (Lk = 0; tk.length > Lk; ++Lk) kH(mk, Zk, Ok[Bk = 31 & tk[Lk]]), Zk += Ik[Bk], Bk > 15 && (kH(mk, Zk, tk[Lk] >>> 5 & 127), Zk += tk[Lk] >>> 12)
            }
          } else Sk = Fx, uk = Ax, Dk = fx, ak = yx;
          for (Lk = 0; Hk > Lk; ++Lk)
            if (Qk[Lk] > 255) {
              var Bk;
              mH(mk, Zk, Sk[257 + (Bk = Qk[Lk] >>> 18 & 31)]), Zk += uk[Bk + 257], Bk > 7 && (kH(mk, Zk, Qk[Lk] >>> 23 & 31), Zk += Ex[Bk]);
              var Nk = 31 & Qk[Lk];
              mH(mk, Zk, Dk[Nk]), Zk += ak[Nk], Nk > 3 && (mH(mk, Zk, Qk[Lk] >>> 5 & 8191), Zk += Yx[Nk])
            } else mH(mk, Zk, Sk[Qk[Lk]]), Zk += uk[Qk[Lk]];
          return mH(mk, Zk, Sk[256]), Zk + uk[256]
        },
        JH = new wx([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        dH = (new Dx(0), function() {
          for (var kk = new wx(256), mk = 0; 256 > mk; ++mk) {
            for (var Gk = mk, Qk = 9; --Qk;) Gk = (1 & Gk && 3988292384) ^ Gk >>> 1;
            kk[mk] = Gk
          }
          return kk
        }()),
        ZH = function(kk, mk, Gk) {
          for (; Gk; ++mk) kk[mk] = Gk, Gk >>>= 8
        };

      function jH(kk, mk) {
        var Gk = "";
        if (!mk && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(kk);
        for (var Qk = 0; kk.length > Qk;) {
          var hk = kk[Qk++];
          128 > hk || mk ? Gk += String.fromCharCode(hk) : 224 > hk ? Gk += String.fromCharCode((31 & hk) << 6 | 63 & kk[Qk++]) : 240 > hk ? Gk += String.fromCharCode((15 & hk) << 12 | (63 & kk[Qk++]) << 6 | 63 & kk[Qk++]) : (hk = ((15 & hk) << 18 | (63 & kk[Qk++]) << 12 | (63 & kk[Qk++]) << 6 | 63 & kk[Qk++]) - 65536, Gk += String.fromCharCode(55296 | hk >> 10, 56320 | 1023 & hk))
        }
        return Gk
      }
      var MH = class {
        constructor(kk) {
          let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var Gk, Qk, hk, ck;
          this._rrweb = kk, this.it = mk, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const kk = Date.now(),
              mk = kk - this.ot;
            mk > 0 ? (this.ct = Math.min(this.dt, this.ct + mk / 1e3 * this.ht), this.ot = kk) : this.ot = kk
          }, this.ft = kk => {
            if (!this.rt[kk]) {
              var mk, Gk;
              this.rt[kk] = !0;
              const Qk = this.vt(kk);
              null === (mk = (Gk = this.it).onBlockedNode) || void 0 === mk || mk.call(Gk, kk, Qk)
            }
          }, this.yt = kk => {
            const mk = this.vt(kk);
            if ("svg" !== (null == mk ? void 0 : mk.nodeName) && mk instanceof Element) {
              const kk = mk.closest("svg");
              if (kk) return [this._rrweb.mirror.getId(kk), kk]
            }
            return [kk, mk]
          }, this.vt = kk => this._rrweb.mirror.hK(kk), this.bt = kk => {
            var mk, Gk, Qk, hk, ck, xk, Hk, Jk;
            return (null !== (mk = null === (Gk = kk.removes) || void 0 === Gk ? void 0 : Gk.length) && void 0 !== mk ? mk : 0) + (null !== (Qk = null === (hk = kk.attributes) || void 0 === hk ? void 0 : hk.length) && void 0 !== Qk ? Qk : 0) + (null !== (ck = null === (xk = kk.texts) || void 0 === xk ? void 0 : xk.length) && void 0 !== ck ? ck : 0) + (null !== (Hk = null === (Jk = kk.adds) || void 0 === Jk ? void 0 : Jk.length) && void 0 !== Hk ? Hk : 0)
          }, this.throttleMutations = kk => {
            if (3 !== kk.type || 0 !== kk.data.source) return kk;
            const mk = kk.data,
              Gk = this.bt(mk);
            if (mk.attributes) {
              const kk = mk.attributes.length;
              mk.attributes = mk.attributes.filter((kk => {
                const [mk] = this.yt(kk.id);
                return !this.wt.consumeRateLimit(mk) && kk
              }));
              const Gk = kk - mk.attributes.length;
              var Qk, hk;
              Gk > 0 && (null === (Qk = (hk = this.it).onDroppedAttributeMutations) || void 0 === Qk || Qk.call(hk, Gk))
            }
            const ck = this.bt(mk);
            if (0 === ck && Gk !== ck) return;
            if (this.kt) return kk;
            this.ut();
            const xk = Sx(kk);
            var Hk, Jk;
            return xk > this.ct ? (null === (Hk = (Jk = this.it).onDroppedOversizedMutation) || void 0 === Hk || Hk.call(Jk, xk), void this._t()) : (this.ct -= xk, kk)
          }, this._t = () => {
            if (this.St) return;
            const kk = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var kk, mk;
              this.St = void 0, this.st = Date.now(), null === (kk = (mk = this.it).requestFullSnapshot) || void 0 === kk || kk.call(mk)
            }), kk)
          }, this.wt = new Ch({
            bucketSize: null !== (Gk = this.it.bucketSize) && void 0 !== Gk ? Gk : 100,
            refillRate: null !== (Qk = this.it.refillRate) && void 0 !== Qk ? Qk : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: Dh
          }), this.dt = null !== (hk = this.it.bytesBucketSize) && void 0 !== hk ? hk : 0, this.ht = null !== (ck = this.it.bytesRefillRate) && void 0 !== ck ? ck : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const xk = this.it.resyncIntervalMs;
          this.xt = gh(xk) && Number.isFinite(xk) && xk > 0 ? xk : 3e5
        }
        reset() {
          this.rt = {}, this.St && (clearTimeout(this.St), this.St = void 0), this.st = Date.now()
        }
        stop() {
          this.wt.stop(), this.reset(), this.ct = this.dt, this.ot = Date.now(), this.st = -1 / 0
        }
      };
      Math.trunc || (Math.trunc = function(kk) {
        return 0 > kk ? Math.ceil(kk) : Math.floor(kk)
      }), Number.isInteger || (Number.isInteger = function(kk) {
        return gh(kk) && isFinite(kk) && Math.floor(kk) === kk
      }), mh && !nh(mh.crypto) && crypto;
      let nH = null;
      const eH = {
        At() {
          if (!Xh(nH)) return nH;
          if (nH = !0, nh(mh)) nH = !1;
          else try {
            const kk = "__support__";
            eH.$t(kk, "xyz"), '"xyz"' !== eH.Ot(kk) && (nH = !1), eH.Pt(kk)
          } catch (kk) {
            nH = !1
          }
          return nH
        },
        Lt(kk) {
          Dh.error("sessionStorage error: ", kk)
        },
        Ot(kk) {
          try {
            return null == mh ? void 0 : mh.sessionStorage.getItem(kk)
          } catch (kk) {
            eH.Lt(kk)
          }
          return null
        },
        Dt(kk) {
          try {
            return JSON.parse(eH.Ot(kk)) || null
          } catch (kk) {}
          return null
        },
        $t(kk, mk) {
          try {
            return null == mh || mh.sessionStorage.setItem(kk, JSON.stringify(mk)), !0
          } catch (kk) {
            eH.Lt(kk)
          }
          return !1
        },
        Pt(kk) {
          try {
            null == mh || mh.sessionStorage.removeItem(kk)
          } catch (kk) {
            eH.Lt(kk)
          }
        }
      };
      Sh.DEBUG = !1, Sh.LIB_VERSION = "1.438.7", Sh.LIB_NAME = "web";
      var XH = Sh,
        UH = class {
          constructor(kk) {
            if (!kk.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = kk.get_property.bind(kk), this.Nt = kk.persistence.set_property.bind(kk.persistence)
          }
          trackSize(kk, mk) {
            this.Nt(Ac, {
              sessionId: kk,
              size: this.currentTrackedSize(kk) + mk
            })
          }
          currentTrackedSize(kk) {
            const mk = this.Ft(Ac);
            return Mh(Gk = mk) && eh(Gk.sessionId) && gh(Gk.size) && mk.sessionId === kk ? mk.size : 0;
            var Gk
          }
        };

      function gH(kk, mk) {
        return function(kk) {
          let mk = 0;
          for (let Gk = 0; kk.length > Gk; Gk++) mk = (mk << 5) - mk + kk.charCodeAt(Gk), mk |= 0;
          return Math.abs(mk)
        }(kk) % 100 < qh(100 * mk, 0, 100, Dh)
      }
      const lH = (kk, mk) => {
          if (!(kk => {
              try {
                new RegExp(kk)
              } catch (kk) {
                return !1
              }
              return !0
            })(mk)) return !1;
          try {
            return new RegExp(mk).test(kk)
          } catch (kk) {
            return !1
          }
        },
        pH = kk => kk.toLowerCase(),
        qH = {
          exact: (kk, mk) => mk.some((mk => kk.some((kk => mk === kk)))),
          is_not: (kk, mk) => mk.every((mk => kk.every((kk => mk !== kk)))),
          regex: (kk, mk) => mk.some((mk => kk.some((kk => lH(mk, kk))))),
          not_regex: (kk, mk) => mk.every((mk => kk.every((kk => !lH(mk, kk))))),
          icontains: (kk, mk) => mk.map(pH).some((mk => kk.map(pH).some((kk => mk.includes(kk))))),
          not_icontains: (kk, mk) => mk.map(pH).every((mk => kk.map(pH).every((kk => !mk.includes(kk))))),
          gt: (kk, mk) => mk.some((mk => {
            const Gk = parseFloat(mk);
            return !isNaN(Gk) && kk.some((kk => Gk > parseFloat(kk)))
          })),
          lt: (kk, mk) => mk.some((mk => {
            const Gk = parseFloat(mk);
            return !isNaN(Gk) && kk.some((kk => Gk < parseFloat(kk)))
          }))
        },
        CH = new Set(["is_not", "not_icontains", "not_regex"]);

      function oH(kk, mk, Gk) {
        return !kk || 0 === kk.length || kk.every((kk => {
          const Qk = "person" === kk.type ? Gk : mk,
            hk = null == Qk ? void 0 : Qk[kk.key],
            ck = kk.operator || "exact";
          if (nh(hk) || Xh(hk)) return CH.has(ck);
          const xk = qH[ck];
          return !!xk && !nh(kk.value) && !Xh(kk.value) && xk(Zh(kk.value) ? kk.value.map(String) : [String(kk.value)], Zh(hk) ? hk.map(String) : [String(hk)])
        }))
      }
      const RH = ah("[SessionRecording]");

      function PH(kk, mk) {
        return mk ? kk : "!" + kk
      }

      function LH(kk, mk) {
        return kk === mk || kk !== "!" + mk && null
      }
      var iH = class {
          constructor(kk, mk, Gk, Qk, hk, ck, xk) {
            this._instance = kk, this.Y = mk, this.tt = Gk, this.et = Qk, this.qt = hk, this.jt = ck, this.Bt = xk, this.zt = null, this.Ht = Ix
          }
          onRemoteConfig(kk) {
            this.zt = gh(kk.sampleRate) ? kk.sampleRate : null, "any" === kk.triggerMatchType ? (this.Ut = new lx([this.tt, this.Y]), this.Ht = ix) : (this.Ut = new px([this.tt, this.Y]), this.Ht = Ix), this._instance.register_for_session({
              [sc]: kk.triggerMatchType
            }), this.Y.onConfig(kk), this.tt.onConfig(kk), this.et.onConfig(kk, ((kk, mk) => {
              this.qt("linked_flag_matched", {
                flag: kk,
                variant: mk
              }), this.Bt()
            }))
          }
          getStatus(kk) {
            return this.Ht({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: kk.isSampled,
              rrwebError: kk.rrwebError,
              urlTriggerMatching: kk.urlTriggerMatching,
              eventTriggerMatching: kk.eventTriggerMatching,
              linkedFlagMatching: kk.linkedFlagMatching,
              sessionId: kk.sessionId
            })
          }
          getMinimumDuration(kk) {
            const mk = this._instance.get_property("$session_recording_remote_config"),
              Gk = null == mk ? void 0 : mk.minimumDurationMilliseconds;
            return gh(Gk) ? Gk : null
          }
          checkUrlTriggers(kk, mk, Gk, Qk) {
            this.Y.checkUrlTriggerConditions(mk, Gk, Qk, kk)
          }
          setupEventTriggerListeners(kk, mk, Gk) {
            if (0 !== this.tt.K.length && Uh(this.Wt)) return this.Wt = kk((kk => {
              try {
                this.tt.checkEventTriggerConditions(kk.event, Gk, mk)
              } catch (kk) {
                RH.error("Could not activate event trigger", kk)
              }
            })), this.Wt
          }
          makeSamplingDecisions(kk) {
            var mk;
            const Gk = this.zt;
            var Qk, hk;
            if (!gh(Gk)) return null === (Qk = this._instance.persistence) || void 0 === Qk || Qk.unregister("$session_is_sampled"), void(null === (hk = this._instance.persistence) || void 0 === hk || hk.unregister("$replay_sample_rate"));
            const ck = this._instance.get_property(Bc),
              xk = this._instance.get_property("$replay_sample_rate"),
              Hk = LH(ck, kk),
              Jk = gh(xk) && xk !== Gk,
              dk = nh(xk) && ck === kk,
              Zk = Jk || dk || !lh(Hk),
              jk = Zk ? gH(kk, Gk) : Hk;
            Zk && (jk ? this.qt("sampled") : RH.warn(`Sample rate (${Gk}) has determined that this sessionId (${kk}) will not be sent to the server.`)), null === (mk = this._instance.persistence) || void 0 === mk || mk.register({
              $session_is_sampled: PH(kk, jk),
              $replay_sample_rate: Xh(xk) && ck === kk ? null : Gk
            })
          }
          ensureSamplingDecision(kk) {
            if (!gh(this.zt)) return;
            const mk = this._instance.get_property(Bc);
            lh(LH(mk, kk)) || this.makeSamplingDecisions(kk)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var kk, mk, Gk, Qk, hk;
            null === (kk = this._instance.persistence) || void 0 === kk || kk.unregister("$session_recording_event_trigger_activated_session"), null === (mk = this._instance.persistence) || void 0 === mk || mk.unregister("$session_recording_url_trigger_activated_session"), null === (Gk = this._instance.persistence) || void 0 === Gk || Gk.unregister("$session_is_sampled"), null === (Qk = this._instance.persistence) || void 0 === Qk || Qk.unregister("$replay_sample_rate"), null === (hk = this._instance.persistence) || void 0 === hk || hk.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(kk) {}
          hasPendingTriggers(kk) {
            var mk;
            return (null === (mk = this.Ut) || void 0 === mk ? void 0 : mk.triggerStatus(kk)) === Mx
          }
          getPendingTriggerConditions(kk) {
            return [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(kk)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(kk)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((kk => {
              let {
                status: mk
              } = kk;
              return mk === Mx
            })).map((kk => {
              let {
                label: mk
              } = kk;
              return mk
            }))
          }
          stop() {
            var kk;
            null === (kk = this.Wt) || void 0 === kk || kk.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        IH = class {
          constructor(kk, mk, Gk, Qk, hk) {
            this._instance = kk, this.Y = mk, this.qt = Gk, this.Vt = Qk, this.Bt = hk, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(kk) {
            kk.triggerGroups && 0 !== kk.triggerGroups.length ? (this.Jt(kk.triggerGroups), this._instance.register_for_session({
              [sc]: "v2_trigger_groups",
              [kx]: kk.triggerGroups.length
            }), this.Y.onConfig(kk)) : RH.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(kk) {
            return function(kk) {
              if (kk.rrwebError) return Zx;
              if (!kk.receivedFlags) return Jx;
              if (!kk.isRecordingEnabled) return cx;
              if (kk.urlTriggerMatching.urlBlocked) return dx;
              const mk = kk.triggerGroupMatchers,
                Gk = kk.triggerGroupSamplingResults;
              if (0 === mk.length) return cx;
              let Qk = !1,
                hk = !1;
              for (const ck of mk) {
                const mk = ck.triggerStatus(kk.sessionId);
                if ("trigger_activated" === mk) {
                  const kk = ck.group.id,
                    mk = Gk.get(kk);
                  nh(mk) ? Dh.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: kk
                  }) : !0 === mk && (hk = !0)
                } else "trigger_pending" === mk && (Qk = !0)
              }
              return hk ? xx : Qk ? Jx : cx
            }({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: kk.isSampled,
              rrwebError: kk.rrwebError,
              urlTriggerMatching: kk.urlTriggerMatching,
              eventTriggerMatching: kk.eventTriggerMatching,
              linkedFlagMatching: kk.linkedFlagMatching,
              sessionId: kk.sessionId,
              triggerGroupMatchers: this.Gt,
              triggerGroupSamplingResults: this.Qt,
              minimumDuration: this.getMinimumDuration(kk.sessionId)
            })
          }
          getMinimumDuration(kk) {
            let mk = null;
            for (const Gk of this.Gt)
              if ("trigger_activated" === Gk.triggerStatus(kk)) {
                const kk = Gk.group.minDurationMs;
                gh(kk) && (Xh(mk) || mk > kk) && (mk = kk)
              } return mk
          }
          checkUrlTriggers(kk, mk, Gk, Qk) {
            this.Y.checkUrlBlocklist(mk, Gk);
            for (const hk of this.Gt) hk.checkUrlTriggerConditions(mk, Gk, (mk => {
              this.Kt(hk, void 0) && (hk.activateTrigger(mk, kk), this.updateActiveTriggers(kk), this.Bt(mk))
            }), kk)
          }
          setupEventTriggerListeners(kk, mk, Gk) {
            return this.Wt = kk((kk => {
              var Gk;
              if (this.Zt) return RH.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (Gk = this.Wt) || void 0 === Gk || Gk.call(this), void(this.Wt = void 0);
              try {
                for (const Gk of this.Gt) Gk.checkEventTriggerConditions(kk.event, (Qk => {
                  if (!this.Kt(Gk, kk.properties)) return;
                  const hk = (Gk.group.conditions.events || []).filter((mk => mk.name === kk.event)),
                    ck = this._instance.get_property(Wh);
                  hk.some((mk => !mk.properties || 0 === mk.properties.length || oH(mk.properties, kk.properties, ck))) && (Gk.activateTrigger(Qk, mk), this.updateActiveTriggers(mk), this.Bt(Qk))
                }), mk)
              } catch (kk) {
                RH.error("Could not activate event trigger for trigger groups", kk)
              }
            })), this.Wt
          }
          makeSamplingDecisions(kk) {
            for (const Gk of this.Gt) {
              var mk;
              const Qk = Gk.group,
                hk = Qk.id,
                ck = Qk.sampleRate,
                xk = "$posthog_sr_group_sampling_" + hk,
                Hk = this._instance.get_property(xk);
              let Jk = null,
                dk = !1,
                Zk = !1,
                jk = !1;
              if (Mh(Hk)) {
                const mk = Hk.sessionId,
                  Gk = Hk.sampleRate,
                  Qk = Hk.sampled;
                dk = "string" == typeof mk && mk !== kk, Zk = gh(Gk) && Gk !== ck, Jk = mk === kk && gh(Gk) && Gk === ck && lh(Qk) ? Qk : null
              } else Jk = Hk === kk || null, dk = "string" == typeof Hk && Hk !== kk, jk = Hk === kk;
              const Mk = dk || Zk || jk || !lh(Jk),
                nk = Mk ? gH(kk + hk, ck) : Jk;
              Mk && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: hk,
                group_name: Qk.name,
                sampleRate: ck,
                isSampled: nk
              }), this.Qt.set(hk, nk), null === (mk = this._instance.persistence) || void 0 === mk || mk.register({
                [xk]: {
                  sessionId: kk,
                  sampleRate: ck,
                  sampled: nk
                }
              })
            }
            this.updateActiveTriggers(kk)
          }
          ensureSamplingDecision(kk) {}
          onFlushComplete() {
            this.Zt = !0
          }
          clearConditionalRecordingPersistence() {
            var kk, mk, Gk;
            null === (kk = this._instance.persistence) || void 0 === kk || kk.unregister("$session_is_sampled"), null === (mk = this._instance.persistence) || void 0 === mk || mk.unregister("$replay_sample_rate"), null === (Gk = this._instance.persistence) || void 0 === Gk || Gk.unregister("$session_past_minimum_duration");
            for (const xk of this.Gt) {
              var Qk, hk, ck;
              const kk = xk.group.id;
              null === (Qk = this._instance.persistence) || void 0 === Qk || Qk.unregister("$posthog_sr_group_event_trigger_" + kk), null === (hk = this._instance.persistence) || void 0 === hk || hk.unregister("$posthog_sr_group_url_trigger_" + kk), null === (ck = this._instance.persistence) || void 0 === ck || ck.unregister("$posthog_sr_group_sampling_" + kk)
            }
          }
          updateActiveTriggers(kk) {
            const mk = [];
            for (const Gk of this.Gt) {
              const Qk = Gk.group,
                hk = Qk.id,
                ck = "trigger_activated" === Gk.triggerStatus(kk),
                xk = !0 === this.Qt.get(hk);
              ck && mk.push({
                id: hk,
                name: Qk.name,
                matched: !0,
                sampled: xk
              })
            }
            this._instance.register_for_session({
              [fc]: mk
            })
          }
          hasPendingTriggers(kk) {
            for (const mk of this.Gt)
              if ("trigger_pending" === mk.triggerStatus(kk)) return !0;
            return !1
          }
          getPendingTriggerConditions(kk) {
            return this.Gt.flatMap((mk => "trigger_pending" !== mk.triggerStatusNoSideEffects(kk) ? [] : mk.getPendingTriggerConditions(kk).map((kk => `trigger group "${mk.group.name}": ${kk}`))))
          }
          stop() {
            var kk;
            null === (kk = this.Wt) || void 0 === kk || kk.call(this), this.Wt = void 0, this.Gt.forEach((kk => kk.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(kk, mk) {
            const Gk = kk.group.conditions.properties;
            return !Gk || 0 === Gk.length || oH(Gk, mk, this._instance.get_property(Wh))
          }
          Jt(kk) {
            this.Gt.forEach((kk => kk.stop())), this.Gt = [], this.Qt.clear();
            for (const mk of kk) {
              const kk = new Lx(this._instance, mk, ((kk, Gk) => {
                this.qt("linked_flag_matched", {
                  flag: kk,
                  variant: Gk,
                  group_id: mk.id,
                  group_name: mk.name
                }), this.Bt()
              }));
              this.Gt.push(kk)
            }
          }
        };
      const TH = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        vH = 1e5,
        SH = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        uH = [],
        DH = () => !1,
        aH = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        wH = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        EH = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        YH = "Accommodation AdministrativeArea Country Place State".split(" "),
        OH = {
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
            potentialAction: wH,
            publisher: EH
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
            item: uH
          },
          Offer: {
            seller: EH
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
            manufacturer: EH,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: EH,
            areaServed: YH,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: uH
          }
        },
        KH = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), OH.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), OH.Event],
          [EH, OH.Organization],
          [YH, OH.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), OH.Product]
        ];

      function bH(kk, mk) {
        return Jh.call(kk, mk) ? kk[mk] : void 0
      }

      function tH(kk) {
        const mk = typeof kk;
        return Xh(kk) || "string" === mk || "number" === mk || "boolean" === mk
      }

      function BH(kk, mk) {
        return mk && function(kk) {
          return eh(kk) && /^(https?:\/\/|\/|\.\.?\/)/i.test(kk.trim())
        }(kk) ? mk(kk.trim()) || void 0 : kk
      }

      function NH(kk, mk) {
        return Zh(kk) && kk.every(tH) ? kk.map((kk => BH(kk, mk))).filter((kk => !nh(kk))) : tH(kk) ? BH(kk, mk) : void 0
      }

      function WH(kk, mk) {
        if ("string" != typeof kk) return;
        const Gk = kk.trim(),
          Qk = Gk.indexOf("#"),
          hk = 0 > Qk ? Gk : Gk.slice(Qk + 1);
        if (hk && !(0 > Qk && (/^[a-z][a-z\d+.-]*:/i.test(Gk) || Gk.includes("/") || Gk.includes("?")))) try {
          return mk(hk) ? hk : void 0
        } catch (kk) {
          return
        }
      }

      function VH(kk) {
        if (Jh.call(OH, kk)) return OH[kk];
        for (const [mk, Gk] of KH)
          if (mk.includes(kk)) return Gk
      }

      function zH(kk, mk, Gk) {
        Object.defineProperty(kk, mk, {
          configurable: !0,
          enumerable: !0,
          value: Gk,
          writable: !0
        })
      }

      function AH(kk, mk, Gk, Qk) {
        if (Zh(kk)) {
          const hk = kk.map((kk => AH(kk, mk, Gk, Qk))).filter((kk => !nh(kk)));
          return hk.length ? hk : void 0
        }
        return yH(kk, mk, Gk, Qk) || void 0
      }

      function yH(kk, mk, Gk, Qk) {
        if (!Mh(kk) || ! function(kk) {
            return kk.remainingNodes ? (kk.remainingNodes--, !0) : (kk.exceeded = !0, !1)
          }(Gk)) return null;
        const hk = bH(kk, "@type"),
          ck = function(kk) {
            const mk = new Set,
              Gk = "string" == typeof kk ? [kk] : Zh(kk) ? kk : [],
              Qk = [];
            for (const hk of Gk) {
              if ("string" != typeof hk) continue;
              const kk = hk.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= kk.length && SH.test(kk) && !mk.has(kk) && (mk.add(kk), Qk.push(kk), 20 === Qk.length)) break
            }
            return Qk
          }(hk),
          xk = ck.filter((kk => !!VH(kk) && (!Qk || !Qk.length || Qk.includes(kk)))),
          Hk = {};
        for (const dk of aH) {
          const Qk = "@type" === dk ? ck.length ? "string" == typeof hk ? ck[0] : ck : void 0 : "@id" === dk ? WH(bH(kk, dk), mk) : NH(bH(kk, dk), Gk.maskUrl);
          nh(Qk) || zH(Hk, dk, Qk)
        }
        for (const dk of xk) {
          const Qk = VH(dk);
          for (const hk of Object.keys(Qk)) {
            const ck = bH(kk, hk),
              xk = Qk[hk];
            if (!0 === xk) {
              const kk = NH(ck, Gk.maskUrl);
              nh(kk) || zH(Hk, hk, kk)
            } else {
              const kk = AH(ck, mk, Gk, xk);
              nh(kk) || zH(Hk, hk, kk)
            }
          }
        }
        const Jk = AH(bH(kk, "@graph"), mk, Gk);
        return nh(Jk) || zH(Hk, "@graph", Jk), Object.keys(Hk).length ? Hk : null
      }

      function FH(kk, mk, Gk) {
        if (!Mh(kk)) return null;
        const hk = bH(kk, "@context");
        if ("string" != typeof hk || !/^https?:\/\/schema\.org\/?$/.test(hk)) return null;
        const ck = yH(kk, mk, Gk);
        return ck ? Qk({
          "@context": "https://schema.org"
        }, ck) : null
      }

      function fH(kk) {
        var mk;
        return "SCRIPT" === kk.nodeName && "application/ld+json" === (null === (mk = kk.getAttribute("type")) || void 0 === mk ? void 0 : mk.trim().toLowerCase())
      }

      function rH(kk, mk, Gk) {
        if ("string" == typeof mk ? kk.classList.contains(mk) : mk && Array.from(kk.classList).some((kk => (mk.lastIndex = 0, mk.test(kk))))) return !0;
        try {
          return !!Gk && kk.matches(Gk)
        } catch (kk) {
          return !1
        }
      }

      function sH(kk, mk, Gk) {
        for (let Qk = kk; Qk;) {
          if (rH(Qk, mk, Gk)) return !0;
          const kk = Qk.parentNode;
          Qk = Qk.parentElement || (kk && kk.nodeType === kk.DOCUMENT_FRAGMENT_NODE ? kk.host : null)
        }
        return !1
      }

      function kJ(kk) {
        return fH(kk) ? [kk] : kk.nodeType !== kk.ELEMENT_NODE ? [] : Array.from(kk.querySelectorAll("script")).filter(fH)
      }

      function mJ(kk) {
        return Mh(kk) ? kk.network_timing : kk
      }
      const GJ = ah("[SessionRecording]"),
        QJ = [1, 2, 3, 4, 5, 6, 7, 12],
        hJ = kk => ({
          rrwebMethod: kk,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function cJ() {
        var kk;
        return null == xh || null === (kk = xh.__PosthogExtensions__) || void 0 === kk ? void 0 : kk.rrweb
      }

      function xJ() {
        var kk;
        return null === (kk = cJ()) || void 0 === kk ? void 0 : kk.record
      }

      function HJ(kk) {
        try {
          return JSON.stringify(kk)
        } catch (mk) {
          if (mk instanceof RangeError) throw mk;
          return JSON.stringify(kk, Tx())
        }
      }

      function JJ(kk) {
        return jH(function(kk, mk) {
          void 0 === mk && (mk = {});
          var Gk = function() {
              var kk = 4294967295;
              return {
                p(mk) {
                  for (var Gk = kk, Qk = 0; mk.length > Qk; ++Qk) Gk = dH[255 & Gk ^ mk[Qk]] ^ Gk >>> 8;
                  kk = Gk
                },
                d: () => 4294967295 ^ kk
              }
            }(),
            Qk = kk.length;
          Gk.p(kk);
          var hk, ck, xk, Hk, Jk = (Hk = 10 + ((hk = mk).filename && hk.filename.length + 1 || 0), function(kk, mk, Gk, Qk, hk, ck) {
              var xk = kk.length,
                Hk = new Dx(Qk + xk + 5 * (1 + Math.floor(xk / 7e3)) + 8),
                Jk = Hk.subarray(Qk, Hk.length - 8),
                dk = 0;
              if (!mk || 8 > xk)
                for (var Zk = 0; xk >= Zk; Zk += 65535) {
                  var jk = Zk + 65535;
                  xk > jk ? dk = xH(Jk, dk, kk.subarray(Zk, jk)) : (Jk[Zk] = ck, dk = xH(Jk, dk, kk.subarray(Zk, xk)))
                } else {
                  for (var Mk = JH[mk - 1], nk = Mk >>> 13, ek = 8191 & Mk, Xk = (1 << Gk) - 1, Uk = new ax(32768), gk = new ax(Xk + 1), lk = Math.ceil(Gk / 3), pk = 2 * lk, qk = function(mk) {
                      return (kk[mk] ^ kk[mk + 1] << lk ^ kk[mk + 2] << pk) & Xk
                    }, Ck = new wx(25e3), Rk = new ax(288), Pk = new ax(32), Lk = 0, ik = 0, Ik = (Zk = 0, 0), Tk = 0, vk = 0; xk > Zk; ++Zk) {
                    var Sk = qk(Zk),
                      uk = 32767 & Zk,
                      Dk = gk[Sk];
                    if (Uk[uk] = Dk, gk[Sk] = uk, Zk >= Tk) {
                      var ak = xk - Zk;
                      if ((Lk > 7e3 || Ik > 24576) && ak > 423) {
                        dk = HH(kk, Jk, 0, Ck, Rk, Pk, ik, Ik, vk, Zk - vk, dk), Ik = Lk = ik = 0, vk = Zk;
                        for (var wk = 0; 286 > wk; ++wk) Rk[wk] = 0;
                        for (wk = 0; 30 > wk; ++wk) Pk[wk] = 0
                      }
                      var Ek = 2,
                        Yk = 0,
                        Ok = ek,
                        Kk = uk - Dk & 32767;
                      if (ak > 2 && Sk == qk(Zk - Kk))
                        for (var bk = Math.min(nk, ak) - 1, tk = Math.min(32767, Zk), Bk = Math.min(258, ak); tk >= Kk && --Ok && uk != Dk;) {
                          if (kk[Zk + Ek] == kk[Zk + Ek - Kk]) {
                            for (var Nk = 0; Bk > Nk && kk[Zk + Nk] == kk[Zk + Nk - Kk]; ++Nk);
                            if (Nk > Ek) {
                              if (Ek = Nk, Yk = Kk, Nk > bk) break;
                              var Wk = Math.min(Kk, Nk - 2),
                                Vk = 0;
                              for (wk = 0; Wk > wk; ++wk) {
                                var zk = Zk - Kk + wk + 32768 & 32767,
                                  Ak = zk - Uk[zk] + 32768 & 32767;
                                Ak > Vk && (Vk = Ak, Dk = zk)
                              }
                            }
                          }
                          Kk += (uk = Dk) - (Dk = Uk[uk]) + 32768 & 32767
                        }
                      if (Yk) {
                        Ck[Ik++] = 268435456 | tx[Ek] << 18 | Bx[Yk];
                        var yk = 31 & tx[Ek],
                          Fk = 31 & Bx[Yk];
                        ik += Ex[yk] + Yx[Fk], ++Rk[257 + yk], ++Pk[Fk], Tk = Zk + Ek, ++Lk
                      } else Ck[Ik++] = kk[Zk], ++Rk[kk[Zk]]
                    }
                  }
                  dk = HH(kk, Jk, ck, Ck, Rk, Pk, ik, Ik, vk, Zk - vk, dk)
                }
              return sx(Hk, 0, Qk + rx(dk) + 8)
            }(ck = kk, null == (xk = mk).level ? 6 : xk.level, null == xk.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(ck.length)))) : 12 + xk.mem, Hk, 0, !0)),
            dk = Jk.length;
          return function(kk, mk) {
            var Gk = mk.filename;
            if (kk[0] = 31, kk[1] = 139, kk[2] = 8, kk[8] = 2 > mk.level ? 4 : 9 == mk.level ? 2 : 0, kk[9] = 3, 0 != mk.mtime && ZH(kk, 4, Math.floor(new Date(mk.mtime || Date.now()) / 1e3)), Gk) {
              kk[3] = 8;
              for (var Qk = 0; Gk.length >= Qk; ++Qk) kk[Qk + 10] = Gk.charCodeAt(Qk)
            }
          }(Jk, mk), ZH(Jk, dk - 8, Gk.d()), ZH(Jk, dk - 4, Qk), Jk
        }(function(kk) {
          var mk = kk.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(kk);
          for (var Gk = new Dx(kk.length + (kk.length >>> 1)), Qk = 0, hk = function(kk) {
              Gk[Qk++] = kk
            }, ck = 0; mk > ck; ++ck) {
            if (Qk + 5 > Gk.length) {
              var xk = new Dx(Qk + 8 + (mk - ck << 1));
              xk.set(Gk), Gk = xk
            }
            var Hk = kk.charCodeAt(ck);
            128 > Hk ? hk(Hk) : 2048 > Hk ? (hk(192 | Hk >>> 6), hk(128 | 63 & Hk)) : Hk > 55295 && 57344 > Hk ? (hk(240 | (Hk = 65536 + (1047552 & Hk) | 1023 & kk.charCodeAt(++ck)) >>> 18), hk(128 | Hk >>> 12 & 63), hk(128 | Hk >>> 6 & 63), hk(128 | 63 & Hk)) : (hk(224 | Hk >>> 12), hk(128 | Hk >>> 6 & 63), hk(128 | 63 & Hk))
          }
          return sx(Gk, 0, Qk)
        }(HJ(kk))), !0)
      }

      function dJ(kk) {
        return ZJ.apply(this, arguments)
      }

      function ZJ() {
        return ZJ = ck((function*(kk) {
          const mk = yield function(kk) {
            return Th.apply(this, arguments)
          }(HJ(kk), XH.DEBUG, {
            rethrow: !0
          });
          return jH(new Uint8Array(yield mk.arrayBuffer()), !0)
        })), ZJ.apply(this, arguments)
      }
      let jJ, MJ;
      const nJ = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let eJ = !1;

      function XJ(kk) {
        var mk;
        return Zh(kk) && 0 === kk.length ? (jJ = null !== (mk = jJ) && void 0 !== mk ? mk : JJ([]), jJ) : JJ(kk)
      }

      function UJ(kk) {
        return gJ.apply(this, arguments)
      }

      function gJ() {
        return (gJ = ck((function*(kk) {
          var mk;
          return Zh(kk) && 0 === kk.length ? jJ || (MJ = null !== (mk = MJ) && void 0 !== mk ? mk : dJ([]).then((kk => (jJ = kk, kk))).catch((kk => {
            throw jJ = void 0, MJ = void 0, kk
          })), MJ) : dJ(kk)
        }))).apply(this, arguments)
      }

      function lJ(kk) {
        return nJ && !eJ && function(kk) {
          return 2 === kk.type || 3 === kk.type && (0 === kk.data.source || 8 === kk.data.source)
        }(kk)
      }

      function pJ(kk) {
        return {
          event: kk,
          size: Sx(kk)
        }
      }

      function qJ(kk, mk) {
        return Qk(Qk({}, kk), {}, {
          data: mk,
          cv: "2024-10"
        })
      }

      function CJ(kk, mk) {
        return Qk(Qk({}, kk), {}, {
          cv: "2024-10",
          data: Qk(Qk({}, kk.data), mk)
        })
      }

      function oJ(kk) {
        try {
          if (2 === kk.type) return pJ(qJ(kk, JJ(kk.data)));
          if (3 === kk.type && 0 === kk.data.source) return pJ(CJ(kk, {
            texts: XJ(kk.data.texts),
            attributes: XJ(kk.data.attributes),
            removes: XJ(kk.data.removes),
            adds: XJ(kk.data.adds)
          }));
          if (3 === kk.type && 8 === kk.data.source) return pJ(CJ(kk, {
            adds: kk.data.adds ? JJ(kk.data.adds) : void 0,
            removes: kk.data.removes ? JJ(kk.data.removes) : void 0
          }))
        } catch (kk) {
          GJ.warn("could not compress event - will use uncompressed event", kk)
        }
        return {
          event: kk,
          size: vx(kk)
        }
      }

      function RJ() {
        return (RJ = ck((function*(kk) {
          try {
            if (2 === kk.type) return pJ(qJ(kk, yield dJ(kk.data)));
            if (3 === kk.type && 0 === kk.data.source) {
              const [mk, Gk, Qk, hk] = yield Promise.all([UJ(kk.data.texts), UJ(kk.data.attributes), UJ(kk.data.removes), UJ(kk.data.adds)]);
              return pJ(CJ(kk, {
                texts: mk,
                attributes: Gk,
                removes: Qk,
                adds: hk
              }))
            }
            if (3 === kk.type && 8 === kk.data.source) {
              const [mk, Gk] = yield Promise.all([kk.data.adds ? dJ(kk.data.adds) : void 0, kk.data.removes ? dJ(kk.data.removes) : void 0]);
              return pJ(CJ(kk, {
                adds: mk,
                removes: Gk
              }))
            }
          } catch (mk) {
            return (kk => {
              if (!kk || "object" != typeof kk) return !1;
              const mk = "name" in kk ? String(kk.name) : "";
              return (kk => !(!kk || "object" != typeof kk) && "NotReadableError" === ("name" in kk ? String(kk.name) : ""))(kk) || mk === Rh
            })(mk) && (eJ = !0), GJ.warn("could not compress event asynchronously - trying synchronous compression", mk), oJ(kk)
          }
          return {
            event: kk,
            size: vx(kk)
          }
        }))).apply(this, arguments)
      }

      function PJ(kk, mk) {
        return 5 === kk.type && kk.data.tag === mk
      }

      function LJ(kk) {
        return PJ(kk, "sessionIdle")
      }

      function iJ(kk) {
        return PJ(kk, "$session_ending")
      }

      function IJ(kk) {
        return PJ(kk, "$session_starting")
      }
      var TJ = class {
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
          return LH(this._instance.get_property(Bc), this.sessionId)
        }
        get zt() {
          var kk;
          const mk = null === (kk = this.ne) || void 0 === kk ? void 0 : kk.sampleRate;
          return gh(mk) ? mk : null
        }
        get ie() {
          var kk, mk;
          return null !== (kk = null === (mk = this.re) || void 0 === mk ? void 0 : mk.getMinimumDuration(this.sessionId)) && void 0 !== kk ? kk : null
        }
        constructor(kk, mk) {
          this._instance = kk, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (kk, mk, Gk) => {
            var Qk, hk, ck, xk;
            if (!Gk) return;
            if (kk === this.Xt && mk === this.je) return;
            const Hk = !Gk.noSessionId && (Gk.activityTimeout || Gk.sessionPastMaximumLength),
              Jk = this.Xt,
              dk = this.je;
            var Zk;
            if (Hk && this.Vt("$session_ending", {
                currentSessionId: Jk,
                currentWindowId: dk,
                nextSessionId: kk,
                nextWindowId: mk,
                changeReason: Gk,
                lastActivityTimestamp: this.le,
                flushed_size: null === (Zk = this.Be) || void 0 === Zk ? void 0 : Zk.currentTrackedSize(Jk)
              }), null === (Qk = this._instance.persistence) || void 0 === Qk || Qk.unregister("$debug_first_full_snapshot_timestamp"), null === (hk = cJ()) || void 0 === hk || null === (ck = hk.resetMaxDepthState) || void 0 === ck || ck.call(hk), this.Vt("$session_id_change", {
                sessionId: kk,
                windowId: mk,
                changeReason: Gk
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === kk && this.je === mk)) {
              const mk = this.Xt !== kk && !1 !== this.de;
              this.de = "unknown", this.He(mk)
            }
            Hk && this.Vt("$session_starting", {
              previousSessionId: Jk,
              previousWindowId: dk,
              nextSessionId: kk,
              nextWindowId: mk,
              changeReason: Gk,
              lastActivityTimestamp: this.le
            }), null === (xk = this.re) || void 0 === xk || xk.makeSamplingDecisions(kk)
          }, this.Ue = !1, this.We = () => {
            var kk;
            return (null === (kk = this._instance.persistence) || void 0 === kk ? void 0 : kk.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var kk, mk;
            if (0 === this.Rt.data.length) return null;
            const Gk = null === (kk = this.Rt.data[0]) || void 0 === kk ? void 0 : kk.timestamp,
              Qk = null === (mk = this.Rt.data[this.Rt.data.length - 1]) || void 0 === mk ? void 0 : mk.timestamp;
            return gh(Gk) && gh(Qk) ? Qk - Gk : null
          }, this.Ge = () => {
            var kk, mk;
            const Gk = this.ie;
            if (!gh(Gk)) return !1;
            if (null === (kk = null === (mk = this._instance.config.session_recording) || void 0 === mk ? void 0 : mk.strictMinimumDuration) || void 0 === kk || !kk) {
              const kk = this.Qe;
              return gh(kk) && kk >= 0 && Gk > kk
            }
            if (this.We()) return !1;
            const Qk = this.Ve();
            return !!Xh(Qk) || Gk > Qk || (null === (hk = this._instance.persistence) || void 0 === hk || hk.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var hk
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == Qh ? void 0 : Qh.visibilityState) && ("visible" === Qh.visibilityState && (this.Je = !0), this.Vt("window " + Qh.visibilityState, {}))
          }, this.Je = null == mk || mk;
          const {
            sessionId: Gk,
            windowId: Qk,
            sessionStartTimestamp: hk
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = Gk, this.je = Qk, this._sessionStartTimestamp = hk, this.et = new Rx(this._instance), this.Y = new ox(this._instance), this.tt = new Px(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || GJ.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new UH(this._instance)
        }
        setDocumentWasEverVisible(kk) {
          kk && (this.Je = !0)
        }
        get ln() {
          var kk, mk, Gk, Qk, hk, ck, xk, Hk, Jk;
          const dk = null === (kk = this.ne) || void 0 === kk ? void 0 : kk.masking,
            Zk = {
              maskAllInputs: null === (mk = this._instance.config.session_recording) || void 0 === mk ? void 0 : mk.maskAllInputs,
              maskTextSelector: null === (Gk = this._instance.config.session_recording) || void 0 === Gk ? void 0 : Gk.maskTextSelector,
              blockSelector: null === (Qk = this._instance.config.session_recording) || void 0 === Qk ? void 0 : Qk.blockSelector,
              maskAllElementAttributes: null === (hk = this._instance.config.session_recording) || void 0 === hk ? void 0 : hk.maskAllElementAttributes
            },
            jk = null !== (ck = null == Zk ? void 0 : Zk.maskAllInputs) && void 0 !== ck ? ck : null == dk ? void 0 : dk.maskAllInputs,
            Mk = null !== (xk = null == Zk ? void 0 : Zk.maskTextSelector) && void 0 !== xk ? xk : null == dk ? void 0 : dk.maskTextSelector,
            nk = null !== (Hk = null == Zk ? void 0 : Zk.blockSelector) && void 0 !== Hk ? Hk : null == dk ? void 0 : dk.blockSelector,
            ek = null !== (Jk = null == Zk ? void 0 : Zk.maskAllElementAttributes) && void 0 !== Jk ? Jk : null == dk ? void 0 : dk.maskAllElementAttributes;
          return nh(jk) && nh(Mk) && nh(nk) && nh(ek) ? void 0 : {
            maskAllInputs: null == jk || jk,
            maskTextSelector: Mk,
            blockSelector: nk,
            maskAllElementAttributes: ek
          }
        }
        un() {
          var kk;
          if (this.xe) return;
          const mk = null === (kk = this.ne) || void 0 === kk ? void 0 : kk.masking;
          if (Uh(mk)) return;
          const Gk = this._instance.config.session_recording,
            Qk = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((kk => {
              const Qk = null == Gk ? void 0 : Gk[kk],
                hk = mk[kk];
              return !nh(Qk) && Qk !== hk
            }));
          0 !== Qk.length && (this.xe = !0, GJ.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + Qk.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == Gk ? void 0 : Gk.maskAllInputs,
              maskTextSelector: null == Gk ? void 0 : Gk.maskTextSelector,
              blockSelector: null == Gk ? void 0 : Gk.blockSelector,
              maskAllElementAttributes: null == Gk ? void 0 : Gk.maskAllElementAttributes
            },
            project: mk
          }))
        }
        get cn() {
          var kk;
          return qh(null === (kk = this._instance.config.session_recording.canvasCapture) || void 0 === kk ? void 0 : kk.resolutionScale, .1, 1, ah("canvas recording resolution scale"), 1)
        }
        get dn() {
          var kk, mk, Gk, Qk, hk, ck, xk;
          const Hk = this._instance.config.session_recording.captureCanvas,
            Jk = null === (kk = this.ne) || void 0 === kk ? void 0 : kk.canvasRecording,
            dk = null !== (mk = null !== (Gk = null == Hk ? void 0 : Hk.recordCanvas) && void 0 !== Gk ? Gk : null == Jk ? void 0 : Jk.enabled) && void 0 !== mk && mk,
            Zk = null !== (Qk = null !== (hk = null == Hk ? void 0 : Hk.canvasFps) && void 0 !== hk ? hk : null == Jk ? void 0 : Jk.fps) && void 0 !== Qk ? Qk : 4;
          let jk = null !== (ck = null !== (xk = null == Hk ? void 0 : Hk.canvasQuality) && void 0 !== xk ? xk : null == Jk ? void 0 : Jk.quality) && void 0 !== ck ? ck : .4;
          if ("string" == typeof jk) {
            const kk = parseFloat(jk);
            jk = isNaN(kk) ? .4 : kk
          }
          return {
            enabled: dk,
            fps: qh(Zk, 0, 12, ah("canvas recording fps"), 4),
            quality: qh(jk, 0, 1, ah("canvas recording quality"), .4)
          }
        }
        get hn() {
          var kk;
          const mk = !!(null === (kk = this.ne) || void 0 === kk ? void 0 : kk.consoleLogRecordingEnabled),
            Gk = this._instance.config.enable_recording_console_log;
          return null != Gk ? Gk : mk
        }
        get wj() {
          var kk, mk, Gk;
          const Qk = null === (kk = this.ne) || void 0 === kk ? void 0 : kk.networkPayloadCapture,
            hk = {
              recordHeaders: null === (mk = this._instance.config.session_recording) || void 0 === mk ? void 0 : mk.recordHeaders,
              recordBody: null === (Gk = this._instance.config.session_recording) || void 0 === Gk ? void 0 : Gk.recordBody
            },
            ck = (null == hk ? void 0 : hk.recordHeaders) || (null == Qk ? void 0 : Qk.recordHeaders),
            xk = (null == hk ? void 0 : hk.recordBody) || (null == Qk ? void 0 : Qk.recordBody),
            Hk = mJ(this._instance.config.capture_performance),
            Jk = mJ(null == Qk ? void 0 : Qk.capturePerformance),
            dk = !!(lh(Hk) ? Hk : Jk);
          return ck || xk || dk ? {
            recordHeaders: ck,
            recordBody: xk,
            recordPerformance: dk
          } : void 0
        }
        vn() {
          var kk, mk;
          const Gk = [],
            hk = null === (kk = xh.__PosthogExtensions__) || void 0 === kk || null === (kk = kk.rrwebPlugins) || void 0 === kk ? void 0 : kk.getRecordConsolePlugin;
          hk && this.hn && Gk.push(hk());
          const ck = null === (mk = xh.__PosthogExtensions__) || void 0 === mk || null === (mk = mk.rrwebPlugins) || void 0 === mk ? void 0 : mk.getRecordNetworkPlugin;
          if (this.wj && jh(ck))
            if (!Yh.includes(hh.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const kk = jh(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              Gk.push(ck(Qk(Qk({}, ((kk, mk, Gk) => {
                const hk = {
                    payloadSizeLimitBytes: mc.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...mc.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...mk.payloadHostDenyList || [], ...mc.payloadHostDenyList]
                  },
                  ck = !1 !== kk.session_recording.recordHeaders && mk.recordHeaders,
                  xk = !1 !== kk.session_recording.recordBody && mk.recordBody,
                  Hk = !1 !== kk.capture_performance && mk.recordPerformance,
                  Jk = (kk => {
                    const mk = kc(kk);
                    return kk => ((null == kk ? void 0 : kk.requestBody) && (kk.requestBody = Hc(kk.requestBody, kk.requestHeaders, mk, "Request")), (null == kk ? void 0 : kk.responseBody) && (kk.responseBody = Hc(kk.responseBody, kk.responseHeaders, mk, "Response")), kk)
                  })(hk),
                  dk = mk => {
                    return Jk(((kk, mk, Gk) => {
                      var Qk;
                      if (null == Gk ? void 0 : Gk(kk.name)) return;
                      const hk = Oh(kk.name);
                      let ck = 0 === mk.indexOf("http") ? null === (Qk = Oh(mk)) || void 0 === Qk ? void 0 : Qk.pathname : mk;
                      "/" === ck && (ck = "");
                      const xk = null == hk ? void 0 : hk.pathname.replace(ck || "", "");
                      return hk && xk && xc.some((kk => 0 === xk.indexOf(kk))) ? void 0 : kk
                    })((cc((Qk = mk).requestHeaders), cc(Qk.responseHeaders), Qk), kk.api_host, Gk));
                    var Qk
                  },
                  Zk = jh(kk.session_recording.maskNetworkRequestFn);
                return Zk && jh(kk.session_recording.maskCapturedNetworkRequestFn) ? Dh.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : Zk && (kk.session_recording.maskCapturedNetworkRequestFn = mk => {
                  const Gk = kk.session_recording.maskNetworkRequestFn({
                    url: mk.name
                  });
                  return !Gk && mk.isInitial ? Gk : Qk(Qk({}, mk), {}, {
                    name: null == Gk ? void 0 : Gk.url
                  })
                }), hk.maskRequestFn = jh(kk.session_recording.maskCapturedNetworkRequestFn) ? mk => {
                  var Gk, Qk;
                  const hk = dk(mk);
                  if (!hk) return;
                  const ck = hk.isInitial ? {
                      name: "",
                      entryType: hk.entryType,
                      startTime: hk.startTime,
                      duration: hk.duration,
                      endTime: hk.endTime,
                      timeOrigin: hk.timeOrigin,
                      timestamp: hk.timestamp,
                      isInitial: !0
                    } : void 0,
                    xk = null === (Gk = (Qk = kk.session_recording).maskCapturedNetworkRequestFn) || void 0 === Gk ? void 0 : Gk.call(Qk, hk);
                  return Uh(xk) && ck ? (dc.add(ck), ck) : null != xk ? xk : void 0
                } : kk => function(kk) {
                  if (!nh(kk)) return kk.requestBody = Jc(kk.requestBody, "Request"), kk.responseBody = Jc(kk.responseBody, "Response"), kk
                }(dk(kk)), Qk(Qk(Qk({}, mc), hk), {}, {
                  recordHeaders: ck,
                  recordBody: xk,
                  recordPerformance: Hk,
                  recordInitialRequests: Hk,
                  streamNetworkBody: !0 === kk.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.wj, kk)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else GJ.info("NetworkCapture not started because we are on localhost.");
          return Gk
        }
        pn(kk) {
          return this._instance.config.disable_capture_url_hashes ? oh(kk) : kk
        }
        mn(kk) {
          const mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? oh(kk) : this.pn(kk),
            Gk = this._instance.config.mask_personal_data_properties ? [...TH, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(kk, mk) {
            if (!kk || !mk || !mk.length) return kk;
            const Gk = kk.split("#"),
              Qk = Gk[1],
              hk = (Gk[0] || "").split("?"),
              ck = hk[1],
              xk = hk[0],
              Hk = (ck || "").split("&"),
              Jk = [];
            for (let Zk = 0; Hk.length > Zk; Zk++) {
              const kk = Hk[Zk].split("=");
              Zh(kk) && (mk.includes(kk[0]) ? Jk.push(kk[0] + "=<masked>") : Jk.push(Hk[Zk]))
            }
            let dk = xk;
            return null != ck && (dk += "?" + Jk.join("&")), null != Qk && (dk += "#" + Qk), dk
          }(mk, Gk))
        }
        gn(kk) {
          const mk = this._instance.config.session_recording;
          if (mk.maskCapturedNetworkRequestFn) {
            var Gk;
            const Qk = mk.maskCapturedNetworkRequestFn({
              name: kk
            });
            return null !== (Gk = null == Qk ? void 0 : Qk.name) && void 0 !== Gk ? Gk : null == Qk ? void 0 : Qk.url
          }
          if (mk.maskNetworkRequestFn) {
            const Gk = mk.maskNetworkRequestFn({
              url: kk
            });
            return null == Gk ? void 0 : Gk.url
          }
          return kk
        }
        yn(kk) {
          try {
            return kk.rrwebMethod(), !0
          } catch (mk) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: kk.enqueuedAt || Date.now(),
              attempt: kk.attempt + 1,
              rrwebMethod: kk.rrwebMethod
            }) : GJ.warn("could not emit queued rrweb event.", mk, kk), !1
          }
        }
        Vt(kk, mk) {
          return this.yn(hJ((() => xJ().addCustomEvent(kk, mk))))
        }
        bn() {
          var kk;
          return this.ae && !0 === (null === (kk = this._instance.config.session_recording) || void 0 === kk ? void 0 : kk.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(kk) {
          if (!this.bn()) return !1;
          try {
            const mk = xJ();
            return !!mk && (mk.addCustomEvent("$json_ld", kk), this.bn())
          } catch (kk) {
            return !1
          }
        }
        kn() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var mk;
            return null === (mk = this._n) || void 0 === mk ? void 0 : mk.scan(kk)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !mh) return;
            const kk = new URL(mh.location.href),
              mk = this.mn(kk.origin + kk.pathname + kk.search);
            this.xn !== mk && (this.xn = mk, this.Vt("$url_changed", {
              href: mk
            }))
          } catch (kk) {}
        }
        Cn() {
          if (this.ce.length) {
            const kk = [...this.ce];
            this.ce = [], kk.forEach((kk => {
              Date.now() - kk.enqueuedAt > 2e3 || this.yn(kk)
            }))
          }
        }
        jt() {
          return this.yn(hJ((() => xJ().takeFullSnapshot())))
        }
        get In() {
          var kk, mk, Gk;
          if ((null === (kk = this.re) || void 0 === kk ? void 0 : kk.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var Qk;
            const kk = null === (Qk = this._instance.config.session_recording) || void 0 === Qk ? void 0 : Qk.trigger_pending_buffer_interval_millis;
            return gh(kk) && Number.isFinite(kk) && kk >= 1e3 && 36e5 >= kk ? kk : 6e4
          }
          return null !== (mk = null === (Gk = this._instance.config.session_recording) || void 0 === Gk ? void 0 : Gk.full_snapshot_interval_millis) && void 0 !== mk ? mk : 3e5
        }
        Mn() {
          if (this.Tn && clearInterval(this.Tn), !0 === this.de) return;
          const kk = this.In;
          kk && (this.Tn = setInterval((() => {
            this.jt()
          }), kk))
        }
        Bt(kk) {
          "event" === kk && this.Rn(), !this.Y.urlBlocked && ["sampled", "active"].includes(this.status) && this.Mn()
        }
        En() {
          var kk;
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (kk = this._n) || void 0 === kk || kk.scan(), clearInterval(this.Tn), GJ.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var kk;
          this.Y.urlBlocked && (null === (kk = this._n) || void 0 === kk || kk.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), GJ.info("recording resumed"))
        }
        $n(kk, mk) {
          var Gk;
          if ("event" === kk && this.Rn(), !this.ue && (null === (Gk = this.re) || void 0 === Gk ? void 0 : Gk.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var Qk, hk;
              const Gk = "url" === kk ? Nc : Wc;
              null === (Qk = this._instance.persistence) || void 0 === Qk || Qk.register({
                [Gk]: this.sessionId
              }), null === (hk = this.re) || void 0 === hk || hk.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(kk + "_trigger_matched", {
                ["url" === kk ? "matchedUrl" : "matchedEvent"]: mk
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
          const kk = this._instance.get_property("$session_recording_remote_config");
          if (!kk) return;
          let mk;
          try {
            mk = Mh(kk) ? kk : JSON.parse(kk)
          } catch (kk) {
            return void GJ.warn("persisted remote config for session recording is invalid and will be ignored", kk)
          }
          if (!this.isStarted && !this.Ue) {
            var Gk;
            const Qk = null !== (Gk = mk.cache_timestamp) && void 0 !== Gk ? Gk : Date.now();
            if (Date.now() - Qk > 36e5) return void GJ.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: Qk,
              persistedConfig: kk
            })
          }
          return mk
        }
        On(kk, mk, Gk) {
          this._instance.get_property(kk) && (mk(), Gk())
        }
        start(kk) {
          var mk, Gk;
          const Qk = this.ne;
          if (!Qk) return void GJ.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const kk = !1 !== this.de && !this.we;
            this.Ke(kk ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = kk, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: hk,
            windowId: ck,
            sessionStartTimestamp: xk
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = hk, this.je = ck, this._sessionStartTimestamp = xk, this.Ln(), null === (mk = this._instance.persistence) || void 0 === mk || mk.unregister("$debug_first_full_snapshot_timestamp"), (null == Qk ? void 0 : Qk.endpoint) && (this.oe = null == Qk ? void 0 : Qk.endpoint), this.re = 2 === (null == Qk ? void 0 : Qk.version) && (null == Qk ? void 0 : Qk.triggerGroups) && Qk.triggerGroups.length > 0 ? new IH(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new iH(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(Qk), null === (Gk = this.Wt) || void 0 === Gk || Gk.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((kk, mk) => this.$n(kk, mk))), this.On(Oc, (() => {
            this.overrideSampling()
          }), (() => {
            var kk;
            return null === (kk = this._instance.persistence) || void 0 === kk ? void 0 : kk.unregister(Oc)
          })), this.On(Kc, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var kk;
            return null === (kk = this._instance.persistence) || void 0 === kk ? void 0 : kk.unregister(Kc)
          })), this.On(tc, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var kk;
            return null === (kk = this._instance.persistence) || void 0 === kk ? void 0 : kk.unregister(tc)
          })), this.On(bc, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var kk;
            return null === (kk = this._instance.persistence) || void 0 === kk ? void 0 : kk.unregister(bc)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (Eh(mh, "beforeunload", this.Ze), Eh(mh, "pagehide", this.en), Eh(mh, "offline", this.nn), Eh(mh, "online", this.rn), Eh(Qh, "visibilitychange", this.sn), !this.De && jh(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && jh(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((kk, mk, Gk) => {
              var Qk;
              null === (Qk = this.Ne) || void 0 === Qk || Qk.call(this), this.Ne = void 0, this.qe(kk, mk, Gk)
            }))
          })) : jh(this.Yt.on) || GJ.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), Uh(this.Le) && (this.Le = this._instance.on("eventCaptured", (kk => {
            try {
              if ("$pageview" === kk.event) {
                const mk = (null == kk ? void 0 : kk.properties.$current_url) ? this.mn(kk.properties.$current_url) : "";
                if (!mk) return;
                this.Vt("$pageview", {
                  href: mk
                })
              }
            } catch (kk) {
              GJ.error("Could not add $pageview to rrweb session", kk)
            }
          }))), "active" === this.status && this.qt(kk || "recording_initialized"))
        }
        Fn() {
          var kk, mk, Gk, Qk, hk, ck;
          null == mh || mh.removeEventListener("beforeunload", this.Ze), null == mh || mh.removeEventListener("pagehide", this.en), null == mh || mh.removeEventListener("offline", this.nn), null == mh || mh.removeEventListener("online", this.rn), null == Qh || Qh.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (kk = this.Le) || void 0 === kk || kk.call(this), this.Le = void 0, null === (mk = this.Wt) || void 0 === mk || mk.call(this), this.Wt = void 0, null === (Gk = this.De) || void 0 === Gk || Gk.call(this), this.De = void 0, null === (Qk = this.Fe) || void 0 === Qk || Qk.call(this), this.Fe = void 0, null === (hk = this.Ne) || void 0 === hk || hk.call(this), this.Ne = void 0, null === (ck = this.re) || void 0 === ck || ck.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var kk, mk;
          null === (kk = this.Bn) || void 0 === kk || kk.stop(), this.ce = [], null === (mk = this._n) || void 0 === mk || mk.stop(), this._n = void 0, this.ae = !1;
          try {
            var Gk;
            null === (Gk = this.se) || void 0 === Gk || Gk.call(this)
          } catch (kk) {
            GJ.warn("could not stop rrweb", kk)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const kk = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            kk === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), GJ.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), GJ.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), GJ.info("stopped")
        }
        Un() {
          this.Ke(void 0, {
            preserveLogDedup: this.Ue
          }), this.ye = !1
        }
        flushBeforeIdentityReset() {
          (this.isStarted || this.Pe) && (this.Xe(), this.Ye())
        }
        He(kk) {
          this.Ue = !0, this.le = Date.now();
          try {
            var mk, Gk;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (mk = cJ()) || void 0 === mk || null === (Gk = mk.resetSnapshotCostState) || void 0 === Gk || Gk.call(mk), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(kk ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(kk) {
          let {
            preserveLogDedup: mk = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !nh(kk), this.Hn = kk, nh(kk)) return void(mk || (this.Vn = void 0));
          if (this.Ue) return;
          const Gk = `${this.sessionId}:${kk}`;
          Gk !== this.Vn && (this.Vn = Gk, GJ.info(`holding buffer: ${kk}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: kk = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, kk && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), GJ.info("discarded")
        }
        Qn(kk, mk, Gk, Qk, hk) {
          if (-1 === Gk) return this.me += 1, void GJ.warn("could not stringify event - dropping it to keep the rest of the recording");
          const ck = {
            $snapshot_bytes: Gk,
            $snapshot_data: mk,
            $session_id: Qk,
            $window_id: hk
          };
          "disabled" !== this.status ? (this.Zn(kk, Qk), this.Jn(ck)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (kk) {
            this.Se || (this.Se = !0, GJ.error("could not track full snapshot cost", kk))
          }
        }
        Xn() {
          var kk, mk;
          const Gk = null === (kk = cJ()) || void 0 === kk || null === (mk = kk.getLastSnapshotCost) || void 0 === mk ? void 0 : mk.call(kk);
          Gk && Gk !== this.Wn && (this.Wn = Gk, 500 > Gk.durationMs || GJ.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(Gk.durationMs),
            stylesheetMs: Math.round(Gk.stylesheetMs),
            nodeCount: Gk.nodeCount,
            cssRuleCount: Gk.cssRuleCount,
            nonDeferrableCssRuleCount: Gk.nonDeferrableCssRuleCount,
            deferredStylesheetCount: Gk.deferredStylesheetCount
          }))
        }
        Zn(kk, mk) {
          2 !== kk.type ? 3 === kk.type && (nh(this.Te) || this.Te === mk || this.Re === mk || (this.Re = mk, GJ.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: mk
          }), this.jt())) : this.Te = mk
        }
        Yn(kk) {
          kk.counted && kk.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), kk.counted = !1, this.Ae = this.Ae.filter((mk => mk !== kk))
        }
        ti(kk, mk, Gk) {
          kk.processed || kk.generation !== this.Oe || (kk.processed = !0, this.Qn(kk.event, mk, Gk, kk.targetSessionId, kk.targetWindowId))
        }
        ei(kk) {
          try {
            let mk, Gk = kk.event;
            if (kk.compressionEnabled) try {
              ({
                event: Gk,
                size: mk
              } = oJ(kk.event))
            } catch (kk) {
              GJ.warn("could not process queued compression event - will use uncompressed event", kk)
            }
            nh(mk) && (mk = vx(kk.event));
            try {
              this.ti(kk, Gk, mk)
            } catch (kk) {
              GJ.warn("could not capture queued compression event", kk)
            }
          } finally {
            this.Yn(kk)
          }
        }
        Xe() {
          [...this.Ae].forEach((kk => {
            try {
              this.ei(kk)
            } catch (kk) {
              GJ.warn("could not drain queued compression event", kk)
            }
          }))
        }
        ni(kk, mk, Gk, Qk) {
          var hk = this;
          const xk = {
            event: kk,
            compressionEnabled: mk,
            targetSessionId: Gk,
            targetWindowId: Qk,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(xk), this.$e += 1;
          const Hk = (Jk = ck((function*() {
            try {
              if (xk.processed) return;
              let Gk, Qk;
              try {
                const hk = mk ? lJ(kk) ? yield function(kk) {
                  return RJ.apply(this, arguments)
                }(kk): oJ(kk): {
                  event: kk,
                  size: vx(kk)
                };
                Gk = hk.event, Qk = hk.size
              } catch (mk) {
                GJ.warn("could not process queued compression event - will use uncompressed event", mk), Gk = kk, Qk = vx(kk)
              }
              hk.ti(xk, Gk, Qk)
            } finally {
              hk.Yn(xk)
            }
          })), function() {
            return Jk.apply(this, arguments)
          });
          var Jk;
          this.jn = this.jn ? this.jn.catch((() => {})).then(Hk) : Hk()
        }
        onRRwebEmit(kk) {
          var mk, Gk, Qk, hk, ck, xk, Hk, Jk, dk, Zk, jk, Mk;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !kk || !Mh(kk)) return;
          if (4 === kk.type) {
            const mk = this.mn(kk.data.href);
            if (this.xn = mk, !mk) return;
            kk.data.href = mk
          } else this.Sn();
          if (null === (mk = this.re) || void 0 === mk || mk.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((kk, mk) => this.$n(kk, mk))), this.Y.urlBlocked && (5 !== (Zk = kk).type || "recording paused" !== Zk.data.tag)) return;
          2 === kk.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (jk = this.Bn) || void 0 === jk || jk.reset(), null === (Mk = this._instance.persistence) || void 0 === Mk || Mk.register_once({
            $debug_first_full_snapshot_timestamp: kk.timestamp
          }, void 0));
          const nk = 2 === kk.type && (null === (Gk = this.re) || void 0 === Gk ? void 0 : Gk.hasPendingTriggers(this.sessionId));
          nk && this.ii();
          const ek = this.Bn ? this.Bn.throttleMutations(kk) : kk;
          if (!ek) return void(!0 === this.de && this.he++);
          const Xk = function(kk) {
              const mk = kk;
              if (mk && Mh(mk) && 6 === mk.type && Mh(mk.data) && "rrweb/console@1" === mk.data.plugin) {
                mk.data.payload.payload.length > 10 && (mk.data.payload.payload = mk.data.payload.payload.slice(0, 10), mk.data.payload.payload.push("...[truncated]"));
                const Gk = [];
                for (let kk = 0; mk.data.payload.payload.length > kk; kk++) Gk.push(mk.data.payload.payload[kk] && mk.data.payload.payload[kk].length > 2e3 ? mk.data.payload.payload[kk].slice(0, 2e3) + "...[truncated]" : mk.data.payload.payload[kk]);
                return mk.data.payload.payload = Gk, kk
              }
              return kk
            }(ek),
            Uk = function(kk) {
              return iJ(kk) ? kk.data.payload : null
            }(Xk),
            gk = function(kk) {
              return IJ(kk) ? kk.data.payload : null
            }(Xk),
            lk = function(kk) {
              return LJ(kk) ? kk.data.payload : null
            }(Xk);
          Uk || gk ? (null == Uk ? void 0 : Uk.lastActivityTimestamp) && (Xk.timestamp = Uk.lastActivityTimestamp) : (null == lk ? void 0 : lk.sessionId) || this.ri(Xk);
          const pk = null !== (Qk = null !== (hk = null !== (ck = null == Uk ? void 0 : Uk.currentSessionId) && void 0 !== ck ? ck : null == gk ? void 0 : gk.nextSessionId) && void 0 !== hk ? hk : null == lk ? void 0 : lk.sessionId) && void 0 !== Qk ? Qk : this.Xt,
            qk = null !== (xk = null !== (Hk = null !== (Jk = null == Uk ? void 0 : Uk.currentWindowId) && void 0 !== Jk ? Jk : null == gk ? void 0 : gk.nextWindowId) && void 0 !== Hk ? Hk : null == lk ? void 0 : lk.windowId) && void 0 !== xk ? xk : this.je;
          if (!0 === this.de && ! function(kk) {
              return LJ(kk) || iJ(kk) || IJ(kk)
            }(Xk)) return void(function(kk) {
            return 2 === kk.type || 4 === kk.type || 3 === kk.type && 9 !== kk.data.source
          }(Xk) && this.he++);
          2 === Xk.type && (this.he = 0), lk && (Xk.timestamp = lk.lastActivityTimestamp + lk.threshold);
          const Ck = this.ae;
          this.ae = !0, nk ? this.kn(!0) : Ck || this.kn();
          const Rk = null === (dk = this._instance.config.session_recording.compress_events) || void 0 === dk || dk;
          if (5 === Xk.type && "$json_ld" === Xk.data.tag) {
            let mk;
            try {
              mk = mh ? this.mn(mh.location.href) : void 0
            } catch (kk) {}
            Xk.data.href = mk
          }
          if (this.$e > 0 || Rk && lJ(Xk)) return void this.ni(Xk, Rk, pk, qk);
          const {
            event: Pk,
            size: Lk
          } = Rk ? oJ(Xk) : {
            event: Xk,
            size: vx(Xk)
          };
          this.Qn(Xk, Pk, Lk, pk, qk)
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
          }) : cx
        }
        log(kk) {
          let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var Gk;
          null === (Gk = this._instance.sessionRecording) || void 0 === Gk || Gk.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: mk,
                trace: [],
                payload: [JSON.stringify(kk)]
              }
            },
            timestamp: Date.now()
          })
        }
        overrideLinkedFlag() {
          this.et.linkedFlagSeen = !0, this.jt(), this.Rn(), this.qt("linked_flag_overridden")
        }
        overrideSampling() {
          var kk;
          null === (kk = this._instance.persistence) || void 0 === kk || kk.register({
            $session_is_sampled: this.sessionId,
            $replay_sample_rate: null
          }), this.jt(), this.Rn(), this.qt("sampling_overridden")
        }
        overrideTrigger(kk) {
          this.$n(kk), this.Rn()
        }
        oi() {
          try {
            var kk;
            const mk = null == mh || null === (kk = mh.location) || void 0 === kk ? void 0 : kk.href;
            if (!mk) return;
            const Gk = this.mn(mk);
            if (!Gk) return;
            return new URL(Gk).hostname || void 0
          } catch (kk) {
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
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((kk => 5 === (null == kk ? void 0 : kk.type) && !iJ(kk) && !IJ(kk)))
        }
        li() {
          var kk, mk;
          return null !== (kk = null === (mk = this.re) || void 0 === mk ? void 0 : mk.getPendingTriggerConditions(this.sessionId)) && void 0 !== kk ? kk : []
        }
        ui(kk) {
          if ("buffering" !== kk) return nh(this.ci) || this._instance.register_for_session({
            [rc]: []
          }), void(this.ci = void 0);
          const mk = this.li();
          if (0 === mk.length) return nh(this.ci) || this._instance.register_for_session({
            [rc]: []
          }), void(this.ci = void 0);
          const Gk = mk.join(", "),
            Qk = `${this.sessionId}:${Gk}`;
          Qk !== this.ci && (this.ci = Qk, this._instance.register_for_session({
            [rc]: mk
          }), GJ.info(`buffering: ${Gk}`))
        }
        di() {
          var kk;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (kk = this._instance.persistence) || void 0 === kk ? void 0 : kk.hi) && eH.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, eH.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const kk = eH.Dt(this.an);
          eH.Pt(this.an), Mh(kk) && Zh(kk.data) && 0 !== kk.data.length && Zh(kk.sizes) && kk.sizes.length === kk.data.length && gh(kk.size) && kk.sessionId === this.Xt && kk.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = kk))
        }
        Ye() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var mk;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (kk && this.fi(), this.Rt);
          const Gk = this.Rt;
          null === (mk = this.re) || void 0 === mk || mk.ensureSamplingDecision(this.sessionId);
          const hk = this.Ge(),
            ck = this.status;
          if (this.ui(ck), "buffering" === ck || "paused" === ck || "disabled" === ck || hk) return !kk || "active" !== ck && "sampled" !== ck || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== Gk) return this.Rt;
          if (Gk.data.length > 0) {
            var xk;
            const kk = this.oi();
            ux(Gk).forEach((mk => {
              try {
                var Gk;
                null === (Gk = this.Be) || void 0 === Gk || Gk.trackSize(mk.sessionId, mk.size), this.mi(Qk(Qk(Qk(Qk({
                  $snapshot_bytes: mk.size,
                  $snapshot_data: mk.data,
                  $session_id: mk.sessionId,
                  $window_id: mk.windowId,
                  $lib: XH.LIB_NAME,
                  $lib_version: XH.LIB_VERSION,
                  $snapshot_host: kk
                }, this.fe > 0 ? {
                  $sdk_debug_replay_throttled_mutations_dropped: this.fe
                } : {}), this.ve > 0 ? {
                  $sdk_debug_replay_oversized_mutations_dropped: this.ve
                } : {}), this.pe > 0 ? {
                  $sdk_debug_replay_oversized_mutation_bytes_dropped: this.pe
                } : {}), this.me > 0 ? {
                  $sdk_debug_replay_unstringifiable_events_dropped: this.me
                } : {}))
              } catch (kk) {
                GJ.warn("could not capture snapshot chunk - skipping it", kk)
              }
            })), nh(this.pi) || (eH.Pt(this.an), this.pi = void 0), null === (xk = this.re) || void 0 === xk || xk.onFlushComplete()
          }
          return this.tn()
        }
        Jn(kk) {
          var mk;
          const Gk = 2 + ((null === (mk = this.Rt) || void 0 === mk ? void 0 : mk.data.length) || 0),
            Qk = kk.$session_id,
            hk = this.Rt.sessionId !== Qk;
          if (hk || !0 !== this.de && !this.ge && this.Rt.size + kk.$snapshot_bytes + Gk > 943718.4) {
            const mk = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== mk) return;
            hk && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = Qk, this.Rt.windowId = kk.$window_id
          }
          this.ge && (this.be || this.Rt.size + kk.$snapshot_bytes + Gk > 943718.4) ? this.be = !0 : (this.Rt.size += kk.$snapshot_bytes, this.Rt.data.push(kk.$snapshot_data), this.Rt.sizes.push(kk.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
        }
        mi(kk) {
          this._instance.capture("$snapshot", kk, {
            _url: this._instance.requestRouter.endpointFor("api", this.oe),
            _noTruncate: !0,
            _batchKey: "recordings",
            skip_client_rate_limiting: !0
          })
        }
        get Qe() {
          var kk, mk;
          const Gk = null === (kk = this.Rt) || void 0 === kk ? void 0 : kk.data[(null === (mk = this.Rt) || void 0 === mk ? void 0 : mk.data.length) - 1];
          return Gk ? Gk.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let kk = -1;
          for (let mk = this.Rt.data.length - 1; mk >= 0; mk--)
            if (4 === this.Rt.data[mk].type) {
              kk = mk;
              break
            } return 0 > kk ? this.tn() : (this.Rt.data = this.Rt.data.slice(kk), this.Rt.sizes = this.Rt.sizes.slice(kk), this.Rt.size = this.Rt.sizes.reduce(((kk, mk) => kk + mk), 0), this.Rt)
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
        qt(kk, mk) {
          this._instance.register_for_session({
            [hx]: kk
          }), GJ.info(kk.replace("_", " "), mk), "session_id_changed" !== kk && this.Vt("$recording_started", Qk({
            reason: kk
          }, mk))
        }
        gi(kk) {
          var mk;
          return 3 === kk.type && -1 !== QJ.indexOf(null === (mk = kk.data) || void 0 === mk ? void 0 : mk.source)
        }
        ri(kk) {
          const mk = this.gi(kk);
          mk || !0 === this.de || kk.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: kk.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: Gk,
            sessionId: Qk
          } = this.Yt.checkAndGetSessionAndWindowId(!mk, kk.timestamp);
          let hk = !1;
          if (mk && (this.le = kk.timestamp, this.de)) {
            const mk = "unknown" === this.de;
            this.de = !1, mk || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: kk.type
            }), hk = !0)
          }
          const ck = this.Xt !== Qk,
            xk = this.je !== Gk;
          if (this.je = Gk, this.Xt = Qk, ck || xk) {
            const kk = ck && !1 !== this.de;
            kk && (this.de = "unknown"), this.He(kk)
          } else if (mk && this.Rn(), hk) {
            var Hk;
            const kk = ["sampled", "active"].includes(this.status) || (null === (Hk = this.re) || void 0 === Hk ? void 0 : Hk.hasPendingTriggers(this.sessionId));
            this.he > 0 && kk && this.jt(), this.kn(), this.Mn()
          }
        }
        ze() {
          var kk;
          null === (kk = this.re) || void 0 === kk || kk.clearConditionalRecordingPersistence()
        }
        get sdkDebugProperties() {
          var kk;
          return {
            $recording_status: this.status,
            $sdk_debug_replay_flush_hold_reason: this.Hn,
            $sdk_debug_replay_internal_buffer_length: this.Rt.data.length,
            $sdk_debug_replay_internal_buffer_size: this.Rt.size,
            $sdk_debug_session_start: this._sessionStartTimestamp,
            $sdk_debug_replay_flushed_size: null === (kk = this.Be) || void 0 === kk ? void 0 : kk.currentTrackedSize(this.sessionId),
            $sdk_debug_replay_rrweb_error: this.ke,
            [Gx]: this.yi,
            [Qx]: this._e
          }
        }
        get yi() {
          var kk, mk, Gk;
          return !!this.se && (null === (kk = null === (mk = xJ()) || void 0 === mk || null === (Gk = mk.isRecording) || void 0 === Gk ? void 0 : Gk.call(mk)) || void 0 === kk || kk)
        }
        Dn() {
          var kk;
          if (this.se) return;
          this._e = !0;
          const mk = {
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
            Gk = this._instance.config.session_recording;
          for (const [Zk, jk] of Object.entries(Gk || {}))
            if (Zk in mk)
              if ("maskInputOptions" === Zk) mk.maskInputOptions = Qk({
                password: !0
              }, jk);
              else if ("sampling" === Zk) {
            const kk = null != jk ? jk : {},
              Gk = {};
            nh(kk.mousemove) || (Gk.mousemove = kk.mousemove), nh(kk.mouseInteraction) || (Gk.mouseInteraction = kk.mouseInteraction), mk.sampling = Gk
          } else mk[Zk] = jk;
          var hk, ck, xk, Hk;
          !0 === (null == Gk ? void 0 : Gk.captureJsonLd) && !0 !== mk.slimDOMOptions && "all" !== mk.slimDOMOptions && (mk.slimDOMOptions = Qk(Qk({}, mk.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (mk.recordCanvas = !0, mk.sampling = Qk(Qk({}, mk.sampling), {}, {
            canvas: this.dn.fps
          }), mk.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, mk.canvasResolutionScale = this.cn, mk.canvasMasking = {
            configured: () => {
              var kk;
              return jh(null === (kk = this._instance.config.session_recording) || void 0 === kk || null === (kk = kk.canvasCapture) || void 0 === kk ? void 0 : kk.maskRegionsFn)
            },
            regionsFn: kk => {
              var mk;
              const Gk = null === (mk = this._instance.config.session_recording) || void 0 === mk || null === (mk = mk.canvasCapture) || void 0 === mk ? void 0 : mk.maskRegionsFn;
              if (jh(Gk)) try {
                var Qk;
                return null !== (Qk = Gk(kk)) && void 0 !== Qk ? Qk : null
              } catch (kk) {
                return this.Ie || (this.Ie = !0, GJ.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", kk)), null
              }
            }
          }), this.ln && (mk.maskAllInputs = null === (hk = this.ln.maskAllInputs) || void 0 === hk || hk, mk.maskTextSelector = null !== (ck = this.ln.maskTextSelector) && void 0 !== ck ? ck : void 0, mk.blockSelector = null !== (xk = this.ln.blockSelector) && void 0 !== xk ? xk : void 0, mk.maskAllElementAttributes = null !== (Hk = this.ln.maskAllElementAttributes) && void 0 !== Hk && Hk), mk.maskAllElementAttributes && mk.maskAttributeFn && (mk.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, GJ.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const Jk = xJ();
          if (!Jk) return void GJ.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (kk = this.Bn) && void 0 !== kk ? kk : new MH(Jk, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (kk, mk) => {
              const Gk = `Too many mutations on node '${kk}'. Rate limiting. This could be due to SVG animations or something similar`;
              GJ.info(Gk, {
                node: mk
              }), this.log("[SessionRecording] " + Gk, "warn")
            },
            onDroppedAttributeMutations: kk => this.fe += kk,
            bytesRefillRate: this._instance.config.session_recording.__mutationBytesRefillRate,
            bytesBucketSize: this._instance.config.session_recording.__mutationBytesBucketSize,
            resyncIntervalMs: this.In,
            onDroppedOversizedMutation: kk => {
              0 === this.ve && this.log("[SessionRecording] Dropped an oversized DOM mutation to keep the recording playable. The recording will resync with a full snapshot.", "warn"), this.ve += 1, this.pe += kk
            },
            requestFullSnapshot: () => this.jt()
          });
          const dk = this.vn();
          if (this.se = Jk(Qk(Qk({
              emit: kk => {
                this.onRRwebEmit(kk)
              },
              plugins: dk,
              errorHandler: (kk, mk) => "rrweb" === mk && (this.Me || (this.Me = !0, GJ.error("rrweb internal error - recording will continue but may be incomplete", kk)), !0)
            }, mk), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void GJ.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == Gk ? void 0 : Gk.captureJsonLd) && Qh && (null == mh ? void 0 : mh.MutationObserver) && !this._n && (this._n = function(kk, mk, Gk) {
            const Qk = new WeakMap,
              hk = Gk.getCaptureState || (() => !0);
            let ck = vH;
            const xk = function(kk, mk) {
                const Gk = mk.attributeFilter;
                return mk.maskAllElementAttributes || mk.maskAttributeFn || (null == Gk ? void 0 : Gk.length) && !Gk.includes("id") ? DH : Gk => {
                  const Qk = kk.getElementById(Gk);
                  return !!Qk && "SCRIPT" !== Qk.nodeName && (!mk.isRecordedElement || mk.isRecordedElement(Qk)) && !sH(Qk, mk.blockClass, mk.blockSelector)
                }
              }(kk, Gk),
              Hk = mk => {
                try {
                  const Hk = hk();
                  if (!ck || !1 === Hk || !mk.isConnected || mk.ownerDocument !== kk || function(kk, mk) {
                      return sH(kk, mk.blockClass, mk.blockSelector) || sH(kk, mk.maskTextClass, mk.maskTextSelector)
                    }(mk, Gk)) return;
                  const Jk = function(kk) {
                    let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DH,
                      Gk = arguments.length > 2 ? arguments[2] : void 0;
                    if (!kk || kk.length > vH) return null;
                    try {
                      const Qk = JSON.parse(kk),
                        hk = {
                          maskUrl: Gk,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        ck = Zh(Qk) ? Qk.map((kk => FH(kk, mk, hk))) : FH(Qk, mk, hk);
                      if (hk.exceeded || Xh(ck) || Zh(ck) && (!ck.length || ck.some(Xh))) return null;
                      const xk = JSON.stringify(ck);
                      return xk.length > 2e4 ? null : [ck, xk]
                    } catch (kk) {
                      return null
                    }
                  }(mk.text, xk, Gk.maskUrl);
                  if (!Jk) return void Qk.delete(mk);
                  const [dk, Zk] = Jk;
                  if (Xh(Hk)) return void Qk.set(mk, Zk);
                  if (Qk.get(mk) !== Zk) {
                    if (Zk.length > ck) return void(ck = 0);
                    Gk.emit(dk) && (Qk.set(mk, Zk), ck -= Zk.length)
                  }
                } catch (kk) {
                  return
                }
              };
            try {
              const Gk = new mk((kk => {
                try {
                  if (!ck || !1 === hk()) return;
                  const mk = kk => {
                    for (const mk of kJ(kk)) Hk(mk)
                  };
                  for (const Gk of kk)
                    if ("childList" === Gk.type) fH(Gk.target) && Hk(Gk.target), Gk.addedNodes.forEach(mk);
                    else if ("characterData" === Gk.type) {
                    const kk = Gk.target.parentNode;
                    kk && fH(kk) && Hk(kk)
                  } else "attributes" === Gk.type && fH(Gk.target) && Hk(Gk.target)
                } catch (kk) {
                  return
                }
              }));
              return Gk.observe(kk, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let mk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  ck && !1 !== hk() && kJ(kk.documentElement).forEach((kk => {
                    mk && Qk.delete(kk), Hk(kk)
                  }))
                },
                stop: () => Gk.disconnect()
              }
            } catch (kk) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(Qh, mh.MutationObserver, {
            maskUrl: kk => this.mn(kk),
            attributeFilter: mk.attributeFilter,
            blockClass: mk.blockClass,
            blockSelector: mk.blockSelector,
            isRecordedElement: kk => Jk.mirror.getId(kk) > 0,
            maskAllElementAttributes: mk.maskAllElementAttributes,
            maskAttributeFn: mk.maskAttributeFn,
            maskTextClass: mk.maskTextClass,
            maskTextSelector: mk.maskTextSelector,
            getCaptureState: () => {
              var kk;
              return !0 !== (null === (kk = this._instance.config.session_recording) || void 0 === kk ? void 0 : kk.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: kk => this.wn(kk)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = lh(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: mk,
            activePlugins: dk.map((kk => null == kk ? void 0 : kk.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(kk, mk) {
          return this.Vt(kk, mk)
        }
      };
      xh.__PosthogExtensions__ = xh.__PosthogExtensions__ || {}, xh.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: kk => ({
          name: "rrweb/console@1",
          observer: kh,
          options: kk
        }),
        getRecordNetworkPlugin: kk => ({
          name: "rrweb/network@1",
          observer: Yc,
          options: kk
        })
      }, xh.__PosthogExtensions__.rrweb = {
        record: YQ,
        version: "v2",
        wasMaxDepthReached: () => QG,
        resetMaxDepthState() {
          QG = !1, GG = !1
        },
        getLastSnapshotCost: () => bk,
        getMutationCost: () => Qk({}, Vk),
        getDeferredStylesheetStats: () => Qk({}, zk),
        getDiscardedDurationSamples: () => uk,
        getObserverInitFailures: () => fG.size ? Array.from(fG) : void 0,
        resetSnapshotCostState() {
          Ek = 0, Yk = 0, Ok = 0, Sk = 0, uk = 0, Kk = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, bk = null, tk = null, Bk = [], Nk = 0, Wk = 0, Vk = {
            slowestBatchMs: 0
          }, zk = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, xh.__PosthogExtensions__.initSessionRecording = (kk, mk) => new TJ(kk, mk)
    }()
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);