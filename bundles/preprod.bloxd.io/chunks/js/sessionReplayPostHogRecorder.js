export const id = 73;
export const ids = [73];
export const modules = {
  43292: () => {
    ! function() {
      function hh(bh) {
        return (hh = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(hh) {
          return typeof hh
        } : function(hh) {
          return hh && "function" == typeof Symbol && hh.constructor === Symbol && hh !== Symbol.prototype ? "symbol" : typeof hh
        })(bh)
      }

      function bh(bh, Bh, xh) {
        return (Bh = function(bh) {
          var Bh = function(bh) {
            if ("object" != hh(bh) || !bh) return bh;
            var Bh = bh[Symbol.toPrimitive];
            if (void 0 !== Bh) {
              var xh = Bh.call(bh, "string");
              if ("object" != hh(xh)) return xh;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(bh)
          }(bh);
          return "symbol" == hh(Bh) ? Bh : Bh + ""
        }(Bh)) in bh ? Object.defineProperty(bh, Bh, {
          value: xh,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : bh[Bh] = xh, bh
      }

      function Bh(hh, bh) {
        var Bh = Object.keys(hh);
        if (Object.getOwnPropertySymbols) {
          var xh = Object.getOwnPropertySymbols(hh);
          bh && (xh = xh.filter((function(bh) {
            return Object.getOwnPropertyDescriptor(hh, bh).enumerable
          }))), Bh.push.apply(Bh, xh)
        }
        return Bh
      }

      function xh(hh) {
        for (var xh = 1; arguments.length > xh; xh++) {
          var Vh = null != arguments[xh] ? arguments[xh] : {};
          xh % 2 ? Bh(Object(Vh), !0).forEach((function(Bh) {
            bh(hh, Bh, Vh[Bh])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(hh, Object.getOwnPropertyDescriptors(Vh)) : Bh(Object(Vh)).forEach((function(bh) {
            Object.defineProperty(hh, bh, Object.getOwnPropertyDescriptor(Vh, bh))
          }))
        }
        return hh
      }

      function Vh(hh, bh, Bh, xh, Vh, kh, Oh) {
        try {
          var vh = hh[kh](Oh),
            Zh = vh.value
        } catch (hh) {
          return void Bh(hh)
        }
        vh.done ? bh(Zh) : Promise.resolve(Zh).then(xh, Vh)
      }

      function kh(hh) {
        return function() {
          var bh = this,
            Bh = arguments;
          return new Promise((function(xh, kh) {
            var Oh = hh.apply(bh, Bh);

            function vh(hh) {
              Vh(Oh, xh, kh, vh, Zh, "next", hh)
            }

            function Zh(hh) {
              Vh(Oh, xh, kh, vh, Zh, "throw", hh)
            }
            vh(void 0)
          }))
        }
      }
      const Oh = ["type"];
      var vh = function(hh) {
          return hh[hh.DomContentLoaded = 0] = "DomContentLoaded", hh[hh.Load = 1] = "Load", hh[hh.FullSnapshot = 2] = "FullSnapshot", hh[hh.IncrementalSnapshot = 3] = "IncrementalSnapshot", hh[hh.Meta = 4] = "Meta", hh[hh.Custom = 5] = "Custom", hh[hh.Plugin = 6] = "Plugin", hh
        }({}),
        Zh = function(hh) {
          return hh[hh.Mutation = 0] = "Mutation", hh[hh.MouseMove = 1] = "MouseMove", hh[hh.MouseInteraction = 2] = "MouseInteraction", hh[hh.Scroll = 3] = "Scroll", hh[hh.ViewportResize = 4] = "ViewportResize", hh[hh.Input = 5] = "Input", hh[hh.TouchMove = 6] = "TouchMove", hh[hh.MediaInteraction = 7] = "MediaInteraction", hh[hh.StyleSheetRule = 8] = "StyleSheetRule", hh[hh.CanvasMutation = 9] = "CanvasMutation", hh[hh.Font = 10] = "Font", hh[hh.Log = 11] = "Log", hh[hh.Drag = 12] = "Drag", hh[hh.StyleDeclaration = 13] = "StyleDeclaration", hh[hh.Selection = 14] = "Selection", hh[hh.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", hh[hh.CustomElement = 16] = "CustomElement", hh
        }({}),
        Rh = function(hh) {
          return hh[hh.MouseUp = 0] = "MouseUp", hh[hh.MouseDown = 1] = "MouseDown", hh[hh.Click = 2] = "Click", hh[hh.ContextMenu = 3] = "ContextMenu", hh[hh.DblClick = 4] = "DblClick", hh[hh.Focus = 5] = "Focus", hh[hh.Blur = 6] = "Blur", hh[hh.TouchStart = 7] = "TouchStart", hh[hh.TouchMove_Departed = 8] = "TouchMove_Departed", hh[hh.TouchEnd = 9] = "TouchEnd", hh[hh.TouchCancel = 10] = "TouchCancel", hh
        }({}),
        nh = function(hh) {
          return hh[hh.Mouse = 0] = "Mouse", hh[hh.Pen = 1] = "Pen", hh[hh.Touch = 2] = "Touch", hh
        }({}),
        oh = function(hh) {
          return hh[hh["2D"] = 0] = "2D", hh[hh.WebGL = 1] = "WebGL", hh[hh.WebGL2 = 2] = "WebGL2", hh
        }({}),
        Wh = function(hh) {
          return hh[hh.Play = 0] = "Play", hh[hh.Pause = 1] = "Pause", hh[hh.Seeked = 2] = "Seeked", hh[hh.VolumeChange = 3] = "VolumeChange", hh[hh.RateChange = 4] = "RateChange", hh
        }({}),
        Th = function(hh) {
          return hh[hh.Document = 0] = "Document", hh[hh.DocumentType = 1] = "DocumentType", hh[hh.Element = 2] = "Element", hh[hh.Text = 3] = "Text", hh[hh.CDATA = 4] = "CDATA", hh[hh.Comment = 5] = "Comment", hh
        }({});

      function Hh(hh, bh) {
        return -1 !== hh.indexOf(bh)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var th = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${th.source}`, "i"), new RegExp(th.source, "gi"), "0".repeat(32), "0".repeat(16);
      var fh = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        Xh = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        Kh = {};

      function mh(hh) {
        if (Kh[hh]) return Kh[hh];
        const bh = function(hh) {
            var bh, Bh;
            const xh = null === (bh = globalThis) || void 0 === bh || null === (bh = bh.Zone) || void 0 === bh || null === (Bh = bh.__symbol__) || void 0 === Bh ? void 0 : Bh.call(bh, hh);
            return xh && globalThis[xh] ? globalThis[xh] : void 0
          }(hh) || globalThis[hh],
          Bh = bh.prototype,
          xh = hh in fh ? fh[hh] : void 0,
          Vh = Boolean(xh && xh.every((hh => {
            var bh;
            return Boolean(null === (bh = Object.getOwnPropertyDescriptor(Bh, hh)) || void 0 === bh || null === (bh = bh.get) || void 0 === bh ? void 0 : bh.toString().includes("[native code]"))
          }))),
          kh = hh in Xh ? Xh[hh] : void 0,
          Oh = Boolean(kh && kh.every((hh => {
            var bh;
            return "function" == typeof Bh[hh] && (null === (bh = Bh[hh]) || void 0 === bh ? void 0 : bh.toString().includes("[native code]"))
          })));
        if (Vh && Oh) return Kh[hh] = bh.prototype, bh.prototype;
        const vh = document.createElement("iframe");
        vh.style.display = "none";
        let Zh = !1;
        try {
          document.body.appendChild(vh);
          const xh = vh.contentWindow;
          if (!xh) return bh.prototype;
          const Vh = xh[hh].prototype;
          return Vh ? (Hh(Rh = navigator.userAgent, "AppleWebKit") && !Hh(Rh, "Chrome") && (vh.classList.add("rr-block", "ph-no-capture"), vh.setAttribute("__rrwebUntaintedPrototype", hh), Zh = !0), Kh[hh] = Vh) : Bh
        } catch (hh) {
          return Bh
        } finally {
          !Zh && vh.parentNode && document.body.removeChild(vh)
        }
        var Rh
      }
      var wh = Object.create(null);

      function lh(hh, bh, Bh) {
        var xh;
        const Vh = wh[hh],
          kh = Vh[Bh];
        if (kh) return kh.call(bh);
        const Oh = mh(hh),
          vh = null === (xh = Object.getOwnPropertyDescriptor(Oh, Bh)) || void 0 === xh ? void 0 : xh.get;
        return vh ? (Vh[Bh] = vh, vh.call(bh)) : bh[Bh]
      }
      wh.Node = Object.create(null), wh.ShadowRoot = Object.create(null), wh.MutationObserver = Object.create(null), wh.Element = Object.create(null);
      var Ch, ih = {};

      function Yh(hh, bh, Bh) {
        const xh = `${hh}.${String(Bh)}`;
        if (ih[xh]) return ih[xh].bind(bh);
        const Vh = mh(hh)[Bh];
        return "function" != typeof Vh ? bh[Bh] : (ih[xh] = Vh, Vh.bind(bh))
      }

      function Qh() {
        return mh("MutationObserver").constructor
      }

      function Lh(hh, bh, Bh) {
        try {
          if (!(bh in hh)) return () => {};
          const xh = hh[bh],
            Vh = {
              next: xh
            },
            kh = Bh((function() {
              for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
              return Vh.next.apply(this, bh)
            }));
          return "function" == typeof kh && (kh.prototype = kh.prototype || {}, Object.defineProperties(kh, {
            __rrweb_original__: {
              enumerable: !1,
              value: xh
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: Vh
            }
          })), hh[bh] = kh, () => {
            if (hh[bh] === kh) return void(hh[bh] = Vh.next);
            const Bh = hh => {
              var bh;
              return "function" == typeof hh ? null !== (bh = hh.__rrweb_layer__) && void 0 !== bh ? bh : hh.__posthog_layer__ : void 0
            };
            let xh = hh[bh],
              Oh = Bh(xh);
            for (; Oh;) {
              if (Oh.next === kh) return void(Oh.next = Vh.next);
              xh = Oh.next, Oh = Bh(xh)
            }
          }
        } catch (hh) {
          return () => {}
        }
      }
      var ph = {
        childNodes: hh => lh("Node", hh, "childNodes"),
        parentNode: hh => lh("Node", hh, "parentNode"),
        parentElement: hh => lh("Node", hh, "parentElement"),
        textContent: hh => lh("Node", hh, "textContent"),
        isConnected(hh) {
          if (void 0 === Ch) {
            var bh;
            const hh = null === (bh = Object.getOwnPropertyDescriptor(mh("Node"), "isConnected")) || void 0 === bh ? void 0 : bh.get;
            Ch = (null == hh ? void 0 : hh.toString().includes("[native code]")) ? hh : null
          }
          return null == Ch ? void 0 : Ch.call(hh)
        },
        contains: (hh, bh) => Yh("Node", hh, "contains")(bh),
        getRootNode: hh => Yh("Node", hh, "getRootNode")(),
        host: hh => hh && "host" in hh ? lh("ShadowRoot", hh, "host") : null,
        styleSheets: hh => hh.styleSheets,
        shadowRoot: hh => hh && "shadowRoot" in hh ? lh("Element", hh, "shadowRoot") : null,
        querySelector: (hh, bh) => Yh("Element", hh, "querySelector")(bh),
        querySelectorAll: (hh, bh) => Yh("Element", hh, "querySelectorAll")(bh),
        mutationObserver: Qh,
        patch: Lh
      };

      function dh() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (hh) {}
        return Date.now()
      }
      var Ih = 0,
        Jh = 0;

      function Sh() {
        Ih += 1
      }

      function ah() {
        return Ih
      }

      function Nh(hh, bh) {
        return (bh !== Ih || hh > 6e4) && (Jh += 1, !0)
      }
      var gh = 0,
        Fh = 0,
        sh = 0,
        qh = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        zh = null,
        ch = null,
        Dh = [],
        jh = 0,
        eh = 0,
        Gh = {
          slowestBatchMs: 0
        },
        yh = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function Ph(hh) {
        var bh;
        (gh += 1) > 1 || (qh = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, Dh = [], jh = 0, ch = (bh = hh) && bh > 0 ? bh : null, Fh = dh(), sh = Ih)
      }

      function rh() {
        return 0 === gh ? zh || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (gh -= 1) > 0 ? qh : (qh.durationMs = dh() - Fh, qh.deferredStylesheetCount = jh, yh.deferredCount += jh, ch = null, Nh(qh.durationMs, sh) ? qh : zh = qh)
      }

      function Uh(hh, bh, Bh) {
        let xh = hh.length;
        if (Bh >= 32) return xh;
        for (let Vh = 0; hh.length > Vh; Vh++) {
          const kh = hh[Vh];
          try {
            const hh = kh.cssRules;
            if (hh && hh.length) xh += Uh(hh, bh, Bh + 1);
            else if (bh && kh.styleSheet) {
              const hh = kh.styleSheet;
              if (!bh.has(hh)) {
                bh.add(hh);
                const Vh = hh.rules || hh.cssRules;
                Vh && (xh += Uh(Vh, bh, Bh + 1))
              }
            }
          } catch (hh) {}
        }
        return xh
      }

      function Ah(hh) {
        if (0 === gh) return;
        const bh = Uh(hh, null, 0);
        qh.cssRuleCount += bh, eh > 0 && (qh.nonDeferrableCssRuleCount += bh)
      }

      function Mh(hh) {
        eh += 1;
        try {
          return hh()
        } finally {
          eh -= 1
        }
      }

      function Eh(hh) {
        gh > 0 && (qh.stylesheetMs += hh)
      }

      function uh(hh) {
        if (0 === gh || null === ch) return !1;
        const bh = qh.cssRuleCount - qh.nonDeferrableCssRuleCount;
        return bh >= ch || bh + function(hh) {
          try {
            const bh = hh && (hh.rules || hh.cssRules);
            if (!bh) return 0;
            const Bh = new WeakSet;
            return Bh.add(hh), Uh(bh, Bh, 0)
          } catch (hh) {
            return 0
          }
        }(hh) > ch
      }

      function hb() {
        const hh = Dh;
        return Dh = [], hh
      }

      function bb() {
        yh.failedCount += 1
      }

      function Bb(hh) {
        hh > 0 && (yh.abandonedCount += hh)
      }

      function xb(hh) {
        return xb = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(hh) {
          return typeof hh
        } : function(hh) {
          return hh && "function" == typeof Symbol && hh.constructor === Symbol && hh !== Symbol.prototype ? "symbol" : typeof hh
        }, xb(hh)
      }

      function Vb(hh, bh, Bh) {
        return (bh = function(hh) {
          var bh = function(hh) {
            if ("object" != xb(hh) || !hh) return hh;
            var bh = hh[Symbol.toPrimitive];
            if (void 0 !== bh) {
              var Bh = bh.call(hh, "string");
              if ("object" != xb(Bh)) return Bh;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(hh)
          }(hh);
          return "symbol" == xb(bh) ? bh : bh + ""
        }(bh)) in hh ? Object.defineProperty(hh, bh, {
          value: Bh,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : hh[bh] = Bh, hh
      }

      function kb(hh) {
        return hh.nodeType === hh.ELEMENT_NODE
      }

      function Ob(hh) {
        const bh = hh && "host" in hh && "mode" in hh && ph.host(hh) || null;
        return Boolean(bh && "shadowRoot" in bh && ph.shadowRoot(bh) === hh)
      }

      function vb(hh) {
        return "[object ShadowRoot]" === {}.toString.call(hh)
      }

      function Zb(hh) {
        return hh.includes(" background-clip: text;") && !hh.includes(" -webkit-background-clip: text;") && (hh = hh.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), hh
      }

      function Rb(hh) {
        const {
          cssText: bh
        } = hh;
        if (3 > bh.split('"').length) return bh;
        const Bh = ["@import", `url(${JSON.stringify(hh.href)})`];
        return "" === hh.layerName ? Bh.push("layer") : hh.layerName && Bh.push(`layer(${hh.layerName})`), hh.supportsText && Bh.push(`supports(${hh.supportsText})`), hh.media.length && Bh.push(hh.media.mediaText), Bh.join(" ") + ";"
      }
      var nb = 0;

      function ob(hh) {
        const bh = 0 === nb,
          Bh = bh ? dh() : 0;
        nb += 1;
        try {
          const bh = hh.rules || hh.cssRules;
          if (!bh) return null;
          Ah(bh);
          let Bh = hh.href;
          return !Bh && hh.ownerNode && (Bh = hh.ownerNode.baseURI), Zb(Array.from(bh, (hh => Wb(hh, Bh))).join(""))
        } catch (hh) {
          return null
        } finally {
          nb -= 1, bh && Eh(dh() - Bh)
        }
      }

      function Wb(hh, bh) {
        if (Hb(hh)) {
          let bh;
          try {
            bh = ob(hh.styleSheet) || Rb(hh)
          } catch (Bh) {
            bh = hh.cssText
          }
          try {
            var Bh;
            if (bh && (null === (Bh = hh.styleSheet) || void 0 === Bh ? void 0 : Bh.href)) return Ib(bh, hh.styleSheet.href)
          } catch (hh) {}
          return bh
        } {
          let Bh = hh.cssText;
          return tb(hh) && hh.selectorText.includes(":") && (Bh = Tb(Bh)), bh ? Ib(Bh, bh) : Bh
        }
      }

      function Tb(hh) {
        return hh.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function Hb(hh) {
        return "styleSheet" in hh
      }

      function tb(hh) {
        return "selectorText" in hh
      }
      var fb = /^-?[A-Za-z_][\w-]*$/,
        Xb = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
      var Kb = class {
        constructor() {
          Vb(this, "idNodeMap", new Map), Vb(this, "nodeMetaMap", new WeakMap)
        }
        getId(hh) {
          var bh, Bh;
          return hh && null !== (bh = null === (Bh = this.getMeta(hh)) || void 0 === Bh ? void 0 : Bh.id) && void 0 !== bh ? bh : -1
        }
        getNode(hh) {
          return this.idNodeMap.get(hh) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(hh) {
          return this.nodeMetaMap.get(hh) || null
        }
        removeNodeFromMap(hh) {
          const bh = this.getId(hh);
          if (this.idNodeMap.delete(bh), hh.childNodes && hh.childNodes.forEach((hh => this.removeNodeFromMap(hh))), kb(hh)) {
            const bh = ph.shadowRoot(hh);
            bh && this.removeNodeFromMap(bh), "IFRAME" === hh.nodeName && hh.contentDocument && this.removeNodeFromMap(hh.contentDocument)
          }
        }
        has(hh) {
          return this.idNodeMap.has(hh)
        }
        hasNode(hh) {
          return this.nodeMetaMap.has(hh)
        }
        add(hh, bh) {
          this.idNodeMap.set(bh.id, hh), this.nodeMetaMap.set(hh, bh)
        }
        replace(hh, bh) {
          const Bh = this.getNode(hh);
          if (Bh) {
            const hh = this.nodeMetaMap.get(Bh);
            hh && this.nodeMetaMap.set(bh, hh)
          }
          this.idNodeMap.set(hh, bh)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function mb(hh) {
        let {
          element: bh,
          maskInputOptions: Bh,
          tagName: xh,
          type: Vh,
          value: kh,
          maskInputFn: Oh
        } = hh, vh = kh || "";
        const Zh = Vh && wb(Vh);
        return (Bh[xh.toLowerCase()] || Zh && Bh[Zh]) && (vh = Oh ? Oh(vh, bh) : "*".repeat(vh.length)), vh
      }

      function wb(hh) {
        return hh.toLowerCase()
      }
      var lb = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function Cb(hh) {
        let {
          element: bh,
          name: Bh,
          value: xh,
          maskAllElementAttributes: Vh,
          maskAttributeFn: kh,
          isGenerated: Oh = !1
        } = hh;
        return xh ? Vh ? Oh && lb.has(wb(Bh)) ? xh : "*".repeat(xh.length) : kh ? kh(Bh, xh, bh) : xh : xh
      }
      var ib = "__rrweb_original__";

      function Yb(hh) {
        try {
          const bh = hh.type;
          return hh.hasAttribute("data-rr-is-password") ? "password" : bh ? wb(bh) : null
        } catch (hh) {
          return null
        }
      }
      var Qb = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        Lb = /^(?:[a-z+]+:)?\/\//i,
        pb = /^www\..*/i,
        db = /^(data:)([^,]*),(.*)/i;

      function Ib(hh, bh) {
        return (hh || "").replace(Qb, ((hh, Bh, xh, Vh, kh, Oh) => {
          const vh = xh || kh || Oh,
            Zh = Bh || Vh || "";
          if (!vh) return hh;
          if (Lb.test(vh) || pb.test(vh)) return `url(${Zh}${vh}${Zh})`;
          if (db.test(vh)) return `url(${Zh}${vh}${Zh})`;
          if ("/" === vh[0]) return `url(${Zh}${function(hh){let bh="";return bh=hh.indexOf("//")>-1?hh.split("/").slice(0,3).join("/"):hh.split("/")[0],bh=bh.split("?")[0],bh}(bh)+vh}${Zh})`;
          const Rh = bh.split("/"),
            nh = vh.split("/");
          Rh.pop();
          for (const bh of nh) "." !== bh && (".." === bh ? Rh.pop() : Rh.push(bh));
          return `url(${Zh}${Rh.join("/")}${Zh})`
        }))
      }
      var Jb, Sb, ab = new Map,
        Nb = 1,
        gb = new RegExp("[^a-z0-9-_:]");

      function Fb() {
        return Nb++
      }
      var sb = !1,
        qb = /^[^ \t\n\r\u000c]+/,
        zb = /^[, \t\n\r\u000c]+/,
        cb = new WeakMap;

      function Db(hh, bh) {
        return bh && "" !== bh.trim() ? jb(hh, bh) : bh
      }

      function jb(hh, bh) {
        let Bh = cb.get(hh);
        if (Bh || (Bh = hh.createElement("a"), cb.set(hh, Bh)), bh) {
          if (bh.startsWith("blob:") || bh.startsWith("data:")) return bh
        } else bh = "";
        return Bh.setAttribute("href", bh), Bh.href
      }

      function eb(hh, bh) {
        return (null == bh ? void 0 : bh.maxBase64ImageLength) ? function(hh, bh) {
          return bh && hh.length > bh ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : hh
        }(hh, bh.maxBase64ImageLength) : hh
      }

      function Gb(hh, bh, Bh, xh, Vh, kh) {
        if (!xh) return xh;
        if ("src" === Bh || "href" === Bh && ("use" !== bh || "#" !== xh[0])) {
          if ("link" === bh && Vh) {
            var Oh;
            const hh = null === (Oh = Vh.sheet) || void 0 === Oh ? void 0 : Oh.href;
            if (hh) return hh
          }
          const Bh = Db(hh, xh);
          if (Bh.startsWith("data:")) {
            if ("img" === bh && Vh) {
              let hh = Bh;
              return ((null == kh ? void 0 : kh.type) || void 0 !== (null == kh ? void 0 : kh.quality)) && (hh = function(hh, bh, Bh, xh) {
                if (1e5 > bh.length) return bh;
                if (!hh.complete || 0 === hh.naturalWidth) return bh;
                if (hh.naturalWidth > 4096 || hh.naturalHeight > 4096) return bh;
                const Vh = ab.get(bh);
                if (Vh && Vh.type === Bh && Vh.quality === xh) return Vh.result;
                try {
                  const Vh = document.createElement("canvas");
                  Vh.width = hh.naturalWidth, Vh.height = hh.naturalHeight;
                  const kh = Vh.getContext("2d");
                  if (!kh) return bh;
                  kh.drawImage(hh, 0, 0);
                  const Oh = Vh.toDataURL(Bh || "image/webp", null != xh ? xh : .4),
                    vh = bh.length > Oh.length ? Oh : bh;
                  if (ab.size >= 10) {
                    const hh = ab.keys().next().value;
                    void 0 !== hh && ab.delete(hh)
                  }
                  return ab.set(bh, {
                    type: Bh,
                    quality: xh,
                    result: vh
                  }), vh
                } catch (hh) {
                  return bh
                }
              }(Vh, Bh, kh.type, kh.quality)), eb(hh, kh)
            }
            if ("image" === bh) return eb(Bh, kh)
          }
          return Bh
        }
        if ("xlink:href" === Bh && "#" !== xh[0]) {
          const Bh = Db(hh, xh);
          return "image" === bh && Bh.startsWith("data:") ? eb(Bh, kh) : Bh
        }
        return "background" !== Bh || "table" !== bh && "td" !== bh && "th" !== bh ? "srcset" === Bh ? function(hh, bh) {
          if ("" === bh.trim()) return bh;
          let Bh = 0;

          function xh(hh) {
            let xh;
            const Vh = hh.exec(bh.substring(Bh));
            return Vh ? (xh = Vh[0], Bh += xh.length, xh) : ""
          }
          const Vh = [];
          for (; xh(zb), bh.length > Bh;) {
            let kh = xh(qb);
            if ("," === kh.slice(-1)) kh = Db(hh, kh.substring(0, kh.length - 1)), Vh.push(kh);
            else {
              let xh = "";
              kh = Db(hh, kh);
              let Oh = !1;
              for (;;) {
                const hh = bh.charAt(Bh);
                if ("" === hh) {
                  Vh.push((kh + xh).trim());
                  break
                }
                if (Oh) ")" === hh && (Oh = !1);
                else {
                  if ("," === hh) {
                    Bh += 1, Vh.push((kh + xh).trim());
                    break
                  }
                  "(" === hh && (Oh = !0)
                }
                xh += hh, Bh += 1
              }
            }
          }
          return Vh.join(", ")
        }(hh, xh) : "style" === Bh ? Ib(xh, jb(hh)) : "object" === bh && "data" === Bh ? Db(hh, xh) : xh : Db(hh, xh)
      }

      function yb(hh, bh, Bh) {
        return ("video" === hh || "audio" === hh) && "autoplay" === wb(bh)
      }

      function Pb(hh) {
        return "string" == typeof hh && wb(hh).split(/\s+/).includes("stylesheet")
      }

      function rb(hh, bh, Bh) {
        if (!hh) return !1;
        if (hh.nodeType !== hh.ELEMENT_NODE) return !!Bh && rb(ph.parentNode(hh), bh, Bh);
        for (let xh = hh.classList.length; xh--;)
          if (bh.test(hh.classList[xh])) return !0;
        return !!Bh && rb(ph.parentNode(hh), bh, Bh)
      }

      function Ub(hh, bh, Bh, xh) {
        let Vh;
        if (kb(hh)) {
          if (Vh = hh, !ph.childNodes(Vh).length) return !1
        } else {
          if (null === ph.parentElement(hh)) return !1;
          Vh = ph.parentElement(hh)
        }
        try {
          if ("string" == typeof bh) {
            if (xh) {
              if (Vh.closest(`.${bh}`)) return !0
            } else if (Vh.classList.contains(bh)) return !0
          } else if (rb(Vh, bh, xh)) return !0;
          if (Bh)
            if (xh) {
              if (Vh.closest(Bh)) return !0
            } else if (Vh.matches(Bh)) return !0
        } catch (hh) {}
        return !1
      }

      function Ab(hh, bh, Bh) {
        const xh = hh.removeEventListener;
        "function" == typeof xh && xh.call(hh, bh, Bh)
      }
      var Mb = new Map;

      function Eb(hh, bh) {
        return Array.from(hh.styleSheets).find((hh => hh.href === bh))
      }

      function ub(hh) {
        return null == hh ? "" : hh.toLowerCase()
      }
      var hB = !1,
        bB = !1;

      function BB(hh, bh) {
        const {
          doc: Bh,
          mirror: xh,
          blockClass: Vh,
          blockSelector: kh,
          maskTextClass: Oh,
          maskTextSelector: vh,
          skipChild: Zh = !1,
          inlineStylesheet: Rh = !0,
          maskInputOptions: nh = {},
          maskTextFn: oh,
          maskInputFn: Wh,
          maskAllElementAttributes: Hh = !1,
          maskAttributeFn: th,
          slimDOMOptions: fh,
          dataURLOptions: Xh = {},
          inlineImages: Kh = !1,
          recordCanvas: mh = !1,
          canvasMaskingConfigured: wh,
          onSerialize: lh,
          onIframeLoad: Ch,
          iframeLoadTimeout: ih = 5e3,
          onIframeListenerRegistered: Yh,
          onStylesheetLoad: Qh,
          stylesheetLoadTimeout: Lh = 5e3,
          keepIframeSrcFn: dh = () => !1,
          newlyAddedElement: Ih = !1,
          depth: Jh = 0,
          maxDepth: Sh = 50
        } = bh;
        let {
          needsMask: ah
        } = bh, {
          preserveWhiteSpace: Nh = !0
        } = bh;
        if (Jh >= Sh) return bB = !0, hB || (hB = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${Sh}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        ah || (ah = Ub(hh, Oh, vh, void 0 === ah)), gh > 0 && (qh.nodeCount += 1);
        const Fh = function(hh, bh) {
          const {
            doc: Bh,
            mirror: xh,
            blockClass: Vh,
            blockSelector: kh,
            needsMask: Oh,
            inlineStylesheet: vh,
            maskInputOptions: Zh = {},
            maskTextFn: Rh,
            maskInputFn: nh,
            maskAllElementAttributes: oh = !1,
            maskAttributeFn: Wh,
            dataURLOptions: Hh = {},
            inlineImages: th,
            recordCanvas: fh,
            canvasMaskingConfigured: Xh,
            keepIframeSrcFn: Kh,
            newlyAddedElement: mh = !1
          } = bh, wh = function(hh, bh) {
            if (!bh.hasNode(hh)) return;
            const Bh = bh.getId(hh);
            return 1 === Bh ? void 0 : Bh
          }(Bh, xh);
          switch (hh.nodeType) {
            case hh.DOCUMENT_NODE:
              return "CSS1Compat" !== hh.compatMode ? {
                type: Th.Document,
                childNodes: [],
                compatMode: hh.compatMode
              } : {
                type: Th.Document,
                childNodes: []
              };
            case hh.DOCUMENT_TYPE_NODE:
              return {
                type: Th.DocumentType, name: hh.name, publicId: hh.publicId, systemId: hh.systemId, rootId: wh
              };
            case hh.ELEMENT_NODE:
              return function(hh, bh) {
                const {
                  doc: Bh,
                  blockClass: xh,
                  blockSelector: Vh,
                  inlineStylesheet: kh,
                  maskInputOptions: Oh = {},
                  maskInputFn: vh,
                  maskAllElementAttributes: Zh = !1,
                  maskAttributeFn: Rh,
                  dataURLOptions: nh = {},
                  inlineImages: oh,
                  recordCanvas: Wh,
                  canvasMaskingConfigured: Hh,
                  keepIframeSrcFn: th,
                  newlyAddedElement: fh = !1,
                  rootId: Xh
                } = bh, Kh = function(hh, bh, Bh) {
                  try {
                    if ("string" == typeof bh) {
                      if (hh.classList.contains(bh)) return !0
                    } else
                      for (let Bh = hh.classList.length; Bh--;)
                        if (bh.test(hh.classList[Bh])) return !0;
                    if (Bh) return hh.matches(Bh)
                  } catch (hh) {}
                  return !1
                }(hh, xh, Vh), mh = function(hh) {
                  if (hh instanceof HTMLFormElement) return "form";
                  const bh = wb(hh.tagName);
                  return gb.test(bh) ? "div" : bh
                }(hh), wh = new Set;
                let lh = {};
                const Ch = hh.attributes.length;
                for (let Th = 0; Ch > Th; Th++) {
                  const bh = hh.attributes[Th];
                  yb(mh, bh.name) || (lh[bh.name] = Gb(Bh, mh, wb(bh.name), bh.value, hh, nh))
                }
                if ("link" === mh && kh && !Kh && Pb(lh.rel)) {
                  let bh = hh.sheet;
                  if (!bh) {
                    const xh = function(hh) {
                      return hh.href
                    }(hh);
                    xh && (bh = Eb(Bh, xh), !bh && xh.includes(".css")) && (bh = Eb(Bh, window.location.origin + "/" + xh.replace(window.location.href, "")))
                  }
                  let xh = null;
                  bh && (uh(bh) ? gh > 0 && (Dh.push(hh), jh += 1) : xh = ob(bh)), xh && (delete lh.rel, delete lh.href, lh._cssText = xh)
                }
                var ih;
                if ("style" === mh && hh.sheet && !(hh.innerText || ph.textContent(hh) || "").trim().length) {
                  const bh = Mh((() => ob(hh.sheet)));
                  bh && (lh._cssText = bh)
                }
                if ("input" === mh || "textarea" === mh || "select" === mh) {
                  const bh = hh.value,
                    Bh = hh.checked;
                  "radio" !== lh.type && "checkbox" !== lh.type && "submit" !== lh.type && "button" !== lh.type && bh ? lh.value = mb({
                    element: hh,
                    type: Yb(hh),
                    tagName: mh,
                    value: bh,
                    maskInputOptions: Oh,
                    maskInputFn: vh
                  }) : Bh && (lh.checked = Bh)
                }
                if ("option" === mh && (hh.selected && !Oh.select ? lh.selected = !0 : delete lh.selected), "dialog" === mh && hh.open) {
                  try {
                    lh.rr_open_mode = hh.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (hh) {
                    lh.rr_open_mode = "modal", lh.ph_rr_could_not_detect_modal = !0
                  }
                  wh.add("rr_open_mode")
                }
                if ("canvas" === mh && Wh && !(null == Hh ? void 0 : Hh())) try {
                  if ("2d" === hh.__context)(function(hh) {
                    const bh = hh.getContext("2d");
                    if (!bh) return !0;
                    for (let Bh = 0; hh.width > Bh; Bh += 50)
                      for (let xh = 0; hh.height > xh; xh += 50) {
                        const Vh = bh.getImageData,
                          kh = ib in Vh ? Vh[ib] : Vh;
                        let Oh;
                        try {
                          Oh = kh.call(bh, Bh, xh, Math.min(50, hh.width - Bh), Math.min(50, hh.height - xh))
                        } catch (hh) {
                          return !1
                        }
                        if (new Uint32Array(Oh.data.buffer).some((hh => 0 !== hh))) return !1
                      }
                    return !0
                  })(hh) || (lh.rr_dataURL = hh.toDataURL(nh.type, nh.quality));
                  else if (!("__context" in hh)) {
                    const bh = hh.toDataURL(nh.type, nh.quality),
                      xh = Bh.createElement("canvas");
                    xh.width = hh.width, xh.height = hh.height, bh !== xh.toDataURL(nh.type, nh.quality) && (lh.rr_dataURL = bh)
                  }
                } catch (hh) {
                  "SecurityError" === (null == (ih = hh) ? void 0 : ih.name) ? sb || (sb = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", ih)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", ih)
                }
                let Yh, Qh = !1;
                if ("img" === mh && oh) {
                  Jb || (Jb = Bh.createElement("canvas"), Sb = Jb.getContext("2d"));
                  const bh = hh,
                    xh = bh.currentSrc || bh.getAttribute("src") || "<unknown-src>",
                    Vh = bh.crossOrigin,
                    kh = (bh, Bh) => Qh ? Cb({
                      element: hh,
                      name: bh,
                      value: Bh,
                      maskAllElementAttributes: Zh,
                      maskAttributeFn: Rh
                    }) : Bh,
                    Oh = () => {
                      Ab(bh, "load", Oh);
                      try {
                        Jb.width = bh.naturalWidth, Jb.height = bh.naturalHeight, Sb.drawImage(bh, 0, 0);
                        const hh = Jb.toDataURL(nh.type, nh.quality);
                        lh.rr_dataURL = kh("rr_dataURL", hh)
                      } catch (hh) {
                        if ("anonymous" !== bh.crossOrigin) return bh.crossOrigin = "anonymous", void(bh.complete && 0 !== bh.naturalWidth ? Oh() : bh.addEventListener("load", Oh));
                        console.warn(`Cannot inline img src=${xh}! Error: ${hh}`)
                      }
                      "anonymous" === bh.crossOrigin && (Vh ? lh.crossOrigin = kh("crossOrigin", Vh) : bh.removeAttribute("crossorigin"))
                    };
                  bh.complete && 0 !== bh.naturalWidth ? Oh() : bh.addEventListener("load", Oh)
                }
                if ("audio" === mh || "video" === mh) {
                  const bh = lh;
                  bh.rr_mediaState = hh.paused ? "paused" : "played", wh.add("rr_mediaState"), bh.rr_mediaCurrentTime = hh.currentTime, bh.rr_mediaPlaybackRate = hh.playbackRate, bh.rr_mediaMuted = hh.muted, bh.rr_mediaLoop = hh.loop, bh.rr_mediaVolume = hh.volume
                }
                if (fh || (hh.scrollLeft && (lh.rr_scrollLeft = hh.scrollLeft), hh.scrollTop && (lh.rr_scrollTop = hh.scrollTop)), Kh) {
                  var Lh, dh, Ih;
                  const {
                    width: bh,
                    height: xh,
                    left: Vh,
                    top: kh
                  } = hh.getBoundingClientRect(), Oh = null === (Lh = Bh.defaultView) || void 0 === Lh ? void 0 : Lh.getComputedStyle(hh);
                  lh = {
                    class: lh.class,
                    rr_width: `${bh}px`,
                    rr_height: `${xh}px`,
                    rr_left: `${Math.floor(Vh+((null===(dh=Bh.defaultView)||void 0===dh?void 0:dh.scrollX)||0))}px`,
                    rr_top: `${Math.floor(kh+((null===(Ih=Bh.defaultView)||void 0===Ih?void 0:Ih.scrollY)||0))}px`
                  }, wh.add("rr_width"), wh.add("rr_height"), wh.add("rr_left"), wh.add("rr_top"), Oh && (lh.rr_position = Oh.position || "static", wh.add("rr_position"), Oh.transform && "none" !== Oh.transform && (lh.rr_transform = Oh.transform, wh.add("rr_transform")), Oh.display && Oh.display.startsWith("inline") && (lh.rr_display = Oh.display, wh.add("rr_display")))
                }
                if ("iframe" !== mh || th(lh.src) || (hh.contentDocument || (lh.rr_src = lh.src), delete lh.src), Zh || Rh)
                  for (const [Th, ph] of Object.entries(lh)) "string" != typeof ph && null !== ph || (lh[Th] = Cb({
                    element: hh,
                    name: Th,
                    value: ph,
                    maskAllElementAttributes: Zh,
                    maskAttributeFn: Rh,
                    isGenerated: wh.has(Th)
                  }));
                Qh = !0;
                try {
                  customElements.get(mh) && (Yh = !0)
                } catch (hh) {}
                return {
                  type: Th.Element,
                  tagName: mh,
                  attributes: lh,
                  childNodes: [],
                  isSVG: (Jh = hh, Boolean("svg" === Jh.tagName || Jh.ownerSVGElement) || void 0),
                  needBlock: Kh,
                  rootId: Xh,
                  isCustom: Yh
                };
                var Jh
              }(hh, {
                doc: Bh,
                blockClass: Vh,
                blockSelector: kh,
                inlineStylesheet: vh,
                maskInputOptions: Zh,
                maskInputFn: nh,
                maskAllElementAttributes: oh,
                maskAttributeFn: Wh,
                dataURLOptions: Hh,
                inlineImages: th,
                recordCanvas: fh,
                canvasMaskingConfigured: Xh,
                keepIframeSrcFn: Kh,
                newlyAddedElement: mh,
                rootId: wh
              });
            case hh.TEXT_NODE:
              return function(hh, bh) {
                const {
                  needsMask: Bh,
                  maskTextFn: xh,
                  rootId: Vh
                } = bh, kh = ph.parentNode(hh), Oh = kh && kh.tagName;
                let vh = ph.textContent(hh);
                const Zh = "STYLE" === Oh || void 0,
                  Rh = "SCRIPT" === Oh || void 0;
                if (Zh && vh) {
                  try {
                    var nh;
                    if (hh.nextSibling || hh.previousSibling);
                    else if (uh(kh.sheet));
                    else if (null === (nh = kh.sheet) || void 0 === nh ? void 0 : nh.cssRules) {
                      const hh = ob(kh.sheet);
                      hh && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(hh) && (vh = hh)
                    }
                  } catch (bh) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${bh}`, hh)
                  }
                  vh = Ib(vh, jb(bh.doc))
                }
                return Rh && (vh = "SCRIPT_PLACEHOLDER"), !Zh && !Rh && vh && Bh && (vh = xh ? xh(vh, ph.parentElement(hh)) : vh.replace(/[\S]/g, "*")), {
                  type: Th.Text,
                  textContent: vh || "",
                  isStyle: Zh,
                  rootId: Vh
                }
              }(hh, {
                doc: Bh,
                needsMask: Oh,
                maskTextFn: Rh,
                rootId: wh
              });
            case hh.CDATA_SECTION_NODE:
              return {
                type: Th.CDATA, textContent: "", rootId: wh
              };
            case hh.COMMENT_NODE:
              return {
                type: Th.Comment, textContent: ph.textContent(hh) || "", rootId: wh
              };
            default:
              return !1
          }
        }(hh, {
          doc: Bh,
          mirror: xh,
          blockClass: Vh,
          blockSelector: kh,
          needsMask: ah,
          inlineStylesheet: Rh,
          maskInputOptions: nh,
          maskTextFn: oh,
          maskInputFn: Wh,
          maskAllElementAttributes: Hh,
          maskAttributeFn: th,
          dataURLOptions: Xh,
          inlineImages: Kh,
          recordCanvas: mh,
          canvasMaskingConfigured: wh,
          keepIframeSrcFn: dh,
          newlyAddedElement: Ih
        });
        if (!Fh) return console.warn(hh, "not serialized"), null;
        let sh;
        sh = xh.hasNode(hh) ? xh.getId(hh) : function(hh, bh) {
          if (bh.comment && hh.type === Th.Comment) return !0;
          if (hh.type === Th.Element) {
            if (bh.script && ("script" === hh.tagName || "link" === hh.tagName && ("preload" === hh.attributes.rel && "script" === hh.attributes.as || "modulepreload" === hh.attributes.rel) || "link" === hh.tagName && "prefetch" === hh.attributes.rel && "string" == typeof hh.attributes.href && "js" === function(hh) {
                var bh;
                let Bh;
                try {
                  Bh = new URL(hh, window.location.href)
                } catch (hh) {
                  return null
                }
                const xh = Bh.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (bh = null == xh ? void 0 : xh[1]) && void 0 !== bh ? bh : null
              }(hh.attributes.href))) return !0;
            if (bh.headFavicon && ("link" === hh.tagName && "shortcut icon" === hh.attributes.rel || "meta" === hh.tagName && (ub(hh.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === ub(hh.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(ub(hh.attributes.rel))))) return !0;
            if ("meta" === hh.tagName) {
              if (bh.headMetaDescKeywords && ub(hh.attributes.name).match(/^description|keywords$/)) return !0;
              if (bh.headMetaSocial && (ub(hh.attributes.property).match(/^(og|twitter|fb):/) || ub(hh.attributes.name).match(/^(og|twitter):/) || "pinterest" === ub(hh.attributes.name))) return !0;
              if (bh.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(ub(hh.attributes.name))) return !0;
              if (bh.headMetaHttpEquiv && void 0 !== hh.attributes["http-equiv"]) return !0;
              if (bh.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(ub(hh.attributes.name)) || ub(hh.attributes.property).match(/^article:/) || ub(hh.attributes.property).match(/^product:/))) return !0;
              if (bh.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(ub(hh.attributes.name))) return !0
            }
          }
          return !1
        }(Fh, fh) || !Nh && Fh.type === Th.Text && !Fh.isStyle && !Fh.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : Fb();
        const zh = Object.assign(Fh, {
          id: sh
        });
        if (xh.add(hh, zh), -2 === sh) return null;
        lh && lh(hh);
        let ch = !Zh;
        if (zh.type === Th.Element) {
          ch = ch && !zh.needBlock, delete zh.needBlock;
          const bh = ph.shadowRoot(hh);
          bh && vb(bh) && (zh.isShadowHost = !0)
        }
        if ((zh.type === Th.Document || zh.type === Th.Element) && ch) {
          fh.headWhitespace && zh.type === Th.Element && "head" === zh.tagName && (Nh = !1);
          const bh = {
            doc: Bh,
            mirror: xh,
            blockClass: Vh,
            blockSelector: kh,
            needsMask: ah,
            maskTextClass: Oh,
            maskTextSelector: vh,
            skipChild: Zh,
            inlineStylesheet: Rh,
            maskInputOptions: nh,
            maskTextFn: oh,
            maskInputFn: Wh,
            maskAllElementAttributes: Hh,
            maskAttributeFn: th,
            slimDOMOptions: fh,
            dataURLOptions: Xh,
            inlineImages: Kh,
            recordCanvas: mh,
            canvasMaskingConfigured: wh,
            preserveWhiteSpace: Nh,
            onSerialize: lh,
            onIframeLoad: Ch,
            iframeLoadTimeout: ih,
            onIframeListenerRegistered: Yh,
            onStylesheetLoad: Qh,
            stylesheetLoadTimeout: Lh,
            keepIframeSrcFn: dh,
            depth: Jh + 1,
            maxDepth: Sh
          };
          if (zh.type === Th.Element && "textarea" === zh.tagName && void 0 !== zh.attributes.value);
          else
            for (const Bh of Array.from(ph.childNodes(hh))) {
              const hh = BB(Bh, bh);
              hh && zh.childNodes.push(hh)
            }
          let Ih = null;
          if (kb(hh) && (Ih = ph.shadowRoot(hh)))
            for (const hh of Array.from(ph.childNodes(Ih))) {
              const Bh = BB(hh, bh);
              Bh && (vb(Ih) && (Bh.isShadow = !0), zh.childNodes.push(Bh))
            }
        }
        const eh = ph.parentNode(hh);
        if (eh && Ob(eh) && vb(eh) && (zh.isShadow = !0), zh.type === Th.Element && "iframe" === zh.tagName) {
          const bh = function(hh, bh, Bh) {
            const xh = () => {},
              Vh = hh.contentWindow;
            if (!Vh) return xh;
            let kh;
            try {
              kh = Vh.document.readyState
            } catch (hh) {
              return xh
            }
            const Oh = () => bh();
            if ("complete" !== kh) {
              let xh = !1,
                Vh = null;
              const kh = () => {
                  xh || (xh = !0, null !== Vh && (clearTimeout(Vh), Vh = null), Ab(hh, "load", vh), hh.addEventListener("load", Oh), bh())
                },
                vh = () => kh();
              return Vh = setTimeout(kh, Bh), hh.addEventListener("load", vh), () => {
                null !== Vh && (clearTimeout(Vh), Vh = null), xh ? Ab(hh, "load", Oh) : (xh = !0, Ab(hh, "load", vh))
              }
            }
            const vh = "about:blank";
            let Zh;
            try {
              Zh = Vh.location.href
            } catch (hh) {
              return xh
            }
            if (Zh !== vh || hh.src === vh || "" === hh.src) {
              const Bh = setTimeout(bh, 0);
              return hh.addEventListener("load", Oh), () => {
                clearTimeout(Bh), Ab(hh, "load", Oh)
              }
            }
            return hh.addEventListener("load", Oh), () => {
              Ab(hh, "load", Oh)
            }
          }(hh, (() => {
            const bh = hh.contentDocument;
            if (bh && Ch) {
              const Bh = BB(bh, {
                doc: bh,
                mirror: xh,
                blockClass: Vh,
                blockSelector: kh,
                needsMask: ah,
                maskTextClass: Oh,
                maskTextSelector: vh,
                skipChild: !1,
                inlineStylesheet: Rh,
                maskInputOptions: nh,
                maskTextFn: oh,
                maskInputFn: Wh,
                maskAllElementAttributes: Hh,
                maskAttributeFn: th,
                slimDOMOptions: fh,
                dataURLOptions: Xh,
                inlineImages: Kh,
                recordCanvas: mh,
                canvasMaskingConfigured: wh,
                preserveWhiteSpace: Nh,
                onSerialize: lh,
                onIframeLoad: Ch,
                iframeLoadTimeout: ih,
                onIframeListenerRegistered: Yh,
                onStylesheetLoad: Qh,
                stylesheetLoadTimeout: Lh,
                keepIframeSrcFn: dh,
                depth: Jh + 1,
                maxDepth: Sh
              });
              Bh && Ch(hh, Bh)
            }
          }), ih);
          null == Yh || Yh(hh, bh)
        }
        return zh.type === Th.Element && "link" === zh.tagName && Pb(zh.attributes.rel) && function(bh, Zh, Th) {
          if (Mb.has(bh)) return;
          let Yh;
          try {
            Yh = bh.sheet
          } catch (hh) {
            return
          }
          if (Yh) return;
          const ph = new AbortController;
          let Ih = !1;
          const gh = () => {
              if (!Ih) {
                Ih = !0;
                try {
                  (() => {
                    if (Qh) {
                      const bh = BB(hh, {
                        doc: Bh,
                        mirror: xh,
                        blockClass: Vh,
                        blockSelector: kh,
                        needsMask: ah,
                        maskTextClass: Oh,
                        maskTextSelector: vh,
                        skipChild: !1,
                        inlineStylesheet: Rh,
                        maskInputOptions: nh,
                        maskTextFn: oh,
                        maskInputFn: Wh,
                        maskAllElementAttributes: Hh,
                        maskAttributeFn: th,
                        slimDOMOptions: fh,
                        dataURLOptions: Xh,
                        inlineImages: Kh,
                        recordCanvas: mh,
                        canvasMaskingConfigured: wh,
                        preserveWhiteSpace: Nh,
                        onSerialize: lh,
                        onIframeLoad: Ch,
                        iframeLoadTimeout: ih,
                        onStylesheetLoad: Qh,
                        stylesheetLoadTimeout: Lh,
                        keepIframeSrcFn: dh,
                        depth: Jh,
                        maxDepth: Sh
                      });
                      bh && Qh(hh, bh)
                    }
                  })()
                } finally {
                  Mb.delete(bh), ph.abort()
                }
              }
            },
            Fh = setTimeout(gh, Th);
          ph.signal.addEventListener("abort", (() => clearTimeout(Fh)), {
            once: !0
          }), bh.addEventListener("load", gh, {
            signal: ph.signal,
            once: !0
          }), Mb.set(bh, ph)
        }(hh, 0, Lh), zh
      }

      function xB(hh) {
        return !0 === hh || "all" === hh ? {
          script: !0,
          comment: !0,
          headFavicon: !0,
          headWhitespace: !0,
          headMetaSocial: !0,
          headMetaRobots: !0,
          headMetaHttpEquiv: !0,
          headMetaVerification: !0,
          headMetaAuthorship: "all" === hh,
          headMetaDescKeywords: "all" === hh,
          headTitleMutations: "all" === hh
        } : !1 === hh ? {} : hh
      }
      var VB = class hh {
        constructor() {
          Vb(this, "parentElement", null), Vb(this, "parentNode", null), Vb(this, "ownerDocument", void 0), Vb(this, "firstChild", null), Vb(this, "lastChild", null), Vb(this, "previousSibling", null), Vb(this, "nextSibling", null), Vb(this, "ELEMENT_NODE", 1), Vb(this, "TEXT_NODE", 3), Vb(this, "nodeType", void 0), Vb(this, "nodeName", void 0), Vb(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const hh = [];
          let bh = this.firstChild;
          for (; bh;) hh.push(bh), bh = bh.nextSibling;
          return hh
        }
        contains(bh) {
          if (!(bh instanceof hh)) return !1;
          if (bh.ownerDocument !== this.ownerDocument) return !1;
          if (bh === this) return !0;
          for (; bh.parentNode;) {
            if (bh.parentNode === this) return !0;
            bh = bh.parentNode
          }
          return !1
        }
        appendChild(hh) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(hh, bh) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(hh) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function kB(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const xh = {
          capture: !0,
          passive: !0
        };
        return Bh.addEventListener(hh, bh, xh), () => OB(Bh, hh, bh, xh)
      }

      function OB(hh, bh, Bh, xh) {
        vB((() => {
          const Vh = hh.removeEventListener;
          "function" == typeof Vh && (void 0 !== xh ? Vh.call(hh, bh, Bh, xh) : Vh.call(hh, bh, Bh))
        }))
      }

      function vB(hh) {
        try {
          hh()
        } catch (hh) {
          if (!(hh instanceof DOMException && "SecurityError" === hh.name)) throw hh
        }
      }

      function ZB(hh) {
        hh.forEach((hh => {
          if ("function" == typeof hh) try {
            hh()
          } catch (hh) {}
        }))
      }
      var RB = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        nB = {
          map: {},
          getId: () => (console.warn(RB), -1),
          getNode: () => (console.warn(RB), null),
          removeNodeFromMap() {
            console.warn(RB)
          },
          has: () => (console.warn(RB), !1),
          reset() {
            console.warn(RB)
          }
        };

      function oB(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          xh = null,
          Vh = 0;
        return function() {
          for (var kh = arguments.length, Oh = new Array(kh), vh = 0; vh < kh; vh++) Oh[vh] = arguments[vh];
          const Zh = Date.now();
          Vh || !1 !== Bh.leading || (Vh = Zh);
          const Rh = bh - (Zh - Vh),
            nh = this;
          0 >= Rh || Rh > bh ? (xh && (clearTimeout(xh), xh = null), Vh = Zh, hh.apply(nh, Oh)) : xh || !1 === Bh.trailing || (xh = setTimeout((() => {
            Vh = !1 === Bh.leading ? 0 : Date.now(), xh = null, hh.apply(nh, Oh)
          }), Rh))
        }
      }

      function WB(hh, bh, Bh, xh) {
        let Vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const kh = Vh.Object.getOwnPropertyDescriptor(hh, bh),
          Oh = () => WB(hh, bh, kh || {}, !0);
        if (xh) return Vh.Object.defineProperty(hh, bh, Bh), Oh;
        const vh = function(hh) {
          let bh = "function" == typeof hh.setTimeout ? hh.setTimeout : void 0;
          try {
            var Bh, xh;
            const Vh = null === (Bh = hh.Zone) || void 0 === Bh || null === (xh = Bh.__symbol__) || void 0 === xh ? void 0 : xh.call(Bh, "setTimeout"),
              kh = Vh ? hh[Vh] : void 0;
            "function" == typeof kh && (bh = kh)
          } catch (hh) {}
          if (!bh) return () => {};
          const Vh = bh;
          return bh => {
            try {
              Vh.call(hh, bh, 0)
            } catch (hh) {}
          }
        }(Vh);
        return Vh.Object.defineProperty(hh, bh, {
          set(hh) {
            if (vh((() => {
                try {
                  Bh.set.call(this, hh)
                } catch (hh) {}
              })), kh && kh.set) {
              if (kh.get) try {
                kh.get.call(this)
              } catch (hh) {
                return
              }
              kh.set.call(this, hh)
            }
          }
        }), Oh
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (nB = new Proxy(nB, {
        get: (hh, bh, Bh) => ("map" === bh && console.warn(RB), Reflect.get(hh, bh, Bh))
      }));
      var TB = Date.now;

      function HB(hh) {
        var bh, Bh, xh, Vh;
        const kh = hh.document;
        return {
          left: kh.scrollingElement ? kh.scrollingElement.scrollLeft : void 0 !== hh.pageXOffset ? hh.pageXOffset : kh.documentElement.scrollLeft || (null == kh ? void 0 : kh.body) && (null === (bh = ph.parentElement(kh.body)) || void 0 === bh ? void 0 : bh.scrollLeft) || (null == kh || null === (Bh = kh.body) || void 0 === Bh ? void 0 : Bh.scrollLeft) || 0,
          top: kh.scrollingElement ? kh.scrollingElement.scrollTop : void 0 !== hh.pageYOffset ? hh.pageYOffset : (null == kh ? void 0 : kh.documentElement.scrollTop) || (null == kh ? void 0 : kh.body) && (null === (xh = ph.parentElement(kh.body)) || void 0 === xh ? void 0 : xh.scrollTop) || (null == kh || null === (Vh = kh.body) || void 0 === Vh ? void 0 : Vh.scrollTop) || 0
        }
      }

      function tB() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function fB() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function XB(hh) {
        return hh ? hh.nodeType === hh.ELEMENT_NODE ? hh : ph.parentElement(hh) : null
      }

      function KB(hh, bh, Bh, xh) {
        if (!hh) return !1;
        const Vh = XB(hh);
        if (!Vh) return !1;
        try {
          if ("string" == typeof bh) {
            if (Vh.classList.contains(bh)) return !0;
            if (xh && null !== Vh.closest("." + bh)) return !0
          } else if (rb(Vh, bh, xh)) return !0
        } catch (hh) {}
        if (Bh) {
          if (Vh.matches(Bh)) return !0;
          if (xh && null !== Vh.closest(Bh)) return !0
        }
        return !1
      }

      function mB(hh, bh, Bh) {
        return !("TITLE" !== hh.tagName || !Bh.headTitleMutations) || -2 === bh.getId(hh)
      }

      function wB(hh, bh) {
        if (Ob(hh)) return !1;
        const Bh = bh.getId(hh);
        if (!bh.has(Bh)) return !0;
        const xh = ph.parentNode(hh);
        return (!xh || xh.nodeType !== hh.DOCUMENT_NODE) && (!xh || wB(xh, bh))
      }

      function lB(hh) {
        return Boolean(hh.changedTouches)
      }

      function CB(hh, bh) {
        return Boolean("IFRAME" === hh.nodeName && bh.getMeta(hh))
      }

      function iB(hh, bh) {
        return Boolean("LINK" === hh.nodeName && hh.nodeType === hh.ELEMENT_NODE && hh.getAttribute && "stylesheet" === hh.getAttribute("rel") && bh.getMeta(hh))
      }

      function YB(hh) {
        return !!hh && (hh instanceof VB && "shadowRoot" in hh ? Boolean(hh.shadowRoot) : Boolean(ph.shadowRoot(hh)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (TB = () => (new Date).getTime());
      var QB = class {
        constructor() {
          Vb(this, "id", 1), Vb(this, "styleIDMap", new WeakMap), Vb(this, "idStyleMap", new Map)
        }
        getId(hh) {
          var bh;
          return null !== (bh = this.styleIDMap.get(hh)) && void 0 !== bh ? bh : -1
        }
        has(hh) {
          return this.styleIDMap.has(hh)
        }
        add(hh, bh) {
          if (this.has(hh)) return this.getId(hh);
          let Bh;
          return Bh = void 0 === bh ? this.id++ : bh, this.styleIDMap.set(hh, Bh), this.idStyleMap.set(Bh, hh), Bh
        }
        getStyle(hh) {
          return this.idStyleMap.get(hh) || null
        }
        reset() {
          this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
        }
        generateId() {
          return this.id++
        }
      };

      function LB(hh) {
        var bh;
        let Bh = null;
        return "getRootNode" in hh && (null === (bh = ph.getRootNode(hh)) || void 0 === bh ? void 0 : bh.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && ph.host(ph.getRootNode(hh)) && (Bh = ph.host(ph.getRootNode(hh))), Bh
      }

      function pB(hh) {
        const bh = hh.ownerDocument;
        if (!bh) return !1;
        if (ph.contains(bh, hh)) return !0;
        const Bh = ph.isConnected(hh);
        return "boolean" == typeof Bh ? Bh : function(hh) {
          const bh = hh.ownerDocument;
          if (!bh) return !1;
          const Bh = function(hh) {
            let bh, Bh = hh;
            for (; bh = LB(Bh);) Bh = bh;
            return Bh
          }(hh);
          return ph.contains(bh, Bh)
        }(hh)
      }

      function dB(hh) {
        return "__ln" in hh
      }
      var IB, JB = class {
          constructor() {
            Vb(this, "length", 0), Vb(this, "head", null), Vb(this, "tail", null)
          }
          get(hh) {
            if (hh >= this.length) throw new Error("Position outside of list range");
            let bh = this.head;
            for (let Bh = 0; hh > Bh; Bh++) bh = (null == bh ? void 0 : bh.next) || null;
            return bh
          }
          addNode(hh) {
            const bh = {
              value: hh,
              previous: null,
              next: null
            };
            if (hh.__ln = bh, hh.previousSibling && dB(hh.previousSibling)) {
              const Bh = hh.previousSibling.__ln.next;
              bh.next = Bh, bh.previous = hh.previousSibling.__ln, hh.previousSibling.__ln.next = bh, Bh && (Bh.previous = bh)
            } else if (hh.nextSibling && dB(hh.nextSibling) && hh.nextSibling.__ln.previous) {
              const Bh = hh.nextSibling.__ln.previous;
              bh.previous = Bh, bh.next = hh.nextSibling.__ln, hh.nextSibling.__ln.previous = bh, Bh && (Bh.next = bh)
            } else this.head && (this.head.previous = bh), bh.next = this.head, this.head = bh;
            null === bh.next && (this.tail = bh), this.length++
          }
          removeNode(hh) {
            const bh = hh.__ln;
            this.head && (bh.previous ? (bh.previous.next = bh.next, bh.next ? bh.next.previous = bh.previous : this.tail = bh.previous) : (this.head = bh.next, this.head ? this.head.previous = null : this.tail = null), hh.__ln && delete hh.__ln, this.length--)
          }
        },
        SB = (hh, bh) => `${hh}@${bh}`,
        aB = class {
          constructor() {
            Vb(this, "frozen", !1), Vb(this, "locked", !1), Vb(this, "texts", []), Vb(this, "attributes", []), Vb(this, "attributeMap", new WeakMap), Vb(this, "generatedAttributes", new WeakMap), Vb(this, "removes", []), Vb(this, "mapRemoves", new Set), Vb(this, "movedMap", {}), Vb(this, "addedSet", new Set), Vb(this, "movedSet", new Set), Vb(this, "droppedSet", new Set), Vb(this, "removesSubTreeCache", new Set), Vb(this, "mutationCb", void 0), Vb(this, "blockClass", void 0), Vb(this, "blockSelector", void 0), Vb(this, "maskTextClass", void 0), Vb(this, "maskTextSelector", void 0), Vb(this, "inlineStylesheet", void 0), Vb(this, "maskInputOptions", void 0), Vb(this, "maskTextFn", void 0), Vb(this, "maskInputFn", void 0), Vb(this, "maskAllElementAttributes", void 0), Vb(this, "maskAttributeFn", void 0), Vb(this, "keepIframeSrcFn", void 0), Vb(this, "recordCanvas", void 0), Vb(this, "canvasMaskingConfigured", void 0), Vb(this, "inlineImages", void 0), Vb(this, "slimDOMOptions", void 0), Vb(this, "dataURLOptions", void 0), Vb(this, "doc", void 0), Vb(this, "mirror", void 0), Vb(this, "iframeManager", void 0), Vb(this, "stylesheetManager", void 0), Vb(this, "shadowDomManager", void 0), Vb(this, "canvasManager", void 0), Vb(this, "processedNodeManager", void 0), Vb(this, "unattachedDoc", void 0), Vb(this, "canvasManagerReleased", !1), Vb(this, "processMutations", (hh => {
              hh.forEach(this.processMutation), this.emit()
            })), Vb(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const hh = dh(),
                bh = ah();
              try {
                this.processBufferedMutations()
              } finally {
                Bh = dh() - hh, xh = bh, gh > 0 || Nh(Bh, null != xh ? xh : Ih) || Bh > Gh.slowestBatchMs && (Gh.slowestBatchMs = Bh)
              }
              var Bh, xh
            })), Vb(this, "processBufferedMutations", (() => {
              const hh = [],
                bh = new Set,
                Bh = new JB,
                xh = hh => {
                  let bh = hh,
                    Bh = -2;
                  for (; - 2 === Bh;) bh = bh && bh.nextSibling, Bh = bh && this.mirror.getId(bh);
                  return Bh
                };
              let Vh;
              const kh = kh => {
                var Oh;
                const vh = ph.parentNode(kh);
                if (!vh || !pB(kh) || "TEXTAREA" === vh.tagName) return;
                if (this.isBlockedAtEmission(vh)) return;
                const Zh = Ob(vh) ? this.mirror.getId(LB(kh)) : this.mirror.getId(vh),
                  Rh = xh(kh);
                if (-1 === Zh || -1 === Rh) return Bh.addNode(kh);
                null !== (Oh = Vh) && void 0 !== Oh || (Vh = {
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
                  onSerialize: hh => {
                    CB(hh, this.mirror) && this.iframeManager.addIframe(hh), iB(hh, this.mirror) && this.stylesheetManager.trackLinkElement(hh), YB(hh) && !KB(hh, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(ph.shadowRoot(hh), this.doc)
                  },
                  onIframeLoad: (hh, bh) => {
                    this.iframeManager.attachIframe(hh, bh), this.shadowDomManager.observeAttachShadow(hh)
                  },
                  onIframeListenerRegistered: (hh, bh) => {
                    this.iframeManager.registerLoadListenerDisposer(hh, bh)
                  },
                  onStylesheetLoad: (hh, bh) => {
                    this.stylesheetManager.attachLinkElement(hh, bh)
                  }
                });
                const nh = BB(kh, Vh);
                nh && (hh.push({
                  parentId: Zh,
                  nextId: Rh,
                  node: nh
                }), bh.add(nh.id))
              };
              for (const Zh of this.mapRemoves) this.mapRemoves.delete(Zh), this.mirror.removeNodeFromMap(Zh);
              for (const Zh of this.movedSet) gB(this.removesSubTreeCache, Zh) && !this.movedSet.has(ph.parentNode(Zh)) || kh(Zh);
              for (const Zh of this.addedSet) FB(this.droppedSet, Zh) || gB(this.removesSubTreeCache, Zh) ? FB(this.movedSet, Zh) ? kh(Zh) : this.droppedSet.add(Zh) : kh(Zh);
              let Oh = null;
              for (; Bh.length;) {
                let hh = null;
                if (Oh) {
                  const bh = this.mirror.getId(ph.parentNode(Oh.value)),
                    Bh = xh(Oh.value); - 1 !== bh && -1 !== Bh && (hh = Oh)
                }
                if (!hh) {
                  let bh = Bh.tail;
                  for (; bh;) {
                    const Bh = bh;
                    if (bh = bh.previous, Bh) {
                      const bh = this.mirror.getId(ph.parentNode(Bh.value));
                      if (-1 === xh(Bh.value)) continue;
                      if (-1 !== bh) {
                        hh = Bh;
                        break
                      } {
                        const bh = ph.parentNode(Bh.value);
                        if (bh && bh.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const xh = ph.host(bh);
                          if (-1 !== this.mirror.getId(xh)) {
                            hh = Bh;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!hh) {
                  for (; Bh.head;) Bh.removeNode(Bh.head.value);
                  break
                }
                Oh = hh.previous, Bh.removeNode(hh.value), kh(hh.value)
              }
              const vh = {
                texts: this.texts.filter((hh => !this.isBlockedAtEmission(hh.node))).map((hh => {
                  const bh = hh.node,
                    Bh = ph.parentNode(bh);
                  return Bh && "TEXTAREA" === Bh.tagName && this.genTextAreaValueMutation(Bh), {
                    id: this.mirror.getId(bh),
                    value: hh.value
                  }
                })).filter((hh => !bh.has(hh.id))).filter((hh => this.mirror.has(hh.id))),
                attributes: this.attributes.filter((hh => !this.isBlockedAtEmission(hh.node))).map((hh => {
                  const {
                    attributes: bh
                  } = hh;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof bh.style) {
                    const Bh = JSON.stringify(hh.styleDiff),
                      xh = JSON.stringify(hh._unchangedStyles);
                    bh.style.length > Bh.length && (Bh + xh).split("var(").length === bh.style.split("var(").length && (bh.style = hh.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [xh, Vh] of Object.entries(bh))
                      if ("string" == typeof Vh || null === Vh) {
                        var Bh;
                        bh[xh] = Cb({
                          element: hh.node,
                          name: xh,
                          value: Vh,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (Bh = this.generatedAttributes.get(hh.node)) || void 0 === Bh ? void 0 : Bh.has(xh)
                        })
                      } return {
                    id: this.mirror.getId(hh.node),
                    attributes: bh
                  }
                })).filter((hh => !bh.has(hh.id))).filter((hh => this.mirror.has(hh.id))),
                removes: this.removes,
                adds: hh
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (vh.texts.length || vh.attributes.length || vh.removes.length || vh.adds.length) && this.mutationCb(vh)
            })), Vb(this, "bufferBelongsToIframe", (hh => this.doc === hh.contentDocument)), Vb(this, "genTextAreaValueMutation", (hh => {
              let bh = this.attributeMap.get(hh);
              bh || (bh = {
                node: hh,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(bh), this.attributeMap.set(hh, bh));
              const Bh = Array.from(ph.childNodes(hh), (hh => ph.textContent(hh) || "")).join("");
              bh.attributes.value = mb({
                element: hh,
                maskInputOptions: this.maskInputOptions,
                tagName: hh.tagName,
                type: Yb(hh),
                value: Bh,
                maskInputFn: this.maskInputFn
              })
            })), Vb(this, "processMutation", (hh => {
              if (!mB(hh.target, this.mirror, this.slimDOMOptions)) switch (hh.type) {
                case "characterData": {
                  const bh = ph.textContent(hh.target);
                  KB(hh.target, this.blockClass, this.blockSelector, !1) || bh === hh.oldValue || this.texts.push({
                    value: Ub(hh.target, this.maskTextClass, this.maskTextSelector, !0) && bh ? this.maskTextFn ? this.maskTextFn(bh, XB(hh.target)) : bh.replace(/[\S]/g, "*") : bh,
                    node: hh.target
                  });
                  break
                }
                case "attributes": {
                  var bh;
                  const xh = hh.target,
                    Vh = wb(xh.tagName),
                    kh = hh.attributeName,
                    Oh = null !== (bh = hh.attributeNamespace) && void 0 !== bh ? bh : null;
                  let vh = function(hh, bh, Bh) {
                      if (!Bh) return bh;
                      const xh = hh.getAttributeNodeNS(Bh, bh);
                      if (xh) return xh.name;
                      if ("http://www.w3.org/1999/xlink" === Bh) return `xlink:${bh}`;
                      if ("http://www.w3.org/XML/1998/namespace" === Bh) return `xml:${bh}`;
                      if ("http://www.w3.org/2000/xmlns/" === Bh) return "xmlns" === bh ? bh : `xmlns:${bh}`;
                      const Vh = hh.lookupPrefix(Bh);
                      return Vh ? `${Vh}:${bh}` : bh
                    }(xh, kh, Oh),
                    Zh = Oh ? xh.getAttributeNS(Oh, kh) : hh.target.getAttribute(kh);
                  if ("value" === vh) {
                    const hh = xh,
                      bh = Yb(hh);
                    Zh = mb({
                      element: hh,
                      maskInputOptions: this.maskInputOptions,
                      tagName: xh.tagName,
                      type: bh,
                      value: Zh,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (KB(hh.target, this.blockClass, this.blockSelector, !1) || Zh === hh.oldValue) return;
                  let Rh = this.attributeMap.get(hh.target);
                  const nh = "iframe" === Vh && "src" === vh;
                  if (nh && !this.keepIframeSrcFn(Zh) && xh.contentDocument) return;
                  if ("type" === vh && "input" === Vh && "password" === (hh.oldValue || "").toLowerCase() && xh.setAttribute("data-rr-is-password", "true"), !yb(Vh, vh)) {
                    var Bh;
                    Rh || (Rh = {
                      node: hh.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(Rh), this.attributeMap.set(hh.target, Rh));
                    const bh = Gb(this.doc, Vh, wb(vh), Zh, xh, this.dataURLOptions);
                    if (nh && !this.keepIframeSrcFn(Zh) && (vh = "rr_src"), Rh.attributes[vh] = bh, null === (Bh = this.generatedAttributes.get(hh.target)) || void 0 === Bh || Bh.delete(vh), "style" === vh) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (hh) {
                        this.unattachedDoc = this.doc
                      }
                      const bh = this.unattachedDoc.createElement("span"),
                        Bh = xh.style;
                      hh.oldValue && (bh.style.cssText = hh.oldValue);
                      for (const hh of Array.from(Bh)) {
                        const xh = Bh.getPropertyValue(hh),
                          Vh = Bh.getPropertyPriority(hh);
                        xh !== bh.style.getPropertyValue(hh) || Vh !== bh.style.getPropertyPriority(hh) ? Rh.styleDiff[hh] = "" === Vh ? xh : [xh, Vh] : Rh._unchangedStyles[hh] = [xh, Vh]
                      }
                      for (const hh of Array.from(bh.style)) "" === Bh.getPropertyValue(hh) && (Rh.styleDiff[hh] = !1)
                    } else if ("open" === vh && "dialog" === Vh) {
                      Rh.attributes.rr_open_mode = xh.matches("dialog:modal") ? "modal" : "non-modal";
                      let bh = this.generatedAttributes.get(hh.target);
                      bh || (bh = new Set, this.generatedAttributes.set(hh.target, bh)), bh.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (KB(hh.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === hh.target.tagName) return void this.genTextAreaValueMutation(hh.target);
                  hh.addedNodes.forEach((bh => this.genAdds(bh, hh.target))), hh.removedNodes.forEach((bh => {
                    const Bh = this.mirror.getId(bh),
                      xh = Ob(hh.target) ? this.mirror.getId(ph.host(hh.target)) : this.mirror.getId(hh.target);
                    KB(hh.target, this.blockClass, this.blockSelector, !1) || mB(bh, this.mirror, this.slimDOMOptions) || ! function(hh, bh) {
                      return -1 !== bh.getId(hh)
                    }(bh, this.mirror) || (this.addedSet.has(bh) ? (NB(this.addedSet, bh), this.droppedSet.add(bh)) : this.addedSet.has(hh.target) && -1 === Bh || wB(hh.target, this.mirror) || (this.movedSet.has(bh) && this.movedMap[SB(Bh, xh)] ? NB(this.movedSet, bh) : (this.removes.push({
                      parentId: xh,
                      id: Bh,
                      isShadow: !(!Ob(hh.target) || !vb(hh.target)) || void 0
                    }), function(hh, bh) {
                      const Bh = [hh];
                      for (; Bh.length;) {
                        const hh = Bh.pop();
                        bh.has(hh) || (bh.add(hh), ph.childNodes(hh).forEach((hh => Bh.push(hh))))
                      }
                    }(bh, this.removesSubTreeCache))), this.mapRemoves.add(bh))
                  }))
              }
            })), Vb(this, "genAdds", ((hh, bh) => {
              if (!this.processedNodeManager.inOtherBuffer(hh, this)) {
                if (this.addedSet.has(hh)) return this.addedSet.delete(hh), void this.addedSet.add(hh);
                if (!this.movedSet.has(hh)) {
                  if (this.mirror.hasNode(hh)) {
                    if (mB(hh, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(hh);
                    let Bh = null;
                    bh && this.mirror.hasNode(bh) && (Bh = this.mirror.getId(bh)), Bh && -1 !== Bh && (this.movedMap[SB(this.mirror.getId(hh), Bh)] = !0)
                  } else this.addedSet.add(hh), this.droppedSet.delete(hh);
                  if (!KB(hh, this.blockClass, this.blockSelector, !1)) {
                    if (hh.nodeType === hh.TEXT_NODE) return;
                    const bh = ph.childNodes(hh);
                    for (let hh = 0, Bh = bh.length; Bh > hh; hh++) {
                      const Bh = bh[hh];
                      Bh && this.genAdds(Bh)
                    }
                    if (YB(hh)) {
                      const bh = ph.childNodes(ph.shadowRoot(hh));
                      for (let Bh = 0, xh = bh.length; xh > Bh; Bh++) {
                        const xh = bh[Bh];
                        xh && (this.processedNodeManager.add(xh, this), this.genAdds(xh, hh))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(hh) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((bh => {
              this[bh] = hh[bh]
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
            for (const hh of this.mapRemoves) this.mapRemoves.delete(hh), this.mirror.removeNodeFromMap(hh)
          }
          isBlockedAtEmission(hh) {
            const bh = this.blockClass,
              Bh = bh && "string" != typeof bh && (bh.global || bh.sticky) ? new RegExp(bh) : null;
            for (; hh;) {
              if (Bh && (Bh.lastIndex = 0), KB(hh, Bh || bh, this.blockSelector, !0)) return !0;
              const xh = "getRootNode" in hh ? ph.getRootNode(hh) : null;
              hh = (null == xh ? void 0 : xh.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? ph.host(xh) : null
            }
            return !1
          }
        };

      function NB(hh, bh) {
        const Bh = [bh];
        for (; Bh.length;) {
          const bh = Bh.pop();
          if (hh.delete(bh), bh.nodeType === bh.TEXT_NODE) continue;
          const xh = ph.childNodes(bh);
          for (let hh = 0, Vh = xh.length; Vh > hh; hh++) {
            const bh = xh[hh];
            bh && Bh.push(bh)
          }
        }
      }

      function gB(hh, bh, Bh) {
        return 0 !== hh.size && function(hh, bh) {
          const Bh = ph.parentNode(bh);
          return !!Bh && hh.has(Bh)
        }(hh, bh)
      }

      function FB(hh, bh) {
        if (0 === hh.size) return !1;
        let Bh = ph.parentNode(bh);
        for (; Bh;) {
          if (hh.has(Bh)) return !0;
          Bh = ph.parentNode(Bh)
        }
        return !1
      }
      var sB = function(hh) {
          let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return IB ? function() {
            try {
              return hh(...arguments)
            } catch (hh) {
              if (IB && !0 === IB(hh, bh)) return;
              throw hh
            }
          } : hh
        },
        qB = [];

      function zB(hh) {
        try {
          if ("composedPath" in hh) {
            const bh = hh.composedPath();
            if (bh.length) return bh[0]
          } else if ("path" in hh && hh.path.length) return hh.path[0]
        } catch (hh) {}
        return hh && hh.target
      }

      function cB(hh, bh) {
        const Bh = new aB;
        let xh;
        Bh.init(hh);
        try {
          xh = new(Qh())(sB(Bh.processMutations.bind(Bh)));
          const Vh = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return hh.attributeFilter && hh.attributeFilter.length > 0 && (Vh.attributeFilter = hh.attributeFilter), xh.observe(bh, Vh), qB.push(Bh), {
            observer: xh,
            buffer: Bh
          }
        } catch (hh) {
          try {
            null == xh || xh.disconnect(), Bh.destroy(), Bh.reset()
          } catch (hh) {}
          throw hh
        }
      }

      function DB(hh) {
        let {
          scrollCb: bh,
          doc: Bh,
          mirror: xh,
          blockClass: Vh,
          blockSelector: kh,
          sampling: Oh
        } = hh;
        const vh = new Map,
          Zh = hh => {
            const Oh = zB(hh);
            if (!Oh || KB(Oh, Vh, kh, !0)) return;
            const Zh = xh.getId(Oh);
            let Rh, nh;
            if (Oh === Bh && Bh.defaultView) {
              const hh = HB(Bh.defaultView);
              Rh = hh.left, nh = hh.top
            } else Rh = Oh.scrollLeft, nh = Oh.scrollTop;
            const oh = `${Rh},${nh}`;
            vh.get(Zh) !== oh && (vh.set(Zh, oh), bh({
              id: Zh,
              x: Rh,
              y: nh
            }))
          },
          Rh = [kB("scroll", sB(oB(sB((hh => Zh(hh))), Oh.scroll || 100)), Bh)];
        return "onscrollend" in Bh && Rh.push(kB("scrollend", sB(Zh), Bh)), () => Rh.forEach((hh => hh()))
      }

      function jB(hh, bh) {
        for (let Bh = qB.length - 1; Bh >= 0; Bh--) {
          const xh = qB[Bh];
          if (!xh) continue;
          let Vh = xh.bufferBelongsToIframe(hh);
          !Vh && bh && bh.has(xh.bufferDoc()) && (Vh = !0), Vh && (xh.reset(), qB.splice(Bh, 1))
        }
      }
      var eB = ["INPUT", "TEXTAREA", "SELECT"],
        GB = new WeakMap;

      function yB(hh) {
        return function hh(bh, Bh) {
          if (MB("CSSGroupingRule") && bh.parentRule instanceof CSSGroupingRule || MB("CSSMediaRule") && bh.parentRule instanceof CSSMediaRule || MB("CSSSupportsRule") && bh.parentRule instanceof CSSSupportsRule || MB("CSSConditionRule") && bh.parentRule instanceof CSSConditionRule) {
            const xh = Array.from(bh.parentRule.cssRules).indexOf(bh);
            return Bh.unshift(xh), hh(bh.parentRule, Bh)
          }
          if (bh.parentStyleSheet) {
            const hh = Array.from(bh.parentStyleSheet.cssRules).indexOf(bh);
            Bh.unshift(hh)
          }
          return Bh
        }(hh, [])
      }

      function PB(hh, bh, Bh) {
        let xh, Vh;
        return hh ? (hh.ownerNode ? xh = bh.getId(hh.ownerNode) : Vh = Bh.getId(hh), {
          styleId: Vh,
          id: xh
        }) : {}
      }

      function rB(hh, bh) {
        let {
          mirror: Bh,
          stylesheetManager: xh
        } = hh;
        var Vh, kh;
        let Oh = null;
        Oh = Bh.getId("#document" === bh.nodeName ? bh : ph.host(bh));
        const vh = "#document" === bh.nodeName ? null === (Vh = bh.defaultView) || void 0 === Vh ? void 0 : Vh.Document : null === (kh = bh.ownerDocument) || void 0 === kh || null === (kh = kh.defaultView) || void 0 === kh ? void 0 : kh.ShadowRoot,
          Zh = (null == vh ? void 0 : vh.prototype) ? Object.getOwnPropertyDescriptor(null == vh ? void 0 : vh.prototype, "adoptedStyleSheets") : void 0;
        return null !== Oh && -1 !== Oh && vh && Zh ? (Object.defineProperty(bh, "adoptedStyleSheets", {
          configurable: Zh.configurable,
          enumerable: Zh.enumerable,
          get() {
            var hh;
            return null === (hh = Zh.get) || void 0 === hh ? void 0 : hh.call(this)
          },
          set(hh) {
            let bh;
            try {
              var Bh;
              bh = null === (Bh = Zh.set) || void 0 === Bh ? void 0 : Bh.call(this, hh)
            } catch (hh) {
              if (hh && "object" == typeof hh && "NotAllowedError" === hh.name) return;
              throw hh
            }
            if (null !== Oh && -1 !== Oh) try {
              xh.adoptStyleSheets(hh, Oh)
            } catch (hh) {}
            return bh
          }
        }), sB((() => {
          Object.defineProperty(bh, "adoptedStyleSheets", {
            configurable: Zh.configurable,
            enumerable: Zh.enumerable,
            get: Zh.get,
            set: Zh.set
          })
        }))) : () => {}
      }
      var UB = new Set;

      function AB(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Bh = hh.doc.defaultView;
        if (!Bh) return () => {};
        let Vh, kh;
        ! function(hh, bh) {
          const {
            mutationCb: Bh,
            mousemoveCb: xh,
            mouseInteractionCb: Vh,
            scrollCb: kh,
            viewportResizeCb: Oh,
            inputCb: vh,
            mediaInteractionCb: Zh,
            styleSheetRuleCb: Rh,
            styleDeclarationCb: nh,
            canvasMutationCb: oh,
            fontCb: Wh,
            selectionCb: Th,
            customElementCb: Hh
          } = hh;
          hh.mutationCb = function() {
            bh.mutation && bh.mutation(...arguments), Bh(...arguments)
          }, hh.mousemoveCb = function() {
            bh.mousemove && bh.mousemove(...arguments), xh(...arguments)
          }, hh.mouseInteractionCb = function() {
            bh.mouseInteraction && bh.mouseInteraction(...arguments), Vh(...arguments)
          }, hh.scrollCb = function() {
            bh.scroll && bh.scroll(...arguments), kh(...arguments)
          }, hh.viewportResizeCb = function() {
            bh.viewportResize && bh.viewportResize(...arguments), Oh(...arguments)
          }, hh.inputCb = function() {
            bh.input && bh.input(...arguments), vh(...arguments)
          }, hh.mediaInteractionCb = function() {
            bh.mediaInteaction && bh.mediaInteaction(...arguments), Zh(...arguments)
          }, hh.styleSheetRuleCb = function() {
            bh.styleSheetRule && bh.styleSheetRule(...arguments), Rh(...arguments)
          }, hh.styleDeclarationCb = function() {
            bh.styleDeclaration && bh.styleDeclaration(...arguments), nh(...arguments)
          }, hh.canvasMutationCb = function() {
            bh.canvasMutation && bh.canvasMutation(...arguments), oh(...arguments)
          }, hh.fontCb = function() {
            bh.font && bh.font(...arguments), Wh(...arguments)
          }, hh.selectionCb = function() {
            bh.selection && bh.selection(...arguments), Th(...arguments)
          }, hh.customElementCb = function() {
            bh.customElement && bh.customElement(...arguments), Hh(...arguments)
          }
        }(hh, bh);
        const Oh = [],
          vh = sB((() => {
            try {
              if (kh) try {
                kh.destroy(), kh.reset()
              } finally {
                const hh = qB.indexOf(kh); - 1 !== hh && qB.splice(hh, 1)
              }
              hh.shadowDomManager.resetForDoc(hh.doc), null == Vh || Vh.disconnect()
            } finally {
              ZB(Oh)
            }
          })),
          oh = (hh, bh) => {
            const Bh = sB((() => {
              try {
                return bh()
              } catch (bh) {
                throw UB.add(hh), bh
              }
            }))();
            "function" == typeof Bh && Oh.push(Bh)
          };
        try {
          if (hh.recordDOM && oh("mutation", (() => {
              const bh = cB(hh, hh.doc);
              Vh = bh.observer, kh = bh.buffer
            })), oh("move", (() => function(hh) {
              let {
                mousemoveCb: bh,
                sampling: Bh,
                doc: xh,
                mirror: Vh
              } = hh;
              if (!1 === Bh.mousemove) return () => {};
              const kh = "number" == typeof Bh.mousemove ? Bh.mousemove : 50,
                Oh = "number" == typeof Bh.mousemoveCallback ? Bh.mousemoveCallback : 500;
              let vh, Rh = [];
              const nh = oB(sB((hh => {
                  const Bh = Date.now() - vh;
                  bh(Rh.map((hh => (hh.timeOffset -= Bh, hh))), hh), Rh = [], vh = null
                })), Oh),
                oh = sB(oB(sB((hh => {
                  const bh = zB(hh),
                    {
                      clientX: Bh,
                      clientY: xh
                    } = lB(hh) ? hh.changedTouches[0] : hh;
                  vh || (vh = TB()), Rh.push({
                    x: Bh,
                    y: xh,
                    id: Vh.getId(bh),
                    timeOffset: TB() - vh
                  }), nh("undefined" != typeof DragEvent && hh instanceof DragEvent ? Zh.Drag : hh instanceof MouseEvent ? Zh.MouseMove : Zh.TouchMove)
                })), kh, {
                  trailing: !1
                })),
                Wh = [kB("mousemove", oh, xh), kB("touchmove", oh, xh), kB("drag", oh, xh)];
              return sB((() => {
                Wh.forEach((hh => hh()))
              }))
            }(hh))), oh("mouseInteraction", (() => function(hh) {
              let {
                mouseInteractionCb: bh,
                doc: Bh,
                mirror: Vh,
                blockClass: kh,
                blockSelector: Oh,
                sampling: vh
              } = hh;
              if (!1 === vh.mouseInteraction) return () => {};
              const Zh = !0 === vh.mouseInteraction || void 0 === vh.mouseInteraction ? {} : vh.mouseInteraction,
                oh = [];
              let Wh = null;
              return Object.keys(Rh).filter((hh => Number.isNaN(Number(hh)) && !hh.endsWith("_Departed") && !1 !== Zh[hh])).forEach((hh => {
                let vh = wb(hh);
                const Zh = (hh => Bh => {
                  const vh = zB(Bh);
                  if (KB(vh, kh, Oh, !0)) return;
                  let Zh = null,
                    oh = hh;
                  if ("pointerType" in Bh) {
                    switch (Bh.pointerType) {
                      case "mouse":
                        Zh = nh.Mouse;
                        break;
                      case "touch":
                        Zh = nh.Touch;
                        break;
                      case "pen":
                        Zh = nh.Pen
                    }
                    Zh === nh.Touch && (Rh[hh] === Rh.MouseDown ? oh = "TouchStart" : Rh[hh] === Rh.MouseUp && (oh = "TouchEnd"))
                  } else lB(Bh) && (Zh = nh.Touch);
                  null !== Zh ? (Wh = Zh, (oh.startsWith("Touch") && Zh === nh.Touch || oh.startsWith("Mouse") && Zh === nh.Mouse) && (Zh = null)) : Rh[hh] === Rh.Click && (Zh = Wh, Wh = null);
                  const Th = lB(Bh) ? Bh.changedTouches[0] : Bh;
                  if (!Th) return;
                  const Hh = Vh.getId(vh),
                    {
                      clientX: th,
                      clientY: fh
                    } = Th;
                  sB(bh)(xh({
                    type: Rh[oh],
                    id: Hh,
                    x: th,
                    y: fh
                  }, null !== Zh && {
                    pointerType: Zh
                  }))
                })(hh);
                if (window.PointerEvent) switch (Rh[hh]) {
                  case Rh.MouseDown:
                  case Rh.MouseUp:
                    vh = vh.replace("mouse", "pointer");
                    break;
                  case Rh.TouchStart:
                  case Rh.TouchEnd:
                    return
                }
                oh.push(kB(vh, Zh, Bh))
              })), sB((() => {
                oh.forEach((hh => hh()))
              }))
            }(hh))), oh("scroll", (() => DB(hh))), oh("viewportResize", (() => function(hh, bh) {
              let {
                viewportResizeCb: Bh
              } = hh, {
                win: xh
              } = bh, Vh = -1, kh = -1;
              return kB("resize", sB(oB(sB((() => {
                const hh = tB(),
                  bh = fB();
                Vh === hh && kh === bh || (Bh({
                  width: Number(bh),
                  height: Number(hh)
                }), Vh = hh, kh = bh)
              })), 200)), xh)
            }(hh, {
              win: Bh
            }))), oh("input", (() => function(hh) {
              let {
                inputCb: bh,
                doc: Bh,
                mirror: Vh,
                blockClass: kh,
                blockSelector: Oh,
                ignoreClass: vh,
                ignoreSelector: Zh,
                maskInputOptions: Rh,
                maskInputFn: nh,
                sampling: oh,
                userTriggeredOnInput: Wh
              } = hh;

              function Th(hh) {
                let bh = zB(hh);
                const xh = hh.isTrusted,
                  Vh = Bh.defaultView;
                if (bh && Vh && !(bh instanceof Vh.HTMLElement)) return;
                const oh = bh && bh.tagName;
                if (bh && "OPTION" === oh && (bh = ph.parentElement(bh)), !bh || !oh || 0 > eB.indexOf(oh) || KB(bh, kh, Oh, !0)) return;
                if (bh.classList.contains(vh) || Zh && bh.matches(Zh)) return;
                let Th = bh.value,
                  th = !1;
                const fh = Yb(bh) || "";
                "radio" === fh || "checkbox" === fh ? th = bh.checked : (Rh[oh.toLowerCase()] || Rh[fh]) && (Th = mb({
                  element: bh,
                  maskInputOptions: Rh,
                  tagName: oh,
                  type: fh,
                  value: Th,
                  maskInputFn: nh
                })), Hh(bh, Wh ? {
                  text: Th,
                  isChecked: th,
                  userTriggered: xh
                } : {
                  text: Th,
                  isChecked: th
                });
                const Xh = bh.name;
                "radio" === fh && Xh && th && Bh.querySelectorAll(`input[type="radio"][name="${Xh}"]`).forEach((hh => {
                  if (hh !== bh) {
                    const bh = hh.value;
                    Hh(hh, Wh ? {
                      text: bh,
                      isChecked: !th,
                      userTriggered: !1
                    } : {
                      text: bh,
                      isChecked: !th
                    })
                  }
                }))
              }

              function Hh(hh, Bh) {
                const kh = GB.get(hh);
                if (!kh || kh.text !== Bh.text || kh.isChecked !== Bh.isChecked) {
                  GB.set(hh, Bh);
                  const kh = Vh.getId(hh);
                  sB(bh)(xh(xh({}, Bh), {}, {
                    id: kh
                  }))
                }
              }
              const th = ("last" === oh.input ? ["change"] : ["input", "change"]).map((hh => kB(hh, sB(Th), Bh))),
                fh = Bh.defaultView;
              if (!fh) return () => {
                th.forEach((hh => hh()))
              };
              const Xh = fh.Object.getOwnPropertyDescriptor(fh.HTMLInputElement.prototype, "value");
              return Xh && Xh.set && th.push(...[
                [fh.HTMLInputElement.prototype, "value"],
                [fh.HTMLInputElement.prototype, "checked"],
                [fh.HTMLSelectElement.prototype, "value"],
                [fh.HTMLTextAreaElement.prototype, "value"],
                [fh.HTMLSelectElement.prototype, "selectedIndex"],
                [fh.HTMLOptionElement.prototype, "selected"]
              ].map((hh => WB(hh[0], hh[1], {
                set() {
                  sB(Th)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, fh)))), sB((() => {
                ZB(th)
              }))
            }(hh))), oh("mediaInteraction", (() => function(hh) {
              let {
                mediaInteractionCb: bh,
                blockClass: Bh,
                blockSelector: xh,
                mirror: Vh,
                sampling: kh,
                doc: Oh
              } = hh;
              const vh = sB((hh => oB(sB((kh => {
                  const Oh = zB(kh);
                  if (!Oh || KB(Oh, Bh, xh, !0)) return;
                  const {
                    currentTime: vh,
                    volume: Zh,
                    muted: Rh,
                    playbackRate: nh,
                    loop: oh
                  } = Oh;
                  bh({
                    type: hh,
                    id: Vh.getId(Oh),
                    currentTime: vh,
                    volume: Zh,
                    muted: Rh,
                    playbackRate: nh,
                    loop: oh
                  })
                })), kh.media || 500))),
                Zh = [kB("play", vh(Wh.Play), Oh), kB("pause", vh(Wh.Pause), Oh), kB("seeked", vh(Wh.Seeked), Oh), kB("volumechange", vh(Wh.VolumeChange), Oh), kB("ratechange", vh(Wh.RateChange), Oh)];
              return sB((() => {
                Zh.forEach((hh => hh()))
              }))
            }(hh))), hh.recordDOM) {
            const bh = function(hh) {
              const bh = new Map,
                Bh = new Set;
              let xh = !0;
              const Vh = hh => {
                  if (xh) try {
                    hh()
                  } catch (hh) {}
                },
                kh = hh => {
                  var Bh;
                  const xh = bh.get(hh);
                  if (xh) {
                    for (; null === (Bh = xh[0]) || void 0 === Bh ? void 0 : Bh.ready;) {
                      const hh = xh.shift();
                      (null == hh ? void 0 : hh.emit) && Vh(hh.emit)
                    }
                    0 === xh.length && bh.delete(hh)
                  }
                };
              return {
                queueMutation(hh, Bh) {
                  if (!hh) return void Vh(Bh);
                  const xh = bh.get(hh);
                  xh ? (xh.push({
                    emit: Bh,
                    ready: !0
                  }), kh(hh)) : Vh(Bh)
                },
                queuePendingMutation(Oh, vh, Zh) {
                  if (!xh) return () => {};
                  let Rh = bh.get(Oh);
                  Rh || (Rh = [], bh.set(Oh, Rh));
                  const nh = {
                    emit: vh,
                    ready: !1
                  };
                  Rh.push(nh);
                  let oh, Wh = !1,
                    Th = !1;
                  const Hh = () => {
                    Wh || Th || (Wh = !0, void 0 !== oh && Bh.delete(oh), nh.ready = !0, nh.emit = void 0, kh(Oh))
                  };
                  try {
                    oh = hh.setTimeout(Hh, 5e3), Wh || Th ? hh.clearTimeout(oh) : Bh.add(oh)
                  } catch (hh) {
                    Hh()
                  }
                  return bh => {
                    !Th && xh && (Th = !0, void 0 !== oh && (hh.clearTimeout(oh), Bh.delete(oh)), Wh ? bh && Vh(Zh) : (nh.ready = !0, bh || (nh.emit = void 0), kh(Oh)))
                  }
                },
                reset() {
                  xh = !1, Bh.forEach((bh => hh.clearTimeout(bh))), Bh.clear(), bh.clear()
                }
              }
            }(Bh);
            Oh.push(bh.reset), oh("styleSheet", (() => function(hh, bh) {
              let {
                styleSheetRuleCb: Bh,
                mirror: xh,
                stylesheetManager: Vh
              } = hh, {
                win: kh,
                mutationQueue: Oh
              } = bh;
              if (!kh.CSSStyleSheet || !kh.CSSStyleSheet.prototype) return () => {};
              const vh = kh.CSSStyleSheet.prototype.insertRule;
              kh.CSSStyleSheet.prototype.insertRule = new Proxy(vh, {
                apply: sB(((hh, bh, kh) => {
                  const [vh] = kh, Zh = hh.apply(bh, kh);
                  Vh.onCssomSheetMutation(bh);
                  const {
                    id: Rh,
                    styleId: nh
                  } = PB(bh, xh, Vh.styleMirror);
                  return (Rh && -1 !== Rh || nh && -1 !== nh) && Oh.queueMutation(bh, (() => Bh({
                    id: Rh,
                    styleId: nh,
                    adds: [{
                      rule: vh,
                      index: Zh
                    }]
                  }))), Zh
                }), "host")
              }), kh.CSSStyleSheet.prototype.addRule = function(hh, bh) {
                let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return kh.CSSStyleSheet.prototype.insertRule.apply(this, [`${hh} { ${bh} }`, Bh])
              };
              const Zh = kh.CSSStyleSheet.prototype.deleteRule;
              let Rh, nh;
              kh.CSSStyleSheet.prototype.deleteRule = new Proxy(Zh, {
                apply: sB(((hh, bh, kh) => {
                  const [vh] = kh, Zh = hh.apply(bh, kh);
                  Vh.onCssomSheetMutation(bh);
                  const {
                    id: Rh,
                    styleId: nh
                  } = PB(bh, xh, Vh.styleMirror);
                  return (Rh && -1 !== Rh || nh && -1 !== nh) && Oh.queueMutation(bh, (() => Bh({
                    id: Rh,
                    styleId: nh,
                    removes: [{
                      index: vh
                    }]
                  }))), Zh
                }), "host")
              }), kh.CSSStyleSheet.prototype.removeRule = function(hh) {
                return kh.CSSStyleSheet.prototype.deleteRule.apply(this, [hh])
              }, kh.CSSStyleSheet.prototype.replace && (Rh = kh.CSSStyleSheet.prototype.replace, kh.CSSStyleSheet.prototype.replace = new Proxy(Rh, {
                apply: sB(((hh, bh, kh) => {
                  const [vh] = kh, Zh = hh.apply(bh, kh);
                  try {
                    const hh = null == Zh ? void 0 : Zh.then;
                    if (bh.ownerNode || !Zh || "function" != typeof hh) return Zh;
                    Vh.onCssomSheetMutation(bh);
                    const {
                      id: kh,
                      styleId: Rh
                    } = PB(bh, xh, Vh.styleMirror);
                    if (!(kh && -1 !== kh || Rh && -1 !== Rh)) return Zh;
                    const nh = Oh.queuePendingMutation(bh, (() => Bh({
                      id: kh,
                      styleId: Rh,
                      replace: vh
                    })), (() => {
                      const hh = ob(bh);
                      null !== hh && Bh({
                        id: kh,
                        styleId: Rh,
                        replace: hh
                      })
                    }));
                    try {
                      hh.call(Zh, (() => nh(!0)), (() => nh(!1)))
                    } catch (Bh) {
                      nh(!1)
                    }
                  } catch (Bh) {}
                  return Zh
                }), "host")
              })), kh.CSSStyleSheet.prototype.replaceSync && (nh = kh.CSSStyleSheet.prototype.replaceSync, kh.CSSStyleSheet.prototype.replaceSync = new Proxy(nh, {
                apply: sB(((hh, bh, kh) => {
                  const [vh] = kh, Zh = hh.apply(bh, kh);
                  Vh.onCssomSheetMutation(bh);
                  const {
                    id: Rh,
                    styleId: nh
                  } = PB(bh, xh, Vh.styleMirror);
                  return (Rh && -1 !== Rh || nh && -1 !== nh) && Oh.queueMutation(bh, (() => Bh({
                    id: Rh,
                    styleId: nh,
                    replaceSync: vh
                  }))), Zh
                }), "host")
              }));
              const oh = {};
              EB("CSSGroupingRule") ? oh.CSSGroupingRule = kh.CSSGroupingRule : (EB("CSSMediaRule") && (oh.CSSMediaRule = kh.CSSMediaRule), EB("CSSConditionRule") && (oh.CSSConditionRule = kh.CSSConditionRule), EB("CSSSupportsRule") && (oh.CSSSupportsRule = kh.CSSSupportsRule));
              const Wh = {};
              return Object.entries(oh).forEach((hh => {
                let [bh, kh] = hh;
                Wh[bh] = {
                  insertRule: kh.prototype.insertRule,
                  deleteRule: kh.prototype.deleteRule
                }, kh.prototype.insertRule = new Proxy(Wh[bh].insertRule, {
                  apply: sB(((hh, bh, kh) => {
                    const [vh] = kh, Zh = hh.apply(bh, kh);
                    Vh.onCssomSheetMutation(bh.parentStyleSheet);
                    const {
                      id: Rh,
                      styleId: nh
                    } = PB(bh.parentStyleSheet, xh, Vh.styleMirror);
                    if (bh.parentStyleSheet && (Rh && -1 !== Rh || nh && -1 !== nh)) {
                      const hh = [...yB(bh), Zh];
                      Oh.queueMutation(bh.parentStyleSheet, (() => Bh({
                        id: Rh,
                        styleId: nh,
                        adds: [{
                          rule: vh,
                          index: hh
                        }]
                      })))
                    }
                    return Zh
                  }), "host")
                }), kh.prototype.deleteRule = new Proxy(Wh[bh].deleteRule, {
                  apply: sB(((hh, bh, kh) => {
                    const [vh] = kh, Zh = hh.apply(bh, kh);
                    Vh.onCssomSheetMutation(bh.parentStyleSheet);
                    const {
                      id: Rh,
                      styleId: nh
                    } = PB(bh.parentStyleSheet, xh, Vh.styleMirror);
                    if (bh.parentStyleSheet && (Rh && -1 !== Rh || nh && -1 !== nh)) {
                      const hh = [...yB(bh), vh];
                      Oh.queueMutation(bh.parentStyleSheet, (() => Bh({
                        id: Rh,
                        styleId: nh,
                        removes: [{
                          index: hh
                        }]
                      })))
                    }
                    return Zh
                  }), "host")
                })
              })), sB((() => {
                kh.CSSStyleSheet.prototype.insertRule = vh, kh.CSSStyleSheet.prototype.deleteRule = Zh, Rh && (kh.CSSStyleSheet.prototype.replace = Rh), nh && (kh.CSSStyleSheet.prototype.replaceSync = nh), Object.entries(oh).forEach((hh => {
                  let [bh, Bh] = hh;
                  Bh.prototype.insertRule = Wh[bh].insertRule, Bh.prototype.deleteRule = Wh[bh].deleteRule
                }))
              }))
            }(hh, {
              win: Bh,
              mutationQueue: bh
            }))), oh("adoptedStyleSheet", (() => rB(hh, hh.doc))), oh("styleDeclaration", (() => function(hh, bh) {
              let {
                styleDeclarationCb: Bh,
                mirror: xh,
                ignoreCSSAttributes: Vh,
                stylesheetManager: kh
              } = hh, {
                win: Oh,
                mutationQueue: vh
              } = bh;
              const Zh = Oh.CSSStyleDeclaration.prototype.setProperty;
              Oh.CSSStyleDeclaration.prototype.setProperty = new Proxy(Zh, {
                apply: sB(((hh, bh, Oh) => {
                  var Zh;
                  const [Rh, nh, oh] = Oh, Wh = hh.apply(bh, Oh);
                  if (Vh.has(Rh)) return Wh;
                  const Th = null === (Zh = bh.parentRule) || void 0 === Zh ? void 0 : Zh.parentStyleSheet;
                  kh.onCssomSheetMutation(Th);
                  const {
                    id: Hh,
                    styleId: th
                  } = PB(Th, xh, kh.styleMirror);
                  if (Hh && -1 !== Hh || th && -1 !== th) {
                    const hh = yB(bh.parentRule);
                    vh.queueMutation(Th, (() => Bh({
                      id: Hh,
                      styleId: th,
                      set: {
                        property: Rh,
                        value: nh,
                        priority: oh
                      },
                      index: hh
                    })))
                  }
                  return Wh
                }), "host")
              });
              const Rh = Oh.CSSStyleDeclaration.prototype.removeProperty;
              return Oh.CSSStyleDeclaration.prototype.removeProperty = new Proxy(Rh, {
                apply: sB(((hh, bh, Oh) => {
                  var Zh;
                  const [Rh] = Oh, nh = hh.apply(bh, Oh);
                  if (Vh.has(Rh)) return nh;
                  const oh = null === (Zh = bh.parentRule) || void 0 === Zh ? void 0 : Zh.parentStyleSheet;
                  kh.onCssomSheetMutation(oh);
                  const {
                    id: Wh,
                    styleId: Th
                  } = PB(oh, xh, kh.styleMirror);
                  if (Wh && -1 !== Wh || Th && -1 !== Th) {
                    const hh = yB(bh.parentRule);
                    vh.queueMutation(oh, (() => Bh({
                      id: Wh,
                      styleId: Th,
                      remove: {
                        property: Rh
                      },
                      index: hh
                    })))
                  }
                  return nh
                }), "host")
              }), sB((() => {
                Oh.CSSStyleDeclaration.prototype.setProperty = Zh, Oh.CSSStyleDeclaration.prototype.removeProperty = Rh
              }))
            }(hh, {
              win: Bh,
              mutationQueue: bh
            }))), hh.collectFonts && oh("font", (() => function(hh) {
              let {
                fontCb: bh,
                doc: Bh
              } = hh;
              const xh = Bh.defaultView;
              if (!xh) return () => {};
              const Vh = [],
                kh = new WeakMap,
                Oh = xh.FontFace;
              xh.FontFace = function(hh, bh, Bh) {
                const xh = new Oh(hh, bh, Bh);
                return kh.set(xh, {
                  family: hh,
                  buffer: "string" != typeof bh,
                  descriptors: Bh,
                  fontSource: "string" == typeof bh ? bh : JSON.stringify(Array.from(new Uint8Array(bh)))
                }), xh
              };
              const vh = Lh(Bh.fonts, "add", (function(hh) {
                return function(Bh) {
                  return setTimeout(sB((() => {
                    const hh = kh.get(Bh);
                    hh && (bh(hh), kh.delete(Bh))
                  })), 0), hh.apply(this, [Bh])
                }
              }));
              return Vh.push((() => {
                xh.FontFace = Oh
              })), Vh.push(vh), sB((() => {
                Vh.forEach((hh => hh()))
              }))
            }(hh)))
          }
          oh("selection", (() => function(hh) {
            const {
              doc: bh,
              mirror: Bh,
              blockClass: xh,
              blockSelector: Vh,
              selectionCb: kh
            } = hh;
            let Oh = !0;
            const vh = sB((() => {
              const hh = bh.getSelection();
              if (!hh || Oh && (null == hh ? void 0 : hh.isCollapsed)) return;
              Oh = hh.isCollapsed || !1;
              const vh = [],
                Zh = hh.rangeCount || 0;
              for (let bh = 0; Zh > bh; bh++) {
                const {
                  startContainer: kh,
                  startOffset: Oh,
                  endContainer: Zh,
                  endOffset: Rh
                } = hh.getRangeAt(bh);
                KB(kh, xh, Vh, !0) || KB(Zh, xh, Vh, !0) || vh.push({
                  start: Bh.getId(kh),
                  startOffset: Oh,
                  end: Bh.getId(Zh),
                  endOffset: Rh
                })
              }
              kh({
                eW: vh
              })
            }));
            return vh(), kB("selectionchange", vh)
          }(hh))), oh("customElement", (() => function(hh) {
            let {
              doc: bh,
              customElementCb: Bh
            } = hh;
            const xh = bh.defaultView;
            return xh && xh.customElements ? Lh(xh.customElements, "define", (function(hh) {
              return function(bh, xh, Vh) {
                try {
                  Bh({
                    define: {
                      name: bh
                    }
                  })
                } catch (hh) {
                  console.warn(`Custom element callback failed for ${bh}`)
                }
                return hh.apply(this, [bh, xh, Vh])
              }
            })) : () => {}
          }(hh)));
          for (const bh of hh.plugins) oh(`plugin:${bh.name}`, (() => bh.observer(bh.callback, Bh, bh.options)))
        } catch (hh) {
          try {
            vh()
          } catch (hh) {}
          throw hh
        }
        return vh
      }

      function MB(hh) {
        return void 0 !== window[hh]
      }

      function EB(hh) {
        return Boolean(void 0 !== window[hh] && window[hh].prototype && "insertRule" in window[hh].prototype && "deleteRule" in window[hh].prototype)
      }
      var uB = class {
          constructor(hh) {
            Vb(this, "generateIdFn", void 0), Vb(this, "iframeRemoteIdToLocalIdMap", new WeakMap), Vb(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = hh
          }
          getId(hh, bh, Bh, xh) {
            if (0 > bh) return bh;
            const Vh = Bh || this.getRemoteIdToLocalIdMap(hh),
              kh = xh || this.getLocalIdToRemoteIdMap(hh);
            let Oh = Vh.get(bh);
            return void 0 === Oh && (Oh = this.generateIdFn(), Vh.set(bh, Oh), kh.set(Oh, bh)), Oh
          }
          getIds(hh, bh) {
            const Bh = this.getRemoteIdToLocalIdMap(hh),
              xh = this.getLocalIdToRemoteIdMap(hh);
            return bh.map((bh => this.getId(hh, bh, Bh, xh)))
          }
          getRemoteId(hh, bh, Bh) {
            var xh;
            return "number" != typeof bh || 0 > bh ? bh : null !== (xh = (Bh || this.getLocalIdToRemoteIdMap(hh)).get(bh)) && void 0 !== xh ? xh : -1
          }
          getRemoteIds(hh, bh) {
            const Bh = this.getLocalIdToRemoteIdMap(hh);
            return bh.map((bh => this.getRemoteId(hh, bh, Bh)))
          }
          reset(hh) {
            if (!hh) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(hh), this.iframeLocalIdToRemoteIdMap.delete(hh)
          }
          getRemoteIdToLocalIdMap(hh) {
            let bh = this.iframeRemoteIdToLocalIdMap.get(hh);
            return bh || (bh = new Map, this.iframeRemoteIdToLocalIdMap.set(hh, bh)), bh
          }
          getLocalIdToRemoteIdMap(hh) {
            let bh = this.iframeLocalIdToRemoteIdMap.get(hh);
            return bh || (bh = new Map, this.iframeLocalIdToRemoteIdMap.set(hh, bh)), bh
          }
        },
        hx = class {
          constructor(hh) {
            Vb(this, "iframes", new WeakMap), Vb(this, "crossOriginIframeMap", new WeakMap), Vb(this, "crossOriginIframeMirror", new uB(Fb)), Vb(this, "crossOriginIframeStyleMirror", void 0), Vb(this, "crossOriginIframeRootIdMap", new WeakMap), Vb(this, "mirror", void 0), Vb(this, "mutationCb", void 0), Vb(this, "wrappedEmit", void 0), Vb(this, "loadListener", void 0), Vb(this, "pageHideListener", void 0), Vb(this, "stylesheetManager", void 0), Vb(this, "recordCrossOriginIframes", void 0), Vb(this, "messageHandler", void 0), Vb(this, "nestedIframeListeners", new Map), Vb(this, "attachedWindows", new WeakMap), Vb(this, "attachedDocuments", new WeakMap), Vb(this, "attachedIframes", new Map), Vb(this, "loadListenerDisposers", new WeakMap), Vb(this, "iframeElementsById", new Map), Vb(this, "pageHideHandlers", new WeakMap), this.mutationCb = hh.mutationCb, this.wrappedEmit = hh.wrappedEmit, this.stylesheetManager = hh.stylesheetManager, this.recordCrossOriginIframes = hh.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new uB(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = hh.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(hh) {
            this.iframes.set(hh, !0), hh.contentWindow && this.crossOriginIframeMap.set(hh.contentWindow, hh)
          }
          registerLoadListenerDisposer(hh, bh) {
            let Bh = this.loadListenerDisposers.get(hh);
            Bh || (Bh = new Set, this.loadListenerDisposers.set(hh, Bh)), Bh.add(bh);
            const xh = this.mirror.getId(hh); - 1 !== xh && this.iframeElementsById.set(xh, hh)
          }
          getIframeElementById(hh) {
            var bh, Bh, xh;
            return null !== (bh = null !== (Bh = null === (xh = this.attachedIframes.get(hh)) || void 0 === xh ? void 0 : xh.element) && void 0 !== Bh ? Bh : this.iframeElementsById.get(hh)) && void 0 !== bh ? bh : null
          }
          forgetIframeId(hh) {
            this.attachedIframes.delete(hh), this.iframeElementsById.delete(hh)
          }
          disposeLoadListeners(hh) {
            const bh = this.loadListenerDisposers.get(hh);
            bh && (bh.forEach((hh => vB(hh))), this.loadListenerDisposers.delete(hh))
          }
          removePageHideListener(hh) {
            const bh = this.pageHideHandlers.get(hh);
            bh && (bh.forEach((hh => {
              let {
                win: bh,
                handler: Bh
              } = hh;
              OB(bh, "pagehide", Bh)
            })), this.pageHideHandlers.delete(hh))
          }
          addLoadListener(hh) {
            this.loadListener = hh
          }
          addPageHideListener(hh) {
            this.pageHideListener = hh
          }
          removeLoadListener() {
            this.loadListener = void 0
          }
          trackIframeContent(hh, bh) {
            const Bh = this.mirror.getId(hh);
            return this.attachedIframes.set(Bh, {
              element: hh,
              content: bh
            }), Bh
          }
          attachIframe(hh, bh) {
            var Bh;
            const xh = this.trackIframeContent(hh, bh);
            if (hh.contentDocument) {
              let bh = this.attachedDocuments.get(hh);
              bh || (bh = new Set, this.attachedDocuments.set(hh, bh)), bh.add(hh.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: xh,
                nextId: null,
                node: bh
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const Vh = hh.contentWindow;
            if (this.recordCrossOriginIframes && Vh && !this.nestedIframeListeners.has(Vh)) {
              const bh = this.handleMessage.bind(this);
              vB((() => {
                Vh.addEventListener("message", bh), this.nestedIframeListeners.set(Vh, bh);
                let Bh = this.attachedWindows.get(hh);
                Bh || (Bh = new Set, this.attachedWindows.set(hh, Bh)), Bh.add(Vh)
              }))
            }
            vB((() => {
              const bh = hh.contentWindow;
              if (!bh) return;
              let Bh = this.pageHideHandlers.get(hh);
              if (Bh)
                for (const hh of Bh)
                  if (hh.win === bh) return;
              const xh = () => {
                var bh;
                null === (bh = this.pageHideListener) || void 0 === bh || bh.call(this, hh), hh.contentDocument && this.mirror.removeNodeFromMap(hh.contentDocument)
              };
              bh.addEventListener("pagehide", xh), Bh || (Bh = new Set, this.pageHideHandlers.set(hh, Bh)), Bh.add({
                win: bh,
                handler: xh
              })
            })), null === (Bh = this.loadListener) || void 0 === Bh || Bh.call(this, hh), hh.contentDocument && hh.contentDocument.adoptedStyleSheets && hh.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(hh.contentDocument.adoptedStyleSheets, this.mirror.getId(hh.contentDocument))
          }
          handleMessage(hh) {
            const bh = hh;
            if ("rrweb" !== bh.data.type || bh.origin !== bh.data.origin) return;
            if (!hh.source) return;
            const Bh = this.crossOriginIframeMap.get(hh.source);
            if (!Bh) return;
            const xh = this.transformCrossOriginEvent(Bh, bh.data.event);
            xh && this.wrappedEmit(xh, bh.data.isCheckout)
          }
          transformCrossOriginEvent(hh, bh) {
            switch (bh.type) {
              case vh.FullSnapshot: {
                this.crossOriginIframeMirror.reset(hh), this.crossOriginIframeStyleMirror.reset(hh), this.replaceIdOnNode(bh.data.node, hh);
                const Bh = bh.data.node.id;
                return this.crossOriginIframeRootIdMap.set(hh, Bh), this.patchRootIdOnNode(bh.data.node, Bh), this.trackIframeContent(hh, bh.data.node), {
                  timestamp: bh.timestamp,
                  type: vh.IncrementalSnapshot,
                  data: {
                    source: Zh.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(hh),
                      nextId: null,
                      node: bh.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case vh.Meta:
              case vh.Load:
              case vh.DomContentLoaded:
                return !1;
              case vh.Plugin:
                return bh;
              case vh.Custom:
                return this.replaceIds(bh.data.payload, hh, ["id", "parentId", "previousId", "nextId"]), bh;
              case vh.IncrementalSnapshot:
                switch (bh.data.source) {
                  case Zh.Mutation:
                    return bh.data.adds.forEach((bh => {
                      this.replaceIds(bh, hh, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(bh.node, hh);
                      const Bh = this.crossOriginIframeRootIdMap.get(hh);
                      Bh && this.patchRootIdOnNode(bh.node, Bh)
                    })), bh.data.removes.forEach((bh => {
                      this.replaceIds(bh, hh, ["parentId", "id"])
                    })), bh.data.attributes.forEach((bh => {
                      this.replaceIds(bh, hh, ["id"])
                    })), bh.data.texts.forEach((bh => {
                      this.replaceIds(bh, hh, ["id"])
                    })), bh;
                  case Zh.Drag:
                  case Zh.TouchMove:
                  case Zh.MouseMove:
                    return bh.data.positions.forEach((bh => {
                      this.replaceIds(bh, hh, ["id"])
                    })), bh;
                  case Zh.ViewportResize:
                    return !1;
                  case Zh.MediaInteraction:
                  case Zh.MouseInteraction:
                  case Zh.Scroll:
                  case Zh.CanvasMutation:
                  case Zh.Input:
                    return this.replaceIds(bh.data, hh, ["id"]), bh;
                  case Zh.StyleSheetRule:
                  case Zh.StyleDeclaration:
                    return this.replaceIds(bh.data, hh, ["id"]), this.replaceStyleIds(bh.data, hh, ["styleId"]), bh;
                  case Zh.Font:
                    return bh;
                  case Zh.Selection:
                    return bh.data.eW.forEach((bh => {
                      this.replaceIds(bh, hh, ["start", "end"])
                    })), bh;
                  case Zh.AdoptedStyleSheet:
                    var Bh;
                    return this.replaceIds(bh.data, hh, ["id"]), this.replaceStyleIds(bh.data, hh, ["styleIds"]), null === (Bh = bh.data.styles) || void 0 === Bh || Bh.forEach((bh => {
                      this.replaceStyleIds(bh, hh, ["styleId"])
                    })), bh
                }
            }
            return !1
          }
          replace(hh, bh, Bh, xh) {
            for (const Vh of xh)(Array.isArray(bh[Vh]) || "number" == typeof bh[Vh]) && (bh[Vh] = Array.isArray(bh[Vh]) ? hh.getIds(Bh, bh[Vh]) : hh.getId(Bh, bh[Vh]));
            return bh
          }
          replaceIds(hh, bh, Bh) {
            return this.replace(this.crossOriginIframeMirror, hh, bh, Bh)
          }
          replaceStyleIds(hh, bh, Bh) {
            return this.replace(this.crossOriginIframeStyleMirror, hh, bh, Bh)
          }
          replaceIdOnNode(hh, bh) {
            this.replaceIds(hh, bh, ["id", "rootId"]), "childNodes" in hh && hh.childNodes.forEach((hh => {
              this.replaceIdOnNode(hh, bh)
            }))
          }
          patchRootIdOnNode(hh, bh) {
            hh.type === Th.Document || hh.rootId || (hh.rootId = bh), "childNodes" in hh && hh.childNodes.forEach((hh => {
              this.patchRootIdOnNode(hh, bh)
            }))
          }
          removeIframeById(hh) {
            const bh = this.attachedIframes.get(hh),
              Bh = (null == bh ? void 0 : bh.element) || this.iframeElementsById.get(hh) || this.mirror.getNode(hh);
            if (this.iframeElementsById.delete(hh), Bh) {
              const hh = Bh.contentWindow,
                bh = this.attachedWindows.get(Bh);
              bh && (bh.forEach((hh => {
                const bh = this.nestedIframeListeners.get(hh);
                bh && (OB(hh, "message", bh), this.nestedIframeListeners.delete(hh)), this.crossOriginIframeMap.delete(hh)
              })), this.attachedWindows.delete(Bh)), hh && this.nestedIframeListeners.has(hh) && (OB(hh, "message", this.nestedIframeListeners.get(hh)), this.nestedIframeListeners.delete(hh)), hh && this.crossOriginIframeMap.delete(hh), this.iframes.delete(Bh), this.disposeLoadListeners(Bh), this.removePageHideListener(Bh);
              const xh = this.attachedDocuments.get(Bh);
              xh && (xh.forEach((hh => {
                vB((() => this.mirror.removeNodeFromMap(hh)))
              })), vB((() => jB(Bh, xh))), this.attachedDocuments.delete(Bh))
            }
            bh && this.attachedIframes.delete(hh)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const hh = [];
            this.attachedIframes.forEach(((bh, Bh) => {
              this.mirror.has(Bh) || hh.push(Bh)
            })), hh.forEach((hh => this.removeIframeById(hh)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((hh, bh) => {
              let {
                content: Bh
              } = hh;
              this.mirror.has(bh) ? this.mutationCb({
                adds: [{
                  parentId: bh,
                  nextId: null,
                  node: Bh
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(bh)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && OB(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((hh, bh) => {
              OB(bh, "message", hh)
            })), this.nestedIframeListeners.clear();
            const hh = new Set;
            this.iframeElementsById.forEach((bh => hh.add(bh))), this.attachedIframes.forEach((bh => {
              let {
                element: Bh
              } = bh;
              return hh.add(Bh)
            })), hh.forEach((hh => {
              this.disposeLoadListeners(hh), this.removePageHideListener(hh)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        bx = class {
          constructor(hh) {
            Vb(this, "shadowDoms", new WeakSet), Vb(this, "mutationCb", void 0), Vb(this, "scrollCb", void 0), Vb(this, "bypassOptions", void 0), Vb(this, "mirror", void 0), Vb(this, "restoreHandlers", []), this.mutationCb = hh.mutationCb, this.scrollCb = hh.scrollCb, this.bypassOptions = hh.bypassOptions, this.mirror = hh.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(hh, bh) {
            var Bh, Vh;
            if (!vb(hh)) return;
            if (this.shadowDoms.has(hh)) return;
            this.shadowDoms.add(hh);
            const kh = null !== (Bh = null === (Vh = ph.host(hh)) || void 0 === Vh ? void 0 : Vh.ownerDocument) && void 0 !== Bh ? Bh : bh,
              {
                observer: Oh,
                buffer: vh
              } = cB(xh(xh({}, this.bypassOptions), {}, {
                doc: kh,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), hh);
            this.restoreHandlers.push({
              doc: kh,
              handler() {
                Oh.disconnect(), vh.destroy(), vh.releaseCanvasManager();
                const hh = qB.indexOf(vh); - 1 !== hh && qB.splice(hh, 1)
              }
            }), this.restoreHandlers.push({
              doc: kh,
              handler: DB(xh(xh({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: hh,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              hh.adoptedStyleSheets && hh.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(hh.adoptedStyleSheets, this.mirror.getId(ph.host(hh))), this.restoreHandlers.push({
                doc: kh,
                handler: rB({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, hh)
              })
            }), 0)
          }
          observeAttachShadow(hh) {
            vB((() => {
              const bh = hh.contentWindow,
                Bh = hh.contentDocument;
              bh && Bh && this.patchAttachShadow(bh.Element, Bh)
            }))
          }
          patchAttachShadow(hh, bh) {
            const Bh = this;
            this.restoreHandlers.push({
              doc: bh,
              handler: Lh(hh.prototype, "attachShadow", (function(hh) {
                return function(xh) {
                  const Vh = hh.call(this, xh),
                    kh = ph.shadowRoot(this);
                  return kh && pB(this) && Bh.addShadowRoot(kh, bh), Vh
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((hh => {
              let {
                handler: bh
              } = hh;
              try {
                bh()
              } catch (bh) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(hh) {
            const bh = [];
            for (const Bh of this.restoreHandlers)
              if (Bh.doc === hh) try {
                Bh.handler()
              } catch (hh) {} else bh.push(Bh);
            this.restoreHandlers = bh
          }
        },
        Bx = "skip-frame";

      function xx(hh) {
        if ("object" != typeof hh || null === hh) return !1;
        const {
          x: bh,
          y: Bh,
          width: xh,
          height: Vh
        } = hh;
        return Number.isFinite(bh) && Number.isFinite(Bh) && Number.isFinite(xh) && Number.isFinite(Vh) && xh >= 0 && Vh >= 0
      }
      for (var Vx = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", kx = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), Ox = 0; 64 > Ox; Ox++) kx[Vx.charCodeAt(Ox)] = Ox;
      var vx = function(hh) {
          var bh, Bh = new Uint8Array(hh),
            xh = Bh.length,
            Vh = "";
          for (bh = 0; xh > bh; bh += 3) Vh += Vx[Bh[bh] >> 2], Vh += Vx[(3 & Bh[bh]) << 4 | Bh[bh + 1] >> 4], Vh += Vx[(15 & Bh[bh + 1]) << 2 | Bh[bh + 2] >> 6], Vh += Vx[63 & Bh[bh + 2]];
          return xh % 3 == 2 ? Vh = Vh.substring(0, Vh.length - 1) + "=" : xh % 3 == 1 && (Vh = Vh.substring(0, Vh.length - 2) + "=="), Vh
        },
        Zx = !1,
        Rx = new Map,
        nx = (hh, bh, Bh) => {
          if (!hh || !Tx(hh, bh) && "object" != typeof hh) return;
          const xh = function(hh, bh) {
            let Bh = Rx.get(hh);
            return Bh || (Bh = new Map, Rx.set(hh, Bh)), Bh.has(bh) || Bh.set(bh, []), Bh.get(bh)
          }(Bh, hh.constructor.name);
          let Vh = xh.indexOf(hh);
          return -1 === Vh && (Vh = xh.length, xh.push(hh)), Vh
        };

      function ox(hh, bh, Bh, xh) {
        if (hh instanceof Array) return hh.map((hh => ox(hh, bh, Bh, xh)));
        if (null === hh) return hh;
        if (hh instanceof Float32Array || hh instanceof Float64Array || hh instanceof Int32Array || hh instanceof Uint32Array || hh instanceof Uint8Array || hh instanceof Uint16Array || hh instanceof Int16Array || hh instanceof Int8Array || hh instanceof Uint8ClampedArray) return {
          rr_type: hh.constructor.name,
          args: [Object.values(hh)]
        };
        if (hh instanceof ArrayBuffer) return {
          rr_type: hh.constructor.name,
          base64: vx(hh)
        };
        if (hh instanceof DataView) return {
          rr_type: hh.constructor.name,
          args: [ox(hh.buffer, bh, Bh, xh), hh.byteOffset, hh.byteLength]
        };
        if (hh instanceof HTMLImageElement) {
          const bh = hh.constructor.name,
            {
              src: Bh
            } = hh;
          return {
            rr_type: bh,
            src: Bh
          }
        }
        if (hh instanceof HTMLCanvasElement) {
          const bh = "HTMLImageElement";
          let Bh;
          try {
            Bh = hh.toDataURL(xh.type, xh.quality)
          } catch (hh) {
            throw function(hh) {
              "SecurityError" === (null == hh ? void 0 : hh.name) ? Zx || (Zx = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", hh)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", hh)
            }(hh), hh
          }
          return {
            rr_type: bh,
            src: Bh
          }
        }
        return hh instanceof ImageData ? {
          rr_type: hh.constructor.name,
          args: [ox(hh.data, bh, Bh, xh), hh.width, hh.height]
        } : Tx(hh, bh) || "object" == typeof hh ? {
          rr_type: hh.constructor.name,
          index: nx(hh, bh, Bh)
        } : hh
      }
      var Wx = (hh, bh, Bh, xh) => hh.map((hh => ox(hh, bh, Bh, xh))),
        Tx = (hh, bh) => {
          const Bh = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((hh => "function" == typeof bh[hh]));
          return Boolean(Bh.find((Bh => hh instanceof bh[Bh])))
        },
        Hx = ["webgl", "webgl2"];

      function tx(hh) {
        return "nodeType" in hh
      }

      function fx(hh, bh, Bh, Vh) {
        const kh = [];
        try {
          if (Vh) {
            const Vh = function(hh, bh, Bh) {
              const Vh = hh.GPUCanvasContext;
              if ((null == Vh ? void 0 : Vh.prototype) && "function" == typeof Vh.prototype.configure) return Lh(Vh.prototype, "configure", (function(Vh) {
                return function(kh) {
                  const Oh = function(hh) {
                    const {
                      canvas: bh
                    } = hh;
                    return bh && "object" == typeof bh ? bh : null
                  }(this);
                  if (!Oh || tx(Oh) && KB(Oh, bh, Bh, !0)) return Vh.call(this, kh);
                  tx(Oh) && !("__context" in Oh) && (Oh.__context = "webgpu");
                  const vh = function(hh) {
                    const bh = hh.GPUTextureUsage;
                    return bh ? bh.COPY_SRC | bh.RENDER_ATTACHMENT : null
                  }(hh);
                  return Vh.call(this, null !== vh && kh ? xh(xh({}, kh), {}, {
                    usage: "number" == typeof kh.usage ? kh.usage | vh : vh
                  }) : kh)
                }
              }))
            }(hh, bh, Bh);
            Vh && kh.push(Vh)
          }
          const Oh = Lh(hh.HTMLCanvasElement.prototype, "getContext", (function(hh) {
            return function(xh) {
              const kh = function(hh) {
                return "experimental-webgl" === hh ? "webgl" : hh
              }(xh);
              for (var Oh = arguments.length, vh = new Array(Oh > 1 ? Oh - 1 : 0), Zh = 1; Zh < Oh; Zh++) vh[Zh - 1] = arguments[Zh];
              if (!KB(this, bh, Bh, !0) && ("__context" in this || (this.__context = kh), Vh && Hx.includes(kh)))
                if (vh[0] && "object" == typeof vh[0]) {
                  const hh = vh[0];
                  hh.preserveDrawingBuffer || (hh.preserveDrawingBuffer = !0)
                } else vh.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return hh.apply(this, [xh, ...vh])
            }
          }));
          kh.push(Oh)
        } catch (hh) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          kh.forEach((hh => hh()))
        }
      }

      function Xx(hh, bh, Bh, xh, Vh, kh, Oh) {
        const vh = [],
          Zh = Object.getOwnPropertyNames(hh);
        for (const Rh of Zh)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(Rh)) try {
            if ("function" != typeof hh[Rh]) continue;
            const Zh = Lh(hh, Rh, (function(hh) {
              return function() {
                for (var vh = arguments.length, Zh = new Array(vh), nh = 0; nh < vh; nh++) Zh[nh] = arguments[nh];
                const oh = hh.apply(this, Zh);
                if (nx(oh, kh, this), this.canvas && "tagName" in this.canvas && !KB(this.canvas, xh, Vh, !0)) {
                  let xh;
                  try {
                    xh = Wx(Zh, kh, this, Oh)
                  } catch (hh) {}
                  xh && Bh(this.canvas, {
                    type: bh,
                    property: Rh,
                    args: xh
                  })
                }
                return oh
              }
            }));
            vh.push(Zh)
          } catch (kh) {
            const Oh = WB(hh, Rh, {
              set(hh) {
                this.canvas && "tagName" in this.canvas && !KB(this.canvas, xh, Vh, !0) && Bh(this.canvas, {
                  type: bh,
                  property: Rh,
                  args: [hh],
                  setter: !0
                })
              }
            });
            vh.push(Oh)
          }
        return vh
      }
      var Kx = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        mx = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", Kx], {
          type: "text/javascript;charset=utf-8"
        });

      function wx(hh) {
        let bh;
        try {
          if (bh = mx && (self.URL || self.webkitURL).createObjectURL(mx), !bh) throw "";
          const Bh = new Worker(bh, {
            name: null == hh ? void 0 : hh.name
          });
          return Bh.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(bh)
          })), Bh
        } catch (bh) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(Kx), {
            name: null == hh ? void 0 : hh.name
          })
        }
      }
      var lx = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function Cx(hh) {
        for (var bh = arguments.length, Bh = new Array(bh > 1 ? bh - 1 : 0), xh = 1; xh < bh; xh++) Bh[xh - 1] = arguments[xh];
        console.warn(`[replay] canvas capture: ${hh}`, ...Bh)
      }
      var ix, Yx, Qx, Lx = class {
          onFullSnapshot() {
            var hh;
            null === (hh = this.resetFrameDedup) || void 0 === hh || hh.call(this)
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
          constructor(hh) {
            Vb(this, "pendingCanvasMutations", new Map), Vb(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), Vb(this, "mirror", void 0), Vb(this, "mutationCb", void 0), Vb(this, "resetObservers", void 0), Vb(this, "frozen", !1), Vb(this, "locked", !1), Vb(this, "rafIdTimestamp", null), Vb(this, "rafIdFlush", null), Vb(this, "refCount", 0), Vb(this, "torndown", !1), Vb(this, "resetFrameDedup", null), Vb(this, "processMutation", ((hh, bh) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(hh) || this.pendingCanvasMutations.set(hh, []), this.pendingCanvasMutations.get(hh).push(bh)
            }));
            const {
              sampling: bh = "all",
              win: Bh,
              blockClass: xh,
              blockSelector: Vh,
              recordCanvas: kh,
              dataURLOptions: Oh,
              resolutionScale: vh,
              canvasMasking: Zh
            } = hh;
            this.mutationCb = hh.mutationCb, this.mirror = hh.mirror, kh && "all" === bh && this.initCanvasMutationObserver(Bh, xh, Vh, Oh), kh && "number" == typeof bh && this.initCanvasFPSObserver(bh, Bh, xh, Vh, {
              dataURLOptions: Oh,
              resolutionScale: vh,
              canvasMasking: Zh
            })
          }
          initCanvasFPSObserver(hh, bh, Bh, xh, Vh) {
            var Oh = this;
            if (!("OffscreenCanvas" in bh)) return void Cx("disabled because this browser does not support OffscreenCanvas");
            const vh = "number" == typeof Vh.resolutionScale && Number.isFinite(Vh.resolutionScale) ? Math.min(1, Math.max(.1, Vh.resolutionScale)) : 1,
              Zh = fx(bh, Bh, xh, !0),
              Rh = new Map;
            let nh;
            try {
              nh = new wx
            } catch (hh) {
              return Cx(`disabled because the encode worker did not start. ${lx}`, hh), void Zh()
            }
            let Wh = !1;
            nh.onerror = hh => {
              var bh;
              Wh = !0, Cx(`stopped because the encode worker failed. ${lx}`, hh), cancelAnimationFrame(fh), null === (bh = nh.terminate) || void 0 === bh || bh.call(nh), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              nh.postMessage({
                resetFrameDedup: !0
              })
            }, nh.onmessage = hh => {
              const {
                id: bh
              } = hh.data;
              if (Rh.set(bh, !1), !("base64" in hh.data)) return;
              const {
                base64: Bh,
                type: xh,
                displayWidth: Vh,
                displayHeight: kh
              } = hh.data;
              this.mutationCb({
                id: bh,
                type: oh["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, Vh, kh]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: Bh
                      }],
                      type: xh
                    }]
                  }, 0, 0, Vh, kh]
                }],
                displayWidth: Vh,
                displayHeight: kh
              })
            };
            let Th = !1,
              Hh = !1;
            const th = 1e3 / hh;
            let fh, Xh = 0;
            const Kh = hh => {
              var Zh;
              Wh || (Xh && th > hh - Xh || (Xh = hh, (() => {
                const hh = [],
                  Vh = bh => {
                    try {
                      bh.querySelectorAll("canvas").forEach((bh => {
                        KB(bh, Bh, xh, !0) || hh.push(bh)
                      })), bh.querySelectorAll("*").forEach((hh => {
                        hh.shadowRoot && Vh(hh.shadowRoot)
                      }))
                    } catch (hh) {}
                  };
                return Vh(bh.document), hh
              })().forEach((Zh = kh((function*(hh) {
                const bh = Oh.mirror.getId(hh);
                if (-1 !== bh && !Rh.get(bh) && 0 !== hh.width && 0 !== hh.height) {
                  Rh.set(bh, !0);
                  try {
                    if (["webgl", "webgl2"].includes(hh.__context)) {
                      var Bh, xh;
                      const Vh = hh.getContext(hh.__context);
                      if (null == Vh || null === (Bh = Vh.isContextLost) || void 0 === Bh ? void 0 : Bh.call(Vh)) return void Rh.set(bh, !1);
                      !1 === (null == Vh || null === (xh = Vh.getContextAttributes()) || void 0 === xh ? void 0 : xh.preserveDrawingBuffer) && Vh.clear(Vh.COLOR_BUFFER_BIT)
                    }
                    const kh = hh.clientWidth || hh.width,
                      Oh = hh.clientHeight || hh.height,
                      Zh = Math.max(1, Math.round(kh * vh)),
                      oh = Math.max(1, Math.round(Oh * vh)),
                      Wh = function(hh, bh, Bh, xh, Vh, kh) {
                        if (!hh || "function" != typeof hh.regionsFn) return;
                        let Oh;
                        try {
                          Oh = hh.regionsFn(bh)
                        } catch (hh) {
                          return Bx
                        }
                        if (void 0 === Oh) return;
                        if (!Array.isArray(Oh) || !Oh.every(xx)) return Bx;
                        const vh = Bh / Vh,
                          Zh = xh / kh;
                        return Oh.filter((hh => hh.width > 0 && hh.height > 0)).map((hh => {
                          const bh = Math.floor(hh.x * vh),
                            Bh = Math.floor(hh.y * Zh);
                          return {
                            x: bh,
                            y: Bh,
                            width: Math.ceil((hh.x + hh.width) * vh) - bh,
                            height: Math.ceil((hh.y + hh.height) * Zh) - Bh
                          }
                        }))
                      }(Vh.canvasMasking, hh, Zh, oh, kh, Oh);
                    if ("skip-frame" === Wh) return Th || (Th = !0, Cx("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void Rh.set(bh, !1);
                    const Hh = yield createImageBitmap(hh, 1 > vh ? {
                      resizeWidth: Zh,
                      resizeHeight: oh,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: Zh,
                      resizeHeight: oh
                    });
                    nh.postMessage({
                      id: bh,
                      bitmap: Hh,
                      width: Zh,
                      height: oh,
                      displayWidth: kh,
                      displayHeight: Oh,
                      dataURLOptions: Vh.dataURLOptions,
                      maskRegions: Wh
                    }, [Hh])
                  } catch (hh) {
                    Hh || (Hh = !0, Cx("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", hh)), Rh.set(bh, !1)
                  }
                }
              })), function(hh) {
                return Zh.apply(this, arguments)
              }))), fh = requestAnimationFrame(Kh))
            };
            fh = requestAnimationFrame(Kh), this.resetObservers = () => {
              var hh;
              Zh(), cancelAnimationFrame(fh), null === (hh = nh.terminate) || void 0 === hh || hh.call(nh), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(hh, bh, Bh, xh) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const Vh = fx(hh, bh, Bh, !1),
              kh = function(hh, bh, Bh, xh, Vh) {
                const kh = [],
                  Oh = Object.getOwnPropertyNames(bh.CanvasRenderingContext2D.prototype);
                for (const vh of Oh) try {
                  if ("function" != typeof bh.CanvasRenderingContext2D.prototype[vh]) continue;
                  const Oh = Lh(bh.CanvasRenderingContext2D.prototype, vh, (function(kh) {
                    return function() {
                      for (var Oh = arguments.length, Zh = new Array(Oh), Rh = 0; Rh < Oh; Rh++) Zh[Rh] = arguments[Rh];
                      return KB(this.canvas, Bh, xh, !0) || setTimeout((() => {
                        let Bh;
                        try {
                          Bh = Wx(Zh, bh, this, Vh)
                        } catch (hh) {
                          return
                        }
                        hh(this.canvas, {
                          type: oh["2D"],
                          property: vh,
                          args: Bh
                        })
                      }), 0), kh.apply(this, Zh)
                    }
                  }));
                  kh.push(Oh)
                } catch (Vh) {
                  const Oh = WB(bh.CanvasRenderingContext2D.prototype, vh, {
                    set(bh) {
                      KB(this.canvas, Bh, xh, !0) || hh(this.canvas, {
                        type: oh["2D"],
                        property: vh,
                        args: [bh],
                        setter: !0
                      })
                    }
                  });
                  kh.push(Oh)
                }
                return () => {
                  kh.forEach((hh => hh()))
                }
              }(this.processMutation.bind(this), hh, bh, Bh, xh),
              Oh = function(hh, bh, Bh, xh, Vh) {
                const kh = [];
                return void 0 !== bh.WebGLRenderingContext && kh.push(...Xx(bh.WebGLRenderingContext.prototype, oh.WebGL, hh, Bh, xh, bh, Vh)), void 0 !== bh.WebGL2RenderingContext && kh.push(...Xx(bh.WebGL2RenderingContext.prototype, oh.WebGL2, hh, Bh, xh, bh, Vh)), () => {
                  kh.forEach((hh => hh()))
                }
              }(this.processMutation.bind(this), hh, bh, Bh, xh);
            this.resetObservers = () => {
              Vh(), kh(), Oh()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const hh = bh => {
              this.rafStamps.latestId = bh, this.rafIdTimestamp = requestAnimationFrame(hh)
            };
            this.rafIdTimestamp = requestAnimationFrame(hh)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((hh, bh) => {
              const Bh = this.mirror.getId(bh);
              this.flushPendingCanvasMutationFor(bh, Bh)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(hh, bh) {
            if (this.frozen || this.locked) return;
            const Bh = this.pendingCanvasMutations.get(hh);
            if (!Bh || -1 === bh) return;
            const xh = Bh.map((hh => function(hh, bh) {
                if (null == hh) return {};
                var Bh, xh, Vh = function(hh, bh) {
                  if (null == hh) return {};
                  var Bh = {};
                  for (var xh in hh)
                    if ({}.hasOwnProperty.call(hh, xh)) {
                      if (bh.includes(xh)) continue;
                      Bh[xh] = hh[xh]
                    } return Bh
                }(hh, bh);
                if (Object.getOwnPropertySymbols) {
                  var kh = Object.getOwnPropertySymbols(hh);
                  for (xh = 0; kh.length > xh; xh++) bh.includes(Bh = kh[xh]) || {}.propertyIsEnumerable.call(hh, Bh) && (Vh[Bh] = hh[Bh])
                }
                return Vh
              }(hh, Oh))),
              {
                type: Vh
              } = Bh[0];
            this.mutationCb({
              id: bh,
              type: Vh,
              commands: xh
            }), this.pendingCanvasMutations.delete(hh)
          }
        },
        px = class {
          constructor(hh) {
            var bh;
            Vb(this, "trackedLinkElements", new WeakSet), Vb(this, "pendingDeferredSheets", new Set), Vb(this, "mutationCb", void 0), Vb(this, "adoptedStyleSheetCb", void 0), Vb(this, "maskAllElementAttributes", void 0), Vb(this, "maskAttributeFn", void 0), Vb(this, "styleMirror", new QB), this.mutationCb = hh.mutationCb, this.adoptedStyleSheetCb = hh.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (bh = hh.maskAllElementAttributes) && void 0 !== bh && bh, this.maskAttributeFn = hh.maskAttributeFn
          }
          attachLinkElement(hh, bh) {
            "_cssText" in bh.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: bh.id,
                attributes: bh.attributes
              }]
            }), this.trackLinkElement(hh)
          }
          beginDeferredLinkInlining(hh, bh) {
            if (-1 === bh || !hh.isConnected) return null;
            let Bh = null,
              xh = null;
            try {
              xh = hh.sheet, xh && (Bh = function(hh) {
                const bh = [];
                let Bh = !1,
                  xh = null;
                const Vh = new Map;

                function kh(hh) {
                  const Vh = bh.pop();
                  if ("group" === Vh.kind) {
                    if (null === hh) {
                      for (; bh.length > 0 && "group" === bh[bh.length - 1].kind;) bh.pop();
                      return void kh(null)
                    }
                    const Bh = bh[bh.length - 1];
                    return Bh.parts.push(hh), void(Bh.index += 1)
                  }
                  if (!Vh.importRule) return Bh = !0, void(xh = hh);
                  Oh(bh[bh.length - 1], Vh.importRule, hh)
                }

                function Oh(hh, bh, Bh) {
                  try {
                    let Vh;
                    try {
                      Vh = Bh || Rb(bh)
                    } catch (hh) {
                      Vh = bh.cssText
                    }
                    try {
                      var xh;
                      Vh && (null === (xh = bh.styleSheet) || void 0 === xh ? void 0 : xh.href) && (Vh = Ib(Vh, bh.styleSheet.href))
                    } catch (hh) {}
                    Vh && hh.parts.push(Vh), hh.index += 1
                  } catch (hh) {
                    kh(null)
                  }
                }

                function vh(hh) {
                  const Bh = hh.rules[hh.index];
                  if ("sheet" === hh.kind && Hb(Bh)) {
                    const xh = Vh.get(Bh);
                    return null === xh ? (hh.parts.push(Bh.cssText), void(hh.index += 1)) : xh ? void bh.push({
                      kind: "sheet",
                      sheet: xh.sheet,
                      rules: xh.rules,
                      sheetHref: xh.sheetHref,
                      index: 0,
                      parts: [],
                      importRule: Bh
                    }) : void Oh(hh, Bh, null)
                  }
                  if (function(hh, Bh) {
                      try {
                        const xh = function(hh) {
                          const bh = hh;
                          if (!bh.cssRules || 0 === bh.cssRules.length) return null;
                          if (bh.media && "string" == typeof bh.media.mediaText) return `@media ${bh.media.mediaText} {`;
                          if (tb(hh)) {
                            if ("number" == typeof bh.type && 1 !== bh.type) return null;
                            const Bh = bh.style ? bh.style.cssText : "";
                            return `${hh.selectorText} {${Bh?" "+Bh:""}`
                          }
                          if ("containerName" in bh) return "string" != typeof bh.containerQuery || bh.containerName && !fb.test(bh.containerName) ? null : `@container ${bh.containerName?`${bh.containerName} `:""}${bh.containerQuery} {`;
                          if ("string" == typeof bh.conditionText) {
                            let xh = "";
                            try {
                              var Bh;
                              xh = (null === (Bh = hh.constructor) || void 0 === Bh ? void 0 : Bh.name) || ""
                            } catch (hh) {
                              return null
                            }
                            return "" === xh || "Object" === xh || "CSSSupportsRule" === xh ? `@supports ${bh.conditionText} {` : null
                          }
                          return "string" == typeof bh.name ? "keyText" in bh.cssRules[0] ? fb.test(bh.name) ? `@keyframes ${bh.name} {` : null : "" === bh.name ? "@layer {" : Xb.test(bh.name) ? `@layer ${bh.name} {` : null : null
                        }(hh);
                        if (null === xh) return !1;
                        const Vh = Bh.sheetHref;
                        return bh.push({
                          kind: "group",
                          rules: Array.from(hh.cssRules),
                          sheetHref: Vh,
                          index: 0,
                          parts: [],
                          prelude: Vh ? Ib(xh, Vh) : xh,
                          fixColons: "sheet" === Bh.kind && tb(hh) && hh.selectorText.includes(":")
                        }), !0
                      } catch (hh) {
                        return !1
                      }
                    }(Bh, hh)) return;
                  let xh = Bh.cssText;
                  "sheet" === hh.kind && tb(Bh) && Bh.selectorText.includes(":") && (xh = Tb(xh)), hh.parts.push(hh.sheetHref ? Ib(xh, hh.sheetHref) : xh), hh.index += 1
                }
                return function(hh) {
                  try {
                    const Bh = hh.rules || hh.cssRules;
                    if (!Bh) return !1;
                    Ah(Bh);
                    let xh = hh.href;
                    !xh && hh.ownerNode && (xh = hh.ownerNode.baseURI);
                    const kh = Array.from(Bh);
                    return bh.push({
                        kind: "sheet",
                        sheet: hh,
                        rules: kh,
                        sheetHref: xh,
                        index: 0,
                        parts: [],
                        importRule: null
                      }),
                      function(hh, bh) {
                        const Bh = [{
                          sheet: bh,
                          rules: hh,
                          index: 0
                        }];
                        for (; Bh.length > 0;) {
                          const bh = Bh[Bh.length - 1];
                          if (bh.index >= bh.rules.length) {
                            Bh.pop();
                            continue
                          }
                          const xh = bh.rules[bh.index];
                          if (bh.index += 1, !Hb(xh) || Vh.has(xh)) continue;
                          let kh = null;
                          try {
                            kh = xh.styleSheet
                          } catch (hh) {
                            Vh.set(xh, null);
                            continue
                          }
                          if (kh && !Bh.some((hh => hh.sheet === kh))) try {
                            const hh = kh.rules || kh.cssRules;
                            if (!hh) continue;
                            Ah(hh);
                            let bh = kh.href;
                            !bh && kh.ownerNode && (bh = kh.ownerNode.baseURI);
                            const Oh = Array.from(hh);
                            Vh.set(xh, {
                              sheet: kh,
                              rules: Oh,
                              sheetHref: bh
                            }), Bh.push({
                              sheet: kh,
                              rules: Oh,
                              index: 0
                            })
                          } catch (hh) {}
                        }
                      }(kh, hh), !0
                  } catch (hh) {
                    return !1
                  }
                }(hh) || (Bh = !0), {
                  advance(hh) {
                    if (Bh) return !0;
                    const Vh = dh();
                    let Oh = hh > 0 ? hh : 1;
                    try {
                      for (; !Bh && Oh > 0;) {
                        const Bh = bh[bh.length - 1];
                        if (Bh.index >= Bh.rules.length) {
                          let bh = null;
                          try {
                            if ("group" === Bh.kind) {
                              const hh = Bh.prelude + Bh.parts.join("") + "}";
                              bh = Bh.fixColons ? Tb(hh) : hh
                            } else bh = Zb(Bh.parts.join(""))
                          } catch (hh) {}
                          kh(bh)
                        } else {
                          Oh -= 1;
                          try {
                            vh(Bh)
                          } catch (hh) {
                            kh(null)
                          }
                        }
                      }
                    } catch (hh) {
                      Bh = !0, xh = null
                    } finally {
                      Eh(dh() - Vh)
                    }
                    return Bh
                  },
                  text: () => Bh ? xh : null,
                  remainingRules() {
                    if (Bh) return 0;
                    let hh = 0;
                    for (const Bh of bh) hh += Bh.rules.length - Bh.index;
                    return hh
                  }
                }
              }(xh))
            } catch (hh) {}
            if (!Bh || !xh) return bb(), null;
            const Vh = Bh;
            let kh = !1;
            const Oh = {
              sheet: xh,
              invalidate() {
                kh = !0
              }
            };
            this.pendingDeferredSheets.add(Oh);
            let vh = !1;
            return {
              advance: Bh => {
                if (vh) return !0;
                const Zh = dh(),
                  Rh = ah();
                let nh = !0;
                try {
                  if (kh) return vh = !0, bb(), !0;
                  if (!Vh.advance(Bh)) return nh = !1, !1;
                  vh = !0;
                  const Oh = Vh.text();
                  if (!hh.isConnected) return !0;
                  let Zh = null;
                  try {
                    Zh = hh.sheet
                  } catch (hh) {}
                  return Zh !== xh ? (bb(), !0) : Oh ? (this.emitCssTextMutation(hh, bh, Oh), !0) : (bb(), !0)
                } finally {
                  nh && this.pendingDeferredSheets.delete(Oh), Nh(oh = dh() - Zh, null != (Wh = Rh) ? Wh : Ih) || (yh.totalMs += oh, oh > yh.slowestSliceMs && (yh.slowestSliceMs = oh))
                }
                var oh, Wh
              },
              remainingRules: () => Vh.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(Oh)
              }
            }
          }
          onCssomSheetMutation(hh) {
            if (hh && 0 !== this.pendingDeferredSheets.size)
              for (const bh of this.pendingDeferredSheets) bh.sheet === hh && (this.pendingDeferredSheets.delete(bh), bh.invalidate())
          }
          inlineDeferredLinkElement(hh, bh) {
            var Bh;
            null === (Bh = this.beginDeferredLinkInlining(hh, bh)) || void 0 === Bh || Bh.advance(1 / 0)
          }
          emitCssTextMutation(hh, bh, Bh) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: bh,
                attributes: {
                  _cssText: Cb({
                    element: hh,
                    name: "_cssText",
                    value: Bh,
                    maskAllElementAttributes: this.maskAllElementAttributes,
                    maskAttributeFn: this.maskAttributeFn
                  })
                }
              }]
            })
          }
          trackLinkElement(hh) {
            this.trackedLinkElements.has(hh) || (this.trackedLinkElements.add(hh), this.trackStylesheetInLinkElement(hh))
          }
          adoptStyleSheets(hh, bh) {
            if (0 === hh.length) return;
            const Bh = {
                id: bh,
                styleIds: []
              },
              xh = [];
            for (const Vh of hh) {
              let hh;
              if (this.styleMirror.has(Vh)) hh = this.styleMirror.getId(Vh);
              else {
                const bh = this.styleMirror.add(Vh);
                hh = bh;
                const Bh = dh();
                try {
                  Mh((() => {
                    try {
                      const hh = Vh.rules || Vh.cssRules;
                      hh && Ah(hh)
                    } catch (hh) {}
                    xh.push({
                      styleId: bh,
                      rules: Array.from(Vh.rules || CSSRule, ((hh, bh) => ({
                        rule: Wb(hh, Vh.href),
                        index: bh
                      })))
                    })
                  }))
                } finally {
                  Eh(dh() - Bh)
                }
              }
              Bh.styleIds.push(hh)
            }
            xh.length > 0 && (Bh.styles = xh), this.adoptedStyleSheetCb(Bh)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), Mb.forEach((hh => hh.abort())), Mb.clear()
          }
          trackStylesheetInLinkElement(hh) {}
        },
        dx = class {
          constructor() {
            Vb(this, "nodeMap", new WeakMap), Vb(this, "active", !1)
          }
          inOtherBuffer(hh, bh) {
            const Bh = this.nodeMap.get(hh);
            return Bh && Array.from(Bh).some((hh => hh !== bh))
          }
          add(hh, bh) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(hh, (this.nodeMap.get(hh) || new Set).add(bh))
          }
          destroy() {}
        },
        Ix = !1;
      try {
        if (2 !== Array.from([1], (hh => 2 * hh))[0]) {
          var Jx;
          const hh = document.createElement("iframe");
          document.body.appendChild(hh), Array.from = (null === (Jx = hh.contentWindow) || void 0 === Jx ? void 0 : Jx.Array.from) || Array.from, document.body.removeChild(hh)
        }
      } catch (hh) {
        console.debug("Unable to override Array.from", hh)
      }
      var Sx = new Kb,
        ax = new Set([Zh.Mutation, Zh.MediaInteraction, Zh.StyleSheetRule, Zh.CanvasMutation, Zh.Font, Zh.Log, Zh.StyleDeclaration, Zh.AdoptedStyleSheet]);

      function Nx(hh) {
        const bh = window;
        if ("function" == typeof bh.requestIdleCallback) {
          const Bh = bh.requestIdleCallback(hh, {
            timeout: 2e3
          });
          return {
            cancel() {
              var hh;
              return null === (hh = bh.cancelIdleCallback) || void 0 === hh ? void 0 : hh.call(bh, Bh)
            }
          }
        }
        const Bh = setTimeout(hh, 250);
        return {
          cancel: () => clearTimeout(Bh)
        }
      }

      function gx() {
        let hh, bh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          Bh = !1,
          Vh = !1;
        const {
          emit: kh,
          checkoutEveryNms: Oh,
          checkoutEveryNth: Rh,
          blockClass: nh = "rr-block",
          blockSelector: oh = null,
          ignoreClass: Wh = "rr-ignore",
          ignoreSelector: Th = null,
          maskTextClass: Hh = "rr-mask",
          maskTextSelector: th = null,
          inlineStylesheet: fh = !0,
          inlineStylesheetBudgetRules: Xh,
          maskAllInputs: Kh,
          maskInputOptions: mh,
          slimDOMOptions: wh,
          maskInputFn: lh,
          maskTextFn: Ch,
          maskAllElementAttributes: ih = !1,
          maskAttributeFn: Yh,
          hooks: Qh,
          packFn: Lh,
          sampling: dh = {},
          dataURLOptions: Ih = {},
          canvasResolutionScale: Jh,
          canvasMasking: ah,
          mousemoveWait: Nh,
          recordDOM: gh = !0,
          recordCanvas: Fh = !1,
          recordCrossOriginIframes: sh = !1,
          recordAfter: qh = ("DOMContentLoaded" === bh.recordAfter ? bh.recordAfter : "load"),
          userTriggeredOnInput: zh = !1,
          collectFonts: ch = !1,
          inlineImages: Dh = !1,
          plugins: jh,
          keepIframeSrcFn: eh = () => !1,
          ignoreCSSAttributes: Gh = new Set([]),
          attributeFilter: yh,
          errorHandler: Uh
        } = bh;
        ! function(hh) {
          IB = hh
        }(Uh);
        const Ah = xh({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, Ih),
          Mh = !sh || window.parent === window;
        let Eh = !1;
        if (!Mh) try {
          window.parent.document && (Eh = !1)
        } catch (bh) {
          Eh = !0
        }
        if (Mh && !kh) throw new Error("emit function is required");
        if (!Mh && !Eh) return () => {};
        void 0 !== Nh && void 0 === dh.mousemove && (dh.mousemove = Nh), Sx.reset();
        const uh = !0 === Kh ? {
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
          } : void 0 !== mh ? mh : {
            password: !0
          },
          bb = xB(void 0 !== wh && wh);
        let xb;
        ! function() {
          let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in hh && !hh.NodeList.prototype.forEach && (hh.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in hh && !hh.DOMTokenList.prototype.forEach && (hh.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let Vb = 0;
        const kb = new Map;
        let Ob, vb;
        const Zb = hh => {
          for (const bh of jh || []) bh.eventProcessor && (hh = bh.eventProcessor(hh));
          return Lh && !Eh && (hh = Lh(hh)), hh
        };
        ix = (hh, bh) => {
          var Bh;
          const xh = hh;
          if (xh.timestamp = TB(), !(null === (Bh = qB[0]) || void 0 === Bh ? void 0 : Bh.isFrozen()) || xh.type === vh.FullSnapshot || xh.type === vh.IncrementalSnapshot && ax.has(xh.data.source) || qB.forEach((hh => hh.unfreeze())), Mh) null == kh || kh(Zb(xh), bh);
          else if (Eh) {
            const hh = {
              type: "rrweb",
              event: Zb(xh),
              origin: window.location.origin,
              isCheckout: bh
            };
            window.parent.postMessage(hh, "*")
          }
          if (xh.type === vh.FullSnapshot) xb = xh, Vb = 0;
          else if (xh.type === vh.IncrementalSnapshot) {
            if (xh.data.source === Zh.Mutation && xh.data.isAttachIframe) return;
            Vb++, (Rh && Vb >= Rh || Oh && xh.timestamp - xb.timestamp > Oh) && Yx(!0)
          }
        };
        const Rb = hh => {
            if (hh.removes && hh.removes.length > 0) {
              const bh = hh.adds.length > 0 ? new Set(hh.adds.map((hh => hh.node.id))) : null,
                Bh = new Set;
              if (hh.adds.length > 0)
                for (const xh of hh.adds) {
                  const hh = Sx.getNode(xh.node.id);
                  hh && "IFRAME" === hh.nodeName && Bh.add(hh)
                }
              hh.removes.forEach((hh => {
                let {
                  id: xh
                } = hh;
                if (bh && bh.has(xh)) return;
                const Vh = Tb.getIframeElementById(xh);
                Vh && Bh.has(Vh) ? Tb.forgetIframeId(xh) : (null == Ob || Ob(xh), Tb.removeIframeById(xh))
              })), null == vb || vb(), Tb.cleanupDetachedIframes()
            }
            ix({
              type: vh.IncrementalSnapshot,
              data: xh({
                source: Zh.Mutation
              }, hh)
            })
          },
          nb = hh => ix({
            type: vh.IncrementalSnapshot,
            data: xh({
              source: Zh.Scroll
            }, hh)
          }),
          ob = hh => ix({
            type: vh.IncrementalSnapshot,
            data: xh({
              source: Zh.CanvasMutation
            }, hh)
          }),
          Wb = new px({
            mutationCb: Rb,
            adoptedStyleSheetCb: hh => ix({
              type: vh.IncrementalSnapshot,
              data: xh({
                source: Zh.AdoptedStyleSheet
              }, hh)
            }),
            maskAllElementAttributes: ih,
            maskAttributeFn: Yh
          }),
          Tb = new hx({
            mirror: Sx,
            mutationCb: Rb,
            stylesheetManager: Wb,
            recordCrossOriginIframes: sh,
            wrappedEmit: ix
          });
        for (const xh of jh || []) xh.getMirror && xh.getMirror({
          nodeMirror: Sx,
          crossOriginIframeMirror: Tb.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: Tb.crossOriginIframeStyleMirror
        });
        const Hb = new dx,
          tb = null == ah ? void 0 : ah.configured;
        Qx = new Lx({
          recordCanvas: Fh,
          mutationCb: ob,
          win: window,
          blockClass: nh,
          blockSelector: oh,
          mirror: Sx,
          sampling: dh.canvas,
          dataURLOptions: Ah,
          resolutionScale: Jh,
          canvasMasking: ah
        });
        const fb = new bx({
          mutationCb: Rb,
          scrollCb: nb,
          bypassOptions: {
            blockClass: nh,
            blockSelector: oh,
            maskTextClass: Hh,
            maskTextSelector: th,
            inlineStylesheet: fh,
            maskInputOptions: uh,
            dataURLOptions: Ah,
            maskTextFn: Ch,
            maskInputFn: lh,
            maskAllElementAttributes: ih,
            maskAttributeFn: Yh,
            recordCanvas: Fh,
            canvasMaskingConfigured: tb,
            inlineImages: Dh,
            sampling: dh,
            slimDOMOptions: bb,
            iframeManager: Tb,
            stylesheetManager: Wb,
            canvasManager: Qx,
            keepIframeSrcFn: eh,
            processedNodeManager: Hb,
            attributeFilter: yh
          },
          mirror: Sx
        });
        Yx = function() {
          let bh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (gh) {
            Ph(Xh);
            try {
              if (ix({
                  type: vh.Meta,
                  data: {
                    href: window.location.href,
                    width: fB(),
                    height: tB()
                  }
                }, bh), Bh) return;
              null == hh || hh.cancel(), hh = void 0, Wb.reset(), fb.init(), qB.forEach((hh => hh.lock()));
              let xh = null,
                Vh = [];
              try {
                xh = function(hh, bh) {
                  const {
                    mirror: Bh = new Kb,
                    blockClass: xh = "rr-block",
                    blockSelector: Vh = null,
                    maskTextClass: kh = "rr-mask",
                    maskTextSelector: Oh = null,
                    inlineStylesheet: vh = !0,
                    inlineImages: Zh = !1,
                    recordCanvas: Rh = !1,
                    canvasMaskingConfigured: nh,
                    maskAllInputs: oh = !1,
                    maskTextFn: Wh,
                    maskInputFn: Th,
                    maskAllElementAttributes: Hh = !1,
                    maskAttributeFn: th,
                    slimDOM: fh = !1,
                    dataURLOptions: Xh,
                    preserveWhiteSpace: Kh,
                    onSerialize: mh,
                    onIframeLoad: wh,
                    iframeLoadTimeout: lh,
                    onIframeListenerRegistered: Ch,
                    onStylesheetLoad: ih,
                    stylesheetLoadTimeout: Yh,
                    keepIframeSrcFn: Qh = () => !1,
                    maxDepth: Lh,
                    inlineStylesheetBudgetRules: ph
                  } = bh || {}, dh = !0 === oh ? {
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
                  } : !1 === oh ? {
                    password: !0
                  } : oh, Ih = xB(fh);
                  Ph(ph);
                  try {
                    return BB(hh, {
                      doc: hh,
                      mirror: Bh,
                      blockClass: xh,
                      blockSelector: Vh,
                      maskTextClass: kh,
                      maskTextSelector: Oh,
                      skipChild: !1,
                      inlineStylesheet: vh,
                      maskInputOptions: dh,
                      maskTextFn: Wh,
                      maskInputFn: Th,
                      maskAllElementAttributes: Hh,
                      maskAttributeFn: th,
                      slimDOMOptions: Ih,
                      dataURLOptions: Xh,
                      inlineImages: Zh,
                      recordCanvas: Rh,
                      canvasMaskingConfigured: nh,
                      preserveWhiteSpace: Kh,
                      onSerialize: mh,
                      onIframeLoad: wh,
                      iframeLoadTimeout: lh,
                      onIframeListenerRegistered: Ch,
                      onStylesheetLoad: ih,
                      stylesheetLoadTimeout: Yh,
                      keepIframeSrcFn: Qh,
                      newlyAddedElement: !1,
                      maxDepth: Lh
                    })
                  } finally {
                    rh()
                  }
                }(document, {
                  mirror: Sx,
                  blockClass: nh,
                  blockSelector: oh,
                  maskTextClass: Hh,
                  maskTextSelector: th,
                  inlineStylesheet: fh,
                  maskAllInputs: uh,
                  inlineStylesheetBudgetRules: Xh,
                  maskTextFn: Ch,
                  maskInputFn: lh,
                  maskAllElementAttributes: ih,
                  maskAttributeFn: Yh,
                  slimDOM: bb,
                  dataURLOptions: Ah,
                  recordCanvas: Fh,
                  canvasMaskingConfigured: tb,
                  inlineImages: Dh,
                  onSerialize(hh) {
                    CB(hh, Sx) && Tb.addIframe(hh), iB(hh, Sx) && Wb.trackLinkElement(hh), YB(hh) && fb.addShadowRoot(ph.shadowRoot(hh), document)
                  },
                  onIframeLoad(hh, bh) {
                    Tb.attachIframe(hh, bh), fb.observeAttachShadow(hh)
                  },
                  onIframeListenerRegistered(hh, bh) {
                    Tb.registerLoadListenerDisposer(hh, bh)
                  },
                  onStylesheetLoad(hh, bh) {
                    Wb.attachLinkElement(hh, bh)
                  },
                  keepIframeSrcFn: eh
                })
              } finally {
                Vh = hb()
              }
              if (Bh) return;
              if (!xh) return console.warn("Failed to snapshot the document");
              if (ix({
                  type: vh.FullSnapshot,
                  data: {
                    node: xh,
                    initialOffset: HB(window)
                  }
                }, bh), Bh) return;
              if (qB.forEach((hh => hh.unlock())), Qx.onFullSnapshot(), Vh.length) {
                const bh = function(hh, bh, Bh) {
                  let xh = !1,
                    Vh = null,
                    kh = 0,
                    Oh = null;
                  const vh = () => null !== Oh || hh.length > kh,
                    Zh = () => {
                      const Bh = hh[kh];
                      hh[kh] = null, kh += 1, Bh && vB((() => {
                        Oh = bh.beginDeferredLinkInlining(Bh, Sx.getId(Bh))
                      }))
                    },
                    Rh = () => {
                      if (!Oh) return;
                      const hh = Oh;
                      let bh = !0;
                      vB((() => {
                        bh = hh.advance(200)
                      })), bh && (Oh = null)
                    },
                    nh = hh => {
                      if (Vh = null, xh) return;
                      let bh = 0;
                      do {
                        try {
                          Oh || Zh(), Rh()
                        } catch (hh) {
                          null == Oh || Oh.discard(), Oh = null, Bb(1)
                        }
                        bh += 1
                      } while (!xh && vh() && (hh ? !hh.didTimeout && hh.timeRemaining() > 5 : 10 > bh));
                      xh || (vh() ? Vh = Nx(nh) : Bh())
                    };
                  return Vh = Nx(nh), {
                    cancel() {
                      xh = !0, null == Oh || Oh.discard(), Oh = null, null == Vh || Vh.cancel(), Vh = null
                    },
                    flush() {
                      if (xh) return;
                      xh = !0, null == Vh || Vh.cancel(), Vh = null;
                      let bh = 0,
                        nh = 0;
                      for (; vh() && 50 > bh;) {
                        Oh || Zh();
                        const Bh = Oh;
                        if (Bh)
                          if (Math.floor(Bh.remainingRules() / 200) + 1 > 50 - bh) Bh.discard(), Oh = null, nh += 1;
                          else {
                            try {
                              Rh()
                            } catch (hh) {
                              null == Oh || Oh.discard(), Oh = null, nh += 1
                            }
                            bh += 1
                          }
                      }
                      if (vh() || nh > 0) {
                        let bh = nh + (null !== Oh ? 1 : 0);
                        for (let Bh = kh; hh.length > Bh; Bh++) null !== hh[Bh] && (bh += 1);
                        Bb(bh), null == Oh || Oh.discard(), Oh = null
                      }
                      Bh()
                    }
                  }
                }(Vh, Wb, (() => {
                  hh === bh && (hh = void 0)
                }));
                hh = bh
              }
              sh && Tb.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && Wb.adoptStyleSheets(document.adoptedStyleSheets, Sx.getId(document))
            } finally {
              rh()
            }
          }
        };
        try {
          const bh = [];
          bh.push(kB("pagehide", (() => {
            try {
              null == hh || hh.flush()
            } catch (bh) {}
            hh = void 0
          }), window));
          for (const hh of ["visibilitychange", "freeze", "resume"]) bh.push(kB(hh, Sh, document));
          Ob = hh => {
            const Bh = kb.get(hh);
            Bh && (Bh.forEach((hh => {
              vB(hh);
              const Bh = bh.indexOf(hh); - 1 !== Bh && bh.splice(Bh, 1)
            })), kb.delete(hh))
          }, vb = () => {
            for (const [bh] of kb) {
              const Bh = Sx.getNode(bh);
              if (Bh) try {
                Bh.contentDocument && Bh.contentDocument.defaultView || null == Ob || Ob(bh)
              } catch (hh) {
                null == Ob || Ob(bh)
              } else null == Ob || Ob(bh)
            }
          };
          const kh = hh => {
            var bh;
            return sB(AB)({
              mutationCb: Rb,
              mousemoveCb: (hh, bh) => ix({
                type: vh.IncrementalSnapshot,
                data: {
                  source: bh,
                  positions: hh
                }
              }),
              mouseInteractionCb: hh => ix({
                type: vh.IncrementalSnapshot,
                data: xh({
                  source: Zh.MouseInteraction
                }, hh)
              }),
              scrollCb: nb,
              viewportResizeCb: hh => ix({
                type: vh.IncrementalSnapshot,
                data: xh({
                  source: Zh.ViewportResize
                }, hh)
              }),
              inputCb: hh => ix({
                type: vh.IncrementalSnapshot,
                data: xh({
                  source: Zh.Input
                }, hh)
              }),
              mediaInteractionCb: hh => ix({
                type: vh.IncrementalSnapshot,
                data: xh({
                  source: Zh.MediaInteraction
                }, hh)
              }),
              styleSheetRuleCb: hh => ix({
                type: vh.IncrementalSnapshot,
                data: xh({
                  source: Zh.StyleSheetRule
                }, hh)
              }),
              styleDeclarationCb: hh => ix({
                type: vh.IncrementalSnapshot,
                data: xh({
                  source: Zh.StyleDeclaration
                }, hh)
              }),
              canvasMutationCb: ob,
              fontCb: hh => ix({
                type: vh.IncrementalSnapshot,
                data: xh({
                  source: Zh.Font
                }, hh)
              }),
              selectionCb(hh) {
                ix({
                  type: vh.IncrementalSnapshot,
                  data: xh({
                    source: Zh.Selection
                  }, hh)
                })
              },
              customElementCb(hh) {
                ix({
                  type: vh.IncrementalSnapshot,
                  data: xh({
                    source: Zh.CustomElement
                  }, hh)
                })
              },
              blockClass: nh,
              ignoreClass: Wh,
              ignoreSelector: Th,
              maskTextClass: Hh,
              maskTextSelector: th,
              maskInputOptions: uh,
              inlineStylesheet: fh,
              sampling: dh,
              recordDOM: gh,
              recordCanvas: Fh,
              canvasMaskingConfigured: tb,
              inlineImages: Dh,
              userTriggeredOnInput: zh,
              collectFonts: ch,
              doc: hh,
              maskInputFn: lh,
              maskTextFn: Ch,
              maskAllElementAttributes: ih,
              maskAttributeFn: Yh,
              keepIframeSrcFn: eh,
              blockSelector: oh,
              slimDOMOptions: bb,
              dataURLOptions: Ah,
              mirror: Sx,
              iframeManager: Tb,
              stylesheetManager: Wb,
              shadowDomManager: fb,
              processedNodeManager: Hb,
              canvasManager: Qx,
              ignoreCSSAttributes: Gh,
              attributeFilter: yh,
              plugins: (null == jh || null === (bh = jh.filter((hh => hh.observer))) || void 0 === bh ? void 0 : bh.map((hh => ({
                name: hh.name,
                observer: hh.observer,
                options: hh.options,
                callback: bh => ix({
                  type: vh.Plugin,
                  data: {
                    plugin: hh.name,
                    payload: bh
                  }
                })
              })))) || []
            }, Qh)
          };
          Tb.addLoadListener((hh => {
            try {
              const Bh = Sx.getId(hh),
                xh = kh(hh.contentDocument);
              if ("function" == typeof xh && (bh.push(xh), -1 !== Bh)) {
                let hh = kb.get(Bh);
                hh || (hh = new Set, kb.set(Bh, hh)), hh.add(xh)
              }
            } catch (bh) {
              console.warn(bh)
            }
          })), Tb.addPageHideListener((hh => {
            const bh = Sx.getId(hh);
            null == Ob || Ob(bh), jB(hh)
          }));
          let Oh = -1;
          const Rh = hh => ix({
              type: vh.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: hh
              }
            }),
            Xh = () => {
              var hh, bh, Bh, xh;
              const Vh = document,
                kh = null !== (hh = null !== (bh = null !== (Bh = null !== (xh = Vh.fullscreenElement) && void 0 !== xh ? xh : Vh.webkitFullscreenElement) && void 0 !== Bh ? Bh : Vh.mozFullScreenElement) && void 0 !== bh ? bh : Vh.msFullscreenElement) && void 0 !== hh ? hh : null,
                vh = kh ? Sx.getId(kh) : -1;
              vh !== Oh && (-1 !== Oh && Rh({
                id: Oh,
                enter: !1
              }), Oh = vh, -1 !== vh && Rh({
                id: vh,
                enter: !0
              }))
            },
            Kh = () => {
              if (Bh || Vh) return;
              if (Vh = !0, Yx(), Bh) return;
              const hh = kh(document);
              Bh ? "function" == typeof hh && ZB([hh]) : ("function" == typeof hh && bh.push(hh), bh.push(kB("fullscreenchange", Xh)), bh.push(kB("webkitfullscreenchange", Xh)), bh.push(kB("mozfullscreenchange", Xh)), bh.push(kB("MSFullscreenChange", Xh)), Ix = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? Kh() : (bh.push(kB("DOMContentLoaded", (() => {
            ix({
              type: vh.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === qh && setTimeout(Kh, 0)
          }))), bh.push(kB("load", (() => {
            ix({
              type: vh.Load,
              data: {}
            }), "load" === qh && Kh()
          }), window))), () => {
            Bh = !0;
            try {
              null == hh || hh.flush()
            } catch (bh) {}
            hh = void 0, ZB(bh), Hb.destroy(), Tb.removeLoadListener(), Tb.destroy(), kb.clear(), fb.reset(), Sx.reset(), Ix = !1, IB = void 0
          }
        } catch (bh) {
          console.warn(bh)
        }
      }
      gx.addCustomEvent = (hh, bh) => {
        if (!Ix) throw new Error("please add custom event after start recording");
        ix({
          type: vh.Custom,
          data: {
            tag: hh,
            payload: bh
          }
        })
      }, gx.freezePage = () => {
        qB.forEach((hh => hh.freeze()))
      }, gx.takeFullSnapshot = hh => {
        if (!Ix) throw new Error("please take full snapshot after start recording");
        Yx(hh)
      }, gx.isRecording = () => Ix, gx.mirror = Sx, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var Fx = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${Fx.source}`, "i"), new RegExp(Fx.source, "gi"), "0".repeat(32), "0".repeat(16);
      var sx = Object.create(null);

      function qx(hh) {
        return qx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(hh) {
          return typeof hh
        } : function(hh) {
          return hh && "function" == typeof Symbol && hh.constructor === Symbol && hh !== Symbol.prototype ? "symbol" : typeof hh
        }, qx(hh)
      }

      function zx(hh, bh, Bh) {
        return (bh = function(hh) {
          var bh = function(hh) {
            if ("object" != qx(hh) || !hh) return hh;
            var bh = hh[Symbol.toPrimitive];
            if (void 0 !== bh) {
              var Bh = bh.call(hh, "string");
              if ("object" != qx(Bh)) return Bh;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(hh)
          }(hh);
          return "symbol" == qx(bh) ? bh : bh + ""
        }(bh)) in hh ? Object.defineProperty(hh, bh, {
          value: Bh,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : hh[bh] = Bh, hh
      }
      sx.Node = Object.create(null), sx.ShadowRoot = Object.create(null), sx.MutationObserver = Object.create(null), sx.Element = Object.create(null);
      var cx = class {
          constructor(hh) {
            zx(this, "fileName", void 0), zx(this, "functionName", void 0), zx(this, "lineNumber", void 0), zx(this, "columnNumber", void 0), this.fileName = hh.fileName || "", this.functionName = hh.functionName || "", this.lineNumber = hh.lineNumber, this.columnNumber = hh.columnNumber
          }
          toString() {
            const hh = this.lineNumber || "",
              bh = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${hh}:${bh})` : `${this.fileName}:${hh}:${bh}`
          }
        },
        Dx = /(^|@)\S+:\d+/,
        jx = /^\s*at .*(\S+:\d+|\(native\))/m,
        ex = /^(eval@)?(\[native code])?$/,
        Gx = {
          parse(hh) {
            return hh ? void 0 !== hh.stacktrace || void 0 !== hh["opera#sourceloc"] ? this.parseOpera(hh) : hh.stack && hh.stack.match(jx) ? this.parseV8OrIE(hh) : hh.stack ? this.parseFFOrSafari(hh) : [] : []
          },
          extractLocation(hh) {
            if (-1 === hh.indexOf(":")) return [hh];
            const bh = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(hh.replace(/[()]/g, ""));
            if (!bh) throw new Error(`Cannot parse given url: ${hh}`);
            return [bh[1], bh[2] || void 0, bh[3] || void 0]
          },
          parseV8OrIE(hh) {
            return hh.stack.split("\n").filter((function(hh) {
              return !!hh.match(jx)
            }), this).map((function(hh) {
              hh.indexOf("(eval ") > -1 && (hh = hh.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let bh = hh.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const Bh = bh.match(/ (\((.+):(\d+):(\d+)\)$)/);
              bh = Bh ? bh.replace(Bh[0], "") : bh;
              const xh = bh.split(/\s+/).slice(1),
                Vh = this.extractLocation(Bh ? Bh[1] : xh.pop());
              return new cx({
                functionName: xh.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(Vh[0]) > -1 ? void 0 : Vh[0],
                lineNumber: Vh[1],
                columnNumber: Vh[2]
              })
            }), this)
          },
          parseFFOrSafari(hh) {
            return hh.stack.split("\n").filter((function(hh) {
              return !hh.match(ex)
            }), this).map((function(hh) {
              if (hh.indexOf(" > eval") > -1 && (hh = hh.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === hh.indexOf("@") && -1 === hh.indexOf(":")) return new cx({
                functionName: hh
              });
              {
                const bh = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  Bh = hh.match(bh),
                  xh = Bh && Bh[1] ? Bh[1] : void 0,
                  Vh = this.extractLocation(hh.replace(bh, ""));
                return new cx({
                  functionName: xh,
                  fileName: Vh[0],
                  lineNumber: Vh[1],
                  columnNumber: Vh[2]
                })
              }
            }), this)
          },
          parseOpera(hh) {
            return !hh.stacktrace || hh.message.indexOf("\n") > -1 && hh.message.split("\n").length > hh.stacktrace.split("\n").length ? this.parseOpera9(hh) : hh.stack ? this.parseOpera11(hh) : this.parseOpera10(hh)
          },
          parseOpera9(hh) {
            const bh = /Line (\d+).*script (?:in )?(\S+)/i,
              Bh = hh.message.split("\n"),
              xh = [];
            for (let Vh = 2, kh = Bh.length; kh > Vh; Vh += 2) {
              const hh = bh.exec(Bh[Vh]);
              hh && xh.push(new cx({
                fileName: hh[2],
                lineNumber: parseFloat(hh[1])
              }))
            }
            return xh
          },
          parseOpera10(hh) {
            const bh = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              Bh = hh.stacktrace.split("\n"),
              xh = [];
            for (let Vh = 0, kh = Bh.length; kh > Vh; Vh += 2) {
              const hh = bh.exec(Bh[Vh]);
              hh && xh.push(new cx({
                functionName: hh[3] || void 0,
                fileName: hh[2],
                lineNumber: parseFloat(hh[1])
              }))
            }
            return xh
          },
          parseOpera11(hh) {
            return hh.stack.split("\n").filter((function(hh) {
              return !!hh.match(Dx) && !hh.match(/^Error created at/)
            }), this).map((function(hh) {
              const bh = hh.split("@"),
                Bh = this.extractLocation(bh.pop());
              return new cx({
                functionName: (bh.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: Bh[0],
                lineNumber: Bh[1],
                columnNumber: Bh[2]
              })
            }), this)
          }
        };

      function yx(hh) {
        if (!hh || !hh.outerHTML) return "";
        let bh = "";
        for (; hh.parentElement;) {
          let Bh = hh.localName;
          if (!Bh) break;
          Bh = Bh.toLowerCase();
          const xh = hh.parentElement,
            Vh = [];
          if (xh.children && xh.children.length > 0)
            for (let hh = 0; xh.children.length > hh; hh++) {
              const bh = xh.children[hh];
              bh.localName && bh.localName.toLowerCase && bh.localName.toLowerCase() === Bh && Vh.push(bh)
            }
          Vh.length > 1 && (Bh += `:eq(${Vh.indexOf(hh)})`), bh = Bh + (bh ? ">" + bh : ""), hh = xh
        }
        return bh
      }

      function Px(hh) {
        return Array.isArray(hh)
      }

      function rx(hh) {
        return "object" == typeof hh && null !== hh && !Px(hh)
      }

      function Ux(hh, bh) {
        if (0 === bh) return !0;
        const Bh = Object.keys(hh);
        for (const xh of Bh)
          if (rx(hh[xh]) && Ux(hh[xh], bh - 1)) return !0;
        return !1
      }

      function Ax(hh, bh) {
        const Bh = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(Bh, bh);
        const xh = [],
          Vh = [];
        return JSON.stringify(hh, (function(hh, bh) {
          if (xh.length > 0) {
            const Bh = xh.indexOf(this);
            ~Bh ? xh.splice(Bh + 1) : xh.push(this), ~Bh ? Vh.splice(Bh, 1 / 0, hh) : Vh.push(hh), ~xh.indexOf(bh) && (bh = xh[0] === bh ? "[Circular ~]" : "[Circular ~." + Vh.slice(0, xh.indexOf(bh)).join(".") + "]")
          } else xh.push(bh);
          if (null === bh) return bh;
          if (void 0 === bh) return "undefined";
          if (rx(kh = bh) && Object.keys(kh).length > Bh.numOfKeysLimit || "function" == typeof kh || rx(kh) && Ux(kh, Bh.depthOfLimit)) return function(hh) {
            let bh = hh.toString();
            return Bh.stringLengthLimit && bh.length > Bh.stringLengthLimit && (bh = `${bh.slice(0,Bh.stringLengthLimit)}...`), bh
          }(bh);
          var kh;
          if ("bigint" == typeof bh) return bh.toString() + "n";
          if (bh instanceof Event) {
            const hh = {};
            for (const Bh in bh) {
              const xh = bh[Bh];
              hh[Bh] = Px(xh) ? yx(xh.length ? xh[0] : null) : xh
            }
            return hh
          }
          return bh instanceof Node ? bh instanceof HTMLElement ? bh ? bh.outerHTML : "" : bh.nodeName : bh instanceof Error ? bh.stack ? bh.stack + "\nEnd of stack for Error object" : bh.name + ": " + bh.message : bh
        }))
      }
      var Mx = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function Ex(hh, bh, Bh) {
        const xh = Bh ? Object.assign({}, Mx, Bh) : Mx,
          Vh = xh.logger;
        if (!Vh) return () => {};
        let kh;
        kh = "string" == typeof Vh ? bh[Vh] : Vh;
        let Oh = 0,
          vh = !1,
          Zh = !0;
        const Rh = [];
        if (xh.level.includes("error")) {
          const Bh = bh => {
            const Bh = bh.message;
            hh({
              level: "error",
              trace: Gx.parse(bh.error).map((hh => hh.toString())),
              payload: [Ax(Bh, xh.stringifyOptions)]
            })
          };
          bh.addEventListener("error", Bh), Rh.push((() => {
            bh.removeEventListener("error", Bh)
          }));
          const Vh = bh => {
            let Bh, Vh;
            bh.reason instanceof Error ? (Bh = bh.reason, Vh = [Ax(`Uncaught (in promise) ${Bh.name}: ${Bh.message}`, xh.stringifyOptions)]) : (Bh = new Error, Vh = [Ax("Uncaught (in promise)", xh.stringifyOptions), Ax(bh.reason, xh.stringifyOptions)]), hh({
              level: "error",
              trace: Gx.parse(Bh).map((hh => hh.toString())),
              payload: Vh
            })
          };
          bh.addEventListener("unhandledrejection", Vh), Rh.push((() => {
            bh.removeEventListener("unhandledrejection", Vh)
          }))
        }
        for (const oh of xh.level) Rh.push(nh(kh, oh));
        return () => {
          Zh = !1, Rh.forEach((hh => hh()))
        };

        function nh(bh, Bh) {
          return bh[Bh] ? function(Vh, kh) {
            try {
              if (!(kh in Vh)) return () => {};
              const Rh = Vh[kh],
                nh = {
                  next: Rh
                },
                oh = (Vh => function() {
                  for (var kh = arguments.length, Rh = new Array(kh), nh = 0; nh < kh; nh++) Rh[nh] = arguments[nh];
                  if (Vh.apply(bh, Rh), Zh && !("assert" === Bh && Rh[0] || vh)) {
                    vh = !0;
                    try {
                      const bh = Gx.parse(new Error).map((hh => hh.toString())).splice(1),
                        Vh = ("assert" === Bh ? Rh.slice(1) : Rh).map((hh => Ax(hh, xh.stringifyOptions)));
                      Oh++, xh.lengthThreshold > Oh ? hh({
                        level: Bh,
                        trace: bh,
                        payload: Vh
                      }) : Oh === xh.lengthThreshold && hh({
                        level: "warn",
                        trace: [],
                        payload: [Ax("The number of log records reached the threshold.")]
                      })
                    } catch (hh) {
                      Vh.apply(bh, ["rrweb logger error:", hh, ...Rh])
                    } finally {
                      vh = !1
                    }
                  }
                })((function() {
                  for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
                  return nh.next.apply(this, bh)
                }));
              return "function" == typeof oh && (oh.prototype = oh.prototype || {}, Object.defineProperties(oh, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: Rh
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: nh
                }
              })), Vh[kh] = oh, () => {
                if (Vh[kh] === oh) return void(Vh[kh] = nh.next);
                const hh = hh => {
                  var bh;
                  return "function" == typeof hh ? null !== (bh = hh.__rrweb_layer__) && void 0 !== bh ? bh : hh.__posthog_layer__ : void 0
                };
                let bh = Vh[kh],
                  Bh = hh(bh);
                for (; Bh;) {
                  if (Bh.next === oh) return void(Bh.next = nh.next);
                  bh = Bh.next, Bh = hh(bh)
                }
              }
            } catch (hh) {
              return () => {}
            }
          }(bh, Bh) : () => {}
        }
      }
      const ux = "u" > typeof window ? window : void 0,
        hV = "u" > typeof globalThis ? globalThis : ux,
        bV = null == hV ? void 0 : hV.document,
        BV = null == hV ? void 0 : hV.location;
      null != hV && hV.XMLHttpRequest && new hV.XMLHttpRequest;
      const xV = "undefined" != typeof globalThis ? globalThis : ux;
      xV && "undefined" == typeof self && (xV.self = xV), xV && "undefined" == typeof File && (xV.File = function() {});
      const VV = null != ux ? ux : {},
        kV = Object.prototype,
        OV = kV.hasOwnProperty,
        vV = kV.toString,
        ZV = Array.isArray || function(hh) {
          return "[object Array]" === vV.call(hh)
        },
        RV = hh => "function" == typeof hh,
        nV = hh => hh === Object(hh) && !ZV(hh),
        oV = hh => void 0 === hh,
        WV = hh => "[object String]" == vV.call(hh),
        TV = hh => null === hh,
        HV = hh => oV(hh) || TV(hh),
        tV = hh => "[object Number]" == vV.call(hh) && hh == hh,
        fV = hh => "[object Boolean]" === vV.call(hh),
        XV = hh => hh instanceof FormData;

      function KV(hh, bh, Bh, xh, Vh) {
        return bh > Bh && (xh.warn("min cannot be greater than max."), bh = Bh), tV(hh) ? hh > Bh ? (xh.warn(" cannot be  greater than max: " + Bh + ". Using max value instead."), Bh) : bh > hh ? (xh.warn(" cannot be less than min: " + bh + ". Using min value instead."), bh) : hh : (xh.warn(" must be a number. using max or fallback. max: " + Bh + ", fallback: " + Vh), KV(null != Vh ? Vh : Bh, bh, Bh, xh))
      }
      var mV = class {
        constructor(hh) {
          this.C = {}, this.I = hh.I, this.R = KV(hh.bucketSize, 0, 100, hh.A), this.$ = KV(hh.refillRate, 0, this.R, hh.A), this.O = KV(hh.refillInterval, 0, 864e5, hh.A)
        }
        F(hh, bh) {
          const Bh = Math.floor((bh - hh.lastAccess) / this.O);
          Bh > 0 && (hh.tokens = Math.min(hh.tokens + Bh * this.$, this.R), hh.lastAccess = hh.lastAccess + Bh * this.O)
        }
        consumeRateLimit(hh) {
          var bh;
          const Bh = Date.now(),
            xh = String(hh);
          let Vh = this.C[xh];
          return Vh ? this.F(Vh, Bh) : (Vh = {
            tokens: this.R,
            lastAccess: Bh
          }, this.C[xh] = Vh), 0 === Vh.tokens || (Vh.tokens--, 0 === Vh.tokens && (null === (bh = this.I) || void 0 === bh || bh.call(this, hh)), 0 === Vh.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function wV(hh) {
        return hh ? hh.split("#")[0] : hh
      }
      const lV = "NativeGzipValidationError";
      let CV;
      const iV = hh => {
          throw function(hh, bh) {
            const Bh = new Error(bh);
            try {
              Object.defineProperty(Bh, "name", {
                value: hh,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (hh) {}
            return Bh
          }(lV, `Native gzip produced invalid output: ${hh}`)
        },
        YV = (QV = kh((function*(hh, bh) {
          18 > hh.size && iV("too-short");
          const Bh = new Uint8Array(yield hh.slice(0, 10).arrayBuffer());
          var xh;
          (2 > (xh = Bh).length || 31 !== xh[0] || 139 !== xh[1] || 8 !== Bh[2]) && iV("invalid-header");
          const Vh = new DataView(yield hh.slice(hh.size - 8).arrayBuffer());
          Vh.getUint32(0, !0) !== (hh => {
            const bh = (() => {
              if (CV) return CV;
              CV = [];
              for (let hh = 0; 256 > hh; hh++) {
                let bh = hh;
                for (let hh = 0; 8 > hh; hh++) bh = 1 & bh ? 3988292384 ^ bh >>> 1 : bh >>> 1;
                CV[hh] = bh >>> 0
              }
              return CV
            })();
            let Bh = 4294967295;
            for (let xh = 0; hh.length > xh; xh++) Bh = bh[255 & (Bh ^ hh[xh])] ^ Bh >>> 8;
            return (4294967295 ^ Bh) >>> 0
          })(bh) && iV("invalid-crc");
          const kh = bh.length >>> 0;
          Vh.getUint32(4, !0) !== kh && iV("invalid-size")
        })), function(hh, bh) {
          return QV.apply(this, arguments)
        });
      var QV;

      function LV() {
        return LV = kh((function*(hh) {
          let bh = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            Bh = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const bh = (new TextEncoder).encode(hh),
              Bh = new globalThis.CompressionStream("gzip"),
              Vh = Bh.writable.getWriter(),
              Oh = Vh.write(bh).then((() => Vh.close())).catch((xh = kh((function*(hh) {
                try {
                  yield Vh.abort(hh)
                } catch (hh) {}
                throw hh
              })), function(hh) {
                return xh.apply(this, arguments)
              })),
              vh = new Response(Bh.readable).blob(),
              [Zh] = yield Promise.all([vh, Oh]);
            return yield YV(Zh, bh), Zh
          } catch (hh) {
            if (null == Bh ? void 0 : Bh.rethrow) throw hh;
            return bh && console.error("Failed to gzip compress data", hh), null
          }
          var xh
        })), LV.apply(this, arguments)
      }
      const pV = "0.9.4",
        dV = {
          DEBUG: !1,
          LIB_VERSION: pV,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: pV
        },
        IV = function(hh) {
          let {
            debugEnabled: bh
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const Bh = {
            N(Bh) {
              let xh;
              try {
                xh = typeof window > "u" ? void 0 : window
              } catch (hh) {
                return
              }
              for (var Vh = arguments.length, kh = new Array(Vh > 1 ? Vh - 1 : 0), Oh = 1; Oh < Vh; Oh++) kh[Oh - 1] = arguments[Oh];
              xh && (dV.DEBUG || xh.POSTHOG_DEBUG || bh) && !oV(xh.console) && xh.console && ("__rrweb_original__" in xh.console[Bh] ? xh.console[Bh].__rrweb_original__ : xh.console[Bh])(hh, ...kh)
            },
            debug() {
              for (var hh = arguments.length, bh = new Array(hh), xh = 0; xh < hh; xh++) bh[xh] = arguments[xh];
              Bh.N("debug", ...bh)
            },
            info() {
              for (var hh = arguments.length, bh = new Array(hh), xh = 0; xh < hh; xh++) bh[xh] = arguments[xh];
              Bh.N("log", ...bh)
            },
            warn() {
              for (var hh = arguments.length, bh = new Array(hh), xh = 0; xh < hh; xh++) bh[xh] = arguments[xh];
              Bh.N("warn", ...bh)
            },
            error() {
              for (var hh = arguments.length, bh = new Array(hh), xh = 0; xh < hh; xh++) bh[xh] = arguments[xh];
              Bh.N("error", ...bh)
            },
            critical() {
              for (var bh = arguments.length, Bh = new Array(bh), xh = 0; xh < bh; xh++) Bh[xh] = arguments[xh];
              console.error(hh, ...Bh)
            },
            uninitializedWarning(hh) {
              Bh.error(`You must initialize PostHog before calling ${hh}`)
            },
            createLogger: (bh, Bh) => IV(`${hh} ${bh}`, Bh)
          };
          return Bh
        },
        JV = IV("[PostHog.js]"),
        SV = JV.createLogger;

      function aV(hh, bh) {
        if (!HV(hh))
          if (ZV(hh)) hh.forEach(bh);
          else if (XV(hh)) hh.forEach(((hh, Bh) => bh(hh, Bh)));
        else
          for (const Bh in hh) OV.call(hh, Bh) && bh(hh[Bh], Bh)
      }

      function NV(hh, bh, Bh, xh) {
        const {
          capture: Vh = !1,
          passive: kh = !0
        } = null != xh ? xh : {};
        null == hh || hh.addEventListener(bh, Bh, {
          capture: Vh,
          passive: kh
        })
      }
      const gV = ["localhost", "127.0.0.1"],
        FV = hh => {
          const bh = null == bV ? void 0 : bV.createElement("a");
          return oV(bh) ? null : (bh.href = hh, bh)
        },
        sV = () => {},
        qV = hh => {
          var bh;
          if (RV(hh)) return null !== (bh = hh.__posthog_layer__) && void 0 !== bh ? bh : hh.__rrweb_layer__
        };

      function zV(hh, bh, Bh) {
        try {
          if (!(bh in hh)) return sV;
          const xh = {
              next: hh[bh]
            },
            Vh = Bh((function() {
              for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
              return xh.next.apply(this, bh)
            }));
          return RV(Vh) && (Vh.prototype = Vh.prototype || {}, Object.defineProperties(Vh, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: xh
            }
          })), hh[bh] = Vh, () => {
            if (hh[bh] === Vh) return void(hh[bh] = xh.next);
            let Bh = hh[bh],
              kh = qV(Bh);
            for (; kh;) {
              if (kh.next === Vh) return void(kh.next = xh.next);
              Bh = kh.next, kh = qV(Bh)
            }
          }
        } catch (hh) {
          return sV
        }
      }

      function cV(hh, bh) {
        var Bh;
        const xh = function(hh) {
            try {
              return "string" == typeof hh ? new URL(hh).hostname : "url" in hh ? new URL(hh.url).hostname : hh.hostname
            } catch (hh) {
              return null
            }
          }(hh),
          Vh = {
            hostname: xh,
            isHostDenied: !1
          };
        if (!(null === (Bh = bh.payloadHostDenyList) || void 0 === Bh ? void 0 : Bh.length) || !(null == xh ? void 0 : xh.trim().length)) return Vh;
        for (const kh of bh.payloadHostDenyList)
          if (xh.endsWith(kh)) return {
            hostname: xh,
            isHostDenied: !0
          };
        return Vh
      }

      function DV(hh) {
        var bh;
        const Bh = null == ux || null === (bh = ux.location) || void 0 === bh ? void 0 : bh.href;
        return oV(Bh) ? void 0 : function(hh, bh) {
          var Bh;
          const xh = null == hh || null === (Bh = hh.config) || void 0 === Bh ? void 0 : Bh.get_current_url;
          if (!RV(xh)) return bh;
          try {
            const hh = xh(bh);
            return WV(hh) && hh ? hh : bh
          } catch (hh) {
            return JV.error("Error in get_current_url, falling back to window.location.href", hh), bh
          }
        }(hh, Bh)
      }
      const jV = "$stored_person_properties",
        eV = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        GV = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        yV = [16, 15, 14, 13],
        PV = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        rV = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        UV = /[0-9A-Za-z_]/;

      function AV(hh) {
        let bh = 0,
          Bh = !1;
        for (let xh = hh.length - 1; xh >= 0; xh--) {
          let Vh = hh.charCodeAt(xh) - 48;
          Bh && (Vh *= 2, Vh > 9 && (Vh -= 9)), bh += Vh, Bh = !Bh
        }
        return bh % 10 == 0
      }
      const MV = 1e6;

      function EV(hh) {
        var bh;
        return Math.min(MV, null !== (bh = hh.payloadSizeLimitBytes) && void 0 !== bh ? bh : MV)
      }
      const uV = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: hh => hh,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: MV,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        hk = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        bk = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        Bk = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        xk = hh => {
          HV(hh) || aV(Object.keys(hh), (bh => {
            (hh => {
              const bh = hh.toLowerCase();
              return hk.includes(bh) || Bk.some((hh => bh.includes(hh)))
            })(bh) && (hh[bh] = "redacted")
          }))
        },
        Vk = ["/s/", "/e/", "/i/"];

      function kk(hh, bh, Bh, xh) {
        if (HV(hh)) return hh;
        let Vh = (null == bh ? void 0 : bh["content-length"]) || function(hh) {
          return new Blob([hh]).size
        }(hh);
        return WV(Vh) && (Vh = parseInt(Vh)), Vh > Bh ? `[SessionRecording] ${xh} body too large to record (${Vh} bytes)` : hh
      }

      function Ok(hh, bh) {
        if (HV(hh)) return hh;
        let Bh = hh;
        return function(hh) {
          let bh = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (HV(hh)) return !1;
          if (WV(hh)) {
            if (hh = hh.trim(), bh ? eV.test((hh || "").replace(/[- ]/g, "")) : function(hh) {
                let bh;
                for (GV.lastIndex = 0; bh = GV.exec(hh);) {
                  const hh = bh[2];
                  if (!hh) continue;
                  const Bh = hh.replace(/[- ]/g, "");
                  for (let bh = 0; Bh.length > bh; bh++)
                    for (const hh of yV) {
                      const xh = bh + hh;
                      if (Bh.length >= xh) {
                        const hh = Bh.slice(bh, xh);
                        if (eV.test(hh) && AV(hh)) return !0
                      }
                    }
                }
                return !1
              }(hh)) return !1;
            if (bh ? PV.test(hh) : function(hh) {
                let bh;
                for (rV.lastIndex = 0; bh = rV.exec(hh);) {
                  const hh = bh[1],
                    Bh = bh[3];
                  if (!(hh && Bh && UV.test(hh) && UV.test(Bh))) return !0
                }
                return !1
              }(hh)) return !1
          }
          return !0
        }(Bh, !1) || (Bh = "[SessionRecording] " + bh + " body redacted"), aV(bk, (hh => {
          (null == Bh ? void 0 : Bh.length) && -1 !== (null == Bh ? void 0 : Bh.indexOf(hh)) && (Bh = "[SessionRecording] " + bh + " body redacted as might contain: " + hh)
        })), Bh
      }
      const vk = new WeakSet,
        Zk = SV("[Recorder]"),
        Rk = hh => "navigation" === hh.entryType,
        nk = hh => "resource" === hh.entryType,
        Wk = () => {};

      function Tk(hh, bh) {
        var Bh;
        return Rk(bh) && "complete" === (null === (Bh = hh.document) || void 0 === Bh ? void 0 : Bh.readyState) && bh.loadEventEnd > 0
      }

      function Hk(hh, bh) {
        return bh.recordInitialRequests ? hh.performance.getEntries().filter((Bh => Tk(hh, Bh) || nk(Bh) && bh.initiatorTypes.includes(Bh.initiatorType))) : bh.performanceEntryTypeToObserve.includes("navigation") ? function(hh) {
          var bh;
          return "complete" !== (null === (bh = hh.document) || void 0 === bh ? void 0 : bh.readyState) ? [] : hh.performance.getEntriesByType("navigation").filter((bh => Tk(hh, bh)))
        }(hh) : []
      }

      function tk(hh, bh) {
        return !!bh && (fV(bh) || bh[hh])
      }

      function fk(hh) {
        if ("undefined" == typeof Request) return !1;
        if (hh instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(hh)
        } catch (hh) {
          return !1
        }
      }
      const Xk = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function Kk(hh) {
        let {
          type: bh,
          recordBody: Bh,
          headers: xh,
          url: Vh
        } = hh;

        function kh(hh) {
          const bh = Object.keys(xh).find((hh => "content-type" === hh.toLowerCase())),
            Bh = bh && xh[bh];
          return hh.some((hh => null == Bh ? void 0 : Bh.toLowerCase().includes(hh)))
        }
        if (!Bh) return !1;
        if (function hh(bh) {
            try {
              return "string" == typeof bh ? bh.startsWith("blob:") : bh instanceof URL ? "blob:" === bh.protocol : !!fk(bh) && hh(bh.url)
            } catch (hh) {
              return !1
            }
          }(Vh)) return !1;
        if (kh(Xk)) return !1;
        if (fV(Bh)) return !0;
        if (ZV(Bh)) return kh(Bh);
        const Oh = Bh[bh];
        return fV(Oh) ? Oh : kh(Oh)
      }

      function mk(hh, bh, Bh, xh, Vh) {
        return wk.apply(this, arguments)
      }

      function wk() {
        return wk = kh((function*(hh, bh, Bh, xh, Vh) {
          let kh = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (kh > 10) return Zk.warn("Failed to get performance entry for request", {
            url: Bh,
            initiatorType: bh
          }), null;
          const Oh = function(hh, bh) {
            for (let Bh = hh.length - 1; Bh >= 0; Bh -= 1)
              if (bh(hh[Bh])) return hh[Bh]
          }(hh.performance.getEntriesByName(Bh), (hh => nk(hh) && hh.initiatorType === bh && (oV(xh) || hh.startTime >= xh) && (oV(Vh) || Vh >= hh.startTime)));
          return Oh || (yield new Promise((hh => setTimeout(hh, 50 * kh))), mk(hh, bh, Bh, xh, Vh, kh + 1))
        })), wk.apply(this, arguments)
      }

      function lk(hh) {
        let {
          body: bh,
          options: Bh,
          url: xh
        } = hh;
        if (HV(bh)) return null;
        const {
          hostname: Vh,
          isHostDenied: kh
        } = cV(xh, Bh);
        if (kh) return Vh + " is in deny list";
        if (WV(bh)) return bh;
        if ((hh => "u" > typeof Document && hh instanceof Document)(bh)) return bh.textContent;
        if (XV(bh)) return function(hh) {
          let bh, Bh, xh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const Vh = [];
          return aV(hh, (function(hh, xh) {
            oV(hh) || oV(xh) || "undefined" === xh || (bh = encodeURIComponent((hh => hh instanceof File)(hh) ? hh.name : hh.toString()), Bh = encodeURIComponent(xh), Vh[Vh.length] = Bh + "=" + bh)
          })), Vh.join(xh)
        }(bh);
        if (nV(bh)) try {
          return JSON.stringify(bh)
        } catch (bh) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(bh)
      }

      function Ck(hh, bh) {
        let {
          entry: Bh,
          method: Vh,
          status: kh,
          networkRequest: Oh,
          isInitial: vh,
          start: Zh,
          end: Rh,
          url: nh,
          initiatorType: oh
        } = bh;
        Zh = Bh ? Bh.startTime : Zh, Rh = Bh ? Bh.responseEnd : Rh;
        const Wh = Math.floor(Date.now() - hh.performance.now()),
          Th = Math.floor(Wh + (Zh || 0)),
          Hh = [xh(xh({}, Bh ? JSON.parse(JSON.stringify(Bh.toJSON())) : {
            name: nh
          }), {}, {
            startTime: oV(Zh) ? void 0 : Math.round(Zh),
            endTime: oV(Rh) ? void 0 : Math.round(Rh),
            timeOrigin: Wh,
            timestamp: Th,
            method: Vh,
            initiatorType: oh || (Bh ? Bh.initiatorType : void 0),
            status: kh,
            requestHeaders: Oh.requestHeaders,
            requestBody: Oh.requestBody,
            responseHeaders: Oh.responseHeaders,
            responseBody: Oh.responseBody,
            isInitial: vh
          })];
        if ((hh => !TV(hh) && ("navigation" === hh.entryType || "resource" === hh.entryType))(Bh))
          for (const xh of Bh.serverTiming || []) Hh.push({
            timeOrigin: Wh,
            timestamp: Th,
            startTime: Math.round(Bh.startTime),
            name: xh.name,
            duration: xh.duration,
            entryType: "serverTiming"
          });
        return Hh
      }
      const ik = ["video/", "audio/"];

      function Yk(hh) {
        return nV(hh) && RV(hh.getReader) && RV(hh.tee)
      }
      const Qk = "[SessionReplay] Timeout while trying to read body",
        Lk = "[SessionReplay] Failed to read body";

      function pk(hh) {
        return `${Lk}: ${hh}`
      }

      function dk(hh) {
        return `[SessionReplay] Body too large to record (> ${hh} bytes)`
      }

      function Ik(hh, bh) {
        if (!bh.streamNetworkBody) return function(hh) {
          return new Promise((bh => {
            const Bh = setTimeout((() => bh(Qk)), 500);
            try {
              hh.clone().text().then((hh => bh(hh)), (hh => bh(pk(hh)))).finally((() => clearTimeout(Bh)))
            } catch (hh) {
              clearTimeout(Bh), bh(Lk)
            }
          }))
        }(hh);
        const Bh = EV(bh);
        return function(hh, bh) {
          try {
            var Bh, xh;
            const Vh = null === (Bh = hh.headers) || void 0 === Bh || null === (xh = Bh.get) || void 0 === xh ? void 0 : xh.call(Bh, "content-length");
            if (!Vh) return !1;
            const kh = parseInt(Vh, 10);
            return Number.isFinite(kh) && kh > bh
          } catch (hh) {
            return !1
          }
        }(hh, Bh) ? Promise.resolve(dk(Bh)) : function(hh, bh) {
          return new Promise((Bh => {
            let xh, Vh = !1;

            function kh() {
              try {
                null == xh || xh.cancel().catch((() => {}))
              } catch (hh) {}
            }

            function Oh(hh) {
              Vh || (Vh = !0, clearTimeout(vh), kh(), Bh(hh))
            }
            const vh = setTimeout((() => Oh(Qk)), 500);
            let Zh;
            try {
              Zh = hh.clone()
            } catch (hh) {
              return void Oh(Lk)
            }
            const Rh = Zh.body;
            if (!Yk(Rh) || "undefined" == typeof TextDecoder) {
              try {
                Zh.text().then((hh => Oh(hh)), (hh => Oh(pk(hh))))
              } catch (hh) {
                Oh(Lk)
              }
              return
            }
            try {
              xh = Rh.getReader()
            } catch (hh) {
              return void Oh(Lk)
            }
            const nh = [];
            let oh = 0;
            ! function hh() {
              xh.read().then((Bh => {
                let {
                  done: xh,
                  value: vh
                } = Bh;
                if (Vh) kh();
                else if (xh) Oh((new TextDecoder).decode(function(hh, bh) {
                  const Bh = new Uint8Array(bh);
                  let xh = 0;
                  for (const Vh of hh) Bh.set(Vh, xh), xh += Vh.byteLength;
                  return Bh
                }(nh, oh)));
                else {
                  if (vh) {
                    if (oh + vh.byteLength > bh) return void Oh(dk(bh));
                    oh += vh.byteLength, nh.push(vh)
                  }
                  hh()
                }
              }), (hh => Oh(pk(hh))))
            }()
          }))
        }(hh, Bh)
      }

      function Jk(hh) {
        return Sk.apply(this, arguments)
      }

      function Sk() {
        return (Sk = kh((function*(hh) {
          let {
            r: bh,
            options: Bh,
            url: xh
          } = hh;
          const {
            hostname: Vh,
            isHostDenied: kh
          } = cV(xh, Bh);
          return kh ? Promise.resolve(Vh + " is in deny list") : Ik(bh, Bh)
        }))).apply(this, arguments)
      }

      function ak(hh) {
        return Nk.apply(this, arguments)
      }

      function Nk() {
        return (Nk = kh((function*(hh) {
          let {
            r: bh,
            options: Bh,
            url: xh
          } = hh;
          const Vh = function(hh) {
            let {
              r: bh,
              options: Bh,
              url: xh
            } = hh;
            var Vh;
            if ("chunked" === bh.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const kh = null === (Vh = bh.headers.get("Content-Type")) || void 0 === Vh ? void 0 : Vh.toLowerCase(),
              Oh = ik.some((hh => null == kh ? void 0 : kh.startsWith(hh)));
            if (kh && Oh) return `Content-Type ${kh} is not supported`;
            const {
              hostname: vh,
              isHostDenied: Zh
            } = cV(xh, Bh);
            return Zh ? vh + " is in deny list" : null
          }({
            r: bh,
            options: Bh,
            url: xh
          });
          return TV(Vh) ? Ik(bh, Bh) : Promise.resolve(Vh)
        }))).apply(this, arguments)
      }
      let gk = null;

      function Fk(hh, bh, Bh) {
        if (!("performance" in bh)) return () => {};
        if (gk) return Zk.warn("Network observer already initialised, doing nothing"), () => {};
        const Vh = Bh ? Object.assign({}, uV, Bh) : uV;
        let Oh = !0,
          vh = !1;
        const Zh = bh => {
            if (!Oh) return;
            const Bh = [];
            let kh = !1;
            bh.requests.forEach((hh => {
              const bh = "serverTiming" === hh.entryType;
              if (bh && kh) return;
              let xh;
              try {
                xh = Vh.maskRequestFn(hh)
              } catch (hh) {
                return vh || (vh = !0, Zk.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(bh || (kh = !0))
              }
              bh || (kh = !xh || (hh => !!hh && vk.has(hh))(xh)), xh && Bh.push(xh)
            })), Bh.length > 0 && hh(xh(xh({}, bh), {}, {
              requests: Bh
            }))
          },
          Rh = function(hh, bh, Bh) {
            try {
              hh({
                requests: Hk(bh, Bh).flatMap((hh => Ck(bh, {
                  entry: hh,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (hh) {
              Zk.error("Failed to capture initial performance entries for network capture", hh)
            }
            const xh = bh.PerformanceObserver,
              Vh = null == xh ? void 0 : xh.supportedEntryTypes;
            if (!xh || !ZV(Vh)) return;
            const kh = Vh.filter((hh => Bh.performanceEntryTypeToObserve.includes(hh)));
            if (!kh.length) return;
            const Oh = new xh((xh => {
              hh({
                requests: xh.getEntries().filter((hh => Rk(hh) || nk(hh) && Bh.initiatorTypes.includes(hh.initiatorType) && (hh => !Bh.recordBody && !Bh.recordHeaders || "xmlhttprequest" !== hh.initiatorType && "fetch" !== hh.initiatorType)(hh))).flatMap((hh => Ck(bh, {
                  entry: hh,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return Oh.observe({
              entryTypes: kh
            }), () => {
              Oh.disconnect()
            }
          }(Zh, bh, Vh),
          nh = Vh.recordHeaders || Vh.recordBody;
        if (!Rh && !nh) return Oh = !1, Wk;
        let oh = () => {},
          Wh = () => {};
        return nh && (oh = function(hh, bh, Bh) {
          if (!Bh.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const xh = tk("request", Bh.recordHeaders),
            Vh = tk("response", Bh.recordHeaders),
            kh = zV(bh.XMLHttpRequest.prototype, "open", (kh => function(Oh, vh) {
              let Zh = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                Rh = arguments.length > 3 ? arguments[3] : void 0,
                nh = arguments.length > 4 ? arguments[4] : void 0;
              const oh = this;
              try {
                const kh = new Request(vh),
                  Zh = {};
                let Rh, nh;
                const Wh = {},
                  Th = oh.setRequestHeader.bind(oh);
                oh.setRequestHeader = (hh, bh) => (Wh[hh] = bh, Th(hh, bh)), xh && (Zh.requestHeaders = Wh);
                const Hh = oh.send.bind(oh);
                oh.send = hh => (Kk({
                  type: "request",
                  headers: Wh,
                  url: vh,
                  recordBody: Bh.recordBody
                }) && (Zh.requestBody = lk({
                  body: hh,
                  options: Bh,
                  url: vh
                })), Rh = bh.performance.now(), Hh(hh));
                const th = () => {
                    oh.removeEventListener("readystatechange", fh), oh.removeEventListener("error", th), oh.removeEventListener("abort", th), oh.removeEventListener("timeout", th)
                  },
                  fh = () => {
                    if (oh.readyState !== oh.DONE) return;
                    th(), nh = bh.performance.now();
                    const xh = {};
                    oh.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((hh => {
                      const bh = hh.split(": "),
                        Bh = bh.shift(),
                        Vh = bh.join(": ");
                      Bh && (xh[Bh] = Vh)
                    })), Vh && (Zh.responseHeaders = xh), Kk({
                      type: "response",
                      headers: xh,
                      url: vh,
                      recordBody: Bh.recordBody
                    }) && (Zh.responseBody = lk({
                      body: oh.response,
                      options: Bh,
                      url: vh
                    })), mk(bh, "xmlhttprequest", kh.url, Rh, nh).then((Bh => {
                      hh({
                        requests: Ck(bh, {
                          entry: Bh,
                          method: Oh,
                          status: null == oh ? void 0 : oh.status,
                          networkRequest: Zh,
                          start: Rh,
                          end: nh,
                          url: vh.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                oh.addEventListener("readystatechange", fh), oh.addEventListener("error", th), oh.addEventListener("abort", th), oh.addEventListener("timeout", th)
              } catch (hh) {
                Zk.error("Failed to instrument XHR for network capture", hh)
              }
              kh.call(oh, Oh, vh.toString(), Zh, Rh, nh)
            }));
          return () => {
            kh()
          }
        }(Zh, bh, Vh), Wh = !0 === Vh.captureFetchSynchronously ? function(hh, bh, Bh) {
          if (!Bh.initiatorTypes.includes("fetch")) return () => {};
          const xh = tk("request", Bh.recordHeaders),
            Vh = tk("response", Bh.recordHeaders),
            Oh = zV(bh, "fetch", (Oh => function(vh, Zh) {
              let Rh;
              try {
                Rh = new Request(vh, Zh)
              } catch (hh) {
                Zk.error("Failed to instrument fetch for network capture", hh);
                try {
                  return Promise.resolve(Oh(vh, Zh))
                } catch (hh) {
                  return new Promise(((Bh, xh) => xh(hh)))
                }
              }
              const nh = {};
              let oh, Wh;
              const Th = kh((function*() {
                  try {
                    const hh = {};
                    Rh.headers.forEach(((bh, Bh) => {
                      hh[Bh] = bh
                    })), xh && (nh.requestHeaders = hh), !Yk(null == Zh ? void 0 : Zh.body) && Kk({
                      type: "request",
                      headers: hh,
                      url: vh,
                      recordBody: Bh.recordBody
                    }) && (nh.requestBody = yield Jk({
                      r: Rh,
                      options: Bh,
                      url: vh
                    }))
                  } catch (hh) {
                    Zk.error("Failed to record fetch request for network capture", hh)
                  }
                }))(),
                Hh = (th = kh((function*(hh) {
                  try {
                    const bh = {};
                    hh.headers.forEach(((hh, Bh) => {
                      bh[Bh] = hh
                    })), Vh && (nh.responseHeaders = bh), Kk({
                      type: "response",
                      headers: bh,
                      url: vh,
                      recordBody: Bh.recordBody
                    }) && (nh.responseBody = yield ak({
                      r: hh,
                      options: Bh,
                      url: vh
                    }))
                  } catch (hh) {
                    Zk.error("Failed to record fetch response for network capture", hh)
                  }
                })), function(hh) {
                  return th.apply(this, arguments)
                });
              var th;
              try {
                oh = bh.performance.now()
              } catch (hh) {}
              let fh;
              try {
                fh = fk(vh) ? Oh(Rh) : Oh(vh, Zh)
              } catch (hh) {
                fh = new Promise(((Bh, xh) => xh(hh)))
              }
              const Xh = Promise.resolve(fh).then((hh => {
                try {
                  Wh = bh.performance.now()
                } catch (hh) {}
                return {
                  status: "fulfilled",
                  response: hh
                }
              }), (hh => ({
                status: "rejected",
                error: hh
              })));
              return kh((function*() {
                let Bh;
                try {
                  yield Th;
                  const hh = yield Xh;
                  if ("rejected" === hh.status) throw hh.error;
                  return Bh = hh.response, yield Hh(Bh), Bh
                } finally {
                  (xh = Bh, mk(bh, "fetch", Rh.url, oh, Wh).then((Bh => {
                    hh({
                      requests: Ck(bh, {
                        entry: Bh,
                        method: Rh.method,
                        status: null == xh ? void 0 : xh.status,
                        networkRequest: nh,
                        start: oh,
                        end: Wh,
                        url: Rh.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var xh
              }))()
            }));
          return () => {
            Oh()
          }
        }(Zh, bh, Vh) : function(hh, bh, Bh) {
          if (!Bh.initiatorTypes.includes("fetch")) return () => {};
          const xh = tk("request", Bh.recordHeaders),
            Vh = tk("response", Bh.recordHeaders),
            Oh = zV(bh, "fetch", (Oh => function() {
              var vh = kh((function*(kh, vh) {
                let Zh, Rh;
                try {
                  Zh = new Request(kh, vh)
                } catch (hh) {
                  return Zk.error("Failed to instrument fetch for network capture", hh), Oh(kh, vh)
                }
                const nh = {};
                let oh, Wh;
                try {
                  try {
                    const hh = {};
                    Zh.headers.forEach(((bh, Bh) => {
                      hh[Bh] = bh
                    })), xh && (nh.requestHeaders = hh), !Yk(null == vh ? void 0 : vh.body) && Kk({
                      type: "request",
                      headers: hh,
                      url: kh,
                      recordBody: Bh.recordBody
                    }) && (nh.requestBody = yield Jk({
                      r: Zh,
                      options: Bh,
                      url: kh
                    }))
                  } catch (hh) {
                    Zk.error("Failed to record fetch request for network capture", hh)
                  }
                  oh = bh.performance.now(), Rh = fk(kh) ? yield Oh(Zh): yield Oh(kh, vh), Wh = bh.performance.now();
                  try {
                    const hh = {};
                    Rh.headers.forEach(((bh, Bh) => {
                      hh[Bh] = bh
                    })), Vh && (nh.responseHeaders = hh), Kk({
                      type: "response",
                      headers: hh,
                      url: kh,
                      recordBody: Bh.recordBody
                    }) && (nh.responseBody = yield ak({
                      r: Rh,
                      options: Bh,
                      url: kh
                    }))
                  } catch (hh) {
                    Zk.error("Failed to record fetch response for network capture", hh)
                  }
                  return Rh
                } finally {
                  mk(bh, "fetch", Zh.url, oh, Wh).then((Bh => {
                    hh({
                      requests: Ck(bh, {
                        entry: Bh,
                        method: Zh.method,
                        status: null == Rh ? void 0 : Rh.status,
                        networkRequest: nh,
                        start: oh,
                        end: Wh,
                        url: Zh.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(hh, bh) {
                return vh.apply(this, arguments)
              }
            }()));
          return () => {
            Oh()
          }
        }(Zh, bh, Vh)), gk = () => {
          Oh = !1, null == Rh || Rh(), oh(), Wh(), gk = null
        }, gk
      }
      const sk = "$replay_override_sampling",
        qk = "$replay_override_linked_flag",
        zk = "$replay_override_url_trigger",
        ck = "$replay_override_event_trigger",
        Dk = "$session_is_sampled",
        jk = "$session_recording_url_trigger_activated_session",
        ek = "$session_recording_event_trigger_activated_session",
        Gk = "$posthog_sr_group_event_trigger_",
        yk = "$posthog_sr_group_url_trigger_",
        Pk = "$sess_rec_flush_size",
        rk = "$sdk_debug_replay_event_trigger_status",
        Uk = "$sdk_debug_replay_linked_flag_trigger_status",
        Ak = "$sdk_debug_replay_matched_recording_trigger_groups",
        Mk = "$sdk_debug_replay_pending_trigger_conditions",
        Ek = "$sdk_debug_replay_remote_trigger_matching_config",
        uk = "$sdk_debug_replay_trigger_groups_count",
        hO = "$sdk_debug_replay_url_trigger_status",
        bO = "$sdk_debug_rrweb_attached",
        BO = "$sdk_debug_rrweb_start_attempted",
        xO = "$session_recording_start_reason",
        VO = "disabled",
        kO = "sampled",
        OO = "active",
        vO = "buffering",
        ZO = "paused",
        RO = "rrweb_error",
        nO = "trigger_activated",
        oO = "trigger_pending",
        WO = "trigger_disabled";

      function TO(hh, bh, Bh, xh, Vh, kh) {
        return 0 === bh ? WO : (null == hh ? void 0 : hh.get_property(Bh ? xh + Bh : Vh)) === kh ? nO : oO
      }

      function HO(hh, bh, Bh) {
        return bh.some((bh => {
          var xh;
          return "regex" === bh.matching && (null !== (xh = null == Bh ? void 0 : Bh.get(bh.url)) && void 0 !== xh ? xh : new RegExp(bh.url)).test(hh)
        }))
      }

      function tO(hh) {
        return hh.includes("trigger_activated") ? nO : hh.includes("trigger_pending") ? oO : WO
      }

      function fO(hh) {
        const bh = new Set(hh);
        switch (bh.delete(WO), bh.size) {
          case 0:
            return WO;
          case 1:
            return Array.from(bh)[0];
          default:
            return oO
        }
      }
      var XO = class {
          constructor(hh) {
            this.q = hh
          }
          triggerStatus(hh) {
            return tO(this.q.map((bh => bh.triggerStatus(hh))))
          }
          triggerStatusNoSideEffects(hh) {
            return tO(this.q.map((bh => bh.triggerStatusNoSideEffects(hh))))
          }
          stop() {
            this.q.forEach((hh => hh.stop()))
          }
        },
        KO = class {
          constructor(hh) {
            this.q = hh
          }
          triggerStatus(hh) {
            return fO(this.q.map((bh => bh.triggerStatus(hh))))
          }
          triggerStatusNoSideEffects(hh) {
            return fO(this.q.map((bh => bh.triggerStatusNoSideEffects(hh))))
          }
          stop() {
            this.q.forEach((hh => hh.stop()))
          }
        },
        mO = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return nO
          }
          stop() {}
        };
      const wO = hh => "sessionRecording" in hh;
      var lO = class {
          constructor(hh, bh) {
            this._instance = hh, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = bh
          }
          onConfig(hh) {
            var bh, Bh;
            this.j = (wO(hh) ? nV(hh.sessionRecording) ? null === (bh = hh.sessionRecording) || void 0 === bh ? void 0 : bh.urlTriggers : [] : null == hh ? void 0 : hh.urlTriggers) || [], this.B = (wO(hh) ? nV(hh.sessionRecording) ? null === (Bh = hh.sessionRecording) || void 0 === Bh ? void 0 : Bh.urlBlocklist : [] : null == hh ? void 0 : hh.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const hh of this.j)
              if ("regex" === hh.matching && !this.H.has(hh.url)) try {
                this.H.set(hh.url, new RegExp(hh.url))
              } catch (bh) {
                JV.error("Invalid URL trigger regex pattern:", hh.url, bh)
              }
            for (const hh of this.B)
              if ("regex" === hh.matching && !this.U.has(hh.url)) try {
                this.U.set(hh.url, new RegExp(hh.url))
              } catch (bh) {
                JV.error("Invalid URL blocklist regex pattern:", hh.url, bh)
              }
          }
          onRemoteConfig(hh) {
            this.onConfig(hh)
          }
          Z(hh) {
            return TO(this._instance, this.j.length, this.V, yk, jk, hh)
          }
          triggerStatus(hh) {
            const bh = this.triggerStatusNoSideEffects(hh);
            return this._instance.register_for_session({
              [hO]: bh
            }), bh
          }
          triggerStatusNoSideEffects(hh) {
            return this.Z(hh)
          }
          isCurrentUrlBlocked() {
            const hh = DV(this._instance);
            if (!hh) return !1;
            try {
              return HO(hh, this.B, this.U)
            } catch (hh) {
              return !0
            }
          }
          checkUrlBlocklist(hh, bh) {
            const Bh = DV(this._instance);
            if (!Bh) return;
            if (Bh === this.W) return;
            this.W = Bh;
            const xh = this.urlBlocked,
              Vh = HO(Bh, this.B, this.U);
            xh && Vh || (Vh && !xh ? hh() : !Vh && xh && bh())
          }
          checkUrlTriggerConditions(hh, bh, Bh, xh) {
            const Vh = DV(this._instance);
            if (!Vh) return;
            if (Vh === this.W) return;
            this.W = Vh;
            const kh = this.urlBlocked,
              Oh = HO(Vh, this.B, this.U);
            Oh && !kh ? hh() : !Oh && kh && bh();
            const vh = this.Z(xh) === nO,
              Zh = HO(Vh, this.j, this.H);
            !vh && Zh && Bh("url", Vh)
          }
          stop() {
            this.W = ""
          }
        },
        CO = class {
          constructor(hh) {
            this._instance = hh, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const hh = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [Uk]: hh
            }), hh
          }
          triggerStatusNoSideEffects() {
            let hh = oO;
            return HV(this.linkedFlag) && (hh = WO), this.linkedFlagSeen && (hh = nO), hh
          }
          onConfig(hh, bh) {
            var Bh;
            if (this.linkedFlag = (wO(hh) ? nV(hh.sessionRecording) ? null === (Bh = hh.sessionRecording) || void 0 === Bh ? void 0 : Bh.linkedFlag : null : null == hh ? void 0 : hh.linkedFlag) || null, !HV(this.linkedFlag) && !this.linkedFlagSeen) {
              const hh = WV(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                Bh = WV(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((xh, Vh) => {
                let kh = !1;
                if (nV(Vh) && hh in Vh) {
                  const bh = Vh[hh];
                  kh = fV(bh) ? !0 === bh : Bh ? bh === Bh : !!bh
                }
                const Oh = kh && !this.linkedFlagSeen;
                this.linkedFlagSeen = kh, Oh && bh(hh, Bh)
              }))
            }
          }
          onRemoteConfig(hh, bh) {
            this.onConfig(hh, bh)
          }
          stop() {
            this.J()
          }
        },
        iO = class {
          constructor(hh, bh) {
            this._instance = hh, this.K = [], this.V = bh
          }
          onConfig(hh) {
            var bh;
            this.K = (wO(hh) ? nV(hh.sessionRecording) ? null === (bh = hh.sessionRecording) || void 0 === bh ? void 0 : bh.eventTriggers : [] : null == hh ? void 0 : hh.eventTriggers) || []
          }
          onRemoteConfig(hh) {
            this.onConfig(hh)
          }
          X(hh) {
            return TO(this._instance, this.K.length, this.V, Gk, ek, hh)
          }
          triggerStatus(hh) {
            const bh = this.triggerStatusNoSideEffects(hh);
            return this._instance.register_for_session({
              [rk]: bh
            }), bh
          }
          triggerStatusNoSideEffects(hh) {
            return this.X(hh)
          }
          checkEventTriggerConditions(hh, bh, Bh) {
            if (0 === this.K.length) return;
            const xh = this.X(Bh) === nO,
              Vh = this.K.includes(hh);
            !xh && Vh && bh("event", hh)
          }
          stop() {}
        },
        YO = class {
          constructor(hh, bh, Bh) {
            if (this._instance = hh, this.group = bh, this.Y = new lO(hh, bh.id), this.tt = new iO(hh, bh.id), this.et = new CO(hh), bh.conditions.events && bh.conditions.events.length > 0 || bh.conditions.urls && bh.conditions.urls.length > 0 || bh.conditions.flag) {
              const hh = (bh.conditions.events || []).map((hh => hh.name)),
                xh = {
                  urlTriggers: bh.conditions.urls || [],
                  eventTriggers: hh,
                  linkedFlag: bh.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(xh), this.tt.onConfig(xh), this.et.onConfig(xh, Bh);
              const Vh = [this.tt, this.Y, this.et];
              this.nt = "any" === bh.conditions.matchType ? new XO(Vh) : new KO(Vh)
            } else this.nt = new mO
          }
          triggerStatus(hh) {
            return this.nt.triggerStatus(hh)
          }
          triggerStatusNoSideEffects(hh) {
            return this.nt.triggerStatusNoSideEffects(hh)
          }
          getPendingTriggerConditions(hh) {
            return "trigger_pending" !== this.triggerStatusNoSideEffects(hh) ? [] : [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(hh)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(hh)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((hh => {
              let {
                status: bh
              } = hh;
              return bh === oO
            })).map((hh => {
              let {
                label: bh
              } = hh;
              return bh
            }))
          }
          checkEventTriggerConditions(hh, bh, Bh) {
            this.tt.checkEventTriggerConditions(hh, bh, Bh)
          }
          checkUrlTriggerConditions(hh, bh, Bh, xh) {
            this.Y.checkUrlTriggerConditions(hh, bh, Bh, xh)
          }
          activateTrigger(hh, bh) {
            var Bh;
            const xh = "url" === hh ? yk + this.group.id : Gk + this.group.id;
            null === (Bh = this._instance.persistence) || void 0 === Bh || Bh.register({
              [xh]: bh
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function QO(hh) {
        if (hh.rrwebError) return RO;
        if (!hh.receivedFlags) return vO;
        if (!hh.isRecordingEnabled) return VO;
        if (hh.urlTriggerMatching.urlBlocked) return ZO;
        const bh = !0 === hh.isSampled,
          Bh = new XO([hh.eventTriggerMatching, hh.urlTriggerMatching, hh.linkedFlagMatching]).triggerStatus(hh.sessionId);
        return bh ? kO : "trigger_activated" === Bh ? OO : "trigger_pending" === Bh ? vO : !1 === hh.isSampled ? VO : OO
      }

      function LO(hh) {
        if (hh.rrwebError) return RO;
        if (!hh.receivedFlags) return vO;
        if (!hh.isRecordingEnabled) return VO;
        if (hh.urlTriggerMatching.urlBlocked) return ZO;
        const bh = new KO([hh.eventTriggerMatching, hh.urlTriggerMatching, hh.linkedFlagMatching]).triggerStatus(hh.sessionId),
          Bh = bh !== WO,
          xh = fV(hh.isSampled);
        return Bh && "trigger_pending" === bh ? vO : Bh && "trigger_disabled" === bh || xh && !hh.isSampled ? VO : !0 === hh.isSampled ? kO : OO
      }

      function pO() {
        const hh = [];
        return function(bh, Bh) {
          if (nV(Bh) || ZV(Bh)) {
            for (; hh.length > 0 && hh[hh.length - 1] !== this;) hh.pop();
            return hh.includes(Bh) ? "[Circular]" : (hh.push(Bh), Bh)
          }
          return Bh
        }
      }

      function dO(hh) {
        try {
          const bh = JSON.stringify(hh, pO());
          return bh ? new Blob([bh]).size : 0
        } catch (hh) {
          return -1
        }
      }

      function IO(hh) {
        if (TV(hh)) return 4;
        if (oV(hh)) return 0;
        switch (typeof hh) {
          case "string":
            return hh.length + 2;
          case "number":
            return String(hh).length;
          case "boolean":
            return hh ? 4 : 5;
          case "object": {
            if (ZV(hh)) {
              let bh = 2;
              for (let Bh = 0; hh.length > Bh; Bh++) {
                Bh > 0 && (bh += 1);
                const xh = hh[Bh];
                bh += oV(xh) || TV(xh) ? 4 : IO(xh)
              }
              return bh
            }
            const bh = hh;
            let Bh = 2,
              xh = !0;
            for (const hh in bh) {
              if (!{}.hasOwnProperty.call(bh, hh)) continue;
              const Vh = bh[hh];
              oV(Vh) || (xh || (Bh += 1), xh = !1, Bh += hh.length + 3 + IO(Vh))
            }
            return Bh
          }
          default:
            return 0
        }
      }

      function JO(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (hh.size >= bh && hh.data.length > 1) {
          const bh = Math.floor(hh.data.length / 2),
            Bh = hh.sizes.slice(0, bh),
            xh = hh.sizes.slice(bh);
          return [JO({
            size: Bh.reduce(((hh, bh) => hh + bh), 0),
            data: hh.data.slice(0, bh),
            sizes: Bh,
            sessionId: hh.sessionId,
            windowId: hh.windowId
          }), JO({
            size: xh.reduce(((hh, bh) => hh + bh), 0),
            data: hh.data.slice(bh),
            sizes: xh,
            sessionId: hh.sessionId,
            windowId: hh.windowId
          })].flatMap((hh => hh))
        }
        return [hh]
      }
      var SO = Uint8Array,
        aO = Uint16Array,
        NO = Uint32Array,
        gO = new SO([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        FO = new SO([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        sO = new SO([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        qO = function(hh, bh) {
          for (var Bh = new aO(31), xh = 0; 31 > xh; ++xh) Bh[xh] = bh += 1 << hh[xh - 1];
          var Vh = new NO(Bh[30]);
          for (xh = 1; 30 > xh; ++xh)
            for (var kh = Bh[xh]; Bh[xh + 1] > kh; ++kh) Vh[kh] = kh - Bh[xh] << 5 | xh;
          return [Bh, Vh]
        },
        zO = qO(gO, 2),
        cO = zO[1];
      zO[0][28] = 258, cO[258] = 28;
      for (var DO = qO(FO, 0)[1], jO = new aO(32768), eO = 0; 32768 > eO; ++eO) {
        var GO = (43690 & eO) >>> 1 | (21845 & eO) << 1;
        jO[eO] = ((65280 & (GO = (61680 & (GO = (52428 & GO) >>> 2 | (13107 & GO) << 2)) >>> 4 | (3855 & GO) << 4)) >>> 8 | (255 & GO) << 8) >>> 1
      }
      var yO = function(hh, bh, Bh) {
          for (var xh = hh.length, Vh = 0, kh = new aO(bh); xh > Vh; ++Vh) ++kh[hh[Vh] - 1];
          var Oh, vh = new aO(bh);
          for (Vh = 0; bh > Vh; ++Vh) vh[Vh] = vh[Vh - 1] + kh[Vh - 1] << 1;
          if (Bh) {
            Oh = new aO(1 << bh);
            var Zh = 15 - bh;
            for (Vh = 0; xh > Vh; ++Vh)
              if (hh[Vh])
                for (var Rh = Vh << 4 | hh[Vh], nh = bh - hh[Vh], oh = vh[hh[Vh] - 1]++ << nh, Wh = oh | (1 << nh) - 1; Wh >= oh; ++oh) Oh[jO[oh] >>> Zh] = Rh
          } else
            for (Oh = new aO(xh), Vh = 0; xh > Vh; ++Vh) Oh[Vh] = jO[vh[hh[Vh] - 1]++] >>> 15 - hh[Vh];
          return Oh
        },
        PO = new SO(288);
      for (eO = 0; 144 > eO; ++eO) PO[eO] = 8;
      for (eO = 144; 256 > eO; ++eO) PO[eO] = 9;
      for (eO = 256; 280 > eO; ++eO) PO[eO] = 7;
      for (eO = 280; 288 > eO; ++eO) PO[eO] = 8;
      var rO = new SO(32);
      for (eO = 0; 32 > eO; ++eO) rO[eO] = 5;
      var UO = yO(PO, 9, 0),
        AO = yO(rO, 5, 0),
        MO = function(hh) {
          return (hh / 8 | 0) + (7 & hh && 1)
        },
        EO = function(hh, bh, Bh) {
          (null == bh || 0 > bh) && (bh = 0), (null == Bh || Bh > hh.length) && (Bh = hh.length);
          var xh = new(hh instanceof aO ? aO : hh instanceof NO ? NO : SO)(Bh - bh);
          return xh.set(hh.subarray(bh, Bh)), xh
        },
        uO = function(hh, bh, Bh) {
          var xh = bh / 8 | 0;
          hh[xh] |= Bh <<= 7 & bh, hh[xh + 1] |= Bh >>> 8
        },
        hv = function(hh, bh, Bh) {
          var xh = bh / 8 | 0;
          hh[xh] |= Bh <<= 7 & bh, hh[xh + 1] |= Bh >>> 8, hh[xh + 2] |= Bh >>> 16
        },
        bv = function(hh, bh) {
          for (var Bh = [], xh = 0; hh.length > xh; ++xh) hh[xh] && Bh.push({
            s: xh,
            f: hh[xh]
          });
          var Vh = Bh.length,
            kh = Bh.slice();
          if (!Vh) return [new SO(0), 0];
          if (1 == Vh) {
            var Oh = new SO(Bh[0].s + 1);
            return Oh[Bh[0].s] = 1, [Oh, 1]
          }
          Bh.sort((function(hh, bh) {
            return hh.f - bh.f
          })), Bh.push({
            s: -1,
            f: 25001
          });
          var vh = Bh[0],
            Zh = Bh[1],
            Rh = 0,
            nh = 1,
            oh = 2;
          for (Bh[0] = {
              s: -1,
              f: vh.f + Zh.f,
              l: vh,
              r: Zh
            }; nh != Vh - 1;) vh = Bh[Bh[oh].f > Bh[Rh].f ? Rh++ : oh++], Zh = Bh[Rh != nh && Bh[oh].f > Bh[Rh].f ? Rh++ : oh++], Bh[nh++] = {
            s: -1,
            f: vh.f + Zh.f,
            l: vh,
            r: Zh
          };
          var Wh = kh[0].s;
          for (xh = 1; Vh > xh; ++xh) kh[xh].s > Wh && (Wh = kh[xh].s);
          var Th = new aO(Wh + 1),
            Hh = Bv(Bh[nh - 1], Th, 0);
          if (Hh > bh) {
            xh = 0;
            var th = 0,
              fh = Hh - bh,
              Xh = 1 << fh;
            for (kh.sort((function(hh, bh) {
                return Th[bh.s] - Th[hh.s] || hh.f - bh.f
              })); Vh > xh; ++xh) {
              var Kh = kh[xh].s;
              if (bh >= Th[Kh]) break;
              th += Xh - (1 << Hh - Th[Kh]), Th[Kh] = bh
            }
            for (th >>>= fh; th > 0;) {
              var mh = kh[xh].s;
              bh > Th[mh] ? th -= 1 << bh - Th[mh]++ - 1 : ++xh
            }
            for (; xh >= 0 && th; --xh) {
              var wh = kh[xh].s;
              Th[wh] == bh && (--Th[wh], ++th)
            }
            Hh = bh
          }
          return [new SO(Th), Hh]
        },
        Bv = function(hh, bh, Bh) {
          return -1 == hh.s ? Math.max(Bv(hh.l, bh, Bh + 1), Bv(hh.r, bh, Bh + 1)) : bh[hh.s] = Bh
        },
        xv = function(hh) {
          for (var bh = hh.length; bh && !hh[--bh];);
          for (var Bh = new aO(++bh), xh = 0, Vh = hh[0], kh = 1, Oh = function(hh) {
              Bh[xh++] = hh
            }, vh = 1; bh >= vh; ++vh)
            if (hh[vh] == Vh && vh != bh) ++kh;
            else {
              if (!Vh && kh > 2) {
                for (; kh > 138; kh -= 138) Oh(32754);
                kh > 2 && (Oh(kh > 10 ? kh - 11 << 5 | 28690 : kh - 3 << 5 | 12305), kh = 0)
              } else if (kh > 3) {
                for (Oh(Vh), --kh; kh > 6; kh -= 6) Oh(8304);
                kh > 2 && (Oh(kh - 3 << 5 | 8208), kh = 0)
              }
              for (; kh--;) Oh(Vh);
              kh = 1, Vh = hh[vh]
            } return [Bh.subarray(0, xh), bh]
        },
        Vv = function(hh, bh) {
          for (var Bh = 0, xh = 0; bh.length > xh; ++xh) Bh += hh[xh] * bh[xh];
          return Bh
        },
        kv = function(hh, bh, Bh) {
          var xh = Bh.length,
            Vh = MO(bh + 2);
          hh[Vh] = 255 & xh, hh[Vh + 1] = xh >>> 8, hh[Vh + 2] = 255 ^ hh[Vh], hh[Vh + 3] = 255 ^ hh[Vh + 1];
          for (var kh = 0; xh > kh; ++kh) hh[Vh + kh + 4] = Bh[kh];
          return 8 * (Vh + 4 + xh)
        },
        Ov = function(hh, bh, Bh, xh, Vh, kh, Oh, vh, Zh, Rh, nh) {
          uO(bh, nh++, Bh), ++Vh[256];
          for (var oh = bv(Vh, 15), Wh = oh[0], Th = oh[1], Hh = bv(kh, 15), th = Hh[0], fh = Hh[1], Xh = xv(Wh), Kh = Xh[0], mh = Xh[1], wh = xv(th), lh = wh[0], Ch = wh[1], ih = new aO(19), Yh = 0; Kh.length > Yh; ++Yh) ih[31 & Kh[Yh]]++;
          for (Yh = 0; lh.length > Yh; ++Yh) ih[31 & lh[Yh]]++;
          for (var Qh = bv(ih, 7), Lh = Qh[0], ph = Qh[1], dh = 19; dh > 4 && !Lh[sO[dh - 1]]; --dh);
          var Ih, Jh, Sh, ah, Nh = Rh + 5 << 3,
            gh = Vv(Vh, PO) + Vv(kh, rO) + Oh,
            Fh = Vv(Vh, Wh) + Vv(kh, th) + Oh + 14 + 3 * dh + Vv(ih, Lh) + (2 * ih[16] + 3 * ih[17] + 7 * ih[18]);
          if (gh >= Nh && Fh >= Nh) return kv(bh, nh, hh.subarray(Zh, Zh + Rh));
          if (uO(bh, nh, 1 + (gh > Fh)), nh += 2, gh > Fh) {
            Ih = yO(Wh, Th, 0), Jh = Wh, Sh = yO(th, fh, 0), ah = th;
            var sh = yO(Lh, ph, 0);
            for (uO(bh, nh, mh - 257), uO(bh, nh + 5, Ch - 1), uO(bh, nh + 10, dh - 4), nh += 14, Yh = 0; dh > Yh; ++Yh) uO(bh, nh + 3 * Yh, Lh[sO[Yh]]);
            nh += 3 * dh;
            for (var qh = [Kh, lh], zh = 0; 2 > zh; ++zh) {
              var ch = qh[zh];
              for (Yh = 0; ch.length > Yh; ++Yh) uO(bh, nh, sh[Dh = 31 & ch[Yh]]), nh += Lh[Dh], Dh > 15 && (uO(bh, nh, ch[Yh] >>> 5 & 127), nh += ch[Yh] >>> 12)
            }
          } else Ih = UO, Jh = PO, Sh = AO, ah = rO;
          for (Yh = 0; vh > Yh; ++Yh)
            if (xh[Yh] > 255) {
              var Dh;
              hv(bh, nh, Ih[257 + (Dh = xh[Yh] >>> 18 & 31)]), nh += Jh[Dh + 257], Dh > 7 && (uO(bh, nh, xh[Yh] >>> 23 & 31), nh += gO[Dh]);
              var jh = 31 & xh[Yh];
              hv(bh, nh, Sh[jh]), nh += ah[jh], jh > 3 && (hv(bh, nh, xh[Yh] >>> 5 & 8191), nh += FO[jh])
            } else hv(bh, nh, Ih[xh[Yh]]), nh += Jh[xh[Yh]];
          return hv(bh, nh, Ih[256]), nh + Jh[256]
        },
        vv = new NO([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        Zv = (new SO(0), function() {
          for (var hh = new NO(256), bh = 0; 256 > bh; ++bh) {
            for (var Bh = bh, xh = 9; --xh;) Bh = (1 & Bh && 3988292384) ^ Bh >>> 1;
            hh[bh] = Bh
          }
          return hh
        }()),
        Rv = function(hh, bh, Bh) {
          for (; Bh; ++bh) hh[bh] = Bh, Bh >>>= 8
        };

      function nv(hh, bh) {
        var Bh = "";
        if (!bh && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(hh);
        for (var xh = 0; hh.length > xh;) {
          var Vh = hh[xh++];
          128 > Vh || bh ? Bh += String.fromCharCode(Vh) : 224 > Vh ? Bh += String.fromCharCode((31 & Vh) << 6 | 63 & hh[xh++]) : 240 > Vh ? Bh += String.fromCharCode((15 & Vh) << 12 | (63 & hh[xh++]) << 6 | 63 & hh[xh++]) : (Vh = ((15 & Vh) << 18 | (63 & hh[xh++]) << 12 | (63 & hh[xh++]) << 6 | 63 & hh[xh++]) - 65536, Bh += String.fromCharCode(55296 | Vh >> 10, 56320 | 1023 & Vh))
        }
        return Bh
      }
      var ov = class {
        constructor(hh) {
          let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var Bh, xh, Vh, kh;
          this._rrweb = hh, this.it = bh, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const hh = Date.now(),
              bh = hh - this.ot;
            bh > 0 ? (this.ct = Math.min(this.dt, this.ct + bh / 1e3 * this.ht), this.ot = hh) : this.ot = hh
          }, this.ft = hh => {
            if (!this.rt[hh]) {
              var bh, Bh;
              this.rt[hh] = !0;
              const xh = this.vt(hh);
              null === (bh = (Bh = this.it).onBlockedNode) || void 0 === bh || bh.call(Bh, hh, xh)
            }
          }, this.yt = hh => {
            const bh = this.vt(hh);
            if ("svg" !== (null == bh ? void 0 : bh.nodeName) && bh instanceof Element) {
              const hh = bh.closest("svg");
              if (hh) return [this._rrweb.mirror.getId(hh), hh]
            }
            return [hh, bh]
          }, this.vt = hh => this._rrweb.mirror.getNode(hh), this.bt = hh => {
            var bh, Bh, xh, Vh, kh, Oh, vh, Zh;
            return (null !== (bh = null === (Bh = hh.removes) || void 0 === Bh ? void 0 : Bh.length) && void 0 !== bh ? bh : 0) + (null !== (xh = null === (Vh = hh.attributes) || void 0 === Vh ? void 0 : Vh.length) && void 0 !== xh ? xh : 0) + (null !== (kh = null === (Oh = hh.texts) || void 0 === Oh ? void 0 : Oh.length) && void 0 !== kh ? kh : 0) + (null !== (vh = null === (Zh = hh.adds) || void 0 === Zh ? void 0 : Zh.length) && void 0 !== vh ? vh : 0)
          }, this.throttleMutations = hh => {
            if (3 !== hh.type || 0 !== hh.data.source) return hh;
            const bh = hh.data,
              Bh = this.bt(bh);
            if (bh.attributes) {
              const hh = bh.attributes.length;
              bh.attributes = bh.attributes.filter((hh => {
                const [bh] = this.yt(hh.id);
                return !this.wt.consumeRateLimit(bh) && hh
              }));
              const Bh = hh - bh.attributes.length;
              var xh, Vh;
              Bh > 0 && (null === (xh = (Vh = this.it).onDroppedAttributeMutations) || void 0 === xh || xh.call(Vh, Bh))
            }
            const kh = this.bt(bh);
            if (0 === kh && Bh !== kh) return;
            if (this.kt) return hh;
            this.ut();
            const Oh = IO(hh);
            var vh, Zh;
            return Oh > this.ct ? (null === (vh = (Zh = this.it).onDroppedOversizedMutation) || void 0 === vh || vh.call(Zh, Oh), void this._t()) : (this.ct -= Oh, hh)
          }, this._t = () => {
            if (this.St) return;
            const hh = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var hh, bh;
              this.St = void 0, this.st = Date.now(), null === (hh = (bh = this.it).requestFullSnapshot) || void 0 === hh || hh.call(bh)
            }), hh)
          }, this.wt = new mV({
            bucketSize: null !== (Bh = this.it.bucketSize) && void 0 !== Bh ? Bh : 100,
            refillRate: null !== (xh = this.it.refillRate) && void 0 !== xh ? xh : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: JV
          }), this.dt = null !== (Vh = this.it.bytesBucketSize) && void 0 !== Vh ? Vh : 0, this.ht = null !== (kh = this.it.bytesRefillRate) && void 0 !== kh ? kh : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const Oh = this.it.resyncIntervalMs;
          this.xt = tV(Oh) && Number.isFinite(Oh) && Oh > 0 ? Oh : 3e5
        }
        reset() {
          this.rt = {}, this.St && (clearTimeout(this.St), this.St = void 0), this.st = Date.now()
        }
        stop() {
          this.wt.stop(), this.reset(), this.ct = this.dt, this.ot = Date.now(), this.st = -1 / 0
        }
      };
      Math.trunc || (Math.trunc = function(hh) {
        return 0 > hh ? Math.ceil(hh) : Math.floor(hh)
      }), Number.isInteger || (Number.isInteger = function(hh) {
        return tV(hh) && isFinite(hh) && Math.floor(hh) === hh
      }), ux && !oV(ux.crypto) && crypto;
      let Wv = null;
      const Tv = {
        At() {
          if (!TV(Wv)) return Wv;
          if (Wv = !0, oV(ux)) Wv = !1;
          else try {
            const hh = "__support__";
            Tv.$t(hh, "xyz"), '"xyz"' !== Tv.Ot(hh) && (Wv = !1), Tv.Pt(hh)
          } catch (hh) {
            Wv = !1
          }
          return Wv
        },
        Lt(hh) {
          JV.error("sessionStorage error: ", hh)
        },
        Ot(hh) {
          try {
            return null == ux ? void 0 : ux.sessionStorage.getItem(hh)
          } catch (hh) {
            Tv.Lt(hh)
          }
          return null
        },
        Dt(hh) {
          try {
            return JSON.parse(Tv.Ot(hh)) || null
          } catch (hh) {}
          return null
        },
        $t(hh, bh) {
          try {
            return null == ux || ux.sessionStorage.setItem(hh, JSON.stringify(bh)), !0
          } catch (hh) {
            Tv.Lt(hh)
          }
          return !1
        },
        Pt(hh) {
          try {
            null == ux || ux.sessionStorage.removeItem(hh)
          } catch (hh) {
            Tv.Lt(hh)
          }
        }
      };
      dV.DEBUG = !1, dV.LIB_VERSION = "1.438.7", dV.LIB_NAME = "web";
      var Hv = dV,
        tv = class {
          constructor(hh) {
            if (!hh.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = hh.get_property.bind(hh), this.Nt = hh.persistence.set_property.bind(hh.persistence)
          }
          trackSize(hh, bh) {
            this.Nt(Pk, {
              sessionId: hh,
              size: this.currentTrackedSize(hh) + bh
            })
          }
          currentTrackedSize(hh) {
            const bh = this.Ft(Pk);
            return nV(Bh = bh) && WV(Bh.sessionId) && tV(Bh.size) && bh.sessionId === hh ? bh.size : 0;
            var Bh
          }
        };

      function fv(hh, bh) {
        return function(hh) {
          let bh = 0;
          for (let Bh = 0; hh.length > Bh; Bh++) bh = (bh << 5) - bh + hh.charCodeAt(Bh), bh |= 0;
          return Math.abs(bh)
        }(hh) % 100 < KV(100 * bh, 0, 100, JV)
      }
      const Xv = (hh, bh) => {
          if (!(hh => {
              try {
                new RegExp(hh)
              } catch (hh) {
                return !1
              }
              return !0
            })(bh)) return !1;
          try {
            return new RegExp(bh).test(hh)
          } catch (hh) {
            return !1
          }
        },
        Kv = hh => hh.toLowerCase(),
        mv = {
          exact: (hh, bh) => bh.some((bh => hh.some((hh => bh === hh)))),
          is_not: (hh, bh) => bh.every((bh => hh.every((hh => bh !== hh)))),
          regex: (hh, bh) => bh.some((bh => hh.some((hh => Xv(bh, hh))))),
          not_regex: (hh, bh) => bh.every((bh => hh.every((hh => !Xv(bh, hh))))),
          icontains: (hh, bh) => bh.map(Kv).some((bh => hh.map(Kv).some((hh => bh.includes(hh))))),
          not_icontains: (hh, bh) => bh.map(Kv).every((bh => hh.map(Kv).every((hh => !bh.includes(hh))))),
          gt: (hh, bh) => bh.some((bh => {
            const Bh = parseFloat(bh);
            return !isNaN(Bh) && hh.some((hh => Bh > parseFloat(hh)))
          })),
          lt: (hh, bh) => bh.some((bh => {
            const Bh = parseFloat(bh);
            return !isNaN(Bh) && hh.some((hh => Bh < parseFloat(hh)))
          }))
        },
        wv = new Set(["is_not", "not_icontains", "not_regex"]);

      function lv(hh, bh, Bh) {
        return !hh || 0 === hh.length || hh.every((hh => {
          const xh = "person" === hh.type ? Bh : bh,
            Vh = null == xh ? void 0 : xh[hh.key],
            kh = hh.operator || "exact";
          if (oV(Vh) || TV(Vh)) return wv.has(kh);
          const Oh = mv[kh];
          return !!Oh && !oV(hh.value) && !TV(hh.value) && Oh(ZV(hh.value) ? hh.value.map(String) : [String(hh.value)], ZV(Vh) ? Vh.map(String) : [String(Vh)])
        }))
      }
      const Cv = SV("[SessionRecording]");

      function iv(hh, bh) {
        return bh ? hh : "!" + hh
      }

      function Yv(hh, bh) {
        return hh === bh || hh !== "!" + bh && null
      }
      var Qv = class {
          constructor(hh, bh, Bh, xh, Vh, kh, Oh) {
            this._instance = hh, this.Y = bh, this.tt = Bh, this.et = xh, this.qt = Vh, this.jt = kh, this.Bt = Oh, this.zt = null, this.Ht = LO
          }
          onRemoteConfig(hh) {
            this.zt = tV(hh.sampleRate) ? hh.sampleRate : null, "any" === hh.triggerMatchType ? (this.Ut = new XO([this.tt, this.Y]), this.Ht = QO) : (this.Ut = new KO([this.tt, this.Y]), this.Ht = LO), this._instance.register_for_session({
              [Ek]: hh.triggerMatchType
            }), this.Y.onConfig(hh), this.tt.onConfig(hh), this.et.onConfig(hh, ((hh, bh) => {
              this.qt("linked_flag_matched", {
                flag: hh,
                variant: bh
              }), this.Bt()
            }))
          }
          getStatus(hh) {
            return this.Ht({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: hh.isSampled,
              rrwebError: hh.rrwebError,
              urlTriggerMatching: hh.urlTriggerMatching,
              eventTriggerMatching: hh.eventTriggerMatching,
              linkedFlagMatching: hh.linkedFlagMatching,
              sessionId: hh.sessionId
            })
          }
          getMinimumDuration(hh) {
            const bh = this._instance.get_property("$session_recording_remote_config"),
              Bh = null == bh ? void 0 : bh.minimumDurationMilliseconds;
            return tV(Bh) ? Bh : null
          }
          checkUrlTriggers(hh, bh, Bh, xh) {
            this.Y.checkUrlTriggerConditions(bh, Bh, xh, hh)
          }
          setupEventTriggerListeners(hh, bh, Bh) {
            if (0 !== this.tt.K.length && HV(this.Wt)) return this.Wt = hh((hh => {
              try {
                this.tt.checkEventTriggerConditions(hh.event, Bh, bh)
              } catch (hh) {
                Cv.error("Could not activate event trigger", hh)
              }
            })), this.Wt
          }
          makeSamplingDecisions(hh) {
            var bh;
            const Bh = this.zt;
            var xh, Vh;
            if (!tV(Bh)) return null === (xh = this._instance.persistence) || void 0 === xh || xh.unregister("$session_is_sampled"), void(null === (Vh = this._instance.persistence) || void 0 === Vh || Vh.unregister("$replay_sample_rate"));
            const kh = this._instance.get_property(Dk),
              Oh = this._instance.get_property("$replay_sample_rate"),
              vh = Yv(kh, hh),
              Zh = tV(Oh) && Oh !== Bh,
              Rh = oV(Oh) && kh === hh,
              nh = Zh || Rh || !fV(vh),
              oh = nh ? fv(hh, Bh) : vh;
            nh && (oh ? this.qt("sampled") : Cv.warn(`Sample rate (${Bh}) has determined that this sessionId (${hh}) will not be sent to the server.`)), null === (bh = this._instance.persistence) || void 0 === bh || bh.register({
              $session_is_sampled: iv(hh, oh),
              $replay_sample_rate: TV(Oh) && kh === hh ? null : Bh
            })
          }
          ensureSamplingDecision(hh) {
            if (!tV(this.zt)) return;
            const bh = this._instance.get_property(Dk);
            fV(Yv(bh, hh)) || this.makeSamplingDecisions(hh)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var hh, bh, Bh, xh, Vh;
            null === (hh = this._instance.persistence) || void 0 === hh || hh.unregister("$session_recording_event_trigger_activated_session"), null === (bh = this._instance.persistence) || void 0 === bh || bh.unregister("$session_recording_url_trigger_activated_session"), null === (Bh = this._instance.persistence) || void 0 === Bh || Bh.unregister("$session_is_sampled"), null === (xh = this._instance.persistence) || void 0 === xh || xh.unregister("$replay_sample_rate"), null === (Vh = this._instance.persistence) || void 0 === Vh || Vh.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(hh) {}
          hasPendingTriggers(hh) {
            var bh;
            return (null === (bh = this.Ut) || void 0 === bh ? void 0 : bh.triggerStatus(hh)) === oO
          }
          getPendingTriggerConditions(hh) {
            return [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(hh)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(hh)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((hh => {
              let {
                status: bh
              } = hh;
              return bh === oO
            })).map((hh => {
              let {
                label: bh
              } = hh;
              return bh
            }))
          }
          stop() {
            var hh;
            null === (hh = this.Wt) || void 0 === hh || hh.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        Lv = class {
          constructor(hh, bh, Bh, xh, Vh) {
            this._instance = hh, this.Y = bh, this.qt = Bh, this.Vt = xh, this.Bt = Vh, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(hh) {
            hh.triggerGroups && 0 !== hh.triggerGroups.length ? (this.Jt(hh.triggerGroups), this._instance.register_for_session({
              [Ek]: "v2_trigger_groups",
              [uk]: hh.triggerGroups.length
            }), this.Y.onConfig(hh)) : Cv.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(hh) {
            return function(hh) {
              if (hh.rrwebError) return RO;
              if (!hh.receivedFlags) return vO;
              if (!hh.isRecordingEnabled) return VO;
              if (hh.urlTriggerMatching.urlBlocked) return ZO;
              const bh = hh.triggerGroupMatchers,
                Bh = hh.triggerGroupSamplingResults;
              if (0 === bh.length) return VO;
              let xh = !1,
                Vh = !1;
              for (const kh of bh) {
                const bh = kh.triggerStatus(hh.sessionId);
                if ("trigger_activated" === bh) {
                  const hh = kh.group.id,
                    bh = Bh.get(hh);
                  oV(bh) ? JV.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: hh
                  }) : !0 === bh && (Vh = !0)
                } else "trigger_pending" === bh && (xh = !0)
              }
              return Vh ? kO : xh ? vO : VO
            }({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: hh.isSampled,
              rrwebError: hh.rrwebError,
              urlTriggerMatching: hh.urlTriggerMatching,
              eventTriggerMatching: hh.eventTriggerMatching,
              linkedFlagMatching: hh.linkedFlagMatching,
              sessionId: hh.sessionId,
              triggerGroupMatchers: this.Gt,
              triggerGroupSamplingResults: this.Qt,
              minimumDuration: this.getMinimumDuration(hh.sessionId)
            })
          }
          getMinimumDuration(hh) {
            let bh = null;
            for (const Bh of this.Gt)
              if ("trigger_activated" === Bh.triggerStatus(hh)) {
                const hh = Bh.group.minDurationMs;
                tV(hh) && (TV(bh) || bh > hh) && (bh = hh)
              } return bh
          }
          checkUrlTriggers(hh, bh, Bh, xh) {
            this.Y.checkUrlBlocklist(bh, Bh);
            for (const Vh of this.Gt) Vh.checkUrlTriggerConditions(bh, Bh, (bh => {
              this.Kt(Vh, void 0) && (Vh.activateTrigger(bh, hh), this.updateActiveTriggers(hh), this.Bt(bh))
            }), hh)
          }
          setupEventTriggerListeners(hh, bh, Bh) {
            return this.Wt = hh((hh => {
              var Bh;
              if (this.Zt) return Cv.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (Bh = this.Wt) || void 0 === Bh || Bh.call(this), void(this.Wt = void 0);
              try {
                for (const Bh of this.Gt) Bh.checkEventTriggerConditions(hh.event, (xh => {
                  if (!this.Kt(Bh, hh.properties)) return;
                  const Vh = (Bh.group.conditions.events || []).filter((bh => bh.name === hh.event)),
                    kh = this._instance.get_property(jV);
                  Vh.some((bh => !bh.properties || 0 === bh.properties.length || lv(bh.properties, hh.properties, kh))) && (Bh.activateTrigger(xh, bh), this.updateActiveTriggers(bh), this.Bt(xh))
                }), bh)
              } catch (hh) {
                Cv.error("Could not activate event trigger for trigger groups", hh)
              }
            })), this.Wt
          }
          makeSamplingDecisions(hh) {
            for (const Bh of this.Gt) {
              var bh;
              const xh = Bh.group,
                Vh = xh.id,
                kh = xh.sampleRate,
                Oh = "$posthog_sr_group_sampling_" + Vh,
                vh = this._instance.get_property(Oh);
              let Zh = null,
                Rh = !1,
                nh = !1,
                oh = !1;
              if (nV(vh)) {
                const bh = vh.sessionId,
                  Bh = vh.sampleRate,
                  xh = vh.sampled;
                Rh = "string" == typeof bh && bh !== hh, nh = tV(Bh) && Bh !== kh, Zh = bh === hh && tV(Bh) && Bh === kh && fV(xh) ? xh : null
              } else Zh = vh === hh || null, Rh = "string" == typeof vh && vh !== hh, oh = vh === hh;
              const Wh = Rh || nh || oh || !fV(Zh),
                Th = Wh ? fv(hh + Vh, kh) : Zh;
              Wh && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: Vh,
                group_name: xh.name,
                sampleRate: kh,
                isSampled: Th
              }), this.Qt.set(Vh, Th), null === (bh = this._instance.persistence) || void 0 === bh || bh.register({
                [Oh]: {
                  sessionId: hh,
                  sampleRate: kh,
                  sampled: Th
                }
              })
            }
            this.updateActiveTriggers(hh)
          }
          ensureSamplingDecision(hh) {}
          onFlushComplete() {
            this.Zt = !0
          }
          clearConditionalRecordingPersistence() {
            var hh, bh, Bh;
            null === (hh = this._instance.persistence) || void 0 === hh || hh.unregister("$session_is_sampled"), null === (bh = this._instance.persistence) || void 0 === bh || bh.unregister("$replay_sample_rate"), null === (Bh = this._instance.persistence) || void 0 === Bh || Bh.unregister("$session_past_minimum_duration");
            for (const Oh of this.Gt) {
              var xh, Vh, kh;
              const hh = Oh.group.id;
              null === (xh = this._instance.persistence) || void 0 === xh || xh.unregister("$posthog_sr_group_event_trigger_" + hh), null === (Vh = this._instance.persistence) || void 0 === Vh || Vh.unregister("$posthog_sr_group_url_trigger_" + hh), null === (kh = this._instance.persistence) || void 0 === kh || kh.unregister("$posthog_sr_group_sampling_" + hh)
            }
          }
          updateActiveTriggers(hh) {
            const bh = [];
            for (const Bh of this.Gt) {
              const xh = Bh.group,
                Vh = xh.id,
                kh = "trigger_activated" === Bh.triggerStatus(hh),
                Oh = !0 === this.Qt.get(Vh);
              kh && bh.push({
                id: Vh,
                name: xh.name,
                matched: !0,
                sampled: Oh
              })
            }
            this._instance.register_for_session({
              [Ak]: bh
            })
          }
          hasPendingTriggers(hh) {
            for (const bh of this.Gt)
              if ("trigger_pending" === bh.triggerStatus(hh)) return !0;
            return !1
          }
          getPendingTriggerConditions(hh) {
            return this.Gt.flatMap((bh => "trigger_pending" !== bh.triggerStatusNoSideEffects(hh) ? [] : bh.getPendingTriggerConditions(hh).map((hh => `trigger group "${bh.group.name}": ${hh}`))))
          }
          stop() {
            var hh;
            null === (hh = this.Wt) || void 0 === hh || hh.call(this), this.Wt = void 0, this.Gt.forEach((hh => hh.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(hh, bh) {
            const Bh = hh.group.conditions.properties;
            return !Bh || 0 === Bh.length || lv(Bh, bh, this._instance.get_property(jV))
          }
          Jt(hh) {
            this.Gt.forEach((hh => hh.stop())), this.Gt = [], this.Qt.clear();
            for (const bh of hh) {
              const hh = new YO(this._instance, bh, ((hh, Bh) => {
                this.qt("linked_flag_matched", {
                  flag: hh,
                  variant: Bh,
                  group_id: bh.id,
                  group_name: bh.name
                }), this.Bt()
              }));
              this.Gt.push(hh)
            }
          }
        };
      const pv = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        dv = 1e5,
        Iv = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        Jv = [],
        Sv = () => !1,
        av = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        Nv = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        gv = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        Fv = "Accommodation AdministrativeArea Country Place State".split(" "),
        sv = {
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
            potentialAction: Nv,
            publisher: gv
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
            item: Jv
          },
          Offer: {
            seller: gv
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
            manufacturer: gv,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: gv,
            areaServed: Fv,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: Jv
          }
        },
        qv = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), sv.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), sv.Event],
          [gv, sv.Organization],
          [Fv, sv.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), sv.Product]
        ];

      function zv(hh, bh) {
        return OV.call(hh, bh) ? hh[bh] : void 0
      }

      function cv(hh) {
        const bh = typeof hh;
        return TV(hh) || "string" === bh || "number" === bh || "boolean" === bh
      }

      function Dv(hh, bh) {
        return bh && function(hh) {
          return WV(hh) && /^(https?:\/\/|\/|\.\.?\/)/i.test(hh.trim())
        }(hh) ? bh(hh.trim()) || void 0 : hh
      }

      function jv(hh, bh) {
        return ZV(hh) && hh.every(cv) ? hh.map((hh => Dv(hh, bh))).filter((hh => !oV(hh))) : cv(hh) ? Dv(hh, bh) : void 0
      }

      function ev(hh, bh) {
        if ("string" != typeof hh) return;
        const Bh = hh.trim(),
          xh = Bh.indexOf("#"),
          Vh = 0 > xh ? Bh : Bh.slice(xh + 1);
        if (Vh && !(0 > xh && (/^[a-z][a-z\d+.-]*:/i.test(Bh) || Bh.includes("/") || Bh.includes("?")))) try {
          return bh(Vh) ? Vh : void 0
        } catch (hh) {
          return
        }
      }

      function Gv(hh) {
        if (OV.call(sv, hh)) return sv[hh];
        for (const [bh, Bh] of qv)
          if (bh.includes(hh)) return Bh
      }

      function yv(hh, bh, Bh) {
        Object.defineProperty(hh, bh, {
          configurable: !0,
          enumerable: !0,
          value: Bh,
          writable: !0
        })
      }

      function Pv(hh, bh, Bh, xh) {
        if (ZV(hh)) {
          const Vh = hh.map((hh => Pv(hh, bh, Bh, xh))).filter((hh => !oV(hh)));
          return Vh.length ? Vh : void 0
        }
        return rv(hh, bh, Bh, xh) || void 0
      }

      function rv(hh, bh, Bh, xh) {
        if (!nV(hh) || ! function(hh) {
            return hh.remainingNodes ? (hh.remainingNodes--, !0) : (hh.exceeded = !0, !1)
          }(Bh)) return null;
        const Vh = zv(hh, "@type"),
          kh = function(hh) {
            const bh = new Set,
              Bh = "string" == typeof hh ? [hh] : ZV(hh) ? hh : [],
              xh = [];
            for (const Vh of Bh) {
              if ("string" != typeof Vh) continue;
              const hh = Vh.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= hh.length && Iv.test(hh) && !bh.has(hh) && (bh.add(hh), xh.push(hh), 20 === xh.length)) break
            }
            return xh
          }(Vh),
          Oh = kh.filter((hh => !!Gv(hh) && (!xh || !xh.length || xh.includes(hh)))),
          vh = {};
        for (const Rh of av) {
          const xh = "@type" === Rh ? kh.length ? "string" == typeof Vh ? kh[0] : kh : void 0 : "@id" === Rh ? ev(zv(hh, Rh), bh) : jv(zv(hh, Rh), Bh.maskUrl);
          oV(xh) || yv(vh, Rh, xh)
        }
        for (const Rh of Oh) {
          const xh = Gv(Rh);
          for (const Vh of Object.keys(xh)) {
            const kh = zv(hh, Vh),
              Oh = xh[Vh];
            if (!0 === Oh) {
              const hh = jv(kh, Bh.maskUrl);
              oV(hh) || yv(vh, Vh, hh)
            } else {
              const hh = Pv(kh, bh, Bh, Oh);
              oV(hh) || yv(vh, Vh, hh)
            }
          }
        }
        const Zh = Pv(zv(hh, "@graph"), bh, Bh);
        return oV(Zh) || yv(vh, "@graph", Zh), Object.keys(vh).length ? vh : null
      }

      function Uv(hh, bh, Bh) {
        if (!nV(hh)) return null;
        const Vh = zv(hh, "@context");
        if ("string" != typeof Vh || !/^https?:\/\/schema\.org\/?$/.test(Vh)) return null;
        const kh = rv(hh, bh, Bh);
        return kh ? xh({
          "@context": "https://schema.org"
        }, kh) : null
      }

      function Av(hh) {
        var bh;
        return "SCRIPT" === hh.nodeName && "application/ld+json" === (null === (bh = hh.getAttribute("type")) || void 0 === bh ? void 0 : bh.trim().toLowerCase())
      }

      function Mv(hh, bh, Bh) {
        if ("string" == typeof bh ? hh.classList.contains(bh) : bh && Array.from(hh.classList).some((hh => (bh.lastIndex = 0, bh.test(hh))))) return !0;
        try {
          return !!Bh && hh.matches(Bh)
        } catch (hh) {
          return !1
        }
      }

      function Ev(hh, bh, Bh) {
        for (let xh = hh; xh;) {
          if (Mv(xh, bh, Bh)) return !0;
          const hh = xh.parentNode;
          xh = xh.parentElement || (hh && hh.nodeType === hh.DOCUMENT_FRAGMENT_NODE ? hh.host : null)
        }
        return !1
      }

      function uv(hh) {
        return Av(hh) ? [hh] : hh.nodeType !== hh.ELEMENT_NODE ? [] : Array.from(hh.querySelectorAll("script")).filter(Av)
      }

      function hZ(hh) {
        return nV(hh) ? hh.network_timing : hh
      }
      const bZ = SV("[SessionRecording]"),
        BZ = [1, 2, 3, 4, 5, 6, 7, 12],
        xZ = hh => ({
          rrwebMethod: hh,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function VZ() {
        var hh;
        return null == VV || null === (hh = VV.__PosthogExtensions__) || void 0 === hh ? void 0 : hh.rrweb
      }

      function kZ() {
        var hh;
        return null === (hh = VZ()) || void 0 === hh ? void 0 : hh.record
      }

      function OZ(hh) {
        try {
          return JSON.stringify(hh)
        } catch (bh) {
          if (bh instanceof RangeError) throw bh;
          return JSON.stringify(hh, pO())
        }
      }

      function vZ(hh) {
        return nv(function(hh, bh) {
          void 0 === bh && (bh = {});
          var Bh = function() {
              var hh = 4294967295;
              return {
                p(bh) {
                  for (var Bh = hh, xh = 0; bh.length > xh; ++xh) Bh = Zv[255 & Bh ^ bh[xh]] ^ Bh >>> 8;
                  hh = Bh
                },
                d: () => 4294967295 ^ hh
              }
            }(),
            xh = hh.length;
          Bh.p(hh);
          var Vh, kh, Oh, vh, Zh = (vh = 10 + ((Vh = bh).filename && Vh.filename.length + 1 || 0), function(hh, bh, Bh, xh, Vh, kh) {
              var Oh = hh.length,
                vh = new SO(xh + Oh + 5 * (1 + Math.floor(Oh / 7e3)) + 8),
                Zh = vh.subarray(xh, vh.length - 8),
                Rh = 0;
              if (!bh || 8 > Oh)
                for (var nh = 0; Oh >= nh; nh += 65535) {
                  var oh = nh + 65535;
                  Oh > oh ? Rh = kv(Zh, Rh, hh.subarray(nh, oh)) : (Zh[nh] = kh, Rh = kv(Zh, Rh, hh.subarray(nh, Oh)))
                } else {
                  for (var Wh = vv[bh - 1], Th = Wh >>> 13, Hh = 8191 & Wh, th = (1 << Bh) - 1, fh = new aO(32768), Xh = new aO(th + 1), Kh = Math.ceil(Bh / 3), mh = 2 * Kh, wh = function(bh) {
                      return (hh[bh] ^ hh[bh + 1] << Kh ^ hh[bh + 2] << mh) & th
                    }, lh = new NO(25e3), Ch = new aO(288), ih = new aO(32), Yh = 0, Qh = 0, Lh = (nh = 0, 0), ph = 0, dh = 0; Oh > nh; ++nh) {
                    var Ih = wh(nh),
                      Jh = 32767 & nh,
                      Sh = Xh[Ih];
                    if (fh[Jh] = Sh, Xh[Ih] = Jh, nh >= ph) {
                      var ah = Oh - nh;
                      if ((Yh > 7e3 || Lh > 24576) && ah > 423) {
                        Rh = Ov(hh, Zh, 0, lh, Ch, ih, Qh, Lh, dh, nh - dh, Rh), Lh = Yh = Qh = 0, dh = nh;
                        for (var Nh = 0; 286 > Nh; ++Nh) Ch[Nh] = 0;
                        for (Nh = 0; 30 > Nh; ++Nh) ih[Nh] = 0
                      }
                      var gh = 2,
                        Fh = 0,
                        sh = Hh,
                        qh = Jh - Sh & 32767;
                      if (ah > 2 && Ih == wh(nh - qh))
                        for (var zh = Math.min(Th, ah) - 1, ch = Math.min(32767, nh), Dh = Math.min(258, ah); ch >= qh && --sh && Jh != Sh;) {
                          if (hh[nh + gh] == hh[nh + gh - qh]) {
                            for (var jh = 0; Dh > jh && hh[nh + jh] == hh[nh + jh - qh]; ++jh);
                            if (jh > gh) {
                              if (gh = jh, Fh = qh, jh > zh) break;
                              var eh = Math.min(qh, jh - 2),
                                Gh = 0;
                              for (Nh = 0; eh > Nh; ++Nh) {
                                var yh = nh - qh + Nh + 32768 & 32767,
                                  Ph = yh - fh[yh] + 32768 & 32767;
                                Ph > Gh && (Gh = Ph, Sh = yh)
                              }
                            }
                          }
                          qh += (Jh = Sh) - (Sh = fh[Jh]) + 32768 & 32767
                        }
                      if (Fh) {
                        lh[Lh++] = 268435456 | cO[gh] << 18 | DO[Fh];
                        var rh = 31 & cO[gh],
                          Uh = 31 & DO[Fh];
                        Qh += gO[rh] + FO[Uh], ++Ch[257 + rh], ++ih[Uh], ph = nh + gh, ++Yh
                      } else lh[Lh++] = hh[nh], ++Ch[hh[nh]]
                    }
                  }
                  Rh = Ov(hh, Zh, kh, lh, Ch, ih, Qh, Lh, dh, nh - dh, Rh)
                }
              return EO(vh, 0, xh + MO(Rh) + 8)
            }(kh = hh, null == (Oh = bh).level ? 6 : Oh.level, null == Oh.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(kh.length)))) : 12 + Oh.mem, vh, 0, !0)),
            Rh = Zh.length;
          return function(hh, bh) {
            var Bh = bh.filename;
            if (hh[0] = 31, hh[1] = 139, hh[2] = 8, hh[8] = 2 > bh.level ? 4 : 9 == bh.level ? 2 : 0, hh[9] = 3, 0 != bh.mtime && Rv(hh, 4, Math.floor(new Date(bh.mtime || Date.now()) / 1e3)), Bh) {
              hh[3] = 8;
              for (var xh = 0; Bh.length >= xh; ++xh) hh[xh + 10] = Bh.charCodeAt(xh)
            }
          }(Zh, bh), Rv(Zh, Rh - 8, Bh.d()), Rv(Zh, Rh - 4, xh), Zh
        }(function(hh) {
          var bh = hh.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(hh);
          for (var Bh = new SO(hh.length + (hh.length >>> 1)), xh = 0, Vh = function(hh) {
              Bh[xh++] = hh
            }, kh = 0; bh > kh; ++kh) {
            if (xh + 5 > Bh.length) {
              var Oh = new SO(xh + 8 + (bh - kh << 1));
              Oh.set(Bh), Bh = Oh
            }
            var vh = hh.charCodeAt(kh);
            128 > vh ? Vh(vh) : 2048 > vh ? (Vh(192 | vh >>> 6), Vh(128 | 63 & vh)) : vh > 55295 && 57344 > vh ? (Vh(240 | (vh = 65536 + (1047552 & vh) | 1023 & hh.charCodeAt(++kh)) >>> 18), Vh(128 | vh >>> 12 & 63), Vh(128 | vh >>> 6 & 63), Vh(128 | 63 & vh)) : (Vh(224 | vh >>> 12), Vh(128 | vh >>> 6 & 63), Vh(128 | 63 & vh))
          }
          return EO(Bh, 0, xh)
        }(OZ(hh))), !0)
      }

      function ZZ(hh) {
        return RZ.apply(this, arguments)
      }

      function RZ() {
        return RZ = kh((function*(hh) {
          const bh = yield function(hh) {
            return LV.apply(this, arguments)
          }(OZ(hh), Hv.DEBUG, {
            rethrow: !0
          });
          return nv(new Uint8Array(yield bh.arrayBuffer()), !0)
        })), RZ.apply(this, arguments)
      }
      let nZ, oZ;
      const WZ = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let TZ = !1;

      function HZ(hh) {
        var bh;
        return ZV(hh) && 0 === hh.length ? (nZ = null !== (bh = nZ) && void 0 !== bh ? bh : vZ([]), nZ) : vZ(hh)
      }

      function tZ(hh) {
        return fZ.apply(this, arguments)
      }

      function fZ() {
        return (fZ = kh((function*(hh) {
          var bh;
          return ZV(hh) && 0 === hh.length ? nZ || (oZ = null !== (bh = oZ) && void 0 !== bh ? bh : ZZ([]).then((hh => (nZ = hh, hh))).catch((hh => {
            throw nZ = void 0, oZ = void 0, hh
          })), oZ) : ZZ(hh)
        }))).apply(this, arguments)
      }

      function XZ(hh) {
        return WZ && !TZ && function(hh) {
          return 2 === hh.type || 3 === hh.type && (0 === hh.data.source || 8 === hh.data.source)
        }(hh)
      }

      function KZ(hh) {
        return {
          event: hh,
          size: IO(hh)
        }
      }

      function mZ(hh, bh) {
        return xh(xh({}, hh), {}, {
          data: bh,
          cv: "2024-10"
        })
      }

      function wZ(hh, bh) {
        return xh(xh({}, hh), {}, {
          cv: "2024-10",
          data: xh(xh({}, hh.data), bh)
        })
      }

      function lZ(hh) {
        try {
          if (2 === hh.type) return KZ(mZ(hh, vZ(hh.data)));
          if (3 === hh.type && 0 === hh.data.source) return KZ(wZ(hh, {
            texts: HZ(hh.data.texts),
            attributes: HZ(hh.data.attributes),
            removes: HZ(hh.data.removes),
            adds: HZ(hh.data.adds)
          }));
          if (3 === hh.type && 8 === hh.data.source) return KZ(wZ(hh, {
            adds: hh.data.adds ? vZ(hh.data.adds) : void 0,
            removes: hh.data.removes ? vZ(hh.data.removes) : void 0
          }))
        } catch (hh) {
          bZ.warn("could not compress event - will use uncompressed event", hh)
        }
        return {
          event: hh,
          size: dO(hh)
        }
      }

      function CZ() {
        return (CZ = kh((function*(hh) {
          try {
            if (2 === hh.type) return KZ(mZ(hh, yield ZZ(hh.data)));
            if (3 === hh.type && 0 === hh.data.source) {
              const [bh, Bh, xh, Vh] = yield Promise.all([tZ(hh.data.texts), tZ(hh.data.attributes), tZ(hh.data.removes), tZ(hh.data.adds)]);
              return KZ(wZ(hh, {
                texts: bh,
                attributes: Bh,
                removes: xh,
                adds: Vh
              }))
            }
            if (3 === hh.type && 8 === hh.data.source) {
              const [bh, Bh] = yield Promise.all([hh.data.adds ? ZZ(hh.data.adds) : void 0, hh.data.removes ? ZZ(hh.data.removes) : void 0]);
              return KZ(wZ(hh, {
                adds: bh,
                removes: Bh
              }))
            }
          } catch (bh) {
            return (hh => {
              if (!hh || "object" != typeof hh) return !1;
              const bh = "name" in hh ? String(hh.name) : "";
              return (hh => !(!hh || "object" != typeof hh) && "NotReadableError" === ("name" in hh ? String(hh.name) : ""))(hh) || bh === lV
            })(bh) && (TZ = !0), bZ.warn("could not compress event asynchronously - trying synchronous compression", bh), lZ(hh)
          }
          return {
            event: hh,
            size: dO(hh)
          }
        }))).apply(this, arguments)
      }

      function iZ(hh, bh) {
        return 5 === hh.type && hh.data.tag === bh
      }

      function YZ(hh) {
        return iZ(hh, "sessionIdle")
      }

      function QZ(hh) {
        return iZ(hh, "$session_ending")
      }

      function LZ(hh) {
        return iZ(hh, "$session_starting")
      }
      var pZ = class {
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
          return Yv(this._instance.get_property(Dk), this.sessionId)
        }
        get zt() {
          var hh;
          const bh = null === (hh = this.ne) || void 0 === hh ? void 0 : hh.sampleRate;
          return tV(bh) ? bh : null
        }
        get ie() {
          var hh, bh;
          return null !== (hh = null === (bh = this.re) || void 0 === bh ? void 0 : bh.getMinimumDuration(this.sessionId)) && void 0 !== hh ? hh : null
        }
        constructor(hh, bh) {
          this._instance = hh, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (hh, bh, Bh) => {
            var xh, Vh, kh, Oh;
            if (!Bh) return;
            if (hh === this.Xt && bh === this.je) return;
            const vh = !Bh.noSessionId && (Bh.activityTimeout || Bh.sessionPastMaximumLength),
              Zh = this.Xt,
              Rh = this.je;
            var nh;
            if (vh && this.Vt("$session_ending", {
                currentSessionId: Zh,
                currentWindowId: Rh,
                nextSessionId: hh,
                nextWindowId: bh,
                changeReason: Bh,
                lastActivityTimestamp: this.le,
                flushed_size: null === (nh = this.Be) || void 0 === nh ? void 0 : nh.currentTrackedSize(Zh)
              }), null === (xh = this._instance.persistence) || void 0 === xh || xh.unregister("$debug_first_full_snapshot_timestamp"), null === (Vh = VZ()) || void 0 === Vh || null === (kh = Vh.resetMaxDepthState) || void 0 === kh || kh.call(Vh), this.Vt("$session_id_change", {
                sessionId: hh,
                windowId: bh,
                changeReason: Bh
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === hh && this.je === bh)) {
              const bh = this.Xt !== hh && !1 !== this.de;
              this.de = "unknown", this.He(bh)
            }
            vh && this.Vt("$session_starting", {
              previousSessionId: Zh,
              previousWindowId: Rh,
              nextSessionId: hh,
              nextWindowId: bh,
              changeReason: Bh,
              lastActivityTimestamp: this.le
            }), null === (Oh = this.re) || void 0 === Oh || Oh.makeSamplingDecisions(hh)
          }, this.Ue = !1, this.We = () => {
            var hh;
            return (null === (hh = this._instance.persistence) || void 0 === hh ? void 0 : hh.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var hh, bh;
            if (0 === this.Rt.data.length) return null;
            const Bh = null === (hh = this.Rt.data[0]) || void 0 === hh ? void 0 : hh.timestamp,
              xh = null === (bh = this.Rt.data[this.Rt.data.length - 1]) || void 0 === bh ? void 0 : bh.timestamp;
            return tV(Bh) && tV(xh) ? xh - Bh : null
          }, this.Ge = () => {
            var hh, bh;
            const Bh = this.ie;
            if (!tV(Bh)) return !1;
            if (null === (hh = null === (bh = this._instance.config.session_recording) || void 0 === bh ? void 0 : bh.strictMinimumDuration) || void 0 === hh || !hh) {
              const hh = this.Qe;
              return tV(hh) && hh >= 0 && Bh > hh
            }
            if (this.We()) return !1;
            const xh = this.Ve();
            return !!TV(xh) || Bh > xh || (null === (Vh = this._instance.persistence) || void 0 === Vh || Vh.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var Vh
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == bV ? void 0 : bV.visibilityState) && ("visible" === bV.visibilityState && (this.Je = !0), this.Vt("window " + bV.visibilityState, {}))
          }, this.Je = null == bh || bh;
          const {
            sessionId: Bh,
            windowId: xh,
            sessionStartTimestamp: Vh
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = Bh, this.je = xh, this._sessionStartTimestamp = Vh, this.et = new CO(this._instance), this.Y = new lO(this._instance), this.tt = new iO(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || bZ.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new tv(this._instance)
        }
        setDocumentWasEverVisible(hh) {
          hh && (this.Je = !0)
        }
        get ln() {
          var hh, bh, Bh, xh, Vh, kh, Oh, vh, Zh;
          const Rh = null === (hh = this.ne) || void 0 === hh ? void 0 : hh.masking,
            nh = {
              maskAllInputs: null === (bh = this._instance.config.session_recording) || void 0 === bh ? void 0 : bh.maskAllInputs,
              maskTextSelector: null === (Bh = this._instance.config.session_recording) || void 0 === Bh ? void 0 : Bh.maskTextSelector,
              blockSelector: null === (xh = this._instance.config.session_recording) || void 0 === xh ? void 0 : xh.blockSelector,
              maskAllElementAttributes: null === (Vh = this._instance.config.session_recording) || void 0 === Vh ? void 0 : Vh.maskAllElementAttributes
            },
            oh = null !== (kh = null == nh ? void 0 : nh.maskAllInputs) && void 0 !== kh ? kh : null == Rh ? void 0 : Rh.maskAllInputs,
            Wh = null !== (Oh = null == nh ? void 0 : nh.maskTextSelector) && void 0 !== Oh ? Oh : null == Rh ? void 0 : Rh.maskTextSelector,
            Th = null !== (vh = null == nh ? void 0 : nh.blockSelector) && void 0 !== vh ? vh : null == Rh ? void 0 : Rh.blockSelector,
            Hh = null !== (Zh = null == nh ? void 0 : nh.maskAllElementAttributes) && void 0 !== Zh ? Zh : null == Rh ? void 0 : Rh.maskAllElementAttributes;
          return oV(oh) && oV(Wh) && oV(Th) && oV(Hh) ? void 0 : {
            maskAllInputs: null == oh || oh,
            maskTextSelector: Wh,
            blockSelector: Th,
            maskAllElementAttributes: Hh
          }
        }
        un() {
          var hh;
          if (this.xe) return;
          const bh = null === (hh = this.ne) || void 0 === hh ? void 0 : hh.masking;
          if (HV(bh)) return;
          const Bh = this._instance.config.session_recording,
            xh = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((hh => {
              const xh = null == Bh ? void 0 : Bh[hh],
                Vh = bh[hh];
              return !oV(xh) && xh !== Vh
            }));
          0 !== xh.length && (this.xe = !0, bZ.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + xh.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == Bh ? void 0 : Bh.maskAllInputs,
              maskTextSelector: null == Bh ? void 0 : Bh.maskTextSelector,
              blockSelector: null == Bh ? void 0 : Bh.blockSelector,
              maskAllElementAttributes: null == Bh ? void 0 : Bh.maskAllElementAttributes
            },
            project: bh
          }))
        }
        get cn() {
          var hh;
          return KV(null === (hh = this._instance.config.session_recording.canvasCapture) || void 0 === hh ? void 0 : hh.resolutionScale, .1, 1, SV("canvas recording resolution scale"), 1)
        }
        get dn() {
          var hh, bh, Bh, xh, Vh, kh, Oh;
          const vh = this._instance.config.session_recording.captureCanvas,
            Zh = null === (hh = this.ne) || void 0 === hh ? void 0 : hh.canvasRecording,
            Rh = null !== (bh = null !== (Bh = null == vh ? void 0 : vh.recordCanvas) && void 0 !== Bh ? Bh : null == Zh ? void 0 : Zh.enabled) && void 0 !== bh && bh,
            nh = null !== (xh = null !== (Vh = null == vh ? void 0 : vh.canvasFps) && void 0 !== Vh ? Vh : null == Zh ? void 0 : Zh.fps) && void 0 !== xh ? xh : 4;
          let oh = null !== (kh = null !== (Oh = null == vh ? void 0 : vh.canvasQuality) && void 0 !== Oh ? Oh : null == Zh ? void 0 : Zh.quality) && void 0 !== kh ? kh : .4;
          if ("string" == typeof oh) {
            const hh = parseFloat(oh);
            oh = isNaN(hh) ? .4 : hh
          }
          return {
            enabled: Rh,
            fps: KV(nh, 0, 12, SV("canvas recording fps"), 4),
            quality: KV(oh, 0, 1, SV("canvas recording quality"), .4)
          }
        }
        get hn() {
          var hh;
          const bh = !!(null === (hh = this.ne) || void 0 === hh ? void 0 : hh.consoleLogRecordingEnabled),
            Bh = this._instance.config.enable_recording_console_log;
          return null != Bh ? Bh : bh
        }
        get fn() {
          var hh, bh, Bh;
          const xh = null === (hh = this.ne) || void 0 === hh ? void 0 : hh.networkPayloadCapture,
            Vh = {
              recordHeaders: null === (bh = this._instance.config.session_recording) || void 0 === bh ? void 0 : bh.recordHeaders,
              recordBody: null === (Bh = this._instance.config.session_recording) || void 0 === Bh ? void 0 : Bh.recordBody
            },
            kh = (null == Vh ? void 0 : Vh.recordHeaders) || (null == xh ? void 0 : xh.recordHeaders),
            Oh = (null == Vh ? void 0 : Vh.recordBody) || (null == xh ? void 0 : xh.recordBody),
            vh = hZ(this._instance.config.capture_performance),
            Zh = hZ(null == xh ? void 0 : xh.capturePerformance),
            Rh = !!(fV(vh) ? vh : Zh);
          return kh || Oh || Rh ? {
            recordHeaders: kh,
            recordBody: Oh,
            recordPerformance: Rh
          } : void 0
        }
        vn() {
          var hh, bh;
          const Bh = [],
            Vh = null === (hh = VV.__PosthogExtensions__) || void 0 === hh || null === (hh = hh.rrwebPlugins) || void 0 === hh ? void 0 : hh.getRecordConsolePlugin;
          Vh && this.hn && Bh.push(Vh());
          const kh = null === (bh = VV.__PosthogExtensions__) || void 0 === bh || null === (bh = bh.rrwebPlugins) || void 0 === bh ? void 0 : bh.getRecordNetworkPlugin;
          if (this.fn && RV(kh))
            if (!gV.includes(BV.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const hh = RV(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              Bh.push(kh(xh(xh({}, ((hh, bh, Bh) => {
                const Vh = {
                    payloadSizeLimitBytes: uV.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...uV.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...bh.payloadHostDenyList || [], ...uV.payloadHostDenyList]
                  },
                  kh = !1 !== hh.session_recording.recordHeaders && bh.recordHeaders,
                  Oh = !1 !== hh.session_recording.recordBody && bh.recordBody,
                  vh = !1 !== hh.capture_performance && bh.recordPerformance,
                  Zh = (hh => {
                    const bh = EV(hh);
                    return hh => ((null == hh ? void 0 : hh.requestBody) && (hh.requestBody = kk(hh.requestBody, hh.requestHeaders, bh, "Request")), (null == hh ? void 0 : hh.responseBody) && (hh.responseBody = kk(hh.responseBody, hh.responseHeaders, bh, "Response")), hh)
                  })(Vh),
                  Rh = bh => {
                    return Zh(((hh, bh, Bh) => {
                      var xh;
                      if (null == Bh ? void 0 : Bh(hh.name)) return;
                      const Vh = FV(hh.name);
                      let kh = 0 === bh.indexOf("http") ? null === (xh = FV(bh)) || void 0 === xh ? void 0 : xh.pathname : bh;
                      "/" === kh && (kh = "");
                      const Oh = null == Vh ? void 0 : Vh.pathname.replace(kh || "", "");
                      return Vh && Oh && Vk.some((hh => 0 === Oh.indexOf(hh))) ? void 0 : hh
                    })((xk((xh = bh).requestHeaders), xk(xh.responseHeaders), xh), hh.api_host, Bh));
                    var xh
                  },
                  nh = RV(hh.session_recording.maskNetworkRequestFn);
                return nh && RV(hh.session_recording.maskCapturedNetworkRequestFn) ? JV.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : nh && (hh.session_recording.maskCapturedNetworkRequestFn = bh => {
                  const Bh = hh.session_recording.maskNetworkRequestFn({
                    url: bh.name
                  });
                  return !Bh && bh.isInitial ? Bh : xh(xh({}, bh), {}, {
                    name: null == Bh ? void 0 : Bh.url
                  })
                }), Vh.maskRequestFn = RV(hh.session_recording.maskCapturedNetworkRequestFn) ? bh => {
                  var Bh, xh;
                  const Vh = Rh(bh);
                  if (!Vh) return;
                  const kh = Vh.isInitial ? {
                      name: "",
                      entryType: Vh.entryType,
                      startTime: Vh.startTime,
                      duration: Vh.duration,
                      endTime: Vh.endTime,
                      timeOrigin: Vh.timeOrigin,
                      timestamp: Vh.timestamp,
                      isInitial: !0
                    } : void 0,
                    Oh = null === (Bh = (xh = hh.session_recording).maskCapturedNetworkRequestFn) || void 0 === Bh ? void 0 : Bh.call(xh, Vh);
                  return HV(Oh) && kh ? (vk.add(kh), kh) : null != Oh ? Oh : void 0
                } : hh => function(hh) {
                  if (!oV(hh)) return hh.requestBody = Ok(hh.requestBody, "Request"), hh.responseBody = Ok(hh.responseBody, "Response"), hh
                }(Rh(hh)), xh(xh(xh({}, uV), Vh), {}, {
                  recordHeaders: kh,
                  recordBody: Oh,
                  recordPerformance: vh,
                  recordInitialRequests: vh,
                  streamNetworkBody: !0 === hh.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.fn, hh)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else bZ.info("NetworkCapture not started because we are on localhost.");
          return Bh
        }
        pn(hh) {
          return this._instance.config.disable_capture_url_hashes ? wV(hh) : hh
        }
        mn(hh) {
          const bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? wV(hh) : this.pn(hh),
            Bh = this._instance.config.mask_personal_data_properties ? [...pv, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(hh, bh) {
            if (!hh || !bh || !bh.length) return hh;
            const Bh = hh.split("#"),
              xh = Bh[1],
              Vh = (Bh[0] || "").split("?"),
              kh = Vh[1],
              Oh = Vh[0],
              vh = (kh || "").split("&"),
              Zh = [];
            for (let nh = 0; vh.length > nh; nh++) {
              const hh = vh[nh].split("=");
              ZV(hh) && (bh.includes(hh[0]) ? Zh.push(hh[0] + "=<masked>") : Zh.push(vh[nh]))
            }
            let Rh = Oh;
            return null != kh && (Rh += "?" + Zh.join("&")), null != xh && (Rh += "#" + xh), Rh
          }(bh, Bh))
        }
        gn(hh) {
          const bh = this._instance.config.session_recording;
          if (bh.maskCapturedNetworkRequestFn) {
            var Bh;
            const xh = bh.maskCapturedNetworkRequestFn({
              name: hh
            });
            return null !== (Bh = null == xh ? void 0 : xh.name) && void 0 !== Bh ? Bh : null == xh ? void 0 : xh.url
          }
          if (bh.maskNetworkRequestFn) {
            const Bh = bh.maskNetworkRequestFn({
              url: hh
            });
            return null == Bh ? void 0 : Bh.url
          }
          return hh
        }
        yn(hh) {
          try {
            return hh.rrwebMethod(), !0
          } catch (bh) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: hh.enqueuedAt || Date.now(),
              attempt: hh.attempt + 1,
              rrwebMethod: hh.rrwebMethod
            }) : bZ.warn("could not emit queued rrweb event.", bh, hh), !1
          }
        }
        Vt(hh, bh) {
          return this.yn(xZ((() => kZ().addCustomEvent(hh, bh))))
        }
        bn() {
          var hh;
          return this.ae && !0 === (null === (hh = this._instance.config.session_recording) || void 0 === hh ? void 0 : hh.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(hh) {
          if (!this.bn()) return !1;
          try {
            const bh = kZ();
            return !!bh && (bh.addCustomEvent("$json_ld", hh), this.bn())
          } catch (hh) {
            return !1
          }
        }
        kn() {
          let hh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var bh;
            return null === (bh = this._n) || void 0 === bh ? void 0 : bh.scan(hh)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !ux) return;
            const hh = new URL(ux.location.href),
              bh = this.mn(hh.origin + hh.pathname + hh.search);
            this.xn !== bh && (this.xn = bh, this.Vt("$url_changed", {
              href: bh
            }))
          } catch (hh) {}
        }
        Cn() {
          if (this.ce.length) {
            const hh = [...this.ce];
            this.ce = [], hh.forEach((hh => {
              Date.now() - hh.enqueuedAt > 2e3 || this.yn(hh)
            }))
          }
        }
        jt() {
          return this.yn(xZ((() => kZ().takeFullSnapshot())))
        }
        get In() {
          var hh, bh, Bh;
          if ((null === (hh = this.re) || void 0 === hh ? void 0 : hh.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var xh;
            const hh = null === (xh = this._instance.config.session_recording) || void 0 === xh ? void 0 : xh.trigger_pending_buffer_interval_millis;
            return tV(hh) && Number.isFinite(hh) && hh >= 1e3 && 36e5 >= hh ? hh : 6e4
          }
          return null !== (bh = null === (Bh = this._instance.config.session_recording) || void 0 === Bh ? void 0 : Bh.full_snapshot_interval_millis) && void 0 !== bh ? bh : 3e5
        }
        Mn() {
          if (this.Tn && clearInterval(this.Tn), !0 === this.de) return;
          const hh = this.In;
          hh && (this.Tn = setInterval((() => {
            this.jt()
          }), hh))
        }
        Bt(hh) {
          "event" === hh && this.Rn(), !this.Y.urlBlocked && ["sampled", "active"].includes(this.status) && this.Mn()
        }
        En() {
          var hh;
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (hh = this._n) || void 0 === hh || hh.scan(), clearInterval(this.Tn), bZ.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var hh;
          this.Y.urlBlocked && (null === (hh = this._n) || void 0 === hh || hh.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), bZ.info("recording resumed"))
        }
        $n(hh, bh) {
          var Bh;
          if ("event" === hh && this.Rn(), !this.ue && (null === (Bh = this.re) || void 0 === Bh ? void 0 : Bh.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var xh, Vh;
              const Bh = "url" === hh ? jk : ek;
              null === (xh = this._instance.persistence) || void 0 === xh || xh.register({
                [Bh]: this.sessionId
              }), null === (Vh = this.re) || void 0 === Vh || Vh.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(hh + "_trigger_matched", {
                ["url" === hh ? "matchedUrl" : "matchedEvent"]: bh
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
          const hh = this._instance.get_property("$session_recording_remote_config");
          if (!hh) return;
          let bh;
          try {
            bh = nV(hh) ? hh : JSON.parse(hh)
          } catch (hh) {
            return void bZ.warn("persisted remote config for session recording is invalid and will be ignored", hh)
          }
          if (!this.isStarted && !this.Ue) {
            var Bh;
            const xh = null !== (Bh = bh.cache_timestamp) && void 0 !== Bh ? Bh : Date.now();
            if (Date.now() - xh > 36e5) return void bZ.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: xh,
              persistedConfig: hh
            })
          }
          return bh
        }
        On(hh, bh, Bh) {
          this._instance.get_property(hh) && (bh(), Bh())
        }
        start(hh) {
          var bh, Bh;
          const xh = this.ne;
          if (!xh) return void bZ.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const hh = !1 !== this.de && !this.we;
            this.Ke(hh ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = hh, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: Vh,
            windowId: kh,
            sessionStartTimestamp: Oh
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = Vh, this.je = kh, this._sessionStartTimestamp = Oh, this.Ln(), null === (bh = this._instance.persistence) || void 0 === bh || bh.unregister("$debug_first_full_snapshot_timestamp"), (null == xh ? void 0 : xh.endpoint) && (this.oe = null == xh ? void 0 : xh.endpoint), this.re = 2 === (null == xh ? void 0 : xh.version) && (null == xh ? void 0 : xh.triggerGroups) && xh.triggerGroups.length > 0 ? new Lv(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new Qv(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(xh), null === (Bh = this.Wt) || void 0 === Bh || Bh.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((hh, bh) => this.$n(hh, bh))), this.On(sk, (() => {
            this.overrideSampling()
          }), (() => {
            var hh;
            return null === (hh = this._instance.persistence) || void 0 === hh ? void 0 : hh.unregister(sk)
          })), this.On(qk, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var hh;
            return null === (hh = this._instance.persistence) || void 0 === hh ? void 0 : hh.unregister(qk)
          })), this.On(ck, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var hh;
            return null === (hh = this._instance.persistence) || void 0 === hh ? void 0 : hh.unregister(ck)
          })), this.On(zk, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var hh;
            return null === (hh = this._instance.persistence) || void 0 === hh ? void 0 : hh.unregister(zk)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (NV(ux, "beforeunload", this.Ze), NV(ux, "pagehide", this.en), NV(ux, "offline", this.nn), NV(ux, "online", this.rn), NV(bV, "visibilitychange", this.sn), !this.De && RV(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && RV(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((hh, bh, Bh) => {
              var xh;
              null === (xh = this.Ne) || void 0 === xh || xh.call(this), this.Ne = void 0, this.qe(hh, bh, Bh)
            }))
          })) : RV(this.Yt.on) || bZ.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), HV(this.Le) && (this.Le = this._instance.on("eventCaptured", (hh => {
            try {
              if ("$pageview" === hh.event) {
                const bh = (null == hh ? void 0 : hh.properties.$current_url) ? this.mn(hh.properties.$current_url) : "";
                if (!bh) return;
                this.Vt("$pageview", {
                  href: bh
                })
              }
            } catch (hh) {
              bZ.error("Could not add $pageview to rrweb session", hh)
            }
          }))), "active" === this.status && this.qt(hh || "recording_initialized"))
        }
        Fn() {
          var hh, bh, Bh, xh, Vh, kh;
          null == ux || ux.removeEventListener("beforeunload", this.Ze), null == ux || ux.removeEventListener("pagehide", this.en), null == ux || ux.removeEventListener("offline", this.nn), null == ux || ux.removeEventListener("online", this.rn), null == bV || bV.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (hh = this.Le) || void 0 === hh || hh.call(this), this.Le = void 0, null === (bh = this.Wt) || void 0 === bh || bh.call(this), this.Wt = void 0, null === (Bh = this.De) || void 0 === Bh || Bh.call(this), this.De = void 0, null === (xh = this.Fe) || void 0 === xh || xh.call(this), this.Fe = void 0, null === (Vh = this.Ne) || void 0 === Vh || Vh.call(this), this.Ne = void 0, null === (kh = this.re) || void 0 === kh || kh.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var hh, bh;
          null === (hh = this.Bn) || void 0 === hh || hh.stop(), this.ce = [], null === (bh = this._n) || void 0 === bh || bh.stop(), this._n = void 0, this.ae = !1;
          try {
            var Bh;
            null === (Bh = this.se) || void 0 === Bh || Bh.call(this)
          } catch (hh) {
            bZ.warn("could not stop rrweb", hh)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const hh = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            hh === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), bZ.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), bZ.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), bZ.info("stopped")
        }
        Un() {
          this.Ke(void 0, {
            preserveLogDedup: this.Ue
          }), this.ye = !1
        }
        flushBeforeIdentityReset() {
          (this.isStarted || this.Pe) && (this.Xe(), this.Ye())
        }
        He(hh) {
          this.Ue = !0, this.le = Date.now();
          try {
            var bh, Bh;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (bh = VZ()) || void 0 === bh || null === (Bh = bh.resetSnapshotCostState) || void 0 === Bh || Bh.call(bh), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(hh ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(hh) {
          let {
            preserveLogDedup: bh = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !oV(hh), this.Hn = hh, oV(hh)) return void(bh || (this.Vn = void 0));
          if (this.Ue) return;
          const Bh = `${this.sessionId}:${hh}`;
          Bh !== this.Vn && (this.Vn = Bh, bZ.info(`holding buffer: ${hh}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: hh = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, hh && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), bZ.info("discarded")
        }
        Qn(hh, bh, Bh, xh, Vh) {
          if (-1 === Bh) return this.me += 1, void bZ.warn("could not stringify event - dropping it to keep the rest of the recording");
          const kh = {
            $snapshot_bytes: Bh,
            $snapshot_data: bh,
            $session_id: xh,
            $window_id: Vh
          };
          "disabled" !== this.status ? (this.Zn(hh, xh), this.Jn(kh)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (hh) {
            this.Se || (this.Se = !0, bZ.error("could not track full snapshot cost", hh))
          }
        }
        Xn() {
          var hh, bh;
          const Bh = null === (hh = VZ()) || void 0 === hh || null === (bh = hh.getLastSnapshotCost) || void 0 === bh ? void 0 : bh.call(hh);
          Bh && Bh !== this.Wn && (this.Wn = Bh, 500 > Bh.durationMs || bZ.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(Bh.durationMs),
            stylesheetMs: Math.round(Bh.stylesheetMs),
            nodeCount: Bh.nodeCount,
            cssRuleCount: Bh.cssRuleCount,
            nonDeferrableCssRuleCount: Bh.nonDeferrableCssRuleCount,
            deferredStylesheetCount: Bh.deferredStylesheetCount
          }))
        }
        Zn(hh, bh) {
          2 !== hh.type ? 3 === hh.type && (oV(this.Te) || this.Te === bh || this.Re === bh || (this.Re = bh, bZ.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: bh
          }), this.jt())) : this.Te = bh
        }
        Yn(hh) {
          hh.counted && hh.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), hh.counted = !1, this.Ae = this.Ae.filter((bh => bh !== hh))
        }
        ti(hh, bh, Bh) {
          hh.processed || hh.generation !== this.Oe || (hh.processed = !0, this.Qn(hh.event, bh, Bh, hh.targetSessionId, hh.targetWindowId))
        }
        ei(hh) {
          try {
            let bh, Bh = hh.event;
            if (hh.compressionEnabled) try {
              ({
                event: Bh,
                size: bh
              } = lZ(hh.event))
            } catch (hh) {
              bZ.warn("could not process queued compression event - will use uncompressed event", hh)
            }
            oV(bh) && (bh = dO(hh.event));
            try {
              this.ti(hh, Bh, bh)
            } catch (hh) {
              bZ.warn("could not capture queued compression event", hh)
            }
          } finally {
            this.Yn(hh)
          }
        }
        Xe() {
          [...this.Ae].forEach((hh => {
            try {
              this.ei(hh)
            } catch (hh) {
              bZ.warn("could not drain queued compression event", hh)
            }
          }))
        }
        ni(hh, bh, Bh, xh) {
          var Vh = this;
          const Oh = {
            event: hh,
            compressionEnabled: bh,
            targetSessionId: Bh,
            targetWindowId: xh,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(Oh), this.$e += 1;
          const vh = (Zh = kh((function*() {
            try {
              if (Oh.processed) return;
              let Bh, xh;
              try {
                const Vh = bh ? XZ(hh) ? yield function(hh) {
                  return CZ.apply(this, arguments)
                }(hh): lZ(hh): {
                  event: hh,
                  size: dO(hh)
                };
                Bh = Vh.event, xh = Vh.size
              } catch (bh) {
                bZ.warn("could not process queued compression event - will use uncompressed event", bh), Bh = hh, xh = dO(hh)
              }
              Vh.ti(Oh, Bh, xh)
            } finally {
              Vh.Yn(Oh)
            }
          })), function() {
            return Zh.apply(this, arguments)
          });
          var Zh;
          this.jn = this.jn ? this.jn.catch((() => {})).then(vh) : vh()
        }
        onRRwebEmit(hh) {
          var bh, Bh, xh, Vh, kh, Oh, vh, Zh, Rh, nh, oh, Wh;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !hh || !nV(hh)) return;
          if (4 === hh.type) {
            const bh = this.mn(hh.data.href);
            if (this.xn = bh, !bh) return;
            hh.data.href = bh
          } else this.Sn();
          if (null === (bh = this.re) || void 0 === bh || bh.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((hh, bh) => this.$n(hh, bh))), this.Y.urlBlocked && (5 !== (nh = hh).type || "recording paused" !== nh.data.tag)) return;
          2 === hh.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (oh = this.Bn) || void 0 === oh || oh.reset(), null === (Wh = this._instance.persistence) || void 0 === Wh || Wh.register_once({
            $debug_first_full_snapshot_timestamp: hh.timestamp
          }, void 0));
          const Th = 2 === hh.type && (null === (Bh = this.re) || void 0 === Bh ? void 0 : Bh.hasPendingTriggers(this.sessionId));
          Th && this.ii();
          const Hh = this.Bn ? this.Bn.throttleMutations(hh) : hh;
          if (!Hh) return void(!0 === this.de && this.he++);
          const th = function(hh) {
              const bh = hh;
              if (bh && nV(bh) && 6 === bh.type && nV(bh.data) && "rrweb/console@1" === bh.data.plugin) {
                bh.data.payload.payload.length > 10 && (bh.data.payload.payload = bh.data.payload.payload.slice(0, 10), bh.data.payload.payload.push("...[truncated]"));
                const Bh = [];
                for (let hh = 0; bh.data.payload.payload.length > hh; hh++) Bh.push(bh.data.payload.payload[hh] && bh.data.payload.payload[hh].length > 2e3 ? bh.data.payload.payload[hh].slice(0, 2e3) + "...[truncated]" : bh.data.payload.payload[hh]);
                return bh.data.payload.payload = Bh, hh
              }
              return hh
            }(Hh),
            fh = function(hh) {
              return QZ(hh) ? hh.data.payload : null
            }(th),
            Xh = function(hh) {
              return LZ(hh) ? hh.data.payload : null
            }(th),
            Kh = function(hh) {
              return YZ(hh) ? hh.data.payload : null
            }(th);
          fh || Xh ? (null == fh ? void 0 : fh.lastActivityTimestamp) && (th.timestamp = fh.lastActivityTimestamp) : (null == Kh ? void 0 : Kh.sessionId) || this.ri(th);
          const mh = null !== (xh = null !== (Vh = null !== (kh = null == fh ? void 0 : fh.currentSessionId) && void 0 !== kh ? kh : null == Xh ? void 0 : Xh.nextSessionId) && void 0 !== Vh ? Vh : null == Kh ? void 0 : Kh.sessionId) && void 0 !== xh ? xh : this.Xt,
            wh = null !== (Oh = null !== (vh = null !== (Zh = null == fh ? void 0 : fh.currentWindowId) && void 0 !== Zh ? Zh : null == Xh ? void 0 : Xh.nextWindowId) && void 0 !== vh ? vh : null == Kh ? void 0 : Kh.windowId) && void 0 !== Oh ? Oh : this.je;
          if (!0 === this.de && ! function(hh) {
              return YZ(hh) || QZ(hh) || LZ(hh)
            }(th)) return void(function(hh) {
            return 2 === hh.type || 4 === hh.type || 3 === hh.type && 9 !== hh.data.source
          }(th) && this.he++);
          2 === th.type && (this.he = 0), Kh && (th.timestamp = Kh.lastActivityTimestamp + Kh.threshold);
          const lh = this.ae;
          this.ae = !0, Th ? this.kn(!0) : lh || this.kn();
          const Ch = null === (Rh = this._instance.config.session_recording.compress_events) || void 0 === Rh || Rh;
          if (5 === th.type && "$json_ld" === th.data.tag) {
            let bh;
            try {
              bh = ux ? this.mn(ux.location.href) : void 0
            } catch (hh) {}
            th.data.href = bh
          }
          if (this.$e > 0 || Ch && XZ(th)) return void this.ni(th, Ch, mh, wh);
          const {
            event: ih,
            size: Yh
          } = Ch ? lZ(th) : {
            event: th,
            size: dO(th)
          };
          this.Qn(th, ih, Yh, mh, wh)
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
          }) : VO
        }
        log(hh) {
          let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var Bh;
          null === (Bh = this._instance.sessionRecording) || void 0 === Bh || Bh.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: bh,
                trace: [],
                payload: [JSON.stringify(hh)]
              }
            },
            timestamp: Date.now()
          })
        }
        overrideLinkedFlag() {
          this.et.linkedFlagSeen = !0, this.jt(), this.Rn(), this.qt("linked_flag_overridden")
        }
        overrideSampling() {
          var hh;
          null === (hh = this._instance.persistence) || void 0 === hh || hh.register({
            $session_is_sampled: this.sessionId,
            $replay_sample_rate: null
          }), this.jt(), this.Rn(), this.qt("sampling_overridden")
        }
        overrideTrigger(hh) {
          this.$n(hh), this.Rn()
        }
        oi() {
          try {
            var hh;
            const bh = null == ux || null === (hh = ux.location) || void 0 === hh ? void 0 : hh.href;
            if (!bh) return;
            const Bh = this.mn(bh);
            if (!Bh) return;
            return new URL(Bh).hostname || void 0
          } catch (hh) {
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
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((hh => 5 === (null == hh ? void 0 : hh.type) && !QZ(hh) && !LZ(hh)))
        }
        li() {
          var hh, bh;
          return null !== (hh = null === (bh = this.re) || void 0 === bh ? void 0 : bh.getPendingTriggerConditions(this.sessionId)) && void 0 !== hh ? hh : []
        }
        ui(hh) {
          if ("buffering" !== hh) return oV(this.ci) || this._instance.register_for_session({
            [Mk]: []
          }), void(this.ci = void 0);
          const bh = this.li();
          if (0 === bh.length) return oV(this.ci) || this._instance.register_for_session({
            [Mk]: []
          }), void(this.ci = void 0);
          const Bh = bh.join(", "),
            xh = `${this.sessionId}:${Bh}`;
          xh !== this.ci && (this.ci = xh, this._instance.register_for_session({
            [Mk]: bh
          }), bZ.info(`buffering: ${Bh}`))
        }
        di() {
          var hh;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (hh = this._instance.persistence) || void 0 === hh ? void 0 : hh.hi) && Tv.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, Tv.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const hh = Tv.Dt(this.an);
          Tv.Pt(this.an), nV(hh) && ZV(hh.data) && 0 !== hh.data.length && ZV(hh.sizes) && hh.sizes.length === hh.data.length && tV(hh.size) && hh.sessionId === this.Xt && hh.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = hh))
        }
        Ye() {
          let hh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var bh;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (hh && this.fi(), this.Rt);
          const Bh = this.Rt;
          null === (bh = this.re) || void 0 === bh || bh.ensureSamplingDecision(this.sessionId);
          const Vh = this.Ge(),
            kh = this.status;
          if (this.ui(kh), "buffering" === kh || "paused" === kh || "disabled" === kh || Vh) return !hh || "active" !== kh && "sampled" !== kh || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== Bh) return this.Rt;
          if (Bh.data.length > 0) {
            var Oh;
            const hh = this.oi();
            JO(Bh).forEach((bh => {
              try {
                var Bh;
                null === (Bh = this.Be) || void 0 === Bh || Bh.trackSize(bh.sessionId, bh.size), this.mi(xh(xh(xh(xh({
                  $snapshot_bytes: bh.size,
                  $snapshot_data: bh.data,
                  $session_id: bh.sessionId,
                  $window_id: bh.windowId,
                  $lib: Hv.LIB_NAME,
                  $lib_version: Hv.LIB_VERSION,
                  $snapshot_host: hh
                }, this.fe > 0 ? {
                  $sdk_debug_replay_throttled_mutations_dropped: this.fe
                } : {}), this.ve > 0 ? {
                  $sdk_debug_replay_oversized_mutations_dropped: this.ve
                } : {}), this.pe > 0 ? {
                  $sdk_debug_replay_oversized_mutation_bytes_dropped: this.pe
                } : {}), this.me > 0 ? {
                  $sdk_debug_replay_unstringifiable_events_dropped: this.me
                } : {}))
              } catch (hh) {
                bZ.warn("could not capture snapshot chunk - skipping it", hh)
              }
            })), oV(this.pi) || (Tv.Pt(this.an), this.pi = void 0), null === (Oh = this.re) || void 0 === Oh || Oh.onFlushComplete()
          }
          return this.tn()
        }
        Jn(hh) {
          var bh;
          const Bh = 2 + ((null === (bh = this.Rt) || void 0 === bh ? void 0 : bh.data.length) || 0),
            xh = hh.$session_id,
            Vh = this.Rt.sessionId !== xh;
          if (Vh || !0 !== this.de && !this.ge && this.Rt.size + hh.$snapshot_bytes + Bh > 943718.4) {
            const bh = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== bh) return;
            Vh && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = xh, this.Rt.windowId = hh.$window_id
          }
          this.ge && (this.be || this.Rt.size + hh.$snapshot_bytes + Bh > 943718.4) ? this.be = !0 : (this.Rt.size += hh.$snapshot_bytes, this.Rt.data.push(hh.$snapshot_data), this.Rt.sizes.push(hh.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
        }
        mi(hh) {
          this._instance.capture("$snapshot", hh, {
            _url: this._instance.requestRouter.endpointFor("api", this.oe),
            _noTruncate: !0,
            _batchKey: "recordings",
            skip_client_rate_limiting: !0
          })
        }
        get Qe() {
          var hh, bh;
          const Bh = null === (hh = this.Rt) || void 0 === hh ? void 0 : hh.data[(null === (bh = this.Rt) || void 0 === bh ? void 0 : bh.data.length) - 1];
          return Bh ? Bh.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let hh = -1;
          for (let bh = this.Rt.data.length - 1; bh >= 0; bh--)
            if (4 === this.Rt.data[bh].type) {
              hh = bh;
              break
            } return 0 > hh ? this.tn() : (this.Rt.data = this.Rt.data.slice(hh), this.Rt.sizes = this.Rt.sizes.slice(hh), this.Rt.size = this.Rt.sizes.reduce(((hh, bh) => hh + bh), 0), this.Rt)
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
        qt(hh, bh) {
          this._instance.register_for_session({
            [xO]: hh
          }), bZ.info(hh.replace("_", " "), bh), "session_id_changed" !== hh && this.Vt("$recording_started", xh({
            reason: hh
          }, bh))
        }
        gi(hh) {
          var bh;
          return 3 === hh.type && -1 !== BZ.indexOf(null === (bh = hh.data) || void 0 === bh ? void 0 : bh.source)
        }
        ri(hh) {
          const bh = this.gi(hh);
          bh || !0 === this.de || hh.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: hh.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: Bh,
            sessionId: xh
          } = this.Yt.checkAndGetSessionAndWindowId(!bh, hh.timestamp);
          let Vh = !1;
          if (bh && (this.le = hh.timestamp, this.de)) {
            const bh = "unknown" === this.de;
            this.de = !1, bh || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: hh.type
            }), Vh = !0)
          }
          const kh = this.Xt !== xh,
            Oh = this.je !== Bh;
          if (this.je = Bh, this.Xt = xh, kh || Oh) {
            const hh = kh && !1 !== this.de;
            hh && (this.de = "unknown"), this.He(hh)
          } else if (bh && this.Rn(), Vh) {
            var vh;
            const hh = ["sampled", "active"].includes(this.status) || (null === (vh = this.re) || void 0 === vh ? void 0 : vh.hasPendingTriggers(this.sessionId));
            this.he > 0 && hh && this.jt(), this.kn(), this.Mn()
          }
        }
        ze() {
          var hh;
          null === (hh = this.re) || void 0 === hh || hh.clearConditionalRecordingPersistence()
        }
        get sdkDebugProperties() {
          var hh;
          return {
            $recording_status: this.status,
            $sdk_debug_replay_flush_hold_reason: this.Hn,
            $sdk_debug_replay_internal_buffer_length: this.Rt.data.length,
            $sdk_debug_replay_internal_buffer_size: this.Rt.size,
            $sdk_debug_session_start: this._sessionStartTimestamp,
            $sdk_debug_replay_flushed_size: null === (hh = this.Be) || void 0 === hh ? void 0 : hh.currentTrackedSize(this.sessionId),
            $sdk_debug_replay_rrweb_error: this.ke,
            [bO]: this.yi,
            [BO]: this._e
          }
        }
        get yi() {
          var hh, bh, Bh;
          return !!this.se && (null === (hh = null === (bh = kZ()) || void 0 === bh || null === (Bh = bh.isRecording) || void 0 === Bh ? void 0 : Bh.call(bh)) || void 0 === hh || hh)
        }
        Dn() {
          var hh;
          if (this.se) return;
          this._e = !0;
          const bh = {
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
            Bh = this._instance.config.session_recording;
          for (const [nh, oh] of Object.entries(Bh || {}))
            if (nh in bh)
              if ("maskInputOptions" === nh) bh.maskInputOptions = xh({
                password: !0
              }, oh);
              else if ("sampling" === nh) {
            const hh = null != oh ? oh : {},
              Bh = {};
            oV(hh.mousemove) || (Bh.mousemove = hh.mousemove), oV(hh.mouseInteraction) || (Bh.mouseInteraction = hh.mouseInteraction), bh.sampling = Bh
          } else bh[nh] = oh;
          var Vh, kh, Oh, vh;
          !0 === (null == Bh ? void 0 : Bh.captureJsonLd) && !0 !== bh.slimDOMOptions && "all" !== bh.slimDOMOptions && (bh.slimDOMOptions = xh(xh({}, bh.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (bh.recordCanvas = !0, bh.sampling = xh(xh({}, bh.sampling), {}, {
            canvas: this.dn.fps
          }), bh.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, bh.canvasResolutionScale = this.cn, bh.canvasMasking = {
            configured: () => {
              var hh;
              return RV(null === (hh = this._instance.config.session_recording) || void 0 === hh || null === (hh = hh.canvasCapture) || void 0 === hh ? void 0 : hh.maskRegionsFn)
            },
            regionsFn: hh => {
              var bh;
              const Bh = null === (bh = this._instance.config.session_recording) || void 0 === bh || null === (bh = bh.canvasCapture) || void 0 === bh ? void 0 : bh.maskRegionsFn;
              if (RV(Bh)) try {
                var xh;
                return null !== (xh = Bh(hh)) && void 0 !== xh ? xh : null
              } catch (hh) {
                return this.Ie || (this.Ie = !0, bZ.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", hh)), null
              }
            }
          }), this.ln && (bh.maskAllInputs = null === (Vh = this.ln.maskAllInputs) || void 0 === Vh || Vh, bh.maskTextSelector = null !== (kh = this.ln.maskTextSelector) && void 0 !== kh ? kh : void 0, bh.blockSelector = null !== (Oh = this.ln.blockSelector) && void 0 !== Oh ? Oh : void 0, bh.maskAllElementAttributes = null !== (vh = this.ln.maskAllElementAttributes) && void 0 !== vh && vh), bh.maskAllElementAttributes && bh.maskAttributeFn && (bh.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, bZ.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const Zh = kZ();
          if (!Zh) return void bZ.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (hh = this.Bn) && void 0 !== hh ? hh : new ov(Zh, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (hh, bh) => {
              const Bh = `Too many mutations on node '${hh}'. Rate limiting. This could be due to SVG animations or something similar`;
              bZ.info(Bh, {
                node: bh
              }), this.log("[SessionRecording] " + Bh, "warn")
            },
            onDroppedAttributeMutations: hh => this.fe += hh,
            bytesRefillRate: this._instance.config.session_recording.__mutationBytesRefillRate,
            bytesBucketSize: this._instance.config.session_recording.__mutationBytesBucketSize,
            resyncIntervalMs: this.In,
            onDroppedOversizedMutation: hh => {
              0 === this.ve && this.log("[SessionRecording] Dropped an oversized DOM mutation to keep the recording playable. The recording will resync with a full snapshot.", "warn"), this.ve += 1, this.pe += hh
            },
            requestFullSnapshot: () => this.jt()
          });
          const Rh = this.vn();
          if (this.se = Zh(xh(xh({
              emit: hh => {
                this.onRRwebEmit(hh)
              },
              plugins: Rh,
              errorHandler: (hh, bh) => "rrweb" === bh && (this.Me || (this.Me = !0, bZ.error("rrweb internal error - recording will continue but may be incomplete", hh)), !0)
            }, bh), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void bZ.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == Bh ? void 0 : Bh.captureJsonLd) && bV && (null == ux ? void 0 : ux.MutationObserver) && !this._n && (this._n = function(hh, bh, Bh) {
            const xh = new WeakMap,
              Vh = Bh.getCaptureState || (() => !0);
            let kh = dv;
            const Oh = function(hh, bh) {
                const Bh = bh.attributeFilter;
                return bh.maskAllElementAttributes || bh.maskAttributeFn || (null == Bh ? void 0 : Bh.length) && !Bh.includes("id") ? Sv : Bh => {
                  const xh = hh.getElementById(Bh);
                  return !!xh && "SCRIPT" !== xh.nodeName && (!bh.isRecordedElement || bh.isRecordedElement(xh)) && !Ev(xh, bh.blockClass, bh.blockSelector)
                }
              }(hh, Bh),
              vh = bh => {
                try {
                  const vh = Vh();
                  if (!kh || !1 === vh || !bh.isConnected || bh.ownerDocument !== hh || function(hh, bh) {
                      return Ev(hh, bh.blockClass, bh.blockSelector) || Ev(hh, bh.maskTextClass, bh.maskTextSelector)
                    }(bh, Bh)) return;
                  const Zh = function(hh) {
                    let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sv,
                      Bh = arguments.length > 2 ? arguments[2] : void 0;
                    if (!hh || hh.length > dv) return null;
                    try {
                      const xh = JSON.parse(hh),
                        Vh = {
                          maskUrl: Bh,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        kh = ZV(xh) ? xh.map((hh => Uv(hh, bh, Vh))) : Uv(xh, bh, Vh);
                      if (Vh.exceeded || TV(kh) || ZV(kh) && (!kh.length || kh.some(TV))) return null;
                      const Oh = JSON.stringify(kh);
                      return Oh.length > 2e4 ? null : [kh, Oh]
                    } catch (hh) {
                      return null
                    }
                  }(bh.text, Oh, Bh.maskUrl);
                  if (!Zh) return void xh.delete(bh);
                  const [Rh, nh] = Zh;
                  if (TV(vh)) return void xh.set(bh, nh);
                  if (xh.get(bh) !== nh) {
                    if (nh.length > kh) return void(kh = 0);
                    Bh.emit(Rh) && (xh.set(bh, nh), kh -= nh.length)
                  }
                } catch (hh) {
                  return
                }
              };
            try {
              const Bh = new bh((hh => {
                try {
                  if (!kh || !1 === Vh()) return;
                  const bh = hh => {
                    for (const bh of uv(hh)) vh(bh)
                  };
                  for (const Bh of hh)
                    if ("childList" === Bh.type) Av(Bh.target) && vh(Bh.target), Bh.addedNodes.forEach(bh);
                    else if ("characterData" === Bh.type) {
                    const hh = Bh.target.parentNode;
                    hh && Av(hh) && vh(hh)
                  } else "attributes" === Bh.type && Av(Bh.target) && vh(Bh.target)
                } catch (hh) {
                  return
                }
              }));
              return Bh.observe(hh, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let bh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  kh && !1 !== Vh() && uv(hh.documentElement).forEach((hh => {
                    bh && xh.delete(hh), vh(hh)
                  }))
                },
                stop: () => Bh.disconnect()
              }
            } catch (hh) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(bV, ux.MutationObserver, {
            maskUrl: hh => this.mn(hh),
            attributeFilter: bh.attributeFilter,
            blockClass: bh.blockClass,
            blockSelector: bh.blockSelector,
            isRecordedElement: hh => Zh.mirror.getId(hh) > 0,
            maskAllElementAttributes: bh.maskAllElementAttributes,
            maskAttributeFn: bh.maskAttributeFn,
            maskTextClass: bh.maskTextClass,
            maskTextSelector: bh.maskTextSelector,
            getCaptureState: () => {
              var hh;
              return !0 !== (null === (hh = this._instance.config.session_recording) || void 0 === hh ? void 0 : hh.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: hh => this.wn(hh)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = fV(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: bh,
            activePlugins: Rh.map((hh => null == hh ? void 0 : hh.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(hh, bh) {
          return this.Vt(hh, bh)
        }
      };
      VV.__PosthogExtensions__ = VV.__PosthogExtensions__ || {}, VV.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: hh => ({
          name: "rrweb/console@1",
          observer: Ex,
          options: hh
        }),
        getRecordNetworkPlugin: hh => ({
          name: "rrweb/network@1",
          observer: Fk,
          options: hh
        })
      }, VV.__PosthogExtensions__.rrweb = {
        record: gx,
        version: "v2",
        wasMaxDepthReached: () => bB,
        resetMaxDepthState() {
          bB = !1, hB = !1
        },
        getLastSnapshotCost: () => zh,
        getMutationCost: () => xh({}, Gh),
        getDeferredStylesheetStats: () => xh({}, yh),
        getDiscardedDurationSamples: () => Jh,
        getObserverInitFailures: () => UB.size ? Array.from(UB) : void 0,
        resetSnapshotCostState() {
          gh = 0, Fh = 0, sh = 0, Ih = 0, Jh = 0, qh = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, zh = null, ch = null, Dh = [], jh = 0, eh = 0, Gh = {
            slowestBatchMs: 0
          }, yh = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, VV.__PosthogExtensions__.initSessionRecording = (hh, bh) => new pZ(hh, bh)
    }()
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);