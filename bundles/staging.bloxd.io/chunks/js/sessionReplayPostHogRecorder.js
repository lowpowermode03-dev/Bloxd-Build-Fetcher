export const id = 73;
export const ids = [73];
export const modules = {
  43359: () => {
    ! function() {
      function ww(dw) {
        return (ww = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
          return typeof ww
        } : function(ww) {
          return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
        })(dw)
      }

      function dw(dw, xw, sw) {
        return (xw = function(dw) {
          var xw = function(dw) {
            if ("object" != ww(dw) || !dw) return dw;
            var xw = dw[Symbol.toPrimitive];
            if (void 0 !== xw) {
              var sw = xw.call(dw, "string");
              if ("object" != ww(sw)) return sw;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(dw)
          }(dw);
          return "symbol" == ww(xw) ? xw : xw + ""
        }(xw)) in dw ? Object.defineProperty(dw, xw, {
          value: sw,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : dw[xw] = sw, dw
      }

      function xw(ww, dw) {
        var xw = Object.keys(ww);
        if (Object.getOwnPropertySymbols) {
          var sw = Object.getOwnPropertySymbols(ww);
          dw && (sw = sw.filter((function(dw) {
            return Object.getOwnPropertyDescriptor(ww, dw).enumerable
          }))), xw.push.apply(xw, sw)
        }
        return xw
      }

      function sw(ww) {
        for (var sw = 1; arguments.length > sw; sw++) {
          var Kw = null != arguments[sw] ? arguments[sw] : {};
          sw % 2 ? xw(Object(Kw), !0).forEach((function(xw) {
            dw(ww, xw, Kw[xw])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(Kw)) : xw(Object(Kw)).forEach((function(dw) {
            Object.defineProperty(ww, dw, Object.getOwnPropertyDescriptor(Kw, dw))
          }))
        }
        return ww
      }

      function Kw(ww, dw, xw, sw, Kw, ow, vw) {
        try {
          var Ow = ww[ow](vw),
            Ww = Ow.value
        } catch (ww) {
          return void xw(ww)
        }
        Ow.done ? dw(Ww) : Promise.resolve(Ww).then(sw, Kw)
      }

      function ow(ww) {
        return function() {
          var dw = this,
            xw = arguments;
          return new Promise((function(sw, ow) {
            var vw = ww.apply(dw, xw);

            function Ow(ww) {
              Kw(vw, sw, ow, Ow, Ww, "next", ww)
            }

            function Ww(ww) {
              Kw(vw, sw, ow, Ow, Ww, "throw", ww)
            }
            Ow(void 0)
          }))
        }
      }
      const vw = ["type"];
      var Ow = function(ww) {
          return ww[ww.DomContentLoaded = 0] = "DomContentLoaded", ww[ww.Load = 1] = "Load", ww[ww.FullSnapshot = 2] = "FullSnapshot", ww[ww.IncrementalSnapshot = 3] = "IncrementalSnapshot", ww[ww.Meta = 4] = "Meta", ww[ww.Custom = 5] = "Custom", ww[ww.Plugin = 6] = "Plugin", ww
        }({}),
        Ww = function(ww) {
          return ww[ww.Mutation = 0] = "Mutation", ww[ww.MouseMove = 1] = "MouseMove", ww[ww.MouseInteraction = 2] = "MouseInteraction", ww[ww.Scroll = 3] = "Scroll", ww[ww.ViewportResize = 4] = "ViewportResize", ww[ww.Input = 5] = "Input", ww[ww.TouchMove = 6] = "TouchMove", ww[ww.MediaInteraction = 7] = "MediaInteraction", ww[ww.StyleSheetRule = 8] = "StyleSheetRule", ww[ww.CanvasMutation = 9] = "CanvasMutation", ww[ww.Font = 10] = "Font", ww[ww.Log = 11] = "Log", ww[ww.Drag = 12] = "Drag", ww[ww.StyleDeclaration = 13] = "StyleDeclaration", ww[ww.Selection = 14] = "Selection", ww[ww.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", ww[ww.CustomElement = 16] = "CustomElement", ww
        }({}),
        Sw = function(ww) {
          return ww[ww.MouseUp = 0] = "MouseUp", ww[ww.MouseDown = 1] = "MouseDown", ww[ww.Click = 2] = "Click", ww[ww.ContextMenu = 3] = "ContextMenu", ww[ww.DblClick = 4] = "DblClick", ww[ww.Focus = 5] = "Focus", ww[ww.Blur = 6] = "Blur", ww[ww.TouchStart = 7] = "TouchStart", ww[ww.TouchMove_Departed = 8] = "TouchMove_Departed", ww[ww.TouchEnd = 9] = "TouchEnd", ww[ww.TouchCancel = 10] = "TouchCancel", ww
        }({}),
        Cw = function(ww) {
          return ww[ww.Mouse = 0] = "Mouse", ww[ww.Pen = 1] = "Pen", ww[ww.Touch = 2] = "Touch", ww
        }({}),
        Hw = function(ww) {
          return ww[ww["2D"] = 0] = "2D", ww[ww.WebGL = 1] = "WebGL", ww[ww.WebGL2 = 2] = "WebGL2", ww
        }({}),
        bw = function(ww) {
          return ww[ww.Play = 0] = "Play", ww[ww.Pause = 1] = "Pause", ww[ww.Seeked = 2] = "Seeked", ww[ww.VolumeChange = 3] = "VolumeChange", ww[ww.RateChange = 4] = "RateChange", ww
        }({}),
        mw = function(ww) {
          return ww[ww.Document = 0] = "Document", ww[ww.DocumentType = 1] = "DocumentType", ww[ww.Element = 2] = "Element", ww[ww.Text = 3] = "Text", ww[ww.CDATA = 4] = "CDATA", ww[ww.Comment = 5] = "Comment", ww
        }({});

      function Dw(ww, dw) {
        return -1 !== ww.indexOf(dw)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var Yw = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${Yw.source}`, "i"), new RegExp(Yw.source, "gi"), "0".repeat(32), "0".repeat(16);
      var tw = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        Mw = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        nw = {};

      function Vw(ww) {
        if (nw[ww]) return nw[ww];
        const dw = function(ww) {
            var dw, xw;
            const sw = null === (dw = globalThis) || void 0 === dw || null === (dw = dw.Zone) || void 0 === dw || null === (xw = dw.__symbol__) || void 0 === xw ? void 0 : xw.call(dw, ww);
            return sw && globalThis[sw] ? globalThis[sw] : void 0
          }(ww) || globalThis[ww],
          xw = dw.prototype,
          sw = ww in tw ? tw[ww] : void 0,
          Kw = Boolean(sw && sw.every((ww => {
            var dw;
            return Boolean(null === (dw = Object.getOwnPropertyDescriptor(xw, ww)) || void 0 === dw || null === (dw = dw.get) || void 0 === dw ? void 0 : dw.toString().includes("[native code]"))
          }))),
          ow = ww in Mw ? Mw[ww] : void 0,
          vw = Boolean(ow && ow.every((ww => {
            var dw;
            return "function" == typeof xw[ww] && (null === (dw = xw[ww]) || void 0 === dw ? void 0 : dw.toString().includes("[native code]"))
          })));
        if (Kw && vw) return nw[ww] = dw.prototype, dw.prototype;
        const Ow = document.createElement("iframe");
        Ow.style.display = "none";
        let Ww = !1;
        try {
          document.body.appendChild(Ow);
          const sw = Ow.contentWindow;
          if (!sw) return dw.prototype;
          const Kw = sw[ww].prototype;
          return Kw ? (Dw(Sw = navigator.userAgent, "AppleWebKit") && !Dw(Sw, "Chrome") && (Ow.classList.add("rr-block", "ph-no-capture"), Ow.setAttribute("__rrwebUntaintedPrototype", ww), Ww = !0), nw[ww] = Kw) : xw
        } catch (ww) {
          return xw
        } finally {
          !Ww && Ow.parentNode && document.body.removeChild(Ow)
        }
        var Sw
      }
      var Iw = Object.create(null);

      function Nw(ww, dw, xw) {
        var sw;
        const Kw = Iw[ww],
          ow = Kw[xw];
        if (ow) return ow.call(dw);
        const vw = Vw(ww),
          Ow = null === (sw = Object.getOwnPropertyDescriptor(vw, xw)) || void 0 === sw ? void 0 : sw.get;
        return Ow ? (Kw[xw] = Ow, Ow.call(dw)) : dw[xw]
      }
      Iw.Node = Object.create(null), Iw.ShadowRoot = Object.create(null), Iw.MutationObserver = Object.create(null), Iw.Element = Object.create(null);
      var Pw, yw = {};

      function Ew(ww, dw, xw) {
        const sw = `${ww}.${String(xw)}`;
        if (yw[sw]) return yw[sw].bind(dw);
        const Kw = Vw(ww)[xw];
        return "function" != typeof Kw ? dw[xw] : (yw[sw] = Kw, Kw.bind(dw))
      }

      function fw() {
        return Vw("MutationObserver").constructor
      }

      function Jw(ww, dw, xw) {
        try {
          if (!(dw in ww)) return () => {};
          const sw = ww[dw],
            Kw = {
              next: sw
            },
            ow = xw((function() {
              for (var ww = arguments.length, dw = new Array(ww), xw = 0; xw < ww; xw++) dw[xw] = arguments[xw];
              return Kw.next.apply(this, dw)
            }));
          return "function" == typeof ow && (ow.prototype = ow.prototype || {}, Object.defineProperties(ow, {
            __rrweb_original__: {
              enumerable: !1,
              value: sw
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: Kw
            }
          })), ww[dw] = ow, () => {
            if (ww[dw] === ow) return void(ww[dw] = Kw.next);
            const xw = ww => {
              var dw;
              return "function" == typeof ww ? null !== (dw = ww.__rrweb_layer__) && void 0 !== dw ? dw : ww.__posthog_layer__ : void 0
            };
            let sw = ww[dw],
              vw = xw(sw);
            for (; vw;) {
              if (vw.next === ow) return void(vw.next = Kw.next);
              sw = vw.next, vw = xw(sw)
            }
          }
        } catch (ww) {
          return () => {}
        }
      }
      var pw = {
        childNodes: ww => Nw("Node", ww, "childNodes"),
        parentNode: ww => Nw("Node", ww, "parentNode"),
        parentElement: ww => Nw("Node", ww, "parentElement"),
        textContent: ww => Nw("Node", ww, "textContent"),
        isConnected(ww) {
          if (void 0 === Pw) {
            var dw;
            const ww = null === (dw = Object.getOwnPropertyDescriptor(Vw("Node"), "isConnected")) || void 0 === dw ? void 0 : dw.get;
            Pw = (null == ww ? void 0 : ww.toString().includes("[native code]")) ? ww : null
          }
          return null == Pw ? void 0 : Pw.call(ww)
        },
        contains: (ww, dw) => Ew("Node", ww, "contains")(dw),
        getRootNode: ww => Ew("Node", ww, "getRootNode")(),
        host: ww => ww && "host" in ww ? Nw("ShadowRoot", ww, "host") : null,
        styleSheets: ww => ww.styleSheets,
        shadowRoot: ww => ww && "shadowRoot" in ww ? Nw("Element", ww, "shadowRoot") : null,
        querySelector: (ww, dw) => Ew("Element", ww, "querySelector")(dw),
        querySelectorAll: (ww, dw) => Ew("Element", ww, "querySelectorAll")(dw),
        mutationObserver: fw,
        patch: Jw
      };

      function Tw() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (ww) {}
        return Date.now()
      }
      var Uw = 0,
        iw = 0;

      function aw() {
        Uw += 1
      }

      function Aw() {
        return Uw
      }

      function jw(ww, dw) {
        return (dw !== Uw || ww > 6e4) && (iw += 1, !0)
      }
      var hw = 0,
        qw = 0,
        uw = 0,
        rw = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        lw = null,
        kw = null,
        Qw = [],
        Rw = 0,
        zw = 0,
        ew = {
          slowestBatchMs: 0
        },
        Gw = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function Fw(ww) {
        var dw;
        (hw += 1) > 1 || (rw = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, Qw = [], Rw = 0, kw = (dw = ww) && dw > 0 ? dw : null, qw = Tw(), uw = Uw)
      }

      function Zw() {
        return 0 === hw ? lw || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (hw -= 1) > 0 ? rw : (rw.durationMs = Tw() - qw, rw.deferredStylesheetCount = Rw, Gw.deferredCount += Rw, kw = null, jw(rw.durationMs, uw) ? rw : lw = rw)
      }

      function Xw(ww, dw, xw) {
        let sw = ww.length;
        if (xw >= 32) return sw;
        for (let Kw = 0; ww.length > Kw; Kw++) {
          const ow = ww[Kw];
          try {
            const ww = ow.cssRules;
            if (ww && ww.length) sw += Xw(ww, dw, xw + 1);
            else if (dw && ow.styleSheet) {
              const ww = ow.styleSheet;
              if (!dw.has(ww)) {
                dw.add(ww);
                const Kw = ww.rules || ww.cssRules;
                Kw && (sw += Xw(Kw, dw, xw + 1))
              }
            }
          } catch (ww) {}
        }
        return sw
      }

      function Bw(ww) {
        if (0 === hw) return;
        const dw = Xw(ww, null, 0);
        rw.cssRuleCount += dw, zw > 0 && (rw.nonDeferrableCssRuleCount += dw)
      }

      function Lw(ww) {
        zw += 1;
        try {
          return ww()
        } finally {
          zw -= 1
        }
      }

      function gw(ww) {
        hw > 0 && (rw.stylesheetMs += ww)
      }

      function wd(ww) {
        if (0 === hw || null === kw) return !1;
        const dw = rw.cssRuleCount - rw.nonDeferrableCssRuleCount;
        return dw >= kw || dw + function(ww) {
          try {
            const dw = ww && (ww.rules || ww.cssRules);
            if (!dw) return 0;
            const xw = new WeakSet;
            return xw.add(ww), Xw(dw, xw, 0)
          } catch (ww) {
            return 0
          }
        }(ww) > kw
      }

      function dd() {
        const ww = Qw;
        return Qw = [], ww
      }

      function xd() {
        Gw.failedCount += 1
      }

      function sd(ww) {
        ww > 0 && (Gw.abandonedCount += ww)
      }

      function Kd(ww) {
        return Kd = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
          return typeof ww
        } : function(ww) {
          return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
        }, Kd(ww)
      }

      function od(ww, dw, xw) {
        return (dw = function(ww) {
          var dw = function(ww) {
            if ("object" != Kd(ww) || !ww) return ww;
            var dw = ww[Symbol.toPrimitive];
            if (void 0 !== dw) {
              var xw = dw.call(ww, "string");
              if ("object" != Kd(xw)) return xw;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(ww)
          }(ww);
          return "symbol" == Kd(dw) ? dw : dw + ""
        }(dw)) in ww ? Object.defineProperty(ww, dw, {
          value: xw,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : ww[dw] = xw, ww
      }

      function vd(ww) {
        return ww.nodeType === ww.ELEMENT_NODE
      }

      function Od(ww) {
        const dw = ww && "host" in ww && "mode" in ww && pw.host(ww) || null;
        return Boolean(dw && "shadowRoot" in dw && pw.shadowRoot(dw) === ww)
      }

      function Wd(ww) {
        return "[object ShadowRoot]" === {}.toString.call(ww)
      }

      function Sd(ww) {
        return ww.includes(" background-clip: text;") && !ww.includes(" -webkit-background-clip: text;") && (ww = ww.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), ww
      }

      function Cd(ww) {
        const {
          cssText: dw
        } = ww;
        if (3 > dw.split('"').length) return dw;
        const xw = ["@import", `url(${JSON.stringify(ww.href)})`];
        return "" === ww.layerName ? xw.push("layer") : ww.layerName && xw.push(`layer(${ww.layerName})`), ww.supportsText && xw.push(`supports(${ww.supportsText})`), ww.media.length && xw.push(ww.media.mediaText), xw.join(" ") + ";"
      }
      var Hd = 0;

      function bd(ww) {
        const dw = 0 === Hd,
          xw = dw ? Tw() : 0;
        Hd += 1;
        try {
          const dw = ww.rules || ww.cssRules;
          if (!dw) return null;
          Bw(dw);
          let xw = ww.href;
          return !xw && ww.ownerNode && (xw = ww.ownerNode.baseURI), Sd(Array.from(dw, (ww => md(ww, xw))).join(""))
        } catch (ww) {
          return null
        } finally {
          Hd -= 1, dw && gw(Tw() - xw)
        }
      }

      function md(ww, dw) {
        if (Yd(ww)) {
          let dw;
          try {
            dw = bd(ww.styleSheet) || Cd(ww)
          } catch (xw) {
            dw = ww.cssText
          }
          try {
            var xw;
            if (dw && (null === (xw = ww.styleSheet) || void 0 === xw ? void 0 : xw.href)) return Ud(dw, ww.styleSheet.href)
          } catch (ww) {}
          return dw
        } {
          let xw = ww.cssText;
          return td(ww) && ww.selectorText.includes(":") && (xw = Dd(xw)), dw ? Ud(xw, dw) : xw
        }
      }

      function Dd(ww) {
        return ww.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function Yd(ww) {
        return "styleSheet" in ww
      }

      function td(ww) {
        return "selectorText" in ww
      }
      var cd = /^-?[A-Za-z_][\w-]*$/,
        Md = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
      var nd = class {
        constructor() {
          od(this, "idNodeMap", new Map), od(this, "nodeMetaMap", new WeakMap)
        }
        getId(ww) {
          var dw, xw;
          return ww && null !== (dw = null === (xw = this.getMeta(ww)) || void 0 === xw ? void 0 : xw.id) && void 0 !== dw ? dw : -1
        }
        getNode(ww) {
          return this.idNodeMap.get(ww) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(ww) {
          return this.nodeMetaMap.get(ww) || null
        }
        removeNodeFromMap(ww) {
          const dw = this.getId(ww);
          if (this.idNodeMap.delete(dw), ww.childNodes && ww.childNodes.forEach((ww => this.removeNodeFromMap(ww))), vd(ww)) {
            const dw = pw.shadowRoot(ww);
            dw && this.removeNodeFromMap(dw), "IFRAME" === ww.nodeName && ww.contentDocument && this.removeNodeFromMap(ww.contentDocument)
          }
        }
        has(ww) {
          return this.idNodeMap.has(ww)
        }
        hasNode(ww) {
          return this.nodeMetaMap.has(ww)
        }
        add(ww, dw) {
          this.idNodeMap.set(dw.id, ww), this.nodeMetaMap.set(ww, dw)
        }
        replace(ww, dw) {
          const xw = this.getNode(ww);
          if (xw) {
            const ww = this.nodeMetaMap.get(xw);
            ww && this.nodeMetaMap.set(dw, ww)
          }
          this.idNodeMap.set(ww, dw)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function Vd(ww) {
        let {
          element: dw,
          maskInputOptions: xw,
          tagName: sw,
          type: Kw,
          value: ow,
          maskInputFn: vw
        } = ww, Ow = ow || "";
        const Ww = Kw && Id(Kw);
        return (xw[sw.toLowerCase()] || Ww && xw[Ww]) && (Ow = vw ? vw(Ow, dw) : "*".repeat(Ow.length)), Ow
      }

      function Id(ww) {
        return ww.toLowerCase()
      }
      var Nd = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function Pd(ww) {
        let {
          element: dw,
          name: xw,
          value: sw,
          maskAllElementAttributes: Kw,
          maskAttributeFn: ow,
          isGenerated: vw = !1
        } = ww;
        return sw ? Kw ? vw && Nd.has(Id(xw)) ? sw : "*".repeat(sw.length) : ow ? ow(xw, sw, dw) : sw : sw
      }
      var yd = "__rrweb_original__";

      function Ed(ww) {
        try {
          const dw = ww.type;
          return ww.hasAttribute("data-rr-is-password") ? "password" : dw ? Id(dw) : null
        } catch (ww) {
          return null
        }
      }
      var fd = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        Jd = /^(?:[a-z+]+:)?\/\//i,
        pd = /^www\..*/i,
        Td = /^(data:)([^,]*),(.*)/i;

      function Ud(ww, dw) {
        return (ww || "").replace(fd, ((ww, xw, sw, Kw, ow, vw) => {
          const Ow = sw || ow || vw,
            Ww = xw || Kw || "";
          if (!Ow) return ww;
          if (Jd.test(Ow) || pd.test(Ow)) return `url(${Ww}${Ow}${Ww})`;
          if (Td.test(Ow)) return `url(${Ww}${Ow}${Ww})`;
          if ("/" === Ow[0]) return `url(${Ww}${function(ww){let dw="";return dw=ww.indexOf("//")>-1?ww.split("/").slice(0,3).join("/"):ww.split("/")[0],dw=dw.split("?")[0],dw}(dw)+Ow}${Ww})`;
          const Sw = dw.split("/"),
            Cw = Ow.split("/");
          Sw.pop();
          for (const dw of Cw) "." !== dw && (".." === dw ? Sw.pop() : Sw.push(dw));
          return `url(${Ww}${Sw.join("/")}${Ww})`
        }))
      }
      var Ad, jd, hd = new Map,
        qd = 1,
        ud = new RegExp("[^a-z0-9-_:]");

      function rd() {
        return qd++
      }
      var ld = !1,
        kd = /^[^ \t\n\r\u000c]+/,
        Qd = /^[, \t\n\r\u000c]+/,
        Rd = new WeakMap;

      function zd(ww, dw) {
        return dw && "" !== dw.trim() ? ed(ww, dw) : dw
      }

      function ed(ww, dw) {
        let xw = Rd.get(ww);
        if (xw || (xw = ww.createElement("a"), Rd.set(ww, xw)), dw) {
          if (dw.startsWith("blob:") || dw.startsWith("data:")) return dw
        } else dw = "";
        return xw.setAttribute("href", dw), xw.href
      }

      function Gd(ww, dw) {
        return (null == dw ? void 0 : dw.maxBase64ImageLength) ? function(ww, dw) {
          return dw && ww.length > dw ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : ww
        }(ww, dw.maxBase64ImageLength) : ww
      }

      function Fd(ww, dw, xw, sw, Kw, ow) {
        if (!sw) return sw;
        if ("src" === xw || "href" === xw && ("use" !== dw || "#" !== sw[0])) {
          if ("link" === dw && Kw) {
            var vw;
            const ww = null === (vw = Kw.sheet) || void 0 === vw ? void 0 : vw.href;
            if (ww) return ww
          }
          const xw = zd(ww, sw);
          if (xw.startsWith("data:")) {
            if ("img" === dw && Kw) {
              let ww = xw;
              return ((null == ow ? void 0 : ow.type) || void 0 !== (null == ow ? void 0 : ow.quality)) && (ww = function(ww, dw, xw, sw) {
                if (1e5 > dw.length) return dw;
                if (!ww.complete || 0 === ww.naturalWidth) return dw;
                if (ww.naturalWidth > 4096 || ww.naturalHeight > 4096) return dw;
                const Kw = hd.get(dw);
                if (Kw && Kw.type === xw && Kw.quality === sw) return Kw.result;
                try {
                  const Kw = document.createElement("canvas");
                  Kw.width = ww.naturalWidth, Kw.height = ww.naturalHeight;
                  const ow = Kw.getContext("2d");
                  if (!ow) return dw;
                  ow.drawImage(ww, 0, 0);
                  const vw = Kw.toDataURL(xw || "image/webp", null != sw ? sw : .4),
                    Ow = dw.length > vw.length ? vw : dw;
                  if (hd.size >= 10) {
                    const ww = hd.keys().next().value;
                    void 0 !== ww && hd.delete(ww)
                  }
                  return hd.set(dw, {
                    type: xw,
                    quality: sw,
                    result: Ow
                  }), Ow
                } catch (ww) {
                  return dw
                }
              }(Kw, xw, ow.type, ow.quality)), Gd(ww, ow)
            }
            if ("image" === dw) return Gd(xw, ow)
          }
          return xw
        }
        if ("xlink:href" === xw && "#" !== sw[0]) {
          const xw = zd(ww, sw);
          return "image" === dw && xw.startsWith("data:") ? Gd(xw, ow) : xw
        }
        return "background" !== xw || "table" !== dw && "td" !== dw && "th" !== dw ? "srcset" === xw ? function(ww, dw) {
          if ("" === dw.trim()) return dw;
          let xw = 0;

          function sw(ww) {
            let sw;
            const Kw = ww.exec(dw.substring(xw));
            return Kw ? (sw = Kw[0], xw += sw.length, sw) : ""
          }
          const Kw = [];
          for (; sw(Qd), dw.length > xw;) {
            let ow = sw(kd);
            if ("," === ow.slice(-1)) ow = zd(ww, ow.substring(0, ow.length - 1)), Kw.push(ow);
            else {
              let sw = "";
              ow = zd(ww, ow);
              let vw = !1;
              for (;;) {
                const ww = dw.charAt(xw);
                if ("" === ww) {
                  Kw.push((ow + sw).trim());
                  break
                }
                if (vw) ")" === ww && (vw = !1);
                else {
                  if ("," === ww) {
                    xw += 1, Kw.push((ow + sw).trim());
                    break
                  }
                  "(" === ww && (vw = !0)
                }
                sw += ww, xw += 1
              }
            }
          }
          return Kw.join(", ")
        }(ww, sw) : "style" === xw ? Ud(sw, ed(ww)) : "object" === dw && "data" === xw ? zd(ww, sw) : sw : zd(ww, sw)
      }

      function Zd(ww, dw, xw) {
        return ("video" === ww || "audio" === ww) && "autoplay" === Id(dw)
      }

      function Xd(ww) {
        return "string" == typeof ww && Id(ww).split(/\s+/).includes("stylesheet")
      }

      function Bd(ww, dw, xw) {
        if (!ww) return !1;
        if (ww.nodeType !== ww.ELEMENT_NODE) return !!xw && Bd(pw.parentNode(ww), dw, xw);
        for (let sw = ww.classList.length; sw--;)
          if (dw.test(ww.classList[sw])) return !0;
        return !!xw && Bd(pw.parentNode(ww), dw, xw)
      }

      function Ld(ww, dw, xw, sw) {
        let Kw;
        if (vd(ww)) {
          if (Kw = ww, !pw.childNodes(Kw).length) return !1
        } else {
          if (null === pw.parentElement(ww)) return !1;
          Kw = pw.parentElement(ww)
        }
        try {
          if ("string" == typeof dw) {
            if (sw) {
              if (Kw.closest(`.${dw}`)) return !0
            } else if (Kw.classList.contains(dw)) return !0
          } else if (Bd(Kw, dw, sw)) return !0;
          if (xw)
            if (sw) {
              if (Kw.closest(xw)) return !0
            } else if (Kw.matches(xw)) return !0
        } catch (ww) {}
        return !1
      }

      function gd(ww, dw, xw) {
        const sw = ww.removeEventListener;
        "function" == typeof sw && sw.call(ww, dw, xw)
      }
      var wx = new Map;

      function dx(ww, dw) {
        return Array.from(ww.styleSheets).find((ww => ww.href === dw))
      }

      function xx(ww) {
        return null == ww ? "" : ww.toLowerCase()
      }
      var sx = !1,
        Kx = !1;

      function ox(ww, dw) {
        const {
          doc: xw,
          mirror: sw,
          blockClass: Kw,
          blockSelector: ow,
          maskTextClass: vw,
          maskTextSelector: Ow,
          skipChild: Ww = !1,
          inlineStylesheet: Sw = !0,
          maskInputOptions: Cw = {},
          maskTextFn: Hw,
          maskInputFn: bw,
          maskAllElementAttributes: Dw = !1,
          maskAttributeFn: Yw,
          slimDOMOptions: tw,
          dataURLOptions: Mw = {},
          inlineImages: nw = !1,
          recordCanvas: Vw = !1,
          canvasMaskingConfigured: Iw,
          onSerialize: Nw,
          onIframeLoad: Pw,
          iframeLoadTimeout: yw = 5e3,
          onIframeListenerRegistered: Ew,
          onStylesheetLoad: fw,
          stylesheetLoadTimeout: Jw = 5e3,
          keepIframeSrcFn: Tw = () => !1,
          newlyAddedElement: Uw = !1,
          depth: iw = 0,
          maxDepth: aw = 50
        } = dw;
        let {
          needsMask: Aw
        } = dw, {
          preserveWhiteSpace: jw = !0
        } = dw;
        if (iw >= aw) return Kx = !0, sx || (sx = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${aw}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        Aw || (Aw = Ld(ww, vw, Ow, void 0 === Aw)), hw > 0 && (rw.nodeCount += 1);
        const qw = function(ww, dw) {
          const {
            doc: xw,
            mirror: sw,
            blockClass: Kw,
            blockSelector: ow,
            needsMask: vw,
            inlineStylesheet: Ow,
            maskInputOptions: Ww = {},
            maskTextFn: Sw,
            maskInputFn: Cw,
            maskAllElementAttributes: Hw = !1,
            maskAttributeFn: bw,
            dataURLOptions: Dw = {},
            inlineImages: Yw,
            recordCanvas: tw,
            canvasMaskingConfigured: Mw,
            keepIframeSrcFn: nw,
            newlyAddedElement: Vw = !1
          } = dw, Iw = function(ww, dw) {
            if (!dw.hasNode(ww)) return;
            const xw = dw.getId(ww);
            return 1 === xw ? void 0 : xw
          }(xw, sw);
          switch (ww.nodeType) {
            case ww.DOCUMENT_NODE:
              return "CSS1Compat" !== ww.compatMode ? {
                type: mw.Document,
                childNodes: [],
                compatMode: ww.compatMode
              } : {
                type: mw.Document,
                childNodes: []
              };
            case ww.DOCUMENT_TYPE_NODE:
              return {
                type: mw.DocumentType, name: ww.name, publicId: ww.publicId, systemId: ww.systemId, rootId: Iw
              };
            case ww.ELEMENT_NODE:
              return function(ww, dw) {
                const {
                  doc: xw,
                  blockClass: sw,
                  blockSelector: Kw,
                  inlineStylesheet: ow,
                  maskInputOptions: vw = {},
                  maskInputFn: Ow,
                  maskAllElementAttributes: Ww = !1,
                  maskAttributeFn: Sw,
                  dataURLOptions: Cw = {},
                  inlineImages: Hw,
                  recordCanvas: bw,
                  canvasMaskingConfigured: Dw,
                  keepIframeSrcFn: Yw,
                  newlyAddedElement: tw = !1,
                  rootId: Mw
                } = dw, nw = function(ww, dw, xw) {
                  try {
                    if ("string" == typeof dw) {
                      if (ww.classList.contains(dw)) return !0
                    } else
                      for (let xw = ww.classList.length; xw--;)
                        if (dw.test(ww.classList[xw])) return !0;
                    if (xw) return ww.matches(xw)
                  } catch (ww) {}
                  return !1
                }(ww, sw, Kw), Vw = function(ww) {
                  if (ww instanceof HTMLFormElement) return "form";
                  const dw = Id(ww.tagName);
                  return ud.test(dw) ? "div" : dw
                }(ww), Iw = new Set;
                let Nw = {};
                const Pw = ww.attributes.length;
                for (let mw = 0; Pw > mw; mw++) {
                  const dw = ww.attributes[mw];
                  Zd(Vw, dw.name) || (Nw[dw.name] = Fd(xw, Vw, Id(dw.name), dw.value, ww, Cw))
                }
                if ("link" === Vw && ow && !nw && Xd(Nw.rel)) {
                  let dw = ww.sheet;
                  if (!dw) {
                    const sw = function(ww) {
                      return ww.href
                    }(ww);
                    sw && (dw = dx(xw, sw), !dw && sw.includes(".css")) && (dw = dx(xw, window.location.origin + "/" + sw.replace(window.location.href, "")))
                  }
                  let sw = null;
                  dw && (wd(dw) ? hw > 0 && (Qw.push(ww), Rw += 1) : sw = bd(dw)), sw && (delete Nw.rel, delete Nw.href, Nw._cssText = sw)
                }
                var yw;
                if ("style" === Vw && ww.sheet && !(ww.innerText || pw.textContent(ww) || "").trim().length) {
                  const dw = Lw((() => bd(ww.sheet)));
                  dw && (Nw._cssText = dw)
                }
                if ("input" === Vw || "textarea" === Vw || "select" === Vw) {
                  const dw = ww.value,
                    xw = ww.checked;
                  "radio" !== Nw.type && "checkbox" !== Nw.type && "submit" !== Nw.type && "button" !== Nw.type && dw ? Nw.value = Vd({
                    element: ww,
                    type: Ed(ww),
                    tagName: Vw,
                    value: dw,
                    maskInputOptions: vw,
                    maskInputFn: Ow
                  }) : xw && (Nw.checked = xw)
                }
                if ("option" === Vw && (ww.selected && !vw.select ? Nw.selected = !0 : delete Nw.selected), "dialog" === Vw && ww.open) {
                  try {
                    Nw.rr_open_mode = ww.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (ww) {
                    Nw.rr_open_mode = "modal", Nw.ph_rr_could_not_detect_modal = !0
                  }
                  Iw.add("rr_open_mode")
                }
                if ("canvas" === Vw && bw && !(null == Dw ? void 0 : Dw())) try {
                  if ("2d" === ww.__context)(function(ww) {
                    const dw = ww.getContext("2d");
                    if (!dw) return !0;
                    for (let xw = 0; ww.width > xw; xw += 50)
                      for (let sw = 0; ww.height > sw; sw += 50) {
                        const Kw = dw.getImageData,
                          ow = yd in Kw ? Kw[yd] : Kw;
                        let vw;
                        try {
                          vw = ow.call(dw, xw, sw, Math.min(50, ww.width - xw), Math.min(50, ww.height - sw))
                        } catch (ww) {
                          return !1
                        }
                        if (new Uint32Array(vw.data.buffer).some((ww => 0 !== ww))) return !1
                      }
                    return !0
                  })(ww) || (Nw.rr_dataURL = ww.toDataURL(Cw.type, Cw.quality));
                  else if (!("__context" in ww)) {
                    const dw = ww.toDataURL(Cw.type, Cw.quality),
                      sw = xw.createElement("canvas");
                    sw.width = ww.width, sw.height = ww.height, dw !== sw.toDataURL(Cw.type, Cw.quality) && (Nw.rr_dataURL = dw)
                  }
                } catch (ww) {
                  "SecurityError" === (null == (yw = ww) ? void 0 : yw.name) ? ld || (ld = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", yw)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", yw)
                }
                let Ew, fw = !1;
                if ("img" === Vw && Hw) {
                  Ad || (Ad = xw.createElement("canvas"), jd = Ad.getContext("2d"));
                  const dw = ww,
                    sw = dw.currentSrc || dw.getAttribute("src") || "<unknown-src>",
                    Kw = dw.crossOrigin,
                    ow = (dw, xw) => fw ? Pd({
                      element: ww,
                      name: dw,
                      value: xw,
                      maskAllElementAttributes: Ww,
                      maskAttributeFn: Sw
                    }) : xw,
                    vw = () => {
                      gd(dw, "load", vw);
                      try {
                        Ad.width = dw.naturalWidth, Ad.height = dw.naturalHeight, jd.drawImage(dw, 0, 0);
                        const ww = Ad.toDataURL(Cw.type, Cw.quality);
                        Nw.rr_dataURL = ow("rr_dataURL", ww)
                      } catch (ww) {
                        if ("anonymous" !== dw.crossOrigin) return dw.crossOrigin = "anonymous", void(dw.complete && 0 !== dw.naturalWidth ? vw() : dw.addEventListener("load", vw));
                        console.warn(`Cannot inline img src=${sw}! Error: ${ww}`)
                      }
                      "anonymous" === dw.crossOrigin && (Kw ? Nw.crossOrigin = ow("crossOrigin", Kw) : dw.removeAttribute("crossorigin"))
                    };
                  dw.complete && 0 !== dw.naturalWidth ? vw() : dw.addEventListener("load", vw)
                }
                if ("audio" === Vw || "video" === Vw) {
                  const dw = Nw;
                  dw.rr_mediaState = ww.paused ? "paused" : "played", Iw.add("rr_mediaState"), dw.rr_mediaCurrentTime = ww.currentTime, dw.rr_mediaPlaybackRate = ww.playbackRate, dw.rr_mediaMuted = ww.muted, dw.rr_mediaLoop = ww.loop, dw.rr_mediaVolume = ww.volume
                }
                if (tw || (ww.scrollLeft && (Nw.rr_scrollLeft = ww.scrollLeft), ww.scrollTop && (Nw.rr_scrollTop = ww.scrollTop)), nw) {
                  var Jw, Tw, Uw;
                  const {
                    width: dw,
                    height: sw,
                    left: Kw,
                    top: ow
                  } = ww.getBoundingClientRect(), vw = null === (Jw = xw.defaultView) || void 0 === Jw ? void 0 : Jw.getComputedStyle(ww);
                  Nw = {
                    class: Nw.class,
                    rr_width: `${dw}px`,
                    rr_height: `${sw}px`,
                    rr_left: `${Math.floor(Kw+((null===(Tw=xw.defaultView)||void 0===Tw?void 0:Tw.scrollX)||0))}px`,
                    rr_top: `${Math.floor(ow+((null===(Uw=xw.defaultView)||void 0===Uw?void 0:Uw.scrollY)||0))}px`
                  }, Iw.add("rr_width"), Iw.add("rr_height"), Iw.add("rr_left"), Iw.add("rr_top"), vw && (Nw.rr_position = vw.position || "static", Iw.add("rr_position"), vw.transform && "none" !== vw.transform && (Nw.rr_transform = vw.transform, Iw.add("rr_transform")), vw.display && vw.display.startsWith("inline") && (Nw.rr_display = vw.display, Iw.add("rr_display")))
                }
                if ("iframe" !== Vw || Yw(Nw.src) || (ww.contentDocument || (Nw.rr_src = Nw.src), delete Nw.src), Ww || Sw)
                  for (const [mw, pw] of Object.entries(Nw)) "string" != typeof pw && null !== pw || (Nw[mw] = Pd({
                    element: ww,
                    name: mw,
                    value: pw,
                    maskAllElementAttributes: Ww,
                    maskAttributeFn: Sw,
                    isGenerated: Iw.has(mw)
                  }));
                fw = !0;
                try {
                  customElements.get(Vw) && (Ew = !0)
                } catch (ww) {}
                return {
                  type: mw.Element,
                  tagName: Vw,
                  attributes: Nw,
                  childNodes: [],
                  isSVG: (iw = ww, Boolean("svg" === iw.tagName || iw.ownerSVGElement) || void 0),
                  needBlock: nw,
                  rootId: Mw,
                  isCustom: Ew
                };
                var iw
              }(ww, {
                doc: xw,
                blockClass: Kw,
                blockSelector: ow,
                inlineStylesheet: Ow,
                maskInputOptions: Ww,
                maskInputFn: Cw,
                maskAllElementAttributes: Hw,
                maskAttributeFn: bw,
                dataURLOptions: Dw,
                inlineImages: Yw,
                recordCanvas: tw,
                canvasMaskingConfigured: Mw,
                keepIframeSrcFn: nw,
                newlyAddedElement: Vw,
                rootId: Iw
              });
            case ww.TEXT_NODE:
              return function(ww, dw) {
                const {
                  needsMask: xw,
                  maskTextFn: sw,
                  rootId: Kw
                } = dw, ow = pw.parentNode(ww), vw = ow && ow.tagName;
                let Ow = pw.textContent(ww);
                const Ww = "STYLE" === vw || void 0,
                  Sw = "SCRIPT" === vw || void 0;
                if (Ww && Ow) {
                  try {
                    var Cw;
                    if (ww.nextSibling || ww.previousSibling);
                    else if (wd(ow.sheet));
                    else if (null === (Cw = ow.sheet) || void 0 === Cw ? void 0 : Cw.cssRules) {
                      const ww = bd(ow.sheet);
                      ww && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(ww) && (Ow = ww)
                    }
                  } catch (dw) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${dw}`, ww)
                  }
                  Ow = Ud(Ow, ed(dw.doc))
                }
                return Sw && (Ow = "SCRIPT_PLACEHOLDER"), !Ww && !Sw && Ow && xw && (Ow = sw ? sw(Ow, pw.parentElement(ww)) : Ow.replace(/[\S]/g, "*")), {
                  type: mw.Text,
                  textContent: Ow || "",
                  isStyle: Ww,
                  rootId: Kw
                }
              }(ww, {
                doc: xw,
                needsMask: vw,
                maskTextFn: Sw,
                rootId: Iw
              });
            case ww.CDATA_SECTION_NODE:
              return {
                type: mw.CDATA, textContent: "", rootId: Iw
              };
            case ww.COMMENT_NODE:
              return {
                type: mw.Comment, textContent: pw.textContent(ww) || "", rootId: Iw
              };
            default:
              return !1
          }
        }(ww, {
          doc: xw,
          mirror: sw,
          blockClass: Kw,
          blockSelector: ow,
          needsMask: Aw,
          inlineStylesheet: Sw,
          maskInputOptions: Cw,
          maskTextFn: Hw,
          maskInputFn: bw,
          maskAllElementAttributes: Dw,
          maskAttributeFn: Yw,
          dataURLOptions: Mw,
          inlineImages: nw,
          recordCanvas: Vw,
          canvasMaskingConfigured: Iw,
          keepIframeSrcFn: Tw,
          newlyAddedElement: Uw
        });
        if (!qw) return console.warn(ww, "not serialized"), null;
        let uw;
        uw = sw.hasNode(ww) ? sw.getId(ww) : function(ww, dw) {
          if (dw.comment && ww.type === mw.Comment) return !0;
          if (ww.type === mw.Element) {
            if (dw.script && ("script" === ww.tagName || "link" === ww.tagName && ("preload" === ww.attributes.rel && "script" === ww.attributes.as || "modulepreload" === ww.attributes.rel) || "link" === ww.tagName && "prefetch" === ww.attributes.rel && "string" == typeof ww.attributes.href && "js" === function(ww) {
                var dw;
                let xw;
                try {
                  xw = new URL(ww, window.location.href)
                } catch (ww) {
                  return null
                }
                const sw = xw.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (dw = null == sw ? void 0 : sw[1]) && void 0 !== dw ? dw : null
              }(ww.attributes.href))) return !0;
            if (dw.headFavicon && ("link" === ww.tagName && "shortcut icon" === ww.attributes.rel || "meta" === ww.tagName && (xx(ww.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === xx(ww.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(xx(ww.attributes.rel))))) return !0;
            if ("meta" === ww.tagName) {
              if (dw.headMetaDescKeywords && xx(ww.attributes.name).match(/^description|keywords$/)) return !0;
              if (dw.headMetaSocial && (xx(ww.attributes.property).match(/^(og|twitter|fb):/) || xx(ww.attributes.name).match(/^(og|twitter):/) || "pinterest" === xx(ww.attributes.name))) return !0;
              if (dw.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(xx(ww.attributes.name))) return !0;
              if (dw.headMetaHttpEquiv && void 0 !== ww.attributes["http-equiv"]) return !0;
              if (dw.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(xx(ww.attributes.name)) || xx(ww.attributes.property).match(/^article:/) || xx(ww.attributes.property).match(/^product:/))) return !0;
              if (dw.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(xx(ww.attributes.name))) return !0
            }
          }
          return !1
        }(qw, tw) || !jw && qw.type === mw.Text && !qw.isStyle && !qw.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : rd();
        const lw = Object.assign(qw, {
          id: uw
        });
        if (sw.add(ww, lw), -2 === uw) return null;
        Nw && Nw(ww);
        let kw = !Ww;
        if (lw.type === mw.Element) {
          kw = kw && !lw.needBlock, delete lw.needBlock;
          const dw = pw.shadowRoot(ww);
          dw && Wd(dw) && (lw.isShadowHost = !0)
        }
        if ((lw.type === mw.Document || lw.type === mw.Element) && kw) {
          tw.headWhitespace && lw.type === mw.Element && "head" === lw.tagName && (jw = !1);
          const dw = {
            doc: xw,
            mirror: sw,
            blockClass: Kw,
            blockSelector: ow,
            needsMask: Aw,
            maskTextClass: vw,
            maskTextSelector: Ow,
            skipChild: Ww,
            inlineStylesheet: Sw,
            maskInputOptions: Cw,
            maskTextFn: Hw,
            maskInputFn: bw,
            maskAllElementAttributes: Dw,
            maskAttributeFn: Yw,
            slimDOMOptions: tw,
            dataURLOptions: Mw,
            inlineImages: nw,
            recordCanvas: Vw,
            canvasMaskingConfigured: Iw,
            preserveWhiteSpace: jw,
            onSerialize: Nw,
            onIframeLoad: Pw,
            iframeLoadTimeout: yw,
            onIframeListenerRegistered: Ew,
            onStylesheetLoad: fw,
            stylesheetLoadTimeout: Jw,
            keepIframeSrcFn: Tw,
            depth: iw + 1,
            maxDepth: aw
          };
          if (lw.type === mw.Element && "textarea" === lw.tagName && void 0 !== lw.attributes.value);
          else
            for (const xw of Array.from(pw.childNodes(ww))) {
              const ww = ox(xw, dw);
              ww && lw.childNodes.push(ww)
            }
          let Uw = null;
          if (vd(ww) && (Uw = pw.shadowRoot(ww)))
            for (const ww of Array.from(pw.childNodes(Uw))) {
              const xw = ox(ww, dw);
              xw && (Wd(Uw) && (xw.isShadow = !0), lw.childNodes.push(xw))
            }
        }
        const zw = pw.parentNode(ww);
        if (zw && Od(zw) && Wd(zw) && (lw.isShadow = !0), lw.type === mw.Element && "iframe" === lw.tagName) {
          const dw = function(ww, dw, xw) {
            const sw = () => {},
              Kw = ww.contentWindow;
            if (!Kw) return sw;
            let ow;
            try {
              ow = Kw.document.readyState
            } catch (ww) {
              return sw
            }
            const vw = () => dw();
            if ("complete" !== ow) {
              let sw = !1,
                Kw = null;
              const ow = () => {
                  sw || (sw = !0, null !== Kw && (clearTimeout(Kw), Kw = null), gd(ww, "load", Ow), ww.addEventListener("load", vw), dw())
                },
                Ow = () => ow();
              return Kw = setTimeout(ow, xw), ww.addEventListener("load", Ow), () => {
                null !== Kw && (clearTimeout(Kw), Kw = null), sw ? gd(ww, "load", vw) : (sw = !0, gd(ww, "load", Ow))
              }
            }
            const Ow = "about:blank";
            let Ww;
            try {
              Ww = Kw.location.href
            } catch (ww) {
              return sw
            }
            if (Ww !== Ow || ww.src === Ow || "" === ww.src) {
              const xw = setTimeout(dw, 0);
              return ww.addEventListener("load", vw), () => {
                clearTimeout(xw), gd(ww, "load", vw)
              }
            }
            return ww.addEventListener("load", vw), () => {
              gd(ww, "load", vw)
            }
          }(ww, (() => {
            const dw = ww.contentDocument;
            if (dw && Pw) {
              const xw = ox(dw, {
                doc: dw,
                mirror: sw,
                blockClass: Kw,
                blockSelector: ow,
                needsMask: Aw,
                maskTextClass: vw,
                maskTextSelector: Ow,
                skipChild: !1,
                inlineStylesheet: Sw,
                maskInputOptions: Cw,
                maskTextFn: Hw,
                maskInputFn: bw,
                maskAllElementAttributes: Dw,
                maskAttributeFn: Yw,
                slimDOMOptions: tw,
                dataURLOptions: Mw,
                inlineImages: nw,
                recordCanvas: Vw,
                canvasMaskingConfigured: Iw,
                preserveWhiteSpace: jw,
                onSerialize: Nw,
                onIframeLoad: Pw,
                iframeLoadTimeout: yw,
                onIframeListenerRegistered: Ew,
                onStylesheetLoad: fw,
                stylesheetLoadTimeout: Jw,
                keepIframeSrcFn: Tw,
                depth: iw + 1,
                maxDepth: aw
              });
              xw && Pw(ww, xw)
            }
          }), yw);
          null == Ew || Ew(ww, dw)
        }
        return lw.type === mw.Element && "link" === lw.tagName && Xd(lw.attributes.rel) && function(dw, Ww, mw) {
          if (wx.has(dw)) return;
          let Ew;
          try {
            Ew = dw.sheet
          } catch (ww) {
            return
          }
          if (Ew) return;
          const pw = new AbortController;
          let Uw = !1;
          const hw = () => {
              if (!Uw) {
                Uw = !0;
                try {
                  (() => {
                    if (fw) {
                      const dw = ox(ww, {
                        doc: xw,
                        mirror: sw,
                        blockClass: Kw,
                        blockSelector: ow,
                        needsMask: Aw,
                        maskTextClass: vw,
                        maskTextSelector: Ow,
                        skipChild: !1,
                        inlineStylesheet: Sw,
                        maskInputOptions: Cw,
                        maskTextFn: Hw,
                        maskInputFn: bw,
                        maskAllElementAttributes: Dw,
                        maskAttributeFn: Yw,
                        slimDOMOptions: tw,
                        dataURLOptions: Mw,
                        inlineImages: nw,
                        recordCanvas: Vw,
                        canvasMaskingConfigured: Iw,
                        preserveWhiteSpace: jw,
                        onSerialize: Nw,
                        onIframeLoad: Pw,
                        iframeLoadTimeout: yw,
                        onStylesheetLoad: fw,
                        stylesheetLoadTimeout: Jw,
                        keepIframeSrcFn: Tw,
                        depth: iw,
                        maxDepth: aw
                      });
                      dw && fw(ww, dw)
                    }
                  })()
                } finally {
                  wx.delete(dw), pw.abort()
                }
              }
            },
            qw = setTimeout(hw, mw);
          pw.signal.addEventListener("abort", (() => clearTimeout(qw)), {
            once: !0
          }), dw.addEventListener("load", hw, {
            signal: pw.signal,
            once: !0
          }), wx.set(dw, pw)
        }(ww, 0, Jw), lw
      }

      function vx(ww) {
        return !0 === ww || "all" === ww ? {
          script: !0,
          comment: !0,
          headFavicon: !0,
          headWhitespace: !0,
          headMetaSocial: !0,
          headMetaRobots: !0,
          headMetaHttpEquiv: !0,
          headMetaVerification: !0,
          headMetaAuthorship: "all" === ww,
          headMetaDescKeywords: "all" === ww,
          headTitleMutations: "all" === ww
        } : !1 === ww ? {} : ww
      }
      var Ox = class ww {
        constructor() {
          od(this, "parentElement", null), od(this, "parentNode", null), od(this, "ownerDocument", void 0), od(this, "firstChild", null), od(this, "lastChild", null), od(this, "previousSibling", null), od(this, "nextSibling", null), od(this, "ELEMENT_NODE", 1), od(this, "TEXT_NODE", 3), od(this, "nodeType", void 0), od(this, "nodeName", void 0), od(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const ww = [];
          let dw = this.firstChild;
          for (; dw;) ww.push(dw), dw = dw.nextSibling;
          return ww
        }
        contains(dw) {
          if (!(dw instanceof ww)) return !1;
          if (dw.ownerDocument !== this.ownerDocument) return !1;
          if (dw === this) return !0;
          for (; dw.parentNode;) {
            if (dw.parentNode === this) return !0;
            dw = dw.parentNode
          }
          return !1
        }
        appendChild(ww) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(ww, dw) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(ww) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function Wx(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const sw = {
          capture: !0,
          passive: !0
        };
        return xw.addEventListener(ww, dw, sw), () => Sx(xw, ww, dw, sw)
      }

      function Sx(ww, dw, xw, sw) {
        Cx((() => {
          const Kw = ww.removeEventListener;
          "function" == typeof Kw && (void 0 !== sw ? Kw.call(ww, dw, xw, sw) : Kw.call(ww, dw, xw))
        }))
      }

      function Cx(ww) {
        try {
          ww()
        } catch (ww) {
          if (!(ww instanceof DOMException && "SecurityError" === ww.name)) throw ww
        }
      }

      function Hx(ww) {
        ww.forEach((ww => {
          if ("function" == typeof ww) try {
            ww()
          } catch (ww) {}
        }))
      }
      var bx = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        mx = {
          map: {},
          getId: () => (console.warn(bx), -1),
          getNode: () => (console.warn(bx), null),
          removeNodeFromMap() {
            console.warn(bx)
          },
          has: () => (console.warn(bx), !1),
          reset() {
            console.warn(bx)
          }
        };

      function Dx(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          sw = null,
          Kw = 0;
        return function() {
          for (var ow = arguments.length, vw = new Array(ow), Ow = 0; Ow < ow; Ow++) vw[Ow] = arguments[Ow];
          const Ww = Date.now();
          Kw || !1 !== xw.leading || (Kw = Ww);
          const Sw = dw - (Ww - Kw),
            Cw = this;
          0 >= Sw || Sw > dw ? (sw && (clearTimeout(sw), sw = null), Kw = Ww, ww.apply(Cw, vw)) : sw || !1 === xw.trailing || (sw = setTimeout((() => {
            Kw = !1 === xw.leading ? 0 : Date.now(), sw = null, ww.apply(Cw, vw)
          }), Sw))
        }
      }

      function Yx(ww, dw, xw, sw) {
        let Kw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const ow = Kw.Object.getOwnPropertyDescriptor(ww, dw),
          vw = () => Yx(ww, dw, ow || {}, !0);
        if (sw) return Kw.Object.defineProperty(ww, dw, xw), vw;
        const Ow = function(ww) {
          let dw = "function" == typeof ww.setTimeout ? ww.setTimeout : void 0;
          try {
            var xw, sw;
            const Kw = null === (xw = ww.Zone) || void 0 === xw || null === (sw = xw.__symbol__) || void 0 === sw ? void 0 : sw.call(xw, "setTimeout"),
              ow = Kw ? ww[Kw] : void 0;
            "function" == typeof ow && (dw = ow)
          } catch (ww) {}
          if (!dw) return () => {};
          const Kw = dw;
          return dw => {
            try {
              Kw.call(ww, dw, 0)
            } catch (ww) {}
          }
        }(Kw);
        return Kw.Object.defineProperty(ww, dw, {
          set(ww) {
            if (Ow((() => {
                try {
                  xw.set.call(this, ww)
                } catch (ww) {}
              })), ow && ow.set) {
              if (ow.get) try {
                ow.get.call(this)
              } catch (ww) {
                return
              }
              ow.set.call(this, ww)
            }
          }
        }), vw
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (mx = new Proxy(mx, {
        get: (ww, dw, xw) => ("map" === dw && console.warn(bx), Reflect.get(ww, dw, xw))
      }));
      var tx = Date.now;

      function cx(ww) {
        var dw, xw, sw, Kw;
        const ow = ww.document;
        return {
          left: ow.scrollingElement ? ow.scrollingElement.scrollLeft : void 0 !== ww.pageXOffset ? ww.pageXOffset : ow.documentElement.scrollLeft || (null == ow ? void 0 : ow.body) && (null === (dw = pw.parentElement(ow.body)) || void 0 === dw ? void 0 : dw.scrollLeft) || (null == ow || null === (xw = ow.body) || void 0 === xw ? void 0 : xw.scrollLeft) || 0,
          top: ow.scrollingElement ? ow.scrollingElement.scrollTop : void 0 !== ww.pageYOffset ? ww.pageYOffset : (null == ow ? void 0 : ow.documentElement.scrollTop) || (null == ow ? void 0 : ow.body) && (null === (sw = pw.parentElement(ow.body)) || void 0 === sw ? void 0 : sw.scrollTop) || (null == ow || null === (Kw = ow.body) || void 0 === Kw ? void 0 : Kw.scrollTop) || 0
        }
      }

      function Mx() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function nx() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function Vx(ww) {
        return ww ? ww.nodeType === ww.ELEMENT_NODE ? ww : pw.parentElement(ww) : null
      }

      function Ix(ww, dw, xw, sw) {
        if (!ww) return !1;
        const Kw = Vx(ww);
        if (!Kw) return !1;
        try {
          if ("string" == typeof dw) {
            if (Kw.classList.contains(dw)) return !0;
            if (sw && null !== Kw.closest("." + dw)) return !0
          } else if (Bd(Kw, dw, sw)) return !0
        } catch (ww) {}
        if (xw) {
          if (Kw.matches(xw)) return !0;
          if (sw && null !== Kw.closest(xw)) return !0
        }
        return !1
      }

      function Nx(ww, dw, xw) {
        return !("TITLE" !== ww.tagName || !xw.headTitleMutations) || -2 === dw.getId(ww)
      }

      function Px(ww, dw) {
        if (Od(ww)) return !1;
        const xw = dw.getId(ww);
        if (!dw.has(xw)) return !0;
        const sw = pw.parentNode(ww);
        return (!sw || sw.nodeType !== ww.DOCUMENT_NODE) && (!sw || Px(sw, dw))
      }

      function yx(ww) {
        return Boolean(ww.changedTouches)
      }

      function Ex(ww, dw) {
        return Boolean("IFRAME" === ww.nodeName && dw.getMeta(ww))
      }

      function fx(ww, dw) {
        return Boolean("LINK" === ww.nodeName && ww.nodeType === ww.ELEMENT_NODE && ww.getAttribute && "stylesheet" === ww.getAttribute("rel") && dw.getMeta(ww))
      }

      function Jx(ww) {
        return !!ww && (ww instanceof Ox && "shadowRoot" in ww ? Boolean(ww.shadowRoot) : Boolean(pw.shadowRoot(ww)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (tx = () => (new Date).getTime());
      var px = class {
        constructor() {
          od(this, "id", 1), od(this, "styleIDMap", new WeakMap), od(this, "idStyleMap", new Map)
        }
        getId(ww) {
          var dw;
          return null !== (dw = this.styleIDMap.get(ww)) && void 0 !== dw ? dw : -1
        }
        has(ww) {
          return this.styleIDMap.has(ww)
        }
        add(ww, dw) {
          if (this.has(ww)) return this.getId(ww);
          let xw;
          return xw = void 0 === dw ? this.id++ : dw, this.styleIDMap.set(ww, xw), this.idStyleMap.set(xw, ww), xw
        }
        getStyle(ww) {
          return this.idStyleMap.get(ww) || null
        }
        reset() {
          this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
        }
        generateId() {
          return this.id++
        }
      };

      function Tx(ww) {
        var dw;
        let xw = null;
        return "getRootNode" in ww && (null === (dw = pw.getRootNode(ww)) || void 0 === dw ? void 0 : dw.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && pw.host(pw.getRootNode(ww)) && (xw = pw.host(pw.getRootNode(ww))), xw
      }

      function Ux(ww) {
        const dw = ww.ownerDocument;
        if (!dw) return !1;
        if (pw.contains(dw, ww)) return !0;
        const xw = pw.isConnected(ww);
        return "boolean" == typeof xw ? xw : function(ww) {
          const dw = ww.ownerDocument;
          if (!dw) return !1;
          const xw = function(ww) {
            let dw, xw = ww;
            for (; dw = Tx(xw);) xw = dw;
            return xw
          }(ww);
          return pw.contains(dw, xw)
        }(ww)
      }

      function ix(ww) {
        return "__ln" in ww
      }
      var ax, Ax = class {
          constructor() {
            od(this, "length", 0), od(this, "head", null), od(this, "tail", null)
          }
          get(ww) {
            if (ww >= this.length) throw new Error("Position outside of list range");
            let dw = this.head;
            for (let xw = 0; ww > xw; xw++) dw = (null == dw ? void 0 : dw.next) || null;
            return dw
          }
          addNode(ww) {
            const dw = {
              value: ww,
              previous: null,
              next: null
            };
            if (ww.__ln = dw, ww.previousSibling && ix(ww.previousSibling)) {
              const xw = ww.previousSibling.__ln.next;
              dw.next = xw, dw.previous = ww.previousSibling.__ln, ww.previousSibling.__ln.next = dw, xw && (xw.previous = dw)
            } else if (ww.nextSibling && ix(ww.nextSibling) && ww.nextSibling.__ln.previous) {
              const xw = ww.nextSibling.__ln.previous;
              dw.previous = xw, dw.next = ww.nextSibling.__ln, ww.nextSibling.__ln.previous = dw, xw && (xw.next = dw)
            } else this.head && (this.head.previous = dw), dw.next = this.head, this.head = dw;
            null === dw.next && (this.tail = dw), this.length++
          }
          removeNode(ww) {
            const dw = ww.__ln;
            this.head && (dw.previous ? (dw.previous.next = dw.next, dw.next ? dw.next.previous = dw.previous : this.tail = dw.previous) : (this.head = dw.next, this.head ? this.head.previous = null : this.tail = null), ww.__ln && delete ww.__ln, this.length--)
          }
        },
        jx = (ww, dw) => `${ww}@${dw}`,
        hx = class {
          constructor() {
            od(this, "frozen", !1), od(this, "locked", !1), od(this, "texts", []), od(this, "attributes", []), od(this, "attributeMap", new WeakMap), od(this, "generatedAttributes", new WeakMap), od(this, "removes", []), od(this, "mapRemoves", new Set), od(this, "movedMap", {}), od(this, "addedSet", new Set), od(this, "movedSet", new Set), od(this, "droppedSet", new Set), od(this, "removesSubTreeCache", new Set), od(this, "mutationCb", void 0), od(this, "blockClass", void 0), od(this, "blockSelector", void 0), od(this, "maskTextClass", void 0), od(this, "maskTextSelector", void 0), od(this, "inlineStylesheet", void 0), od(this, "maskInputOptions", void 0), od(this, "maskTextFn", void 0), od(this, "maskInputFn", void 0), od(this, "maskAllElementAttributes", void 0), od(this, "maskAttributeFn", void 0), od(this, "keepIframeSrcFn", void 0), od(this, "recordCanvas", void 0), od(this, "canvasMaskingConfigured", void 0), od(this, "inlineImages", void 0), od(this, "slimDOMOptions", void 0), od(this, "dataURLOptions", void 0), od(this, "doc", void 0), od(this, "mirror", void 0), od(this, "iframeManager", void 0), od(this, "stylesheetManager", void 0), od(this, "shadowDomManager", void 0), od(this, "canvasManager", void 0), od(this, "processedNodeManager", void 0), od(this, "unattachedDoc", void 0), od(this, "canvasManagerReleased", !1), od(this, "processMutations", (ww => {
              ww.forEach(this.processMutation), this.emit()
            })), od(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const ww = Tw(),
                dw = Aw();
              try {
                this.processBufferedMutations()
              } finally {
                xw = Tw() - ww, sw = dw, hw > 0 || jw(xw, null != sw ? sw : Uw) || xw > ew.slowestBatchMs && (ew.slowestBatchMs = xw)
              }
              var xw, sw
            })), od(this, "processBufferedMutations", (() => {
              const ww = [],
                dw = new Set,
                xw = new Ax,
                sw = ww => {
                  let dw = ww,
                    xw = -2;
                  for (; - 2 === xw;) dw = dw && dw.nextSibling, xw = dw && this.mirror.getId(dw);
                  return xw
                };
              let Kw;
              const ow = ow => {
                var vw;
                const Ow = pw.parentNode(ow);
                if (!Ow || !Ux(ow) || "TEXTAREA" === Ow.tagName) return;
                if (this.isBlockedAtEmission(Ow)) return;
                const Ww = Od(Ow) ? this.mirror.getId(Tx(ow)) : this.mirror.getId(Ow),
                  Sw = sw(ow);
                if (-1 === Ww || -1 === Sw) return xw.addNode(ow);
                null !== (vw = Kw) && void 0 !== vw || (Kw = {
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
                  onSerialize: ww => {
                    Ex(ww, this.mirror) && this.iframeManager.addIframe(ww), fx(ww, this.mirror) && this.stylesheetManager.trackLinkElement(ww), Jx(ww) && !Ix(ww, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(pw.shadowRoot(ww), this.doc)
                  },
                  onIframeLoad: (ww, dw) => {
                    this.iframeManager.attachIframe(ww, dw), this.shadowDomManager.observeAttachShadow(ww)
                  },
                  onIframeListenerRegistered: (ww, dw) => {
                    this.iframeManager.registerLoadListenerDisposer(ww, dw)
                  },
                  onStylesheetLoad: (ww, dw) => {
                    this.stylesheetManager.attachLinkElement(ww, dw)
                  }
                });
                const Cw = ox(ow, Kw);
                Cw && (ww.push({
                  parentId: Ww,
                  nextId: Sw,
                  node: Cw
                }), dw.add(Cw.id))
              };
              for (const Ww of this.mapRemoves) this.mapRemoves.delete(Ww), this.mirror.removeNodeFromMap(Ww);
              for (const Ww of this.movedSet) ux(this.removesSubTreeCache, Ww) && !this.movedSet.has(pw.parentNode(Ww)) || ow(Ww);
              for (const Ww of this.addedSet) rx(this.droppedSet, Ww) || ux(this.removesSubTreeCache, Ww) ? rx(this.movedSet, Ww) ? ow(Ww) : this.droppedSet.add(Ww) : ow(Ww);
              let vw = null;
              for (; xw.length;) {
                let ww = null;
                if (vw) {
                  const dw = this.mirror.getId(pw.parentNode(vw.value)),
                    xw = sw(vw.value); - 1 !== dw && -1 !== xw && (ww = vw)
                }
                if (!ww) {
                  let dw = xw.tail;
                  for (; dw;) {
                    const xw = dw;
                    if (dw = dw.previous, xw) {
                      const dw = this.mirror.getId(pw.parentNode(xw.value));
                      if (-1 === sw(xw.value)) continue;
                      if (-1 !== dw) {
                        ww = xw;
                        break
                      } {
                        const dw = pw.parentNode(xw.value);
                        if (dw && dw.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const sw = pw.host(dw);
                          if (-1 !== this.mirror.getId(sw)) {
                            ww = xw;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!ww) {
                  for (; xw.head;) xw.removeNode(xw.head.value);
                  break
                }
                vw = ww.previous, xw.removeNode(ww.value), ow(ww.value)
              }
              const Ow = {
                texts: this.texts.filter((ww => !this.isBlockedAtEmission(ww.node))).map((ww => {
                  const dw = ww.node,
                    xw = pw.parentNode(dw);
                  return xw && "TEXTAREA" === xw.tagName && this.genTextAreaValueMutation(xw), {
                    id: this.mirror.getId(dw),
                    value: ww.value
                  }
                })).filter((ww => !dw.has(ww.id))).filter((ww => this.mirror.has(ww.id))),
                attributes: this.attributes.filter((ww => !this.isBlockedAtEmission(ww.node))).map((ww => {
                  const {
                    attributes: dw
                  } = ww;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof dw.style) {
                    const xw = JSON.stringify(ww.styleDiff),
                      sw = JSON.stringify(ww._unchangedStyles);
                    dw.style.length > xw.length && (xw + sw).split("var(").length === dw.style.split("var(").length && (dw.style = ww.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [sw, Kw] of Object.entries(dw))
                      if ("string" == typeof Kw || null === Kw) {
                        var xw;
                        dw[sw] = Pd({
                          element: ww.node,
                          name: sw,
                          value: Kw,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (xw = this.generatedAttributes.get(ww.node)) || void 0 === xw ? void 0 : xw.has(sw)
                        })
                      } return {
                    id: this.mirror.getId(ww.node),
                    attributes: dw
                  }
                })).filter((ww => !dw.has(ww.id))).filter((ww => this.mirror.has(ww.id))),
                removes: this.removes,
                adds: ww
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (Ow.texts.length || Ow.attributes.length || Ow.removes.length || Ow.adds.length) && this.mutationCb(Ow)
            })), od(this, "bufferBelongsToIframe", (ww => this.doc === ww.contentDocument)), od(this, "genTextAreaValueMutation", (ww => {
              let dw = this.attributeMap.get(ww);
              dw || (dw = {
                node: ww,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(dw), this.attributeMap.set(ww, dw));
              const xw = Array.from(pw.childNodes(ww), (ww => pw.textContent(ww) || "")).join("");
              dw.attributes.value = Vd({
                element: ww,
                maskInputOptions: this.maskInputOptions,
                tagName: ww.tagName,
                type: Ed(ww),
                value: xw,
                maskInputFn: this.maskInputFn
              })
            })), od(this, "processMutation", (ww => {
              if (!Nx(ww.target, this.mirror, this.slimDOMOptions)) switch (ww.type) {
                case "characterData": {
                  const dw = pw.textContent(ww.target);
                  Ix(ww.target, this.blockClass, this.blockSelector, !1) || dw === ww.oldValue || this.texts.push({
                    value: Ld(ww.target, this.maskTextClass, this.maskTextSelector, !0) && dw ? this.maskTextFn ? this.maskTextFn(dw, Vx(ww.target)) : dw.replace(/[\S]/g, "*") : dw,
                    node: ww.target
                  });
                  break
                }
                case "attributes": {
                  var dw;
                  const sw = ww.target,
                    Kw = Id(sw.tagName),
                    ow = ww.attributeName,
                    vw = null !== (dw = ww.attributeNamespace) && void 0 !== dw ? dw : null;
                  let Ow = function(ww, dw, xw) {
                      if (!xw) return dw;
                      const sw = ww.getAttributeNodeNS(xw, dw);
                      if (sw) return sw.name;
                      if ("http://www.w3.org/1999/xlink" === xw) return `xlink:${dw}`;
                      if ("http://www.w3.org/XML/1998/namespace" === xw) return `xml:${dw}`;
                      if ("http://www.w3.org/2000/xmlns/" === xw) return "xmlns" === dw ? dw : `xmlns:${dw}`;
                      const Kw = ww.lookupPrefix(xw);
                      return Kw ? `${Kw}:${dw}` : dw
                    }(sw, ow, vw),
                    Ww = vw ? sw.getAttributeNS(vw, ow) : ww.target.getAttribute(ow);
                  if ("value" === Ow) {
                    const ww = sw,
                      dw = Ed(ww);
                    Ww = Vd({
                      element: ww,
                      maskInputOptions: this.maskInputOptions,
                      tagName: sw.tagName,
                      type: dw,
                      value: Ww,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (Ix(ww.target, this.blockClass, this.blockSelector, !1) || Ww === ww.oldValue) return;
                  let Sw = this.attributeMap.get(ww.target);
                  const Cw = "iframe" === Kw && "src" === Ow;
                  if (Cw && !this.keepIframeSrcFn(Ww) && sw.contentDocument) return;
                  if ("type" === Ow && "input" === Kw && "password" === (ww.oldValue || "").toLowerCase() && sw.setAttribute("data-rr-is-password", "true"), !Zd(Kw, Ow)) {
                    var xw;
                    Sw || (Sw = {
                      node: ww.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(Sw), this.attributeMap.set(ww.target, Sw));
                    const dw = Fd(this.doc, Kw, Id(Ow), Ww, sw, this.dataURLOptions);
                    if (Cw && !this.keepIframeSrcFn(Ww) && (Ow = "rr_src"), Sw.attributes[Ow] = dw, null === (xw = this.generatedAttributes.get(ww.target)) || void 0 === xw || xw.delete(Ow), "style" === Ow) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (ww) {
                        this.unattachedDoc = this.doc
                      }
                      const dw = this.unattachedDoc.createElement("span"),
                        xw = sw.style;
                      ww.oldValue && (dw.style.cssText = ww.oldValue);
                      for (const ww of Array.from(xw)) {
                        const sw = xw.getPropertyValue(ww),
                          Kw = xw.getPropertyPriority(ww);
                        sw !== dw.style.getPropertyValue(ww) || Kw !== dw.style.getPropertyPriority(ww) ? Sw.styleDiff[ww] = "" === Kw ? sw : [sw, Kw] : Sw._unchangedStyles[ww] = [sw, Kw]
                      }
                      for (const ww of Array.from(dw.style)) "" === xw.getPropertyValue(ww) && (Sw.styleDiff[ww] = !1)
                    } else if ("open" === Ow && "dialog" === Kw) {
                      Sw.attributes.rr_open_mode = sw.matches("dialog:modal") ? "modal" : "non-modal";
                      let dw = this.generatedAttributes.get(ww.target);
                      dw || (dw = new Set, this.generatedAttributes.set(ww.target, dw)), dw.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (Ix(ww.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === ww.target.tagName) return void this.genTextAreaValueMutation(ww.target);
                  ww.addedNodes.forEach((dw => this.genAdds(dw, ww.target))), ww.removedNodes.forEach((dw => {
                    const xw = this.mirror.getId(dw),
                      sw = Od(ww.target) ? this.mirror.getId(pw.host(ww.target)) : this.mirror.getId(ww.target);
                    Ix(ww.target, this.blockClass, this.blockSelector, !1) || Nx(dw, this.mirror, this.slimDOMOptions) || ! function(ww, dw) {
                      return -1 !== dw.getId(ww)
                    }(dw, this.mirror) || (this.addedSet.has(dw) ? (qx(this.addedSet, dw), this.droppedSet.add(dw)) : this.addedSet.has(ww.target) && -1 === xw || Px(ww.target, this.mirror) || (this.movedSet.has(dw) && this.movedMap[jx(xw, sw)] ? qx(this.movedSet, dw) : (this.removes.push({
                      parentId: sw,
                      id: xw,
                      isShadow: !(!Od(ww.target) || !Wd(ww.target)) || void 0
                    }), function(ww, dw) {
                      const xw = [ww];
                      for (; xw.length;) {
                        const ww = xw.pop();
                        dw.has(ww) || (dw.add(ww), pw.childNodes(ww).forEach((ww => xw.push(ww))))
                      }
                    }(dw, this.removesSubTreeCache))), this.mapRemoves.add(dw))
                  }))
              }
            })), od(this, "genAdds", ((ww, dw) => {
              if (!this.processedNodeManager.inOtherBuffer(ww, this)) {
                if (this.addedSet.has(ww)) return this.addedSet.delete(ww), void this.addedSet.add(ww);
                if (!this.movedSet.has(ww)) {
                  if (this.mirror.hasNode(ww)) {
                    if (Nx(ww, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(ww);
                    let xw = null;
                    dw && this.mirror.hasNode(dw) && (xw = this.mirror.getId(dw)), xw && -1 !== xw && (this.movedMap[jx(this.mirror.getId(ww), xw)] = !0)
                  } else this.addedSet.add(ww), this.droppedSet.delete(ww);
                  if (!Ix(ww, this.blockClass, this.blockSelector, !1)) {
                    if (ww.nodeType === ww.TEXT_NODE) return;
                    const dw = pw.childNodes(ww);
                    for (let ww = 0, xw = dw.length; xw > ww; ww++) {
                      const xw = dw[ww];
                      xw && this.genAdds(xw)
                    }
                    if (Jx(ww)) {
                      const dw = pw.childNodes(pw.shadowRoot(ww));
                      for (let xw = 0, sw = dw.length; sw > xw; xw++) {
                        const sw = dw[xw];
                        sw && (this.processedNodeManager.add(sw, this), this.genAdds(sw, ww))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(ww) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((dw => {
              this[dw] = ww[dw]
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
            for (const ww of this.mapRemoves) this.mapRemoves.delete(ww), this.mirror.removeNodeFromMap(ww)
          }
          isBlockedAtEmission(ww) {
            const dw = this.blockClass,
              xw = dw && "string" != typeof dw && (dw.global || dw.sticky) ? new RegExp(dw) : null;
            for (; ww;) {
              if (xw && (xw.lastIndex = 0), Ix(ww, xw || dw, this.blockSelector, !0)) return !0;
              const sw = "getRootNode" in ww ? pw.getRootNode(ww) : null;
              ww = (null == sw ? void 0 : sw.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? pw.host(sw) : null
            }
            return !1
          }
        };

      function qx(ww, dw) {
        const xw = [dw];
        for (; xw.length;) {
          const dw = xw.pop();
          if (ww.delete(dw), dw.nodeType === dw.TEXT_NODE) continue;
          const sw = pw.childNodes(dw);
          for (let ww = 0, Kw = sw.length; Kw > ww; ww++) {
            const dw = sw[ww];
            dw && xw.push(dw)
          }
        }
      }

      function ux(ww, dw, xw) {
        return 0 !== ww.size && function(ww, dw) {
          const xw = pw.parentNode(dw);
          return !!xw && ww.has(xw)
        }(ww, dw)
      }

      function rx(ww, dw) {
        if (0 === ww.size) return !1;
        let xw = pw.parentNode(dw);
        for (; xw;) {
          if (ww.has(xw)) return !0;
          xw = pw.parentNode(xw)
        }
        return !1
      }
      var lx = function(ww) {
          let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return ax ? function() {
            try {
              return ww(...arguments)
            } catch (ww) {
              if (ax && !0 === ax(ww, dw)) return;
              throw ww
            }
          } : ww
        },
        kx = [];

      function Qx(ww) {
        try {
          if ("composedPath" in ww) {
            const dw = ww.composedPath();
            if (dw.length) return dw[0]
          } else if ("path" in ww && ww.path.length) return ww.path[0]
        } catch (ww) {}
        return ww && ww.target
      }

      function Rx(ww, dw) {
        const xw = new hx;
        let sw;
        xw.init(ww);
        try {
          sw = new(fw())(lx(xw.processMutations.bind(xw)));
          const Kw = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return ww.attributeFilter && ww.attributeFilter.length > 0 && (Kw.attributeFilter = ww.attributeFilter), sw.observe(dw, Kw), kx.push(xw), {
            observer: sw,
            buffer: xw
          }
        } catch (ww) {
          try {
            null == sw || sw.disconnect(), xw.destroy(), xw.reset()
          } catch (ww) {}
          throw ww
        }
      }

      function zx(ww) {
        let {
          scrollCb: dw,
          doc: xw,
          mirror: sw,
          blockClass: Kw,
          blockSelector: ow,
          sampling: vw
        } = ww;
        const Ow = new Map,
          Ww = ww => {
            const vw = Qx(ww);
            if (!vw || Ix(vw, Kw, ow, !0)) return;
            const Ww = sw.getId(vw);
            let Sw, Cw;
            if (vw === xw && xw.defaultView) {
              const ww = cx(xw.defaultView);
              Sw = ww.left, Cw = ww.top
            } else Sw = vw.scrollLeft, Cw = vw.scrollTop;
            const Hw = `${Sw},${Cw}`;
            Ow.get(Ww) !== Hw && (Ow.set(Ww, Hw), dw({
              id: Ww,
              x: Sw,
              y: Cw
            }))
          },
          Sw = [Wx("scroll", lx(Dx(lx((ww => Ww(ww))), vw.scroll || 100)), xw)];
        return "onscrollend" in xw && Sw.push(Wx("scrollend", lx(Ww), xw)), () => Sw.forEach((ww => ww()))
      }

      function ex(ww, dw) {
        for (let xw = kx.length - 1; xw >= 0; xw--) {
          const sw = kx[xw];
          if (!sw) continue;
          let Kw = sw.bufferBelongsToIframe(ww);
          !Kw && dw && dw.has(sw.bufferDoc()) && (Kw = !0), Kw && (sw.reset(), kx.splice(xw, 1))
        }
      }
      var Gx = ["INPUT", "TEXTAREA", "SELECT"],
        Fx = new WeakMap;

      function Zx(ww) {
        return function ww(dw, xw) {
          if (ws("CSSGroupingRule") && dw.parentRule instanceof CSSGroupingRule || ws("CSSMediaRule") && dw.parentRule instanceof CSSMediaRule || ws("CSSSupportsRule") && dw.parentRule instanceof CSSSupportsRule || ws("CSSConditionRule") && dw.parentRule instanceof CSSConditionRule) {
            const sw = Array.from(dw.parentRule.cssRules).indexOf(dw);
            return xw.unshift(sw), ww(dw.parentRule, xw)
          }
          if (dw.parentStyleSheet) {
            const ww = Array.from(dw.parentStyleSheet.cssRules).indexOf(dw);
            xw.unshift(ww)
          }
          return xw
        }(ww, [])
      }

      function Xx(ww, dw, xw) {
        let sw, Kw;
        return ww ? (ww.ownerNode ? sw = dw.getId(ww.ownerNode) : Kw = xw.getId(ww), {
          styleId: Kw,
          id: sw
        }) : {}
      }

      function Bx(ww, dw) {
        let {
          mirror: xw,
          stylesheetManager: sw
        } = ww;
        var Kw, ow;
        let vw = null;
        vw = xw.getId("#document" === dw.nodeName ? dw : pw.host(dw));
        const Ow = "#document" === dw.nodeName ? null === (Kw = dw.defaultView) || void 0 === Kw ? void 0 : Kw.Document : null === (ow = dw.ownerDocument) || void 0 === ow || null === (ow = ow.defaultView) || void 0 === ow ? void 0 : ow.ShadowRoot,
          Ww = (null == Ow ? void 0 : Ow.prototype) ? Object.getOwnPropertyDescriptor(null == Ow ? void 0 : Ow.prototype, "adoptedStyleSheets") : void 0;
        return null !== vw && -1 !== vw && Ow && Ww ? (Object.defineProperty(dw, "adoptedStyleSheets", {
          configurable: Ww.configurable,
          enumerable: Ww.enumerable,
          get() {
            var ww;
            return null === (ww = Ww.get) || void 0 === ww ? void 0 : ww.call(this)
          },
          set(ww) {
            let dw;
            try {
              var xw;
              dw = null === (xw = Ww.set) || void 0 === xw ? void 0 : xw.call(this, ww)
            } catch (ww) {
              if (ww && "object" == typeof ww && "NotAllowedError" === ww.name) return;
              throw ww
            }
            if (null !== vw && -1 !== vw) try {
              sw.adoptStyleSheets(ww, vw)
            } catch (ww) {}
            return dw
          }
        }), lx((() => {
          Object.defineProperty(dw, "adoptedStyleSheets", {
            configurable: Ww.configurable,
            enumerable: Ww.enumerable,
            get: Ww.get,
            set: Ww.set
          })
        }))) : () => {}
      }
      var Lx = new Set;

      function gx(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const xw = ww.doc.defaultView;
        if (!xw) return () => {};
        let Kw, ow;
        ! function(ww, dw) {
          const {
            mutationCb: xw,
            mousemoveCb: sw,
            mouseInteractionCb: Kw,
            scrollCb: ow,
            viewportResizeCb: vw,
            inputCb: Ow,
            mediaInteractionCb: Ww,
            styleSheetRuleCb: Sw,
            styleDeclarationCb: Cw,
            canvasMutationCb: Hw,
            fontCb: bw,
            selectionCb: mw,
            customElementCb: Dw
          } = ww;
          ww.mutationCb = function() {
            dw.mutation && dw.mutation(...arguments), xw(...arguments)
          }, ww.mousemoveCb = function() {
            dw.mousemove && dw.mousemove(...arguments), sw(...arguments)
          }, ww.mouseInteractionCb = function() {
            dw.mouseInteraction && dw.mouseInteraction(...arguments), Kw(...arguments)
          }, ww.scrollCb = function() {
            dw.scroll && dw.scroll(...arguments), ow(...arguments)
          }, ww.viewportResizeCb = function() {
            dw.viewportResize && dw.viewportResize(...arguments), vw(...arguments)
          }, ww.inputCb = function() {
            dw.input && dw.input(...arguments), Ow(...arguments)
          }, ww.mediaInteractionCb = function() {
            dw.mediaInteaction && dw.mediaInteaction(...arguments), Ww(...arguments)
          }, ww.styleSheetRuleCb = function() {
            dw.styleSheetRule && dw.styleSheetRule(...arguments), Sw(...arguments)
          }, ww.styleDeclarationCb = function() {
            dw.styleDeclaration && dw.styleDeclaration(...arguments), Cw(...arguments)
          }, ww.canvasMutationCb = function() {
            dw.canvasMutation && dw.canvasMutation(...arguments), Hw(...arguments)
          }, ww.fontCb = function() {
            dw.font && dw.font(...arguments), bw(...arguments)
          }, ww.selectionCb = function() {
            dw.selection && dw.selection(...arguments), mw(...arguments)
          }, ww.customElementCb = function() {
            dw.customElement && dw.customElement(...arguments), Dw(...arguments)
          }
        }(ww, dw);
        const vw = [],
          Ow = lx((() => {
            try {
              if (ow) try {
                ow.destroy(), ow.reset()
              } finally {
                const ww = kx.indexOf(ow); - 1 !== ww && kx.splice(ww, 1)
              }
              ww.shadowDomManager.resetForDoc(ww.doc), null == Kw || Kw.disconnect()
            } finally {
              Hx(vw)
            }
          })),
          Hw = (ww, dw) => {
            const xw = lx((() => {
              try {
                return dw()
              } catch (dw) {
                throw Lx.add(ww), dw
              }
            }))();
            "function" == typeof xw && vw.push(xw)
          };
        try {
          if (ww.recordDOM && Hw("mutation", (() => {
              const dw = Rx(ww, ww.doc);
              Kw = dw.observer, ow = dw.buffer
            })), Hw("move", (() => function(ww) {
              let {
                mousemoveCb: dw,
                sampling: xw,
                doc: sw,
                mirror: Kw
              } = ww;
              if (!1 === xw.mousemove) return () => {};
              const ow = "number" == typeof xw.mousemove ? xw.mousemove : 50,
                vw = "number" == typeof xw.mousemoveCallback ? xw.mousemoveCallback : 500;
              let Ow, Sw = [];
              const Cw = Dx(lx((ww => {
                  const xw = Date.now() - Ow;
                  dw(Sw.map((ww => (ww.timeOffset -= xw, ww))), ww), Sw = [], Ow = null
                })), vw),
                Hw = lx(Dx(lx((ww => {
                  const dw = Qx(ww),
                    {
                      clientX: xw,
                      clientY: sw
                    } = yx(ww) ? ww.changedTouches[0] : ww;
                  Ow || (Ow = tx()), Sw.push({
                    x: xw,
                    y: sw,
                    id: Kw.getId(dw),
                    timeOffset: tx() - Ow
                  }), Cw("undefined" != typeof DragEvent && ww instanceof DragEvent ? Ww.Drag : ww instanceof MouseEvent ? Ww.MouseMove : Ww.TouchMove)
                })), ow, {
                  trailing: !1
                })),
                bw = [Wx("mousemove", Hw, sw), Wx("touchmove", Hw, sw), Wx("drag", Hw, sw)];
              return lx((() => {
                bw.forEach((ww => ww()))
              }))
            }(ww))), Hw("mouseInteraction", (() => function(ww) {
              let {
                mouseInteractionCb: dw,
                doc: xw,
                mirror: Kw,
                blockClass: ow,
                blockSelector: vw,
                sampling: Ow
              } = ww;
              if (!1 === Ow.mouseInteraction) return () => {};
              const Ww = !0 === Ow.mouseInteraction || void 0 === Ow.mouseInteraction ? {} : Ow.mouseInteraction,
                Hw = [];
              let bw = null;
              return Object.keys(Sw).filter((ww => Number.isNaN(Number(ww)) && !ww.endsWith("_Departed") && !1 !== Ww[ww])).forEach((ww => {
                let Ow = Id(ww);
                const Ww = (ww => xw => {
                  const Ow = Qx(xw);
                  if (Ix(Ow, ow, vw, !0)) return;
                  let Ww = null,
                    Hw = ww;
                  if ("pointerType" in xw) {
                    switch (xw.pointerType) {
                      case "mouse":
                        Ww = Cw.Mouse;
                        break;
                      case "touch":
                        Ww = Cw.Touch;
                        break;
                      case "pen":
                        Ww = Cw.Pen
                    }
                    Ww === Cw.Touch && (Sw[ww] === Sw.MouseDown ? Hw = "TouchStart" : Sw[ww] === Sw.MouseUp && (Hw = "TouchEnd"))
                  } else yx(xw) && (Ww = Cw.Touch);
                  null !== Ww ? (bw = Ww, (Hw.startsWith("Touch") && Ww === Cw.Touch || Hw.startsWith("Mouse") && Ww === Cw.Mouse) && (Ww = null)) : Sw[ww] === Sw.Click && (Ww = bw, bw = null);
                  const mw = yx(xw) ? xw.changedTouches[0] : xw;
                  if (!mw) return;
                  const Dw = Kw.getId(Ow),
                    {
                      clientX: Yw,
                      clientY: tw
                    } = mw;
                  lx(dw)(sw({
                    type: Sw[Hw],
                    id: Dw,
                    x: Yw,
                    y: tw
                  }, null !== Ww && {
                    pointerType: Ww
                  }))
                })(ww);
                if (window.PointerEvent) switch (Sw[ww]) {
                  case Sw.MouseDown:
                  case Sw.MouseUp:
                    Ow = Ow.replace("mouse", "pointer");
                    break;
                  case Sw.TouchStart:
                  case Sw.TouchEnd:
                    return
                }
                Hw.push(Wx(Ow, Ww, xw))
              })), lx((() => {
                Hw.forEach((ww => ww()))
              }))
            }(ww))), Hw("scroll", (() => zx(ww))), Hw("viewportResize", (() => function(ww, dw) {
              let {
                viewportResizeCb: xw
              } = ww, {
                win: sw
              } = dw, Kw = -1, ow = -1;
              return Wx("resize", lx(Dx(lx((() => {
                const ww = Mx(),
                  dw = nx();
                Kw === ww && ow === dw || (xw({
                  width: Number(dw),
                  height: Number(ww)
                }), Kw = ww, ow = dw)
              })), 200)), sw)
            }(ww, {
              win: xw
            }))), Hw("input", (() => function(ww) {
              let {
                inputCb: dw,
                doc: xw,
                mirror: Kw,
                blockClass: ow,
                blockSelector: vw,
                ignoreClass: Ow,
                ignoreSelector: Ww,
                maskInputOptions: Sw,
                maskInputFn: Cw,
                sampling: Hw,
                userTriggeredOnInput: bw
              } = ww;

              function mw(ww) {
                let dw = Qx(ww);
                const sw = ww.isTrusted,
                  Kw = xw.defaultView;
                if (dw && Kw && !(dw instanceof Kw.HTMLElement)) return;
                const Hw = dw && dw.tagName;
                if (dw && "OPTION" === Hw && (dw = pw.parentElement(dw)), !dw || !Hw || 0 > Gx.indexOf(Hw) || Ix(dw, ow, vw, !0)) return;
                if (dw.classList.contains(Ow) || Ww && dw.matches(Ww)) return;
                let mw = dw.value,
                  Yw = !1;
                const tw = Ed(dw) || "";
                "radio" === tw || "checkbox" === tw ? Yw = dw.checked : (Sw[Hw.toLowerCase()] || Sw[tw]) && (mw = Vd({
                  element: dw,
                  maskInputOptions: Sw,
                  tagName: Hw,
                  type: tw,
                  value: mw,
                  maskInputFn: Cw
                })), Dw(dw, bw ? {
                  text: mw,
                  isChecked: Yw,
                  userTriggered: sw
                } : {
                  text: mw,
                  isChecked: Yw
                });
                const Mw = dw.name;
                "radio" === tw && Mw && Yw && xw.querySelectorAll(`input[type="radio"][name="${Mw}"]`).forEach((ww => {
                  if (ww !== dw) {
                    const dw = ww.value;
                    Dw(ww, bw ? {
                      text: dw,
                      isChecked: !Yw,
                      userTriggered: !1
                    } : {
                      text: dw,
                      isChecked: !Yw
                    })
                  }
                }))
              }

              function Dw(ww, xw) {
                const ow = Fx.get(ww);
                if (!ow || ow.text !== xw.text || ow.isChecked !== xw.isChecked) {
                  Fx.set(ww, xw);
                  const ow = Kw.getId(ww);
                  lx(dw)(sw(sw({}, xw), {}, {
                    id: ow
                  }))
                }
              }
              const Yw = ("last" === Hw.input ? ["change"] : ["input", "change"]).map((ww => Wx(ww, lx(mw), xw))),
                tw = xw.defaultView;
              if (!tw) return () => {
                Yw.forEach((ww => ww()))
              };
              const Mw = tw.Object.getOwnPropertyDescriptor(tw.HTMLInputElement.prototype, "value");
              return Mw && Mw.set && Yw.push(...[
                [tw.HTMLInputElement.prototype, "value"],
                [tw.HTMLInputElement.prototype, "checked"],
                [tw.HTMLSelectElement.prototype, "value"],
                [tw.HTMLTextAreaElement.prototype, "value"],
                [tw.HTMLSelectElement.prototype, "selectedIndex"],
                [tw.HTMLOptionElement.prototype, "selected"]
              ].map((ww => Yx(ww[0], ww[1], {
                set() {
                  lx(mw)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, tw)))), lx((() => {
                Hx(Yw)
              }))
            }(ww))), Hw("mediaInteraction", (() => function(ww) {
              let {
                mediaInteractionCb: dw,
                blockClass: xw,
                blockSelector: sw,
                mirror: Kw,
                sampling: ow,
                doc: vw
              } = ww;
              const Ow = lx((ww => Dx(lx((ow => {
                  const vw = Qx(ow);
                  if (!vw || Ix(vw, xw, sw, !0)) return;
                  const {
                    currentTime: Ow,
                    volume: Ww,
                    muted: Sw,
                    playbackRate: Cw,
                    loop: Hw
                  } = vw;
                  dw({
                    type: ww,
                    id: Kw.getId(vw),
                    currentTime: Ow,
                    volume: Ww,
                    muted: Sw,
                    playbackRate: Cw,
                    loop: Hw
                  })
                })), ow.media || 500))),
                Ww = [Wx("play", Ow(bw.Play), vw), Wx("pause", Ow(bw.Pause), vw), Wx("seeked", Ow(bw.Seeked), vw), Wx("volumechange", Ow(bw.VolumeChange), vw), Wx("ratechange", Ow(bw.RateChange), vw)];
              return lx((() => {
                Ww.forEach((ww => ww()))
              }))
            }(ww))), ww.recordDOM) {
            const dw = function(ww) {
              const dw = new Map,
                xw = new Set;
              let sw = !0;
              const Kw = ww => {
                  if (sw) try {
                    ww()
                  } catch (ww) {}
                },
                ow = ww => {
                  var xw;
                  const sw = dw.get(ww);
                  if (sw) {
                    for (; null === (xw = sw[0]) || void 0 === xw ? void 0 : xw.ready;) {
                      const ww = sw.shift();
                      (null == ww ? void 0 : ww.emit) && Kw(ww.emit)
                    }
                    0 === sw.length && dw.delete(ww)
                  }
                };
              return {
                queueMutation(ww, xw) {
                  if (!ww) return void Kw(xw);
                  const sw = dw.get(ww);
                  sw ? (sw.push({
                    emit: xw,
                    ready: !0
                  }), ow(ww)) : Kw(xw)
                },
                queuePendingMutation(vw, Ow, Ww) {
                  if (!sw) return () => {};
                  let Sw = dw.get(vw);
                  Sw || (Sw = [], dw.set(vw, Sw));
                  const Cw = {
                    emit: Ow,
                    ready: !1
                  };
                  Sw.push(Cw);
                  let Hw, bw = !1,
                    mw = !1;
                  const Dw = () => {
                    bw || mw || (bw = !0, void 0 !== Hw && xw.delete(Hw), Cw.ready = !0, Cw.emit = void 0, ow(vw))
                  };
                  try {
                    Hw = ww.setTimeout(Dw, 5e3), bw || mw ? ww.clearTimeout(Hw) : xw.add(Hw)
                  } catch (ww) {
                    Dw()
                  }
                  return dw => {
                    !mw && sw && (mw = !0, void 0 !== Hw && (ww.clearTimeout(Hw), xw.delete(Hw)), bw ? dw && Kw(Ww) : (Cw.ready = !0, dw || (Cw.emit = void 0), ow(vw)))
                  }
                },
                reset() {
                  sw = !1, xw.forEach((dw => ww.clearTimeout(dw))), xw.clear(), dw.clear()
                }
              }
            }(xw);
            vw.push(dw.reset), Hw("styleSheet", (() => function(ww, dw) {
              let {
                styleSheetRuleCb: xw,
                mirror: sw,
                stylesheetManager: Kw
              } = ww, {
                win: ow,
                mutationQueue: vw
              } = dw;
              if (!ow.CSSStyleSheet || !ow.CSSStyleSheet.prototype) return () => {};
              const Ow = ow.CSSStyleSheet.prototype.insertRule;
              ow.CSSStyleSheet.prototype.insertRule = new Proxy(Ow, {
                apply: lx(((ww, dw, ow) => {
                  const [Ow] = ow, Ww = ww.apply(dw, ow);
                  Kw.onCssomSheetMutation(dw);
                  const {
                    id: Sw,
                    styleId: Cw
                  } = Xx(dw, sw, Kw.styleMirror);
                  return (Sw && -1 !== Sw || Cw && -1 !== Cw) && vw.queueMutation(dw, (() => xw({
                    id: Sw,
                    styleId: Cw,
                    adds: [{
                      rule: Ow,
                      index: Ww
                    }]
                  }))), Ww
                }), "host")
              }), ow.CSSStyleSheet.prototype.addRule = function(ww, dw) {
                let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return ow.CSSStyleSheet.prototype.insertRule.apply(this, [`${ww} { ${dw} }`, xw])
              };
              const Ww = ow.CSSStyleSheet.prototype.deleteRule;
              let Sw, Cw;
              ow.CSSStyleSheet.prototype.deleteRule = new Proxy(Ww, {
                apply: lx(((ww, dw, ow) => {
                  const [Ow] = ow, Ww = ww.apply(dw, ow);
                  Kw.onCssomSheetMutation(dw);
                  const {
                    id: Sw,
                    styleId: Cw
                  } = Xx(dw, sw, Kw.styleMirror);
                  return (Sw && -1 !== Sw || Cw && -1 !== Cw) && vw.queueMutation(dw, (() => xw({
                    id: Sw,
                    styleId: Cw,
                    removes: [{
                      index: Ow
                    }]
                  }))), Ww
                }), "host")
              }), ow.CSSStyleSheet.prototype.removeRule = function(ww) {
                return ow.CSSStyleSheet.prototype.deleteRule.apply(this, [ww])
              }, ow.CSSStyleSheet.prototype.replace && (Sw = ow.CSSStyleSheet.prototype.replace, ow.CSSStyleSheet.prototype.replace = new Proxy(Sw, {
                apply: lx(((ww, dw, ow) => {
                  const [Ow] = ow, Ww = ww.apply(dw, ow);
                  try {
                    const ww = null == Ww ? void 0 : Ww.then;
                    if (dw.ownerNode || !Ww || "function" != typeof ww) return Ww;
                    Kw.onCssomSheetMutation(dw);
                    const {
                      id: ow,
                      styleId: Sw
                    } = Xx(dw, sw, Kw.styleMirror);
                    if (!(ow && -1 !== ow || Sw && -1 !== Sw)) return Ww;
                    const Cw = vw.queuePendingMutation(dw, (() => xw({
                      id: ow,
                      styleId: Sw,
                      replace: Ow
                    })), (() => {
                      const ww = bd(dw);
                      null !== ww && xw({
                        id: ow,
                        styleId: Sw,
                        replace: ww
                      })
                    }));
                    try {
                      ww.call(Ww, (() => Cw(!0)), (() => Cw(!1)))
                    } catch (xw) {
                      Cw(!1)
                    }
                  } catch (xw) {}
                  return Ww
                }), "host")
              })), ow.CSSStyleSheet.prototype.replaceSync && (Cw = ow.CSSStyleSheet.prototype.replaceSync, ow.CSSStyleSheet.prototype.replaceSync = new Proxy(Cw, {
                apply: lx(((ww, dw, ow) => {
                  const [Ow] = ow, Ww = ww.apply(dw, ow);
                  Kw.onCssomSheetMutation(dw);
                  const {
                    id: Sw,
                    styleId: Cw
                  } = Xx(dw, sw, Kw.styleMirror);
                  return (Sw && -1 !== Sw || Cw && -1 !== Cw) && vw.queueMutation(dw, (() => xw({
                    id: Sw,
                    styleId: Cw,
                    replaceSync: Ow
                  }))), Ww
                }), "host")
              }));
              const Hw = {};
              ds("CSSGroupingRule") ? Hw.CSSGroupingRule = ow.CSSGroupingRule : (ds("CSSMediaRule") && (Hw.CSSMediaRule = ow.CSSMediaRule), ds("CSSConditionRule") && (Hw.CSSConditionRule = ow.CSSConditionRule), ds("CSSSupportsRule") && (Hw.CSSSupportsRule = ow.CSSSupportsRule));
              const bw = {};
              return Object.entries(Hw).forEach((ww => {
                let [dw, ow] = ww;
                bw[dw] = {
                  insertRule: ow.prototype.insertRule,
                  deleteRule: ow.prototype.deleteRule
                }, ow.prototype.insertRule = new Proxy(bw[dw].insertRule, {
                  apply: lx(((ww, dw, ow) => {
                    const [Ow] = ow, Ww = ww.apply(dw, ow);
                    Kw.onCssomSheetMutation(dw.parentStyleSheet);
                    const {
                      id: Sw,
                      styleId: Cw
                    } = Xx(dw.parentStyleSheet, sw, Kw.styleMirror);
                    if (dw.parentStyleSheet && (Sw && -1 !== Sw || Cw && -1 !== Cw)) {
                      const ww = [...Zx(dw), Ww];
                      vw.queueMutation(dw.parentStyleSheet, (() => xw({
                        id: Sw,
                        styleId: Cw,
                        adds: [{
                          rule: Ow,
                          index: ww
                        }]
                      })))
                    }
                    return Ww
                  }), "host")
                }), ow.prototype.deleteRule = new Proxy(bw[dw].deleteRule, {
                  apply: lx(((ww, dw, ow) => {
                    const [Ow] = ow, Ww = ww.apply(dw, ow);
                    Kw.onCssomSheetMutation(dw.parentStyleSheet);
                    const {
                      id: Sw,
                      styleId: Cw
                    } = Xx(dw.parentStyleSheet, sw, Kw.styleMirror);
                    if (dw.parentStyleSheet && (Sw && -1 !== Sw || Cw && -1 !== Cw)) {
                      const ww = [...Zx(dw), Ow];
                      vw.queueMutation(dw.parentStyleSheet, (() => xw({
                        id: Sw,
                        styleId: Cw,
                        removes: [{
                          index: ww
                        }]
                      })))
                    }
                    return Ww
                  }), "host")
                })
              })), lx((() => {
                ow.CSSStyleSheet.prototype.insertRule = Ow, ow.CSSStyleSheet.prototype.deleteRule = Ww, Sw && (ow.CSSStyleSheet.prototype.replace = Sw), Cw && (ow.CSSStyleSheet.prototype.replaceSync = Cw), Object.entries(Hw).forEach((ww => {
                  let [dw, xw] = ww;
                  xw.prototype.insertRule = bw[dw].insertRule, xw.prototype.deleteRule = bw[dw].deleteRule
                }))
              }))
            }(ww, {
              win: xw,
              mutationQueue: dw
            }))), Hw("adoptedStyleSheet", (() => Bx(ww, ww.doc))), Hw("styleDeclaration", (() => function(ww, dw) {
              let {
                styleDeclarationCb: xw,
                mirror: sw,
                ignoreCSSAttributes: Kw,
                stylesheetManager: ow
              } = ww, {
                win: vw,
                mutationQueue: Ow
              } = dw;
              const Ww = vw.CSSStyleDeclaration.prototype.setProperty;
              vw.CSSStyleDeclaration.prototype.setProperty = new Proxy(Ww, {
                apply: lx(((ww, dw, vw) => {
                  var Ww;
                  const [Sw, Cw, Hw] = vw, bw = ww.apply(dw, vw);
                  if (Kw.has(Sw)) return bw;
                  const mw = null === (Ww = dw.parentRule) || void 0 === Ww ? void 0 : Ww.parentStyleSheet;
                  ow.onCssomSheetMutation(mw);
                  const {
                    id: Dw,
                    styleId: Yw
                  } = Xx(mw, sw, ow.styleMirror);
                  if (Dw && -1 !== Dw || Yw && -1 !== Yw) {
                    const ww = Zx(dw.parentRule);
                    Ow.queueMutation(mw, (() => xw({
                      id: Dw,
                      styleId: Yw,
                      set: {
                        property: Sw,
                        value: Cw,
                        priority: Hw
                      },
                      index: ww
                    })))
                  }
                  return bw
                }), "host")
              });
              const Sw = vw.CSSStyleDeclaration.prototype.removeProperty;
              return vw.CSSStyleDeclaration.prototype.removeProperty = new Proxy(Sw, {
                apply: lx(((ww, dw, vw) => {
                  var Ww;
                  const [Sw] = vw, Cw = ww.apply(dw, vw);
                  if (Kw.has(Sw)) return Cw;
                  const Hw = null === (Ww = dw.parentRule) || void 0 === Ww ? void 0 : Ww.parentStyleSheet;
                  ow.onCssomSheetMutation(Hw);
                  const {
                    id: bw,
                    styleId: mw
                  } = Xx(Hw, sw, ow.styleMirror);
                  if (bw && -1 !== bw || mw && -1 !== mw) {
                    const ww = Zx(dw.parentRule);
                    Ow.queueMutation(Hw, (() => xw({
                      id: bw,
                      styleId: mw,
                      remove: {
                        property: Sw
                      },
                      index: ww
                    })))
                  }
                  return Cw
                }), "host")
              }), lx((() => {
                vw.CSSStyleDeclaration.prototype.setProperty = Ww, vw.CSSStyleDeclaration.prototype.removeProperty = Sw
              }))
            }(ww, {
              win: xw,
              mutationQueue: dw
            }))), ww.collectFonts && Hw("font", (() => function(ww) {
              let {
                fontCb: dw,
                doc: xw
              } = ww;
              const sw = xw.defaultView;
              if (!sw) return () => {};
              const Kw = [],
                ow = new WeakMap,
                vw = sw.FontFace;
              sw.FontFace = function(ww, dw, xw) {
                const sw = new vw(ww, dw, xw);
                return ow.set(sw, {
                  family: ww,
                  buffer: "string" != typeof dw,
                  descriptors: xw,
                  fontSource: "string" == typeof dw ? dw : JSON.stringify(Array.from(new Uint8Array(dw)))
                }), sw
              };
              const Ow = Jw(xw.fonts, "add", (function(ww) {
                return function(xw) {
                  return setTimeout(lx((() => {
                    const ww = ow.get(xw);
                    ww && (dw(ww), ow.delete(xw))
                  })), 0), ww.apply(this, [xw])
                }
              }));
              return Kw.push((() => {
                sw.FontFace = vw
              })), Kw.push(Ow), lx((() => {
                Kw.forEach((ww => ww()))
              }))
            }(ww)))
          }
          Hw("selection", (() => function(ww) {
            const {
              doc: dw,
              mirror: xw,
              blockClass: sw,
              blockSelector: Kw,
              selectionCb: ow
            } = ww;
            let vw = !0;
            const Ow = lx((() => {
              const ww = dw.getSelection();
              if (!ww || vw && (null == ww ? void 0 : ww.isCollapsed)) return;
              vw = ww.isCollapsed || !1;
              const Ow = [],
                Ww = ww.rangeCount || 0;
              for (let dw = 0; Ww > dw; dw++) {
                const {
                  startContainer: ow,
                  startOffset: vw,
                  endContainer: Ww,
                  endOffset: Sw
                } = ww.getRangeAt(dw);
                Ix(ow, sw, Kw, !0) || Ix(Ww, sw, Kw, !0) || Ow.push({
                  start: xw.getId(ow),
                  startOffset: vw,
                  end: xw.getId(Ww),
                  endOffset: Sw
                })
              }
              ow({
                Fb: Ow
              })
            }));
            return Ow(), Wx("selectionchange", Ow)
          }(ww))), Hw("customElement", (() => function(ww) {
            let {
              doc: dw,
              customElementCb: xw
            } = ww;
            const sw = dw.defaultView;
            return sw && sw.customElements ? Jw(sw.customElements, "define", (function(ww) {
              return function(dw, sw, Kw) {
                try {
                  xw({
                    define: {
                      name: dw
                    }
                  })
                } catch (ww) {
                  console.warn(`Custom element callback failed for ${dw}`)
                }
                return ww.apply(this, [dw, sw, Kw])
              }
            })) : () => {}
          }(ww)));
          for (const dw of ww.plugins) Hw(`plugin:${dw.name}`, (() => dw.observer(dw.callback, xw, dw.options)))
        } catch (ww) {
          try {
            Ow()
          } catch (ww) {}
          throw ww
        }
        return Ow
      }

      function ws(ww) {
        return void 0 !== window[ww]
      }

      function ds(ww) {
        return Boolean(void 0 !== window[ww] && window[ww].prototype && "insertRule" in window[ww].prototype && "deleteRule" in window[ww].prototype)
      }
      var xs = class {
          constructor(ww) {
            od(this, "generateIdFn", void 0), od(this, "iframeRemoteIdToLocalIdMap", new WeakMap), od(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = ww
          }
          getId(ww, dw, xw, sw) {
            if (0 > dw) return dw;
            const Kw = xw || this.getRemoteIdToLocalIdMap(ww),
              ow = sw || this.getLocalIdToRemoteIdMap(ww);
            let vw = Kw.get(dw);
            return void 0 === vw && (vw = this.generateIdFn(), Kw.set(dw, vw), ow.set(vw, dw)), vw
          }
          getIds(ww, dw) {
            const xw = this.getRemoteIdToLocalIdMap(ww),
              sw = this.getLocalIdToRemoteIdMap(ww);
            return dw.map((dw => this.getId(ww, dw, xw, sw)))
          }
          getRemoteId(ww, dw, xw) {
            var sw;
            return "number" != typeof dw || 0 > dw ? dw : null !== (sw = (xw || this.getLocalIdToRemoteIdMap(ww)).get(dw)) && void 0 !== sw ? sw : -1
          }
          getRemoteIds(ww, dw) {
            const xw = this.getLocalIdToRemoteIdMap(ww);
            return dw.map((dw => this.getRemoteId(ww, dw, xw)))
          }
          reset(ww) {
            if (!ww) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(ww), this.iframeLocalIdToRemoteIdMap.delete(ww)
          }
          getRemoteIdToLocalIdMap(ww) {
            let dw = this.iframeRemoteIdToLocalIdMap.get(ww);
            return dw || (dw = new Map, this.iframeRemoteIdToLocalIdMap.set(ww, dw)), dw
          }
          getLocalIdToRemoteIdMap(ww) {
            let dw = this.iframeLocalIdToRemoteIdMap.get(ww);
            return dw || (dw = new Map, this.iframeLocalIdToRemoteIdMap.set(ww, dw)), dw
          }
        },
        ss = class {
          constructor(ww) {
            od(this, "iframes", new WeakMap), od(this, "crossOriginIframeMap", new WeakMap), od(this, "crossOriginIframeMirror", new xs(rd)), od(this, "crossOriginIframeStyleMirror", void 0), od(this, "crossOriginIframeRootIdMap", new WeakMap), od(this, "mirror", void 0), od(this, "mutationCb", void 0), od(this, "wrappedEmit", void 0), od(this, "loadListener", void 0), od(this, "pageHideListener", void 0), od(this, "stylesheetManager", void 0), od(this, "recordCrossOriginIframes", void 0), od(this, "messageHandler", void 0), od(this, "nestedIframeListeners", new Map), od(this, "attachedWindows", new WeakMap), od(this, "attachedDocuments", new WeakMap), od(this, "attachedIframes", new Map), od(this, "loadListenerDisposers", new WeakMap), od(this, "iframeElementsById", new Map), od(this, "pageHideHandlers", new WeakMap), this.mutationCb = ww.mutationCb, this.wrappedEmit = ww.wrappedEmit, this.stylesheetManager = ww.stylesheetManager, this.recordCrossOriginIframes = ww.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new xs(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = ww.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(ww) {
            this.iframes.set(ww, !0), ww.contentWindow && this.crossOriginIframeMap.set(ww.contentWindow, ww)
          }
          registerLoadListenerDisposer(ww, dw) {
            let xw = this.loadListenerDisposers.get(ww);
            xw || (xw = new Set, this.loadListenerDisposers.set(ww, xw)), xw.add(dw);
            const sw = this.mirror.getId(ww); - 1 !== sw && this.iframeElementsById.set(sw, ww)
          }
          getIframeElementById(ww) {
            var dw, xw, sw;
            return null !== (dw = null !== (xw = null === (sw = this.attachedIframes.get(ww)) || void 0 === sw ? void 0 : sw.element) && void 0 !== xw ? xw : this.iframeElementsById.get(ww)) && void 0 !== dw ? dw : null
          }
          forgetIframeId(ww) {
            this.attachedIframes.delete(ww), this.iframeElementsById.delete(ww)
          }
          disposeLoadListeners(ww) {
            const dw = this.loadListenerDisposers.get(ww);
            dw && (dw.forEach((ww => Cx(ww))), this.loadListenerDisposers.delete(ww))
          }
          removePageHideListener(ww) {
            const dw = this.pageHideHandlers.get(ww);
            dw && (dw.forEach((ww => {
              let {
                win: dw,
                handler: xw
              } = ww;
              Sx(dw, "pagehide", xw)
            })), this.pageHideHandlers.delete(ww))
          }
          addLoadListener(ww) {
            this.loadListener = ww
          }
          addPageHideListener(ww) {
            this.pageHideListener = ww
          }
          removeLoadListener() {
            this.loadListener = void 0
          }
          trackIframeContent(ww, dw) {
            const xw = this.mirror.getId(ww);
            return this.attachedIframes.set(xw, {
              element: ww,
              content: dw
            }), xw
          }
          attachIframe(ww, dw) {
            var xw;
            const sw = this.trackIframeContent(ww, dw);
            if (ww.contentDocument) {
              let dw = this.attachedDocuments.get(ww);
              dw || (dw = new Set, this.attachedDocuments.set(ww, dw)), dw.add(ww.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: sw,
                nextId: null,
                node: dw
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const Kw = ww.contentWindow;
            if (this.recordCrossOriginIframes && Kw && !this.nestedIframeListeners.has(Kw)) {
              const dw = this.handleMessage.bind(this);
              Cx((() => {
                Kw.addEventListener("message", dw), this.nestedIframeListeners.set(Kw, dw);
                let xw = this.attachedWindows.get(ww);
                xw || (xw = new Set, this.attachedWindows.set(ww, xw)), xw.add(Kw)
              }))
            }
            Cx((() => {
              const dw = ww.contentWindow;
              if (!dw) return;
              let xw = this.pageHideHandlers.get(ww);
              if (xw)
                for (const ww of xw)
                  if (ww.win === dw) return;
              const sw = () => {
                var dw;
                null === (dw = this.pageHideListener) || void 0 === dw || dw.call(this, ww), ww.contentDocument && this.mirror.removeNodeFromMap(ww.contentDocument)
              };
              dw.addEventListener("pagehide", sw), xw || (xw = new Set, this.pageHideHandlers.set(ww, xw)), xw.add({
                win: dw,
                handler: sw
              })
            })), null === (xw = this.loadListener) || void 0 === xw || xw.call(this, ww), ww.contentDocument && ww.contentDocument.adoptedStyleSheets && ww.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(ww.contentDocument.adoptedStyleSheets, this.mirror.getId(ww.contentDocument))
          }
          handleMessage(ww) {
            const dw = ww;
            if ("rrweb" !== dw.data.type || dw.origin !== dw.data.origin) return;
            if (!ww.source) return;
            const xw = this.crossOriginIframeMap.get(ww.source);
            if (!xw) return;
            const sw = this.transformCrossOriginEvent(xw, dw.data.event);
            sw && this.wrappedEmit(sw, dw.data.isCheckout)
          }
          transformCrossOriginEvent(ww, dw) {
            switch (dw.type) {
              case Ow.FullSnapshot: {
                this.crossOriginIframeMirror.reset(ww), this.crossOriginIframeStyleMirror.reset(ww), this.replaceIdOnNode(dw.data.node, ww);
                const xw = dw.data.node.id;
                return this.crossOriginIframeRootIdMap.set(ww, xw), this.patchRootIdOnNode(dw.data.node, xw), this.trackIframeContent(ww, dw.data.node), {
                  timestamp: dw.timestamp,
                  type: Ow.IncrementalSnapshot,
                  data: {
                    source: Ww.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(ww),
                      nextId: null,
                      node: dw.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case Ow.Meta:
              case Ow.Load:
              case Ow.DomContentLoaded:
                return !1;
              case Ow.Plugin:
                return dw;
              case Ow.Custom:
                return this.replaceIds(dw.data.payload, ww, ["id", "parentId", "previousId", "nextId"]), dw;
              case Ow.IncrementalSnapshot:
                switch (dw.data.source) {
                  case Ww.Mutation:
                    return dw.data.adds.forEach((dw => {
                      this.replaceIds(dw, ww, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(dw.node, ww);
                      const xw = this.crossOriginIframeRootIdMap.get(ww);
                      xw && this.patchRootIdOnNode(dw.node, xw)
                    })), dw.data.removes.forEach((dw => {
                      this.replaceIds(dw, ww, ["parentId", "id"])
                    })), dw.data.attributes.forEach((dw => {
                      this.replaceIds(dw, ww, ["id"])
                    })), dw.data.texts.forEach((dw => {
                      this.replaceIds(dw, ww, ["id"])
                    })), dw;
                  case Ww.Drag:
                  case Ww.TouchMove:
                  case Ww.MouseMove:
                    return dw.data.positions.forEach((dw => {
                      this.replaceIds(dw, ww, ["id"])
                    })), dw;
                  case Ww.ViewportResize:
                    return !1;
                  case Ww.MediaInteraction:
                  case Ww.MouseInteraction:
                  case Ww.Scroll:
                  case Ww.CanvasMutation:
                  case Ww.Input:
                    return this.replaceIds(dw.data, ww, ["id"]), dw;
                  case Ww.StyleSheetRule:
                  case Ww.StyleDeclaration:
                    return this.replaceIds(dw.data, ww, ["id"]), this.replaceStyleIds(dw.data, ww, ["styleId"]), dw;
                  case Ww.Font:
                    return dw;
                  case Ww.Selection:
                    return dw.data.Fb.forEach((dw => {
                      this.replaceIds(dw, ww, ["start", "end"])
                    })), dw;
                  case Ww.AdoptedStyleSheet:
                    var xw;
                    return this.replaceIds(dw.data, ww, ["id"]), this.replaceStyleIds(dw.data, ww, ["styleIds"]), null === (xw = dw.data.styles) || void 0 === xw || xw.forEach((dw => {
                      this.replaceStyleIds(dw, ww, ["styleId"])
                    })), dw
                }
            }
            return !1
          }
          replace(ww, dw, xw, sw) {
            for (const Kw of sw)(Array.isArray(dw[Kw]) || "number" == typeof dw[Kw]) && (dw[Kw] = Array.isArray(dw[Kw]) ? ww.getIds(xw, dw[Kw]) : ww.getId(xw, dw[Kw]));
            return dw
          }
          replaceIds(ww, dw, xw) {
            return this.replace(this.crossOriginIframeMirror, ww, dw, xw)
          }
          replaceStyleIds(ww, dw, xw) {
            return this.replace(this.crossOriginIframeStyleMirror, ww, dw, xw)
          }
          replaceIdOnNode(ww, dw) {
            this.replaceIds(ww, dw, ["id", "rootId"]), "childNodes" in ww && ww.childNodes.forEach((ww => {
              this.replaceIdOnNode(ww, dw)
            }))
          }
          patchRootIdOnNode(ww, dw) {
            ww.type === mw.Document || ww.rootId || (ww.rootId = dw), "childNodes" in ww && ww.childNodes.forEach((ww => {
              this.patchRootIdOnNode(ww, dw)
            }))
          }
          removeIframeById(ww) {
            const dw = this.attachedIframes.get(ww),
              xw = (null == dw ? void 0 : dw.element) || this.iframeElementsById.get(ww) || this.mirror.getNode(ww);
            if (this.iframeElementsById.delete(ww), xw) {
              const ww = xw.contentWindow,
                dw = this.attachedWindows.get(xw);
              dw && (dw.forEach((ww => {
                const dw = this.nestedIframeListeners.get(ww);
                dw && (Sx(ww, "message", dw), this.nestedIframeListeners.delete(ww)), this.crossOriginIframeMap.delete(ww)
              })), this.attachedWindows.delete(xw)), ww && this.nestedIframeListeners.has(ww) && (Sx(ww, "message", this.nestedIframeListeners.get(ww)), this.nestedIframeListeners.delete(ww)), ww && this.crossOriginIframeMap.delete(ww), this.iframes.delete(xw), this.disposeLoadListeners(xw), this.removePageHideListener(xw);
              const sw = this.attachedDocuments.get(xw);
              sw && (sw.forEach((ww => {
                Cx((() => this.mirror.removeNodeFromMap(ww)))
              })), Cx((() => ex(xw, sw))), this.attachedDocuments.delete(xw))
            }
            dw && this.attachedIframes.delete(ww)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const ww = [];
            this.attachedIframes.forEach(((dw, xw) => {
              this.mirror.has(xw) || ww.push(xw)
            })), ww.forEach((ww => this.removeIframeById(ww)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((ww, dw) => {
              let {
                content: xw
              } = ww;
              this.mirror.has(dw) ? this.mutationCb({
                adds: [{
                  parentId: dw,
                  nextId: null,
                  node: xw
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(dw)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && Sx(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((ww, dw) => {
              Sx(dw, "message", ww)
            })), this.nestedIframeListeners.clear();
            const ww = new Set;
            this.iframeElementsById.forEach((dw => ww.add(dw))), this.attachedIframes.forEach((dw => {
              let {
                element: xw
              } = dw;
              return ww.add(xw)
            })), ww.forEach((ww => {
              this.disposeLoadListeners(ww), this.removePageHideListener(ww)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        Ks = class {
          constructor(ww) {
            od(this, "shadowDoms", new WeakSet), od(this, "mutationCb", void 0), od(this, "scrollCb", void 0), od(this, "bypassOptions", void 0), od(this, "mirror", void 0), od(this, "restoreHandlers", []), this.mutationCb = ww.mutationCb, this.scrollCb = ww.scrollCb, this.bypassOptions = ww.bypassOptions, this.mirror = ww.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(ww, dw) {
            var xw, Kw;
            if (!Wd(ww)) return;
            if (this.shadowDoms.has(ww)) return;
            this.shadowDoms.add(ww);
            const ow = null !== (xw = null === (Kw = pw.host(ww)) || void 0 === Kw ? void 0 : Kw.ownerDocument) && void 0 !== xw ? xw : dw,
              {
                observer: vw,
                buffer: Ow
              } = Rx(sw(sw({}, this.bypassOptions), {}, {
                doc: ow,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), ww);
            this.restoreHandlers.push({
              doc: ow,
              handler() {
                vw.disconnect(), Ow.destroy(), Ow.releaseCanvasManager();
                const ww = kx.indexOf(Ow); - 1 !== ww && kx.splice(ww, 1)
              }
            }), this.restoreHandlers.push({
              doc: ow,
              handler: zx(sw(sw({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: ww,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              ww.adoptedStyleSheets && ww.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(ww.adoptedStyleSheets, this.mirror.getId(pw.host(ww))), this.restoreHandlers.push({
                doc: ow,
                handler: Bx({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, ww)
              })
            }), 0)
          }
          observeAttachShadow(ww) {
            Cx((() => {
              const dw = ww.contentWindow,
                xw = ww.contentDocument;
              dw && xw && this.patchAttachShadow(dw.Element, xw)
            }))
          }
          patchAttachShadow(ww, dw) {
            const xw = this;
            this.restoreHandlers.push({
              doc: dw,
              handler: Jw(ww.prototype, "attachShadow", (function(ww) {
                return function(sw) {
                  const Kw = ww.call(this, sw),
                    ow = pw.shadowRoot(this);
                  return ow && Ux(this) && xw.addShadowRoot(ow, dw), Kw
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((ww => {
              let {
                handler: dw
              } = ww;
              try {
                dw()
              } catch (dw) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(ww) {
            const dw = [];
            for (const xw of this.restoreHandlers)
              if (xw.doc === ww) try {
                xw.handler()
              } catch (ww) {} else dw.push(xw);
            this.restoreHandlers = dw
          }
        },
        os = "skip-frame";

      function vs(ww) {
        if ("object" != typeof ww || null === ww) return !1;
        const {
          x: dw,
          y: xw,
          width: sw,
          height: Kw
        } = ww;
        return Number.isFinite(dw) && Number.isFinite(xw) && Number.isFinite(sw) && Number.isFinite(Kw) && sw >= 0 && Kw >= 0
      }
      for (var Os = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Ws = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), Ss = 0; 64 > Ss; Ss++) Ws[Os.charCodeAt(Ss)] = Ss;
      var Cs = function(ww) {
          var dw, xw = new Uint8Array(ww),
            sw = xw.length,
            Kw = "";
          for (dw = 0; sw > dw; dw += 3) Kw += Os[xw[dw] >> 2], Kw += Os[(3 & xw[dw]) << 4 | xw[dw + 1] >> 4], Kw += Os[(15 & xw[dw + 1]) << 2 | xw[dw + 2] >> 6], Kw += Os[63 & xw[dw + 2]];
          return sw % 3 == 2 ? Kw = Kw.substring(0, Kw.length - 1) + "=" : sw % 3 == 1 && (Kw = Kw.substring(0, Kw.length - 2) + "=="), Kw
        },
        Hs = !1,
        bs = new Map,
        ms = (ww, dw, xw) => {
          if (!ww || !ts(ww, dw) && "object" != typeof ww) return;
          const sw = function(ww, dw) {
            let xw = bs.get(ww);
            return xw || (xw = new Map, bs.set(ww, xw)), xw.has(dw) || xw.set(dw, []), xw.get(dw)
          }(xw, ww.constructor.name);
          let Kw = sw.indexOf(ww);
          return -1 === Kw && (Kw = sw.length, sw.push(ww)), Kw
        };

      function Ds(ww, dw, xw, sw) {
        if (ww instanceof Array) return ww.map((ww => Ds(ww, dw, xw, sw)));
        if (null === ww) return ww;
        if (ww instanceof Float32Array || ww instanceof Float64Array || ww instanceof Int32Array || ww instanceof Uint32Array || ww instanceof Uint8Array || ww instanceof Uint16Array || ww instanceof Int16Array || ww instanceof Int8Array || ww instanceof Uint8ClampedArray) return {
          rr_type: ww.constructor.name,
          args: [Object.values(ww)]
        };
        if (ww instanceof ArrayBuffer) return {
          rr_type: ww.constructor.name,
          base64: Cs(ww)
        };
        if (ww instanceof DataView) return {
          rr_type: ww.constructor.name,
          args: [Ds(ww.buffer, dw, xw, sw), ww.byteOffset, ww.byteLength]
        };
        if (ww instanceof HTMLImageElement) {
          const dw = ww.constructor.name,
            {
              src: xw
            } = ww;
          return {
            rr_type: dw,
            src: xw
          }
        }
        if (ww instanceof HTMLCanvasElement) {
          const dw = "HTMLImageElement";
          let xw;
          try {
            xw = ww.toDataURL(sw.type, sw.quality)
          } catch (ww) {
            throw function(ww) {
              "SecurityError" === (null == ww ? void 0 : ww.name) ? Hs || (Hs = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", ww)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", ww)
            }(ww), ww
          }
          return {
            rr_type: dw,
            src: xw
          }
        }
        return ww instanceof ImageData ? {
          rr_type: ww.constructor.name,
          args: [Ds(ww.data, dw, xw, sw), ww.width, ww.height]
        } : ts(ww, dw) || "object" == typeof ww ? {
          rr_type: ww.constructor.name,
          index: ms(ww, dw, xw)
        } : ww
      }
      var Ys = (ww, dw, xw, sw) => ww.map((ww => Ds(ww, dw, xw, sw))),
        ts = (ww, dw) => {
          const xw = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((ww => "function" == typeof dw[ww]));
          return Boolean(xw.find((xw => ww instanceof dw[xw])))
        },
        cs = ["webgl", "webgl2"];

      function Ms(ww) {
        return "nodeType" in ww
      }

      function ns(ww, dw, xw, Kw) {
        const ow = [];
        try {
          if (Kw) {
            const Kw = function(ww, dw, xw) {
              const Kw = ww.GPUCanvasContext;
              if ((null == Kw ? void 0 : Kw.prototype) && "function" == typeof Kw.prototype.configure) return Jw(Kw.prototype, "configure", (function(Kw) {
                return function(ow) {
                  const vw = function(ww) {
                    const {
                      canvas: dw
                    } = ww;
                    return dw && "object" == typeof dw ? dw : null
                  }(this);
                  if (!vw || Ms(vw) && Ix(vw, dw, xw, !0)) return Kw.call(this, ow);
                  Ms(vw) && !("__context" in vw) && (vw.__context = "webgpu");
                  const Ow = function(ww) {
                    const dw = ww.GPUTextureUsage;
                    return dw ? dw.COPY_SRC | dw.RENDER_ATTACHMENT : null
                  }(ww);
                  return Kw.call(this, null !== Ow && ow ? sw(sw({}, ow), {}, {
                    usage: "number" == typeof ow.usage ? ow.usage | Ow : Ow
                  }) : ow)
                }
              }))
            }(ww, dw, xw);
            Kw && ow.push(Kw)
          }
          const vw = Jw(ww.HTMLCanvasElement.prototype, "getContext", (function(ww) {
            return function(sw) {
              const ow = function(ww) {
                return "experimental-webgl" === ww ? "webgl" : ww
              }(sw);
              for (var vw = arguments.length, Ow = new Array(vw > 1 ? vw - 1 : 0), Ww = 1; Ww < vw; Ww++) Ow[Ww - 1] = arguments[Ww];
              if (!Ix(this, dw, xw, !0) && ("__context" in this || (this.__context = ow), Kw && cs.includes(ow)))
                if (Ow[0] && "object" == typeof Ow[0]) {
                  const ww = Ow[0];
                  ww.preserveDrawingBuffer || (ww.preserveDrawingBuffer = !0)
                } else Ow.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return ww.apply(this, [sw, ...Ow])
            }
          }));
          ow.push(vw)
        } catch (ww) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          ow.forEach((ww => ww()))
        }
      }

      function Vs(ww, dw, xw, sw, Kw, ow, vw) {
        const Ow = [],
          Ww = Object.getOwnPropertyNames(ww);
        for (const Sw of Ww)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(Sw)) try {
            if ("function" != typeof ww[Sw]) continue;
            const Ww = Jw(ww, Sw, (function(ww) {
              return function() {
                for (var Ow = arguments.length, Ww = new Array(Ow), Cw = 0; Cw < Ow; Cw++) Ww[Cw] = arguments[Cw];
                const Hw = ww.apply(this, Ww);
                if (ms(Hw, ow, this), this.canvas && "tagName" in this.canvas && !Ix(this.canvas, sw, Kw, !0)) {
                  let sw;
                  try {
                    sw = Ys(Ww, ow, this, vw)
                  } catch (ww) {}
                  sw && xw(this.canvas, {
                    type: dw,
                    property: Sw,
                    args: sw
                  })
                }
                return Hw
              }
            }));
            Ow.push(Ww)
          } catch (ow) {
            const vw = Yx(ww, Sw, {
              set(ww) {
                this.canvas && "tagName" in this.canvas && !Ix(this.canvas, sw, Kw, !0) && xw(this.canvas, {
                  type: dw,
                  property: Sw,
                  args: [ww],
                  setter: !0
                })
              }
            });
            Ow.push(vw)
          }
        return Ow
      }
      var Is = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        Ns = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", Is], {
          type: "text/javascript;charset=utf-8"
        });

      function Ps(ww) {
        let dw;
        try {
          if (dw = Ns && (self.URL || self.webkitURL).createObjectURL(Ns), !dw) throw "";
          const xw = new Worker(dw, {
            name: null == ww ? void 0 : ww.name
          });
          return xw.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(dw)
          })), xw
        } catch (dw) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(Is), {
            name: null == ww ? void 0 : ww.name
          })
        }
      }
      var ys = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function Es(ww) {
        for (var dw = arguments.length, xw = new Array(dw > 1 ? dw - 1 : 0), sw = 1; sw < dw; sw++) xw[sw - 1] = arguments[sw];
        console.warn(`[replay] canvas capture: ${ww}`, ...xw)
      }
      var fs, ps, Ts, Us = class {
          onFullSnapshot() {
            var ww;
            null === (ww = this.resetFrameDedup) || void 0 === ww || ww.call(this)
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
          constructor(ww) {
            od(this, "pendingCanvasMutations", new Map), od(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), od(this, "mirror", void 0), od(this, "mutationCb", void 0), od(this, "resetObservers", void 0), od(this, "frozen", !1), od(this, "locked", !1), od(this, "rafIdTimestamp", null), od(this, "rafIdFlush", null), od(this, "refCount", 0), od(this, "torndown", !1), od(this, "resetFrameDedup", null), od(this, "processMutation", ((ww, dw) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(ww) || this.pendingCanvasMutations.set(ww, []), this.pendingCanvasMutations.get(ww).push(dw)
            }));
            const {
              sampling: dw = "all",
              win: xw,
              blockClass: sw,
              blockSelector: Kw,
              recordCanvas: ow,
              dataURLOptions: vw,
              resolutionScale: Ow,
              canvasMasking: Ww
            } = ww;
            this.mutationCb = ww.mutationCb, this.mirror = ww.mirror, ow && "all" === dw && this.initCanvasMutationObserver(xw, sw, Kw, vw), ow && "number" == typeof dw && this.initCanvasFPSObserver(dw, xw, sw, Kw, {
              dataURLOptions: vw,
              resolutionScale: Ow,
              canvasMasking: Ww
            })
          }
          initCanvasFPSObserver(ww, dw, xw, sw, Kw) {
            var vw = this;
            if (!("OffscreenCanvas" in dw)) return void Es("disabled because this browser does not support OffscreenCanvas");
            const Ow = "number" == typeof Kw.resolutionScale && Number.isFinite(Kw.resolutionScale) ? Math.min(1, Math.max(.1, Kw.resolutionScale)) : 1,
              Ww = ns(dw, xw, sw, !0),
              Sw = new Map;
            let Cw;
            try {
              Cw = new Ps
            } catch (ww) {
              return Es(`disabled because the encode worker did not start. ${ys}`, ww), void Ww()
            }
            let bw = !1;
            Cw.onerror = ww => {
              var dw;
              bw = !0, Es(`stopped because the encode worker failed. ${ys}`, ww), cancelAnimationFrame(tw), null === (dw = Cw.terminate) || void 0 === dw || dw.call(Cw), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              Cw.postMessage({
                resetFrameDedup: !0
              })
            }, Cw.onmessage = ww => {
              const {
                id: dw
              } = ww.data;
              if (Sw.set(dw, !1), !("base64" in ww.data)) return;
              const {
                base64: xw,
                type: sw,
                displayWidth: Kw,
                displayHeight: ow
              } = ww.data;
              this.mutationCb({
                id: dw,
                type: Hw["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, Kw, ow]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: xw
                      }],
                      type: sw
                    }]
                  }, 0, 0, Kw, ow]
                }],
                displayWidth: Kw,
                displayHeight: ow
              })
            };
            let mw = !1,
              Dw = !1;
            const Yw = 1e3 / ww;
            let tw, Mw = 0;
            const nw = ww => {
              var Ww;
              bw || (Mw && Yw > ww - Mw || (Mw = ww, (() => {
                const ww = [],
                  Kw = dw => {
                    try {
                      dw.querySelectorAll("canvas").forEach((dw => {
                        Ix(dw, xw, sw, !0) || ww.push(dw)
                      })), dw.querySelectorAll("*").forEach((ww => {
                        ww.shadowRoot && Kw(ww.shadowRoot)
                      }))
                    } catch (ww) {}
                  };
                return Kw(dw.document), ww
              })().forEach((Ww = ow((function*(ww) {
                const dw = vw.mirror.getId(ww);
                if (-1 !== dw && !Sw.get(dw) && 0 !== ww.width && 0 !== ww.height) {
                  Sw.set(dw, !0);
                  try {
                    if (["webgl", "webgl2"].includes(ww.__context)) {
                      var xw, sw;
                      const Kw = ww.getContext(ww.__context);
                      if (null == Kw || null === (xw = Kw.isContextLost) || void 0 === xw ? void 0 : xw.call(Kw)) return void Sw.set(dw, !1);
                      !1 === (null == Kw || null === (sw = Kw.getContextAttributes()) || void 0 === sw ? void 0 : sw.preserveDrawingBuffer) && Kw.clear(Kw.COLOR_BUFFER_BIT)
                    }
                    const ow = ww.clientWidth || ww.width,
                      vw = ww.clientHeight || ww.height,
                      Ww = Math.max(1, Math.round(ow * Ow)),
                      Hw = Math.max(1, Math.round(vw * Ow)),
                      bw = function(ww, dw, xw, sw, Kw, ow) {
                        if (!ww || "function" != typeof ww.regionsFn) return;
                        let vw;
                        try {
                          vw = ww.regionsFn(dw)
                        } catch (ww) {
                          return os
                        }
                        if (void 0 === vw) return;
                        if (!Array.isArray(vw) || !vw.every(vs)) return os;
                        const Ow = xw / Kw,
                          Ww = sw / ow;
                        return vw.filter((ww => ww.width > 0 && ww.height > 0)).map((ww => {
                          const dw = Math.floor(ww.x * Ow),
                            xw = Math.floor(ww.y * Ww);
                          return {
                            x: dw,
                            y: xw,
                            width: Math.ceil((ww.x + ww.width) * Ow) - dw,
                            height: Math.ceil((ww.y + ww.height) * Ww) - xw
                          }
                        }))
                      }(Kw.canvasMasking, ww, Ww, Hw, ow, vw);
                    if ("skip-frame" === bw) return mw || (mw = !0, Es("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void Sw.set(dw, !1);
                    const Dw = yield createImageBitmap(ww, 1 > Ow ? {
                      resizeWidth: Ww,
                      resizeHeight: Hw,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: Ww,
                      resizeHeight: Hw
                    });
                    Cw.postMessage({
                      id: dw,
                      bitmap: Dw,
                      width: Ww,
                      height: Hw,
                      displayWidth: ow,
                      displayHeight: vw,
                      dataURLOptions: Kw.dataURLOptions,
                      maskRegions: bw
                    }, [Dw])
                  } catch (ww) {
                    Dw || (Dw = !0, Es("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", ww)), Sw.set(dw, !1)
                  }
                }
              })), function(ww) {
                return Ww.apply(this, arguments)
              }))), tw = requestAnimationFrame(nw))
            };
            tw = requestAnimationFrame(nw), this.resetObservers = () => {
              var ww;
              Ww(), cancelAnimationFrame(tw), null === (ww = Cw.terminate) || void 0 === ww || ww.call(Cw), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(ww, dw, xw, sw) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const Kw = ns(ww, dw, xw, !1),
              ow = function(ww, dw, xw, sw, Kw) {
                const ow = [],
                  vw = Object.getOwnPropertyNames(dw.CanvasRenderingContext2D.prototype);
                for (const Ow of vw) try {
                  if ("function" != typeof dw.CanvasRenderingContext2D.prototype[Ow]) continue;
                  const vw = Jw(dw.CanvasRenderingContext2D.prototype, Ow, (function(ow) {
                    return function() {
                      for (var vw = arguments.length, Ww = new Array(vw), Sw = 0; Sw < vw; Sw++) Ww[Sw] = arguments[Sw];
                      return Ix(this.canvas, xw, sw, !0) || setTimeout((() => {
                        let xw;
                        try {
                          xw = Ys(Ww, dw, this, Kw)
                        } catch (ww) {
                          return
                        }
                        ww(this.canvas, {
                          type: Hw["2D"],
                          property: Ow,
                          args: xw
                        })
                      }), 0), ow.apply(this, Ww)
                    }
                  }));
                  ow.push(vw)
                } catch (Kw) {
                  const vw = Yx(dw.CanvasRenderingContext2D.prototype, Ow, {
                    set(dw) {
                      Ix(this.canvas, xw, sw, !0) || ww(this.canvas, {
                        type: Hw["2D"],
                        property: Ow,
                        args: [dw],
                        setter: !0
                      })
                    }
                  });
                  ow.push(vw)
                }
                return () => {
                  ow.forEach((ww => ww()))
                }
              }(this.processMutation.bind(this), ww, dw, xw, sw),
              vw = function(ww, dw, xw, sw, Kw) {
                const ow = [];
                return void 0 !== dw.WebGLRenderingContext && ow.push(...Vs(dw.WebGLRenderingContext.prototype, Hw.WebGL, ww, xw, sw, dw, Kw)), void 0 !== dw.WebGL2RenderingContext && ow.push(...Vs(dw.WebGL2RenderingContext.prototype, Hw.WebGL2, ww, xw, sw, dw, Kw)), () => {
                  ow.forEach((ww => ww()))
                }
              }(this.processMutation.bind(this), ww, dw, xw, sw);
            this.resetObservers = () => {
              Kw(), ow(), vw()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const ww = dw => {
              this.rafStamps.latestId = dw, this.rafIdTimestamp = requestAnimationFrame(ww)
            };
            this.rafIdTimestamp = requestAnimationFrame(ww)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((ww, dw) => {
              const xw = this.mirror.getId(dw);
              this.flushPendingCanvasMutationFor(dw, xw)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(ww, dw) {
            if (this.frozen || this.locked) return;
            const xw = this.pendingCanvasMutations.get(ww);
            if (!xw || -1 === dw) return;
            const sw = xw.map((ww => function(ww, dw) {
                if (null == ww) return {};
                var xw, sw, Kw = function(ww, dw) {
                  if (null == ww) return {};
                  var xw = {};
                  for (var sw in ww)
                    if ({}.hasOwnProperty.call(ww, sw)) {
                      if (dw.includes(sw)) continue;
                      xw[sw] = ww[sw]
                    } return xw
                }(ww, dw);
                if (Object.getOwnPropertySymbols) {
                  var ow = Object.getOwnPropertySymbols(ww);
                  for (sw = 0; ow.length > sw; sw++) dw.includes(xw = ow[sw]) || {}.propertyIsEnumerable.call(ww, xw) && (Kw[xw] = ww[xw])
                }
                return Kw
              }(ww, vw))),
              {
                type: Kw
              } = xw[0];
            this.mutationCb({
              id: dw,
              type: Kw,
              commands: sw
            }), this.pendingCanvasMutations.delete(ww)
          }
        },
        as = class {
          constructor(ww) {
            var dw;
            od(this, "trackedLinkElements", new WeakSet), od(this, "pendingDeferredSheets", new Set), od(this, "mutationCb", void 0), od(this, "adoptedStyleSheetCb", void 0), od(this, "maskAllElementAttributes", void 0), od(this, "maskAttributeFn", void 0), od(this, "styleMirror", new px), this.mutationCb = ww.mutationCb, this.adoptedStyleSheetCb = ww.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (dw = ww.maskAllElementAttributes) && void 0 !== dw && dw, this.maskAttributeFn = ww.maskAttributeFn
          }
          attachLinkElement(ww, dw) {
            "_cssText" in dw.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: dw.id,
                attributes: dw.attributes
              }]
            }), this.trackLinkElement(ww)
          }
          beginDeferredLinkInlining(ww, dw) {
            if (-1 === dw || !ww.isConnected) return null;
            let xw = null,
              sw = null;
            try {
              sw = ww.sheet, sw && (xw = function(ww) {
                const dw = [];
                let xw = !1,
                  sw = null;
                const Kw = new Map;

                function ow(ww) {
                  const Kw = dw.pop();
                  if ("group" === Kw.kind) {
                    if (null === ww) {
                      for (; dw.length > 0 && "group" === dw[dw.length - 1].kind;) dw.pop();
                      return void ow(null)
                    }
                    const xw = dw[dw.length - 1];
                    return xw.parts.push(ww), void(xw.index += 1)
                  }
                  if (!Kw.importRule) return xw = !0, void(sw = ww);
                  vw(dw[dw.length - 1], Kw.importRule, ww)
                }

                function vw(ww, dw, xw) {
                  try {
                    let Kw;
                    try {
                      Kw = xw || Cd(dw)
                    } catch (ww) {
                      Kw = dw.cssText
                    }
                    try {
                      var sw;
                      Kw && (null === (sw = dw.styleSheet) || void 0 === sw ? void 0 : sw.href) && (Kw = Ud(Kw, dw.styleSheet.href))
                    } catch (ww) {}
                    Kw && ww.parts.push(Kw), ww.index += 1
                  } catch (ww) {
                    ow(null)
                  }
                }

                function Ow(ww) {
                  const xw = ww.rules[ww.index];
                  if ("sheet" === ww.kind && Yd(xw)) {
                    const sw = Kw.get(xw);
                    return null === sw ? (ww.parts.push(xw.cssText), void(ww.index += 1)) : sw ? void dw.push({
                      kind: "sheet",
                      sheet: sw.sheet,
                      rules: sw.rules,
                      sheetHref: sw.sheetHref,
                      index: 0,
                      parts: [],
                      importRule: xw
                    }) : void vw(ww, xw, null)
                  }
                  if (function(ww, xw) {
                      try {
                        const sw = function(ww) {
                          const dw = ww;
                          if (!dw.cssRules || 0 === dw.cssRules.length) return null;
                          if (dw.media && "string" == typeof dw.media.mediaText) return `@media ${dw.media.mediaText} {`;
                          if (td(ww)) {
                            if ("number" == typeof dw.type && 1 !== dw.type) return null;
                            const xw = dw.style ? dw.style.cssText : "";
                            return `${ww.selectorText} {${xw?" "+xw:""}`
                          }
                          if ("containerName" in dw) return "string" != typeof dw.containerQuery || dw.containerName && !cd.test(dw.containerName) ? null : `@container ${dw.containerName?`${dw.containerName} `:""}${dw.containerQuery} {`;
                          if ("string" == typeof dw.conditionText) {
                            let sw = "";
                            try {
                              var xw;
                              sw = (null === (xw = ww.constructor) || void 0 === xw ? void 0 : xw.name) || ""
                            } catch (ww) {
                              return null
                            }
                            return "" === sw || "Object" === sw || "CSSSupportsRule" === sw ? `@supports ${dw.conditionText} {` : null
                          }
                          return "string" == typeof dw.name ? "keyText" in dw.cssRules[0] ? cd.test(dw.name) ? `@keyframes ${dw.name} {` : null : "" === dw.name ? "@layer {" : Md.test(dw.name) ? `@layer ${dw.name} {` : null : null
                        }(ww);
                        if (null === sw) return !1;
                        const Kw = xw.sheetHref;
                        return dw.push({
                          kind: "group",
                          rules: Array.from(ww.cssRules),
                          sheetHref: Kw,
                          index: 0,
                          parts: [],
                          prelude: Kw ? Ud(sw, Kw) : sw,
                          fixColons: "sheet" === xw.kind && td(ww) && ww.selectorText.includes(":")
                        }), !0
                      } catch (ww) {
                        return !1
                      }
                    }(xw, ww)) return;
                  let sw = xw.cssText;
                  "sheet" === ww.kind && td(xw) && xw.selectorText.includes(":") && (sw = Dd(sw)), ww.parts.push(ww.sheetHref ? Ud(sw, ww.sheetHref) : sw), ww.index += 1
                }
                return function(ww) {
                  try {
                    const xw = ww.rules || ww.cssRules;
                    if (!xw) return !1;
                    Bw(xw);
                    let sw = ww.href;
                    !sw && ww.ownerNode && (sw = ww.ownerNode.baseURI);
                    const ow = Array.from(xw);
                    return dw.push({
                        kind: "sheet",
                        sheet: ww,
                        rules: ow,
                        sheetHref: sw,
                        index: 0,
                        parts: [],
                        importRule: null
                      }),
                      function(ww, dw) {
                        const xw = [{
                          sheet: dw,
                          rules: ww,
                          index: 0
                        }];
                        for (; xw.length > 0;) {
                          const dw = xw[xw.length - 1];
                          if (dw.index >= dw.rules.length) {
                            xw.pop();
                            continue
                          }
                          const sw = dw.rules[dw.index];
                          if (dw.index += 1, !Yd(sw) || Kw.has(sw)) continue;
                          let ow = null;
                          try {
                            ow = sw.styleSheet
                          } catch (ww) {
                            Kw.set(sw, null);
                            continue
                          }
                          if (ow && !xw.some((ww => ww.sheet === ow))) try {
                            const ww = ow.rules || ow.cssRules;
                            if (!ww) continue;
                            Bw(ww);
                            let dw = ow.href;
                            !dw && ow.ownerNode && (dw = ow.ownerNode.baseURI);
                            const vw = Array.from(ww);
                            Kw.set(sw, {
                              sheet: ow,
                              rules: vw,
                              sheetHref: dw
                            }), xw.push({
                              sheet: ow,
                              rules: vw,
                              index: 0
                            })
                          } catch (ww) {}
                        }
                      }(ow, ww), !0
                  } catch (ww) {
                    return !1
                  }
                }(ww) || (xw = !0), {
                  advance(ww) {
                    if (xw) return !0;
                    const Kw = Tw();
                    let vw = ww > 0 ? ww : 1;
                    try {
                      for (; !xw && vw > 0;) {
                        const xw = dw[dw.length - 1];
                        if (xw.index >= xw.rules.length) {
                          let dw = null;
                          try {
                            if ("group" === xw.kind) {
                              const ww = xw.prelude + xw.parts.join("") + "}";
                              dw = xw.fixColons ? Dd(ww) : ww
                            } else dw = Sd(xw.parts.join(""))
                          } catch (ww) {}
                          ow(dw)
                        } else {
                          vw -= 1;
                          try {
                            Ow(xw)
                          } catch (ww) {
                            ow(null)
                          }
                        }
                      }
                    } catch (ww) {
                      xw = !0, sw = null
                    } finally {
                      gw(Tw() - Kw)
                    }
                    return xw
                  },
                  text: () => xw ? sw : null,
                  remainingRules() {
                    if (xw) return 0;
                    let ww = 0;
                    for (const xw of dw) ww += xw.rules.length - xw.index;
                    return ww
                  }
                }
              }(sw))
            } catch (ww) {}
            if (!xw || !sw) return xd(), null;
            const Kw = xw;
            let ow = !1;
            const vw = {
              sheet: sw,
              invalidate() {
                ow = !0
              }
            };
            this.pendingDeferredSheets.add(vw);
            let Ow = !1;
            return {
              advance: xw => {
                if (Ow) return !0;
                const Ww = Tw(),
                  Sw = Aw();
                let Cw = !0;
                try {
                  if (ow) return Ow = !0, xd(), !0;
                  if (!Kw.advance(xw)) return Cw = !1, !1;
                  Ow = !0;
                  const vw = Kw.text();
                  if (!ww.isConnected) return !0;
                  let Ww = null;
                  try {
                    Ww = ww.sheet
                  } catch (ww) {}
                  return Ww !== sw ? (xd(), !0) : vw ? (this.emitCssTextMutation(ww, dw, vw), !0) : (xd(), !0)
                } finally {
                  Cw && this.pendingDeferredSheets.delete(vw), jw(Hw = Tw() - Ww, null != (bw = Sw) ? bw : Uw) || (Gw.totalMs += Hw, Hw > Gw.slowestSliceMs && (Gw.slowestSliceMs = Hw))
                }
                var Hw, bw
              },
              remainingRules: () => Kw.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(vw)
              }
            }
          }
          onCssomSheetMutation(ww) {
            if (ww && 0 !== this.pendingDeferredSheets.size)
              for (const dw of this.pendingDeferredSheets) dw.sheet === ww && (this.pendingDeferredSheets.delete(dw), dw.invalidate())
          }
          inlineDeferredLinkElement(ww, dw) {
            var xw;
            null === (xw = this.beginDeferredLinkInlining(ww, dw)) || void 0 === xw || xw.advance(1 / 0)
          }
          emitCssTextMutation(ww, dw, xw) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: dw,
                attributes: {
                  _cssText: Pd({
                    element: ww,
                    name: "_cssText",
                    value: xw,
                    maskAllElementAttributes: this.maskAllElementAttributes,
                    maskAttributeFn: this.maskAttributeFn
                  })
                }
              }]
            })
          }
          trackLinkElement(ww) {
            this.trackedLinkElements.has(ww) || (this.trackedLinkElements.add(ww), this.trackStylesheetInLinkElement(ww))
          }
          adoptStyleSheets(ww, dw) {
            if (0 === ww.length) return;
            const xw = {
                id: dw,
                styleIds: []
              },
              sw = [];
            for (const Kw of ww) {
              let ww;
              if (this.styleMirror.has(Kw)) ww = this.styleMirror.getId(Kw);
              else {
                const dw = this.styleMirror.add(Kw);
                ww = dw;
                const xw = Tw();
                try {
                  Lw((() => {
                    try {
                      const ww = Kw.rules || Kw.cssRules;
                      ww && Bw(ww)
                    } catch (ww) {}
                    sw.push({
                      styleId: dw,
                      rules: Array.from(Kw.rules || CSSRule, ((ww, dw) => ({
                        rule: md(ww, Kw.href),
                        index: dw
                      })))
                    })
                  }))
                } finally {
                  gw(Tw() - xw)
                }
              }
              xw.styleIds.push(ww)
            }
            sw.length > 0 && (xw.styles = sw), this.adoptedStyleSheetCb(xw)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), wx.forEach((ww => ww.abort())), wx.clear()
          }
          trackStylesheetInLinkElement(ww) {}
        },
        As = class {
          constructor() {
            od(this, "nodeMap", new WeakMap), od(this, "active", !1)
          }
          inOtherBuffer(ww, dw) {
            const xw = this.nodeMap.get(ww);
            return xw && Array.from(xw).some((ww => ww !== dw))
          }
          add(ww, dw) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(ww, (this.nodeMap.get(ww) || new Set).add(dw))
          }
          destroy() {}
        },
        hs = !1;
      try {
        if (2 !== Array.from([1], (ww => 2 * ww))[0]) {
          var qs;
          const ww = document.createElement("iframe");
          document.body.appendChild(ww), Array.from = (null === (qs = ww.contentWindow) || void 0 === qs ? void 0 : qs.Array.from) || Array.from, document.body.removeChild(ww)
        }
      } catch (ww) {
        console.debug("Unable to override Array.from", ww)
      }
      var us = new nd,
        rs = new Set([Ww.Mutation, Ww.MediaInteraction, Ww.StyleSheetRule, Ww.CanvasMutation, Ww.Font, Ww.Log, Ww.StyleDeclaration, Ww.AdoptedStyleSheet]);

      function ls(ww) {
        const dw = window;
        if ("function" == typeof dw.requestIdleCallback) {
          const xw = dw.requestIdleCallback(ww, {
            timeout: 2e3
          });
          return {
            cancel() {
              var ww;
              return null === (ww = dw.cancelIdleCallback) || void 0 === ww ? void 0 : ww.call(dw, xw)
            }
          }
        }
        const xw = setTimeout(ww, 250);
        return {
          cancel: () => clearTimeout(xw)
        }
      }

      function ks() {
        let ww, dw = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          xw = !1,
          Kw = !1;
        const {
          emit: ow,
          checkoutEveryNms: vw,
          checkoutEveryNth: Sw,
          blockClass: Cw = "rr-block",
          blockSelector: Hw = null,
          ignoreClass: bw = "rr-ignore",
          ignoreSelector: mw = null,
          maskTextClass: Dw = "rr-mask",
          maskTextSelector: Yw = null,
          inlineStylesheet: tw = !0,
          inlineStylesheetBudgetRules: Mw,
          maskAllInputs: nw,
          maskInputOptions: Vw,
          slimDOMOptions: Iw,
          maskInputFn: Nw,
          maskTextFn: Pw,
          maskAllElementAttributes: yw = !1,
          maskAttributeFn: Ew,
          hooks: fw,
          packFn: Jw,
          sampling: Tw = {},
          dataURLOptions: Uw = {},
          canvasResolutionScale: iw,
          canvasMasking: Aw,
          mousemoveWait: jw,
          recordDOM: hw = !0,
          recordCanvas: qw = !1,
          recordCrossOriginIframes: uw = !1,
          recordAfter: rw = ("DOMContentLoaded" === dw.recordAfter ? dw.recordAfter : "load"),
          userTriggeredOnInput: lw = !1,
          collectFonts: kw = !1,
          inlineImages: Qw = !1,
          plugins: Rw,
          keepIframeSrcFn: zw = () => !1,
          ignoreCSSAttributes: ew = new Set([]),
          attributeFilter: Gw,
          errorHandler: Xw
        } = dw;
        ! function(ww) {
          ax = ww
        }(Xw);
        const Bw = sw({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, Uw),
          Lw = !uw || window.parent === window;
        let gw = !1;
        if (!Lw) try {
          window.parent.document && (gw = !1)
        } catch (dw) {
          gw = !0
        }
        if (Lw && !ow) throw new Error("emit function is required");
        if (!Lw && !gw) return () => {};
        void 0 !== jw && void 0 === Tw.mousemove && (Tw.mousemove = jw), us.reset();
        const wd = !0 === nw ? {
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
          } : void 0 !== Vw ? Vw : {
            password: !0
          },
          xd = vx(void 0 !== Iw && Iw);
        let Kd;
        ! function() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in ww && !ww.NodeList.prototype.forEach && (ww.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in ww && !ww.DOMTokenList.prototype.forEach && (ww.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let od = 0;
        const vd = new Map;
        let Od, Wd;
        const Sd = ww => {
          for (const dw of Rw || []) dw.eventProcessor && (ww = dw.eventProcessor(ww));
          return Jw && !gw && (ww = Jw(ww)), ww
        };
        fs = (ww, dw) => {
          var xw;
          const sw = ww;
          if (sw.timestamp = tx(), !(null === (xw = kx[0]) || void 0 === xw ? void 0 : xw.isFrozen()) || sw.type === Ow.FullSnapshot || sw.type === Ow.IncrementalSnapshot && rs.has(sw.data.source) || kx.forEach((ww => ww.unfreeze())), Lw) null == ow || ow(Sd(sw), dw);
          else if (gw) {
            const ww = {
              type: "rrweb",
              event: Sd(sw),
              origin: window.location.origin,
              isCheckout: dw
            };
            window.parent.postMessage(ww, "*")
          }
          if (sw.type === Ow.FullSnapshot) Kd = sw, od = 0;
          else if (sw.type === Ow.IncrementalSnapshot) {
            if (sw.data.source === Ww.Mutation && sw.data.isAttachIframe) return;
            od++, (Sw && od >= Sw || vw && sw.timestamp - Kd.timestamp > vw) && ps(!0)
          }
        };
        const Cd = ww => {
            if (ww.removes && ww.removes.length > 0) {
              const dw = ww.adds.length > 0 ? new Set(ww.adds.map((ww => ww.node.id))) : null,
                xw = new Set;
              if (ww.adds.length > 0)
                for (const sw of ww.adds) {
                  const ww = us.getNode(sw.node.id);
                  ww && "IFRAME" === ww.nodeName && xw.add(ww)
                }
              ww.removes.forEach((ww => {
                let {
                  id: sw
                } = ww;
                if (dw && dw.has(sw)) return;
                const Kw = Dd.getIframeElementById(sw);
                Kw && xw.has(Kw) ? Dd.forgetIframeId(sw) : (null == Od || Od(sw), Dd.removeIframeById(sw))
              })), null == Wd || Wd(), Dd.cleanupDetachedIframes()
            }
            fs({
              type: Ow.IncrementalSnapshot,
              data: sw({
                source: Ww.Mutation
              }, ww)
            })
          },
          Hd = ww => fs({
            type: Ow.IncrementalSnapshot,
            data: sw({
              source: Ww.Scroll
            }, ww)
          }),
          bd = ww => fs({
            type: Ow.IncrementalSnapshot,
            data: sw({
              source: Ww.CanvasMutation
            }, ww)
          }),
          md = new as({
            mutationCb: Cd,
            adoptedStyleSheetCb: ww => fs({
              type: Ow.IncrementalSnapshot,
              data: sw({
                source: Ww.AdoptedStyleSheet
              }, ww)
            }),
            maskAllElementAttributes: yw,
            maskAttributeFn: Ew
          }),
          Dd = new ss({
            mirror: us,
            mutationCb: Cd,
            stylesheetManager: md,
            recordCrossOriginIframes: uw,
            wrappedEmit: fs
          });
        for (const sw of Rw || []) sw.getMirror && sw.getMirror({
          nodeMirror: us,
          crossOriginIframeMirror: Dd.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: Dd.crossOriginIframeStyleMirror
        });
        const Yd = new As,
          td = null == Aw ? void 0 : Aw.configured;
        Ts = new Us({
          recordCanvas: qw,
          mutationCb: bd,
          win: window,
          blockClass: Cw,
          blockSelector: Hw,
          mirror: us,
          sampling: Tw.canvas,
          dataURLOptions: Bw,
          resolutionScale: iw,
          canvasMasking: Aw
        });
        const cd = new Ks({
          mutationCb: Cd,
          scrollCb: Hd,
          bypassOptions: {
            blockClass: Cw,
            blockSelector: Hw,
            maskTextClass: Dw,
            maskTextSelector: Yw,
            inlineStylesheet: tw,
            maskInputOptions: wd,
            dataURLOptions: Bw,
            maskTextFn: Pw,
            maskInputFn: Nw,
            maskAllElementAttributes: yw,
            maskAttributeFn: Ew,
            recordCanvas: qw,
            canvasMaskingConfigured: td,
            inlineImages: Qw,
            sampling: Tw,
            slimDOMOptions: xd,
            iframeManager: Dd,
            stylesheetManager: md,
            canvasManager: Ts,
            keepIframeSrcFn: zw,
            processedNodeManager: Yd,
            attributeFilter: Gw
          },
          mirror: us
        });
        ps = function() {
          let dw = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (hw) {
            Fw(Mw);
            try {
              if (fs({
                  type: Ow.Meta,
                  data: {
                    href: window.location.href,
                    width: nx(),
                    height: Mx()
                  }
                }, dw), xw) return;
              null == ww || ww.cancel(), ww = void 0, md.reset(), cd.init(), kx.forEach((ww => ww.lock()));
              let sw = null,
                Kw = [];
              try {
                sw = function(ww, dw) {
                  const {
                    mirror: xw = new nd,
                    blockClass: sw = "rr-block",
                    blockSelector: Kw = null,
                    maskTextClass: ow = "rr-mask",
                    maskTextSelector: vw = null,
                    inlineStylesheet: Ow = !0,
                    inlineImages: Ww = !1,
                    recordCanvas: Sw = !1,
                    canvasMaskingConfigured: Cw,
                    maskAllInputs: Hw = !1,
                    maskTextFn: bw,
                    maskInputFn: mw,
                    maskAllElementAttributes: Dw = !1,
                    maskAttributeFn: Yw,
                    slimDOM: tw = !1,
                    dataURLOptions: Mw,
                    preserveWhiteSpace: nw,
                    onSerialize: Vw,
                    onIframeLoad: Iw,
                    iframeLoadTimeout: Nw,
                    onIframeListenerRegistered: Pw,
                    onStylesheetLoad: yw,
                    stylesheetLoadTimeout: Ew,
                    keepIframeSrcFn: fw = () => !1,
                    maxDepth: Jw,
                    inlineStylesheetBudgetRules: pw
                  } = dw || {}, Tw = !0 === Hw ? {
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
                  } : !1 === Hw ? {
                    password: !0
                  } : Hw, Uw = vx(tw);
                  Fw(pw);
                  try {
                    return ox(ww, {
                      doc: ww,
                      mirror: xw,
                      blockClass: sw,
                      blockSelector: Kw,
                      maskTextClass: ow,
                      maskTextSelector: vw,
                      skipChild: !1,
                      inlineStylesheet: Ow,
                      maskInputOptions: Tw,
                      maskTextFn: bw,
                      maskInputFn: mw,
                      maskAllElementAttributes: Dw,
                      maskAttributeFn: Yw,
                      slimDOMOptions: Uw,
                      dataURLOptions: Mw,
                      inlineImages: Ww,
                      recordCanvas: Sw,
                      canvasMaskingConfigured: Cw,
                      preserveWhiteSpace: nw,
                      onSerialize: Vw,
                      onIframeLoad: Iw,
                      iframeLoadTimeout: Nw,
                      onIframeListenerRegistered: Pw,
                      onStylesheetLoad: yw,
                      stylesheetLoadTimeout: Ew,
                      keepIframeSrcFn: fw,
                      newlyAddedElement: !1,
                      maxDepth: Jw
                    })
                  } finally {
                    Zw()
                  }
                }(document, {
                  mirror: us,
                  blockClass: Cw,
                  blockSelector: Hw,
                  maskTextClass: Dw,
                  maskTextSelector: Yw,
                  inlineStylesheet: tw,
                  maskAllInputs: wd,
                  inlineStylesheetBudgetRules: Mw,
                  maskTextFn: Pw,
                  maskInputFn: Nw,
                  maskAllElementAttributes: yw,
                  maskAttributeFn: Ew,
                  slimDOM: xd,
                  dataURLOptions: Bw,
                  recordCanvas: qw,
                  canvasMaskingConfigured: td,
                  inlineImages: Qw,
                  onSerialize(ww) {
                    Ex(ww, us) && Dd.addIframe(ww), fx(ww, us) && md.trackLinkElement(ww), Jx(ww) && cd.addShadowRoot(pw.shadowRoot(ww), document)
                  },
                  onIframeLoad(ww, dw) {
                    Dd.attachIframe(ww, dw), cd.observeAttachShadow(ww)
                  },
                  onIframeListenerRegistered(ww, dw) {
                    Dd.registerLoadListenerDisposer(ww, dw)
                  },
                  onStylesheetLoad(ww, dw) {
                    md.attachLinkElement(ww, dw)
                  },
                  keepIframeSrcFn: zw
                })
              } finally {
                Kw = dd()
              }
              if (xw) return;
              if (!sw) return console.warn("Failed to snapshot the document");
              if (fs({
                  type: Ow.FullSnapshot,
                  data: {
                    node: sw,
                    initialOffset: cx(window)
                  }
                }, dw), xw) return;
              if (kx.forEach((ww => ww.unlock())), Ts.onFullSnapshot(), Kw.length) {
                const dw = function(ww, dw, xw) {
                  let sw = !1,
                    Kw = null,
                    ow = 0,
                    vw = null;
                  const Ow = () => null !== vw || ww.length > ow,
                    Ww = () => {
                      const xw = ww[ow];
                      ww[ow] = null, ow += 1, xw && Cx((() => {
                        vw = dw.beginDeferredLinkInlining(xw, us.getId(xw))
                      }))
                    },
                    Sw = () => {
                      if (!vw) return;
                      const ww = vw;
                      let dw = !0;
                      Cx((() => {
                        dw = ww.advance(200)
                      })), dw && (vw = null)
                    },
                    Cw = ww => {
                      if (Kw = null, sw) return;
                      let dw = 0;
                      do {
                        try {
                          vw || Ww(), Sw()
                        } catch (ww) {
                          null == vw || vw.discard(), vw = null, sd(1)
                        }
                        dw += 1
                      } while (!sw && Ow() && (ww ? !ww.didTimeout && ww.timeRemaining() > 5 : 10 > dw));
                      sw || (Ow() ? Kw = ls(Cw) : xw())
                    };
                  return Kw = ls(Cw), {
                    cancel() {
                      sw = !0, null == vw || vw.discard(), vw = null, null == Kw || Kw.cancel(), Kw = null
                    },
                    flush() {
                      if (sw) return;
                      sw = !0, null == Kw || Kw.cancel(), Kw = null;
                      let dw = 0,
                        Cw = 0;
                      for (; Ow() && 50 > dw;) {
                        vw || Ww();
                        const xw = vw;
                        if (xw)
                          if (Math.floor(xw.remainingRules() / 200) + 1 > 50 - dw) xw.discard(), vw = null, Cw += 1;
                          else {
                            try {
                              Sw()
                            } catch (ww) {
                              null == vw || vw.discard(), vw = null, Cw += 1
                            }
                            dw += 1
                          }
                      }
                      if (Ow() || Cw > 0) {
                        let dw = Cw + (null !== vw ? 1 : 0);
                        for (let xw = ow; ww.length > xw; xw++) null !== ww[xw] && (dw += 1);
                        sd(dw), null == vw || vw.discard(), vw = null
                      }
                      xw()
                    }
                  }
                }(Kw, md, (() => {
                  ww === dw && (ww = void 0)
                }));
                ww = dw
              }
              uw && Dd.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && md.adoptStyleSheets(document.adoptedStyleSheets, us.getId(document))
            } finally {
              Zw()
            }
          }
        };
        try {
          const dw = [];
          dw.push(Wx("pagehide", (() => {
            try {
              null == ww || ww.flush()
            } catch (dw) {}
            ww = void 0
          }), window));
          for (const ww of ["visibilitychange", "freeze", "resume"]) dw.push(Wx(ww, aw, document));
          Od = ww => {
            const xw = vd.get(ww);
            xw && (xw.forEach((ww => {
              Cx(ww);
              const xw = dw.indexOf(ww); - 1 !== xw && dw.splice(xw, 1)
            })), vd.delete(ww))
          }, Wd = () => {
            for (const [dw] of vd) {
              const xw = us.getNode(dw);
              if (xw) try {
                xw.contentDocument && xw.contentDocument.defaultView || null == Od || Od(dw)
              } catch (ww) {
                null == Od || Od(dw)
              } else null == Od || Od(dw)
            }
          };
          const ow = ww => {
            var dw;
            return lx(gx)({
              mutationCb: Cd,
              mousemoveCb: (ww, dw) => fs({
                type: Ow.IncrementalSnapshot,
                data: {
                  source: dw,
                  positions: ww
                }
              }),
              mouseInteractionCb: ww => fs({
                type: Ow.IncrementalSnapshot,
                data: sw({
                  source: Ww.MouseInteraction
                }, ww)
              }),
              scrollCb: Hd,
              viewportResizeCb: ww => fs({
                type: Ow.IncrementalSnapshot,
                data: sw({
                  source: Ww.ViewportResize
                }, ww)
              }),
              inputCb: ww => fs({
                type: Ow.IncrementalSnapshot,
                data: sw({
                  source: Ww.Input
                }, ww)
              }),
              mediaInteractionCb: ww => fs({
                type: Ow.IncrementalSnapshot,
                data: sw({
                  source: Ww.MediaInteraction
                }, ww)
              }),
              styleSheetRuleCb: ww => fs({
                type: Ow.IncrementalSnapshot,
                data: sw({
                  source: Ww.StyleSheetRule
                }, ww)
              }),
              styleDeclarationCb: ww => fs({
                type: Ow.IncrementalSnapshot,
                data: sw({
                  source: Ww.StyleDeclaration
                }, ww)
              }),
              canvasMutationCb: bd,
              fontCb: ww => fs({
                type: Ow.IncrementalSnapshot,
                data: sw({
                  source: Ww.Font
                }, ww)
              }),
              selectionCb(ww) {
                fs({
                  type: Ow.IncrementalSnapshot,
                  data: sw({
                    source: Ww.Selection
                  }, ww)
                })
              },
              customElementCb(ww) {
                fs({
                  type: Ow.IncrementalSnapshot,
                  data: sw({
                    source: Ww.CustomElement
                  }, ww)
                })
              },
              blockClass: Cw,
              ignoreClass: bw,
              ignoreSelector: mw,
              maskTextClass: Dw,
              maskTextSelector: Yw,
              maskInputOptions: wd,
              inlineStylesheet: tw,
              sampling: Tw,
              recordDOM: hw,
              recordCanvas: qw,
              canvasMaskingConfigured: td,
              inlineImages: Qw,
              userTriggeredOnInput: lw,
              collectFonts: kw,
              doc: ww,
              maskInputFn: Nw,
              maskTextFn: Pw,
              maskAllElementAttributes: yw,
              maskAttributeFn: Ew,
              keepIframeSrcFn: zw,
              blockSelector: Hw,
              slimDOMOptions: xd,
              dataURLOptions: Bw,
              mirror: us,
              iframeManager: Dd,
              stylesheetManager: md,
              shadowDomManager: cd,
              processedNodeManager: Yd,
              canvasManager: Ts,
              ignoreCSSAttributes: ew,
              attributeFilter: Gw,
              plugins: (null == Rw || null === (dw = Rw.filter((ww => ww.observer))) || void 0 === dw ? void 0 : dw.map((ww => ({
                name: ww.name,
                observer: ww.observer,
                options: ww.options,
                callback: dw => fs({
                  type: Ow.Plugin,
                  data: {
                    plugin: ww.name,
                    payload: dw
                  }
                })
              })))) || []
            }, fw)
          };
          Dd.addLoadListener((ww => {
            try {
              const xw = us.getId(ww),
                sw = ow(ww.contentDocument);
              if ("function" == typeof sw && (dw.push(sw), -1 !== xw)) {
                let ww = vd.get(xw);
                ww || (ww = new Set, vd.set(xw, ww)), ww.add(sw)
              }
            } catch (dw) {
              console.warn(dw)
            }
          })), Dd.addPageHideListener((ww => {
            const dw = us.getId(ww);
            null == Od || Od(dw), ex(ww)
          }));
          let vw = -1;
          const Sw = ww => fs({
              type: Ow.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: ww
              }
            }),
            Mw = () => {
              var ww, dw, xw, sw;
              const Kw = document,
                ow = null !== (ww = null !== (dw = null !== (xw = null !== (sw = Kw.fullscreenElement) && void 0 !== sw ? sw : Kw.webkitFullscreenElement) && void 0 !== xw ? xw : Kw.mozFullScreenElement) && void 0 !== dw ? dw : Kw.msFullscreenElement) && void 0 !== ww ? ww : null,
                Ow = ow ? us.getId(ow) : -1;
              Ow !== vw && (-1 !== vw && Sw({
                id: vw,
                enter: !1
              }), vw = Ow, -1 !== Ow && Sw({
                id: Ow,
                enter: !0
              }))
            },
            nw = () => {
              if (xw || Kw) return;
              if (Kw = !0, ps(), xw) return;
              const ww = ow(document);
              xw ? "function" == typeof ww && Hx([ww]) : ("function" == typeof ww && dw.push(ww), dw.push(Wx("fullscreenchange", Mw)), dw.push(Wx("webkitfullscreenchange", Mw)), dw.push(Wx("mozfullscreenchange", Mw)), dw.push(Wx("MSFullscreenChange", Mw)), hs = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? nw() : (dw.push(Wx("DOMContentLoaded", (() => {
            fs({
              type: Ow.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === rw && setTimeout(nw, 0)
          }))), dw.push(Wx("load", (() => {
            fs({
              type: Ow.Load,
              data: {}
            }), "load" === rw && nw()
          }), window))), () => {
            xw = !0;
            try {
              null == ww || ww.flush()
            } catch (dw) {}
            ww = void 0, Hx(dw), Yd.destroy(), Dd.removeLoadListener(), Dd.destroy(), vd.clear(), cd.reset(), us.reset(), hs = !1, ax = void 0
          }
        } catch (dw) {
          console.warn(dw)
        }
      }
      ks.addCustomEvent = (ww, dw) => {
        if (!hs) throw new Error("please add custom event after start recording");
        fs({
          type: Ow.Custom,
          data: {
            tag: ww,
            payload: dw
          }
        })
      }, ks.freezePage = () => {
        kx.forEach((ww => ww.freeze()))
      }, ks.takeFullSnapshot = ww => {
        if (!hs) throw new Error("please take full snapshot after start recording");
        ps(ww)
      }, ks.isRecording = () => hs, ks.mirror = us, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var Qs = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${Qs.source}`, "i"), new RegExp(Qs.source, "gi"), "0".repeat(32), "0".repeat(16);
      var Rs = Object.create(null);

      function zs(ww) {
        return zs = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
          return typeof ww
        } : function(ww) {
          return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
        }, zs(ww)
      }

      function es(ww, dw, xw) {
        return (dw = function(ww) {
          var dw = function(ww) {
            if ("object" != zs(ww) || !ww) return ww;
            var dw = ww[Symbol.toPrimitive];
            if (void 0 !== dw) {
              var xw = dw.call(ww, "string");
              if ("object" != zs(xw)) return xw;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(ww)
          }(ww);
          return "symbol" == zs(dw) ? dw : dw + ""
        }(dw)) in ww ? Object.defineProperty(ww, dw, {
          value: xw,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : ww[dw] = xw, ww
      }
      Rs.Node = Object.create(null), Rs.ShadowRoot = Object.create(null), Rs.MutationObserver = Object.create(null), Rs.Element = Object.create(null);
      var Gs = class {
          constructor(ww) {
            es(this, "fileName", void 0), es(this, "functionName", void 0), es(this, "lineNumber", void 0), es(this, "columnNumber", void 0), this.fileName = ww.fileName || "", this.functionName = ww.functionName || "", this.lineNumber = ww.lineNumber, this.columnNumber = ww.columnNumber
          }
          toString() {
            const ww = this.lineNumber || "",
              dw = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${ww}:${dw})` : `${this.fileName}:${ww}:${dw}`
          }
        },
        Fs = /(^|@)\S+:\d+/,
        Zs = /^\s*at .*(\S+:\d+|\(native\))/m,
        Xs = /^(eval@)?(\[native code])?$/,
        Bs = {
          parse(ww) {
            return ww ? void 0 !== ww.stacktrace || void 0 !== ww["opera#sourceloc"] ? this.parseOpera(ww) : ww.stack && ww.stack.match(Zs) ? this.parseV8OrIE(ww) : ww.stack ? this.parseFFOrSafari(ww) : [] : []
          },
          extractLocation(ww) {
            if (-1 === ww.indexOf(":")) return [ww];
            const dw = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(ww.replace(/[()]/g, ""));
            if (!dw) throw new Error(`Cannot parse given url: ${ww}`);
            return [dw[1], dw[2] || void 0, dw[3] || void 0]
          },
          parseV8OrIE(ww) {
            return ww.stack.split("\n").filter((function(ww) {
              return !!ww.match(Zs)
            }), this).map((function(ww) {
              ww.indexOf("(eval ") > -1 && (ww = ww.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let dw = ww.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const xw = dw.match(/ (\((.+):(\d+):(\d+)\)$)/);
              dw = xw ? dw.replace(xw[0], "") : dw;
              const sw = dw.split(/\s+/).slice(1),
                Kw = this.extractLocation(xw ? xw[1] : sw.pop());
              return new Gs({
                functionName: sw.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(Kw[0]) > -1 ? void 0 : Kw[0],
                lineNumber: Kw[1],
                columnNumber: Kw[2]
              })
            }), this)
          },
          parseFFOrSafari(ww) {
            return ww.stack.split("\n").filter((function(ww) {
              return !ww.match(Xs)
            }), this).map((function(ww) {
              if (ww.indexOf(" > eval") > -1 && (ww = ww.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === ww.indexOf("@") && -1 === ww.indexOf(":")) return new Gs({
                functionName: ww
              });
              {
                const dw = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  xw = ww.match(dw),
                  sw = xw && xw[1] ? xw[1] : void 0,
                  Kw = this.extractLocation(ww.replace(dw, ""));
                return new Gs({
                  functionName: sw,
                  fileName: Kw[0],
                  lineNumber: Kw[1],
                  columnNumber: Kw[2]
                })
              }
            }), this)
          },
          parseOpera(ww) {
            return !ww.stacktrace || ww.message.indexOf("\n") > -1 && ww.message.split("\n").length > ww.stacktrace.split("\n").length ? this.parseOpera9(ww) : ww.stack ? this.parseOpera11(ww) : this.parseOpera10(ww)
          },
          parseOpera9(ww) {
            const dw = /Line (\d+).*script (?:in )?(\S+)/i,
              xw = ww.message.split("\n"),
              sw = [];
            for (let Kw = 2, ow = xw.length; ow > Kw; Kw += 2) {
              const ww = dw.exec(xw[Kw]);
              ww && sw.push(new Gs({
                fileName: ww[2],
                lineNumber: parseFloat(ww[1])
              }))
            }
            return sw
          },
          parseOpera10(ww) {
            const dw = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              xw = ww.stacktrace.split("\n"),
              sw = [];
            for (let Kw = 0, ow = xw.length; ow > Kw; Kw += 2) {
              const ww = dw.exec(xw[Kw]);
              ww && sw.push(new Gs({
                functionName: ww[3] || void 0,
                fileName: ww[2],
                lineNumber: parseFloat(ww[1])
              }))
            }
            return sw
          },
          parseOpera11(ww) {
            return ww.stack.split("\n").filter((function(ww) {
              return !!ww.match(Fs) && !ww.match(/^Error created at/)
            }), this).map((function(ww) {
              const dw = ww.split("@"),
                xw = this.extractLocation(dw.pop());
              return new Gs({
                functionName: (dw.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: xw[0],
                lineNumber: xw[1],
                columnNumber: xw[2]
              })
            }), this)
          }
        };

      function Ls(ww) {
        if (!ww || !ww.outerHTML) return "";
        let dw = "";
        for (; ww.parentElement;) {
          let xw = ww.localName;
          if (!xw) break;
          xw = xw.toLowerCase();
          const sw = ww.parentElement,
            Kw = [];
          if (sw.children && sw.children.length > 0)
            for (let ww = 0; sw.children.length > ww; ww++) {
              const dw = sw.children[ww];
              dw.localName && dw.localName.toLowerCase && dw.localName.toLowerCase() === xw && Kw.push(dw)
            }
          Kw.length > 1 && (xw += `:eq(${Kw.indexOf(ww)})`), dw = xw + (dw ? ">" + dw : ""), ww = sw
        }
        return dw
      }

      function gs(ww) {
        return Array.isArray(ww)
      }

      function wK(ww) {
        return "object" == typeof ww && null !== ww && !gs(ww)
      }

      function dK(ww, dw) {
        if (0 === dw) return !0;
        const xw = Object.keys(ww);
        for (const sw of xw)
          if (wK(ww[sw]) && dK(ww[sw], dw - 1)) return !0;
        return !1
      }

      function xK(ww, dw) {
        const xw = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(xw, dw);
        const sw = [],
          Kw = [];
        return JSON.stringify(ww, (function(ww, dw) {
          if (sw.length > 0) {
            const xw = sw.indexOf(this);
            ~xw ? sw.splice(xw + 1) : sw.push(this), ~xw ? Kw.splice(xw, 1 / 0, ww) : Kw.push(ww), ~sw.indexOf(dw) && (dw = sw[0] === dw ? "[Circular ~]" : "[Circular ~." + Kw.slice(0, sw.indexOf(dw)).join(".") + "]")
          } else sw.push(dw);
          if (null === dw) return dw;
          if (void 0 === dw) return "undefined";
          if (wK(ow = dw) && Object.keys(ow).length > xw.numOfKeysLimit || "function" == typeof ow || wK(ow) && dK(ow, xw.depthOfLimit)) return function(ww) {
            let dw = ww.toString();
            return xw.stringLengthLimit && dw.length > xw.stringLengthLimit && (dw = `${dw.slice(0,xw.stringLengthLimit)}...`), dw
          }(dw);
          var ow;
          if ("bigint" == typeof dw) return dw.toString() + "n";
          if (dw instanceof Event) {
            const ww = {};
            for (const xw in dw) {
              const sw = dw[xw];
              ww[xw] = gs(sw) ? Ls(sw.length ? sw[0] : null) : sw
            }
            return ww
          }
          return dw instanceof Node ? dw instanceof HTMLElement ? dw ? dw.outerHTML : "" : dw.nodeName : dw instanceof Error ? dw.stack ? dw.stack + "\nEnd of stack for Error object" : dw.name + ": " + dw.message : dw
        }))
      }
      var sK = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function KK(ww, dw, xw) {
        const sw = xw ? Object.assign({}, sK, xw) : sK,
          Kw = sw.logger;
        if (!Kw) return () => {};
        let ow;
        ow = "string" == typeof Kw ? dw[Kw] : Kw;
        let vw = 0,
          Ow = !1,
          Ww = !0;
        const Sw = [];
        if (sw.level.includes("error")) {
          const xw = dw => {
            const xw = dw.message;
            ww({
              level: "error",
              trace: Bs.parse(dw.error).map((ww => ww.toString())),
              payload: [xK(xw, sw.stringifyOptions)]
            })
          };
          dw.addEventListener("error", xw), Sw.push((() => {
            dw.removeEventListener("error", xw)
          }));
          const Kw = dw => {
            let xw, Kw;
            dw.reason instanceof Error ? (xw = dw.reason, Kw = [xK(`Uncaught (in promise) ${xw.name}: ${xw.message}`, sw.stringifyOptions)]) : (xw = new Error, Kw = [xK("Uncaught (in promise)", sw.stringifyOptions), xK(dw.reason, sw.stringifyOptions)]), ww({
              level: "error",
              trace: Bs.parse(xw).map((ww => ww.toString())),
              payload: Kw
            })
          };
          dw.addEventListener("unhandledrejection", Kw), Sw.push((() => {
            dw.removeEventListener("unhandledrejection", Kw)
          }))
        }
        for (const Hw of sw.level) Sw.push(Cw(ow, Hw));
        return () => {
          Ww = !1, Sw.forEach((ww => ww()))
        };

        function Cw(dw, xw) {
          return dw[xw] ? function(Kw, ow) {
            try {
              if (!(ow in Kw)) return () => {};
              const Sw = Kw[ow],
                Cw = {
                  next: Sw
                },
                Hw = (Kw => function() {
                  for (var ow = arguments.length, Sw = new Array(ow), Cw = 0; Cw < ow; Cw++) Sw[Cw] = arguments[Cw];
                  if (Kw.apply(dw, Sw), Ww && !("assert" === xw && Sw[0] || Ow)) {
                    Ow = !0;
                    try {
                      const dw = Bs.parse(new Error).map((ww => ww.toString())).splice(1),
                        Kw = ("assert" === xw ? Sw.slice(1) : Sw).map((ww => xK(ww, sw.stringifyOptions)));
                      vw++, sw.lengthThreshold > vw ? ww({
                        level: xw,
                        trace: dw,
                        payload: Kw
                      }) : vw === sw.lengthThreshold && ww({
                        level: "warn",
                        trace: [],
                        payload: [xK("The number of log records reached the threshold.")]
                      })
                    } catch (ww) {
                      Kw.apply(dw, ["rrweb logger error:", ww, ...Sw])
                    } finally {
                      Ow = !1
                    }
                  }
                })((function() {
                  for (var ww = arguments.length, dw = new Array(ww), xw = 0; xw < ww; xw++) dw[xw] = arguments[xw];
                  return Cw.next.apply(this, dw)
                }));
              return "function" == typeof Hw && (Hw.prototype = Hw.prototype || {}, Object.defineProperties(Hw, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: Sw
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: Cw
                }
              })), Kw[ow] = Hw, () => {
                if (Kw[ow] === Hw) return void(Kw[ow] = Cw.next);
                const ww = ww => {
                  var dw;
                  return "function" == typeof ww ? null !== (dw = ww.__rrweb_layer__) && void 0 !== dw ? dw : ww.__posthog_layer__ : void 0
                };
                let dw = Kw[ow],
                  xw = ww(dw);
                for (; xw;) {
                  if (xw.next === Hw) return void(xw.next = Cw.next);
                  dw = xw.next, xw = ww(dw)
                }
              }
            } catch (ww) {
              return () => {}
            }
          }(dw, xw) : () => {}
        }
      }
      const oK = "u" > typeof window ? window : void 0,
        vK = "u" > typeof globalThis ? globalThis : oK,
        OK = null == vK ? void 0 : vK.document,
        WK = null == vK ? void 0 : vK.location;
      null != vK && vK.XMLHttpRequest && new vK.XMLHttpRequest;
      const SK = "undefined" != typeof globalThis ? globalThis : oK;
      SK && "undefined" == typeof self && (SK.self = SK), SK && "undefined" == typeof File && (SK.File = function() {});
      const CK = null != oK ? oK : {},
        HK = Object.prototype,
        bK = HK.hasOwnProperty,
        mK = HK.toString,
        DK = Array.isArray || function(ww) {
          return "[object Array]" === mK.call(ww)
        },
        YK = ww => "function" == typeof ww,
        tK = ww => ww === Object(ww) && !DK(ww),
        cK = ww => void 0 === ww,
        MK = ww => "[object String]" == mK.call(ww),
        nK = ww => null === ww,
        VK = ww => cK(ww) || nK(ww),
        IK = ww => "[object Number]" == mK.call(ww) && ww == ww,
        NK = ww => "[object Boolean]" === mK.call(ww),
        PK = ww => ww instanceof FormData;

      function yK(ww, dw, xw, sw, Kw) {
        return dw > xw && (sw.warn("min cannot be greater than max."), dw = xw), IK(ww) ? ww > xw ? (sw.warn(" cannot be  greater than max: " + xw + ". Using max value instead."), xw) : dw > ww ? (sw.warn(" cannot be less than min: " + dw + ". Using min value instead."), dw) : ww : (sw.warn(" must be a number. using max or fallback. max: " + xw + ", fallback: " + Kw), yK(null != Kw ? Kw : xw, dw, xw, sw))
      }
      var EK = class {
        constructor(ww) {
          this.C = {}, this.I = ww.I, this.R = yK(ww.bucketSize, 0, 100, ww.A), this.$ = yK(ww.refillRate, 0, this.R, ww.A), this.O = yK(ww.refillInterval, 0, 864e5, ww.A)
        }
        F(ww, dw) {
          const xw = Math.floor((dw - ww.lastAccess) / this.O);
          xw > 0 && (ww.tokens = Math.min(ww.tokens + xw * this.$, this.R), ww.lastAccess = ww.lastAccess + xw * this.O)
        }
        consumeRateLimit(ww) {
          var dw;
          const xw = Date.now(),
            sw = String(ww);
          let Kw = this.C[sw];
          return Kw ? this.F(Kw, xw) : (Kw = {
            tokens: this.R,
            lastAccess: xw
          }, this.C[sw] = Kw), 0 === Kw.tokens || (Kw.tokens--, 0 === Kw.tokens && (null === (dw = this.I) || void 0 === dw || dw.call(this, ww)), 0 === Kw.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function fK(ww) {
        return ww ? ww.split("#")[0] : ww
      }
      const JK = "NativeGzipValidationError";
      let pK;
      const TK = ww => {
          throw function(ww, dw) {
            const xw = new Error(dw);
            try {
              Object.defineProperty(xw, "name", {
                value: ww,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (ww) {}
            return xw
          }(JK, `Native gzip produced invalid output: ${ww}`)
        },
        UK = (iK = ow((function*(ww, dw) {
          18 > ww.size && TK("too-short");
          const xw = new Uint8Array(yield ww.slice(0, 10).arrayBuffer());
          var sw;
          (2 > (sw = xw).length || 31 !== sw[0] || 139 !== sw[1] || 8 !== xw[2]) && TK("invalid-header");
          const Kw = new DataView(yield ww.slice(ww.size - 8).arrayBuffer());
          Kw.getUint32(0, !0) !== (ww => {
            const dw = (() => {
              if (pK) return pK;
              pK = [];
              for (let ww = 0; 256 > ww; ww++) {
                let dw = ww;
                for (let ww = 0; 8 > ww; ww++) dw = 1 & dw ? 3988292384 ^ dw >>> 1 : dw >>> 1;
                pK[ww] = dw >>> 0
              }
              return pK
            })();
            let xw = 4294967295;
            for (let sw = 0; ww.length > sw; sw++) xw = dw[255 & (xw ^ ww[sw])] ^ xw >>> 8;
            return (4294967295 ^ xw) >>> 0
          })(dw) && TK("invalid-crc");
          const ow = dw.length >>> 0;
          Kw.getUint32(4, !0) !== ow && TK("invalid-size")
        })), function(ww, dw) {
          return iK.apply(this, arguments)
        });
      var iK;

      function aK() {
        return aK = ow((function*(ww) {
          let dw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            xw = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const dw = (new TextEncoder).encode(ww),
              xw = new globalThis.CompressionStream("gzip"),
              Kw = xw.writable.getWriter(),
              vw = Kw.write(dw).then((() => Kw.close())).catch((sw = ow((function*(ww) {
                try {
                  yield Kw.abort(ww)
                } catch (ww) {}
                throw ww
              })), function(ww) {
                return sw.apply(this, arguments)
              })),
              Ow = new Response(xw.readable).blob(),
              [Ww] = yield Promise.all([Ow, vw]);
            return yield UK(Ww, dw), Ww
          } catch (ww) {
            if (null == xw ? void 0 : xw.rethrow) throw ww;
            return dw && console.error("Failed to gzip compress data", ww), null
          }
          var sw
        })), aK.apply(this, arguments)
      }
      const AK = "0.9.4",
        jK = {
          DEBUG: !1,
          LIB_VERSION: AK,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: AK
        },
        hK = function(ww) {
          let {
            debugEnabled: dw
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const xw = {
            N(xw) {
              let sw;
              try {
                sw = typeof window > "u" ? void 0 : window
              } catch (ww) {
                return
              }
              for (var Kw = arguments.length, ow = new Array(Kw > 1 ? Kw - 1 : 0), vw = 1; vw < Kw; vw++) ow[vw - 1] = arguments[vw];
              sw && (jK.DEBUG || sw.POSTHOG_DEBUG || dw) && !cK(sw.console) && sw.console && ("__rrweb_original__" in sw.console[xw] ? sw.console[xw].__rrweb_original__ : sw.console[xw])(ww, ...ow)
            },
            debug() {
              for (var ww = arguments.length, dw = new Array(ww), sw = 0; sw < ww; sw++) dw[sw] = arguments[sw];
              xw.N("debug", ...dw)
            },
            info() {
              for (var ww = arguments.length, dw = new Array(ww), sw = 0; sw < ww; sw++) dw[sw] = arguments[sw];
              xw.N("log", ...dw)
            },
            warn() {
              for (var ww = arguments.length, dw = new Array(ww), sw = 0; sw < ww; sw++) dw[sw] = arguments[sw];
              xw.N("warn", ...dw)
            },
            error() {
              for (var ww = arguments.length, dw = new Array(ww), sw = 0; sw < ww; sw++) dw[sw] = arguments[sw];
              xw.N("error", ...dw)
            },
            critical() {
              for (var dw = arguments.length, xw = new Array(dw), sw = 0; sw < dw; sw++) xw[sw] = arguments[sw];
              console.error(ww, ...xw)
            },
            uninitializedWarning(ww) {
              xw.error(`You must initialize PostHog before calling ${ww}`)
            },
            createLogger: (dw, xw) => hK(`${ww} ${dw}`, xw)
          };
          return xw
        },
        qK = hK("[PostHog.js]"),
        uK = qK.createLogger;

      function rK(ww, dw) {
        if (!VK(ww))
          if (DK(ww)) ww.forEach(dw);
          else if (PK(ww)) ww.forEach(((ww, xw) => dw(ww, xw)));
        else
          for (const xw in ww) bK.call(ww, xw) && dw(ww[xw], xw)
      }

      function lK(ww, dw, xw, sw) {
        const {
          capture: Kw = !1,
          passive: ow = !0
        } = null != sw ? sw : {};
        null == ww || ww.addEventListener(dw, xw, {
          capture: Kw,
          passive: ow
        })
      }
      const kK = ["localhost", "127.0.0.1"],
        QK = ww => {
          const dw = null == OK ? void 0 : OK.createElement("a");
          return cK(dw) ? null : (dw.href = ww, dw)
        },
        RK = () => {},
        zK = ww => {
          var dw;
          if (YK(ww)) return null !== (dw = ww.__posthog_layer__) && void 0 !== dw ? dw : ww.__rrweb_layer__
        };

      function eK(ww, dw, xw) {
        try {
          if (!(dw in ww)) return RK;
          const sw = {
              next: ww[dw]
            },
            Kw = xw((function() {
              for (var ww = arguments.length, dw = new Array(ww), xw = 0; xw < ww; xw++) dw[xw] = arguments[xw];
              return sw.next.apply(this, dw)
            }));
          return YK(Kw) && (Kw.prototype = Kw.prototype || {}, Object.defineProperties(Kw, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: sw
            }
          })), ww[dw] = Kw, () => {
            if (ww[dw] === Kw) return void(ww[dw] = sw.next);
            let xw = ww[dw],
              ow = zK(xw);
            for (; ow;) {
              if (ow.next === Kw) return void(ow.next = sw.next);
              xw = ow.next, ow = zK(xw)
            }
          }
        } catch (ww) {
          return RK
        }
      }

      function GK(ww, dw) {
        var xw;
        const sw = function(ww) {
            try {
              return "string" == typeof ww ? new URL(ww).hostname : "url" in ww ? new URL(ww.url).hostname : ww.hostname
            } catch (ww) {
              return null
            }
          }(ww),
          Kw = {
            hostname: sw,
            isHostDenied: !1
          };
        if (!(null === (xw = dw.payloadHostDenyList) || void 0 === xw ? void 0 : xw.length) || !(null == sw ? void 0 : sw.trim().length)) return Kw;
        for (const ow of dw.payloadHostDenyList)
          if (sw.endsWith(ow)) return {
            hostname: sw,
            isHostDenied: !0
          };
        return Kw
      }

      function FK(ww) {
        var dw;
        const xw = null == oK || null === (dw = oK.location) || void 0 === dw ? void 0 : dw.href;
        return cK(xw) ? void 0 : function(ww, dw) {
          var xw;
          const sw = null == ww || null === (xw = ww.config) || void 0 === xw ? void 0 : xw.get_current_url;
          if (!YK(sw)) return dw;
          try {
            const ww = sw(dw);
            return MK(ww) && ww ? ww : dw
          } catch (ww) {
            return qK.error("Error in get_current_url, falling back to window.location.href", ww), dw
          }
        }(ww, xw)
      }
      const ZK = "$stored_person_properties",
        XK = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        BK = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        LK = [16, 15, 14, 13],
        gK = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        wo = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        xo = /[0-9A-Za-z_]/;

      function so(ww) {
        let dw = 0,
          xw = !1;
        for (let sw = ww.length - 1; sw >= 0; sw--) {
          let Kw = ww.charCodeAt(sw) - 48;
          xw && (Kw *= 2, Kw > 9 && (Kw -= 9)), dw += Kw, xw = !xw
        }
        return dw % 10 == 0
      }
      const Ko = 1e6;

      function oo(ww) {
        var dw;
        return Math.min(Ko, null !== (dw = ww.payloadSizeLimitBytes) && void 0 !== dw ? dw : Ko)
      }
      const vo = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: ww => ww,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: Ko,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        Oo = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        Wo = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        So = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        Co = ww => {
          VK(ww) || rK(Object.keys(ww), (dw => {
            (ww => {
              const dw = ww.toLowerCase();
              return Oo.includes(dw) || So.some((ww => dw.includes(ww)))
            })(dw) && (ww[dw] = "redacted")
          }))
        },
        Ho = ["/s/", "/e/", "/i/"];

      function bo(ww, dw, xw, sw) {
        if (VK(ww)) return ww;
        let Kw = (null == dw ? void 0 : dw["content-length"]) || function(ww) {
          return new Blob([ww]).size
        }(ww);
        return MK(Kw) && (Kw = parseInt(Kw)), Kw > xw ? `[SessionRecording] ${sw} body too large to record (${Kw} bytes)` : ww
      }

      function mo(ww, dw) {
        if (VK(ww)) return ww;
        let xw = ww;
        return function(ww) {
          let dw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (VK(ww)) return !1;
          if (MK(ww)) {
            if (ww = ww.trim(), dw ? XK.test((ww || "").replace(/[- ]/g, "")) : function(ww) {
                let dw;
                for (BK.lastIndex = 0; dw = BK.exec(ww);) {
                  const ww = dw[2];
                  if (!ww) continue;
                  const xw = ww.replace(/[- ]/g, "");
                  for (let dw = 0; xw.length > dw; dw++)
                    for (const ww of LK) {
                      const sw = dw + ww;
                      if (xw.length >= sw) {
                        const ww = xw.slice(dw, sw);
                        if (XK.test(ww) && so(ww)) return !0
                      }
                    }
                }
                return !1
              }(ww)) return !1;
            if (dw ? gK.test(ww) : function(ww) {
                let dw;
                for (wo.lastIndex = 0; dw = wo.exec(ww);) {
                  const ww = dw[1],
                    xw = dw[3];
                  if (!(ww && xw && xo.test(ww) && xo.test(xw))) return !0
                }
                return !1
              }(ww)) return !1
          }
          return !0
        }(xw, !1) || (xw = "[SessionRecording] " + dw + " body redacted"), rK(Wo, (ww => {
          (null == xw ? void 0 : xw.length) && -1 !== (null == xw ? void 0 : xw.indexOf(ww)) && (xw = "[SessionRecording] " + dw + " body redacted as might contain: " + ww)
        })), xw
      }
      const Do = new WeakSet,
        Yo = uK("[Recorder]"),
        to = ww => "navigation" === ww.entryType,
        co = ww => "resource" === ww.entryType,
        Mo = () => {};

      function no(ww, dw) {
        var xw;
        return to(dw) && "complete" === (null === (xw = ww.document) || void 0 === xw ? void 0 : xw.readyState) && dw.loadEventEnd > 0
      }

      function Vo(ww, dw) {
        return dw.recordInitialRequests ? ww.performance.getEntries().filter((xw => no(ww, xw) || co(xw) && dw.initiatorTypes.includes(xw.initiatorType))) : dw.performanceEntryTypeToObserve.includes("navigation") ? function(ww) {
          var dw;
          return "complete" !== (null === (dw = ww.document) || void 0 === dw ? void 0 : dw.readyState) ? [] : ww.performance.getEntriesByType("navigation").filter((dw => no(ww, dw)))
        }(ww) : []
      }

      function Io(ww, dw) {
        return !!dw && (NK(dw) || dw[ww])
      }

      function No(ww) {
        if ("undefined" == typeof Request) return !1;
        if (ww instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(ww)
        } catch (ww) {
          return !1
        }
      }
      const Po = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function yo(ww) {
        let {
          type: dw,
          recordBody: xw,
          headers: sw,
          url: Kw
        } = ww;

        function ow(ww) {
          const dw = Object.keys(sw).find((ww => "content-type" === ww.toLowerCase())),
            xw = dw && sw[dw];
          return ww.some((ww => null == xw ? void 0 : xw.toLowerCase().includes(ww)))
        }
        if (!xw) return !1;
        if (function ww(dw) {
            try {
              return "string" == typeof dw ? dw.startsWith("blob:") : dw instanceof URL ? "blob:" === dw.protocol : !!No(dw) && ww(dw.url)
            } catch (ww) {
              return !1
            }
          }(Kw)) return !1;
        if (ow(Po)) return !1;
        if (NK(xw)) return !0;
        if (DK(xw)) return ow(xw);
        const vw = xw[dw];
        return NK(vw) ? vw : ow(vw)
      }

      function Eo(ww, dw, xw, sw, Kw) {
        return fo.apply(this, arguments)
      }

      function fo() {
        return fo = ow((function*(ww, dw, xw, sw, Kw) {
          let ow = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (ow > 10) return Yo.warn("Failed to get performance entry for request", {
            url: xw,
            initiatorType: dw
          }), null;
          const vw = function(ww, dw) {
            for (let xw = ww.length - 1; xw >= 0; xw -= 1)
              if (dw(ww[xw])) return ww[xw]
          }(ww.performance.getEntriesByName(xw), (ww => co(ww) && ww.initiatorType === dw && (cK(sw) || ww.startTime >= sw) && (cK(Kw) || Kw >= ww.startTime)));
          return vw || (yield new Promise((ww => setTimeout(ww, 50 * ow))), Eo(ww, dw, xw, sw, Kw, ow + 1))
        })), fo.apply(this, arguments)
      }

      function Jo(ww) {
        let {
          body: dw,
          options: xw,
          url: sw
        } = ww;
        if (VK(dw)) return null;
        const {
          hostname: Kw,
          isHostDenied: ow
        } = GK(sw, xw);
        if (ow) return Kw + " is in deny list";
        if (MK(dw)) return dw;
        if ((ww => "u" > typeof Document && ww instanceof Document)(dw)) return dw.textContent;
        if (PK(dw)) return function(ww) {
          let dw, xw, sw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const Kw = [];
          return rK(ww, (function(ww, sw) {
            cK(ww) || cK(sw) || "undefined" === sw || (dw = encodeURIComponent((ww => ww instanceof File)(ww) ? ww.name : ww.toString()), xw = encodeURIComponent(sw), Kw[Kw.length] = xw + "=" + dw)
          })), Kw.join(sw)
        }(dw);
        if (tK(dw)) try {
          return JSON.stringify(dw)
        } catch (dw) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(dw)
      }

      function po(ww, dw) {
        let {
          entry: xw,
          method: Kw,
          status: ow,
          networkRequest: vw,
          isInitial: Ow,
          start: Ww,
          end: Sw,
          url: Cw,
          initiatorType: Hw
        } = dw;
        Ww = xw ? xw.startTime : Ww, Sw = xw ? xw.responseEnd : Sw;
        const bw = Math.floor(Date.now() - ww.performance.now()),
          mw = Math.floor(bw + (Ww || 0)),
          Dw = [sw(sw({}, xw ? JSON.parse(JSON.stringify(xw.toJSON())) : {
            name: Cw
          }), {}, {
            startTime: cK(Ww) ? void 0 : Math.round(Ww),
            endTime: cK(Sw) ? void 0 : Math.round(Sw),
            timeOrigin: bw,
            timestamp: mw,
            method: Kw,
            initiatorType: Hw || (xw ? xw.initiatorType : void 0),
            status: ow,
            requestHeaders: vw.requestHeaders,
            requestBody: vw.requestBody,
            responseHeaders: vw.responseHeaders,
            responseBody: vw.responseBody,
            isInitial: Ow
          })];
        if ((ww => !nK(ww) && ("navigation" === ww.entryType || "resource" === ww.entryType))(xw))
          for (const sw of xw.serverTiming || []) Dw.push({
            timeOrigin: bw,
            timestamp: mw,
            startTime: Math.round(xw.startTime),
            name: sw.name,
            duration: sw.duration,
            entryType: "serverTiming"
          });
        return Dw
      }
      const To = ["video/", "audio/"];

      function Uo(ww) {
        return tK(ww) && YK(ww.getReader) && YK(ww.tee)
      }
      const io = "[SessionReplay] Timeout while trying to read body",
        ao = "[SessionReplay] Failed to read body";

      function Ao(ww) {
        return `${ao}: ${ww}`
      }

      function jo(ww) {
        return `[SessionReplay] Body too large to record (> ${ww} bytes)`
      }

      function ho(ww, dw) {
        if (!dw.streamNetworkBody) return function(ww) {
          return new Promise((dw => {
            const xw = setTimeout((() => dw(io)), 500);
            try {
              ww.clone().text().then((ww => dw(ww)), (ww => dw(Ao(ww)))).finally((() => clearTimeout(xw)))
            } catch (ww) {
              clearTimeout(xw), dw(ao)
            }
          }))
        }(ww);
        const xw = oo(dw);
        return function(ww, dw) {
          try {
            var xw, sw;
            const Kw = null === (xw = ww.headers) || void 0 === xw || null === (sw = xw.get) || void 0 === sw ? void 0 : sw.call(xw, "content-length");
            if (!Kw) return !1;
            const ow = parseInt(Kw, 10);
            return Number.isFinite(ow) && ow > dw
          } catch (ww) {
            return !1
          }
        }(ww, xw) ? Promise.resolve(jo(xw)) : function(ww, dw) {
          return new Promise((xw => {
            let sw, Kw = !1;

            function ow() {
              try {
                null == sw || sw.cancel().catch((() => {}))
              } catch (ww) {}
            }

            function vw(ww) {
              Kw || (Kw = !0, clearTimeout(Ow), ow(), xw(ww))
            }
            const Ow = setTimeout((() => vw(io)), 500);
            let Ww;
            try {
              Ww = ww.clone()
            } catch (ww) {
              return void vw(ao)
            }
            const Sw = Ww.body;
            if (!Uo(Sw) || "undefined" == typeof TextDecoder) {
              try {
                Ww.text().then((ww => vw(ww)), (ww => vw(Ao(ww))))
              } catch (ww) {
                vw(ao)
              }
              return
            }
            try {
              sw = Sw.getReader()
            } catch (ww) {
              return void vw(ao)
            }
            const Cw = [];
            let Hw = 0;
            ! function ww() {
              sw.read().then((xw => {
                let {
                  done: sw,
                  value: Ow
                } = xw;
                if (Kw) ow();
                else if (sw) vw((new TextDecoder).decode(function(ww, dw) {
                  const xw = new Uint8Array(dw);
                  let sw = 0;
                  for (const Kw of ww) xw.set(Kw, sw), sw += Kw.byteLength;
                  return xw
                }(Cw, Hw)));
                else {
                  if (Ow) {
                    if (Hw + Ow.byteLength > dw) return void vw(jo(dw));
                    Hw += Ow.byteLength, Cw.push(Ow)
                  }
                  ww()
                }
              }), (ww => vw(Ao(ww))))
            }()
          }))
        }(ww, xw)
      }

      function qo(ww) {
        return uo.apply(this, arguments)
      }

      function uo() {
        return (uo = ow((function*(ww) {
          let {
            r: dw,
            options: xw,
            url: sw
          } = ww;
          const {
            hostname: Kw,
            isHostDenied: ow
          } = GK(sw, xw);
          return ow ? Promise.resolve(Kw + " is in deny list") : ho(dw, xw)
        }))).apply(this, arguments)
      }

      function ro(ww) {
        return ko.apply(this, arguments)
      }

      function ko() {
        return (ko = ow((function*(ww) {
          let {
            r: dw,
            options: xw,
            url: sw
          } = ww;
          const Kw = function(ww) {
            let {
              r: dw,
              options: xw,
              url: sw
            } = ww;
            var Kw;
            if ("chunked" === dw.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const ow = null === (Kw = dw.headers.get("Content-Type")) || void 0 === Kw ? void 0 : Kw.toLowerCase(),
              vw = To.some((ww => null == ow ? void 0 : ow.startsWith(ww)));
            if (ow && vw) return `Content-Type ${ow} is not supported`;
            const {
              hostname: Ow,
              isHostDenied: Ww
            } = GK(sw, xw);
            return Ww ? Ow + " is in deny list" : null
          }({
            r: dw,
            options: xw,
            url: sw
          });
          return nK(Kw) ? ho(dw, xw) : Promise.resolve(Kw)
        }))).apply(this, arguments)
      }
      let Qo = null;

      function Ro(ww, dw, xw) {
        if (!("performance" in dw)) return () => {};
        if (Qo) return Yo.warn("Network observer already initialised, doing nothing"), () => {};
        const Kw = xw ? Object.assign({}, vo, xw) : vo;
        let vw = !0,
          Ow = !1;
        const Ww = dw => {
            if (!vw) return;
            const xw = [];
            let ow = !1;
            dw.requests.forEach((ww => {
              const dw = "serverTiming" === ww.entryType;
              if (dw && ow) return;
              let sw;
              try {
                sw = Kw.maskRequestFn(ww)
              } catch (ww) {
                return Ow || (Ow = !0, Yo.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(dw || (ow = !0))
              }
              dw || (ow = !sw || (ww => !!ww && Do.has(ww))(sw)), sw && xw.push(sw)
            })), xw.length > 0 && ww(sw(sw({}, dw), {}, {
              requests: xw
            }))
          },
          Sw = function(ww, dw, xw) {
            try {
              ww({
                requests: Vo(dw, xw).flatMap((ww => po(dw, {
                  entry: ww,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (ww) {
              Yo.error("Failed to capture initial performance entries for network capture", ww)
            }
            const sw = dw.PerformanceObserver,
              Kw = null == sw ? void 0 : sw.supportedEntryTypes;
            if (!sw || !DK(Kw)) return;
            const ow = Kw.filter((ww => xw.performanceEntryTypeToObserve.includes(ww)));
            if (!ow.length) return;
            const vw = new sw((sw => {
              ww({
                requests: sw.getEntries().filter((ww => to(ww) || co(ww) && xw.initiatorTypes.includes(ww.initiatorType) && (ww => !xw.recordBody && !xw.recordHeaders || "xmlhttprequest" !== ww.initiatorType && "fetch" !== ww.initiatorType)(ww))).flatMap((ww => po(dw, {
                  entry: ww,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return vw.observe({
              entryTypes: ow
            }), () => {
              vw.disconnect()
            }
          }(Ww, dw, Kw),
          Cw = Kw.recordHeaders || Kw.recordBody;
        if (!Sw && !Cw) return vw = !1, Mo;
        let Hw = () => {},
          bw = () => {};
        return Cw && (Hw = function(ww, dw, xw) {
          if (!xw.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const sw = Io("request", xw.recordHeaders),
            Kw = Io("response", xw.recordHeaders),
            ow = eK(dw.XMLHttpRequest.prototype, "open", (ow => function(vw, Ow) {
              let Ww = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                Sw = arguments.length > 3 ? arguments[3] : void 0,
                Cw = arguments.length > 4 ? arguments[4] : void 0;
              const Hw = this;
              try {
                const ow = new Request(Ow),
                  Ww = {};
                let Sw, Cw;
                const bw = {},
                  mw = Hw.setRequestHeader.bind(Hw);
                Hw.setRequestHeader = (ww, dw) => (bw[ww] = dw, mw(ww, dw)), sw && (Ww.requestHeaders = bw);
                const Dw = Hw.send.bind(Hw);
                Hw.send = ww => (yo({
                  type: "request",
                  headers: bw,
                  url: Ow,
                  recordBody: xw.recordBody
                }) && (Ww.requestBody = Jo({
                  body: ww,
                  options: xw,
                  url: Ow
                })), Sw = dw.performance.now(), Dw(ww));
                const Yw = () => {
                    Hw.removeEventListener("readystatechange", tw), Hw.removeEventListener("error", Yw), Hw.removeEventListener("abort", Yw), Hw.removeEventListener("timeout", Yw)
                  },
                  tw = () => {
                    if (Hw.readyState !== Hw.DONE) return;
                    Yw(), Cw = dw.performance.now();
                    const sw = {};
                    Hw.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((ww => {
                      const dw = ww.split(": "),
                        xw = dw.shift(),
                        Kw = dw.join(": ");
                      xw && (sw[xw] = Kw)
                    })), Kw && (Ww.responseHeaders = sw), yo({
                      type: "response",
                      headers: sw,
                      url: Ow,
                      recordBody: xw.recordBody
                    }) && (Ww.responseBody = Jo({
                      body: Hw.response,
                      options: xw,
                      url: Ow
                    })), Eo(dw, "xmlhttprequest", ow.url, Sw, Cw).then((xw => {
                      ww({
                        requests: po(dw, {
                          entry: xw,
                          method: vw,
                          status: null == Hw ? void 0 : Hw.status,
                          networkRequest: Ww,
                          start: Sw,
                          end: Cw,
                          url: Ow.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                Hw.addEventListener("readystatechange", tw), Hw.addEventListener("error", Yw), Hw.addEventListener("abort", Yw), Hw.addEventListener("timeout", Yw)
              } catch (ww) {
                Yo.error("Failed to instrument XHR for network capture", ww)
              }
              ow.call(Hw, vw, Ow.toString(), Ww, Sw, Cw)
            }));
          return () => {
            ow()
          }
        }(Ww, dw, Kw), bw = !0 === Kw.captureFetchSynchronously ? function(ww, dw, xw) {
          if (!xw.initiatorTypes.includes("fetch")) return () => {};
          const sw = Io("request", xw.recordHeaders),
            Kw = Io("response", xw.recordHeaders),
            vw = eK(dw, "fetch", (vw => function(Ow, Ww) {
              let Sw;
              try {
                Sw = new Request(Ow, Ww)
              } catch (ww) {
                Yo.error("Failed to instrument fetch for network capture", ww);
                try {
                  return Promise.resolve(vw(Ow, Ww))
                } catch (ww) {
                  return new Promise(((xw, sw) => sw(ww)))
                }
              }
              const Cw = {};
              let Hw, bw;
              const mw = ow((function*() {
                  try {
                    const ww = {};
                    Sw.headers.forEach(((dw, xw) => {
                      ww[xw] = dw
                    })), sw && (Cw.requestHeaders = ww), !Uo(null == Ww ? void 0 : Ww.body) && yo({
                      type: "request",
                      headers: ww,
                      url: Ow,
                      recordBody: xw.recordBody
                    }) && (Cw.requestBody = yield qo({
                      r: Sw,
                      options: xw,
                      url: Ow
                    }))
                  } catch (ww) {
                    Yo.error("Failed to record fetch request for network capture", ww)
                  }
                }))(),
                Dw = (Yw = ow((function*(ww) {
                  try {
                    const dw = {};
                    ww.headers.forEach(((ww, xw) => {
                      dw[xw] = ww
                    })), Kw && (Cw.responseHeaders = dw), yo({
                      type: "response",
                      headers: dw,
                      url: Ow,
                      recordBody: xw.recordBody
                    }) && (Cw.responseBody = yield ro({
                      r: ww,
                      options: xw,
                      url: Ow
                    }))
                  } catch (ww) {
                    Yo.error("Failed to record fetch response for network capture", ww)
                  }
                })), function(ww) {
                  return Yw.apply(this, arguments)
                });
              var Yw;
              try {
                Hw = dw.performance.now()
              } catch (ww) {}
              let tw;
              try {
                tw = No(Ow) ? vw(Sw) : vw(Ow, Ww)
              } catch (ww) {
                tw = new Promise(((xw, sw) => sw(ww)))
              }
              const Mw = Promise.resolve(tw).then((ww => {
                try {
                  bw = dw.performance.now()
                } catch (ww) {}
                return {
                  status: "fulfilled",
                  response: ww
                }
              }), (ww => ({
                status: "rejected",
                error: ww
              })));
              return ow((function*() {
                let xw;
                try {
                  yield mw;
                  const ww = yield Mw;
                  if ("rejected" === ww.status) throw ww.error;
                  return xw = ww.response, yield Dw(xw), xw
                } finally {
                  (sw = xw, Eo(dw, "fetch", Sw.url, Hw, bw).then((xw => {
                    ww({
                      requests: po(dw, {
                        entry: xw,
                        method: Sw.method,
                        status: null == sw ? void 0 : sw.status,
                        networkRequest: Cw,
                        start: Hw,
                        end: bw,
                        url: Sw.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var sw
              }))()
            }));
          return () => {
            vw()
          }
        }(Ww, dw, Kw) : function(ww, dw, xw) {
          if (!xw.initiatorTypes.includes("fetch")) return () => {};
          const sw = Io("request", xw.recordHeaders),
            Kw = Io("response", xw.recordHeaders),
            vw = eK(dw, "fetch", (vw => function() {
              var Ow = ow((function*(ow, Ow) {
                let Ww, Sw;
                try {
                  Ww = new Request(ow, Ow)
                } catch (ww) {
                  return Yo.error("Failed to instrument fetch for network capture", ww), vw(ow, Ow)
                }
                const Cw = {};
                let Hw, bw;
                try {
                  try {
                    const ww = {};
                    Ww.headers.forEach(((dw, xw) => {
                      ww[xw] = dw
                    })), sw && (Cw.requestHeaders = ww), !Uo(null == Ow ? void 0 : Ow.body) && yo({
                      type: "request",
                      headers: ww,
                      url: ow,
                      recordBody: xw.recordBody
                    }) && (Cw.requestBody = yield qo({
                      r: Ww,
                      options: xw,
                      url: ow
                    }))
                  } catch (ww) {
                    Yo.error("Failed to record fetch request for network capture", ww)
                  }
                  Hw = dw.performance.now(), Sw = No(ow) ? yield vw(Ww): yield vw(ow, Ow), bw = dw.performance.now();
                  try {
                    const ww = {};
                    Sw.headers.forEach(((dw, xw) => {
                      ww[xw] = dw
                    })), Kw && (Cw.responseHeaders = ww), yo({
                      type: "response",
                      headers: ww,
                      url: ow,
                      recordBody: xw.recordBody
                    }) && (Cw.responseBody = yield ro({
                      r: Sw,
                      options: xw,
                      url: ow
                    }))
                  } catch (ww) {
                    Yo.error("Failed to record fetch response for network capture", ww)
                  }
                  return Sw
                } finally {
                  Eo(dw, "fetch", Ww.url, Hw, bw).then((xw => {
                    ww({
                      requests: po(dw, {
                        entry: xw,
                        method: Ww.method,
                        status: null == Sw ? void 0 : Sw.status,
                        networkRequest: Cw,
                        start: Hw,
                        end: bw,
                        url: Ww.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(ww, dw) {
                return Ow.apply(this, arguments)
              }
            }()));
          return () => {
            vw()
          }
        }(Ww, dw, Kw)), Qo = () => {
          vw = !1, null == Sw || Sw(), Hw(), bw(), Qo = null
        }, Qo
      }
      const zo = "$replay_override_sampling",
        eo = "$replay_override_linked_flag",
        Go = "$replay_override_url_trigger",
        Fo = "$replay_override_event_trigger",
        Zo = "$session_is_sampled",
        Xo = "$session_recording_url_trigger_activated_session",
        Bo = "$session_recording_event_trigger_activated_session",
        Lo = "$posthog_sr_group_event_trigger_",
        go = "$posthog_sr_group_url_trigger_",
        wv = "$sess_rec_flush_size",
        dv = "$sdk_debug_replay_event_trigger_status",
        xv = "$sdk_debug_replay_linked_flag_trigger_status",
        sv = "$sdk_debug_replay_matched_recording_trigger_groups",
        Kv = "$sdk_debug_replay_pending_trigger_conditions",
        ov = "$sdk_debug_replay_remote_trigger_matching_config",
        vv = "$sdk_debug_replay_trigger_groups_count",
        Ov = "$sdk_debug_replay_url_trigger_status",
        Wv = "$sdk_debug_rrweb_attached",
        Sv = "$sdk_debug_rrweb_start_attempted",
        Cv = "$session_recording_start_reason",
        Hv = "disabled",
        bv = "sampled",
        mv = "active",
        Dv = "buffering",
        Yv = "paused",
        tv = "rrweb_error",
        cv = "trigger_activated",
        Mv = "trigger_pending",
        nv = "trigger_disabled";

      function Vv(ww, dw, xw, sw, Kw, ow) {
        return 0 === dw ? nv : (null == ww ? void 0 : ww.get_property(xw ? sw + xw : Kw)) === ow ? cv : Mv
      }

      function Iv(ww, dw, xw) {
        return dw.some((dw => {
          var sw;
          return "regex" === dw.matching && (null !== (sw = null == xw ? void 0 : xw.get(dw.url)) && void 0 !== sw ? sw : new RegExp(dw.url)).test(ww)
        }))
      }

      function Nv(ww) {
        return ww.includes("trigger_activated") ? cv : ww.includes("trigger_pending") ? Mv : nv
      }

      function Pv(ww) {
        const dw = new Set(ww);
        switch (dw.delete(nv), dw.size) {
          case 0:
            return nv;
          case 1:
            return Array.from(dw)[0];
          default:
            return Mv
        }
      }
      var yv = class {
          constructor(ww) {
            this.q = ww
          }
          triggerStatus(ww) {
            return Nv(this.q.map((dw => dw.triggerStatus(ww))))
          }
          triggerStatusNoSideEffects(ww) {
            return Nv(this.q.map((dw => dw.triggerStatusNoSideEffects(ww))))
          }
          stop() {
            this.q.forEach((ww => ww.stop()))
          }
        },
        Ev = class {
          constructor(ww) {
            this.q = ww
          }
          triggerStatus(ww) {
            return Pv(this.q.map((dw => dw.triggerStatus(ww))))
          }
          triggerStatusNoSideEffects(ww) {
            return Pv(this.q.map((dw => dw.triggerStatusNoSideEffects(ww))))
          }
          stop() {
            this.q.forEach((ww => ww.stop()))
          }
        },
        fv = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return cv
          }
          stop() {}
        };
      const Jv = ww => "sessionRecording" in ww;
      var pv = class {
          constructor(ww, dw) {
            this._instance = ww, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = dw
          }
          onConfig(ww) {
            var dw, xw;
            this.j = (Jv(ww) ? tK(ww.sessionRecording) ? null === (dw = ww.sessionRecording) || void 0 === dw ? void 0 : dw.urlTriggers : [] : null == ww ? void 0 : ww.urlTriggers) || [], this.B = (Jv(ww) ? tK(ww.sessionRecording) ? null === (xw = ww.sessionRecording) || void 0 === xw ? void 0 : xw.urlBlocklist : [] : null == ww ? void 0 : ww.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const ww of this.j)
              if ("regex" === ww.matching && !this.H.has(ww.url)) try {
                this.H.set(ww.url, new RegExp(ww.url))
              } catch (dw) {
                qK.error("Invalid URL trigger regex pattern:", ww.url, dw)
              }
            for (const ww of this.B)
              if ("regex" === ww.matching && !this.U.has(ww.url)) try {
                this.U.set(ww.url, new RegExp(ww.url))
              } catch (dw) {
                qK.error("Invalid URL blocklist regex pattern:", ww.url, dw)
              }
          }
          onRemoteConfig(ww) {
            this.onConfig(ww)
          }
          Z(ww) {
            return Vv(this._instance, this.j.length, this.V, go, Xo, ww)
          }
          triggerStatus(ww) {
            const dw = this.triggerStatusNoSideEffects(ww);
            return this._instance.register_for_session({
              [Ov]: dw
            }), dw
          }
          triggerStatusNoSideEffects(ww) {
            return this.Z(ww)
          }
          isCurrentUrlBlocked() {
            const ww = FK(this._instance);
            if (!ww) return !1;
            try {
              return Iv(ww, this.B, this.U)
            } catch (ww) {
              return !0
            }
          }
          checkUrlBlocklist(ww, dw) {
            const xw = FK(this._instance);
            if (!xw) return;
            if (xw === this.W) return;
            this.W = xw;
            const sw = this.urlBlocked,
              Kw = Iv(xw, this.B, this.U);
            sw && Kw || (Kw && !sw ? ww() : !Kw && sw && dw())
          }
          checkUrlTriggerConditions(ww, dw, xw, sw) {
            const Kw = FK(this._instance);
            if (!Kw) return;
            if (Kw === this.W) return;
            this.W = Kw;
            const ow = this.urlBlocked,
              vw = Iv(Kw, this.B, this.U);
            vw && !ow ? ww() : !vw && ow && dw();
            const Ow = this.Z(sw) === cv,
              Ww = Iv(Kw, this.j, this.H);
            !Ow && Ww && xw("url", Kw)
          }
          stop() {
            this.W = ""
          }
        },
        Tv = class {
          constructor(ww) {
            this._instance = ww, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const ww = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [xv]: ww
            }), ww
          }
          triggerStatusNoSideEffects() {
            let ww = Mv;
            return VK(this.linkedFlag) && (ww = nv), this.linkedFlagSeen && (ww = cv), ww
          }
          onConfig(ww, dw) {
            var xw;
            if (this.linkedFlag = (Jv(ww) ? tK(ww.sessionRecording) ? null === (xw = ww.sessionRecording) || void 0 === xw ? void 0 : xw.linkedFlag : null : null == ww ? void 0 : ww.linkedFlag) || null, !VK(this.linkedFlag) && !this.linkedFlagSeen) {
              const ww = MK(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                xw = MK(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((sw, Kw) => {
                let ow = !1;
                if (tK(Kw) && ww in Kw) {
                  const dw = Kw[ww];
                  ow = NK(dw) ? !0 === dw : xw ? dw === xw : !!dw
                }
                const vw = ow && !this.linkedFlagSeen;
                this.linkedFlagSeen = ow, vw && dw(ww, xw)
              }))
            }
          }
          onRemoteConfig(ww, dw) {
            this.onConfig(ww, dw)
          }
          stop() {
            this.J()
          }
        },
        Uv = class {
          constructor(ww, dw) {
            this._instance = ww, this.K = [], this.V = dw
          }
          onConfig(ww) {
            var dw;
            this.K = (Jv(ww) ? tK(ww.sessionRecording) ? null === (dw = ww.sessionRecording) || void 0 === dw ? void 0 : dw.eventTriggers : [] : null == ww ? void 0 : ww.eventTriggers) || []
          }
          onRemoteConfig(ww) {
            this.onConfig(ww)
          }
          X(ww) {
            return Vv(this._instance, this.K.length, this.V, Lo, Bo, ww)
          }
          triggerStatus(ww) {
            const dw = this.triggerStatusNoSideEffects(ww);
            return this._instance.register_for_session({
              [dv]: dw
            }), dw
          }
          triggerStatusNoSideEffects(ww) {
            return this.X(ww)
          }
          checkEventTriggerConditions(ww, dw, xw) {
            if (0 === this.K.length) return;
            const sw = this.X(xw) === cv,
              Kw = this.K.includes(ww);
            !sw && Kw && dw("event", ww)
          }
          stop() {}
        },
        iv = class {
          constructor(ww, dw, xw) {
            if (this._instance = ww, this.group = dw, this.Y = new pv(ww, dw.id), this.tt = new Uv(ww, dw.id), this.et = new Tv(ww), dw.conditions.events && dw.conditions.events.length > 0 || dw.conditions.urls && dw.conditions.urls.length > 0 || dw.conditions.flag) {
              const ww = (dw.conditions.events || []).map((ww => ww.name)),
                sw = {
                  urlTriggers: dw.conditions.urls || [],
                  eventTriggers: ww,
                  linkedFlag: dw.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(sw), this.tt.onConfig(sw), this.et.onConfig(sw, xw);
              const Kw = [this.tt, this.Y, this.et];
              this.nt = "any" === dw.conditions.matchType ? new yv(Kw) : new Ev(Kw)
            } else this.nt = new fv
          }
          triggerStatus(ww) {
            return this.nt.triggerStatus(ww)
          }
          triggerStatusNoSideEffects(ww) {
            return this.nt.triggerStatusNoSideEffects(ww)
          }
          getPendingTriggerConditions(ww) {
            return "trigger_pending" !== this.triggerStatusNoSideEffects(ww) ? [] : [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(ww)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(ww)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((ww => {
              let {
                status: dw
              } = ww;
              return dw === Mv
            })).map((ww => {
              let {
                label: dw
              } = ww;
              return dw
            }))
          }
          checkEventTriggerConditions(ww, dw, xw) {
            this.tt.checkEventTriggerConditions(ww, dw, xw)
          }
          checkUrlTriggerConditions(ww, dw, xw, sw) {
            this.Y.checkUrlTriggerConditions(ww, dw, xw, sw)
          }
          activateTrigger(ww, dw) {
            var xw;
            const sw = "url" === ww ? go + this.group.id : Lo + this.group.id;
            null === (xw = this._instance.persistence) || void 0 === xw || xw.register({
              [sw]: dw
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function av(ww) {
        if (ww.rrwebError) return tv;
        if (!ww.receivedFlags) return Dv;
        if (!ww.isRecordingEnabled) return Hv;
        if (ww.urlTriggerMatching.urlBlocked) return Yv;
        const dw = !0 === ww.isSampled,
          xw = new yv([ww.eventTriggerMatching, ww.urlTriggerMatching, ww.linkedFlagMatching]).triggerStatus(ww.sessionId);
        return dw ? bv : "trigger_activated" === xw ? mv : "trigger_pending" === xw ? Dv : !1 === ww.isSampled ? Hv : mv
      }

      function Av(ww) {
        if (ww.rrwebError) return tv;
        if (!ww.receivedFlags) return Dv;
        if (!ww.isRecordingEnabled) return Hv;
        if (ww.urlTriggerMatching.urlBlocked) return Yv;
        const dw = new Ev([ww.eventTriggerMatching, ww.urlTriggerMatching, ww.linkedFlagMatching]).triggerStatus(ww.sessionId),
          xw = dw !== nv,
          sw = NK(ww.isSampled);
        return xw && "trigger_pending" === dw ? Dv : xw && "trigger_disabled" === dw || sw && !ww.isSampled ? Hv : !0 === ww.isSampled ? bv : mv
      }

      function jv() {
        const ww = [];
        return function(dw, xw) {
          if (tK(xw) || DK(xw)) {
            for (; ww.length > 0 && ww[ww.length - 1] !== this;) ww.pop();
            return ww.includes(xw) ? "[Circular]" : (ww.push(xw), xw)
          }
          return xw
        }
      }

      function hv(ww) {
        try {
          const dw = JSON.stringify(ww, jv());
          return dw ? new Blob([dw]).size : 0
        } catch (ww) {
          return -1
        }
      }

      function qv(ww) {
        if (nK(ww)) return 4;
        if (cK(ww)) return 0;
        switch (typeof ww) {
          case "string":
            return ww.length + 2;
          case "number":
            return String(ww).length;
          case "boolean":
            return ww ? 4 : 5;
          case "object": {
            if (DK(ww)) {
              let dw = 2;
              for (let xw = 0; ww.length > xw; xw++) {
                xw > 0 && (dw += 1);
                const sw = ww[xw];
                dw += cK(sw) || nK(sw) ? 4 : qv(sw)
              }
              return dw
            }
            const dw = ww;
            let xw = 2,
              sw = !0;
            for (const ww in dw) {
              if (!{}.hasOwnProperty.call(dw, ww)) continue;
              const Kw = dw[ww];
              cK(Kw) || (sw || (xw += 1), sw = !1, xw += ww.length + 3 + qv(Kw))
            }
            return xw
          }
          default:
            return 0
        }
      }

      function uv(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (ww.size >= dw && ww.data.length > 1) {
          const dw = Math.floor(ww.data.length / 2),
            xw = ww.sizes.slice(0, dw),
            sw = ww.sizes.slice(dw);
          return [uv({
            size: xw.reduce(((ww, dw) => ww + dw), 0),
            data: ww.data.slice(0, dw),
            sizes: xw,
            sessionId: ww.sessionId,
            windowId: ww.windowId
          }), uv({
            size: sw.reduce(((ww, dw) => ww + dw), 0),
            data: ww.data.slice(dw),
            sizes: sw,
            sessionId: ww.sessionId,
            windowId: ww.windowId
          })].flatMap((ww => ww))
        }
        return [ww]
      }
      var rv = Uint8Array,
        lv = Uint16Array,
        kv = Uint32Array,
        Qv = new rv([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        Rv = new rv([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        zv = new rv([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        ev = function(ww, dw) {
          for (var xw = new lv(31), sw = 0; 31 > sw; ++sw) xw[sw] = dw += 1 << ww[sw - 1];
          var Kw = new kv(xw[30]);
          for (sw = 1; 30 > sw; ++sw)
            for (var ow = xw[sw]; xw[sw + 1] > ow; ++ow) Kw[ow] = ow - xw[sw] << 5 | sw;
          return [xw, Kw]
        },
        Gv = ev(Qv, 2),
        Fv = Gv[1];
      Gv[0][28] = 258, Fv[258] = 28;
      for (var Zv = ev(Rv, 0)[1], Xv = new lv(32768), Bv = 0; 32768 > Bv; ++Bv) {
        var Lv = (43690 & Bv) >>> 1 | (21845 & Bv) << 1;
        Xv[Bv] = ((65280 & (Lv = (61680 & (Lv = (52428 & Lv) >>> 2 | (13107 & Lv) << 2)) >>> 4 | (3855 & Lv) << 4)) >>> 8 | (255 & Lv) << 8) >>> 1
      }
      var gv = function(ww, dw, xw) {
          for (var sw = ww.length, Kw = 0, ow = new lv(dw); sw > Kw; ++Kw) ++ow[ww[Kw] - 1];
          var vw, Ow = new lv(dw);
          for (Kw = 0; dw > Kw; ++Kw) Ow[Kw] = Ow[Kw - 1] + ow[Kw - 1] << 1;
          if (xw) {
            vw = new lv(1 << dw);
            var Ww = 15 - dw;
            for (Kw = 0; sw > Kw; ++Kw)
              if (ww[Kw])
                for (var Sw = Kw << 4 | ww[Kw], Cw = dw - ww[Kw], Hw = Ow[ww[Kw] - 1]++ << Cw, bw = Hw | (1 << Cw) - 1; bw >= Hw; ++Hw) vw[Xv[Hw] >>> Ww] = Sw
          } else
            for (vw = new lv(sw), Kw = 0; sw > Kw; ++Kw) vw[Kw] = Xv[Ow[ww[Kw] - 1]++] >>> 15 - ww[Kw];
          return vw
        },
        wO = new rv(288);
      for (Bv = 0; 144 > Bv; ++Bv) wO[Bv] = 8;
      for (Bv = 144; 256 > Bv; ++Bv) wO[Bv] = 9;
      for (Bv = 256; 280 > Bv; ++Bv) wO[Bv] = 7;
      for (Bv = 280; 288 > Bv; ++Bv) wO[Bv] = 8;
      var dO = new rv(32);
      for (Bv = 0; 32 > Bv; ++Bv) dO[Bv] = 5;
      var xO = gv(wO, 9, 0),
        sO = gv(dO, 5, 0),
        KO = function(ww) {
          return (ww / 8 | 0) + (7 & ww && 1)
        },
        oO = function(ww, dw, xw) {
          (null == dw || 0 > dw) && (dw = 0), (null == xw || xw > ww.length) && (xw = ww.length);
          var sw = new(ww instanceof lv ? lv : ww instanceof kv ? kv : rv)(xw - dw);
          return sw.set(ww.subarray(dw, xw)), sw
        },
        vO = function(ww, dw, xw) {
          var sw = dw / 8 | 0;
          ww[sw] |= xw <<= 7 & dw, ww[sw + 1] |= xw >>> 8
        },
        OO = function(ww, dw, xw) {
          var sw = dw / 8 | 0;
          ww[sw] |= xw <<= 7 & dw, ww[sw + 1] |= xw >>> 8, ww[sw + 2] |= xw >>> 16
        },
        WO = function(ww, dw) {
          for (var xw = [], sw = 0; ww.length > sw; ++sw) ww[sw] && xw.push({
            s: sw,
            f: ww[sw]
          });
          var Kw = xw.length,
            ow = xw.slice();
          if (!Kw) return [new rv(0), 0];
          if (1 == Kw) {
            var vw = new rv(xw[0].s + 1);
            return vw[xw[0].s] = 1, [vw, 1]
          }
          xw.sort((function(ww, dw) {
            return ww.f - dw.f
          })), xw.push({
            s: -1,
            f: 25001
          });
          var Ow = xw[0],
            Ww = xw[1],
            Sw = 0,
            Cw = 1,
            Hw = 2;
          for (xw[0] = {
              s: -1,
              f: Ow.f + Ww.f,
              l: Ow,
              r: Ww
            }; Cw != Kw - 1;) Ow = xw[xw[Hw].f > xw[Sw].f ? Sw++ : Hw++], Ww = xw[Sw != Cw && xw[Hw].f > xw[Sw].f ? Sw++ : Hw++], xw[Cw++] = {
            s: -1,
            f: Ow.f + Ww.f,
            l: Ow,
            r: Ww
          };
          var bw = ow[0].s;
          for (sw = 1; Kw > sw; ++sw) ow[sw].s > bw && (bw = ow[sw].s);
          var mw = new lv(bw + 1),
            Dw = SO(xw[Cw - 1], mw, 0);
          if (Dw > dw) {
            sw = 0;
            var Yw = 0,
              tw = Dw - dw,
              Mw = 1 << tw;
            for (ow.sort((function(ww, dw) {
                return mw[dw.s] - mw[ww.s] || ww.f - dw.f
              })); Kw > sw; ++sw) {
              var nw = ow[sw].s;
              if (dw >= mw[nw]) break;
              Yw += Mw - (1 << Dw - mw[nw]), mw[nw] = dw
            }
            for (Yw >>>= tw; Yw > 0;) {
              var Vw = ow[sw].s;
              dw > mw[Vw] ? Yw -= 1 << dw - mw[Vw]++ - 1 : ++sw
            }
            for (; sw >= 0 && Yw; --sw) {
              var Iw = ow[sw].s;
              mw[Iw] == dw && (--mw[Iw], ++Yw)
            }
            Dw = dw
          }
          return [new rv(mw), Dw]
        },
        SO = function(ww, dw, xw) {
          return -1 == ww.s ? Math.max(SO(ww.l, dw, xw + 1), SO(ww.r, dw, xw + 1)) : dw[ww.s] = xw
        },
        CO = function(ww) {
          for (var dw = ww.length; dw && !ww[--dw];);
          for (var xw = new lv(++dw), sw = 0, Kw = ww[0], ow = 1, vw = function(ww) {
              xw[sw++] = ww
            }, Ow = 1; dw >= Ow; ++Ow)
            if (ww[Ow] == Kw && Ow != dw) ++ow;
            else {
              if (!Kw && ow > 2) {
                for (; ow > 138; ow -= 138) vw(32754);
                ow > 2 && (vw(ow > 10 ? ow - 11 << 5 | 28690 : ow - 3 << 5 | 12305), ow = 0)
              } else if (ow > 3) {
                for (vw(Kw), --ow; ow > 6; ow -= 6) vw(8304);
                ow > 2 && (vw(ow - 3 << 5 | 8208), ow = 0)
              }
              for (; ow--;) vw(Kw);
              ow = 1, Kw = ww[Ow]
            } return [xw.subarray(0, sw), dw]
        },
        HO = function(ww, dw) {
          for (var xw = 0, sw = 0; dw.length > sw; ++sw) xw += ww[sw] * dw[sw];
          return xw
        },
        bO = function(ww, dw, xw) {
          var sw = xw.length,
            Kw = KO(dw + 2);
          ww[Kw] = 255 & sw, ww[Kw + 1] = sw >>> 8, ww[Kw + 2] = 255 ^ ww[Kw], ww[Kw + 3] = 255 ^ ww[Kw + 1];
          for (var ow = 0; sw > ow; ++ow) ww[Kw + ow + 4] = xw[ow];
          return 8 * (Kw + 4 + sw)
        },
        mO = function(ww, dw, xw, sw, Kw, ow, vw, Ow, Ww, Sw, Cw) {
          vO(dw, Cw++, xw), ++Kw[256];
          for (var Hw = WO(Kw, 15), bw = Hw[0], mw = Hw[1], Dw = WO(ow, 15), Yw = Dw[0], tw = Dw[1], Mw = CO(bw), nw = Mw[0], Vw = Mw[1], Iw = CO(Yw), Nw = Iw[0], Pw = Iw[1], yw = new lv(19), Ew = 0; nw.length > Ew; ++Ew) yw[31 & nw[Ew]]++;
          for (Ew = 0; Nw.length > Ew; ++Ew) yw[31 & Nw[Ew]]++;
          for (var fw = WO(yw, 7), Jw = fw[0], pw = fw[1], Tw = 19; Tw > 4 && !Jw[zv[Tw - 1]]; --Tw);
          var Uw, iw, aw, Aw, jw = Sw + 5 << 3,
            hw = HO(Kw, wO) + HO(ow, dO) + vw,
            qw = HO(Kw, bw) + HO(ow, Yw) + vw + 14 + 3 * Tw + HO(yw, Jw) + (2 * yw[16] + 3 * yw[17] + 7 * yw[18]);
          if (hw >= jw && qw >= jw) return bO(dw, Cw, ww.subarray(Ww, Ww + Sw));
          if (vO(dw, Cw, 1 + (hw > qw)), Cw += 2, hw > qw) {
            Uw = gv(bw, mw, 0), iw = bw, aw = gv(Yw, tw, 0), Aw = Yw;
            var uw = gv(Jw, pw, 0);
            for (vO(dw, Cw, Vw - 257), vO(dw, Cw + 5, Pw - 1), vO(dw, Cw + 10, Tw - 4), Cw += 14, Ew = 0; Tw > Ew; ++Ew) vO(dw, Cw + 3 * Ew, Jw[zv[Ew]]);
            Cw += 3 * Tw;
            for (var rw = [nw, Nw], lw = 0; 2 > lw; ++lw) {
              var kw = rw[lw];
              for (Ew = 0; kw.length > Ew; ++Ew) vO(dw, Cw, uw[Qw = 31 & kw[Ew]]), Cw += Jw[Qw], Qw > 15 && (vO(dw, Cw, kw[Ew] >>> 5 & 127), Cw += kw[Ew] >>> 12)
            }
          } else Uw = xO, iw = wO, aw = sO, Aw = dO;
          for (Ew = 0; Ow > Ew; ++Ew)
            if (sw[Ew] > 255) {
              var Qw;
              OO(dw, Cw, Uw[257 + (Qw = sw[Ew] >>> 18 & 31)]), Cw += iw[Qw + 257], Qw > 7 && (vO(dw, Cw, sw[Ew] >>> 23 & 31), Cw += Qv[Qw]);
              var Rw = 31 & sw[Ew];
              OO(dw, Cw, aw[Rw]), Cw += Aw[Rw], Rw > 3 && (OO(dw, Cw, sw[Ew] >>> 5 & 8191), Cw += Rv[Rw])
            } else OO(dw, Cw, Uw[sw[Ew]]), Cw += iw[sw[Ew]];
          return OO(dw, Cw, Uw[256]), Cw + iw[256]
        },
        DO = new kv([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        YO = (new rv(0), function() {
          for (var ww = new kv(256), dw = 0; 256 > dw; ++dw) {
            for (var xw = dw, sw = 9; --sw;) xw = (1 & xw && 3988292384) ^ xw >>> 1;
            ww[dw] = xw
          }
          return ww
        }()),
        tO = function(ww, dw, xw) {
          for (; xw; ++dw) ww[dw] = xw, xw >>>= 8
        };

      function cO(ww, dw) {
        var xw = "";
        if (!dw && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(ww);
        for (var sw = 0; ww.length > sw;) {
          var Kw = ww[sw++];
          128 > Kw || dw ? xw += String.fromCharCode(Kw) : 224 > Kw ? xw += String.fromCharCode((31 & Kw) << 6 | 63 & ww[sw++]) : 240 > Kw ? xw += String.fromCharCode((15 & Kw) << 12 | (63 & ww[sw++]) << 6 | 63 & ww[sw++]) : (Kw = ((15 & Kw) << 18 | (63 & ww[sw++]) << 12 | (63 & ww[sw++]) << 6 | 63 & ww[sw++]) - 65536, xw += String.fromCharCode(55296 | Kw >> 10, 56320 | 1023 & Kw))
        }
        return xw
      }
      var MO = class {
        constructor(ww) {
          let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var xw, sw, Kw, ow;
          this._rrweb = ww, this.it = dw, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const ww = Date.now(),
              dw = ww - this.ot;
            dw > 0 ? (this.ct = Math.min(this.dt, this.ct + dw / 1e3 * this.ht), this.ot = ww) : this.ot = ww
          }, this.ft = ww => {
            if (!this.rt[ww]) {
              var dw, xw;
              this.rt[ww] = !0;
              const sw = this.vt(ww);
              null === (dw = (xw = this.it).onBlockedNode) || void 0 === dw || dw.call(xw, ww, sw)
            }
          }, this.yt = ww => {
            const dw = this.vt(ww);
            if ("svg" !== (null == dw ? void 0 : dw.nodeName) && dw instanceof Element) {
              const ww = dw.closest("svg");
              if (ww) return [this._rrweb.mirror.getId(ww), ww]
            }
            return [ww, dw]
          }, this.vt = ww => this._rrweb.mirror.getNode(ww), this.bt = ww => {
            var dw, xw, sw, Kw, ow, vw, Ow, Ww;
            return (null !== (dw = null === (xw = ww.removes) || void 0 === xw ? void 0 : xw.length) && void 0 !== dw ? dw : 0) + (null !== (sw = null === (Kw = ww.attributes) || void 0 === Kw ? void 0 : Kw.length) && void 0 !== sw ? sw : 0) + (null !== (ow = null === (vw = ww.texts) || void 0 === vw ? void 0 : vw.length) && void 0 !== ow ? ow : 0) + (null !== (Ow = null === (Ww = ww.adds) || void 0 === Ww ? void 0 : Ww.length) && void 0 !== Ow ? Ow : 0)
          }, this.throttleMutations = ww => {
            if (3 !== ww.type || 0 !== ww.data.source) return ww;
            const dw = ww.data,
              xw = this.bt(dw);
            if (dw.attributes) {
              const ww = dw.attributes.length;
              dw.attributes = dw.attributes.filter((ww => {
                const [dw] = this.yt(ww.id);
                return !this.wt.consumeRateLimit(dw) && ww
              }));
              const xw = ww - dw.attributes.length;
              var sw, Kw;
              xw > 0 && (null === (sw = (Kw = this.it).onDroppedAttributeMutations) || void 0 === sw || sw.call(Kw, xw))
            }
            const ow = this.bt(dw);
            if (0 === ow && xw !== ow) return;
            if (this.kt) return ww;
            this.ut();
            const vw = qv(ww);
            var Ow, Ww;
            return vw > this.ct ? (null === (Ow = (Ww = this.it).onDroppedOversizedMutation) || void 0 === Ow || Ow.call(Ww, vw), void this._t()) : (this.ct -= vw, ww)
          }, this._t = () => {
            if (this.St) return;
            const ww = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var ww, dw;
              this.St = void 0, this.st = Date.now(), null === (ww = (dw = this.it).requestFullSnapshot) || void 0 === ww || ww.call(dw)
            }), ww)
          }, this.wt = new EK({
            bucketSize: null !== (xw = this.it.bucketSize) && void 0 !== xw ? xw : 100,
            refillRate: null !== (sw = this.it.refillRate) && void 0 !== sw ? sw : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: qK
          }), this.dt = null !== (Kw = this.it.bytesBucketSize) && void 0 !== Kw ? Kw : 0, this.ht = null !== (ow = this.it.bytesRefillRate) && void 0 !== ow ? ow : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const vw = this.it.resyncIntervalMs;
          this.xt = IK(vw) && Number.isFinite(vw) && vw > 0 ? vw : 3e5
        }
        reset() {
          this.rt = {}, this.St && (clearTimeout(this.St), this.St = void 0), this.st = Date.now()
        }
        stop() {
          this.wt.stop(), this.reset(), this.ct = this.dt, this.ot = Date.now(), this.st = -1 / 0
        }
      };
      Math.trunc || (Math.trunc = function(ww) {
        return 0 > ww ? Math.ceil(ww) : Math.floor(ww)
      }), Number.isInteger || (Number.isInteger = function(ww) {
        return IK(ww) && isFinite(ww) && Math.floor(ww) === ww
      }), oK && !cK(oK.crypto) && crypto;
      let nO = null;
      const VO = {
        At() {
          if (!nK(nO)) return nO;
          if (nO = !0, cK(oK)) nO = !1;
          else try {
            const ww = "__support__";
            VO.$t(ww, "xyz"), '"xyz"' !== VO.Ot(ww) && (nO = !1), VO.Pt(ww)
          } catch (ww) {
            nO = !1
          }
          return nO
        },
        Lt(ww) {
          qK.error("sessionStorage error: ", ww)
        },
        Ot(ww) {
          try {
            return null == oK ? void 0 : oK.sessionStorage.getItem(ww)
          } catch (ww) {
            VO.Lt(ww)
          }
          return null
        },
        Dt(ww) {
          try {
            return JSON.parse(VO.Ot(ww)) || null
          } catch (ww) {}
          return null
        },
        $t(ww, dw) {
          try {
            return null == oK || oK.sessionStorage.setItem(ww, JSON.stringify(dw)), !0
          } catch (ww) {
            VO.Lt(ww)
          }
          return !1
        },
        Pt(ww) {
          try {
            null == oK || oK.sessionStorage.removeItem(ww)
          } catch (ww) {
            VO.Lt(ww)
          }
        }
      };
      jK.DEBUG = !1, jK.LIB_VERSION = "1.438.7", jK.LIB_NAME = "web";
      var IO = jK,
        NO = class {
          constructor(ww) {
            if (!ww.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = ww.get_property.bind(ww), this.Nt = ww.persistence.set_property.bind(ww.persistence)
          }
          trackSize(ww, dw) {
            this.Nt(wv, {
              sessionId: ww,
              size: this.currentTrackedSize(ww) + dw
            })
          }
          currentTrackedSize(ww) {
            const dw = this.Ft(wv);
            return tK(xw = dw) && MK(xw.sessionId) && IK(xw.size) && dw.sessionId === ww ? dw.size : 0;
            var xw
          }
        };

      function PO(ww, dw) {
        return function(ww) {
          let dw = 0;
          for (let xw = 0; ww.length > xw; xw++) dw = (dw << 5) - dw + ww.charCodeAt(xw), dw |= 0;
          return Math.abs(dw)
        }(ww) % 100 < yK(100 * dw, 0, 100, qK)
      }
      const yO = (ww, dw) => {
          if (!(ww => {
              try {
                new RegExp(ww)
              } catch (ww) {
                return !1
              }
              return !0
            })(dw)) return !1;
          try {
            return new RegExp(dw).test(ww)
          } catch (ww) {
            return !1
          }
        },
        EO = ww => ww.toLowerCase(),
        fO = {
          exact: (ww, dw) => dw.some((dw => ww.some((ww => dw === ww)))),
          is_not: (ww, dw) => dw.every((dw => ww.every((ww => dw !== ww)))),
          regex: (ww, dw) => dw.some((dw => ww.some((ww => yO(dw, ww))))),
          not_regex: (ww, dw) => dw.every((dw => ww.every((ww => !yO(dw, ww))))),
          icontains: (ww, dw) => dw.map(EO).some((dw => ww.map(EO).some((ww => dw.includes(ww))))),
          not_icontains: (ww, dw) => dw.map(EO).every((dw => ww.map(EO).every((ww => !dw.includes(ww))))),
          gt: (ww, dw) => dw.some((dw => {
            const xw = parseFloat(dw);
            return !isNaN(xw) && ww.some((ww => xw > parseFloat(ww)))
          })),
          lt: (ww, dw) => dw.some((dw => {
            const xw = parseFloat(dw);
            return !isNaN(xw) && ww.some((ww => xw < parseFloat(ww)))
          }))
        },
        JO = new Set(["is_not", "not_icontains", "not_regex"]);

      function pO(ww, dw, xw) {
        return !ww || 0 === ww.length || ww.every((ww => {
          const sw = "person" === ww.type ? xw : dw,
            Kw = null == sw ? void 0 : sw[ww.key],
            ow = ww.operator || "exact";
          if (cK(Kw) || nK(Kw)) return JO.has(ow);
          const vw = fO[ow];
          return !!vw && !cK(ww.value) && !nK(ww.value) && vw(DK(ww.value) ? ww.value.map(String) : [String(ww.value)], DK(Kw) ? Kw.map(String) : [String(Kw)])
        }))
      }
      const TO = uK("[SessionRecording]");

      function UO(ww, dw) {
        return dw ? ww : "!" + ww
      }

      function iO(ww, dw) {
        return ww === dw || ww !== "!" + dw && null
      }
      var aO = class {
          constructor(ww, dw, xw, sw, Kw, ow, vw) {
            this._instance = ww, this.Y = dw, this.tt = xw, this.et = sw, this.qt = Kw, this.jt = ow, this.Bt = vw, this.zt = null, this.Ht = Av
          }
          onRemoteConfig(ww) {
            this.zt = IK(ww.sampleRate) ? ww.sampleRate : null, "any" === ww.triggerMatchType ? (this.Ut = new yv([this.tt, this.Y]), this.Ht = av) : (this.Ut = new Ev([this.tt, this.Y]), this.Ht = Av), this._instance.register_for_session({
              [ov]: ww.triggerMatchType
            }), this.Y.onConfig(ww), this.tt.onConfig(ww), this.et.onConfig(ww, ((ww, dw) => {
              this.qt("linked_flag_matched", {
                flag: ww,
                variant: dw
              }), this.Bt()
            }))
          }
          getStatus(ww) {
            return this.Ht({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: ww.isSampled,
              rrwebError: ww.rrwebError,
              urlTriggerMatching: ww.urlTriggerMatching,
              eventTriggerMatching: ww.eventTriggerMatching,
              linkedFlagMatching: ww.linkedFlagMatching,
              sessionId: ww.sessionId
            })
          }
          getMinimumDuration(ww) {
            const dw = this._instance.get_property("$session_recording_remote_config"),
              xw = null == dw ? void 0 : dw.minimumDurationMilliseconds;
            return IK(xw) ? xw : null
          }
          checkUrlTriggers(ww, dw, xw, sw) {
            this.Y.checkUrlTriggerConditions(dw, xw, sw, ww)
          }
          setupEventTriggerListeners(ww, dw, xw) {
            if (0 !== this.tt.K.length && VK(this.Wt)) return this.Wt = ww((ww => {
              try {
                this.tt.checkEventTriggerConditions(ww.event, xw, dw)
              } catch (ww) {
                TO.error("Could not activate event trigger", ww)
              }
            })), this.Wt
          }
          makeSamplingDecisions(ww) {
            var dw;
            const xw = this.zt;
            var sw, Kw;
            if (!IK(xw)) return null === (sw = this._instance.persistence) || void 0 === sw || sw.unregister("$session_is_sampled"), void(null === (Kw = this._instance.persistence) || void 0 === Kw || Kw.unregister("$replay_sample_rate"));
            const ow = this._instance.get_property(Zo),
              vw = this._instance.get_property("$replay_sample_rate"),
              Ow = iO(ow, ww),
              Ww = IK(vw) && vw !== xw,
              Sw = cK(vw) && ow === ww,
              Cw = Ww || Sw || !NK(Ow),
              Hw = Cw ? PO(ww, xw) : Ow;
            Cw && (Hw ? this.qt("sampled") : TO.warn(`Sample rate (${xw}) has determined that this sessionId (${ww}) will not be sent to the server.`)), null === (dw = this._instance.persistence) || void 0 === dw || dw.register({
              $session_is_sampled: UO(ww, Hw),
              $replay_sample_rate: nK(vw) && ow === ww ? null : xw
            })
          }
          ensureSamplingDecision(ww) {
            if (!IK(this.zt)) return;
            const dw = this._instance.get_property(Zo);
            NK(iO(dw, ww)) || this.makeSamplingDecisions(ww)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var ww, dw, xw, sw, Kw;
            null === (ww = this._instance.persistence) || void 0 === ww || ww.unregister("$session_recording_event_trigger_activated_session"), null === (dw = this._instance.persistence) || void 0 === dw || dw.unregister("$session_recording_url_trigger_activated_session"), null === (xw = this._instance.persistence) || void 0 === xw || xw.unregister("$session_is_sampled"), null === (sw = this._instance.persistence) || void 0 === sw || sw.unregister("$replay_sample_rate"), null === (Kw = this._instance.persistence) || void 0 === Kw || Kw.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(ww) {}
          hasPendingTriggers(ww) {
            var dw;
            return (null === (dw = this.Ut) || void 0 === dw ? void 0 : dw.triggerStatus(ww)) === Mv
          }
          getPendingTriggerConditions(ww) {
            return [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(ww)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(ww)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((ww => {
              let {
                status: dw
              } = ww;
              return dw === Mv
            })).map((ww => {
              let {
                label: dw
              } = ww;
              return dw
            }))
          }
          stop() {
            var ww;
            null === (ww = this.Wt) || void 0 === ww || ww.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        AO = class {
          constructor(ww, dw, xw, sw, Kw) {
            this._instance = ww, this.Y = dw, this.qt = xw, this.Vt = sw, this.Bt = Kw, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(ww) {
            ww.triggerGroups && 0 !== ww.triggerGroups.length ? (this.Jt(ww.triggerGroups), this._instance.register_for_session({
              [ov]: "v2_trigger_groups",
              [vv]: ww.triggerGroups.length
            }), this.Y.onConfig(ww)) : TO.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(ww) {
            return function(ww) {
              if (ww.rrwebError) return tv;
              if (!ww.receivedFlags) return Dv;
              if (!ww.isRecordingEnabled) return Hv;
              if (ww.urlTriggerMatching.urlBlocked) return Yv;
              const dw = ww.triggerGroupMatchers,
                xw = ww.triggerGroupSamplingResults;
              if (0 === dw.length) return Hv;
              let sw = !1,
                Kw = !1;
              for (const ow of dw) {
                const dw = ow.triggerStatus(ww.sessionId);
                if ("trigger_activated" === dw) {
                  const ww = ow.group.id,
                    dw = xw.get(ww);
                  cK(dw) ? qK.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: ww
                  }) : !0 === dw && (Kw = !0)
                } else "trigger_pending" === dw && (sw = !0)
              }
              return Kw ? bv : sw ? Dv : Hv
            }({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: ww.isSampled,
              rrwebError: ww.rrwebError,
              urlTriggerMatching: ww.urlTriggerMatching,
              eventTriggerMatching: ww.eventTriggerMatching,
              linkedFlagMatching: ww.linkedFlagMatching,
              sessionId: ww.sessionId,
              triggerGroupMatchers: this.Gt,
              triggerGroupSamplingResults: this.Qt,
              minimumDuration: this.getMinimumDuration(ww.sessionId)
            })
          }
          getMinimumDuration(ww) {
            let dw = null;
            for (const xw of this.Gt)
              if ("trigger_activated" === xw.triggerStatus(ww)) {
                const ww = xw.group.minDurationMs;
                IK(ww) && (nK(dw) || dw > ww) && (dw = ww)
              } return dw
          }
          checkUrlTriggers(ww, dw, xw, sw) {
            this.Y.checkUrlBlocklist(dw, xw);
            for (const Kw of this.Gt) Kw.checkUrlTriggerConditions(dw, xw, (dw => {
              this.Kt(Kw, void 0) && (Kw.activateTrigger(dw, ww), this.updateActiveTriggers(ww), this.Bt(dw))
            }), ww)
          }
          setupEventTriggerListeners(ww, dw, xw) {
            return this.Wt = ww((ww => {
              var xw;
              if (this.Zt) return TO.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (xw = this.Wt) || void 0 === xw || xw.call(this), void(this.Wt = void 0);
              try {
                for (const xw of this.Gt) xw.checkEventTriggerConditions(ww.event, (sw => {
                  if (!this.Kt(xw, ww.properties)) return;
                  const Kw = (xw.group.conditions.events || []).filter((dw => dw.name === ww.event)),
                    ow = this._instance.get_property(ZK);
                  Kw.some((dw => !dw.properties || 0 === dw.properties.length || pO(dw.properties, ww.properties, ow))) && (xw.activateTrigger(sw, dw), this.updateActiveTriggers(dw), this.Bt(sw))
                }), dw)
              } catch (ww) {
                TO.error("Could not activate event trigger for trigger groups", ww)
              }
            })), this.Wt
          }
          makeSamplingDecisions(ww) {
            for (const xw of this.Gt) {
              var dw;
              const sw = xw.group,
                Kw = sw.id,
                ow = sw.sampleRate,
                vw = "$posthog_sr_group_sampling_" + Kw,
                Ow = this._instance.get_property(vw);
              let Ww = null,
                Sw = !1,
                Cw = !1,
                Hw = !1;
              if (tK(Ow)) {
                const dw = Ow.sessionId,
                  xw = Ow.sampleRate,
                  sw = Ow.sampled;
                Sw = "string" == typeof dw && dw !== ww, Cw = IK(xw) && xw !== ow, Ww = dw === ww && IK(xw) && xw === ow && NK(sw) ? sw : null
              } else Ww = Ow === ww || null, Sw = "string" == typeof Ow && Ow !== ww, Hw = Ow === ww;
              const bw = Sw || Cw || Hw || !NK(Ww),
                mw = bw ? PO(ww + Kw, ow) : Ww;
              bw && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: Kw,
                group_name: sw.name,
                sampleRate: ow,
                isSampled: mw
              }), this.Qt.set(Kw, mw), null === (dw = this._instance.persistence) || void 0 === dw || dw.register({
                [vw]: {
                  sessionId: ww,
                  sampleRate: ow,
                  sampled: mw
                }
              })
            }
            this.updateActiveTriggers(ww)
          }
          ensureSamplingDecision(ww) {}
          onFlushComplete() {
            this.Zt = !0
          }
          clearConditionalRecordingPersistence() {
            var ww, dw, xw;
            null === (ww = this._instance.persistence) || void 0 === ww || ww.unregister("$session_is_sampled"), null === (dw = this._instance.persistence) || void 0 === dw || dw.unregister("$replay_sample_rate"), null === (xw = this._instance.persistence) || void 0 === xw || xw.unregister("$session_past_minimum_duration");
            for (const vw of this.Gt) {
              var sw, Kw, ow;
              const ww = vw.group.id;
              null === (sw = this._instance.persistence) || void 0 === sw || sw.unregister("$posthog_sr_group_event_trigger_" + ww), null === (Kw = this._instance.persistence) || void 0 === Kw || Kw.unregister("$posthog_sr_group_url_trigger_" + ww), null === (ow = this._instance.persistence) || void 0 === ow || ow.unregister("$posthog_sr_group_sampling_" + ww)
            }
          }
          updateActiveTriggers(ww) {
            const dw = [];
            for (const xw of this.Gt) {
              const sw = xw.group,
                Kw = sw.id,
                ow = "trigger_activated" === xw.triggerStatus(ww),
                vw = !0 === this.Qt.get(Kw);
              ow && dw.push({
                id: Kw,
                name: sw.name,
                matched: !0,
                sampled: vw
              })
            }
            this._instance.register_for_session({
              [sv]: dw
            })
          }
          hasPendingTriggers(ww) {
            for (const dw of this.Gt)
              if ("trigger_pending" === dw.triggerStatus(ww)) return !0;
            return !1
          }
          getPendingTriggerConditions(ww) {
            return this.Gt.flatMap((dw => "trigger_pending" !== dw.triggerStatusNoSideEffects(ww) ? [] : dw.getPendingTriggerConditions(ww).map((ww => `trigger group "${dw.group.name}": ${ww}`))))
          }
          stop() {
            var ww;
            null === (ww = this.Wt) || void 0 === ww || ww.call(this), this.Wt = void 0, this.Gt.forEach((ww => ww.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(ww, dw) {
            const xw = ww.group.conditions.properties;
            return !xw || 0 === xw.length || pO(xw, dw, this._instance.get_property(ZK))
          }
          Jt(ww) {
            this.Gt.forEach((ww => ww.stop())), this.Gt = [], this.Qt.clear();
            for (const dw of ww) {
              const ww = new iv(this._instance, dw, ((ww, xw) => {
                this.qt("linked_flag_matched", {
                  flag: ww,
                  variant: xw,
                  group_id: dw.id,
                  group_name: dw.name
                }), this.Bt()
              }));
              this.Gt.push(ww)
            }
          }
        };
      const jO = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        hO = 1e5,
        qO = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        uO = [],
        rO = () => !1,
        lO = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        kO = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        QO = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        RO = "Accommodation AdministrativeArea Country Place State".split(" "),
        zO = {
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
            potentialAction: kO,
            publisher: QO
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
            item: uO
          },
          Offer: {
            seller: QO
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
            manufacturer: QO,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: QO,
            areaServed: RO,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: uO
          }
        },
        eO = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), zO.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), zO.Event],
          [QO, zO.Organization],
          [RO, zO.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), zO.Product]
        ];

      function GO(ww, dw) {
        return bK.call(ww, dw) ? ww[dw] : void 0
      }

      function FO(ww) {
        const dw = typeof ww;
        return nK(ww) || "string" === dw || "number" === dw || "boolean" === dw
      }

      function ZO(ww, dw) {
        return dw && function(ww) {
          return MK(ww) && /^(https?:\/\/|\/|\.\.?\/)/i.test(ww.trim())
        }(ww) ? dw(ww.trim()) || void 0 : ww
      }

      function XO(ww, dw) {
        return DK(ww) && ww.every(FO) ? ww.map((ww => ZO(ww, dw))).filter((ww => !cK(ww))) : FO(ww) ? ZO(ww, dw) : void 0
      }

      function BO(ww, dw) {
        if ("string" != typeof ww) return;
        const xw = ww.trim(),
          sw = xw.indexOf("#"),
          Kw = 0 > sw ? xw : xw.slice(sw + 1);
        if (Kw && !(0 > sw && (/^[a-z][a-z\d+.-]*:/i.test(xw) || xw.includes("/") || xw.includes("?")))) try {
          return dw(Kw) ? Kw : void 0
        } catch (ww) {
          return
        }
      }

      function LO(ww) {
        if (bK.call(zO, ww)) return zO[ww];
        for (const [dw, xw] of eO)
          if (dw.includes(ww)) return xw
      }

      function gO(ww, dw, xw) {
        Object.defineProperty(ww, dw, {
          configurable: !0,
          enumerable: !0,
          value: xw,
          writable: !0
        })
      }

      function wW(ww, dw, xw, sw) {
        if (DK(ww)) {
          const Kw = ww.map((ww => wW(ww, dw, xw, sw))).filter((ww => !cK(ww)));
          return Kw.length ? Kw : void 0
        }
        return dW(ww, dw, xw, sw) || void 0
      }

      function dW(ww, dw, xw, sw) {
        if (!tK(ww) || ! function(ww) {
            return ww.remainingNodes ? (ww.remainingNodes--, !0) : (ww.exceeded = !0, !1)
          }(xw)) return null;
        const Kw = GO(ww, "@type"),
          ow = function(ww) {
            const dw = new Set,
              xw = "string" == typeof ww ? [ww] : DK(ww) ? ww : [],
              sw = [];
            for (const Kw of xw) {
              if ("string" != typeof Kw) continue;
              const ww = Kw.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= ww.length && qO.test(ww) && !dw.has(ww) && (dw.add(ww), sw.push(ww), 20 === sw.length)) break
            }
            return sw
          }(Kw),
          vw = ow.filter((ww => !!LO(ww) && (!sw || !sw.length || sw.includes(ww)))),
          Ow = {};
        for (const Sw of lO) {
          const sw = "@type" === Sw ? ow.length ? "string" == typeof Kw ? ow[0] : ow : void 0 : "@id" === Sw ? BO(GO(ww, Sw), dw) : XO(GO(ww, Sw), xw.maskUrl);
          cK(sw) || gO(Ow, Sw, sw)
        }
        for (const Sw of vw) {
          const sw = LO(Sw);
          for (const Kw of Object.keys(sw)) {
            const ow = GO(ww, Kw),
              vw = sw[Kw];
            if (!0 === vw) {
              const ww = XO(ow, xw.maskUrl);
              cK(ww) || gO(Ow, Kw, ww)
            } else {
              const ww = wW(ow, dw, xw, vw);
              cK(ww) || gO(Ow, Kw, ww)
            }
          }
        }
        const Ww = wW(GO(ww, "@graph"), dw, xw);
        return cK(Ww) || gO(Ow, "@graph", Ww), Object.keys(Ow).length ? Ow : null
      }

      function xW(ww, dw, xw) {
        if (!tK(ww)) return null;
        const Kw = GO(ww, "@context");
        if ("string" != typeof Kw || !/^https?:\/\/schema\.org\/?$/.test(Kw)) return null;
        const ow = dW(ww, dw, xw);
        return ow ? sw({
          "@context": "https://schema.org"
        }, ow) : null
      }

      function sW(ww) {
        var dw;
        return "SCRIPT" === ww.nodeName && "application/ld+json" === (null === (dw = ww.getAttribute("type")) || void 0 === dw ? void 0 : dw.trim().toLowerCase())
      }

      function KW(ww, dw, xw) {
        if ("string" == typeof dw ? ww.classList.contains(dw) : dw && Array.from(ww.classList).some((ww => (dw.lastIndex = 0, dw.test(ww))))) return !0;
        try {
          return !!xw && ww.matches(xw)
        } catch (ww) {
          return !1
        }
      }

      function oW(ww, dw, xw) {
        for (let sw = ww; sw;) {
          if (KW(sw, dw, xw)) return !0;
          const ww = sw.parentNode;
          sw = sw.parentElement || (ww && ww.nodeType === ww.DOCUMENT_FRAGMENT_NODE ? ww.host : null)
        }
        return !1
      }

      function vW(ww) {
        return sW(ww) ? [ww] : ww.nodeType !== ww.ELEMENT_NODE ? [] : Array.from(ww.querySelectorAll("script")).filter(sW)
      }

      function OW(ww) {
        return tK(ww) ? ww.network_timing : ww
      }
      const WW = uK("[SessionRecording]"),
        SW = [1, 2, 3, 4, 5, 6, 7, 12],
        CW = ww => ({
          rrwebMethod: ww,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function HW() {
        var ww;
        return null == CK || null === (ww = CK.__PosthogExtensions__) || void 0 === ww ? void 0 : ww.rrweb
      }

      function bW() {
        var ww;
        return null === (ww = HW()) || void 0 === ww ? void 0 : ww.record
      }

      function mW(ww) {
        try {
          return JSON.stringify(ww)
        } catch (dw) {
          if (dw instanceof RangeError) throw dw;
          return JSON.stringify(ww, jv())
        }
      }

      function DW(ww) {
        return cO(function(ww, dw) {
          void 0 === dw && (dw = {});
          var xw = function() {
              var ww = 4294967295;
              return {
                p(dw) {
                  for (var xw = ww, sw = 0; dw.length > sw; ++sw) xw = YO[255 & xw ^ dw[sw]] ^ xw >>> 8;
                  ww = xw
                },
                d: () => 4294967295 ^ ww
              }
            }(),
            sw = ww.length;
          xw.p(ww);
          var Kw, ow, vw, Ow, Ww = (Ow = 10 + ((Kw = dw).filename && Kw.filename.length + 1 || 0), function(ww, dw, xw, sw, Kw, ow) {
              var vw = ww.length,
                Ow = new rv(sw + vw + 5 * (1 + Math.floor(vw / 7e3)) + 8),
                Ww = Ow.subarray(sw, Ow.length - 8),
                Sw = 0;
              if (!dw || 8 > vw)
                for (var Cw = 0; vw >= Cw; Cw += 65535) {
                  var Hw = Cw + 65535;
                  vw > Hw ? Sw = bO(Ww, Sw, ww.subarray(Cw, Hw)) : (Ww[Cw] = ow, Sw = bO(Ww, Sw, ww.subarray(Cw, vw)))
                } else {
                  for (var bw = DO[dw - 1], mw = bw >>> 13, Dw = 8191 & bw, Yw = (1 << xw) - 1, tw = new lv(32768), Mw = new lv(Yw + 1), nw = Math.ceil(xw / 3), Vw = 2 * nw, Iw = function(dw) {
                      return (ww[dw] ^ ww[dw + 1] << nw ^ ww[dw + 2] << Vw) & Yw
                    }, Nw = new kv(25e3), Pw = new lv(288), yw = new lv(32), Ew = 0, fw = 0, Jw = (Cw = 0, 0), pw = 0, Tw = 0; vw > Cw; ++Cw) {
                    var Uw = Iw(Cw),
                      iw = 32767 & Cw,
                      aw = Mw[Uw];
                    if (tw[iw] = aw, Mw[Uw] = iw, Cw >= pw) {
                      var Aw = vw - Cw;
                      if ((Ew > 7e3 || Jw > 24576) && Aw > 423) {
                        Sw = mO(ww, Ww, 0, Nw, Pw, yw, fw, Jw, Tw, Cw - Tw, Sw), Jw = Ew = fw = 0, Tw = Cw;
                        for (var jw = 0; 286 > jw; ++jw) Pw[jw] = 0;
                        for (jw = 0; 30 > jw; ++jw) yw[jw] = 0
                      }
                      var hw = 2,
                        qw = 0,
                        uw = Dw,
                        rw = iw - aw & 32767;
                      if (Aw > 2 && Uw == Iw(Cw - rw))
                        for (var lw = Math.min(mw, Aw) - 1, kw = Math.min(32767, Cw), Qw = Math.min(258, Aw); kw >= rw && --uw && iw != aw;) {
                          if (ww[Cw + hw] == ww[Cw + hw - rw]) {
                            for (var Rw = 0; Qw > Rw && ww[Cw + Rw] == ww[Cw + Rw - rw]; ++Rw);
                            if (Rw > hw) {
                              if (hw = Rw, qw = rw, Rw > lw) break;
                              var zw = Math.min(rw, Rw - 2),
                                ew = 0;
                              for (jw = 0; zw > jw; ++jw) {
                                var Gw = Cw - rw + jw + 32768 & 32767,
                                  Fw = Gw - tw[Gw] + 32768 & 32767;
                                Fw > ew && (ew = Fw, aw = Gw)
                              }
                            }
                          }
                          rw += (iw = aw) - (aw = tw[iw]) + 32768 & 32767
                        }
                      if (qw) {
                        Nw[Jw++] = 268435456 | Fv[hw] << 18 | Zv[qw];
                        var Zw = 31 & Fv[hw],
                          Xw = 31 & Zv[qw];
                        fw += Qv[Zw] + Rv[Xw], ++Pw[257 + Zw], ++yw[Xw], pw = Cw + hw, ++Ew
                      } else Nw[Jw++] = ww[Cw], ++Pw[ww[Cw]]
                    }
                  }
                  Sw = mO(ww, Ww, ow, Nw, Pw, yw, fw, Jw, Tw, Cw - Tw, Sw)
                }
              return oO(Ow, 0, sw + KO(Sw) + 8)
            }(ow = ww, null == (vw = dw).level ? 6 : vw.level, null == vw.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(ow.length)))) : 12 + vw.mem, Ow, 0, !0)),
            Sw = Ww.length;
          return function(ww, dw) {
            var xw = dw.filename;
            if (ww[0] = 31, ww[1] = 139, ww[2] = 8, ww[8] = 2 > dw.level ? 4 : 9 == dw.level ? 2 : 0, ww[9] = 3, 0 != dw.mtime && tO(ww, 4, Math.floor(new Date(dw.mtime || Date.now()) / 1e3)), xw) {
              ww[3] = 8;
              for (var sw = 0; xw.length >= sw; ++sw) ww[sw + 10] = xw.charCodeAt(sw)
            }
          }(Ww, dw), tO(Ww, Sw - 8, xw.d()), tO(Ww, Sw - 4, sw), Ww
        }(function(ww) {
          var dw = ww.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(ww);
          for (var xw = new rv(ww.length + (ww.length >>> 1)), sw = 0, Kw = function(ww) {
              xw[sw++] = ww
            }, ow = 0; dw > ow; ++ow) {
            if (sw + 5 > xw.length) {
              var vw = new rv(sw + 8 + (dw - ow << 1));
              vw.set(xw), xw = vw
            }
            var Ow = ww.charCodeAt(ow);
            128 > Ow ? Kw(Ow) : 2048 > Ow ? (Kw(192 | Ow >>> 6), Kw(128 | 63 & Ow)) : Ow > 55295 && 57344 > Ow ? (Kw(240 | (Ow = 65536 + (1047552 & Ow) | 1023 & ww.charCodeAt(++ow)) >>> 18), Kw(128 | Ow >>> 12 & 63), Kw(128 | Ow >>> 6 & 63), Kw(128 | 63 & Ow)) : (Kw(224 | Ow >>> 12), Kw(128 | Ow >>> 6 & 63), Kw(128 | 63 & Ow))
          }
          return oO(xw, 0, sw)
        }(mW(ww))), !0)
      }

      function YW(ww) {
        return tW.apply(this, arguments)
      }

      function tW() {
        return tW = ow((function*(ww) {
          const dw = yield function(ww) {
            return aK.apply(this, arguments)
          }(mW(ww), IO.DEBUG, {
            rethrow: !0
          });
          return cO(new Uint8Array(yield dw.arrayBuffer()), !0)
        })), tW.apply(this, arguments)
      }
      let cW, MW;
      const nW = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let VW = !1;

      function IW(ww) {
        var dw;
        return DK(ww) && 0 === ww.length ? (cW = null !== (dw = cW) && void 0 !== dw ? dw : DW([]), cW) : DW(ww)
      }

      function NW(ww) {
        return PW.apply(this, arguments)
      }

      function PW() {
        return (PW = ow((function*(ww) {
          var dw;
          return DK(ww) && 0 === ww.length ? cW || (MW = null !== (dw = MW) && void 0 !== dw ? dw : YW([]).then((ww => (cW = ww, ww))).catch((ww => {
            throw cW = void 0, MW = void 0, ww
          })), MW) : YW(ww)
        }))).apply(this, arguments)
      }

      function yW(ww) {
        return nW && !VW && function(ww) {
          return 2 === ww.type || 3 === ww.type && (0 === ww.data.source || 8 === ww.data.source)
        }(ww)
      }

      function EW(ww) {
        return {
          event: ww,
          size: qv(ww)
        }
      }

      function fW(ww, dw) {
        return sw(sw({}, ww), {}, {
          data: dw,
          cv: "2024-10"
        })
      }

      function JW(ww, dw) {
        return sw(sw({}, ww), {}, {
          cv: "2024-10",
          data: sw(sw({}, ww.data), dw)
        })
      }

      function pW(ww) {
        try {
          if (2 === ww.type) return EW(fW(ww, DW(ww.data)));
          if (3 === ww.type && 0 === ww.data.source) return EW(JW(ww, {
            texts: IW(ww.data.texts),
            attributes: IW(ww.data.attributes),
            removes: IW(ww.data.removes),
            adds: IW(ww.data.adds)
          }));
          if (3 === ww.type && 8 === ww.data.source) return EW(JW(ww, {
            adds: ww.data.adds ? DW(ww.data.adds) : void 0,
            removes: ww.data.removes ? DW(ww.data.removes) : void 0
          }))
        } catch (ww) {
          WW.warn("could not compress event - will use uncompressed event", ww)
        }
        return {
          event: ww,
          size: hv(ww)
        }
      }

      function TW() {
        return (TW = ow((function*(ww) {
          try {
            if (2 === ww.type) return EW(fW(ww, yield YW(ww.data)));
            if (3 === ww.type && 0 === ww.data.source) {
              const [dw, xw, sw, Kw] = yield Promise.all([NW(ww.data.texts), NW(ww.data.attributes), NW(ww.data.removes), NW(ww.data.adds)]);
              return EW(JW(ww, {
                texts: dw,
                attributes: xw,
                removes: sw,
                adds: Kw
              }))
            }
            if (3 === ww.type && 8 === ww.data.source) {
              const [dw, xw] = yield Promise.all([ww.data.adds ? YW(ww.data.adds) : void 0, ww.data.removes ? YW(ww.data.removes) : void 0]);
              return EW(JW(ww, {
                adds: dw,
                removes: xw
              }))
            }
          } catch (dw) {
            return (ww => {
              if (!ww || "object" != typeof ww) return !1;
              const dw = "name" in ww ? String(ww.name) : "";
              return (ww => !(!ww || "object" != typeof ww) && "NotReadableError" === ("name" in ww ? String(ww.name) : ""))(ww) || dw === JK
            })(dw) && (VW = !0), WW.warn("could not compress event asynchronously - trying synchronous compression", dw), pW(ww)
          }
          return {
            event: ww,
            size: hv(ww)
          }
        }))).apply(this, arguments)
      }

      function UW(ww, dw) {
        return 5 === ww.type && ww.data.tag === dw
      }

      function iW(ww) {
        return UW(ww, "sessionIdle")
      }

      function aW(ww) {
        return UW(ww, "$session_ending")
      }

      function AW(ww) {
        return UW(ww, "$session_starting")
      }
      var jW = class {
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
          return iO(this._instance.get_property(Zo), this.sessionId)
        }
        get zt() {
          var ww;
          const dw = null === (ww = this.ne) || void 0 === ww ? void 0 : ww.sampleRate;
          return IK(dw) ? dw : null
        }
        get ie() {
          var ww, dw;
          return null !== (ww = null === (dw = this.re) || void 0 === dw ? void 0 : dw.getMinimumDuration(this.sessionId)) && void 0 !== ww ? ww : null
        }
        constructor(ww, dw) {
          this._instance = ww, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (ww, dw, xw) => {
            var sw, Kw, ow, vw;
            if (!xw) return;
            if (ww === this.Xt && dw === this.je) return;
            const Ow = !xw.noSessionId && (xw.activityTimeout || xw.sessionPastMaximumLength),
              Ww = this.Xt,
              Sw = this.je;
            var Cw;
            if (Ow && this.Vt("$session_ending", {
                currentSessionId: Ww,
                currentWindowId: Sw,
                nextSessionId: ww,
                nextWindowId: dw,
                changeReason: xw,
                lastActivityTimestamp: this.le,
                flushed_size: null === (Cw = this.Be) || void 0 === Cw ? void 0 : Cw.currentTrackedSize(Ww)
              }), null === (sw = this._instance.persistence) || void 0 === sw || sw.unregister("$debug_first_full_snapshot_timestamp"), null === (Kw = HW()) || void 0 === Kw || null === (ow = Kw.resetMaxDepthState) || void 0 === ow || ow.call(Kw), this.Vt("$session_id_change", {
                sessionId: ww,
                windowId: dw,
                changeReason: xw
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === ww && this.je === dw)) {
              const dw = this.Xt !== ww && !1 !== this.de;
              this.de = "unknown", this.He(dw)
            }
            Ow && this.Vt("$session_starting", {
              previousSessionId: Ww,
              previousWindowId: Sw,
              nextSessionId: ww,
              nextWindowId: dw,
              changeReason: xw,
              lastActivityTimestamp: this.le
            }), null === (vw = this.re) || void 0 === vw || vw.makeSamplingDecisions(ww)
          }, this.Ue = !1, this.We = () => {
            var ww;
            return (null === (ww = this._instance.persistence) || void 0 === ww ? void 0 : ww.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var ww, dw;
            if (0 === this.Rt.data.length) return null;
            const xw = null === (ww = this.Rt.data[0]) || void 0 === ww ? void 0 : ww.timestamp,
              sw = null === (dw = this.Rt.data[this.Rt.data.length - 1]) || void 0 === dw ? void 0 : dw.timestamp;
            return IK(xw) && IK(sw) ? sw - xw : null
          }, this.Ge = () => {
            var ww, dw;
            const xw = this.ie;
            if (!IK(xw)) return !1;
            if (null === (ww = null === (dw = this._instance.config.session_recording) || void 0 === dw ? void 0 : dw.strictMinimumDuration) || void 0 === ww || !ww) {
              const ww = this.Qe;
              return IK(ww) && ww >= 0 && xw > ww
            }
            if (this.We()) return !1;
            const sw = this.Ve();
            return !!nK(sw) || xw > sw || (null === (Kw = this._instance.persistence) || void 0 === Kw || Kw.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var Kw
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == OK ? void 0 : OK.visibilityState) && ("visible" === OK.visibilityState && (this.Je = !0), this.Vt("window " + OK.visibilityState, {}))
          }, this.Je = null == dw || dw;
          const {
            sessionId: xw,
            windowId: sw,
            sessionStartTimestamp: Kw
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = xw, this.je = sw, this._sessionStartTimestamp = Kw, this.et = new Tv(this._instance), this.Y = new pv(this._instance), this.tt = new Uv(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || WW.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new NO(this._instance)
        }
        setDocumentWasEverVisible(ww) {
          ww && (this.Je = !0)
        }
        get ln() {
          var ww, dw, xw, sw, Kw, ow, vw, Ow, Ww;
          const Sw = null === (ww = this.ne) || void 0 === ww ? void 0 : ww.masking,
            Cw = {
              maskAllInputs: null === (dw = this._instance.config.session_recording) || void 0 === dw ? void 0 : dw.maskAllInputs,
              maskTextSelector: null === (xw = this._instance.config.session_recording) || void 0 === xw ? void 0 : xw.maskTextSelector,
              blockSelector: null === (sw = this._instance.config.session_recording) || void 0 === sw ? void 0 : sw.blockSelector,
              maskAllElementAttributes: null === (Kw = this._instance.config.session_recording) || void 0 === Kw ? void 0 : Kw.maskAllElementAttributes
            },
            Hw = null !== (ow = null == Cw ? void 0 : Cw.maskAllInputs) && void 0 !== ow ? ow : null == Sw ? void 0 : Sw.maskAllInputs,
            bw = null !== (vw = null == Cw ? void 0 : Cw.maskTextSelector) && void 0 !== vw ? vw : null == Sw ? void 0 : Sw.maskTextSelector,
            mw = null !== (Ow = null == Cw ? void 0 : Cw.blockSelector) && void 0 !== Ow ? Ow : null == Sw ? void 0 : Sw.blockSelector,
            Dw = null !== (Ww = null == Cw ? void 0 : Cw.maskAllElementAttributes) && void 0 !== Ww ? Ww : null == Sw ? void 0 : Sw.maskAllElementAttributes;
          return cK(Hw) && cK(bw) && cK(mw) && cK(Dw) ? void 0 : {
            maskAllInputs: null == Hw || Hw,
            maskTextSelector: bw,
            blockSelector: mw,
            maskAllElementAttributes: Dw
          }
        }
        un() {
          var ww;
          if (this.xe) return;
          const dw = null === (ww = this.ne) || void 0 === ww ? void 0 : ww.masking;
          if (VK(dw)) return;
          const xw = this._instance.config.session_recording,
            sw = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((ww => {
              const sw = null == xw ? void 0 : xw[ww],
                Kw = dw[ww];
              return !cK(sw) && sw !== Kw
            }));
          0 !== sw.length && (this.xe = !0, WW.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + sw.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == xw ? void 0 : xw.maskAllInputs,
              maskTextSelector: null == xw ? void 0 : xw.maskTextSelector,
              blockSelector: null == xw ? void 0 : xw.blockSelector,
              maskAllElementAttributes: null == xw ? void 0 : xw.maskAllElementAttributes
            },
            project: dw
          }))
        }
        get cn() {
          var ww;
          return yK(null === (ww = this._instance.config.session_recording.canvasCapture) || void 0 === ww ? void 0 : ww.resolutionScale, .1, 1, uK("canvas recording resolution scale"), 1)
        }
        get dn() {
          var ww, dw, xw, sw, Kw, ow, vw;
          const Ow = this._instance.config.session_recording.captureCanvas,
            Ww = null === (ww = this.ne) || void 0 === ww ? void 0 : ww.canvasRecording,
            Sw = null !== (dw = null !== (xw = null == Ow ? void 0 : Ow.recordCanvas) && void 0 !== xw ? xw : null == Ww ? void 0 : Ww.enabled) && void 0 !== dw && dw,
            Cw = null !== (sw = null !== (Kw = null == Ow ? void 0 : Ow.canvasFps) && void 0 !== Kw ? Kw : null == Ww ? void 0 : Ww.fps) && void 0 !== sw ? sw : 4;
          let Hw = null !== (ow = null !== (vw = null == Ow ? void 0 : Ow.canvasQuality) && void 0 !== vw ? vw : null == Ww ? void 0 : Ww.quality) && void 0 !== ow ? ow : .4;
          if ("string" == typeof Hw) {
            const ww = parseFloat(Hw);
            Hw = isNaN(ww) ? .4 : ww
          }
          return {
            enabled: Sw,
            fps: yK(Cw, 0, 12, uK("canvas recording fps"), 4),
            quality: yK(Hw, 0, 1, uK("canvas recording quality"), .4)
          }
        }
        get hn() {
          var ww;
          const dw = !!(null === (ww = this.ne) || void 0 === ww ? void 0 : ww.consoleLogRecordingEnabled),
            xw = this._instance.config.enable_recording_console_log;
          return null != xw ? xw : dw
        }
        get fn() {
          var ww, dw, xw;
          const sw = null === (ww = this.ne) || void 0 === ww ? void 0 : ww.networkPayloadCapture,
            Kw = {
              recordHeaders: null === (dw = this._instance.config.session_recording) || void 0 === dw ? void 0 : dw.recordHeaders,
              recordBody: null === (xw = this._instance.config.session_recording) || void 0 === xw ? void 0 : xw.recordBody
            },
            ow = (null == Kw ? void 0 : Kw.recordHeaders) || (null == sw ? void 0 : sw.recordHeaders),
            vw = (null == Kw ? void 0 : Kw.recordBody) || (null == sw ? void 0 : sw.recordBody),
            Ow = OW(this._instance.config.capture_performance),
            Ww = OW(null == sw ? void 0 : sw.capturePerformance),
            Sw = !!(NK(Ow) ? Ow : Ww);
          return ow || vw || Sw ? {
            recordHeaders: ow,
            recordBody: vw,
            recordPerformance: Sw
          } : void 0
        }
        vn() {
          var ww, dw;
          const xw = [],
            Kw = null === (ww = CK.__PosthogExtensions__) || void 0 === ww || null === (ww = ww.rrwebPlugins) || void 0 === ww ? void 0 : ww.getRecordConsolePlugin;
          Kw && this.hn && xw.push(Kw());
          const ow = null === (dw = CK.__PosthogExtensions__) || void 0 === dw || null === (dw = dw.rrwebPlugins) || void 0 === dw ? void 0 : dw.getRecordNetworkPlugin;
          if (this.fn && YK(ow))
            if (!kK.includes(WK.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const ww = YK(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              xw.push(ow(sw(sw({}, ((ww, dw, xw) => {
                const Kw = {
                    payloadSizeLimitBytes: vo.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...vo.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...dw.payloadHostDenyList || [], ...vo.payloadHostDenyList]
                  },
                  ow = !1 !== ww.session_recording.recordHeaders && dw.recordHeaders,
                  vw = !1 !== ww.session_recording.recordBody && dw.recordBody,
                  Ow = !1 !== ww.capture_performance && dw.recordPerformance,
                  Ww = (ww => {
                    const dw = oo(ww);
                    return ww => ((null == ww ? void 0 : ww.requestBody) && (ww.requestBody = bo(ww.requestBody, ww.requestHeaders, dw, "Request")), (null == ww ? void 0 : ww.responseBody) && (ww.responseBody = bo(ww.responseBody, ww.responseHeaders, dw, "Response")), ww)
                  })(Kw),
                  Sw = dw => {
                    return Ww(((ww, dw, xw) => {
                      var sw;
                      if (null == xw ? void 0 : xw(ww.name)) return;
                      const Kw = QK(ww.name);
                      let ow = 0 === dw.indexOf("http") ? null === (sw = QK(dw)) || void 0 === sw ? void 0 : sw.pathname : dw;
                      "/" === ow && (ow = "");
                      const vw = null == Kw ? void 0 : Kw.pathname.replace(ow || "", "");
                      return Kw && vw && Ho.some((ww => 0 === vw.indexOf(ww))) ? void 0 : ww
                    })((Co((sw = dw).requestHeaders), Co(sw.responseHeaders), sw), ww.api_host, xw));
                    var sw
                  },
                  Cw = YK(ww.session_recording.maskNetworkRequestFn);
                return Cw && YK(ww.session_recording.maskCapturedNetworkRequestFn) ? qK.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : Cw && (ww.session_recording.maskCapturedNetworkRequestFn = dw => {
                  const xw = ww.session_recording.maskNetworkRequestFn({
                    url: dw.name
                  });
                  return !xw && dw.isInitial ? xw : sw(sw({}, dw), {}, {
                    name: null == xw ? void 0 : xw.url
                  })
                }), Kw.maskRequestFn = YK(ww.session_recording.maskCapturedNetworkRequestFn) ? dw => {
                  var xw, sw;
                  const Kw = Sw(dw);
                  if (!Kw) return;
                  const ow = Kw.isInitial ? {
                      name: "",
                      entryType: Kw.entryType,
                      startTime: Kw.startTime,
                      duration: Kw.duration,
                      endTime: Kw.endTime,
                      timeOrigin: Kw.timeOrigin,
                      timestamp: Kw.timestamp,
                      isInitial: !0
                    } : void 0,
                    vw = null === (xw = (sw = ww.session_recording).maskCapturedNetworkRequestFn) || void 0 === xw ? void 0 : xw.call(sw, Kw);
                  return VK(vw) && ow ? (Do.add(ow), ow) : null != vw ? vw : void 0
                } : ww => function(ww) {
                  if (!cK(ww)) return ww.requestBody = mo(ww.requestBody, "Request"), ww.responseBody = mo(ww.responseBody, "Response"), ww
                }(Sw(ww)), sw(sw(sw({}, vo), Kw), {}, {
                  recordHeaders: ow,
                  recordBody: vw,
                  recordPerformance: Ow,
                  recordInitialRequests: Ow,
                  streamNetworkBody: !0 === ww.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.fn, ww)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else WW.info("NetworkCapture not started because we are on localhost.");
          return xw
        }
        pn(ww) {
          return this._instance.config.disable_capture_url_hashes ? fK(ww) : ww
        }
        mn(ww) {
          const dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? fK(ww) : this.pn(ww),
            xw = this._instance.config.mask_personal_data_properties ? [...jO, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(ww, dw) {
            if (!ww || !dw || !dw.length) return ww;
            const xw = ww.split("#"),
              sw = xw[1],
              Kw = (xw[0] || "").split("?"),
              ow = Kw[1],
              vw = Kw[0],
              Ow = (ow || "").split("&"),
              Ww = [];
            for (let Cw = 0; Ow.length > Cw; Cw++) {
              const ww = Ow[Cw].split("=");
              DK(ww) && (dw.includes(ww[0]) ? Ww.push(ww[0] + "=<masked>") : Ww.push(Ow[Cw]))
            }
            let Sw = vw;
            return null != ow && (Sw += "?" + Ww.join("&")), null != sw && (Sw += "#" + sw), Sw
          }(dw, xw))
        }
        gn(ww) {
          const dw = this._instance.config.session_recording;
          if (dw.maskCapturedNetworkRequestFn) {
            var xw;
            const sw = dw.maskCapturedNetworkRequestFn({
              name: ww
            });
            return null !== (xw = null == sw ? void 0 : sw.name) && void 0 !== xw ? xw : null == sw ? void 0 : sw.url
          }
          if (dw.maskNetworkRequestFn) {
            const xw = dw.maskNetworkRequestFn({
              url: ww
            });
            return null == xw ? void 0 : xw.url
          }
          return ww
        }
        yn(ww) {
          try {
            return ww.rrwebMethod(), !0
          } catch (dw) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: ww.enqueuedAt || Date.now(),
              attempt: ww.attempt + 1,
              rrwebMethod: ww.rrwebMethod
            }) : WW.warn("could not emit queued rrweb event.", dw, ww), !1
          }
        }
        Vt(ww, dw) {
          return this.yn(CW((() => bW().addCustomEvent(ww, dw))))
        }
        bn() {
          var ww;
          return this.ae && !0 === (null === (ww = this._instance.config.session_recording) || void 0 === ww ? void 0 : ww.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(ww) {
          if (!this.bn()) return !1;
          try {
            const dw = bW();
            return !!dw && (dw.addCustomEvent("$json_ld", ww), this.bn())
          } catch (ww) {
            return !1
          }
        }
        kn() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var dw;
            return null === (dw = this._n) || void 0 === dw ? void 0 : dw.scan(ww)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !oK) return;
            const ww = new URL(oK.location.href),
              dw = this.mn(ww.origin + ww.pathname + ww.search);
            this.xn !== dw && (this.xn = dw, this.Vt("$url_changed", {
              href: dw
            }))
          } catch (ww) {}
        }
        Cn() {
          if (this.ce.length) {
            const ww = [...this.ce];
            this.ce = [], ww.forEach((ww => {
              Date.now() - ww.enqueuedAt > 2e3 || this.yn(ww)
            }))
          }
        }
        jt() {
          return this.yn(CW((() => bW().takeFullSnapshot())))
        }
        get In() {
          var ww, dw, xw;
          if ((null === (ww = this.re) || void 0 === ww ? void 0 : ww.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var sw;
            const ww = null === (sw = this._instance.config.session_recording) || void 0 === sw ? void 0 : sw.trigger_pending_buffer_interval_millis;
            return IK(ww) && Number.isFinite(ww) && ww >= 1e3 && 36e5 >= ww ? ww : 6e4
          }
          return null !== (dw = null === (xw = this._instance.config.session_recording) || void 0 === xw ? void 0 : xw.full_snapshot_interval_millis) && void 0 !== dw ? dw : 3e5
        }
        Mn() {
          if (this.Tn && clearInterval(this.Tn), !0 === this.de) return;
          const ww = this.In;
          ww && (this.Tn = setInterval((() => {
            this.jt()
          }), ww))
        }
        Bt(ww) {
          "event" === ww && this.Rn(), !this.Y.urlBlocked && ["sampled", "active"].includes(this.status) && this.Mn()
        }
        En() {
          var ww;
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (ww = this._n) || void 0 === ww || ww.scan(), clearInterval(this.Tn), WW.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var ww;
          this.Y.urlBlocked && (null === (ww = this._n) || void 0 === ww || ww.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), WW.info("recording resumed"))
        }
        $n(ww, dw) {
          var xw;
          if ("event" === ww && this.Rn(), !this.ue && (null === (xw = this.re) || void 0 === xw ? void 0 : xw.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var sw, Kw;
              const xw = "url" === ww ? Xo : Bo;
              null === (sw = this._instance.persistence) || void 0 === sw || sw.register({
                [xw]: this.sessionId
              }), null === (Kw = this.re) || void 0 === Kw || Kw.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(ww + "_trigger_matched", {
                ["url" === ww ? "matchedUrl" : "matchedEvent"]: dw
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
          const ww = this._instance.get_property("$session_recording_remote_config");
          if (!ww) return;
          let dw;
          try {
            dw = tK(ww) ? ww : JSON.parse(ww)
          } catch (ww) {
            return void WW.warn("persisted remote config for session recording is invalid and will be ignored", ww)
          }
          if (!this.isStarted && !this.Ue) {
            var xw;
            const sw = null !== (xw = dw.cache_timestamp) && void 0 !== xw ? xw : Date.now();
            if (Date.now() - sw > 36e5) return void WW.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: sw,
              persistedConfig: ww
            })
          }
          return dw
        }
        On(ww, dw, xw) {
          this._instance.get_property(ww) && (dw(), xw())
        }
        start(ww) {
          var dw, xw;
          const sw = this.ne;
          if (!sw) return void WW.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const ww = !1 !== this.de && !this.we;
            this.Ke(ww ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = ww, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: Kw,
            windowId: ow,
            sessionStartTimestamp: vw
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = Kw, this.je = ow, this._sessionStartTimestamp = vw, this.Ln(), null === (dw = this._instance.persistence) || void 0 === dw || dw.unregister("$debug_first_full_snapshot_timestamp"), (null == sw ? void 0 : sw.endpoint) && (this.oe = null == sw ? void 0 : sw.endpoint), this.re = 2 === (null == sw ? void 0 : sw.version) && (null == sw ? void 0 : sw.triggerGroups) && sw.triggerGroups.length > 0 ? new AO(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new aO(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(sw), null === (xw = this.Wt) || void 0 === xw || xw.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((ww, dw) => this.$n(ww, dw))), this.On(zo, (() => {
            this.overrideSampling()
          }), (() => {
            var ww;
            return null === (ww = this._instance.persistence) || void 0 === ww ? void 0 : ww.unregister(zo)
          })), this.On(eo, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var ww;
            return null === (ww = this._instance.persistence) || void 0 === ww ? void 0 : ww.unregister(eo)
          })), this.On(Fo, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var ww;
            return null === (ww = this._instance.persistence) || void 0 === ww ? void 0 : ww.unregister(Fo)
          })), this.On(Go, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var ww;
            return null === (ww = this._instance.persistence) || void 0 === ww ? void 0 : ww.unregister(Go)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (lK(oK, "beforeunload", this.Ze), lK(oK, "pagehide", this.en), lK(oK, "offline", this.nn), lK(oK, "online", this.rn), lK(OK, "visibilitychange", this.sn), !this.De && YK(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && YK(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((ww, dw, xw) => {
              var sw;
              null === (sw = this.Ne) || void 0 === sw || sw.call(this), this.Ne = void 0, this.qe(ww, dw, xw)
            }))
          })) : YK(this.Yt.on) || WW.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), VK(this.Le) && (this.Le = this._instance.on("eventCaptured", (ww => {
            try {
              if ("$pageview" === ww.event) {
                const dw = (null == ww ? void 0 : ww.properties.$current_url) ? this.mn(ww.properties.$current_url) : "";
                if (!dw) return;
                this.Vt("$pageview", {
                  href: dw
                })
              }
            } catch (ww) {
              WW.error("Could not add $pageview to rrweb session", ww)
            }
          }))), "active" === this.status && this.qt(ww || "recording_initialized"))
        }
        Fn() {
          var ww, dw, xw, sw, Kw, ow;
          null == oK || oK.removeEventListener("beforeunload", this.Ze), null == oK || oK.removeEventListener("pagehide", this.en), null == oK || oK.removeEventListener("offline", this.nn), null == oK || oK.removeEventListener("online", this.rn), null == OK || OK.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (ww = this.Le) || void 0 === ww || ww.call(this), this.Le = void 0, null === (dw = this.Wt) || void 0 === dw || dw.call(this), this.Wt = void 0, null === (xw = this.De) || void 0 === xw || xw.call(this), this.De = void 0, null === (sw = this.Fe) || void 0 === sw || sw.call(this), this.Fe = void 0, null === (Kw = this.Ne) || void 0 === Kw || Kw.call(this), this.Ne = void 0, null === (ow = this.re) || void 0 === ow || ow.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var ww, dw;
          null === (ww = this.Bn) || void 0 === ww || ww.stop(), this.ce = [], null === (dw = this._n) || void 0 === dw || dw.stop(), this._n = void 0, this.ae = !1;
          try {
            var xw;
            null === (xw = this.se) || void 0 === xw || xw.call(this)
          } catch (ww) {
            WW.warn("could not stop rrweb", ww)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const ww = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            ww === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), WW.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), WW.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), WW.info("stopped")
        }
        Un() {
          this.Ke(void 0, {
            preserveLogDedup: this.Ue
          }), this.ye = !1
        }
        flushBeforeIdentityReset() {
          (this.isStarted || this.Pe) && (this.Xe(), this.Ye())
        }
        He(ww) {
          this.Ue = !0, this.le = Date.now();
          try {
            var dw, xw;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (dw = HW()) || void 0 === dw || null === (xw = dw.resetSnapshotCostState) || void 0 === xw || xw.call(dw), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(ww ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(ww) {
          let {
            preserveLogDedup: dw = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !cK(ww), this.Hn = ww, cK(ww)) return void(dw || (this.Vn = void 0));
          if (this.Ue) return;
          const xw = `${this.sessionId}:${ww}`;
          xw !== this.Vn && (this.Vn = xw, WW.info(`holding buffer: ${ww}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: ww = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, ww && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), WW.info("discarded")
        }
        Qn(ww, dw, xw, sw, Kw) {
          if (-1 === xw) return this.me += 1, void WW.warn("could not stringify event - dropping it to keep the rest of the recording");
          const ow = {
            $snapshot_bytes: xw,
            $snapshot_data: dw,
            $session_id: sw,
            $window_id: Kw
          };
          "disabled" !== this.status ? (this.Zn(ww, sw), this.Jn(ow)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (ww) {
            this.Se || (this.Se = !0, WW.error("could not track full snapshot cost", ww))
          }
        }
        Xn() {
          var ww, dw;
          const xw = null === (ww = HW()) || void 0 === ww || null === (dw = ww.getLastSnapshotCost) || void 0 === dw ? void 0 : dw.call(ww);
          xw && xw !== this.Wn && (this.Wn = xw, 500 > xw.durationMs || WW.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(xw.durationMs),
            stylesheetMs: Math.round(xw.stylesheetMs),
            nodeCount: xw.nodeCount,
            cssRuleCount: xw.cssRuleCount,
            nonDeferrableCssRuleCount: xw.nonDeferrableCssRuleCount,
            deferredStylesheetCount: xw.deferredStylesheetCount
          }))
        }
        Zn(ww, dw) {
          2 !== ww.type ? 3 === ww.type && (cK(this.Te) || this.Te === dw || this.Re === dw || (this.Re = dw, WW.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: dw
          }), this.jt())) : this.Te = dw
        }
        Yn(ww) {
          ww.counted && ww.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), ww.counted = !1, this.Ae = this.Ae.filter((dw => dw !== ww))
        }
        ti(ww, dw, xw) {
          ww.processed || ww.generation !== this.Oe || (ww.processed = !0, this.Qn(ww.event, dw, xw, ww.targetSessionId, ww.targetWindowId))
        }
        ei(ww) {
          try {
            let dw, xw = ww.event;
            if (ww.compressionEnabled) try {
              ({
                event: xw,
                size: dw
              } = pW(ww.event))
            } catch (ww) {
              WW.warn("could not process queued compression event - will use uncompressed event", ww)
            }
            cK(dw) && (dw = hv(ww.event));
            try {
              this.ti(ww, xw, dw)
            } catch (ww) {
              WW.warn("could not capture queued compression event", ww)
            }
          } finally {
            this.Yn(ww)
          }
        }
        Xe() {
          [...this.Ae].forEach((ww => {
            try {
              this.ei(ww)
            } catch (ww) {
              WW.warn("could not drain queued compression event", ww)
            }
          }))
        }
        ni(ww, dw, xw, sw) {
          var Kw = this;
          const vw = {
            event: ww,
            compressionEnabled: dw,
            targetSessionId: xw,
            targetWindowId: sw,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(vw), this.$e += 1;
          const Ow = (Ww = ow((function*() {
            try {
              if (vw.processed) return;
              let xw, sw;
              try {
                const Kw = dw ? yW(ww) ? yield function(ww) {
                  return TW.apply(this, arguments)
                }(ww): pW(ww): {
                  event: ww,
                  size: hv(ww)
                };
                xw = Kw.event, sw = Kw.size
              } catch (dw) {
                WW.warn("could not process queued compression event - will use uncompressed event", dw), xw = ww, sw = hv(ww)
              }
              Kw.ti(vw, xw, sw)
            } finally {
              Kw.Yn(vw)
            }
          })), function() {
            return Ww.apply(this, arguments)
          });
          var Ww;
          this.jn = this.jn ? this.jn.catch((() => {})).then(Ow) : Ow()
        }
        onRRwebEmit(ww) {
          var dw, xw, sw, Kw, ow, vw, Ow, Ww, Sw, Cw, Hw, bw;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !ww || !tK(ww)) return;
          if (4 === ww.type) {
            const dw = this.mn(ww.data.href);
            if (this.xn = dw, !dw) return;
            ww.data.href = dw
          } else this.Sn();
          if (null === (dw = this.re) || void 0 === dw || dw.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((ww, dw) => this.$n(ww, dw))), this.Y.urlBlocked && (5 !== (Cw = ww).type || "recording paused" !== Cw.data.tag)) return;
          2 === ww.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (Hw = this.Bn) || void 0 === Hw || Hw.reset(), null === (bw = this._instance.persistence) || void 0 === bw || bw.register_once({
            $debug_first_full_snapshot_timestamp: ww.timestamp
          }, void 0));
          const mw = 2 === ww.type && (null === (xw = this.re) || void 0 === xw ? void 0 : xw.hasPendingTriggers(this.sessionId));
          mw && this.ii();
          const Dw = this.Bn ? this.Bn.throttleMutations(ww) : ww;
          if (!Dw) return void(!0 === this.de && this.he++);
          const Yw = function(ww) {
              const dw = ww;
              if (dw && tK(dw) && 6 === dw.type && tK(dw.data) && "rrweb/console@1" === dw.data.plugin) {
                dw.data.payload.payload.length > 10 && (dw.data.payload.payload = dw.data.payload.payload.slice(0, 10), dw.data.payload.payload.push("...[truncated]"));
                const xw = [];
                for (let ww = 0; dw.data.payload.payload.length > ww; ww++) xw.push(dw.data.payload.payload[ww] && dw.data.payload.payload[ww].length > 2e3 ? dw.data.payload.payload[ww].slice(0, 2e3) + "...[truncated]" : dw.data.payload.payload[ww]);
                return dw.data.payload.payload = xw, ww
              }
              return ww
            }(Dw),
            tw = function(ww) {
              return aW(ww) ? ww.data.payload : null
            }(Yw),
            Mw = function(ww) {
              return AW(ww) ? ww.data.payload : null
            }(Yw),
            nw = function(ww) {
              return iW(ww) ? ww.data.payload : null
            }(Yw);
          tw || Mw ? (null == tw ? void 0 : tw.lastActivityTimestamp) && (Yw.timestamp = tw.lastActivityTimestamp) : (null == nw ? void 0 : nw.sessionId) || this.ri(Yw);
          const Vw = null !== (sw = null !== (Kw = null !== (ow = null == tw ? void 0 : tw.currentSessionId) && void 0 !== ow ? ow : null == Mw ? void 0 : Mw.nextSessionId) && void 0 !== Kw ? Kw : null == nw ? void 0 : nw.sessionId) && void 0 !== sw ? sw : this.Xt,
            Iw = null !== (vw = null !== (Ow = null !== (Ww = null == tw ? void 0 : tw.currentWindowId) && void 0 !== Ww ? Ww : null == Mw ? void 0 : Mw.nextWindowId) && void 0 !== Ow ? Ow : null == nw ? void 0 : nw.windowId) && void 0 !== vw ? vw : this.je;
          if (!0 === this.de && ! function(ww) {
              return iW(ww) || aW(ww) || AW(ww)
            }(Yw)) return void(function(ww) {
            return 2 === ww.type || 4 === ww.type || 3 === ww.type && 9 !== ww.data.source
          }(Yw) && this.he++);
          2 === Yw.type && (this.he = 0), nw && (Yw.timestamp = nw.lastActivityTimestamp + nw.threshold);
          const Nw = this.ae;
          this.ae = !0, mw ? this.kn(!0) : Nw || this.kn();
          const Pw = null === (Sw = this._instance.config.session_recording.compress_events) || void 0 === Sw || Sw;
          if (5 === Yw.type && "$json_ld" === Yw.data.tag) {
            let dw;
            try {
              dw = oK ? this.mn(oK.location.href) : void 0
            } catch (ww) {}
            Yw.data.href = dw
          }
          if (this.$e > 0 || Pw && yW(Yw)) return void this.ni(Yw, Pw, Vw, Iw);
          const {
            event: yw,
            size: Ew
          } = Pw ? pW(Yw) : {
            event: Yw,
            size: hv(Yw)
          };
          this.Qn(Yw, yw, Ew, Vw, Iw)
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
          }) : Hv
        }
        log(ww) {
          let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var xw;
          null === (xw = this._instance.sessionRecording) || void 0 === xw || xw.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: dw,
                trace: [],
                payload: [JSON.stringify(ww)]
              }
            },
            timestamp: Date.now()
          })
        }
        overrideLinkedFlag() {
          this.et.linkedFlagSeen = !0, this.jt(), this.Rn(), this.qt("linked_flag_overridden")
        }
        overrideSampling() {
          var ww;
          null === (ww = this._instance.persistence) || void 0 === ww || ww.register({
            $session_is_sampled: this.sessionId,
            $replay_sample_rate: null
          }), this.jt(), this.Rn(), this.qt("sampling_overridden")
        }
        overrideTrigger(ww) {
          this.$n(ww), this.Rn()
        }
        oi() {
          try {
            var ww;
            const dw = null == oK || null === (ww = oK.location) || void 0 === ww ? void 0 : ww.href;
            if (!dw) return;
            const xw = this.mn(dw);
            if (!xw) return;
            return new URL(xw).hostname || void 0
          } catch (ww) {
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
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((ww => 5 === (null == ww ? void 0 : ww.type) && !aW(ww) && !AW(ww)))
        }
        li() {
          var ww, dw;
          return null !== (ww = null === (dw = this.re) || void 0 === dw ? void 0 : dw.getPendingTriggerConditions(this.sessionId)) && void 0 !== ww ? ww : []
        }
        ui(ww) {
          if ("buffering" !== ww) return cK(this.ci) || this._instance.register_for_session({
            [Kv]: []
          }), void(this.ci = void 0);
          const dw = this.li();
          if (0 === dw.length) return cK(this.ci) || this._instance.register_for_session({
            [Kv]: []
          }), void(this.ci = void 0);
          const xw = dw.join(", "),
            sw = `${this.sessionId}:${xw}`;
          sw !== this.ci && (this.ci = sw, this._instance.register_for_session({
            [Kv]: dw
          }), WW.info(`buffering: ${xw}`))
        }
        di() {
          var ww;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (ww = this._instance.persistence) || void 0 === ww ? void 0 : ww.hi) && VO.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, VO.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const ww = VO.Dt(this.an);
          VO.Pt(this.an), tK(ww) && DK(ww.data) && 0 !== ww.data.length && DK(ww.sizes) && ww.sizes.length === ww.data.length && IK(ww.size) && ww.sessionId === this.Xt && ww.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = ww))
        }
        Ye() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var dw;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (ww && this.fi(), this.Rt);
          const xw = this.Rt;
          null === (dw = this.re) || void 0 === dw || dw.ensureSamplingDecision(this.sessionId);
          const Kw = this.Ge(),
            ow = this.status;
          if (this.ui(ow), "buffering" === ow || "paused" === ow || "disabled" === ow || Kw) return !ww || "active" !== ow && "sampled" !== ow || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== xw) return this.Rt;
          if (xw.data.length > 0) {
            var vw;
            const ww = this.oi();
            uv(xw).forEach((dw => {
              try {
                var xw;
                null === (xw = this.Be) || void 0 === xw || xw.trackSize(dw.sessionId, dw.size), this.mi(sw(sw(sw(sw({
                  $snapshot_bytes: dw.size,
                  $snapshot_data: dw.data,
                  $session_id: dw.sessionId,
                  $window_id: dw.windowId,
                  $lib: IO.LIB_NAME,
                  $lib_version: IO.LIB_VERSION,
                  $snapshot_host: ww
                }, this.fe > 0 ? {
                  $sdk_debug_replay_throttled_mutations_dropped: this.fe
                } : {}), this.ve > 0 ? {
                  $sdk_debug_replay_oversized_mutations_dropped: this.ve
                } : {}), this.pe > 0 ? {
                  $sdk_debug_replay_oversized_mutation_bytes_dropped: this.pe
                } : {}), this.me > 0 ? {
                  $sdk_debug_replay_unstringifiable_events_dropped: this.me
                } : {}))
              } catch (ww) {
                WW.warn("could not capture snapshot chunk - skipping it", ww)
              }
            })), cK(this.pi) || (VO.Pt(this.an), this.pi = void 0), null === (vw = this.re) || void 0 === vw || vw.onFlushComplete()
          }
          return this.tn()
        }
        Jn(ww) {
          var dw;
          const xw = 2 + ((null === (dw = this.Rt) || void 0 === dw ? void 0 : dw.data.length) || 0),
            sw = ww.$session_id,
            Kw = this.Rt.sessionId !== sw;
          if (Kw || !0 !== this.de && !this.ge && this.Rt.size + ww.$snapshot_bytes + xw > 943718.4) {
            const dw = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== dw) return;
            Kw && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = sw, this.Rt.windowId = ww.$window_id
          }
          this.ge && (this.be || this.Rt.size + ww.$snapshot_bytes + xw > 943718.4) ? this.be = !0 : (this.Rt.size += ww.$snapshot_bytes, this.Rt.data.push(ww.$snapshot_data), this.Rt.sizes.push(ww.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
        }
        mi(ww) {
          this._instance.capture("$snapshot", ww, {
            _url: this._instance.requestRouter.endpointFor("api", this.oe),
            _noTruncate: !0,
            _batchKey: "recordings",
            skip_client_rate_limiting: !0
          })
        }
        get Qe() {
          var ww, dw;
          const xw = null === (ww = this.Rt) || void 0 === ww ? void 0 : ww.data[(null === (dw = this.Rt) || void 0 === dw ? void 0 : dw.data.length) - 1];
          return xw ? xw.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let ww = -1;
          for (let dw = this.Rt.data.length - 1; dw >= 0; dw--)
            if (4 === this.Rt.data[dw].type) {
              ww = dw;
              break
            } return 0 > ww ? this.tn() : (this.Rt.data = this.Rt.data.slice(ww), this.Rt.sizes = this.Rt.sizes.slice(ww), this.Rt.size = this.Rt.sizes.reduce(((ww, dw) => ww + dw), 0), this.Rt)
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
        qt(ww, dw) {
          this._instance.register_for_session({
            [Cv]: ww
          }), WW.info(ww.replace("_", " "), dw), "session_id_changed" !== ww && this.Vt("$recording_started", sw({
            reason: ww
          }, dw))
        }
        gi(ww) {
          var dw;
          return 3 === ww.type && -1 !== SW.indexOf(null === (dw = ww.data) || void 0 === dw ? void 0 : dw.source)
        }
        ri(ww) {
          const dw = this.gi(ww);
          dw || !0 === this.de || ww.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: ww.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: xw,
            sessionId: sw
          } = this.Yt.checkAndGetSessionAndWindowId(!dw, ww.timestamp);
          let Kw = !1;
          if (dw && (this.le = ww.timestamp, this.de)) {
            const dw = "unknown" === this.de;
            this.de = !1, dw || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: ww.type
            }), Kw = !0)
          }
          const ow = this.Xt !== sw,
            vw = this.je !== xw;
          if (this.je = xw, this.Xt = sw, ow || vw) {
            const ww = ow && !1 !== this.de;
            ww && (this.de = "unknown"), this.He(ww)
          } else if (dw && this.Rn(), Kw) {
            var Ow;
            const ww = ["sampled", "active"].includes(this.status) || (null === (Ow = this.re) || void 0 === Ow ? void 0 : Ow.hasPendingTriggers(this.sessionId));
            this.he > 0 && ww && this.jt(), this.kn(), this.Mn()
          }
        }
        ze() {
          var ww;
          null === (ww = this.re) || void 0 === ww || ww.clearConditionalRecordingPersistence()
        }
        get sdkDebugProperties() {
          var ww;
          return {
            $recording_status: this.status,
            $sdk_debug_replay_flush_hold_reason: this.Hn,
            $sdk_debug_replay_internal_buffer_length: this.Rt.data.length,
            $sdk_debug_replay_internal_buffer_size: this.Rt.size,
            $sdk_debug_session_start: this._sessionStartTimestamp,
            $sdk_debug_replay_flushed_size: null === (ww = this.Be) || void 0 === ww ? void 0 : ww.currentTrackedSize(this.sessionId),
            $sdk_debug_replay_rrweb_error: this.ke,
            [Wv]: this.yi,
            [Sv]: this._e
          }
        }
        get yi() {
          var ww, dw, xw;
          return !!this.se && (null === (ww = null === (dw = bW()) || void 0 === dw || null === (xw = dw.isRecording) || void 0 === xw ? void 0 : xw.call(dw)) || void 0 === ww || ww)
        }
        Dn() {
          var ww;
          if (this.se) return;
          this._e = !0;
          const dw = {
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
            xw = this._instance.config.session_recording;
          for (const [Cw, Hw] of Object.entries(xw || {}))
            if (Cw in dw)
              if ("maskInputOptions" === Cw) dw.maskInputOptions = sw({
                password: !0
              }, Hw);
              else if ("sampling" === Cw) {
            const ww = null != Hw ? Hw : {},
              xw = {};
            cK(ww.mousemove) || (xw.mousemove = ww.mousemove), cK(ww.mouseInteraction) || (xw.mouseInteraction = ww.mouseInteraction), dw.sampling = xw
          } else dw[Cw] = Hw;
          var Kw, ow, vw, Ow;
          !0 === (null == xw ? void 0 : xw.captureJsonLd) && !0 !== dw.slimDOMOptions && "all" !== dw.slimDOMOptions && (dw.slimDOMOptions = sw(sw({}, dw.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (dw.recordCanvas = !0, dw.sampling = sw(sw({}, dw.sampling), {}, {
            canvas: this.dn.fps
          }), dw.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, dw.canvasResolutionScale = this.cn, dw.canvasMasking = {
            configured: () => {
              var ww;
              return YK(null === (ww = this._instance.config.session_recording) || void 0 === ww || null === (ww = ww.canvasCapture) || void 0 === ww ? void 0 : ww.maskRegionsFn)
            },
            regionsFn: ww => {
              var dw;
              const xw = null === (dw = this._instance.config.session_recording) || void 0 === dw || null === (dw = dw.canvasCapture) || void 0 === dw ? void 0 : dw.maskRegionsFn;
              if (YK(xw)) try {
                var sw;
                return null !== (sw = xw(ww)) && void 0 !== sw ? sw : null
              } catch (ww) {
                return this.Ie || (this.Ie = !0, WW.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", ww)), null
              }
            }
          }), this.ln && (dw.maskAllInputs = null === (Kw = this.ln.maskAllInputs) || void 0 === Kw || Kw, dw.maskTextSelector = null !== (ow = this.ln.maskTextSelector) && void 0 !== ow ? ow : void 0, dw.blockSelector = null !== (vw = this.ln.blockSelector) && void 0 !== vw ? vw : void 0, dw.maskAllElementAttributes = null !== (Ow = this.ln.maskAllElementAttributes) && void 0 !== Ow && Ow), dw.maskAllElementAttributes && dw.maskAttributeFn && (dw.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, WW.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const Ww = bW();
          if (!Ww) return void WW.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (ww = this.Bn) && void 0 !== ww ? ww : new MO(Ww, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (ww, dw) => {
              const xw = `Too many mutations on node '${ww}'. Rate limiting. This could be due to SVG animations or something similar`;
              WW.info(xw, {
                node: dw
              }), this.log("[SessionRecording] " + xw, "warn")
            },
            onDroppedAttributeMutations: ww => this.fe += ww,
            bytesRefillRate: this._instance.config.session_recording.__mutationBytesRefillRate,
            bytesBucketSize: this._instance.config.session_recording.__mutationBytesBucketSize,
            resyncIntervalMs: this.In,
            onDroppedOversizedMutation: ww => {
              0 === this.ve && this.log("[SessionRecording] Dropped an oversized DOM mutation to keep the recording playable. The recording will resync with a full snapshot.", "warn"), this.ve += 1, this.pe += ww
            },
            requestFullSnapshot: () => this.jt()
          });
          const Sw = this.vn();
          if (this.se = Ww(sw(sw({
              emit: ww => {
                this.onRRwebEmit(ww)
              },
              plugins: Sw,
              errorHandler: (ww, dw) => "rrweb" === dw && (this.Me || (this.Me = !0, WW.error("rrweb internal error - recording will continue but may be incomplete", ww)), !0)
            }, dw), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void WW.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == xw ? void 0 : xw.captureJsonLd) && OK && (null == oK ? void 0 : oK.MutationObserver) && !this._n && (this._n = function(ww, dw, xw) {
            const sw = new WeakMap,
              Kw = xw.getCaptureState || (() => !0);
            let ow = hO;
            const vw = function(ww, dw) {
                const xw = dw.attributeFilter;
                return dw.maskAllElementAttributes || dw.maskAttributeFn || (null == xw ? void 0 : xw.length) && !xw.includes("id") ? rO : xw => {
                  const sw = ww.getElementById(xw);
                  return !!sw && "SCRIPT" !== sw.nodeName && (!dw.isRecordedElement || dw.isRecordedElement(sw)) && !oW(sw, dw.blockClass, dw.blockSelector)
                }
              }(ww, xw),
              Ow = dw => {
                try {
                  const Ow = Kw();
                  if (!ow || !1 === Ow || !dw.isConnected || dw.ownerDocument !== ww || function(ww, dw) {
                      return oW(ww, dw.blockClass, dw.blockSelector) || oW(ww, dw.maskTextClass, dw.maskTextSelector)
                    }(dw, xw)) return;
                  const Ww = function(ww) {
                    let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rO,
                      xw = arguments.length > 2 ? arguments[2] : void 0;
                    if (!ww || ww.length > hO) return null;
                    try {
                      const sw = JSON.parse(ww),
                        Kw = {
                          maskUrl: xw,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        ow = DK(sw) ? sw.map((ww => xW(ww, dw, Kw))) : xW(sw, dw, Kw);
                      if (Kw.exceeded || nK(ow) || DK(ow) && (!ow.length || ow.some(nK))) return null;
                      const vw = JSON.stringify(ow);
                      return vw.length > 2e4 ? null : [ow, vw]
                    } catch (ww) {
                      return null
                    }
                  }(dw.text, vw, xw.maskUrl);
                  if (!Ww) return void sw.delete(dw);
                  const [Sw, Cw] = Ww;
                  if (nK(Ow)) return void sw.set(dw, Cw);
                  if (sw.get(dw) !== Cw) {
                    if (Cw.length > ow) return void(ow = 0);
                    xw.emit(Sw) && (sw.set(dw, Cw), ow -= Cw.length)
                  }
                } catch (ww) {
                  return
                }
              };
            try {
              const xw = new dw((ww => {
                try {
                  if (!ow || !1 === Kw()) return;
                  const dw = ww => {
                    for (const dw of vW(ww)) Ow(dw)
                  };
                  for (const xw of ww)
                    if ("childList" === xw.type) sW(xw.target) && Ow(xw.target), xw.addedNodes.forEach(dw);
                    else if ("characterData" === xw.type) {
                    const ww = xw.target.parentNode;
                    ww && sW(ww) && Ow(ww)
                  } else "attributes" === xw.type && sW(xw.target) && Ow(xw.target)
                } catch (ww) {
                  return
                }
              }));
              return xw.observe(ww, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let dw = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  ow && !1 !== Kw() && vW(ww.documentElement).forEach((ww => {
                    dw && sw.delete(ww), Ow(ww)
                  }))
                },
                stop: () => xw.disconnect()
              }
            } catch (ww) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(OK, oK.MutationObserver, {
            maskUrl: ww => this.mn(ww),
            attributeFilter: dw.attributeFilter,
            blockClass: dw.blockClass,
            blockSelector: dw.blockSelector,
            isRecordedElement: ww => Ww.mirror.getId(ww) > 0,
            maskAllElementAttributes: dw.maskAllElementAttributes,
            maskAttributeFn: dw.maskAttributeFn,
            maskTextClass: dw.maskTextClass,
            maskTextSelector: dw.maskTextSelector,
            getCaptureState: () => {
              var ww;
              return !0 !== (null === (ww = this._instance.config.session_recording) || void 0 === ww ? void 0 : ww.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: ww => this.wn(ww)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = NK(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: dw,
            activePlugins: Sw.map((ww => null == ww ? void 0 : ww.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(ww, dw) {
          return this.Vt(ww, dw)
        }
      };
      CK.__PosthogExtensions__ = CK.__PosthogExtensions__ || {}, CK.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: ww => ({
          name: "rrweb/console@1",
          observer: KK,
          options: ww
        }),
        getRecordNetworkPlugin: ww => ({
          name: "rrweb/network@1",
          observer: Ro,
          options: ww
        })
      }, CK.__PosthogExtensions__.rrweb = {
        record: ks,
        version: "v2",
        wasMaxDepthReached: () => Kx,
        resetMaxDepthState() {
          Kx = !1, sx = !1
        },
        getLastSnapshotCost: () => lw,
        getMutationCost: () => sw({}, ew),
        getDeferredStylesheetStats: () => sw({}, Gw),
        getDiscardedDurationSamples: () => iw,
        getObserverInitFailures: () => Lx.size ? Array.from(Lx) : void 0,
        resetSnapshotCostState() {
          hw = 0, qw = 0, uw = 0, Uw = 0, iw = 0, rw = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, lw = null, kw = null, Qw = [], Rw = 0, zw = 0, ew = {
            slowestBatchMs: 0
          }, Gw = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, CK.__PosthogExtensions__.initSessionRecording = (ww, dw) => new jW(ww, dw)
    }()
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);