export const id = 73;
export const ids = [73];
export const modules = {
  43302: () => {
    ! function() {
      function KK(wK) {
        return (KK = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(KK) {
          return typeof KK
        } : function(KK) {
          return KK && "function" == typeof Symbol && KK.constructor === Symbol && KK !== Symbol.prototype ? "symbol" : typeof KK
        })(wK)
      }

      function wK(wK, iK, pK) {
        return (iK = function(wK) {
          var iK = function(wK) {
            if ("object" != KK(wK) || !wK) return wK;
            var iK = wK[Symbol.toPrimitive];
            if (void 0 !== iK) {
              var pK = iK.call(wK, "string");
              if ("object" != KK(pK)) return pK;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(wK)
          }(wK);
          return "symbol" == KK(iK) ? iK : iK + ""
        }(iK)) in wK ? Object.defineProperty(wK, iK, {
          value: pK,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : wK[iK] = pK, wK
      }

      function iK(KK, wK) {
        var iK = Object.keys(KK);
        if (Object.getOwnPropertySymbols) {
          var pK = Object.getOwnPropertySymbols(KK);
          wK && (pK = pK.filter((function(wK) {
            return Object.getOwnPropertyDescriptor(KK, wK).enumerable
          }))), iK.push.apply(iK, pK)
        }
        return iK
      }

      function pK(KK) {
        for (var pK = 1; arguments.length > pK; pK++) {
          var aK = null != arguments[pK] ? arguments[pK] : {};
          pK % 2 ? iK(Object(aK), !0).forEach((function(iK) {
            wK(KK, iK, aK[iK])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(KK, Object.getOwnPropertyDescriptors(aK)) : iK(Object(aK)).forEach((function(wK) {
            Object.defineProperty(KK, wK, Object.getOwnPropertyDescriptor(aK, wK))
          }))
        }
        return KK
      }

      function aK(KK, wK, iK, pK, aK, AK, XK) {
        try {
          var VK = KK[AK](XK),
            rK = VK.value
        } catch (KK) {
          return void iK(KK)
        }
        VK.done ? wK(rK) : Promise.resolve(rK).then(pK, aK)
      }

      function AK(KK) {
        return function() {
          var wK = this,
            iK = arguments;
          return new Promise((function(pK, AK) {
            var XK = KK.apply(wK, iK);

            function VK(KK) {
              aK(XK, pK, AK, VK, rK, "next", KK)
            }

            function rK(KK) {
              aK(XK, pK, AK, VK, rK, "throw", KK)
            }
            VK(void 0)
          }))
        }
      }
      const XK = ["type"];
      var VK = function(KK) {
          return KK[KK.DomContentLoaded = 0] = "DomContentLoaded", KK[KK.Load = 1] = "Load", KK[KK.FullSnapshot = 2] = "FullSnapshot", KK[KK.IncrementalSnapshot = 3] = "IncrementalSnapshot", KK[KK.Meta = 4] = "Meta", KK[KK.Custom = 5] = "Custom", KK[KK.Plugin = 6] = "Plugin", KK
        }({}),
        rK = function(KK) {
          return KK[KK.Mutation = 0] = "Mutation", KK[KK.MouseMove = 1] = "MouseMove", KK[KK.MouseInteraction = 2] = "MouseInteraction", KK[KK.Scroll = 3] = "Scroll", KK[KK.ViewportResize = 4] = "ViewportResize", KK[KK.Input = 5] = "Input", KK[KK.TouchMove = 6] = "TouchMove", KK[KK.MediaInteraction = 7] = "MediaInteraction", KK[KK.StyleSheetRule = 8] = "StyleSheetRule", KK[KK.CanvasMutation = 9] = "CanvasMutation", KK[KK.Font = 10] = "Font", KK[KK.Log = 11] = "Log", KK[KK.Drag = 12] = "Drag", KK[KK.StyleDeclaration = 13] = "StyleDeclaration", KK[KK.Selection = 14] = "Selection", KK[KK.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", KK[KK.CustomElement = 16] = "CustomElement", KK
        }({}),
        QK = function(KK) {
          return KK[KK.MouseUp = 0] = "MouseUp", KK[KK.MouseDown = 1] = "MouseDown", KK[KK.Click = 2] = "Click", KK[KK.ContextMenu = 3] = "ContextMenu", KK[KK.DblClick = 4] = "DblClick", KK[KK.Focus = 5] = "Focus", KK[KK.Blur = 6] = "Blur", KK[KK.TouchStart = 7] = "TouchStart", KK[KK.TouchMove_Departed = 8] = "TouchMove_Departed", KK[KK.TouchEnd = 9] = "TouchEnd", KK[KK.TouchCancel = 10] = "TouchCancel", KK
        }({}),
        WK = function(KK) {
          return KK[KK.Mouse = 0] = "Mouse", KK[KK.Pen = 1] = "Pen", KK[KK.Touch = 2] = "Touch", KK
        }({}),
        UK = function(KK) {
          return KK[KK["2D"] = 0] = "2D", KK[KK.WebGL = 1] = "WebGL", KK[KK.WebGL2 = 2] = "WebGL2", KK
        }({}),
        vK = function(KK) {
          return KK[KK.Play = 0] = "Play", KK[KK.Pause = 1] = "Pause", KK[KK.Seeked = 2] = "Seeked", KK[KK.VolumeChange = 3] = "VolumeChange", KK[KK.RateChange = 4] = "RateChange", KK
        }({}),
        sK = function(KK) {
          return KK[KK.Document = 0] = "Document", KK[KK.DocumentType = 1] = "DocumentType", KK[KK.Element = 2] = "Element", KK[KK.Text = 3] = "Text", KK[KK.CDATA = 4] = "CDATA", KK[KK.Comment = 5] = "Comment", KK
        }({});

      function jK(KK, wK) {
        return -1 !== KK.indexOf(wK)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var tK = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${tK.source}`, "i"), new RegExp(tK.source, "gi"), "0".repeat(32), "0".repeat(16);
      var RK = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        cK = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        PK = {};

      function uK(KK) {
        if (PK[KK]) return PK[KK];
        const wK = function(KK) {
            var wK, iK;
            const pK = null === (wK = globalThis) || void 0 === wK || null === (wK = wK.Zone) || void 0 === wK || null === (iK = wK.__symbol__) || void 0 === iK ? void 0 : iK.call(wK, KK);
            return pK && globalThis[pK] ? globalThis[pK] : void 0
          }(KK) || globalThis[KK],
          iK = wK.prototype,
          pK = KK in RK ? RK[KK] : void 0,
          aK = Boolean(pK && pK.every((KK => {
            var wK;
            return Boolean(null === (wK = Object.getOwnPropertyDescriptor(iK, KK)) || void 0 === wK || null === (wK = wK.get) || void 0 === wK ? void 0 : wK.toString().includes("[native code]"))
          }))),
          AK = KK in cK ? cK[KK] : void 0,
          XK = Boolean(AK && AK.every((KK => {
            var wK;
            return "function" == typeof iK[KK] && (null === (wK = iK[KK]) || void 0 === wK ? void 0 : wK.toString().includes("[native code]"))
          })));
        if (aK && XK) return PK[KK] = wK.prototype, wK.prototype;
        const VK = document.createElement("iframe");
        VK.style.display = "none";
        let rK = !1;
        try {
          document.body.appendChild(VK);
          const pK = VK.contentWindow;
          if (!pK) return wK.prototype;
          const aK = pK[KK].prototype;
          return aK ? (jK(QK = navigator.userAgent, "AppleWebKit") && !jK(QK, "Chrome") && (VK.classList.add("rr-block", "ph-no-capture"), VK.setAttribute("__rrwebUntaintedPrototype", KK), rK = !0), PK[KK] = aK) : iK
        } catch (KK) {
          return iK
        } finally {
          !rK && VK.parentNode && document.body.removeChild(VK)
        }
        var QK
      }
      var YK = Object.create(null);

      function qK(KK, wK, iK) {
        var pK;
        const aK = YK[KK],
          AK = aK[iK];
        if (AK) return AK.call(wK);
        const XK = uK(KK),
          VK = null === (pK = Object.getOwnPropertyDescriptor(XK, iK)) || void 0 === pK ? void 0 : pK.get;
        return VK ? (aK[iK] = VK, VK.call(wK)) : wK[iK]
      }
      YK.Node = Object.create(null), YK.ShadowRoot = Object.create(null), YK.MutationObserver = Object.create(null), YK.Element = Object.create(null);
      var gK, IK = {};

      function LK(KK, wK, iK) {
        const pK = `${KK}.${String(iK)}`;
        if (IK[pK]) return IK[pK].bind(wK);
        const aK = uK(KK)[iK];
        return "function" != typeof aK ? wK[iK] : (IK[pK] = aK, aK.bind(wK))
      }

      function HK() {
        return uK("MutationObserver").constructor
      }

      function hK(KK, wK, iK) {
        try {
          if (!(wK in KK)) return () => {};
          const pK = KK[wK],
            aK = {
              next: pK
            },
            AK = iK((function() {
              for (var KK = arguments.length, wK = new Array(KK), iK = 0; iK < KK; iK++) wK[iK] = arguments[iK];
              return aK.next.apply(this, wK)
            }));
          return "function" == typeof AK && (AK.prototype = AK.prototype || {}, Object.defineProperties(AK, {
            __rrweb_original__: {
              enumerable: !1,
              value: pK
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: aK
            }
          })), KK[wK] = AK, () => {
            if (KK[wK] === AK) return void(KK[wK] = aK.next);
            const iK = KK => {
              var wK;
              return "function" == typeof KK ? null !== (wK = KK.__rrweb_layer__) && void 0 !== wK ? wK : KK.__posthog_layer__ : void 0
            };
            let pK = KK[wK],
              XK = iK(pK);
            for (; XK;) {
              if (XK.next === AK) return void(XK.next = aK.next);
              pK = XK.next, XK = iK(pK)
            }
          }
        } catch (KK) {
          return () => {}
        }
      }
      var NK = {
        childNodes: KK => qK("Node", KK, "childNodes"),
        parentNode: KK => qK("Node", KK, "parentNode"),
        parentElement: KK => qK("Node", KK, "parentElement"),
        textContent: KK => qK("Node", KK, "textContent"),
        isConnected(KK) {
          if (void 0 === gK) {
            var wK;
            const KK = null === (wK = Object.getOwnPropertyDescriptor(uK("Node"), "isConnected")) || void 0 === wK ? void 0 : wK.get;
            gK = (null == KK ? void 0 : KK.toString().includes("[native code]")) ? KK : null
          }
          return null == gK ? void 0 : gK.call(KK)
        },
        contains: (KK, wK) => LK("Node", KK, "contains")(wK),
        getRootNode: KK => LK("Node", KK, "getRootNode")(),
        host: KK => KK && "host" in KK ? qK("ShadowRoot", KK, "host") : null,
        styleSheets: KK => KK.styleSheets,
        shadowRoot: KK => KK && "shadowRoot" in KK ? qK("Element", KK, "shadowRoot") : null,
        querySelector: (KK, wK) => LK("Element", KK, "querySelector")(wK),
        querySelectorAll: (KK, wK) => LK("Element", KK, "querySelectorAll")(wK),
        mutationObserver: HK,
        patch: hK
      };

      function bK() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (KK) {}
        return Date.now()
      }
      var CK = 0,
        DK = 0;

      function JK() {
        CK += 1
      }

      function MK() {
        return CK
      }

      function OK(KK, wK) {
        return (wK !== CK || KK > 6e4) && (DK += 1, !0)
      }
      var dK = 0,
        fK = 0,
        eK = 0,
        oK = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        FK = null,
        ZK = null,
        xK = [],
        yK = 0,
        zK = 0,
        SK = {
          slowestBatchMs: 0
        },
        mK = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function TK(KK) {
        var wK;
        (dK += 1) > 1 || (oK = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, xK = [], yK = 0, ZK = (wK = KK) && wK > 0 ? wK : null, fK = bK(), eK = CK)
      }

      function GK() {
        return 0 === dK ? FK || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (dK -= 1) > 0 ? oK : (oK.durationMs = bK() - fK, oK.deferredStylesheetCount = yK, mK.deferredCount += yK, ZK = null, OK(oK.durationMs, eK) ? oK : FK = oK)
      }

      function EK(KK, wK, iK) {
        let pK = KK.length;
        if (iK >= 32) return pK;
        for (let aK = 0; KK.length > aK; aK++) {
          const AK = KK[aK];
          try {
            const KK = AK.cssRules;
            if (KK && KK.length) pK += EK(KK, wK, iK + 1);
            else if (wK && AK.styleSheet) {
              const KK = AK.styleSheet;
              if (!wK.has(KK)) {
                wK.add(KK);
                const aK = KK.rules || KK.cssRules;
                aK && (pK += EK(aK, wK, iK + 1))
              }
            }
          } catch (KK) {}
        }
        return pK
      }

      function kK(KK) {
        if (0 === dK) return;
        const wK = EK(KK, null, 0);
        oK.cssRuleCount += wK, zK > 0 && (oK.nonDeferrableCssRuleCount += wK)
      }

      function lK(KK) {
        zK += 1;
        try {
          return KK()
        } finally {
          zK -= 1
        }
      }

      function nK(KK) {
        dK > 0 && (oK.stylesheetMs += KK)
      }

      function BK(KK) {
        if (0 === dK || null === ZK) return !1;
        const wK = oK.cssRuleCount - oK.nonDeferrableCssRuleCount;
        return wK >= ZK || wK + function(KK) {
          try {
            const wK = KK && (KK.rules || KK.cssRules);
            if (!wK) return 0;
            const iK = new WeakSet;
            return iK.add(KK), EK(wK, iK, 0)
          } catch (KK) {
            return 0
          }
        }(KK) > ZK
      }

      function Kw() {
        const KK = xK;
        return xK = [], KK
      }

      function ww() {
        mK.failedCount += 1
      }

      function iw(KK) {
        KK > 0 && (mK.abandonedCount += KK)
      }

      function pw(KK) {
        return pw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(KK) {
          return typeof KK
        } : function(KK) {
          return KK && "function" == typeof Symbol && KK.constructor === Symbol && KK !== Symbol.prototype ? "symbol" : typeof KK
        }, pw(KK)
      }

      function aw(KK, wK, iK) {
        return (wK = function(KK) {
          var wK = function(KK) {
            if ("object" != pw(KK) || !KK) return KK;
            var wK = KK[Symbol.toPrimitive];
            if (void 0 !== wK) {
              var iK = wK.call(KK, "string");
              if ("object" != pw(iK)) return iK;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(KK)
          }(KK);
          return "symbol" == pw(wK) ? wK : wK + ""
        }(wK)) in KK ? Object.defineProperty(KK, wK, {
          value: iK,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : KK[wK] = iK, KK
      }

      function Aw(KK) {
        return KK.nodeType === KK.ELEMENT_NODE
      }

      function Xw(KK) {
        const wK = KK && "host" in KK && "mode" in KK && NK.host(KK) || null;
        return Boolean(wK && "shadowRoot" in wK && NK.shadowRoot(wK) === KK)
      }

      function Vw(KK) {
        return "[object ShadowRoot]" === {}.toString.call(KK)
      }

      function rw(KK) {
        return KK.includes(" background-clip: text;") && !KK.includes(" -webkit-background-clip: text;") && (KK = KK.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), KK
      }

      function Qw(KK) {
        const {
          cssText: wK
        } = KK;
        if (3 > wK.split('"').length) return wK;
        const iK = ["@import", `url(${JSON.stringify(KK.href)})`];
        return "" === KK.layerName ? iK.push("layer") : KK.layerName && iK.push(`layer(${KK.layerName})`), KK.supportsText && iK.push(`supports(${KK.supportsText})`), KK.media.length && iK.push(KK.media.mediaText), iK.join(" ") + ";"
      }
      var Ww = 0;

      function Uw(KK) {
        const wK = 0 === Ww,
          iK = wK ? bK() : 0;
        Ww += 1;
        try {
          const wK = KK.rules || KK.cssRules;
          if (!wK) return null;
          kK(wK);
          let iK = KK.href;
          return !iK && KK.ownerNode && (iK = KK.ownerNode.baseURI), rw(Array.from(wK, (KK => vw(KK, iK))).join(""))
        } catch (KK) {
          return null
        } finally {
          Ww -= 1, wK && nK(bK() - iK)
        }
      }

      function vw(KK, wK) {
        if (jw(KK)) {
          let wK;
          try {
            wK = Uw(KK.styleSheet) || Qw(KK)
          } catch (iK) {
            wK = KK.cssText
          }
          try {
            var iK;
            if (wK && (null === (iK = KK.styleSheet) || void 0 === iK ? void 0 : iK.href)) return Dw(wK, KK.styleSheet.href)
          } catch (KK) {}
          return wK
        } {
          let iK = KK.cssText;
          return tw(KK) && KK.selectorText.includes(":") && (iK = sw(iK)), wK ? Dw(iK, wK) : iK
        }
      }

      function sw(KK) {
        return KK.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function jw(KK) {
        return "styleSheet" in KK
      }

      function tw(KK) {
        return "selectorText" in KK
      }
      var Rw = /^-?[A-Za-z_][\w-]*$/,
        Pw = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
      var uw = class {
        constructor() {
          aw(this, "idNodeMap", new Map), aw(this, "nodeMetaMap", new WeakMap)
        }
        getId(KK) {
          var wK, iK;
          return KK && null !== (wK = null === (iK = this.getMeta(KK)) || void 0 === iK ? void 0 : iK.id) && void 0 !== wK ? wK : -1
        }
        getNode(KK) {
          return this.idNodeMap.get(KK) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(KK) {
          return this.nodeMetaMap.get(KK) || null
        }
        removeNodeFromMap(KK) {
          const wK = this.getId(KK);
          if (this.idNodeMap.delete(wK), KK.childNodes && KK.childNodes.forEach((KK => this.removeNodeFromMap(KK))), Aw(KK)) {
            const wK = NK.shadowRoot(KK);
            wK && this.removeNodeFromMap(wK), "IFRAME" === KK.nodeName && KK.contentDocument && this.removeNodeFromMap(KK.contentDocument)
          }
        }
        has(KK) {
          return this.idNodeMap.has(KK)
        }
        hasNode(KK) {
          return this.nodeMetaMap.has(KK)
        }
        add(KK, wK) {
          this.idNodeMap.set(wK.id, KK), this.nodeMetaMap.set(KK, wK)
        }
        replace(KK, wK) {
          const iK = this.getNode(KK);
          if (iK) {
            const KK = this.nodeMetaMap.get(iK);
            KK && this.nodeMetaMap.set(wK, KK)
          }
          this.idNodeMap.set(KK, wK)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function Yw(KK) {
        let {
          element: wK,
          maskInputOptions: iK,
          tagName: pK,
          type: aK,
          value: AK,
          maskInputFn: XK
        } = KK, VK = AK || "";
        const rK = aK && qw(aK);
        return (iK[pK.toLowerCase()] || rK && iK[rK]) && (VK = XK ? XK(VK, wK) : "*".repeat(VK.length)), VK
      }

      function qw(KK) {
        return KK.toLowerCase()
      }
      var gw = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function Iw(KK) {
        let {
          element: wK,
          name: iK,
          value: pK,
          maskAllElementAttributes: aK,
          maskAttributeFn: AK,
          isGenerated: XK = !1
        } = KK;
        return pK ? aK ? XK && gw.has(qw(iK)) ? pK : "*".repeat(pK.length) : AK ? AK(iK, pK, wK) : pK : pK
      }
      var Lw = "__rrweb_original__";

      function Hw(KK) {
        try {
          const wK = KK.type;
          return KK.hasAttribute("data-rr-is-password") ? "password" : wK ? qw(wK) : null
        } catch (KK) {
          return null
        }
      }
      var hw = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        Nw = /^(?:[a-z+]+:)?\/\//i,
        bw = /^www\..*/i,
        Cw = /^(data:)([^,]*),(.*)/i;

      function Dw(KK, wK) {
        return (KK || "").replace(hw, ((KK, iK, pK, aK, AK, XK) => {
          const VK = pK || AK || XK,
            rK = iK || aK || "";
          if (!VK) return KK;
          if (Nw.test(VK) || bw.test(VK)) return `url(${rK}${VK}${rK})`;
          if (Cw.test(VK)) return `url(${rK}${VK}${rK})`;
          if ("/" === VK[0]) return `url(${rK}${function(KK){let wK="";return wK=KK.indexOf("//")>-1?KK.split("/").slice(0,3).join("/"):KK.split("/")[0],wK=wK.split("?")[0],wK}(wK)+VK}${rK})`;
          const QK = wK.split("/"),
            WK = VK.split("/");
          QK.pop();
          for (const wK of WK) "." !== wK && (".." === wK ? QK.pop() : QK.push(wK));
          return `url(${rK}${QK.join("/")}${rK})`
        }))
      }
      var Jw, Mw, Ow = new Map,
        dw = 1,
        fw = new RegExp("[^a-z0-9-_:]");

      function ew() {
        return dw++
      }
      var ow = !1,
        Fw = /^[^ \t\n\r\u000c]+/,
        Zw = /^[, \t\n\r\u000c]+/,
        xw = new WeakMap;

      function yw(KK, wK) {
        return wK && "" !== wK.trim() ? zw(KK, wK) : wK
      }

      function zw(KK, wK) {
        let iK = xw.get(KK);
        if (iK || (iK = KK.createElement("a"), xw.set(KK, iK)), wK) {
          if (wK.startsWith("blob:") || wK.startsWith("data:")) return wK
        } else wK = "";
        return iK.setAttribute("href", wK), iK.href
      }

      function Sw(KK, wK) {
        return (null == wK ? void 0 : wK.maxBase64ImageLength) ? function(KK, wK) {
          return wK && KK.length > wK ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : KK
        }(KK, wK.maxBase64ImageLength) : KK
      }

      function mw(KK, wK, iK, pK, aK, AK) {
        if (!pK) return pK;
        if ("src" === iK || "href" === iK && ("use" !== wK || "#" !== pK[0])) {
          if ("link" === wK && aK) {
            var XK;
            const KK = null === (XK = aK.sheet) || void 0 === XK ? void 0 : XK.href;
            if (KK) return KK
          }
          const iK = yw(KK, pK);
          if (iK.startsWith("data:")) {
            if ("img" === wK && aK) {
              let KK = iK;
              return ((null == AK ? void 0 : AK.type) || void 0 !== (null == AK ? void 0 : AK.quality)) && (KK = function(KK, wK, iK, pK) {
                if (1e5 > wK.length) return wK;
                if (!KK.complete || 0 === KK.naturalWidth) return wK;
                if (KK.naturalWidth > 4096 || KK.naturalHeight > 4096) return wK;
                const aK = Ow.get(wK);
                if (aK && aK.type === iK && aK.quality === pK) return aK.result;
                try {
                  const aK = document.createElement("canvas");
                  aK.width = KK.naturalWidth, aK.height = KK.naturalHeight;
                  const AK = aK.getContext("2d");
                  if (!AK) return wK;
                  AK.drawImage(KK, 0, 0);
                  const XK = aK.toDataURL(iK || "image/webp", null != pK ? pK : .4),
                    VK = wK.length > XK.length ? XK : wK;
                  if (Ow.size >= 10) {
                    const KK = Ow.keys().next().value;
                    void 0 !== KK && Ow.delete(KK)
                  }
                  return Ow.set(wK, {
                    type: iK,
                    quality: pK,
                    result: VK
                  }), VK
                } catch (KK) {
                  return wK
                }
              }(aK, iK, AK.type, AK.quality)), Sw(KK, AK)
            }
            if ("image" === wK) return Sw(iK, AK)
          }
          return iK
        }
        if ("xlink:href" === iK && "#" !== pK[0]) {
          const iK = yw(KK, pK);
          return "image" === wK && iK.startsWith("data:") ? Sw(iK, AK) : iK
        }
        return "background" !== iK || "table" !== wK && "td" !== wK && "th" !== wK ? "srcset" === iK ? function(KK, wK) {
          if ("" === wK.trim()) return wK;
          let iK = 0;

          function pK(KK) {
            let pK;
            const aK = KK.exec(wK.substring(iK));
            return aK ? (pK = aK[0], iK += pK.length, pK) : ""
          }
          const aK = [];
          for (; pK(Zw), wK.length > iK;) {
            let AK = pK(Fw);
            if ("," === AK.slice(-1)) AK = yw(KK, AK.substring(0, AK.length - 1)), aK.push(AK);
            else {
              let pK = "";
              AK = yw(KK, AK);
              let XK = !1;
              for (;;) {
                const KK = wK.charAt(iK);
                if ("" === KK) {
                  aK.push((AK + pK).trim());
                  break
                }
                if (XK) ")" === KK && (XK = !1);
                else {
                  if ("," === KK) {
                    iK += 1, aK.push((AK + pK).trim());
                    break
                  }
                  "(" === KK && (XK = !0)
                }
                pK += KK, iK += 1
              }
            }
          }
          return aK.join(", ")
        }(KK, pK) : "style" === iK ? Dw(pK, zw(KK)) : "object" === wK && "data" === iK ? yw(KK, pK) : pK : yw(KK, pK)
      }

      function Tw(KK, wK, iK) {
        return ("video" === KK || "audio" === KK) && "autoplay" === qw(wK)
      }

      function Gw(KK) {
        return "string" == typeof KK && qw(KK).split(/\s+/).includes("stylesheet")
      }

      function Ew(KK, wK, iK) {
        if (!KK) return !1;
        if (KK.nodeType !== KK.ELEMENT_NODE) return !!iK && Ew(NK.parentNode(KK), wK, iK);
        for (let pK = KK.classList.length; pK--;)
          if (wK.test(KK.classList[pK])) return !0;
        return !!iK && Ew(NK.parentNode(KK), wK, iK)
      }

      function kw(KK, wK, iK, pK) {
        let aK;
        if (Aw(KK)) {
          if (aK = KK, !NK.childNodes(aK).length) return !1
        } else {
          if (null === NK.parentElement(KK)) return !1;
          aK = NK.parentElement(KK)
        }
        try {
          if ("string" == typeof wK) {
            if (pK) {
              if (aK.closest(`.${wK}`)) return !0
            } else if (aK.classList.contains(wK)) return !0
          } else if (Ew(aK, wK, pK)) return !0;
          if (iK)
            if (pK) {
              if (aK.closest(iK)) return !0
            } else if (aK.matches(iK)) return !0
        } catch (KK) {}
        return !1
      }

      function lw(KK, wK, iK) {
        const pK = KK.removeEventListener;
        "function" == typeof pK && pK.call(KK, wK, iK)
      }
      var nw = new Map;

      function Bw(KK, wK) {
        return Array.from(KK.styleSheets).find((KK => KK.href === wK))
      }

      function Ki(KK) {
        return null == KK ? "" : KK.toLowerCase()
      }
      var wi = !1,
        ii = !1;

      function ai(KK, wK) {
        const {
          doc: iK,
          mirror: pK,
          blockClass: aK,
          blockSelector: AK,
          maskTextClass: XK,
          maskTextSelector: VK,
          skipChild: rK = !1,
          inlineStylesheet: QK = !0,
          maskInputOptions: WK = {},
          maskTextFn: UK,
          maskInputFn: vK,
          maskAllElementAttributes: jK = !1,
          maskAttributeFn: tK,
          slimDOMOptions: RK,
          dataURLOptions: cK = {},
          inlineImages: PK = !1,
          recordCanvas: uK = !1,
          canvasMaskingConfigured: YK,
          onSerialize: qK,
          onIframeLoad: gK,
          iframeLoadTimeout: IK = 5e3,
          onIframeListenerRegistered: LK,
          onStylesheetLoad: HK,
          stylesheetLoadTimeout: hK = 5e3,
          keepIframeSrcFn: bK = () => !1,
          newlyAddedElement: CK = !1,
          depth: DK = 0,
          maxDepth: JK = 50
        } = wK;
        let {
          needsMask: MK
        } = wK, {
          preserveWhiteSpace: OK = !0
        } = wK;
        if (DK >= JK) return ii = !0, wi || (wi = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${JK}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        MK || (MK = kw(KK, XK, VK, void 0 === MK)), dK > 0 && (oK.nodeCount += 1);
        const fK = function(KK, wK) {
          const {
            doc: iK,
            mirror: pK,
            blockClass: aK,
            blockSelector: AK,
            needsMask: XK,
            inlineStylesheet: VK,
            maskInputOptions: rK = {},
            maskTextFn: QK,
            maskInputFn: WK,
            maskAllElementAttributes: UK = !1,
            maskAttributeFn: vK,
            dataURLOptions: jK = {},
            inlineImages: tK,
            recordCanvas: RK,
            canvasMaskingConfigured: cK,
            keepIframeSrcFn: PK,
            newlyAddedElement: uK = !1
          } = wK, YK = function(KK, wK) {
            if (!wK.hasNode(KK)) return;
            const iK = wK.getId(KK);
            return 1 === iK ? void 0 : iK
          }(iK, pK);
          switch (KK.nodeType) {
            case KK.DOCUMENT_NODE:
              return "CSS1Compat" !== KK.compatMode ? {
                type: sK.Document,
                childNodes: [],
                compatMode: KK.compatMode
              } : {
                type: sK.Document,
                childNodes: []
              };
            case KK.DOCUMENT_TYPE_NODE:
              return {
                type: sK.DocumentType, name: KK.name, publicId: KK.publicId, systemId: KK.systemId, rootId: YK
              };
            case KK.ELEMENT_NODE:
              return function(KK, wK) {
                const {
                  doc: iK,
                  blockClass: pK,
                  blockSelector: aK,
                  inlineStylesheet: AK,
                  maskInputOptions: XK = {},
                  maskInputFn: VK,
                  maskAllElementAttributes: rK = !1,
                  maskAttributeFn: QK,
                  dataURLOptions: WK = {},
                  inlineImages: UK,
                  recordCanvas: vK,
                  canvasMaskingConfigured: jK,
                  keepIframeSrcFn: tK,
                  newlyAddedElement: RK = !1,
                  rootId: cK
                } = wK, PK = function(KK, wK, iK) {
                  try {
                    if ("string" == typeof wK) {
                      if (KK.classList.contains(wK)) return !0
                    } else
                      for (let iK = KK.classList.length; iK--;)
                        if (wK.test(KK.classList[iK])) return !0;
                    if (iK) return KK.matches(iK)
                  } catch (KK) {}
                  return !1
                }(KK, pK, aK), uK = function(KK) {
                  if (KK instanceof HTMLFormElement) return "form";
                  const wK = qw(KK.tagName);
                  return fw.test(wK) ? "div" : wK
                }(KK), YK = new Set;
                let qK = {};
                const gK = KK.attributes.length;
                for (let sK = 0; gK > sK; sK++) {
                  const wK = KK.attributes[sK];
                  Tw(uK, wK.name) || (qK[wK.name] = mw(iK, uK, qw(wK.name), wK.value, KK, WK))
                }
                if ("link" === uK && AK && !PK && Gw(qK.rel)) {
                  let wK = KK.sheet;
                  if (!wK) {
                    const pK = function(KK) {
                      return KK.href
                    }(KK);
                    pK && (wK = Bw(iK, pK), !wK && pK.includes(".css")) && (wK = Bw(iK, window.location.origin + "/" + pK.replace(window.location.href, "")))
                  }
                  let pK = null;
                  wK && (BK(wK) ? dK > 0 && (xK.push(KK), yK += 1) : pK = Uw(wK)), pK && (delete qK.rel, delete qK.href, qK._cssText = pK)
                }
                var IK;
                if ("style" === uK && KK.sheet && !(KK.innerText || NK.textContent(KK) || "").trim().length) {
                  const wK = lK((() => Uw(KK.sheet)));
                  wK && (qK._cssText = wK)
                }
                if ("input" === uK || "textarea" === uK || "select" === uK) {
                  const wK = KK.value,
                    iK = KK.checked;
                  "radio" !== qK.type && "checkbox" !== qK.type && "submit" !== qK.type && "button" !== qK.type && wK ? qK.value = Yw({
                    element: KK,
                    type: Hw(KK),
                    tagName: uK,
                    value: wK,
                    maskInputOptions: XK,
                    maskInputFn: VK
                  }) : iK && (qK.checked = iK)
                }
                if ("option" === uK && (KK.selected && !XK.select ? qK.selected = !0 : delete qK.selected), "dialog" === uK && KK.open) {
                  try {
                    qK.rr_open_mode = KK.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (KK) {
                    qK.rr_open_mode = "modal", qK.ph_rr_could_not_detect_modal = !0
                  }
                  YK.add("rr_open_mode")
                }
                if ("canvas" === uK && vK && !(null == jK ? void 0 : jK())) try {
                  if ("2d" === KK.__context)(function(KK) {
                    const wK = KK.getContext("2d");
                    if (!wK) return !0;
                    for (let iK = 0; KK.width > iK; iK += 50)
                      for (let pK = 0; KK.height > pK; pK += 50) {
                        const aK = wK.getImageData,
                          AK = Lw in aK ? aK[Lw] : aK;
                        let XK;
                        try {
                          XK = AK.call(wK, iK, pK, Math.min(50, KK.width - iK), Math.min(50, KK.height - pK))
                        } catch (KK) {
                          return !1
                        }
                        if (new Uint32Array(XK.data.buffer).some((KK => 0 !== KK))) return !1
                      }
                    return !0
                  })(KK) || (qK.rr_dataURL = KK.toDataURL(WK.type, WK.quality));
                  else if (!("__context" in KK)) {
                    const wK = KK.toDataURL(WK.type, WK.quality),
                      pK = iK.createElement("canvas");
                    pK.width = KK.width, pK.height = KK.height, wK !== pK.toDataURL(WK.type, WK.quality) && (qK.rr_dataURL = wK)
                  }
                } catch (KK) {
                  "SecurityError" === (null == (IK = KK) ? void 0 : IK.name) ? ow || (ow = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", IK)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", IK)
                }
                let LK, HK = !1;
                if ("img" === uK && UK) {
                  Jw || (Jw = iK.createElement("canvas"), Mw = Jw.getContext("2d"));
                  const wK = KK,
                    pK = wK.currentSrc || wK.getAttribute("src") || "<unknown-src>",
                    aK = wK.crossOrigin,
                    AK = (wK, iK) => HK ? Iw({
                      element: KK,
                      name: wK,
                      value: iK,
                      maskAllElementAttributes: rK,
                      maskAttributeFn: QK
                    }) : iK,
                    XK = () => {
                      lw(wK, "load", XK);
                      try {
                        Jw.width = wK.naturalWidth, Jw.height = wK.naturalHeight, Mw.drawImage(wK, 0, 0);
                        const KK = Jw.toDataURL(WK.type, WK.quality);
                        qK.rr_dataURL = AK("rr_dataURL", KK)
                      } catch (KK) {
                        if ("anonymous" !== wK.crossOrigin) return wK.crossOrigin = "anonymous", void(wK.complete && 0 !== wK.naturalWidth ? XK() : wK.addEventListener("load", XK));
                        console.warn(`Cannot inline img src=${pK}! Error: ${KK}`)
                      }
                      "anonymous" === wK.crossOrigin && (aK ? qK.crossOrigin = AK("crossOrigin", aK) : wK.removeAttribute("crossorigin"))
                    };
                  wK.complete && 0 !== wK.naturalWidth ? XK() : wK.addEventListener("load", XK)
                }
                if ("audio" === uK || "video" === uK) {
                  const wK = qK;
                  wK.rr_mediaState = KK.paused ? "paused" : "played", YK.add("rr_mediaState"), wK.rr_mediaCurrentTime = KK.currentTime, wK.rr_mediaPlaybackRate = KK.playbackRate, wK.rr_mediaMuted = KK.muted, wK.rr_mediaLoop = KK.loop, wK.rr_mediaVolume = KK.volume
                }
                if (RK || (KK.scrollLeft && (qK.rr_scrollLeft = KK.scrollLeft), KK.scrollTop && (qK.rr_scrollTop = KK.scrollTop)), PK) {
                  var hK, bK, CK;
                  const {
                    width: wK,
                    height: pK,
                    left: aK,
                    top: AK
                  } = KK.getBoundingClientRect(), XK = null === (hK = iK.defaultView) || void 0 === hK ? void 0 : hK.getComputedStyle(KK);
                  qK = {
                    class: qK.class,
                    rr_width: `${wK}px`,
                    rr_height: `${pK}px`,
                    rr_left: `${Math.floor(aK+((null===(bK=iK.defaultView)||void 0===bK?void 0:bK.scrollX)||0))}px`,
                    rr_top: `${Math.floor(AK+((null===(CK=iK.defaultView)||void 0===CK?void 0:CK.scrollY)||0))}px`
                  }, YK.add("rr_width"), YK.add("rr_height"), YK.add("rr_left"), YK.add("rr_top"), XK && (qK.rr_position = XK.position || "static", YK.add("rr_position"), XK.transform && "none" !== XK.transform && (qK.rr_transform = XK.transform, YK.add("rr_transform")), XK.display && XK.display.startsWith("inline") && (qK.rr_display = XK.display, YK.add("rr_display")))
                }
                if ("iframe" !== uK || tK(qK.src) || (KK.contentDocument || (qK.rr_src = qK.src), delete qK.src), rK || QK)
                  for (const [sK, NK] of Object.entries(qK)) "string" != typeof NK && null !== NK || (qK[sK] = Iw({
                    element: KK,
                    name: sK,
                    value: NK,
                    maskAllElementAttributes: rK,
                    maskAttributeFn: QK,
                    isGenerated: YK.has(sK)
                  }));
                HK = !0;
                try {
                  customElements.get(uK) && (LK = !0)
                } catch (KK) {}
                return {
                  type: sK.Element,
                  tagName: uK,
                  attributes: qK,
                  childNodes: [],
                  isSVG: (DK = KK, Boolean("svg" === DK.tagName || DK.ownerSVGElement) || void 0),
                  needBlock: PK,
                  rootId: cK,
                  isCustom: LK
                };
                var DK
              }(KK, {
                doc: iK,
                blockClass: aK,
                blockSelector: AK,
                inlineStylesheet: VK,
                maskInputOptions: rK,
                maskInputFn: WK,
                maskAllElementAttributes: UK,
                maskAttributeFn: vK,
                dataURLOptions: jK,
                inlineImages: tK,
                recordCanvas: RK,
                canvasMaskingConfigured: cK,
                keepIframeSrcFn: PK,
                newlyAddedElement: uK,
                rootId: YK
              });
            case KK.TEXT_NODE:
              return function(KK, wK) {
                const {
                  needsMask: iK,
                  maskTextFn: pK,
                  rootId: aK
                } = wK, AK = NK.parentNode(KK), XK = AK && AK.tagName;
                let VK = NK.textContent(KK);
                const rK = "STYLE" === XK || void 0,
                  QK = "SCRIPT" === XK || void 0;
                if (rK && VK) {
                  try {
                    var WK;
                    if (KK.nextSibling || KK.previousSibling);
                    else if (BK(AK.sheet));
                    else if (null === (WK = AK.sheet) || void 0 === WK ? void 0 : WK.cssRules) {
                      const KK = Uw(AK.sheet);
                      KK && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(KK) && (VK = KK)
                    }
                  } catch (wK) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${wK}`, KK)
                  }
                  VK = Dw(VK, zw(wK.doc))
                }
                return QK && (VK = "SCRIPT_PLACEHOLDER"), !rK && !QK && VK && iK && (VK = pK ? pK(VK, NK.parentElement(KK)) : VK.replace(/[\S]/g, "*")), {
                  type: sK.Text,
                  textContent: VK || "",
                  isStyle: rK,
                  rootId: aK
                }
              }(KK, {
                doc: iK,
                needsMask: XK,
                maskTextFn: QK,
                rootId: YK
              });
            case KK.CDATA_SECTION_NODE:
              return {
                type: sK.CDATA, textContent: "", rootId: YK
              };
            case KK.COMMENT_NODE:
              return {
                type: sK.Comment, textContent: NK.textContent(KK) || "", rootId: YK
              };
            default:
              return !1
          }
        }(KK, {
          doc: iK,
          mirror: pK,
          blockClass: aK,
          blockSelector: AK,
          needsMask: MK,
          inlineStylesheet: QK,
          maskInputOptions: WK,
          maskTextFn: UK,
          maskInputFn: vK,
          maskAllElementAttributes: jK,
          maskAttributeFn: tK,
          dataURLOptions: cK,
          inlineImages: PK,
          recordCanvas: uK,
          canvasMaskingConfigured: YK,
          keepIframeSrcFn: bK,
          newlyAddedElement: CK
        });
        if (!fK) return console.warn(KK, "not serialized"), null;
        let eK;
        eK = pK.hasNode(KK) ? pK.getId(KK) : function(KK, wK) {
          if (wK.comment && KK.type === sK.Comment) return !0;
          if (KK.type === sK.Element) {
            if (wK.script && ("script" === KK.tagName || "link" === KK.tagName && ("preload" === KK.attributes.rel && "script" === KK.attributes.as || "modulepreload" === KK.attributes.rel) || "link" === KK.tagName && "prefetch" === KK.attributes.rel && "string" == typeof KK.attributes.href && "js" === function(KK) {
                var wK;
                let iK;
                try {
                  iK = new URL(KK, window.location.href)
                } catch (KK) {
                  return null
                }
                const pK = iK.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (wK = null == pK ? void 0 : pK[1]) && void 0 !== wK ? wK : null
              }(KK.attributes.href))) return !0;
            if (wK.headFavicon && ("link" === KK.tagName && "shortcut icon" === KK.attributes.rel || "meta" === KK.tagName && (Ki(KK.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === Ki(KK.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(Ki(KK.attributes.rel))))) return !0;
            if ("meta" === KK.tagName) {
              if (wK.headMetaDescKeywords && Ki(KK.attributes.name).match(/^description|keywords$/)) return !0;
              if (wK.headMetaSocial && (Ki(KK.attributes.property).match(/^(og|twitter|fb):/) || Ki(KK.attributes.name).match(/^(og|twitter):/) || "pinterest" === Ki(KK.attributes.name))) return !0;
              if (wK.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(Ki(KK.attributes.name))) return !0;
              if (wK.headMetaHttpEquiv && void 0 !== KK.attributes["http-equiv"]) return !0;
              if (wK.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(Ki(KK.attributes.name)) || Ki(KK.attributes.property).match(/^article:/) || Ki(KK.attributes.property).match(/^product:/))) return !0;
              if (wK.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(Ki(KK.attributes.name))) return !0
            }
          }
          return !1
        }(fK, RK) || !OK && fK.type === sK.Text && !fK.isStyle && !fK.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : ew();
        const FK = Object.assign(fK, {
          id: eK
        });
        if (pK.add(KK, FK), -2 === eK) return null;
        qK && qK(KK);
        let ZK = !rK;
        if (FK.type === sK.Element) {
          ZK = ZK && !FK.needBlock, delete FK.needBlock;
          const wK = NK.shadowRoot(KK);
          wK && Vw(wK) && (FK.isShadowHost = !0)
        }
        if ((FK.type === sK.Document || FK.type === sK.Element) && ZK) {
          RK.headWhitespace && FK.type === sK.Element && "head" === FK.tagName && (OK = !1);
          const wK = {
            doc: iK,
            mirror: pK,
            blockClass: aK,
            blockSelector: AK,
            needsMask: MK,
            maskTextClass: XK,
            maskTextSelector: VK,
            skipChild: rK,
            inlineStylesheet: QK,
            maskInputOptions: WK,
            maskTextFn: UK,
            maskInputFn: vK,
            maskAllElementAttributes: jK,
            maskAttributeFn: tK,
            slimDOMOptions: RK,
            dataURLOptions: cK,
            inlineImages: PK,
            recordCanvas: uK,
            canvasMaskingConfigured: YK,
            preserveWhiteSpace: OK,
            onSerialize: qK,
            onIframeLoad: gK,
            iframeLoadTimeout: IK,
            onIframeListenerRegistered: LK,
            onStylesheetLoad: HK,
            stylesheetLoadTimeout: hK,
            keepIframeSrcFn: bK,
            depth: DK + 1,
            maxDepth: JK
          };
          if (FK.type === sK.Element && "textarea" === FK.tagName && void 0 !== FK.attributes.value);
          else
            for (const iK of Array.from(NK.childNodes(KK))) {
              const KK = ai(iK, wK);
              KK && FK.childNodes.push(KK)
            }
          let CK = null;
          if (Aw(KK) && (CK = NK.shadowRoot(KK)))
            for (const KK of Array.from(NK.childNodes(CK))) {
              const iK = ai(KK, wK);
              iK && (Vw(CK) && (iK.isShadow = !0), FK.childNodes.push(iK))
            }
        }
        const zK = NK.parentNode(KK);
        if (zK && Xw(zK) && Vw(zK) && (FK.isShadow = !0), FK.type === sK.Element && "iframe" === FK.tagName) {
          const wK = function(KK, wK, iK) {
            const pK = () => {},
              aK = KK.contentWindow;
            if (!aK) return pK;
            let AK;
            try {
              AK = aK.document.readyState
            } catch (KK) {
              return pK
            }
            const XK = () => wK();
            if ("complete" !== AK) {
              let pK = !1,
                aK = null;
              const AK = () => {
                  pK || (pK = !0, null !== aK && (clearTimeout(aK), aK = null), lw(KK, "load", VK), KK.addEventListener("load", XK), wK())
                },
                VK = () => AK();
              return aK = setTimeout(AK, iK), KK.addEventListener("load", VK), () => {
                null !== aK && (clearTimeout(aK), aK = null), pK ? lw(KK, "load", XK) : (pK = !0, lw(KK, "load", VK))
              }
            }
            const VK = "about:blank";
            let rK;
            try {
              rK = aK.location.href
            } catch (KK) {
              return pK
            }
            if (rK !== VK || KK.src === VK || "" === KK.src) {
              const iK = setTimeout(wK, 0);
              return KK.addEventListener("load", XK), () => {
                clearTimeout(iK), lw(KK, "load", XK)
              }
            }
            return KK.addEventListener("load", XK), () => {
              lw(KK, "load", XK)
            }
          }(KK, (() => {
            const wK = KK.contentDocument;
            if (wK && gK) {
              const iK = ai(wK, {
                doc: wK,
                mirror: pK,
                blockClass: aK,
                blockSelector: AK,
                needsMask: MK,
                maskTextClass: XK,
                maskTextSelector: VK,
                skipChild: !1,
                inlineStylesheet: QK,
                maskInputOptions: WK,
                maskTextFn: UK,
                maskInputFn: vK,
                maskAllElementAttributes: jK,
                maskAttributeFn: tK,
                slimDOMOptions: RK,
                dataURLOptions: cK,
                inlineImages: PK,
                recordCanvas: uK,
                canvasMaskingConfigured: YK,
                preserveWhiteSpace: OK,
                onSerialize: qK,
                onIframeLoad: gK,
                iframeLoadTimeout: IK,
                onIframeListenerRegistered: LK,
                onStylesheetLoad: HK,
                stylesheetLoadTimeout: hK,
                keepIframeSrcFn: bK,
                depth: DK + 1,
                maxDepth: JK
              });
              iK && gK(KK, iK)
            }
          }), IK);
          null == LK || LK(KK, wK)
        }
        return FK.type === sK.Element && "link" === FK.tagName && Gw(FK.attributes.rel) && function(wK, rK, sK) {
          if (nw.has(wK)) return;
          let LK;
          try {
            LK = wK.sheet
          } catch (KK) {
            return
          }
          if (LK) return;
          const NK = new AbortController;
          let CK = !1;
          const dK = () => {
              if (!CK) {
                CK = !0;
                try {
                  (() => {
                    if (HK) {
                      const wK = ai(KK, {
                        doc: iK,
                        mirror: pK,
                        blockClass: aK,
                        blockSelector: AK,
                        needsMask: MK,
                        maskTextClass: XK,
                        maskTextSelector: VK,
                        skipChild: !1,
                        inlineStylesheet: QK,
                        maskInputOptions: WK,
                        maskTextFn: UK,
                        maskInputFn: vK,
                        maskAllElementAttributes: jK,
                        maskAttributeFn: tK,
                        slimDOMOptions: RK,
                        dataURLOptions: cK,
                        inlineImages: PK,
                        recordCanvas: uK,
                        canvasMaskingConfigured: YK,
                        preserveWhiteSpace: OK,
                        onSerialize: qK,
                        onIframeLoad: gK,
                        iframeLoadTimeout: IK,
                        onStylesheetLoad: HK,
                        stylesheetLoadTimeout: hK,
                        keepIframeSrcFn: bK,
                        depth: DK,
                        maxDepth: JK
                      });
                      wK && HK(KK, wK)
                    }
                  })()
                } finally {
                  nw.delete(wK), NK.abort()
                }
              }
            },
            fK = setTimeout(dK, sK);
          NK.signal.addEventListener("abort", (() => clearTimeout(fK)), {
            once: !0
          }), wK.addEventListener("load", dK, {
            signal: NK.signal,
            once: !0
          }), nw.set(wK, NK)
        }(KK, 0, hK), FK
      }

      function Ai(KK) {
        return !0 === KK || "all" === KK ? {
          script: !0,
          comment: !0,
          headFavicon: !0,
          headWhitespace: !0,
          headMetaSocial: !0,
          headMetaRobots: !0,
          headMetaHttpEquiv: !0,
          headMetaVerification: !0,
          headMetaAuthorship: "all" === KK,
          headMetaDescKeywords: "all" === KK,
          headTitleMutations: "all" === KK
        } : !1 === KK ? {} : KK
      }
      var Xi = class KK {
        constructor() {
          aw(this, "parentElement", null), aw(this, "parentNode", null), aw(this, "ownerDocument", void 0), aw(this, "firstChild", null), aw(this, "lastChild", null), aw(this, "previousSibling", null), aw(this, "nextSibling", null), aw(this, "ELEMENT_NODE", 1), aw(this, "TEXT_NODE", 3), aw(this, "nodeType", void 0), aw(this, "nodeName", void 0), aw(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const KK = [];
          let wK = this.firstChild;
          for (; wK;) KK.push(wK), wK = wK.nextSibling;
          return KK
        }
        contains(wK) {
          if (!(wK instanceof KK)) return !1;
          if (wK.ownerDocument !== this.ownerDocument) return !1;
          if (wK === this) return !0;
          for (; wK.parentNode;) {
            if (wK.parentNode === this) return !0;
            wK = wK.parentNode
          }
          return !1
        }
        appendChild(KK) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(KK, wK) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(KK) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function Vi(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const pK = {
          capture: !0,
          passive: !0
        };
        return iK.addEventListener(KK, wK, pK), () => ri(iK, KK, wK, pK)
      }

      function ri(KK, wK, iK, pK) {
        Qi((() => {
          const aK = KK.removeEventListener;
          "function" == typeof aK && (void 0 !== pK ? aK.call(KK, wK, iK, pK) : aK.call(KK, wK, iK))
        }))
      }

      function Qi(KK) {
        try {
          KK()
        } catch (KK) {
          if (!(KK instanceof DOMException && "SecurityError" === KK.name)) throw KK
        }
      }

      function Wi(KK) {
        KK.forEach((KK => {
          if ("function" == typeof KK) try {
            KK()
          } catch (KK) {}
        }))
      }
      var Ui = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        vi = {
          map: {},
          getId: () => (console.warn(Ui), -1),
          getNode: () => (console.warn(Ui), null),
          removeNodeFromMap() {
            console.warn(Ui)
          },
          has: () => (console.warn(Ui), !1),
          reset() {
            console.warn(Ui)
          }
        };

      function si(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          pK = null,
          aK = 0;
        return function() {
          for (var AK = arguments.length, XK = new Array(AK), VK = 0; VK < AK; VK++) XK[VK] = arguments[VK];
          const rK = Date.now();
          aK || !1 !== iK.leading || (aK = rK);
          const QK = wK - (rK - aK),
            WK = this;
          0 >= QK || QK > wK ? (pK && (clearTimeout(pK), pK = null), aK = rK, KK.apply(WK, XK)) : pK || !1 === iK.trailing || (pK = setTimeout((() => {
            aK = !1 === iK.leading ? 0 : Date.now(), pK = null, KK.apply(WK, XK)
          }), QK))
        }
      }

      function ji(KK, wK, iK, pK) {
        let aK = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const AK = aK.Object.getOwnPropertyDescriptor(KK, wK),
          XK = () => ji(KK, wK, AK || {}, !0);
        if (pK) return aK.Object.defineProperty(KK, wK, iK), XK;
        const VK = function(KK) {
          let wK = "function" == typeof KK.setTimeout ? KK.setTimeout : void 0;
          try {
            var iK, pK;
            const aK = null === (iK = KK.Zone) || void 0 === iK || null === (pK = iK.__symbol__) || void 0 === pK ? void 0 : pK.call(iK, "setTimeout"),
              AK = aK ? KK[aK] : void 0;
            "function" == typeof AK && (wK = AK)
          } catch (KK) {}
          if (!wK) return () => {};
          const aK = wK;
          return wK => {
            try {
              aK.call(KK, wK, 0)
            } catch (KK) {}
          }
        }(aK);
        return aK.Object.defineProperty(KK, wK, {
          set(KK) {
            if (VK((() => {
                try {
                  iK.set.call(this, KK)
                } catch (KK) {}
              })), AK && AK.set) {
              if (AK.get) try {
                AK.get.call(this)
              } catch (KK) {
                return
              }
              AK.set.call(this, KK)
            }
          }
        }), XK
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (vi = new Proxy(vi, {
        get: (KK, wK, iK) => ("map" === wK && console.warn(Ui), Reflect.get(KK, wK, iK))
      }));
      var ti = Date.now;

      function Ri(KK) {
        var wK, iK, pK, aK;
        const AK = KK.document;
        return {
          left: AK.scrollingElement ? AK.scrollingElement.scrollLeft : void 0 !== KK.pageXOffset ? KK.pageXOffset : AK.documentElement.scrollLeft || (null == AK ? void 0 : AK.body) && (null === (wK = NK.parentElement(AK.body)) || void 0 === wK ? void 0 : wK.scrollLeft) || (null == AK || null === (iK = AK.body) || void 0 === iK ? void 0 : iK.scrollLeft) || 0,
          top: AK.scrollingElement ? AK.scrollingElement.scrollTop : void 0 !== KK.pageYOffset ? KK.pageYOffset : (null == AK ? void 0 : AK.documentElement.scrollTop) || (null == AK ? void 0 : AK.body) && (null === (pK = NK.parentElement(AK.body)) || void 0 === pK ? void 0 : pK.scrollTop) || (null == AK || null === (aK = AK.body) || void 0 === aK ? void 0 : aK.scrollTop) || 0
        }
      }

      function ci() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function Pi() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function ui(KK) {
        return KK ? KK.nodeType === KK.ELEMENT_NODE ? KK : NK.parentElement(KK) : null
      }

      function Yi(KK, wK, iK, pK) {
        if (!KK) return !1;
        const aK = ui(KK);
        if (!aK) return !1;
        try {
          if ("string" == typeof wK) {
            if (aK.classList.contains(wK)) return !0;
            if (pK && null !== aK.closest("." + wK)) return !0
          } else if (Ew(aK, wK, pK)) return !0
        } catch (KK) {}
        if (iK) {
          if (aK.matches(iK)) return !0;
          if (pK && null !== aK.closest(iK)) return !0
        }
        return !1
      }

      function qi(KK, wK, iK) {
        return !("TITLE" !== KK.tagName || !iK.headTitleMutations) || -2 === wK.getId(KK)
      }

      function gi(KK, wK) {
        if (Xw(KK)) return !1;
        const iK = wK.getId(KK);
        if (!wK.has(iK)) return !0;
        const pK = NK.parentNode(KK);
        return (!pK || pK.nodeType !== KK.DOCUMENT_NODE) && (!pK || gi(pK, wK))
      }

      function Ii(KK) {
        return Boolean(KK.changedTouches)
      }

      function Li(KK, wK) {
        return Boolean("IFRAME" === KK.nodeName && wK.getMeta(KK))
      }

      function Hi(KK, wK) {
        return Boolean("LINK" === KK.nodeName && KK.nodeType === KK.ELEMENT_NODE && KK.getAttribute && "stylesheet" === KK.getAttribute("rel") && wK.getMeta(KK))
      }

      function Ni(KK) {
        return !!KK && (KK instanceof Xi && "shadowRoot" in KK ? Boolean(KK.shadowRoot) : Boolean(NK.shadowRoot(KK)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (ti = () => (new Date).getTime());
      var bi = class {
        constructor() {
          aw(this, "id", 1), aw(this, "styleIDMap", new WeakMap), aw(this, "idStyleMap", new Map)
        }
        getId(KK) {
          var wK;
          return null !== (wK = this.styleIDMap.get(KK)) && void 0 !== wK ? wK : -1
        }
        has(KK) {
          return this.styleIDMap.has(KK)
        }
        add(KK, wK) {
          if (this.has(KK)) return this.getId(KK);
          let iK;
          return iK = void 0 === wK ? this.id++ : wK, this.styleIDMap.set(KK, iK), this.idStyleMap.set(iK, KK), iK
        }
        getStyle(KK) {
          return this.idStyleMap.get(KK) || null
        }
        reset() {
          this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
        }
        generateId() {
          return this.id++
        }
      };

      function Ci(KK) {
        var wK;
        let iK = null;
        return "getRootNode" in KK && (null === (wK = NK.getRootNode(KK)) || void 0 === wK ? void 0 : wK.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && NK.host(NK.getRootNode(KK)) && (iK = NK.host(NK.getRootNode(KK))), iK
      }

      function Di(KK) {
        const wK = KK.ownerDocument;
        if (!wK) return !1;
        if (NK.contains(wK, KK)) return !0;
        const iK = NK.isConnected(KK);
        return "boolean" == typeof iK ? iK : function(KK) {
          const wK = KK.ownerDocument;
          if (!wK) return !1;
          const iK = function(KK) {
            let wK, iK = KK;
            for (; wK = Ci(iK);) iK = wK;
            return iK
          }(KK);
          return NK.contains(wK, iK)
        }(KK)
      }

      function Ji(KK) {
        return "__ln" in KK
      }
      var Mi, Oi = class {
          constructor() {
            aw(this, "length", 0), aw(this, "head", null), aw(this, "tail", null)
          }
          get(KK) {
            if (KK >= this.length) throw new Error("Position outside of list range");
            let wK = this.head;
            for (let iK = 0; KK > iK; iK++) wK = (null == wK ? void 0 : wK.next) || null;
            return wK
          }
          addNode(KK) {
            const wK = {
              value: KK,
              previous: null,
              next: null
            };
            if (KK.__ln = wK, KK.previousSibling && Ji(KK.previousSibling)) {
              const iK = KK.previousSibling.__ln.next;
              wK.next = iK, wK.previous = KK.previousSibling.__ln, KK.previousSibling.__ln.next = wK, iK && (iK.previous = wK)
            } else if (KK.nextSibling && Ji(KK.nextSibling) && KK.nextSibling.__ln.previous) {
              const iK = KK.nextSibling.__ln.previous;
              wK.previous = iK, wK.next = KK.nextSibling.__ln, KK.nextSibling.__ln.previous = wK, iK && (iK.next = wK)
            } else this.head && (this.head.previous = wK), wK.next = this.head, this.head = wK;
            null === wK.next && (this.tail = wK), this.length++
          }
          removeNode(KK) {
            const wK = KK.__ln;
            this.head && (wK.previous ? (wK.previous.next = wK.next, wK.next ? wK.next.previous = wK.previous : this.tail = wK.previous) : (this.head = wK.next, this.head ? this.head.previous = null : this.tail = null), KK.__ln && delete KK.__ln, this.length--)
          }
        },
        di = (KK, wK) => `${KK}@${wK}`,
        fi = class {
          constructor() {
            aw(this, "frozen", !1), aw(this, "locked", !1), aw(this, "texts", []), aw(this, "attributes", []), aw(this, "attributeMap", new WeakMap), aw(this, "generatedAttributes", new WeakMap), aw(this, "removes", []), aw(this, "mapRemoves", new Set), aw(this, "movedMap", {}), aw(this, "addedSet", new Set), aw(this, "movedSet", new Set), aw(this, "droppedSet", new Set), aw(this, "removesSubTreeCache", new Set), aw(this, "mutationCb", void 0), aw(this, "blockClass", void 0), aw(this, "blockSelector", void 0), aw(this, "maskTextClass", void 0), aw(this, "maskTextSelector", void 0), aw(this, "inlineStylesheet", void 0), aw(this, "maskInputOptions", void 0), aw(this, "maskTextFn", void 0), aw(this, "maskInputFn", void 0), aw(this, "maskAllElementAttributes", void 0), aw(this, "maskAttributeFn", void 0), aw(this, "keepIframeSrcFn", void 0), aw(this, "recordCanvas", void 0), aw(this, "canvasMaskingConfigured", void 0), aw(this, "inlineImages", void 0), aw(this, "slimDOMOptions", void 0), aw(this, "dataURLOptions", void 0), aw(this, "doc", void 0), aw(this, "mirror", void 0), aw(this, "iframeManager", void 0), aw(this, "stylesheetManager", void 0), aw(this, "shadowDomManager", void 0), aw(this, "canvasManager", void 0), aw(this, "processedNodeManager", void 0), aw(this, "unattachedDoc", void 0), aw(this, "canvasManagerReleased", !1), aw(this, "processMutations", (KK => {
              KK.forEach(this.processMutation), this.emit()
            })), aw(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const KK = bK(),
                wK = MK();
              try {
                this.processBufferedMutations()
              } finally {
                iK = bK() - KK, pK = wK, dK > 0 || OK(iK, null != pK ? pK : CK) || iK > SK.slowestBatchMs && (SK.slowestBatchMs = iK)
              }
              var iK, pK
            })), aw(this, "processBufferedMutations", (() => {
              const KK = [],
                wK = new Set,
                iK = new Oi,
                pK = KK => {
                  let wK = KK,
                    iK = -2;
                  for (; - 2 === iK;) wK = wK && wK.nextSibling, iK = wK && this.mirror.getId(wK);
                  return iK
                };
              let aK;
              const AK = AK => {
                var XK;
                const VK = NK.parentNode(AK);
                if (!VK || !Di(AK) || "TEXTAREA" === VK.tagName) return;
                if (this.isBlockedAtEmission(VK)) return;
                const rK = Xw(VK) ? this.mirror.getId(Ci(AK)) : this.mirror.getId(VK),
                  QK = pK(AK);
                if (-1 === rK || -1 === QK) return iK.addNode(AK);
                null !== (XK = aK) && void 0 !== XK || (aK = {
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
                  onSerialize: KK => {
                    Li(KK, this.mirror) && this.iframeManager.addIframe(KK), Hi(KK, this.mirror) && this.stylesheetManager.trackLinkElement(KK), Ni(KK) && !Yi(KK, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(NK.shadowRoot(KK), this.doc)
                  },
                  onIframeLoad: (KK, wK) => {
                    this.iframeManager.attachIframe(KK, wK), this.shadowDomManager.observeAttachShadow(KK)
                  },
                  onIframeListenerRegistered: (KK, wK) => {
                    this.iframeManager.registerLoadListenerDisposer(KK, wK)
                  },
                  onStylesheetLoad: (KK, wK) => {
                    this.stylesheetManager.attachLinkElement(KK, wK)
                  }
                });
                const WK = ai(AK, aK);
                WK && (KK.push({
                  parentId: rK,
                  nextId: QK,
                  node: WK
                }), wK.add(WK.id))
              };
              for (const rK of this.mapRemoves) this.mapRemoves.delete(rK), this.mirror.removeNodeFromMap(rK);
              for (const rK of this.movedSet) oi(this.removesSubTreeCache, rK) && !this.movedSet.has(NK.parentNode(rK)) || AK(rK);
              for (const rK of this.addedSet) Fi(this.droppedSet, rK) || oi(this.removesSubTreeCache, rK) ? Fi(this.movedSet, rK) ? AK(rK) : this.droppedSet.add(rK) : AK(rK);
              let XK = null;
              for (; iK.length;) {
                let KK = null;
                if (XK) {
                  const wK = this.mirror.getId(NK.parentNode(XK.value)),
                    iK = pK(XK.value); - 1 !== wK && -1 !== iK && (KK = XK)
                }
                if (!KK) {
                  let wK = iK.tail;
                  for (; wK;) {
                    const iK = wK;
                    if (wK = wK.previous, iK) {
                      const wK = this.mirror.getId(NK.parentNode(iK.value));
                      if (-1 === pK(iK.value)) continue;
                      if (-1 !== wK) {
                        KK = iK;
                        break
                      } {
                        const wK = NK.parentNode(iK.value);
                        if (wK && wK.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const pK = NK.host(wK);
                          if (-1 !== this.mirror.getId(pK)) {
                            KK = iK;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!KK) {
                  for (; iK.head;) iK.removeNode(iK.head.value);
                  break
                }
                XK = KK.previous, iK.removeNode(KK.value), AK(KK.value)
              }
              const VK = {
                texts: this.texts.filter((KK => !this.isBlockedAtEmission(KK.node))).map((KK => {
                  const wK = KK.node,
                    iK = NK.parentNode(wK);
                  return iK && "TEXTAREA" === iK.tagName && this.genTextAreaValueMutation(iK), {
                    id: this.mirror.getId(wK),
                    value: KK.value
                  }
                })).filter((KK => !wK.has(KK.id))).filter((KK => this.mirror.has(KK.id))),
                attributes: this.attributes.filter((KK => !this.isBlockedAtEmission(KK.node))).map((KK => {
                  const {
                    attributes: wK
                  } = KK;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof wK.style) {
                    const iK = JSON.stringify(KK.styleDiff),
                      pK = JSON.stringify(KK._unchangedStyles);
                    wK.style.length > iK.length && (iK + pK).split("var(").length === wK.style.split("var(").length && (wK.style = KK.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [pK, aK] of Object.entries(wK))
                      if ("string" == typeof aK || null === aK) {
                        var iK;
                        wK[pK] = Iw({
                          element: KK.node,
                          name: pK,
                          value: aK,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (iK = this.generatedAttributes.get(KK.node)) || void 0 === iK ? void 0 : iK.has(pK)
                        })
                      } return {
                    id: this.mirror.getId(KK.node),
                    attributes: wK
                  }
                })).filter((KK => !wK.has(KK.id))).filter((KK => this.mirror.has(KK.id))),
                removes: this.removes,
                adds: KK
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (VK.texts.length || VK.attributes.length || VK.removes.length || VK.adds.length) && this.mutationCb(VK)
            })), aw(this, "bufferBelongsToIframe", (KK => this.doc === KK.contentDocument)), aw(this, "genTextAreaValueMutation", (KK => {
              let wK = this.attributeMap.get(KK);
              wK || (wK = {
                node: KK,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(wK), this.attributeMap.set(KK, wK));
              const iK = Array.from(NK.childNodes(KK), (KK => NK.textContent(KK) || "")).join("");
              wK.attributes.value = Yw({
                element: KK,
                maskInputOptions: this.maskInputOptions,
                tagName: KK.tagName,
                type: Hw(KK),
                value: iK,
                maskInputFn: this.maskInputFn
              })
            })), aw(this, "processMutation", (KK => {
              if (!qi(KK.target, this.mirror, this.slimDOMOptions)) switch (KK.type) {
                case "characterData": {
                  const wK = NK.textContent(KK.target);
                  Yi(KK.target, this.blockClass, this.blockSelector, !1) || wK === KK.oldValue || this.texts.push({
                    value: kw(KK.target, this.maskTextClass, this.maskTextSelector, !0) && wK ? this.maskTextFn ? this.maskTextFn(wK, ui(KK.target)) : wK.replace(/[\S]/g, "*") : wK,
                    node: KK.target
                  });
                  break
                }
                case "attributes": {
                  var wK;
                  const pK = KK.target,
                    aK = qw(pK.tagName),
                    AK = KK.attributeName,
                    XK = null !== (wK = KK.attributeNamespace) && void 0 !== wK ? wK : null;
                  let VK = function(KK, wK, iK) {
                      if (!iK) return wK;
                      const pK = KK.getAttributeNodeNS(iK, wK);
                      if (pK) return pK.name;
                      if ("http://www.w3.org/1999/xlink" === iK) return `xlink:${wK}`;
                      if ("http://www.w3.org/XML/1998/namespace" === iK) return `xml:${wK}`;
                      if ("http://www.w3.org/2000/xmlns/" === iK) return "xmlns" === wK ? wK : `xmlns:${wK}`;
                      const aK = KK.lookupPrefix(iK);
                      return aK ? `${aK}:${wK}` : wK
                    }(pK, AK, XK),
                    rK = XK ? pK.getAttributeNS(XK, AK) : KK.target.getAttribute(AK);
                  if ("value" === VK) {
                    const KK = pK,
                      wK = Hw(KK);
                    rK = Yw({
                      element: KK,
                      maskInputOptions: this.maskInputOptions,
                      tagName: pK.tagName,
                      type: wK,
                      value: rK,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (Yi(KK.target, this.blockClass, this.blockSelector, !1) || rK === KK.oldValue) return;
                  let QK = this.attributeMap.get(KK.target);
                  const WK = "iframe" === aK && "src" === VK;
                  if (WK && !this.keepIframeSrcFn(rK) && pK.contentDocument) return;
                  if ("type" === VK && "input" === aK && "password" === (KK.oldValue || "").toLowerCase() && pK.setAttribute("data-rr-is-password", "true"), !Tw(aK, VK)) {
                    var iK;
                    QK || (QK = {
                      node: KK.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(QK), this.attributeMap.set(KK.target, QK));
                    const wK = mw(this.doc, aK, qw(VK), rK, pK, this.dataURLOptions);
                    if (WK && !this.keepIframeSrcFn(rK) && (VK = "rr_src"), QK.attributes[VK] = wK, null === (iK = this.generatedAttributes.get(KK.target)) || void 0 === iK || iK.delete(VK), "style" === VK) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (KK) {
                        this.unattachedDoc = this.doc
                      }
                      const wK = this.unattachedDoc.createElement("span"),
                        iK = pK.style;
                      KK.oldValue && (wK.style.cssText = KK.oldValue);
                      for (const KK of Array.from(iK)) {
                        const pK = iK.getPropertyValue(KK),
                          aK = iK.getPropertyPriority(KK);
                        pK !== wK.style.getPropertyValue(KK) || aK !== wK.style.getPropertyPriority(KK) ? QK.styleDiff[KK] = "" === aK ? pK : [pK, aK] : QK._unchangedStyles[KK] = [pK, aK]
                      }
                      for (const KK of Array.from(wK.style)) "" === iK.getPropertyValue(KK) && (QK.styleDiff[KK] = !1)
                    } else if ("open" === VK && "dialog" === aK) {
                      QK.attributes.rr_open_mode = pK.matches("dialog:modal") ? "modal" : "non-modal";
                      let wK = this.generatedAttributes.get(KK.target);
                      wK || (wK = new Set, this.generatedAttributes.set(KK.target, wK)), wK.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (Yi(KK.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === KK.target.tagName) return void this.genTextAreaValueMutation(KK.target);
                  KK.addedNodes.forEach((wK => this.genAdds(wK, KK.target))), KK.removedNodes.forEach((wK => {
                    const iK = this.mirror.getId(wK),
                      pK = Xw(KK.target) ? this.mirror.getId(NK.host(KK.target)) : this.mirror.getId(KK.target);
                    Yi(KK.target, this.blockClass, this.blockSelector, !1) || qi(wK, this.mirror, this.slimDOMOptions) || ! function(KK, wK) {
                      return -1 !== wK.getId(KK)
                    }(wK, this.mirror) || (this.addedSet.has(wK) ? (ei(this.addedSet, wK), this.droppedSet.add(wK)) : this.addedSet.has(KK.target) && -1 === iK || gi(KK.target, this.mirror) || (this.movedSet.has(wK) && this.movedMap[di(iK, pK)] ? ei(this.movedSet, wK) : (this.removes.push({
                      parentId: pK,
                      id: iK,
                      isShadow: !(!Xw(KK.target) || !Vw(KK.target)) || void 0
                    }), function(KK, wK) {
                      const iK = [KK];
                      for (; iK.length;) {
                        const KK = iK.pop();
                        wK.has(KK) || (wK.add(KK), NK.childNodes(KK).forEach((KK => iK.push(KK))))
                      }
                    }(wK, this.removesSubTreeCache))), this.mapRemoves.add(wK))
                  }))
              }
            })), aw(this, "genAdds", ((KK, wK) => {
              if (!this.processedNodeManager.inOtherBuffer(KK, this)) {
                if (this.addedSet.has(KK)) return this.addedSet.delete(KK), void this.addedSet.add(KK);
                if (!this.movedSet.has(KK)) {
                  if (this.mirror.hasNode(KK)) {
                    if (qi(KK, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(KK);
                    let iK = null;
                    wK && this.mirror.hasNode(wK) && (iK = this.mirror.getId(wK)), iK && -1 !== iK && (this.movedMap[di(this.mirror.getId(KK), iK)] = !0)
                  } else this.addedSet.add(KK), this.droppedSet.delete(KK);
                  if (!Yi(KK, this.blockClass, this.blockSelector, !1)) {
                    if (KK.nodeType === KK.TEXT_NODE) return;
                    const wK = NK.childNodes(KK);
                    for (let KK = 0, iK = wK.length; iK > KK; KK++) {
                      const iK = wK[KK];
                      iK && this.genAdds(iK)
                    }
                    if (Ni(KK)) {
                      const wK = NK.childNodes(NK.shadowRoot(KK));
                      for (let iK = 0, pK = wK.length; pK > iK; iK++) {
                        const pK = wK[iK];
                        pK && (this.processedNodeManager.add(pK, this), this.genAdds(pK, KK))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(KK) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((wK => {
              this[wK] = KK[wK]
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
            for (const KK of this.mapRemoves) this.mapRemoves.delete(KK), this.mirror.removeNodeFromMap(KK)
          }
          isBlockedAtEmission(KK) {
            const wK = this.blockClass,
              iK = wK && "string" != typeof wK && (wK.global || wK.sticky) ? new RegExp(wK) : null;
            for (; KK;) {
              if (iK && (iK.lastIndex = 0), Yi(KK, iK || wK, this.blockSelector, !0)) return !0;
              const pK = "getRootNode" in KK ? NK.getRootNode(KK) : null;
              KK = (null == pK ? void 0 : pK.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? NK.host(pK) : null
            }
            return !1
          }
        };

      function ei(KK, wK) {
        const iK = [wK];
        for (; iK.length;) {
          const wK = iK.pop();
          if (KK.delete(wK), wK.nodeType === wK.TEXT_NODE) continue;
          const pK = NK.childNodes(wK);
          for (let KK = 0, aK = pK.length; aK > KK; KK++) {
            const wK = pK[KK];
            wK && iK.push(wK)
          }
        }
      }

      function oi(KK, wK, iK) {
        return 0 !== KK.size && function(KK, wK) {
          const iK = NK.parentNode(wK);
          return !!iK && KK.has(iK)
        }(KK, wK)
      }

      function Fi(KK, wK) {
        if (0 === KK.size) return !1;
        let iK = NK.parentNode(wK);
        for (; iK;) {
          if (KK.has(iK)) return !0;
          iK = NK.parentNode(iK)
        }
        return !1
      }
      var Zi = function(KK) {
          let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return Mi ? function() {
            try {
              return KK(...arguments)
            } catch (KK) {
              if (Mi && !0 === Mi(KK, wK)) return;
              throw KK
            }
          } : KK
        },
        xi = [];

      function yi(KK) {
        try {
          if ("composedPath" in KK) {
            const wK = KK.composedPath();
            if (wK.length) return wK[0]
          } else if ("path" in KK && KK.path.length) return KK.path[0]
        } catch (KK) {}
        return KK && KK.target
      }

      function zi(KK, wK) {
        const iK = new fi;
        let pK;
        iK.init(KK);
        try {
          pK = new(HK())(Zi(iK.processMutations.bind(iK)));
          const aK = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return KK.attributeFilter && KK.attributeFilter.length > 0 && (aK.attributeFilter = KK.attributeFilter), pK.observe(wK, aK), xi.push(iK), {
            observer: pK,
            buffer: iK
          }
        } catch (KK) {
          try {
            null == pK || pK.disconnect(), iK.destroy(), iK.reset()
          } catch (KK) {}
          throw KK
        }
      }

      function Si(KK) {
        let {
          scrollCb: wK,
          doc: iK,
          mirror: pK,
          blockClass: aK,
          blockSelector: AK,
          sampling: XK
        } = KK;
        const VK = new Map,
          rK = KK => {
            const XK = yi(KK);
            if (!XK || Yi(XK, aK, AK, !0)) return;
            const rK = pK.getId(XK);
            let QK, WK;
            if (XK === iK && iK.defaultView) {
              const KK = Ri(iK.defaultView);
              QK = KK.left, WK = KK.top
            } else QK = XK.scrollLeft, WK = XK.scrollTop;
            const UK = `${QK},${WK}`;
            VK.get(rK) !== UK && (VK.set(rK, UK), wK({
              id: rK,
              x: QK,
              y: WK
            }))
          },
          QK = [Vi("scroll", Zi(si(Zi((KK => rK(KK))), XK.scroll || 100)), iK)];
        return "onscrollend" in iK && QK.push(Vi("scrollend", Zi(rK), iK)), () => QK.forEach((KK => KK()))
      }

      function mi(KK, wK) {
        for (let iK = xi.length - 1; iK >= 0; iK--) {
          const pK = xi[iK];
          if (!pK) continue;
          let aK = pK.bufferBelongsToIframe(KK);
          !aK && wK && wK.has(pK.bufferDoc()) && (aK = !0), aK && (pK.reset(), xi.splice(iK, 1))
        }
      }
      var Ti = ["INPUT", "TEXTAREA", "SELECT"],
        Gi = new WeakMap;

      function Ei(KK) {
        return function KK(wK, iK) {
          if (Kp("CSSGroupingRule") && wK.parentRule instanceof CSSGroupingRule || Kp("CSSMediaRule") && wK.parentRule instanceof CSSMediaRule || Kp("CSSSupportsRule") && wK.parentRule instanceof CSSSupportsRule || Kp("CSSConditionRule") && wK.parentRule instanceof CSSConditionRule) {
            const pK = Array.from(wK.parentRule.cssRules).indexOf(wK);
            return iK.unshift(pK), KK(wK.parentRule, iK)
          }
          if (wK.parentStyleSheet) {
            const KK = Array.from(wK.parentStyleSheet.cssRules).indexOf(wK);
            iK.unshift(KK)
          }
          return iK
        }(KK, [])
      }

      function ki(KK, wK, iK) {
        let pK, aK;
        return KK ? (KK.ownerNode ? pK = wK.getId(KK.ownerNode) : aK = iK.getId(KK), {
          styleId: aK,
          id: pK
        }) : {}
      }

      function li(KK, wK) {
        let {
          mirror: iK,
          stylesheetManager: pK
        } = KK;
        var aK, AK;
        let XK = null;
        XK = iK.getId("#document" === wK.nodeName ? wK : NK.host(wK));
        const VK = "#document" === wK.nodeName ? null === (aK = wK.defaultView) || void 0 === aK ? void 0 : aK.Document : null === (AK = wK.ownerDocument) || void 0 === AK || null === (AK = AK.defaultView) || void 0 === AK ? void 0 : AK.ShadowRoot,
          rK = (null == VK ? void 0 : VK.prototype) ? Object.getOwnPropertyDescriptor(null == VK ? void 0 : VK.prototype, "adoptedStyleSheets") : void 0;
        return null !== XK && -1 !== XK && VK && rK ? (Object.defineProperty(wK, "adoptedStyleSheets", {
          configurable: rK.configurable,
          enumerable: rK.enumerable,
          get() {
            var KK;
            return null === (KK = rK.get) || void 0 === KK ? void 0 : KK.call(this)
          },
          set(KK) {
            let wK;
            try {
              var iK;
              wK = null === (iK = rK.set) || void 0 === iK ? void 0 : iK.call(this, KK)
            } catch (KK) {
              if (KK && "object" == typeof KK && "NotAllowedError" === KK.name) return;
              throw KK
            }
            if (null !== XK && -1 !== XK) try {
              pK.adoptStyleSheets(KK, XK)
            } catch (KK) {}
            return wK
          }
        }), Zi((() => {
          Object.defineProperty(wK, "adoptedStyleSheets", {
            configurable: rK.configurable,
            enumerable: rK.enumerable,
            get: rK.get,
            set: rK.set
          })
        }))) : () => {}
      }
      var ni = new Set;

      function Bi(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const iK = KK.doc.defaultView;
        if (!iK) return () => {};
        let aK, AK;
        ! function(KK, wK) {
          const {
            mutationCb: iK,
            mousemoveCb: pK,
            mouseInteractionCb: aK,
            scrollCb: AK,
            viewportResizeCb: XK,
            inputCb: VK,
            mediaInteractionCb: rK,
            styleSheetRuleCb: QK,
            styleDeclarationCb: WK,
            canvasMutationCb: UK,
            fontCb: vK,
            selectionCb: sK,
            customElementCb: jK
          } = KK;
          KK.mutationCb = function() {
            wK.mutation && wK.mutation(...arguments), iK(...arguments)
          }, KK.mousemoveCb = function() {
            wK.mousemove && wK.mousemove(...arguments), pK(...arguments)
          }, KK.mouseInteractionCb = function() {
            wK.mouseInteraction && wK.mouseInteraction(...arguments), aK(...arguments)
          }, KK.scrollCb = function() {
            wK.scroll && wK.scroll(...arguments), AK(...arguments)
          }, KK.viewportResizeCb = function() {
            wK.viewportResize && wK.viewportResize(...arguments), XK(...arguments)
          }, KK.inputCb = function() {
            wK.input && wK.input(...arguments), VK(...arguments)
          }, KK.mediaInteractionCb = function() {
            wK.mediaInteaction && wK.mediaInteaction(...arguments), rK(...arguments)
          }, KK.styleSheetRuleCb = function() {
            wK.styleSheetRule && wK.styleSheetRule(...arguments), QK(...arguments)
          }, KK.styleDeclarationCb = function() {
            wK.styleDeclaration && wK.styleDeclaration(...arguments), WK(...arguments)
          }, KK.canvasMutationCb = function() {
            wK.canvasMutation && wK.canvasMutation(...arguments), UK(...arguments)
          }, KK.fontCb = function() {
            wK.font && wK.font(...arguments), vK(...arguments)
          }, KK.selectionCb = function() {
            wK.selection && wK.selection(...arguments), sK(...arguments)
          }, KK.customElementCb = function() {
            wK.customElement && wK.customElement(...arguments), jK(...arguments)
          }
        }(KK, wK);
        const XK = [],
          VK = Zi((() => {
            try {
              if (AK) try {
                AK.destroy(), AK.reset()
              } finally {
                const KK = xi.indexOf(AK); - 1 !== KK && xi.splice(KK, 1)
              }
              KK.shadowDomManager.resetForDoc(KK.doc), null == aK || aK.disconnect()
            } finally {
              Wi(XK)
            }
          })),
          UK = (KK, wK) => {
            const iK = Zi((() => {
              try {
                return wK()
              } catch (wK) {
                throw ni.add(KK), wK
              }
            }))();
            "function" == typeof iK && XK.push(iK)
          };
        try {
          if (KK.recordDOM && UK("mutation", (() => {
              const wK = zi(KK, KK.doc);
              aK = wK.observer, AK = wK.buffer
            })), UK("move", (() => function(KK) {
              let {
                mousemoveCb: wK,
                sampling: iK,
                doc: pK,
                mirror: aK
              } = KK;
              if (!1 === iK.mousemove) return () => {};
              const AK = "number" == typeof iK.mousemove ? iK.mousemove : 50,
                XK = "number" == typeof iK.mousemoveCallback ? iK.mousemoveCallback : 500;
              let VK, QK = [];
              const WK = si(Zi((KK => {
                  const iK = Date.now() - VK;
                  wK(QK.map((KK => (KK.timeOffset -= iK, KK))), KK), QK = [], VK = null
                })), XK),
                UK = Zi(si(Zi((KK => {
                  const wK = yi(KK),
                    {
                      clientX: iK,
                      clientY: pK
                    } = Ii(KK) ? KK.changedTouches[0] : KK;
                  VK || (VK = ti()), QK.push({
                    x: iK,
                    y: pK,
                    id: aK.getId(wK),
                    timeOffset: ti() - VK
                  }), WK("undefined" != typeof DragEvent && KK instanceof DragEvent ? rK.Drag : KK instanceof MouseEvent ? rK.MouseMove : rK.TouchMove)
                })), AK, {
                  trailing: !1
                })),
                vK = [Vi("mousemove", UK, pK), Vi("touchmove", UK, pK), Vi("drag", UK, pK)];
              return Zi((() => {
                vK.forEach((KK => KK()))
              }))
            }(KK))), UK("mouseInteraction", (() => function(KK) {
              let {
                mouseInteractionCb: wK,
                doc: iK,
                mirror: aK,
                blockClass: AK,
                blockSelector: XK,
                sampling: VK
              } = KK;
              if (!1 === VK.mouseInteraction) return () => {};
              const rK = !0 === VK.mouseInteraction || void 0 === VK.mouseInteraction ? {} : VK.mouseInteraction,
                UK = [];
              let vK = null;
              return Object.keys(QK).filter((KK => Number.isNaN(Number(KK)) && !KK.endsWith("_Departed") && !1 !== rK[KK])).forEach((KK => {
                let VK = qw(KK);
                const rK = (KK => iK => {
                  const VK = yi(iK);
                  if (Yi(VK, AK, XK, !0)) return;
                  let rK = null,
                    UK = KK;
                  if ("pointerType" in iK) {
                    switch (iK.pointerType) {
                      case "mouse":
                        rK = WK.Mouse;
                        break;
                      case "touch":
                        rK = WK.Touch;
                        break;
                      case "pen":
                        rK = WK.Pen
                    }
                    rK === WK.Touch && (QK[KK] === QK.MouseDown ? UK = "TouchStart" : QK[KK] === QK.MouseUp && (UK = "TouchEnd"))
                  } else Ii(iK) && (rK = WK.Touch);
                  null !== rK ? (vK = rK, (UK.startsWith("Touch") && rK === WK.Touch || UK.startsWith("Mouse") && rK === WK.Mouse) && (rK = null)) : QK[KK] === QK.Click && (rK = vK, vK = null);
                  const sK = Ii(iK) ? iK.changedTouches[0] : iK;
                  if (!sK) return;
                  const jK = aK.getId(VK),
                    {
                      clientX: tK,
                      clientY: RK
                    } = sK;
                  Zi(wK)(pK({
                    type: QK[UK],
                    id: jK,
                    x: tK,
                    y: RK
                  }, null !== rK && {
                    pointerType: rK
                  }))
                })(KK);
                if (window.PointerEvent) switch (QK[KK]) {
                  case QK.MouseDown:
                  case QK.MouseUp:
                    VK = VK.replace("mouse", "pointer");
                    break;
                  case QK.TouchStart:
                  case QK.TouchEnd:
                    return
                }
                UK.push(Vi(VK, rK, iK))
              })), Zi((() => {
                UK.forEach((KK => KK()))
              }))
            }(KK))), UK("scroll", (() => Si(KK))), UK("viewportResize", (() => function(KK, wK) {
              let {
                viewportResizeCb: iK
              } = KK, {
                win: pK
              } = wK, aK = -1, AK = -1;
              return Vi("resize", Zi(si(Zi((() => {
                const KK = ci(),
                  wK = Pi();
                aK === KK && AK === wK || (iK({
                  width: Number(wK),
                  height: Number(KK)
                }), aK = KK, AK = wK)
              })), 200)), pK)
            }(KK, {
              win: iK
            }))), UK("input", (() => function(KK) {
              let {
                inputCb: wK,
                doc: iK,
                mirror: aK,
                blockClass: AK,
                blockSelector: XK,
                ignoreClass: VK,
                ignoreSelector: rK,
                maskInputOptions: QK,
                maskInputFn: WK,
                sampling: UK,
                userTriggeredOnInput: vK
              } = KK;

              function sK(KK) {
                let wK = yi(KK);
                const pK = KK.isTrusted,
                  aK = iK.defaultView;
                if (wK && aK && !(wK instanceof aK.HTMLElement)) return;
                const UK = wK && wK.tagName;
                if (wK && "OPTION" === UK && (wK = NK.parentElement(wK)), !wK || !UK || 0 > Ti.indexOf(UK) || Yi(wK, AK, XK, !0)) return;
                if (wK.classList.contains(VK) || rK && wK.matches(rK)) return;
                let sK = wK.value,
                  tK = !1;
                const RK = Hw(wK) || "";
                "radio" === RK || "checkbox" === RK ? tK = wK.checked : (QK[UK.toLowerCase()] || QK[RK]) && (sK = Yw({
                  element: wK,
                  maskInputOptions: QK,
                  tagName: UK,
                  type: RK,
                  value: sK,
                  maskInputFn: WK
                })), jK(wK, vK ? {
                  text: sK,
                  isChecked: tK,
                  userTriggered: pK
                } : {
                  text: sK,
                  isChecked: tK
                });
                const cK = wK.name;
                "radio" === RK && cK && tK && iK.querySelectorAll(`input[type="radio"][name="${cK}"]`).forEach((KK => {
                  if (KK !== wK) {
                    const wK = KK.value;
                    jK(KK, vK ? {
                      text: wK,
                      isChecked: !tK,
                      userTriggered: !1
                    } : {
                      text: wK,
                      isChecked: !tK
                    })
                  }
                }))
              }

              function jK(KK, iK) {
                const AK = Gi.get(KK);
                if (!AK || AK.text !== iK.text || AK.isChecked !== iK.isChecked) {
                  Gi.set(KK, iK);
                  const AK = aK.getId(KK);
                  Zi(wK)(pK(pK({}, iK), {}, {
                    id: AK
                  }))
                }
              }
              const tK = ("last" === UK.input ? ["change"] : ["input", "change"]).map((KK => Vi(KK, Zi(sK), iK))),
                RK = iK.defaultView;
              if (!RK) return () => {
                tK.forEach((KK => KK()))
              };
              const cK = RK.Object.getOwnPropertyDescriptor(RK.HTMLInputElement.prototype, "value");
              return cK && cK.set && tK.push(...[
                [RK.HTMLInputElement.prototype, "value"],
                [RK.HTMLInputElement.prototype, "checked"],
                [RK.HTMLSelectElement.prototype, "value"],
                [RK.HTMLTextAreaElement.prototype, "value"],
                [RK.HTMLSelectElement.prototype, "selectedIndex"],
                [RK.HTMLOptionElement.prototype, "selected"]
              ].map((KK => ji(KK[0], KK[1], {
                set() {
                  Zi(sK)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, RK)))), Zi((() => {
                Wi(tK)
              }))
            }(KK))), UK("mediaInteraction", (() => function(KK) {
              let {
                mediaInteractionCb: wK,
                blockClass: iK,
                blockSelector: pK,
                mirror: aK,
                sampling: AK,
                doc: XK
              } = KK;
              const VK = Zi((KK => si(Zi((AK => {
                  const XK = yi(AK);
                  if (!XK || Yi(XK, iK, pK, !0)) return;
                  const {
                    currentTime: VK,
                    volume: rK,
                    muted: QK,
                    playbackRate: WK,
                    loop: UK
                  } = XK;
                  wK({
                    type: KK,
                    id: aK.getId(XK),
                    currentTime: VK,
                    volume: rK,
                    muted: QK,
                    playbackRate: WK,
                    loop: UK
                  })
                })), AK.media || 500))),
                rK = [Vi("play", VK(vK.Play), XK), Vi("pause", VK(vK.Pause), XK), Vi("seeked", VK(vK.Seeked), XK), Vi("volumechange", VK(vK.VolumeChange), XK), Vi("ratechange", VK(vK.RateChange), XK)];
              return Zi((() => {
                rK.forEach((KK => KK()))
              }))
            }(KK))), KK.recordDOM) {
            const wK = function(KK) {
              const wK = new Map,
                iK = new Set;
              let pK = !0;
              const aK = KK => {
                  if (pK) try {
                    KK()
                  } catch (KK) {}
                },
                AK = KK => {
                  var iK;
                  const pK = wK.get(KK);
                  if (pK) {
                    for (; null === (iK = pK[0]) || void 0 === iK ? void 0 : iK.ready;) {
                      const KK = pK.shift();
                      (null == KK ? void 0 : KK.emit) && aK(KK.emit)
                    }
                    0 === pK.length && wK.delete(KK)
                  }
                };
              return {
                queueMutation(KK, iK) {
                  if (!KK) return void aK(iK);
                  const pK = wK.get(KK);
                  pK ? (pK.push({
                    emit: iK,
                    ready: !0
                  }), AK(KK)) : aK(iK)
                },
                queuePendingMutation(XK, VK, rK) {
                  if (!pK) return () => {};
                  let QK = wK.get(XK);
                  QK || (QK = [], wK.set(XK, QK));
                  const WK = {
                    emit: VK,
                    ready: !1
                  };
                  QK.push(WK);
                  let UK, vK = !1,
                    sK = !1;
                  const jK = () => {
                    vK || sK || (vK = !0, void 0 !== UK && iK.delete(UK), WK.ready = !0, WK.emit = void 0, AK(XK))
                  };
                  try {
                    UK = KK.setTimeout(jK, 5e3), vK || sK ? KK.clearTimeout(UK) : iK.add(UK)
                  } catch (KK) {
                    jK()
                  }
                  return wK => {
                    !sK && pK && (sK = !0, void 0 !== UK && (KK.clearTimeout(UK), iK.delete(UK)), vK ? wK && aK(rK) : (WK.ready = !0, wK || (WK.emit = void 0), AK(XK)))
                  }
                },
                reset() {
                  pK = !1, iK.forEach((wK => KK.clearTimeout(wK))), iK.clear(), wK.clear()
                }
              }
            }(iK);
            XK.push(wK.reset), UK("styleSheet", (() => function(KK, wK) {
              let {
                styleSheetRuleCb: iK,
                mirror: pK,
                stylesheetManager: aK
              } = KK, {
                win: AK,
                mutationQueue: XK
              } = wK;
              if (!AK.CSSStyleSheet || !AK.CSSStyleSheet.prototype) return () => {};
              const VK = AK.CSSStyleSheet.prototype.insertRule;
              AK.CSSStyleSheet.prototype.insertRule = new Proxy(VK, {
                apply: Zi(((KK, wK, AK) => {
                  const [VK] = AK, rK = KK.apply(wK, AK);
                  aK.onCssomSheetMutation(wK);
                  const {
                    id: QK,
                    styleId: WK
                  } = ki(wK, pK, aK.styleMirror);
                  return (QK && -1 !== QK || WK && -1 !== WK) && XK.queueMutation(wK, (() => iK({
                    id: QK,
                    styleId: WK,
                    adds: [{
                      rule: VK,
                      index: rK
                    }]
                  }))), rK
                }), "host")
              }), AK.CSSStyleSheet.prototype.addRule = function(KK, wK) {
                let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return AK.CSSStyleSheet.prototype.insertRule.apply(this, [`${KK} { ${wK} }`, iK])
              };
              const rK = AK.CSSStyleSheet.prototype.deleteRule;
              let QK, WK;
              AK.CSSStyleSheet.prototype.deleteRule = new Proxy(rK, {
                apply: Zi(((KK, wK, AK) => {
                  const [VK] = AK, rK = KK.apply(wK, AK);
                  aK.onCssomSheetMutation(wK);
                  const {
                    id: QK,
                    styleId: WK
                  } = ki(wK, pK, aK.styleMirror);
                  return (QK && -1 !== QK || WK && -1 !== WK) && XK.queueMutation(wK, (() => iK({
                    id: QK,
                    styleId: WK,
                    removes: [{
                      index: VK
                    }]
                  }))), rK
                }), "host")
              }), AK.CSSStyleSheet.prototype.removeRule = function(KK) {
                return AK.CSSStyleSheet.prototype.deleteRule.apply(this, [KK])
              }, AK.CSSStyleSheet.prototype.replace && (QK = AK.CSSStyleSheet.prototype.replace, AK.CSSStyleSheet.prototype.replace = new Proxy(QK, {
                apply: Zi(((KK, wK, AK) => {
                  const [VK] = AK, rK = KK.apply(wK, AK);
                  try {
                    const KK = null == rK ? void 0 : rK.then;
                    if (wK.ownerNode || !rK || "function" != typeof KK) return rK;
                    aK.onCssomSheetMutation(wK);
                    const {
                      id: AK,
                      styleId: QK
                    } = ki(wK, pK, aK.styleMirror);
                    if (!(AK && -1 !== AK || QK && -1 !== QK)) return rK;
                    const WK = XK.queuePendingMutation(wK, (() => iK({
                      id: AK,
                      styleId: QK,
                      replace: VK
                    })), (() => {
                      const KK = Uw(wK);
                      null !== KK && iK({
                        id: AK,
                        styleId: QK,
                        replace: KK
                      })
                    }));
                    try {
                      KK.call(rK, (() => WK(!0)), (() => WK(!1)))
                    } catch (iK) {
                      WK(!1)
                    }
                  } catch (iK) {}
                  return rK
                }), "host")
              })), AK.CSSStyleSheet.prototype.replaceSync && (WK = AK.CSSStyleSheet.prototype.replaceSync, AK.CSSStyleSheet.prototype.replaceSync = new Proxy(WK, {
                apply: Zi(((KK, wK, AK) => {
                  const [VK] = AK, rK = KK.apply(wK, AK);
                  aK.onCssomSheetMutation(wK);
                  const {
                    id: QK,
                    styleId: WK
                  } = ki(wK, pK, aK.styleMirror);
                  return (QK && -1 !== QK || WK && -1 !== WK) && XK.queueMutation(wK, (() => iK({
                    id: QK,
                    styleId: WK,
                    replaceSync: VK
                  }))), rK
                }), "host")
              }));
              const UK = {};
              wp("CSSGroupingRule") ? UK.CSSGroupingRule = AK.CSSGroupingRule : (wp("CSSMediaRule") && (UK.CSSMediaRule = AK.CSSMediaRule), wp("CSSConditionRule") && (UK.CSSConditionRule = AK.CSSConditionRule), wp("CSSSupportsRule") && (UK.CSSSupportsRule = AK.CSSSupportsRule));
              const vK = {};
              return Object.entries(UK).forEach((KK => {
                let [wK, AK] = KK;
                vK[wK] = {
                  insertRule: AK.prototype.insertRule,
                  deleteRule: AK.prototype.deleteRule
                }, AK.prototype.insertRule = new Proxy(vK[wK].insertRule, {
                  apply: Zi(((KK, wK, AK) => {
                    const [VK] = AK, rK = KK.apply(wK, AK);
                    aK.onCssomSheetMutation(wK.parentStyleSheet);
                    const {
                      id: QK,
                      styleId: WK
                    } = ki(wK.parentStyleSheet, pK, aK.styleMirror);
                    if (wK.parentStyleSheet && (QK && -1 !== QK || WK && -1 !== WK)) {
                      const KK = [...Ei(wK), rK];
                      XK.queueMutation(wK.parentStyleSheet, (() => iK({
                        id: QK,
                        styleId: WK,
                        adds: [{
                          rule: VK,
                          index: KK
                        }]
                      })))
                    }
                    return rK
                  }), "host")
                }), AK.prototype.deleteRule = new Proxy(vK[wK].deleteRule, {
                  apply: Zi(((KK, wK, AK) => {
                    const [VK] = AK, rK = KK.apply(wK, AK);
                    aK.onCssomSheetMutation(wK.parentStyleSheet);
                    const {
                      id: QK,
                      styleId: WK
                    } = ki(wK.parentStyleSheet, pK, aK.styleMirror);
                    if (wK.parentStyleSheet && (QK && -1 !== QK || WK && -1 !== WK)) {
                      const KK = [...Ei(wK), VK];
                      XK.queueMutation(wK.parentStyleSheet, (() => iK({
                        id: QK,
                        styleId: WK,
                        removes: [{
                          index: KK
                        }]
                      })))
                    }
                    return rK
                  }), "host")
                })
              })), Zi((() => {
                AK.CSSStyleSheet.prototype.insertRule = VK, AK.CSSStyleSheet.prototype.deleteRule = rK, QK && (AK.CSSStyleSheet.prototype.replace = QK), WK && (AK.CSSStyleSheet.prototype.replaceSync = WK), Object.entries(UK).forEach((KK => {
                  let [wK, iK] = KK;
                  iK.prototype.insertRule = vK[wK].insertRule, iK.prototype.deleteRule = vK[wK].deleteRule
                }))
              }))
            }(KK, {
              win: iK,
              mutationQueue: wK
            }))), UK("adoptedStyleSheet", (() => li(KK, KK.doc))), UK("styleDeclaration", (() => function(KK, wK) {
              let {
                styleDeclarationCb: iK,
                mirror: pK,
                ignoreCSSAttributes: aK,
                stylesheetManager: AK
              } = KK, {
                win: XK,
                mutationQueue: VK
              } = wK;
              const rK = XK.CSSStyleDeclaration.prototype.setProperty;
              XK.CSSStyleDeclaration.prototype.setProperty = new Proxy(rK, {
                apply: Zi(((KK, wK, XK) => {
                  var rK;
                  const [QK, WK, UK] = XK, vK = KK.apply(wK, XK);
                  if (aK.has(QK)) return vK;
                  const sK = null === (rK = wK.parentRule) || void 0 === rK ? void 0 : rK.parentStyleSheet;
                  AK.onCssomSheetMutation(sK);
                  const {
                    id: jK,
                    styleId: tK
                  } = ki(sK, pK, AK.styleMirror);
                  if (jK && -1 !== jK || tK && -1 !== tK) {
                    const KK = Ei(wK.parentRule);
                    VK.queueMutation(sK, (() => iK({
                      id: jK,
                      styleId: tK,
                      set: {
                        property: QK,
                        value: WK,
                        priority: UK
                      },
                      index: KK
                    })))
                  }
                  return vK
                }), "host")
              });
              const QK = XK.CSSStyleDeclaration.prototype.removeProperty;
              return XK.CSSStyleDeclaration.prototype.removeProperty = new Proxy(QK, {
                apply: Zi(((KK, wK, XK) => {
                  var rK;
                  const [QK] = XK, WK = KK.apply(wK, XK);
                  if (aK.has(QK)) return WK;
                  const UK = null === (rK = wK.parentRule) || void 0 === rK ? void 0 : rK.parentStyleSheet;
                  AK.onCssomSheetMutation(UK);
                  const {
                    id: vK,
                    styleId: sK
                  } = ki(UK, pK, AK.styleMirror);
                  if (vK && -1 !== vK || sK && -1 !== sK) {
                    const KK = Ei(wK.parentRule);
                    VK.queueMutation(UK, (() => iK({
                      id: vK,
                      styleId: sK,
                      remove: {
                        property: QK
                      },
                      index: KK
                    })))
                  }
                  return WK
                }), "host")
              }), Zi((() => {
                XK.CSSStyleDeclaration.prototype.setProperty = rK, XK.CSSStyleDeclaration.prototype.removeProperty = QK
              }))
            }(KK, {
              win: iK,
              mutationQueue: wK
            }))), KK.collectFonts && UK("font", (() => function(KK) {
              let {
                fontCb: wK,
                doc: iK
              } = KK;
              const pK = iK.defaultView;
              if (!pK) return () => {};
              const aK = [],
                AK = new WeakMap,
                XK = pK.FontFace;
              pK.FontFace = function(KK, wK, iK) {
                const pK = new XK(KK, wK, iK);
                return AK.set(pK, {
                  family: KK,
                  buffer: "string" != typeof wK,
                  descriptors: iK,
                  fontSource: "string" == typeof wK ? wK : JSON.stringify(Array.from(new Uint8Array(wK)))
                }), pK
              };
              const VK = hK(iK.fonts, "add", (function(KK) {
                return function(iK) {
                  return setTimeout(Zi((() => {
                    const KK = AK.get(iK);
                    KK && (wK(KK), AK.delete(iK))
                  })), 0), KK.apply(this, [iK])
                }
              }));
              return aK.push((() => {
                pK.FontFace = XK
              })), aK.push(VK), Zi((() => {
                aK.forEach((KK => KK()))
              }))
            }(KK)))
          }
          UK("selection", (() => function(KK) {
            const {
              doc: wK,
              mirror: iK,
              blockClass: pK,
              blockSelector: aK,
              selectionCb: AK
            } = KK;
            let XK = !0;
            const VK = Zi((() => {
              const KK = wK.getSelection();
              if (!KK || XK && (null == KK ? void 0 : KK.isCollapsed)) return;
              XK = KK.isCollapsed || !1;
              const VK = [],
                rK = KK.rangeCount || 0;
              for (let wK = 0; rK > wK; wK++) {
                const {
                  startContainer: AK,
                  startOffset: XK,
                  endContainer: rK,
                  endOffset: QK
                } = KK.getRangeAt(wK);
                Yi(AK, pK, aK, !0) || Yi(rK, pK, aK, !0) || VK.push({
                  start: iK.getId(AK),
                  startOffset: XK,
                  end: iK.getId(rK),
                  endOffset: QK
                })
              }
              AK({
                bv: VK
              })
            }));
            return VK(), Vi("selectionchange", VK)
          }(KK))), UK("customElement", (() => function(KK) {
            let {
              doc: wK,
              customElementCb: iK
            } = KK;
            const pK = wK.defaultView;
            return pK && pK.customElements ? hK(pK.customElements, "define", (function(KK) {
              return function(wK, pK, aK) {
                try {
                  iK({
                    define: {
                      name: wK
                    }
                  })
                } catch (KK) {
                  console.warn(`Custom element callback failed for ${wK}`)
                }
                return KK.apply(this, [wK, pK, aK])
              }
            })) : () => {}
          }(KK)));
          for (const wK of KK.plugins) UK(`plugin:${wK.name}`, (() => wK.observer(wK.callback, iK, wK.options)))
        } catch (KK) {
          try {
            VK()
          } catch (KK) {}
          throw KK
        }
        return VK
      }

      function Kp(KK) {
        return void 0 !== window[KK]
      }

      function wp(KK) {
        return Boolean(void 0 !== window[KK] && window[KK].prototype && "insertRule" in window[KK].prototype && "deleteRule" in window[KK].prototype)
      }
      var ip = class {
          constructor(KK) {
            aw(this, "generateIdFn", void 0), aw(this, "iframeRemoteIdToLocalIdMap", new WeakMap), aw(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = KK
          }
          getId(KK, wK, iK, pK) {
            if (0 > wK) return wK;
            const aK = iK || this.getRemoteIdToLocalIdMap(KK),
              AK = pK || this.getLocalIdToRemoteIdMap(KK);
            let XK = aK.get(wK);
            return void 0 === XK && (XK = this.generateIdFn(), aK.set(wK, XK), AK.set(XK, wK)), XK
          }
          getIds(KK, wK) {
            const iK = this.getRemoteIdToLocalIdMap(KK),
              pK = this.getLocalIdToRemoteIdMap(KK);
            return wK.map((wK => this.getId(KK, wK, iK, pK)))
          }
          getRemoteId(KK, wK, iK) {
            var pK;
            return "number" != typeof wK || 0 > wK ? wK : null !== (pK = (iK || this.getLocalIdToRemoteIdMap(KK)).get(wK)) && void 0 !== pK ? pK : -1
          }
          getRemoteIds(KK, wK) {
            const iK = this.getLocalIdToRemoteIdMap(KK);
            return wK.map((wK => this.getRemoteId(KK, wK, iK)))
          }
          reset(KK) {
            if (!KK) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(KK), this.iframeLocalIdToRemoteIdMap.delete(KK)
          }
          getRemoteIdToLocalIdMap(KK) {
            let wK = this.iframeRemoteIdToLocalIdMap.get(KK);
            return wK || (wK = new Map, this.iframeRemoteIdToLocalIdMap.set(KK, wK)), wK
          }
          getLocalIdToRemoteIdMap(KK) {
            let wK = this.iframeLocalIdToRemoteIdMap.get(KK);
            return wK || (wK = new Map, this.iframeLocalIdToRemoteIdMap.set(KK, wK)), wK
          }
        },
        pp = class {
          constructor(KK) {
            aw(this, "iframes", new WeakMap), aw(this, "crossOriginIframeMap", new WeakMap), aw(this, "crossOriginIframeMirror", new ip(ew)), aw(this, "crossOriginIframeStyleMirror", void 0), aw(this, "crossOriginIframeRootIdMap", new WeakMap), aw(this, "mirror", void 0), aw(this, "mutationCb", void 0), aw(this, "wrappedEmit", void 0), aw(this, "loadListener", void 0), aw(this, "pageHideListener", void 0), aw(this, "stylesheetManager", void 0), aw(this, "recordCrossOriginIframes", void 0), aw(this, "messageHandler", void 0), aw(this, "nestedIframeListeners", new Map), aw(this, "attachedWindows", new WeakMap), aw(this, "attachedDocuments", new WeakMap), aw(this, "attachedIframes", new Map), aw(this, "loadListenerDisposers", new WeakMap), aw(this, "iframeElementsById", new Map), aw(this, "pageHideHandlers", new WeakMap), this.mutationCb = KK.mutationCb, this.wrappedEmit = KK.wrappedEmit, this.stylesheetManager = KK.stylesheetManager, this.recordCrossOriginIframes = KK.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new ip(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = KK.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(KK) {
            this.iframes.set(KK, !0), KK.contentWindow && this.crossOriginIframeMap.set(KK.contentWindow, KK)
          }
          registerLoadListenerDisposer(KK, wK) {
            let iK = this.loadListenerDisposers.get(KK);
            iK || (iK = new Set, this.loadListenerDisposers.set(KK, iK)), iK.add(wK);
            const pK = this.mirror.getId(KK); - 1 !== pK && this.iframeElementsById.set(pK, KK)
          }
          getIframeElementById(KK) {
            var wK, iK, pK;
            return null !== (wK = null !== (iK = null === (pK = this.attachedIframes.get(KK)) || void 0 === pK ? void 0 : pK.element) && void 0 !== iK ? iK : this.iframeElementsById.get(KK)) && void 0 !== wK ? wK : null
          }
          forgetIframeId(KK) {
            this.attachedIframes.delete(KK), this.iframeElementsById.delete(KK)
          }
          disposeLoadListeners(KK) {
            const wK = this.loadListenerDisposers.get(KK);
            wK && (wK.forEach((KK => Qi(KK))), this.loadListenerDisposers.delete(KK))
          }
          removePageHideListener(KK) {
            const wK = this.pageHideHandlers.get(KK);
            wK && (wK.forEach((KK => {
              let {
                win: wK,
                handler: iK
              } = KK;
              ri(wK, "pagehide", iK)
            })), this.pageHideHandlers.delete(KK))
          }
          addLoadListener(KK) {
            this.loadListener = KK
          }
          addPageHideListener(KK) {
            this.pageHideListener = KK
          }
          removeLoadListener() {
            this.loadListener = void 0
          }
          trackIframeContent(KK, wK) {
            const iK = this.mirror.getId(KK);
            return this.attachedIframes.set(iK, {
              element: KK,
              content: wK
            }), iK
          }
          attachIframe(KK, wK) {
            var iK;
            const pK = this.trackIframeContent(KK, wK);
            if (KK.contentDocument) {
              let wK = this.attachedDocuments.get(KK);
              wK || (wK = new Set, this.attachedDocuments.set(KK, wK)), wK.add(KK.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: pK,
                nextId: null,
                node: wK
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const aK = KK.contentWindow;
            if (this.recordCrossOriginIframes && aK && !this.nestedIframeListeners.has(aK)) {
              const wK = this.handleMessage.bind(this);
              Qi((() => {
                aK.addEventListener("message", wK), this.nestedIframeListeners.set(aK, wK);
                let iK = this.attachedWindows.get(KK);
                iK || (iK = new Set, this.attachedWindows.set(KK, iK)), iK.add(aK)
              }))
            }
            Qi((() => {
              const wK = KK.contentWindow;
              if (!wK) return;
              let iK = this.pageHideHandlers.get(KK);
              if (iK)
                for (const KK of iK)
                  if (KK.win === wK) return;
              const pK = () => {
                var wK;
                null === (wK = this.pageHideListener) || void 0 === wK || wK.call(this, KK), KK.contentDocument && this.mirror.removeNodeFromMap(KK.contentDocument)
              };
              wK.addEventListener("pagehide", pK), iK || (iK = new Set, this.pageHideHandlers.set(KK, iK)), iK.add({
                win: wK,
                handler: pK
              })
            })), null === (iK = this.loadListener) || void 0 === iK || iK.call(this, KK), KK.contentDocument && KK.contentDocument.adoptedStyleSheets && KK.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(KK.contentDocument.adoptedStyleSheets, this.mirror.getId(KK.contentDocument))
          }
          handleMessage(KK) {
            const wK = KK;
            if ("rrweb" !== wK.data.type || wK.origin !== wK.data.origin) return;
            if (!KK.source) return;
            const iK = this.crossOriginIframeMap.get(KK.source);
            if (!iK) return;
            const pK = this.transformCrossOriginEvent(iK, wK.data.event);
            pK && this.wrappedEmit(pK, wK.data.isCheckout)
          }
          transformCrossOriginEvent(KK, wK) {
            switch (wK.type) {
              case VK.FullSnapshot: {
                this.crossOriginIframeMirror.reset(KK), this.crossOriginIframeStyleMirror.reset(KK), this.replaceIdOnNode(wK.data.node, KK);
                const iK = wK.data.node.id;
                return this.crossOriginIframeRootIdMap.set(KK, iK), this.patchRootIdOnNode(wK.data.node, iK), this.trackIframeContent(KK, wK.data.node), {
                  timestamp: wK.timestamp,
                  type: VK.IncrementalSnapshot,
                  data: {
                    source: rK.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(KK),
                      nextId: null,
                      node: wK.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case VK.Meta:
              case VK.Load:
              case VK.DomContentLoaded:
                return !1;
              case VK.Plugin:
                return wK;
              case VK.Custom:
                return this.replaceIds(wK.data.payload, KK, ["id", "parentId", "previousId", "nextId"]), wK;
              case VK.IncrementalSnapshot:
                switch (wK.data.source) {
                  case rK.Mutation:
                    return wK.data.adds.forEach((wK => {
                      this.replaceIds(wK, KK, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(wK.node, KK);
                      const iK = this.crossOriginIframeRootIdMap.get(KK);
                      iK && this.patchRootIdOnNode(wK.node, iK)
                    })), wK.data.removes.forEach((wK => {
                      this.replaceIds(wK, KK, ["parentId", "id"])
                    })), wK.data.attributes.forEach((wK => {
                      this.replaceIds(wK, KK, ["id"])
                    })), wK.data.texts.forEach((wK => {
                      this.replaceIds(wK, KK, ["id"])
                    })), wK;
                  case rK.Drag:
                  case rK.TouchMove:
                  case rK.MouseMove:
                    return wK.data.positions.forEach((wK => {
                      this.replaceIds(wK, KK, ["id"])
                    })), wK;
                  case rK.ViewportResize:
                    return !1;
                  case rK.MediaInteraction:
                  case rK.MouseInteraction:
                  case rK.Scroll:
                  case rK.CanvasMutation:
                  case rK.Input:
                    return this.replaceIds(wK.data, KK, ["id"]), wK;
                  case rK.StyleSheetRule:
                  case rK.StyleDeclaration:
                    return this.replaceIds(wK.data, KK, ["id"]), this.replaceStyleIds(wK.data, KK, ["styleId"]), wK;
                  case rK.Font:
                    return wK;
                  case rK.Selection:
                    return wK.data.bv.forEach((wK => {
                      this.replaceIds(wK, KK, ["start", "end"])
                    })), wK;
                  case rK.AdoptedStyleSheet:
                    var iK;
                    return this.replaceIds(wK.data, KK, ["id"]), this.replaceStyleIds(wK.data, KK, ["styleIds"]), null === (iK = wK.data.styles) || void 0 === iK || iK.forEach((wK => {
                      this.replaceStyleIds(wK, KK, ["styleId"])
                    })), wK
                }
            }
            return !1
          }
          replace(KK, wK, iK, pK) {
            for (const aK of pK)(Array.isArray(wK[aK]) || "number" == typeof wK[aK]) && (wK[aK] = Array.isArray(wK[aK]) ? KK.getIds(iK, wK[aK]) : KK.getId(iK, wK[aK]));
            return wK
          }
          replaceIds(KK, wK, iK) {
            return this.replace(this.crossOriginIframeMirror, KK, wK, iK)
          }
          replaceStyleIds(KK, wK, iK) {
            return this.replace(this.crossOriginIframeStyleMirror, KK, wK, iK)
          }
          replaceIdOnNode(KK, wK) {
            this.replaceIds(KK, wK, ["id", "rootId"]), "childNodes" in KK && KK.childNodes.forEach((KK => {
              this.replaceIdOnNode(KK, wK)
            }))
          }
          patchRootIdOnNode(KK, wK) {
            KK.type === sK.Document || KK.rootId || (KK.rootId = wK), "childNodes" in KK && KK.childNodes.forEach((KK => {
              this.patchRootIdOnNode(KK, wK)
            }))
          }
          removeIframeById(KK) {
            const wK = this.attachedIframes.get(KK),
              iK = (null == wK ? void 0 : wK.element) || this.iframeElementsById.get(KK) || this.mirror.getNode(KK);
            if (this.iframeElementsById.delete(KK), iK) {
              const KK = iK.contentWindow,
                wK = this.attachedWindows.get(iK);
              wK && (wK.forEach((KK => {
                const wK = this.nestedIframeListeners.get(KK);
                wK && (ri(KK, "message", wK), this.nestedIframeListeners.delete(KK)), this.crossOriginIframeMap.delete(KK)
              })), this.attachedWindows.delete(iK)), KK && this.nestedIframeListeners.has(KK) && (ri(KK, "message", this.nestedIframeListeners.get(KK)), this.nestedIframeListeners.delete(KK)), KK && this.crossOriginIframeMap.delete(KK), this.iframes.delete(iK), this.disposeLoadListeners(iK), this.removePageHideListener(iK);
              const pK = this.attachedDocuments.get(iK);
              pK && (pK.forEach((KK => {
                Qi((() => this.mirror.removeNodeFromMap(KK)))
              })), Qi((() => mi(iK, pK))), this.attachedDocuments.delete(iK))
            }
            wK && this.attachedIframes.delete(KK)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const KK = [];
            this.attachedIframes.forEach(((wK, iK) => {
              this.mirror.has(iK) || KK.push(iK)
            })), KK.forEach((KK => this.removeIframeById(KK)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((KK, wK) => {
              let {
                content: iK
              } = KK;
              this.mirror.has(wK) ? this.mutationCb({
                adds: [{
                  parentId: wK,
                  nextId: null,
                  node: iK
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(wK)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && ri(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((KK, wK) => {
              ri(wK, "message", KK)
            })), this.nestedIframeListeners.clear();
            const KK = new Set;
            this.iframeElementsById.forEach((wK => KK.add(wK))), this.attachedIframes.forEach((wK => {
              let {
                element: iK
              } = wK;
              return KK.add(iK)
            })), KK.forEach((KK => {
              this.disposeLoadListeners(KK), this.removePageHideListener(KK)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        ap = class {
          constructor(KK) {
            aw(this, "shadowDoms", new WeakSet), aw(this, "mutationCb", void 0), aw(this, "scrollCb", void 0), aw(this, "bypassOptions", void 0), aw(this, "mirror", void 0), aw(this, "restoreHandlers", []), this.mutationCb = KK.mutationCb, this.scrollCb = KK.scrollCb, this.bypassOptions = KK.bypassOptions, this.mirror = KK.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(KK, wK) {
            var iK, aK;
            if (!Vw(KK)) return;
            if (this.shadowDoms.has(KK)) return;
            this.shadowDoms.add(KK);
            const AK = null !== (iK = null === (aK = NK.host(KK)) || void 0 === aK ? void 0 : aK.ownerDocument) && void 0 !== iK ? iK : wK,
              {
                observer: XK,
                buffer: VK
              } = zi(pK(pK({}, this.bypassOptions), {}, {
                doc: AK,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), KK);
            this.restoreHandlers.push({
              doc: AK,
              handler() {
                XK.disconnect(), VK.destroy(), VK.releaseCanvasManager();
                const KK = xi.indexOf(VK); - 1 !== KK && xi.splice(KK, 1)
              }
            }), this.restoreHandlers.push({
              doc: AK,
              handler: Si(pK(pK({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: KK,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              KK.adoptedStyleSheets && KK.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(KK.adoptedStyleSheets, this.mirror.getId(NK.host(KK))), this.restoreHandlers.push({
                doc: AK,
                handler: li({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, KK)
              })
            }), 0)
          }
          observeAttachShadow(KK) {
            Qi((() => {
              const wK = KK.contentWindow,
                iK = KK.contentDocument;
              wK && iK && this.patchAttachShadow(wK.Element, iK)
            }))
          }
          patchAttachShadow(KK, wK) {
            const iK = this;
            this.restoreHandlers.push({
              doc: wK,
              handler: hK(KK.prototype, "attachShadow", (function(KK) {
                return function(pK) {
                  const aK = KK.call(this, pK),
                    AK = NK.shadowRoot(this);
                  return AK && Di(this) && iK.addShadowRoot(AK, wK), aK
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((KK => {
              let {
                handler: wK
              } = KK;
              try {
                wK()
              } catch (wK) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(KK) {
            const wK = [];
            for (const iK of this.restoreHandlers)
              if (iK.doc === KK) try {
                iK.handler()
              } catch (KK) {} else wK.push(iK);
            this.restoreHandlers = wK
          }
        },
        Ap = "skip-frame";

      function Xp(KK) {
        if ("object" != typeof KK || null === KK) return !1;
        const {
          x: wK,
          y: iK,
          width: pK,
          height: aK
        } = KK;
        return Number.isFinite(wK) && Number.isFinite(iK) && Number.isFinite(pK) && Number.isFinite(aK) && pK >= 0 && aK >= 0
      }
      for (var Vp = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", rp = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), Qp = 0; 64 > Qp; Qp++) rp[Vp.charCodeAt(Qp)] = Qp;
      var Wp = function(KK) {
          var wK, iK = new Uint8Array(KK),
            pK = iK.length,
            aK = "";
          for (wK = 0; pK > wK; wK += 3) aK += Vp[iK[wK] >> 2], aK += Vp[(3 & iK[wK]) << 4 | iK[wK + 1] >> 4], aK += Vp[(15 & iK[wK + 1]) << 2 | iK[wK + 2] >> 6], aK += Vp[63 & iK[wK + 2]];
          return pK % 3 == 2 ? aK = aK.substring(0, aK.length - 1) + "=" : pK % 3 == 1 && (aK = aK.substring(0, aK.length - 2) + "=="), aK
        },
        Up = !1,
        vp = new Map,
        sp = (KK, wK, iK) => {
          if (!KK || !Rp(KK, wK) && "object" != typeof KK) return;
          const pK = function(KK, wK) {
            let iK = vp.get(KK);
            return iK || (iK = new Map, vp.set(KK, iK)), iK.has(wK) || iK.set(wK, []), iK.get(wK)
          }(iK, KK.constructor.name);
          let aK = pK.indexOf(KK);
          return -1 === aK && (aK = pK.length, pK.push(KK)), aK
        };

      function jp(KK, wK, iK, pK) {
        if (KK instanceof Array) return KK.map((KK => jp(KK, wK, iK, pK)));
        if (null === KK) return KK;
        if (KK instanceof Float32Array || KK instanceof Float64Array || KK instanceof Int32Array || KK instanceof Uint32Array || KK instanceof Uint8Array || KK instanceof Uint16Array || KK instanceof Int16Array || KK instanceof Int8Array || KK instanceof Uint8ClampedArray) return {
          rr_type: KK.constructor.name,
          args: [Object.values(KK)]
        };
        if (KK instanceof ArrayBuffer) return {
          rr_type: KK.constructor.name,
          base64: Wp(KK)
        };
        if (KK instanceof DataView) return {
          rr_type: KK.constructor.name,
          args: [jp(KK.buffer, wK, iK, pK), KK.byteOffset, KK.byteLength]
        };
        if (KK instanceof HTMLImageElement) {
          const wK = KK.constructor.name,
            {
              src: iK
            } = KK;
          return {
            rr_type: wK,
            src: iK
          }
        }
        if (KK instanceof HTMLCanvasElement) {
          const wK = "HTMLImageElement";
          let iK;
          try {
            iK = KK.toDataURL(pK.type, pK.quality)
          } catch (KK) {
            throw function(KK) {
              "SecurityError" === (null == KK ? void 0 : KK.name) ? Up || (Up = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", KK)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", KK)
            }(KK), KK
          }
          return {
            rr_type: wK,
            src: iK
          }
        }
        return KK instanceof ImageData ? {
          rr_type: KK.constructor.name,
          args: [jp(KK.data, wK, iK, pK), KK.width, KK.height]
        } : Rp(KK, wK) || "object" == typeof KK ? {
          rr_type: KK.constructor.name,
          index: sp(KK, wK, iK)
        } : KK
      }
      var tp = (KK, wK, iK, pK) => KK.map((KK => jp(KK, wK, iK, pK))),
        Rp = (KK, wK) => {
          const iK = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((KK => "function" == typeof wK[KK]));
          return Boolean(iK.find((iK => KK instanceof wK[iK])))
        },
        cp = ["webgl", "webgl2"];

      function Pp(KK) {
        return "nodeType" in KK
      }

      function Yp(KK, wK, iK, aK) {
        const AK = [];
        try {
          if (aK) {
            const aK = function(KK, wK, iK) {
              const aK = KK.GPUCanvasContext;
              if ((null == aK ? void 0 : aK.prototype) && "function" == typeof aK.prototype.configure) return hK(aK.prototype, "configure", (function(aK) {
                return function(AK) {
                  const XK = function(KK) {
                    const {
                      canvas: wK
                    } = KK;
                    return wK && "object" == typeof wK ? wK : null
                  }(this);
                  if (!XK || Pp(XK) && Yi(XK, wK, iK, !0)) return aK.call(this, AK);
                  Pp(XK) && !("__context" in XK) && (XK.__context = "webgpu");
                  const VK = function(KK) {
                    const wK = KK.GPUTextureUsage;
                    return wK ? wK.COPY_SRC | wK.RENDER_ATTACHMENT : null
                  }(KK);
                  return aK.call(this, null !== VK && AK ? pK(pK({}, AK), {}, {
                    usage: "number" == typeof AK.usage ? AK.usage | VK : VK
                  }) : AK)
                }
              }))
            }(KK, wK, iK);
            aK && AK.push(aK)
          }
          const XK = hK(KK.HTMLCanvasElement.prototype, "getContext", (function(KK) {
            return function(pK) {
              const AK = function(KK) {
                return "experimental-webgl" === KK ? "webgl" : KK
              }(pK);
              for (var XK = arguments.length, VK = new Array(XK > 1 ? XK - 1 : 0), rK = 1; rK < XK; rK++) VK[rK - 1] = arguments[rK];
              if (!Yi(this, wK, iK, !0) && ("__context" in this || (this.__context = AK), aK && cp.includes(AK)))
                if (VK[0] && "object" == typeof VK[0]) {
                  const KK = VK[0];
                  KK.preserveDrawingBuffer || (KK.preserveDrawingBuffer = !0)
                } else VK.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return KK.apply(this, [pK, ...VK])
            }
          }));
          AK.push(XK)
        } catch (KK) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          AK.forEach((KK => KK()))
        }
      }

      function qp(KK, wK, iK, pK, aK, AK, XK) {
        const VK = [],
          rK = Object.getOwnPropertyNames(KK);
        for (const QK of rK)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(QK)) try {
            if ("function" != typeof KK[QK]) continue;
            const rK = hK(KK, QK, (function(KK) {
              return function() {
                for (var VK = arguments.length, rK = new Array(VK), WK = 0; WK < VK; WK++) rK[WK] = arguments[WK];
                const UK = KK.apply(this, rK);
                if (sp(UK, AK, this), this.canvas && "tagName" in this.canvas && !Yi(this.canvas, pK, aK, !0)) {
                  let pK;
                  try {
                    pK = tp(rK, AK, this, XK)
                  } catch (KK) {}
                  pK && iK(this.canvas, {
                    type: wK,
                    property: QK,
                    args: pK
                  })
                }
                return UK
              }
            }));
            VK.push(rK)
          } catch (AK) {
            const XK = ji(KK, QK, {
              set(KK) {
                this.canvas && "tagName" in this.canvas && !Yi(this.canvas, pK, aK, !0) && iK(this.canvas, {
                  type: wK,
                  property: QK,
                  args: [KK],
                  setter: !0
                })
              }
            });
            VK.push(XK)
          }
        return VK
      }
      var gp = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        Ip = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", gp], {
          type: "text/javascript;charset=utf-8"
        });

      function Lp(KK) {
        let wK;
        try {
          if (wK = Ip && (self.URL || self.webkitURL).createObjectURL(Ip), !wK) throw "";
          const iK = new Worker(wK, {
            name: null == KK ? void 0 : KK.name
          });
          return iK.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(wK)
          })), iK
        } catch (wK) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(gp), {
            name: null == KK ? void 0 : KK.name
          })
        }
      }
      var Hp = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function hp(KK) {
        for (var wK = arguments.length, iK = new Array(wK > 1 ? wK - 1 : 0), pK = 1; pK < wK; pK++) iK[pK - 1] = arguments[pK];
        console.warn(`[replay] canvas capture: ${KK}`, ...iK)
      }
      var Np, bp, Cp, Dp = class {
          onFullSnapshot() {
            var KK;
            null === (KK = this.resetFrameDedup) || void 0 === KK || KK.call(this)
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
          constructor(KK) {
            aw(this, "pendingCanvasMutations", new Map), aw(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), aw(this, "mirror", void 0), aw(this, "mutationCb", void 0), aw(this, "resetObservers", void 0), aw(this, "frozen", !1), aw(this, "locked", !1), aw(this, "rafIdTimestamp", null), aw(this, "rafIdFlush", null), aw(this, "refCount", 0), aw(this, "torndown", !1), aw(this, "resetFrameDedup", null), aw(this, "processMutation", ((KK, wK) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(KK) || this.pendingCanvasMutations.set(KK, []), this.pendingCanvasMutations.get(KK).push(wK)
            }));
            const {
              sampling: wK = "all",
              win: iK,
              blockClass: pK,
              blockSelector: aK,
              recordCanvas: AK,
              dataURLOptions: XK,
              resolutionScale: VK,
              canvasMasking: rK
            } = KK;
            this.mutationCb = KK.mutationCb, this.mirror = KK.mirror, AK && "all" === wK && this.initCanvasMutationObserver(iK, pK, aK, XK), AK && "number" == typeof wK && this.initCanvasFPSObserver(wK, iK, pK, aK, {
              dataURLOptions: XK,
              resolutionScale: VK,
              canvasMasking: rK
            })
          }
          initCanvasFPSObserver(KK, wK, iK, pK, aK) {
            var XK = this;
            if (!("OffscreenCanvas" in wK)) return void hp("disabled because this browser does not support OffscreenCanvas");
            const VK = "number" == typeof aK.resolutionScale && Number.isFinite(aK.resolutionScale) ? Math.min(1, Math.max(.1, aK.resolutionScale)) : 1,
              rK = Yp(wK, iK, pK, !0),
              QK = new Map;
            let WK;
            try {
              WK = new Lp
            } catch (KK) {
              return hp(`disabled because the encode worker did not start. ${Hp}`, KK), void rK()
            }
            let vK = !1;
            WK.onerror = KK => {
              var wK;
              vK = !0, hp(`stopped because the encode worker failed. ${Hp}`, KK), cancelAnimationFrame(RK), null === (wK = WK.terminate) || void 0 === wK || wK.call(WK), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              WK.postMessage({
                resetFrameDedup: !0
              })
            }, WK.onmessage = KK => {
              const {
                id: wK
              } = KK.data;
              if (QK.set(wK, !1), !("base64" in KK.data)) return;
              const {
                base64: iK,
                type: pK,
                displayWidth: aK,
                displayHeight: AK
              } = KK.data;
              this.mutationCb({
                id: wK,
                type: UK["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, aK, AK]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: iK
                      }],
                      type: pK
                    }]
                  }, 0, 0, aK, AK]
                }],
                displayWidth: aK,
                displayHeight: AK
              })
            };
            let sK = !1,
              jK = !1;
            const tK = 1e3 / KK;
            let RK, cK = 0;
            const PK = KK => {
              var rK;
              vK || (cK && tK > KK - cK || (cK = KK, (() => {
                const KK = [],
                  aK = wK => {
                    try {
                      wK.querySelectorAll("canvas").forEach((wK => {
                        Yi(wK, iK, pK, !0) || KK.push(wK)
                      })), wK.querySelectorAll("*").forEach((KK => {
                        KK.shadowRoot && aK(KK.shadowRoot)
                      }))
                    } catch (KK) {}
                  };
                return aK(wK.document), KK
              })().forEach((rK = AK((function*(KK) {
                const wK = XK.mirror.getId(KK);
                if (-1 !== wK && !QK.get(wK) && 0 !== KK.width && 0 !== KK.height) {
                  QK.set(wK, !0);
                  try {
                    if (["webgl", "webgl2"].includes(KK.__context)) {
                      var iK, pK;
                      const aK = KK.getContext(KK.__context);
                      if (null == aK || null === (iK = aK.isContextLost) || void 0 === iK ? void 0 : iK.call(aK)) return void QK.set(wK, !1);
                      !1 === (null == aK || null === (pK = aK.getContextAttributes()) || void 0 === pK ? void 0 : pK.preserveDrawingBuffer) && aK.clear(aK.COLOR_BUFFER_BIT)
                    }
                    const AK = KK.clientWidth || KK.width,
                      XK = KK.clientHeight || KK.height,
                      rK = Math.max(1, Math.round(AK * VK)),
                      UK = Math.max(1, Math.round(XK * VK)),
                      vK = function(KK, wK, iK, pK, aK, AK) {
                        if (!KK || "function" != typeof KK.regionsFn) return;
                        let XK;
                        try {
                          XK = KK.regionsFn(wK)
                        } catch (KK) {
                          return Ap
                        }
                        if (void 0 === XK) return;
                        if (!Array.isArray(XK) || !XK.every(Xp)) return Ap;
                        const VK = iK / aK,
                          rK = pK / AK;
                        return XK.filter((KK => KK.width > 0 && KK.height > 0)).map((KK => {
                          const wK = Math.floor(KK.x * VK),
                            iK = Math.floor(KK.y * rK);
                          return {
                            x: wK,
                            y: iK,
                            width: Math.ceil((KK.x + KK.width) * VK) - wK,
                            height: Math.ceil((KK.y + KK.height) * rK) - iK
                          }
                        }))
                      }(aK.canvasMasking, KK, rK, UK, AK, XK);
                    if ("skip-frame" === vK) return sK || (sK = !0, hp("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void QK.set(wK, !1);
                    const jK = yield createImageBitmap(KK, 1 > VK ? {
                      resizeWidth: rK,
                      resizeHeight: UK,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: rK,
                      resizeHeight: UK
                    });
                    WK.postMessage({
                      id: wK,
                      bitmap: jK,
                      width: rK,
                      height: UK,
                      displayWidth: AK,
                      displayHeight: XK,
                      dataURLOptions: aK.dataURLOptions,
                      maskRegions: vK
                    }, [jK])
                  } catch (KK) {
                    jK || (jK = !0, hp("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", KK)), QK.set(wK, !1)
                  }
                }
              })), function(KK) {
                return rK.apply(this, arguments)
              }))), RK = requestAnimationFrame(PK))
            };
            RK = requestAnimationFrame(PK), this.resetObservers = () => {
              var KK;
              rK(), cancelAnimationFrame(RK), null === (KK = WK.terminate) || void 0 === KK || KK.call(WK), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(KK, wK, iK, pK) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const aK = Yp(KK, wK, iK, !1),
              AK = function(KK, wK, iK, pK, aK) {
                const AK = [],
                  XK = Object.getOwnPropertyNames(wK.CanvasRenderingContext2D.prototype);
                for (const VK of XK) try {
                  if ("function" != typeof wK.CanvasRenderingContext2D.prototype[VK]) continue;
                  const XK = hK(wK.CanvasRenderingContext2D.prototype, VK, (function(AK) {
                    return function() {
                      for (var XK = arguments.length, rK = new Array(XK), QK = 0; QK < XK; QK++) rK[QK] = arguments[QK];
                      return Yi(this.canvas, iK, pK, !0) || setTimeout((() => {
                        let iK;
                        try {
                          iK = tp(rK, wK, this, aK)
                        } catch (KK) {
                          return
                        }
                        KK(this.canvas, {
                          type: UK["2D"],
                          property: VK,
                          args: iK
                        })
                      }), 0), AK.apply(this, rK)
                    }
                  }));
                  AK.push(XK)
                } catch (aK) {
                  const XK = ji(wK.CanvasRenderingContext2D.prototype, VK, {
                    set(wK) {
                      Yi(this.canvas, iK, pK, !0) || KK(this.canvas, {
                        type: UK["2D"],
                        property: VK,
                        args: [wK],
                        setter: !0
                      })
                    }
                  });
                  AK.push(XK)
                }
                return () => {
                  AK.forEach((KK => KK()))
                }
              }(this.processMutation.bind(this), KK, wK, iK, pK),
              XK = function(KK, wK, iK, pK, aK) {
                const AK = [];
                return void 0 !== wK.WebGLRenderingContext && AK.push(...qp(wK.WebGLRenderingContext.prototype, UK.WebGL, KK, iK, pK, wK, aK)), void 0 !== wK.WebGL2RenderingContext && AK.push(...qp(wK.WebGL2RenderingContext.prototype, UK.WebGL2, KK, iK, pK, wK, aK)), () => {
                  AK.forEach((KK => KK()))
                }
              }(this.processMutation.bind(this), KK, wK, iK, pK);
            this.resetObservers = () => {
              aK(), AK(), XK()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const KK = wK => {
              this.rafStamps.latestId = wK, this.rafIdTimestamp = requestAnimationFrame(KK)
            };
            this.rafIdTimestamp = requestAnimationFrame(KK)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((KK, wK) => {
              const iK = this.mirror.getId(wK);
              this.flushPendingCanvasMutationFor(wK, iK)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(KK, wK) {
            if (this.frozen || this.locked) return;
            const iK = this.pendingCanvasMutations.get(KK);
            if (!iK || -1 === wK) return;
            const pK = iK.map((KK => function(KK, wK) {
                if (null == KK) return {};
                var iK, pK, aK = function(KK, wK) {
                  if (null == KK) return {};
                  var iK = {};
                  for (var pK in KK)
                    if ({}.hasOwnProperty.call(KK, pK)) {
                      if (wK.includes(pK)) continue;
                      iK[pK] = KK[pK]
                    } return iK
                }(KK, wK);
                if (Object.getOwnPropertySymbols) {
                  var AK = Object.getOwnPropertySymbols(KK);
                  for (pK = 0; AK.length > pK; pK++) wK.includes(iK = AK[pK]) || {}.propertyIsEnumerable.call(KK, iK) && (aK[iK] = KK[iK])
                }
                return aK
              }(KK, XK))),
              {
                type: aK
              } = iK[0];
            this.mutationCb({
              id: wK,
              type: aK,
              commands: pK
            }), this.pendingCanvasMutations.delete(KK)
          }
        },
        Jp = class {
          constructor(KK) {
            var wK;
            aw(this, "trackedLinkElements", new WeakSet), aw(this, "pendingDeferredSheets", new Set), aw(this, "mutationCb", void 0), aw(this, "adoptedStyleSheetCb", void 0), aw(this, "maskAllElementAttributes", void 0), aw(this, "maskAttributeFn", void 0), aw(this, "styleMirror", new bi), this.mutationCb = KK.mutationCb, this.adoptedStyleSheetCb = KK.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (wK = KK.maskAllElementAttributes) && void 0 !== wK && wK, this.maskAttributeFn = KK.maskAttributeFn
          }
          attachLinkElement(KK, wK) {
            "_cssText" in wK.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: wK.id,
                attributes: wK.attributes
              }]
            }), this.trackLinkElement(KK)
          }
          beginDeferredLinkInlining(KK, wK) {
            if (-1 === wK || !KK.isConnected) return null;
            let iK = null,
              pK = null;
            try {
              pK = KK.sheet, pK && (iK = function(KK) {
                const wK = [];
                let iK = !1,
                  pK = null;
                const aK = new Map;

                function AK(KK) {
                  const aK = wK.pop();
                  if ("group" === aK.kind) {
                    if (null === KK) {
                      for (; wK.length > 0 && "group" === wK[wK.length - 1].kind;) wK.pop();
                      return void AK(null)
                    }
                    const iK = wK[wK.length - 1];
                    return iK.parts.push(KK), void(iK.index += 1)
                  }
                  if (!aK.importRule) return iK = !0, void(pK = KK);
                  XK(wK[wK.length - 1], aK.importRule, KK)
                }

                function XK(KK, wK, iK) {
                  try {
                    let aK;
                    try {
                      aK = iK || Qw(wK)
                    } catch (KK) {
                      aK = wK.cssText
                    }
                    try {
                      var pK;
                      aK && (null === (pK = wK.styleSheet) || void 0 === pK ? void 0 : pK.href) && (aK = Dw(aK, wK.styleSheet.href))
                    } catch (KK) {}
                    aK && KK.parts.push(aK), KK.index += 1
                  } catch (KK) {
                    AK(null)
                  }
                }

                function VK(KK) {
                  const iK = KK.rules[KK.index];
                  if ("sheet" === KK.kind && jw(iK)) {
                    const pK = aK.get(iK);
                    return null === pK ? (KK.parts.push(iK.cssText), void(KK.index += 1)) : pK ? void wK.push({
                      kind: "sheet",
                      sheet: pK.sheet,
                      rules: pK.rules,
                      sheetHref: pK.sheetHref,
                      index: 0,
                      parts: [],
                      importRule: iK
                    }) : void XK(KK, iK, null)
                  }
                  if (function(KK, iK) {
                      try {
                        const pK = function(KK) {
                          const wK = KK;
                          if (!wK.cssRules || 0 === wK.cssRules.length) return null;
                          if (wK.media && "string" == typeof wK.media.mediaText) return `@media ${wK.media.mediaText} {`;
                          if (tw(KK)) {
                            if ("number" == typeof wK.type && 1 !== wK.type) return null;
                            const iK = wK.style ? wK.style.cssText : "";
                            return `${KK.selectorText} {${iK?" "+iK:""}`
                          }
                          if ("containerName" in wK) return "string" != typeof wK.containerQuery || wK.containerName && !Rw.test(wK.containerName) ? null : `@container ${wK.containerName?`${wK.containerName} `:""}${wK.containerQuery} {`;
                          if ("string" == typeof wK.conditionText) {
                            let pK = "";
                            try {
                              var iK;
                              pK = (null === (iK = KK.constructor) || void 0 === iK ? void 0 : iK.name) || ""
                            } catch (KK) {
                              return null
                            }
                            return "" === pK || "Object" === pK || "CSSSupportsRule" === pK ? `@supports ${wK.conditionText} {` : null
                          }
                          return "string" == typeof wK.name ? "keyText" in wK.cssRules[0] ? Rw.test(wK.name) ? `@keyframes ${wK.name} {` : null : "" === wK.name ? "@layer {" : Pw.test(wK.name) ? `@layer ${wK.name} {` : null : null
                        }(KK);
                        if (null === pK) return !1;
                        const aK = iK.sheetHref;
                        return wK.push({
                          kind: "group",
                          rules: Array.from(KK.cssRules),
                          sheetHref: aK,
                          index: 0,
                          parts: [],
                          prelude: aK ? Dw(pK, aK) : pK,
                          fixColons: "sheet" === iK.kind && tw(KK) && KK.selectorText.includes(":")
                        }), !0
                      } catch (KK) {
                        return !1
                      }
                    }(iK, KK)) return;
                  let pK = iK.cssText;
                  "sheet" === KK.kind && tw(iK) && iK.selectorText.includes(":") && (pK = sw(pK)), KK.parts.push(KK.sheetHref ? Dw(pK, KK.sheetHref) : pK), KK.index += 1
                }
                return function(KK) {
                  try {
                    const iK = KK.rules || KK.cssRules;
                    if (!iK) return !1;
                    kK(iK);
                    let pK = KK.href;
                    !pK && KK.ownerNode && (pK = KK.ownerNode.baseURI);
                    const AK = Array.from(iK);
                    return wK.push({
                        kind: "sheet",
                        sheet: KK,
                        rules: AK,
                        sheetHref: pK,
                        index: 0,
                        parts: [],
                        importRule: null
                      }),
                      function(KK, wK) {
                        const iK = [{
                          sheet: wK,
                          rules: KK,
                          index: 0
                        }];
                        for (; iK.length > 0;) {
                          const wK = iK[iK.length - 1];
                          if (wK.index >= wK.rules.length) {
                            iK.pop();
                            continue
                          }
                          const pK = wK.rules[wK.index];
                          if (wK.index += 1, !jw(pK) || aK.has(pK)) continue;
                          let AK = null;
                          try {
                            AK = pK.styleSheet
                          } catch (KK) {
                            aK.set(pK, null);
                            continue
                          }
                          if (AK && !iK.some((KK => KK.sheet === AK))) try {
                            const KK = AK.rules || AK.cssRules;
                            if (!KK) continue;
                            kK(KK);
                            let wK = AK.href;
                            !wK && AK.ownerNode && (wK = AK.ownerNode.baseURI);
                            const XK = Array.from(KK);
                            aK.set(pK, {
                              sheet: AK,
                              rules: XK,
                              sheetHref: wK
                            }), iK.push({
                              sheet: AK,
                              rules: XK,
                              index: 0
                            })
                          } catch (KK) {}
                        }
                      }(AK, KK), !0
                  } catch (KK) {
                    return !1
                  }
                }(KK) || (iK = !0), {
                  advance(KK) {
                    if (iK) return !0;
                    const aK = bK();
                    let XK = KK > 0 ? KK : 1;
                    try {
                      for (; !iK && XK > 0;) {
                        const iK = wK[wK.length - 1];
                        if (iK.index >= iK.rules.length) {
                          let wK = null;
                          try {
                            if ("group" === iK.kind) {
                              const KK = iK.prelude + iK.parts.join("") + "}";
                              wK = iK.fixColons ? sw(KK) : KK
                            } else wK = rw(iK.parts.join(""))
                          } catch (KK) {}
                          AK(wK)
                        } else {
                          XK -= 1;
                          try {
                            VK(iK)
                          } catch (KK) {
                            AK(null)
                          }
                        }
                      }
                    } catch (KK) {
                      iK = !0, pK = null
                    } finally {
                      nK(bK() - aK)
                    }
                    return iK
                  },
                  text: () => iK ? pK : null,
                  remainingRules() {
                    if (iK) return 0;
                    let KK = 0;
                    for (const iK of wK) KK += iK.rules.length - iK.index;
                    return KK
                  }
                }
              }(pK))
            } catch (KK) {}
            if (!iK || !pK) return ww(), null;
            const aK = iK;
            let AK = !1;
            const XK = {
              sheet: pK,
              invalidate() {
                AK = !0
              }
            };
            this.pendingDeferredSheets.add(XK);
            let VK = !1;
            return {
              advance: iK => {
                if (VK) return !0;
                const rK = bK(),
                  QK = MK();
                let WK = !0;
                try {
                  if (AK) return VK = !0, ww(), !0;
                  if (!aK.advance(iK)) return WK = !1, !1;
                  VK = !0;
                  const XK = aK.text();
                  if (!KK.isConnected) return !0;
                  let rK = null;
                  try {
                    rK = KK.sheet
                  } catch (KK) {}
                  return rK !== pK ? (ww(), !0) : XK ? (this.emitCssTextMutation(KK, wK, XK), !0) : (ww(), !0)
                } finally {
                  WK && this.pendingDeferredSheets.delete(XK), OK(UK = bK() - rK, null != (vK = QK) ? vK : CK) || (mK.totalMs += UK, UK > mK.slowestSliceMs && (mK.slowestSliceMs = UK))
                }
                var UK, vK
              },
              remainingRules: () => aK.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(XK)
              }
            }
          }
          onCssomSheetMutation(KK) {
            if (KK && 0 !== this.pendingDeferredSheets.size)
              for (const wK of this.pendingDeferredSheets) wK.sheet === KK && (this.pendingDeferredSheets.delete(wK), wK.invalidate())
          }
          inlineDeferredLinkElement(KK, wK) {
            var iK;
            null === (iK = this.beginDeferredLinkInlining(KK, wK)) || void 0 === iK || iK.advance(1 / 0)
          }
          emitCssTextMutation(KK, wK, iK) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: wK,
                attributes: {
                  _cssText: Iw({
                    element: KK,
                    name: "_cssText",
                    value: iK,
                    maskAllElementAttributes: this.maskAllElementAttributes,
                    maskAttributeFn: this.maskAttributeFn
                  })
                }
              }]
            })
          }
          trackLinkElement(KK) {
            this.trackedLinkElements.has(KK) || (this.trackedLinkElements.add(KK), this.trackStylesheetInLinkElement(KK))
          }
          adoptStyleSheets(KK, wK) {
            if (0 === KK.length) return;
            const iK = {
                id: wK,
                styleIds: []
              },
              pK = [];
            for (const aK of KK) {
              let KK;
              if (this.styleMirror.has(aK)) KK = this.styleMirror.getId(aK);
              else {
                const wK = this.styleMirror.add(aK);
                KK = wK;
                const iK = bK();
                try {
                  lK((() => {
                    try {
                      const KK = aK.rules || aK.cssRules;
                      KK && kK(KK)
                    } catch (KK) {}
                    pK.push({
                      styleId: wK,
                      rules: Array.from(aK.rules || CSSRule, ((KK, wK) => ({
                        rule: vw(KK, aK.href),
                        index: wK
                      })))
                    })
                  }))
                } finally {
                  nK(bK() - iK)
                }
              }
              iK.styleIds.push(KK)
            }
            pK.length > 0 && (iK.styles = pK), this.adoptedStyleSheetCb(iK)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), nw.forEach((KK => KK.abort())), nw.clear()
          }
          trackStylesheetInLinkElement(KK) {}
        },
        Mp = class {
          constructor() {
            aw(this, "nodeMap", new WeakMap), aw(this, "active", !1)
          }
          inOtherBuffer(KK, wK) {
            const iK = this.nodeMap.get(KK);
            return iK && Array.from(iK).some((KK => KK !== wK))
          }
          add(KK, wK) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(KK, (this.nodeMap.get(KK) || new Set).add(wK))
          }
          destroy() {}
        },
        Op = !1;
      try {
        if (2 !== Array.from([1], (KK => 2 * KK))[0]) {
          var dp;
          const KK = document.createElement("iframe");
          document.body.appendChild(KK), Array.from = (null === (dp = KK.contentWindow) || void 0 === dp ? void 0 : dp.Array.from) || Array.from, document.body.removeChild(KK)
        }
      } catch (KK) {
        console.debug("Unable to override Array.from", KK)
      }
      var fp = new uw,
        ep = new Set([rK.Mutation, rK.MediaInteraction, rK.StyleSheetRule, rK.CanvasMutation, rK.Font, rK.Log, rK.StyleDeclaration, rK.AdoptedStyleSheet]);

      function op(KK) {
        const wK = window;
        if ("function" == typeof wK.requestIdleCallback) {
          const iK = wK.requestIdleCallback(KK, {
            timeout: 2e3
          });
          return {
            cancel() {
              var KK;
              return null === (KK = wK.cancelIdleCallback) || void 0 === KK ? void 0 : KK.call(wK, iK)
            }
          }
        }
        const iK = setTimeout(KK, 250);
        return {
          cancel: () => clearTimeout(iK)
        }
      }

      function Fp() {
        let KK, wK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          iK = !1,
          aK = !1;
        const {
          emit: AK,
          checkoutEveryNms: XK,
          checkoutEveryNth: QK,
          blockClass: WK = "rr-block",
          blockSelector: UK = null,
          ignoreClass: vK = "rr-ignore",
          ignoreSelector: sK = null,
          maskTextClass: jK = "rr-mask",
          maskTextSelector: tK = null,
          inlineStylesheet: RK = !0,
          inlineStylesheetBudgetRules: cK,
          maskAllInputs: PK,
          maskInputOptions: uK,
          slimDOMOptions: YK,
          maskInputFn: qK,
          maskTextFn: gK,
          maskAllElementAttributes: IK = !1,
          maskAttributeFn: LK,
          hooks: HK,
          packFn: hK,
          sampling: bK = {},
          dataURLOptions: CK = {},
          canvasResolutionScale: DK,
          canvasMasking: MK,
          mousemoveWait: OK,
          recordDOM: dK = !0,
          recordCanvas: fK = !1,
          recordCrossOriginIframes: eK = !1,
          recordAfter: oK = ("DOMContentLoaded" === wK.recordAfter ? wK.recordAfter : "load"),
          userTriggeredOnInput: FK = !1,
          collectFonts: ZK = !1,
          inlineImages: xK = !1,
          plugins: yK,
          keepIframeSrcFn: zK = () => !1,
          ignoreCSSAttributes: SK = new Set([]),
          attributeFilter: mK,
          errorHandler: EK
        } = wK;
        ! function(KK) {
          Mi = KK
        }(EK);
        const kK = pK({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, CK),
          lK = !eK || window.parent === window;
        let nK = !1;
        if (!lK) try {
          window.parent.document && (nK = !1)
        } catch (wK) {
          nK = !0
        }
        if (lK && !AK) throw new Error("emit function is required");
        if (!lK && !nK) return () => {};
        void 0 !== OK && void 0 === bK.mousemove && (bK.mousemove = OK), fp.reset();
        const BK = !0 === PK ? {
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
          } : void 0 !== uK ? uK : {
            password: !0
          },
          ww = Ai(void 0 !== YK && YK);
        let pw;
        ! function() {
          let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in KK && !KK.NodeList.prototype.forEach && (KK.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in KK && !KK.DOMTokenList.prototype.forEach && (KK.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let aw = 0;
        const Aw = new Map;
        let Xw, Vw;
        const rw = KK => {
          for (const wK of yK || []) wK.eventProcessor && (KK = wK.eventProcessor(KK));
          return hK && !nK && (KK = hK(KK)), KK
        };
        Np = (KK, wK) => {
          var iK;
          const pK = KK;
          if (pK.timestamp = ti(), !(null === (iK = xi[0]) || void 0 === iK ? void 0 : iK.isFrozen()) || pK.type === VK.FullSnapshot || pK.type === VK.IncrementalSnapshot && ep.has(pK.data.source) || xi.forEach((KK => KK.unfreeze())), lK) null == AK || AK(rw(pK), wK);
          else if (nK) {
            const KK = {
              type: "rrweb",
              event: rw(pK),
              origin: window.location.origin,
              isCheckout: wK
            };
            window.parent.postMessage(KK, "*")
          }
          if (pK.type === VK.FullSnapshot) pw = pK, aw = 0;
          else if (pK.type === VK.IncrementalSnapshot) {
            if (pK.data.source === rK.Mutation && pK.data.isAttachIframe) return;
            aw++, (QK && aw >= QK || XK && pK.timestamp - pw.timestamp > XK) && bp(!0)
          }
        };
        const Qw = KK => {
            if (KK.removes && KK.removes.length > 0) {
              const wK = KK.adds.length > 0 ? new Set(KK.adds.map((KK => KK.node.id))) : null,
                iK = new Set;
              if (KK.adds.length > 0)
                for (const pK of KK.adds) {
                  const KK = fp.getNode(pK.node.id);
                  KK && "IFRAME" === KK.nodeName && iK.add(KK)
                }
              KK.removes.forEach((KK => {
                let {
                  id: pK
                } = KK;
                if (wK && wK.has(pK)) return;
                const aK = sw.getIframeElementById(pK);
                aK && iK.has(aK) ? sw.forgetIframeId(pK) : (null == Xw || Xw(pK), sw.removeIframeById(pK))
              })), null == Vw || Vw(), sw.cleanupDetachedIframes()
            }
            Np({
              type: VK.IncrementalSnapshot,
              data: pK({
                source: rK.Mutation
              }, KK)
            })
          },
          Ww = KK => Np({
            type: VK.IncrementalSnapshot,
            data: pK({
              source: rK.Scroll
            }, KK)
          }),
          Uw = KK => Np({
            type: VK.IncrementalSnapshot,
            data: pK({
              source: rK.CanvasMutation
            }, KK)
          }),
          vw = new Jp({
            mutationCb: Qw,
            adoptedStyleSheetCb: KK => Np({
              type: VK.IncrementalSnapshot,
              data: pK({
                source: rK.AdoptedStyleSheet
              }, KK)
            }),
            maskAllElementAttributes: IK,
            maskAttributeFn: LK
          }),
          sw = new pp({
            mirror: fp,
            mutationCb: Qw,
            stylesheetManager: vw,
            recordCrossOriginIframes: eK,
            wrappedEmit: Np
          });
        for (const pK of yK || []) pK.getMirror && pK.getMirror({
          nodeMirror: fp,
          crossOriginIframeMirror: sw.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: sw.crossOriginIframeStyleMirror
        });
        const jw = new Mp,
          tw = null == MK ? void 0 : MK.configured;
        Cp = new Dp({
          recordCanvas: fK,
          mutationCb: Uw,
          win: window,
          blockClass: WK,
          blockSelector: UK,
          mirror: fp,
          sampling: bK.canvas,
          dataURLOptions: kK,
          resolutionScale: DK,
          canvasMasking: MK
        });
        const Rw = new ap({
          mutationCb: Qw,
          scrollCb: Ww,
          bypassOptions: {
            blockClass: WK,
            blockSelector: UK,
            maskTextClass: jK,
            maskTextSelector: tK,
            inlineStylesheet: RK,
            maskInputOptions: BK,
            dataURLOptions: kK,
            maskTextFn: gK,
            maskInputFn: qK,
            maskAllElementAttributes: IK,
            maskAttributeFn: LK,
            recordCanvas: fK,
            canvasMaskingConfigured: tw,
            inlineImages: xK,
            sampling: bK,
            slimDOMOptions: ww,
            iframeManager: sw,
            stylesheetManager: vw,
            canvasManager: Cp,
            keepIframeSrcFn: zK,
            processedNodeManager: jw,
            attributeFilter: mK
          },
          mirror: fp
        });
        bp = function() {
          let wK = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (dK) {
            TK(cK);
            try {
              if (Np({
                  type: VK.Meta,
                  data: {
                    href: window.location.href,
                    width: Pi(),
                    height: ci()
                  }
                }, wK), iK) return;
              null == KK || KK.cancel(), KK = void 0, vw.reset(), Rw.init(), xi.forEach((KK => KK.lock()));
              let pK = null,
                aK = [];
              try {
                pK = function(KK, wK) {
                  const {
                    mirror: iK = new uw,
                    blockClass: pK = "rr-block",
                    blockSelector: aK = null,
                    maskTextClass: AK = "rr-mask",
                    maskTextSelector: XK = null,
                    inlineStylesheet: VK = !0,
                    inlineImages: rK = !1,
                    recordCanvas: QK = !1,
                    canvasMaskingConfigured: WK,
                    maskAllInputs: UK = !1,
                    maskTextFn: vK,
                    maskInputFn: sK,
                    maskAllElementAttributes: jK = !1,
                    maskAttributeFn: tK,
                    slimDOM: RK = !1,
                    dataURLOptions: cK,
                    preserveWhiteSpace: PK,
                    onSerialize: uK,
                    onIframeLoad: YK,
                    iframeLoadTimeout: qK,
                    onIframeListenerRegistered: gK,
                    onStylesheetLoad: IK,
                    stylesheetLoadTimeout: LK,
                    keepIframeSrcFn: HK = () => !1,
                    maxDepth: hK,
                    inlineStylesheetBudgetRules: NK
                  } = wK || {}, bK = !0 === UK ? {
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
                  } : !1 === UK ? {
                    password: !0
                  } : UK, CK = Ai(RK);
                  TK(NK);
                  try {
                    return ai(KK, {
                      doc: KK,
                      mirror: iK,
                      blockClass: pK,
                      blockSelector: aK,
                      maskTextClass: AK,
                      maskTextSelector: XK,
                      skipChild: !1,
                      inlineStylesheet: VK,
                      maskInputOptions: bK,
                      maskTextFn: vK,
                      maskInputFn: sK,
                      maskAllElementAttributes: jK,
                      maskAttributeFn: tK,
                      slimDOMOptions: CK,
                      dataURLOptions: cK,
                      inlineImages: rK,
                      recordCanvas: QK,
                      canvasMaskingConfigured: WK,
                      preserveWhiteSpace: PK,
                      onSerialize: uK,
                      onIframeLoad: YK,
                      iframeLoadTimeout: qK,
                      onIframeListenerRegistered: gK,
                      onStylesheetLoad: IK,
                      stylesheetLoadTimeout: LK,
                      keepIframeSrcFn: HK,
                      newlyAddedElement: !1,
                      maxDepth: hK
                    })
                  } finally {
                    GK()
                  }
                }(document, {
                  mirror: fp,
                  blockClass: WK,
                  blockSelector: UK,
                  maskTextClass: jK,
                  maskTextSelector: tK,
                  inlineStylesheet: RK,
                  maskAllInputs: BK,
                  inlineStylesheetBudgetRules: cK,
                  maskTextFn: gK,
                  maskInputFn: qK,
                  maskAllElementAttributes: IK,
                  maskAttributeFn: LK,
                  slimDOM: ww,
                  dataURLOptions: kK,
                  recordCanvas: fK,
                  canvasMaskingConfigured: tw,
                  inlineImages: xK,
                  onSerialize(KK) {
                    Li(KK, fp) && sw.addIframe(KK), Hi(KK, fp) && vw.trackLinkElement(KK), Ni(KK) && Rw.addShadowRoot(NK.shadowRoot(KK), document)
                  },
                  onIframeLoad(KK, wK) {
                    sw.attachIframe(KK, wK), Rw.observeAttachShadow(KK)
                  },
                  onIframeListenerRegistered(KK, wK) {
                    sw.registerLoadListenerDisposer(KK, wK)
                  },
                  onStylesheetLoad(KK, wK) {
                    vw.attachLinkElement(KK, wK)
                  },
                  keepIframeSrcFn: zK
                })
              } finally {
                aK = Kw()
              }
              if (iK) return;
              if (!pK) return console.warn("Failed to snapshot the document");
              if (Np({
                  type: VK.FullSnapshot,
                  data: {
                    node: pK,
                    initialOffset: Ri(window)
                  }
                }, wK), iK) return;
              if (xi.forEach((KK => KK.unlock())), Cp.onFullSnapshot(), aK.length) {
                const wK = function(KK, wK, iK) {
                  let pK = !1,
                    aK = null,
                    AK = 0,
                    XK = null;
                  const VK = () => null !== XK || KK.length > AK,
                    rK = () => {
                      const iK = KK[AK];
                      KK[AK] = null, AK += 1, iK && Qi((() => {
                        XK = wK.beginDeferredLinkInlining(iK, fp.getId(iK))
                      }))
                    },
                    QK = () => {
                      if (!XK) return;
                      const KK = XK;
                      let wK = !0;
                      Qi((() => {
                        wK = KK.advance(200)
                      })), wK && (XK = null)
                    },
                    WK = KK => {
                      if (aK = null, pK) return;
                      let wK = 0;
                      do {
                        try {
                          XK || rK(), QK()
                        } catch (KK) {
                          null == XK || XK.discard(), XK = null, iw(1)
                        }
                        wK += 1
                      } while (!pK && VK() && (KK ? !KK.didTimeout && KK.timeRemaining() > 5 : 10 > wK));
                      pK || (VK() ? aK = op(WK) : iK())
                    };
                  return aK = op(WK), {
                    cancel() {
                      pK = !0, null == XK || XK.discard(), XK = null, null == aK || aK.cancel(), aK = null
                    },
                    flush() {
                      if (pK) return;
                      pK = !0, null == aK || aK.cancel(), aK = null;
                      let wK = 0,
                        WK = 0;
                      for (; VK() && 50 > wK;) {
                        XK || rK();
                        const iK = XK;
                        if (iK)
                          if (Math.floor(iK.remainingRules() / 200) + 1 > 50 - wK) iK.discard(), XK = null, WK += 1;
                          else {
                            try {
                              QK()
                            } catch (KK) {
                              null == XK || XK.discard(), XK = null, WK += 1
                            }
                            wK += 1
                          }
                      }
                      if (VK() || WK > 0) {
                        let wK = WK + (null !== XK ? 1 : 0);
                        for (let iK = AK; KK.length > iK; iK++) null !== KK[iK] && (wK += 1);
                        iw(wK), null == XK || XK.discard(), XK = null
                      }
                      iK()
                    }
                  }
                }(aK, vw, (() => {
                  KK === wK && (KK = void 0)
                }));
                KK = wK
              }
              eK && sw.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && vw.adoptStyleSheets(document.adoptedStyleSheets, fp.getId(document))
            } finally {
              GK()
            }
          }
        };
        try {
          const wK = [];
          wK.push(Vi("pagehide", (() => {
            try {
              null == KK || KK.flush()
            } catch (wK) {}
            KK = void 0
          }), window));
          for (const KK of ["visibilitychange", "freeze", "resume"]) wK.push(Vi(KK, JK, document));
          Xw = KK => {
            const iK = Aw.get(KK);
            iK && (iK.forEach((KK => {
              Qi(KK);
              const iK = wK.indexOf(KK); - 1 !== iK && wK.splice(iK, 1)
            })), Aw.delete(KK))
          }, Vw = () => {
            for (const [wK] of Aw) {
              const iK = fp.getNode(wK);
              if (iK) try {
                iK.contentDocument && iK.contentDocument.defaultView || null == Xw || Xw(wK)
              } catch (KK) {
                null == Xw || Xw(wK)
              } else null == Xw || Xw(wK)
            }
          };
          const AK = KK => {
            var wK;
            return Zi(Bi)({
              mutationCb: Qw,
              mousemoveCb: (KK, wK) => Np({
                type: VK.IncrementalSnapshot,
                data: {
                  source: wK,
                  positions: KK
                }
              }),
              mouseInteractionCb: KK => Np({
                type: VK.IncrementalSnapshot,
                data: pK({
                  source: rK.MouseInteraction
                }, KK)
              }),
              scrollCb: Ww,
              viewportResizeCb: KK => Np({
                type: VK.IncrementalSnapshot,
                data: pK({
                  source: rK.ViewportResize
                }, KK)
              }),
              inputCb: KK => Np({
                type: VK.IncrementalSnapshot,
                data: pK({
                  source: rK.Input
                }, KK)
              }),
              mediaInteractionCb: KK => Np({
                type: VK.IncrementalSnapshot,
                data: pK({
                  source: rK.MediaInteraction
                }, KK)
              }),
              styleSheetRuleCb: KK => Np({
                type: VK.IncrementalSnapshot,
                data: pK({
                  source: rK.StyleSheetRule
                }, KK)
              }),
              styleDeclarationCb: KK => Np({
                type: VK.IncrementalSnapshot,
                data: pK({
                  source: rK.StyleDeclaration
                }, KK)
              }),
              canvasMutationCb: Uw,
              fontCb: KK => Np({
                type: VK.IncrementalSnapshot,
                data: pK({
                  source: rK.Font
                }, KK)
              }),
              selectionCb(KK) {
                Np({
                  type: VK.IncrementalSnapshot,
                  data: pK({
                    source: rK.Selection
                  }, KK)
                })
              },
              customElementCb(KK) {
                Np({
                  type: VK.IncrementalSnapshot,
                  data: pK({
                    source: rK.CustomElement
                  }, KK)
                })
              },
              blockClass: WK,
              ignoreClass: vK,
              ignoreSelector: sK,
              maskTextClass: jK,
              maskTextSelector: tK,
              maskInputOptions: BK,
              inlineStylesheet: RK,
              sampling: bK,
              recordDOM: dK,
              recordCanvas: fK,
              canvasMaskingConfigured: tw,
              inlineImages: xK,
              userTriggeredOnInput: FK,
              collectFonts: ZK,
              doc: KK,
              maskInputFn: qK,
              maskTextFn: gK,
              maskAllElementAttributes: IK,
              maskAttributeFn: LK,
              keepIframeSrcFn: zK,
              blockSelector: UK,
              slimDOMOptions: ww,
              dataURLOptions: kK,
              mirror: fp,
              iframeManager: sw,
              stylesheetManager: vw,
              shadowDomManager: Rw,
              processedNodeManager: jw,
              canvasManager: Cp,
              ignoreCSSAttributes: SK,
              attributeFilter: mK,
              plugins: (null == yK || null === (wK = yK.filter((KK => KK.observer))) || void 0 === wK ? void 0 : wK.map((KK => ({
                name: KK.name,
                observer: KK.observer,
                options: KK.options,
                callback: wK => Np({
                  type: VK.Plugin,
                  data: {
                    plugin: KK.name,
                    payload: wK
                  }
                })
              })))) || []
            }, HK)
          };
          sw.addLoadListener((KK => {
            try {
              const iK = fp.getId(KK),
                pK = AK(KK.contentDocument);
              if ("function" == typeof pK && (wK.push(pK), -1 !== iK)) {
                let KK = Aw.get(iK);
                KK || (KK = new Set, Aw.set(iK, KK)), KK.add(pK)
              }
            } catch (wK) {
              console.warn(wK)
            }
          })), sw.addPageHideListener((KK => {
            const wK = fp.getId(KK);
            null == Xw || Xw(wK), mi(KK)
          }));
          let XK = -1;
          const QK = KK => Np({
              type: VK.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: KK
              }
            }),
            cK = () => {
              var KK, wK, iK, pK;
              const aK = document,
                AK = null !== (KK = null !== (wK = null !== (iK = null !== (pK = aK.fullscreenElement) && void 0 !== pK ? pK : aK.webkitFullscreenElement) && void 0 !== iK ? iK : aK.mozFullScreenElement) && void 0 !== wK ? wK : aK.msFullscreenElement) && void 0 !== KK ? KK : null,
                VK = AK ? fp.getId(AK) : -1;
              VK !== XK && (-1 !== XK && QK({
                id: XK,
                enter: !1
              }), XK = VK, -1 !== VK && QK({
                id: VK,
                enter: !0
              }))
            },
            PK = () => {
              if (iK || aK) return;
              if (aK = !0, bp(), iK) return;
              const KK = AK(document);
              iK ? "function" == typeof KK && Wi([KK]) : ("function" == typeof KK && wK.push(KK), wK.push(Vi("fullscreenchange", cK)), wK.push(Vi("webkitfullscreenchange", cK)), wK.push(Vi("mozfullscreenchange", cK)), wK.push(Vi("MSFullscreenChange", cK)), Op = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? PK() : (wK.push(Vi("DOMContentLoaded", (() => {
            Np({
              type: VK.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === oK && setTimeout(PK, 0)
          }))), wK.push(Vi("load", (() => {
            Np({
              type: VK.Load,
              data: {}
            }), "load" === oK && PK()
          }), window))), () => {
            iK = !0;
            try {
              null == KK || KK.flush()
            } catch (wK) {}
            KK = void 0, Wi(wK), jw.destroy(), sw.removeLoadListener(), sw.destroy(), Aw.clear(), Rw.reset(), fp.reset(), Op = !1, Mi = void 0
          }
        } catch (wK) {
          console.warn(wK)
        }
      }
      Fp.addCustomEvent = (KK, wK) => {
        if (!Op) throw new Error("please add custom event after start recording");
        Np({
          type: VK.Custom,
          data: {
            tag: KK,
            payload: wK
          }
        })
      }, Fp.freezePage = () => {
        xi.forEach((KK => KK.freeze()))
      }, Fp.takeFullSnapshot = KK => {
        if (!Op) throw new Error("please take full snapshot after start recording");
        bp(KK)
      }, Fp.isRecording = () => Op, Fp.mirror = fp, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var Zp = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${Zp.source}`, "i"), new RegExp(Zp.source, "gi"), "0".repeat(32), "0".repeat(16);
      var xp = Object.create(null);

      function yp(KK) {
        return yp = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(KK) {
          return typeof KK
        } : function(KK) {
          return KK && "function" == typeof Symbol && KK.constructor === Symbol && KK !== Symbol.prototype ? "symbol" : typeof KK
        }, yp(KK)
      }

      function zp(KK, wK, iK) {
        return (wK = function(KK) {
          var wK = function(KK) {
            if ("object" != yp(KK) || !KK) return KK;
            var wK = KK[Symbol.toPrimitive];
            if (void 0 !== wK) {
              var iK = wK.call(KK, "string");
              if ("object" != yp(iK)) return iK;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(KK)
          }(KK);
          return "symbol" == yp(wK) ? wK : wK + ""
        }(wK)) in KK ? Object.defineProperty(KK, wK, {
          value: iK,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : KK[wK] = iK, KK
      }
      xp.Node = Object.create(null), xp.ShadowRoot = Object.create(null), xp.MutationObserver = Object.create(null), xp.Element = Object.create(null);
      var Sp = class {
          constructor(KK) {
            zp(this, "fileName", void 0), zp(this, "functionName", void 0), zp(this, "lineNumber", void 0), zp(this, "columnNumber", void 0), this.fileName = KK.fileName || "", this.functionName = KK.functionName || "", this.lineNumber = KK.lineNumber, this.columnNumber = KK.columnNumber
          }
          toString() {
            const KK = this.lineNumber || "",
              wK = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${KK}:${wK})` : `${this.fileName}:${KK}:${wK}`
          }
        },
        mp = /(^|@)\S+:\d+/,
        Tp = /^\s*at .*(\S+:\d+|\(native\))/m,
        Gp = /^(eval@)?(\[native code])?$/,
        Ep = {
          parse(KK) {
            return KK ? void 0 !== KK.stacktrace || void 0 !== KK["opera#sourceloc"] ? this.parseOpera(KK) : KK.stack && KK.stack.match(Tp) ? this.parseV8OrIE(KK) : KK.stack ? this.parseFFOrSafari(KK) : [] : []
          },
          extractLocation(KK) {
            if (-1 === KK.indexOf(":")) return [KK];
            const wK = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(KK.replace(/[()]/g, ""));
            if (!wK) throw new Error(`Cannot parse given url: ${KK}`);
            return [wK[1], wK[2] || void 0, wK[3] || void 0]
          },
          parseV8OrIE(KK) {
            return KK.stack.split("\n").filter((function(KK) {
              return !!KK.match(Tp)
            }), this).map((function(KK) {
              KK.indexOf("(eval ") > -1 && (KK = KK.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let wK = KK.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const iK = wK.match(/ (\((.+):(\d+):(\d+)\)$)/);
              wK = iK ? wK.replace(iK[0], "") : wK;
              const pK = wK.split(/\s+/).slice(1),
                aK = this.extractLocation(iK ? iK[1] : pK.pop());
              return new Sp({
                functionName: pK.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(aK[0]) > -1 ? void 0 : aK[0],
                lineNumber: aK[1],
                columnNumber: aK[2]
              })
            }), this)
          },
          parseFFOrSafari(KK) {
            return KK.stack.split("\n").filter((function(KK) {
              return !KK.match(Gp)
            }), this).map((function(KK) {
              if (KK.indexOf(" > eval") > -1 && (KK = KK.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === KK.indexOf("@") && -1 === KK.indexOf(":")) return new Sp({
                functionName: KK
              });
              {
                const wK = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  iK = KK.match(wK),
                  pK = iK && iK[1] ? iK[1] : void 0,
                  aK = this.extractLocation(KK.replace(wK, ""));
                return new Sp({
                  functionName: pK,
                  fileName: aK[0],
                  lineNumber: aK[1],
                  columnNumber: aK[2]
                })
              }
            }), this)
          },
          parseOpera(KK) {
            return !KK.stacktrace || KK.message.indexOf("\n") > -1 && KK.message.split("\n").length > KK.stacktrace.split("\n").length ? this.parseOpera9(KK) : KK.stack ? this.parseOpera11(KK) : this.parseOpera10(KK)
          },
          parseOpera9(KK) {
            const wK = /Line (\d+).*script (?:in )?(\S+)/i,
              iK = KK.message.split("\n"),
              pK = [];
            for (let aK = 2, AK = iK.length; AK > aK; aK += 2) {
              const KK = wK.exec(iK[aK]);
              KK && pK.push(new Sp({
                fileName: KK[2],
                lineNumber: parseFloat(KK[1])
              }))
            }
            return pK
          },
          parseOpera10(KK) {
            const wK = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              iK = KK.stacktrace.split("\n"),
              pK = [];
            for (let aK = 0, AK = iK.length; AK > aK; aK += 2) {
              const KK = wK.exec(iK[aK]);
              KK && pK.push(new Sp({
                functionName: KK[3] || void 0,
                fileName: KK[2],
                lineNumber: parseFloat(KK[1])
              }))
            }
            return pK
          },
          parseOpera11(KK) {
            return KK.stack.split("\n").filter((function(KK) {
              return !!KK.match(mp) && !KK.match(/^Error created at/)
            }), this).map((function(KK) {
              const wK = KK.split("@"),
                iK = this.extractLocation(wK.pop());
              return new Sp({
                functionName: (wK.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: iK[0],
                lineNumber: iK[1],
                columnNumber: iK[2]
              })
            }), this)
          }
        };

      function kp(KK) {
        if (!KK || !KK.outerHTML) return "";
        let wK = "";
        for (; KK.parentElement;) {
          let iK = KK.localName;
          if (!iK) break;
          iK = iK.toLowerCase();
          const pK = KK.parentElement,
            aK = [];
          if (pK.children && pK.children.length > 0)
            for (let KK = 0; pK.children.length > KK; KK++) {
              const wK = pK.children[KK];
              wK.localName && wK.localName.toLowerCase && wK.localName.toLowerCase() === iK && aK.push(wK)
            }
          aK.length > 1 && (iK += `:eq(${aK.indexOf(KK)})`), wK = iK + (wK ? ">" + wK : ""), KK = pK
        }
        return wK
      }

      function lp(KK) {
        return Array.isArray(KK)
      }

      function np(KK) {
        return "object" == typeof KK && null !== KK && !lp(KK)
      }

      function Bp(KK, wK) {
        if (0 === wK) return !0;
        const iK = Object.keys(KK);
        for (const pK of iK)
          if (np(KK[pK]) && Bp(KK[pK], wK - 1)) return !0;
        return !1
      }

      function Ka(KK, wK) {
        const iK = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(iK, wK);
        const pK = [],
          aK = [];
        return JSON.stringify(KK, (function(KK, wK) {
          if (pK.length > 0) {
            const iK = pK.indexOf(this);
            ~iK ? pK.splice(iK + 1) : pK.push(this), ~iK ? aK.splice(iK, 1 / 0, KK) : aK.push(KK), ~pK.indexOf(wK) && (wK = pK[0] === wK ? "[Circular ~]" : "[Circular ~." + aK.slice(0, pK.indexOf(wK)).join(".") + "]")
          } else pK.push(wK);
          if (null === wK) return wK;
          if (void 0 === wK) return "undefined";
          if (np(AK = wK) && Object.keys(AK).length > iK.numOfKeysLimit || "function" == typeof AK || np(AK) && Bp(AK, iK.depthOfLimit)) return function(KK) {
            let wK = KK.toString();
            return iK.stringLengthLimit && wK.length > iK.stringLengthLimit && (wK = `${wK.slice(0,iK.stringLengthLimit)}...`), wK
          }(wK);
          var AK;
          if ("bigint" == typeof wK) return wK.toString() + "n";
          if (wK instanceof Event) {
            const KK = {};
            for (const iK in wK) {
              const pK = wK[iK];
              KK[iK] = lp(pK) ? kp(pK.length ? pK[0] : null) : pK
            }
            return KK
          }
          return wK instanceof Node ? wK instanceof HTMLElement ? wK ? wK.outerHTML : "" : wK.nodeName : wK instanceof Error ? wK.stack ? wK.stack + "\nEnd of stack for Error object" : wK.name + ": " + wK.message : wK
        }))
      }
      var wa = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function ia(KK, wK, iK) {
        const pK = iK ? Object.assign({}, wa, iK) : wa,
          aK = pK.logger;
        if (!aK) return () => {};
        let AK;
        AK = "string" == typeof aK ? wK[aK] : aK;
        let XK = 0,
          VK = !1,
          rK = !0;
        const QK = [];
        if (pK.level.includes("error")) {
          const iK = wK => {
            const iK = wK.message;
            KK({
              level: "error",
              trace: Ep.parse(wK.error).map((KK => KK.toString())),
              payload: [Ka(iK, pK.stringifyOptions)]
            })
          };
          wK.addEventListener("error", iK), QK.push((() => {
            wK.removeEventListener("error", iK)
          }));
          const aK = wK => {
            let iK, aK;
            wK.reason instanceof Error ? (iK = wK.reason, aK = [Ka(`Uncaught (in promise) ${iK.name}: ${iK.message}`, pK.stringifyOptions)]) : (iK = new Error, aK = [Ka("Uncaught (in promise)", pK.stringifyOptions), Ka(wK.reason, pK.stringifyOptions)]), KK({
              level: "error",
              trace: Ep.parse(iK).map((KK => KK.toString())),
              payload: aK
            })
          };
          wK.addEventListener("unhandledrejection", aK), QK.push((() => {
            wK.removeEventListener("unhandledrejection", aK)
          }))
        }
        for (const UK of pK.level) QK.push(WK(AK, UK));
        return () => {
          rK = !1, QK.forEach((KK => KK()))
        };

        function WK(wK, iK) {
          return wK[iK] ? function(aK, AK) {
            try {
              if (!(AK in aK)) return () => {};
              const QK = aK[AK],
                WK = {
                  next: QK
                },
                UK = (aK => function() {
                  for (var AK = arguments.length, QK = new Array(AK), WK = 0; WK < AK; WK++) QK[WK] = arguments[WK];
                  if (aK.apply(wK, QK), rK && !("assert" === iK && QK[0] || VK)) {
                    VK = !0;
                    try {
                      const wK = Ep.parse(new Error).map((KK => KK.toString())).splice(1),
                        aK = ("assert" === iK ? QK.slice(1) : QK).map((KK => Ka(KK, pK.stringifyOptions)));
                      XK++, pK.lengthThreshold > XK ? KK({
                        level: iK,
                        trace: wK,
                        payload: aK
                      }) : XK === pK.lengthThreshold && KK({
                        level: "warn",
                        trace: [],
                        payload: [Ka("The number of log records reached the threshold.")]
                      })
                    } catch (KK) {
                      aK.apply(wK, ["rrweb logger error:", KK, ...QK])
                    } finally {
                      VK = !1
                    }
                  }
                })((function() {
                  for (var KK = arguments.length, wK = new Array(KK), iK = 0; iK < KK; iK++) wK[iK] = arguments[iK];
                  return WK.next.apply(this, wK)
                }));
              return "function" == typeof UK && (UK.prototype = UK.prototype || {}, Object.defineProperties(UK, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: QK
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: WK
                }
              })), aK[AK] = UK, () => {
                if (aK[AK] === UK) return void(aK[AK] = WK.next);
                const KK = KK => {
                  var wK;
                  return "function" == typeof KK ? null !== (wK = KK.__rrweb_layer__) && void 0 !== wK ? wK : KK.__posthog_layer__ : void 0
                };
                let wK = aK[AK],
                  iK = KK(wK);
                for (; iK;) {
                  if (iK.next === UK) return void(iK.next = WK.next);
                  wK = iK.next, iK = KK(wK)
                }
              }
            } catch (KK) {
              return () => {}
            }
          }(wK, iK) : () => {}
        }
      }
      const pa = "u" > typeof window ? window : void 0,
        aa = "u" > typeof globalThis ? globalThis : pa,
        Aa = null == aa ? void 0 : aa.document,
        Xa = null == aa ? void 0 : aa.location;
      null != aa && aa.XMLHttpRequest && new aa.XMLHttpRequest;
      const Va = "undefined" != typeof globalThis ? globalThis : pa;
      Va && "undefined" == typeof self && (Va.self = Va), Va && "undefined" == typeof File && (Va.File = function() {});
      const ra = null != pa ? pa : {},
        Qa = Object.prototype,
        Wa = Qa.hasOwnProperty,
        Ua = Qa.toString,
        va = Array.isArray || function(KK) {
          return "[object Array]" === Ua.call(KK)
        },
        sa = KK => "function" == typeof KK,
        ja = KK => KK === Object(KK) && !va(KK),
        ta = KK => void 0 === KK,
        Ra = KK => "[object String]" == Ua.call(KK),
        ca = KK => null === KK,
        Pa = KK => ta(KK) || ca(KK),
        ua = KK => "[object Number]" == Ua.call(KK) && KK == KK,
        Ya = KK => "[object Boolean]" === Ua.call(KK),
        qa = KK => KK instanceof FormData;

      function ga(KK, wK, iK, pK, aK) {
        return wK > iK && (pK.warn("min cannot be greater than max."), wK = iK), ua(KK) ? KK > iK ? (pK.warn(" cannot be  greater than max: " + iK + ". Using max value instead."), iK) : wK > KK ? (pK.warn(" cannot be less than min: " + wK + ". Using min value instead."), wK) : KK : (pK.warn(" must be a number. using max or fallback. max: " + iK + ", fallback: " + aK), ga(null != aK ? aK : iK, wK, iK, pK))
      }
      var Ia = class {
        constructor(KK) {
          this.C = {}, this.I = KK.I, this.R = ga(KK.bucketSize, 0, 100, KK.A), this.$ = ga(KK.refillRate, 0, this.R, KK.A), this.O = ga(KK.refillInterval, 0, 864e5, KK.A)
        }
        F(KK, wK) {
          const iK = Math.floor((wK - KK.lastAccess) / this.O);
          iK > 0 && (KK.tokens = Math.min(KK.tokens + iK * this.$, this.R), KK.lastAccess = KK.lastAccess + iK * this.O)
        }
        consumeRateLimit(KK) {
          var wK;
          const iK = Date.now(),
            pK = String(KK);
          let aK = this.C[pK];
          return aK ? this.F(aK, iK) : (aK = {
            tokens: this.R,
            lastAccess: iK
          }, this.C[pK] = aK), 0 === aK.tokens || (aK.tokens--, 0 === aK.tokens && (null === (wK = this.I) || void 0 === wK || wK.call(this, KK)), 0 === aK.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function La(KK) {
        return KK ? KK.split("#")[0] : KK
      }
      const Ha = "NativeGzipValidationError";
      let ha;
      const Na = KK => {
          throw function(KK, wK) {
            const iK = new Error(wK);
            try {
              Object.defineProperty(iK, "name", {
                value: KK,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (KK) {}
            return iK
          }(Ha, `Native gzip produced invalid output: ${KK}`)
        },
        ba = (Ca = AK((function*(KK, wK) {
          18 > KK.size && Na("too-short");
          const iK = new Uint8Array(yield KK.slice(0, 10).arrayBuffer());
          var pK;
          (2 > (pK = iK).length || 31 !== pK[0] || 139 !== pK[1] || 8 !== iK[2]) && Na("invalid-header");
          const aK = new DataView(yield KK.slice(KK.size - 8).arrayBuffer());
          aK.getUint32(0, !0) !== (KK => {
            const wK = (() => {
              if (ha) return ha;
              ha = [];
              for (let KK = 0; 256 > KK; KK++) {
                let wK = KK;
                for (let KK = 0; 8 > KK; KK++) wK = 1 & wK ? 3988292384 ^ wK >>> 1 : wK >>> 1;
                ha[KK] = wK >>> 0
              }
              return ha
            })();
            let iK = 4294967295;
            for (let pK = 0; KK.length > pK; pK++) iK = wK[255 & (iK ^ KK[pK])] ^ iK >>> 8;
            return (4294967295 ^ iK) >>> 0
          })(wK) && Na("invalid-crc");
          const AK = wK.length >>> 0;
          aK.getUint32(4, !0) !== AK && Na("invalid-size")
        })), function(KK, wK) {
          return Ca.apply(this, arguments)
        });
      var Ca;

      function Da() {
        return Da = AK((function*(KK) {
          let wK = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            iK = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const wK = (new TextEncoder).encode(KK),
              iK = new globalThis.CompressionStream("gzip"),
              aK = iK.writable.getWriter(),
              XK = aK.write(wK).then((() => aK.close())).catch((pK = AK((function*(KK) {
                try {
                  yield aK.abort(KK)
                } catch (KK) {}
                throw KK
              })), function(KK) {
                return pK.apply(this, arguments)
              })),
              VK = new Response(iK.readable).blob(),
              [rK] = yield Promise.all([VK, XK]);
            return yield ba(rK, wK), rK
          } catch (KK) {
            if (null == iK ? void 0 : iK.rethrow) throw KK;
            return wK && console.error("Failed to gzip compress data", KK), null
          }
          var pK
        })), Da.apply(this, arguments)
      }
      const Ja = "0.9.4",
        Ma = {
          DEBUG: !1,
          LIB_VERSION: Ja,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: Ja
        },
        Oa = function(KK) {
          let {
            debugEnabled: wK
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const iK = {
            N(iK) {
              let pK;
              try {
                pK = typeof window > "u" ? void 0 : window
              } catch (KK) {
                return
              }
              for (var aK = arguments.length, AK = new Array(aK > 1 ? aK - 1 : 0), XK = 1; XK < aK; XK++) AK[XK - 1] = arguments[XK];
              pK && (Ma.DEBUG || pK.POSTHOG_DEBUG || wK) && !ta(pK.console) && pK.console && ("__rrweb_original__" in pK.console[iK] ? pK.console[iK].__rrweb_original__ : pK.console[iK])(KK, ...AK)
            },
            debug() {
              for (var KK = arguments.length, wK = new Array(KK), pK = 0; pK < KK; pK++) wK[pK] = arguments[pK];
              iK.N("debug", ...wK)
            },
            info() {
              for (var KK = arguments.length, wK = new Array(KK), pK = 0; pK < KK; pK++) wK[pK] = arguments[pK];
              iK.N("log", ...wK)
            },
            warn() {
              for (var KK = arguments.length, wK = new Array(KK), pK = 0; pK < KK; pK++) wK[pK] = arguments[pK];
              iK.N("warn", ...wK)
            },
            error() {
              for (var KK = arguments.length, wK = new Array(KK), pK = 0; pK < KK; pK++) wK[pK] = arguments[pK];
              iK.N("error", ...wK)
            },
            critical() {
              for (var wK = arguments.length, iK = new Array(wK), pK = 0; pK < wK; pK++) iK[pK] = arguments[pK];
              console.error(KK, ...iK)
            },
            uninitializedWarning(KK) {
              iK.error(`You must initialize PostHog before calling ${KK}`)
            },
            createLogger: (wK, iK) => Oa(`${KK} ${wK}`, iK)
          };
          return iK
        },
        da = Oa("[PostHog.js]"),
        fa = da.createLogger;

      function ea(KK, wK) {
        if (!Pa(KK))
          if (va(KK)) KK.forEach(wK);
          else if (qa(KK)) KK.forEach(((KK, iK) => wK(KK, iK)));
        else
          for (const iK in KK) Wa.call(KK, iK) && wK(KK[iK], iK)
      }

      function oa(KK, wK, iK, pK) {
        const {
          capture: aK = !1,
          passive: AK = !0
        } = null != pK ? pK : {};
        null == KK || KK.addEventListener(wK, iK, {
          capture: aK,
          passive: AK
        })
      }
      const Fa = ["localhost", "127.0.0.1"],
        Za = KK => {
          const wK = null == Aa ? void 0 : Aa.createElement("a");
          return ta(wK) ? null : (wK.href = KK, wK)
        },
        xa = () => {},
        ya = KK => {
          var wK;
          if (sa(KK)) return null !== (wK = KK.__posthog_layer__) && void 0 !== wK ? wK : KK.__rrweb_layer__
        };

      function za(KK, wK, iK) {
        try {
          if (!(wK in KK)) return xa;
          const pK = {
              next: KK[wK]
            },
            aK = iK((function() {
              for (var KK = arguments.length, wK = new Array(KK), iK = 0; iK < KK; iK++) wK[iK] = arguments[iK];
              return pK.next.apply(this, wK)
            }));
          return sa(aK) && (aK.prototype = aK.prototype || {}, Object.defineProperties(aK, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: pK
            }
          })), KK[wK] = aK, () => {
            if (KK[wK] === aK) return void(KK[wK] = pK.next);
            let iK = KK[wK],
              AK = ya(iK);
            for (; AK;) {
              if (AK.next === aK) return void(AK.next = pK.next);
              iK = AK.next, AK = ya(iK)
            }
          }
        } catch (KK) {
          return xa
        }
      }

      function Sa(KK, wK) {
        var iK;
        const pK = function(KK) {
            try {
              return "string" == typeof KK ? new URL(KK).hostname : "url" in KK ? new URL(KK.url).hostname : KK.hostname
            } catch (KK) {
              return null
            }
          }(KK),
          aK = {
            hostname: pK,
            isHostDenied: !1
          };
        if (!(null === (iK = wK.payloadHostDenyList) || void 0 === iK ? void 0 : iK.length) || !(null == pK ? void 0 : pK.trim().length)) return aK;
        for (const AK of wK.payloadHostDenyList)
          if (pK.endsWith(AK)) return {
            hostname: pK,
            isHostDenied: !0
          };
        return aK
      }

      function ma(KK) {
        var wK;
        const iK = null == pa || null === (wK = pa.location) || void 0 === wK ? void 0 : wK.href;
        return ta(iK) ? void 0 : function(KK, wK) {
          var iK;
          const pK = null == KK || null === (iK = KK.config) || void 0 === iK ? void 0 : iK.get_current_url;
          if (!sa(pK)) return wK;
          try {
            const KK = pK(wK);
            return Ra(KK) && KK ? KK : wK
          } catch (KK) {
            return da.error("Error in get_current_url, falling back to window.location.href", KK), wK
          }
        }(KK, iK)
      }
      const Ta = "$stored_person_properties",
        Ga = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        Ea = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        ka = [16, 15, 14, 13],
        la = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        na = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        Ba = /[0-9A-Za-z_]/;

      function KA(KK) {
        let wK = 0,
          iK = !1;
        for (let pK = KK.length - 1; pK >= 0; pK--) {
          let aK = KK.charCodeAt(pK) - 48;
          iK && (aK *= 2, aK > 9 && (aK -= 9)), wK += aK, iK = !iK
        }
        return wK % 10 == 0
      }
      const wA = 1e6;

      function iA(KK) {
        var wK;
        return Math.min(wA, null !== (wK = KK.payloadSizeLimitBytes) && void 0 !== wK ? wK : wA)
      }
      const pA = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: KK => KK,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: wA,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        aA = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        AA = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        XA = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        VA = KK => {
          Pa(KK) || ea(Object.keys(KK), (wK => {
            (KK => {
              const wK = KK.toLowerCase();
              return aA.includes(wK) || XA.some((KK => wK.includes(KK)))
            })(wK) && (KK[wK] = "redacted")
          }))
        },
        rA = ["/s/", "/e/", "/i/"];

      function QA(KK, wK, iK, pK) {
        if (Pa(KK)) return KK;
        let aK = (null == wK ? void 0 : wK["content-length"]) || function(KK) {
          return new Blob([KK]).size
        }(KK);
        return Ra(aK) && (aK = parseInt(aK)), aK > iK ? `[SessionRecording] ${pK} body too large to record (${aK} bytes)` : KK
      }

      function WA(KK, wK) {
        if (Pa(KK)) return KK;
        let iK = KK;
        return function(KK) {
          let wK = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (Pa(KK)) return !1;
          if (Ra(KK)) {
            if (KK = KK.trim(), wK ? Ga.test((KK || "").replace(/[- ]/g, "")) : function(KK) {
                let wK;
                for (Ea.lastIndex = 0; wK = Ea.exec(KK);) {
                  const KK = wK[2];
                  if (!KK) continue;
                  const iK = KK.replace(/[- ]/g, "");
                  for (let wK = 0; iK.length > wK; wK++)
                    for (const KK of ka) {
                      const pK = wK + KK;
                      if (iK.length >= pK) {
                        const KK = iK.slice(wK, pK);
                        if (Ga.test(KK) && KA(KK)) return !0
                      }
                    }
                }
                return !1
              }(KK)) return !1;
            if (wK ? la.test(KK) : function(KK) {
                let wK;
                for (na.lastIndex = 0; wK = na.exec(KK);) {
                  const KK = wK[1],
                    iK = wK[3];
                  if (!(KK && iK && Ba.test(KK) && Ba.test(iK))) return !0
                }
                return !1
              }(KK)) return !1
          }
          return !0
        }(iK, !1) || (iK = "[SessionRecording] " + wK + " body redacted"), ea(AA, (KK => {
          (null == iK ? void 0 : iK.length) && -1 !== (null == iK ? void 0 : iK.indexOf(KK)) && (iK = "[SessionRecording] " + wK + " body redacted as might contain: " + KK)
        })), iK
      }
      const UA = new WeakSet,
        vA = fa("[Recorder]"),
        sA = KK => "navigation" === KK.entryType,
        jA = KK => "resource" === KK.entryType,
        tA = () => {};

      function RA(KK, wK) {
        var iK;
        return sA(wK) && "complete" === (null === (iK = KK.document) || void 0 === iK ? void 0 : iK.readyState) && wK.loadEventEnd > 0
      }

      function cA(KK, wK) {
        return wK.recordInitialRequests ? KK.performance.getEntries().filter((iK => RA(KK, iK) || jA(iK) && wK.initiatorTypes.includes(iK.initiatorType))) : wK.performanceEntryTypeToObserve.includes("navigation") ? function(KK) {
          var wK;
          return "complete" !== (null === (wK = KK.document) || void 0 === wK ? void 0 : wK.readyState) ? [] : KK.performance.getEntriesByType("navigation").filter((wK => RA(KK, wK)))
        }(KK) : []
      }

      function PA(KK, wK) {
        return !!wK && (Ya(wK) || wK[KK])
      }

      function uA(KK) {
        if ("undefined" == typeof Request) return !1;
        if (KK instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(KK)
        } catch (KK) {
          return !1
        }
      }
      const YA = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function qA(KK) {
        let {
          type: wK,
          recordBody: iK,
          headers: pK,
          url: aK
        } = KK;

        function AK(KK) {
          const wK = Object.keys(pK).find((KK => "content-type" === KK.toLowerCase())),
            iK = wK && pK[wK];
          return KK.some((KK => null == iK ? void 0 : iK.toLowerCase().includes(KK)))
        }
        if (!iK) return !1;
        if (function KK(wK) {
            try {
              return "string" == typeof wK ? wK.startsWith("blob:") : wK instanceof URL ? "blob:" === wK.protocol : !!uA(wK) && KK(wK.url)
            } catch (KK) {
              return !1
            }
          }(aK)) return !1;
        if (AK(YA)) return !1;
        if (Ya(iK)) return !0;
        if (va(iK)) return AK(iK);
        const XK = iK[wK];
        return Ya(XK) ? XK : AK(XK)
      }

      function gA(KK, wK, iK, pK, aK) {
        return IA.apply(this, arguments)
      }

      function IA() {
        return IA = AK((function*(KK, wK, iK, pK, aK) {
          let AK = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (AK > 10) return vA.warn("Failed to get performance entry for request", {
            url: iK,
            initiatorType: wK
          }), null;
          const XK = function(KK, wK) {
            for (let iK = KK.length - 1; iK >= 0; iK -= 1)
              if (wK(KK[iK])) return KK[iK]
          }(KK.performance.getEntriesByName(iK), (KK => jA(KK) && KK.initiatorType === wK && (ta(pK) || KK.startTime >= pK) && (ta(aK) || aK >= KK.startTime)));
          return XK || (yield new Promise((KK => setTimeout(KK, 50 * AK))), gA(KK, wK, iK, pK, aK, AK + 1))
        })), IA.apply(this, arguments)
      }

      function LA(KK) {
        let {
          body: wK,
          options: iK,
          url: pK
        } = KK;
        if (Pa(wK)) return null;
        const {
          hostname: aK,
          isHostDenied: AK
        } = Sa(pK, iK);
        if (AK) return aK + " is in deny list";
        if (Ra(wK)) return wK;
        if ((KK => "u" > typeof Document && KK instanceof Document)(wK)) return wK.textContent;
        if (qa(wK)) return function(KK) {
          let wK, iK, pK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const aK = [];
          return ea(KK, (function(KK, pK) {
            ta(KK) || ta(pK) || "undefined" === pK || (wK = encodeURIComponent((KK => KK instanceof File)(KK) ? KK.name : KK.toString()), iK = encodeURIComponent(pK), aK[aK.length] = iK + "=" + wK)
          })), aK.join(pK)
        }(wK);
        if (ja(wK)) try {
          return JSON.stringify(wK)
        } catch (wK) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(wK)
      }

      function HA(KK, wK) {
        let {
          entry: iK,
          method: aK,
          status: AK,
          networkRequest: XK,
          isInitial: VK,
          start: rK,
          end: QK,
          url: WK,
          initiatorType: UK
        } = wK;
        rK = iK ? iK.startTime : rK, QK = iK ? iK.responseEnd : QK;
        const vK = Math.floor(Date.now() - KK.performance.now()),
          sK = Math.floor(vK + (rK || 0)),
          jK = [pK(pK({}, iK ? JSON.parse(JSON.stringify(iK.toJSON())) : {
            name: WK
          }), {}, {
            startTime: ta(rK) ? void 0 : Math.round(rK),
            endTime: ta(QK) ? void 0 : Math.round(QK),
            timeOrigin: vK,
            timestamp: sK,
            method: aK,
            initiatorType: UK || (iK ? iK.initiatorType : void 0),
            status: AK,
            requestHeaders: XK.requestHeaders,
            requestBody: XK.requestBody,
            responseHeaders: XK.responseHeaders,
            responseBody: XK.responseBody,
            isInitial: VK
          })];
        if ((KK => !ca(KK) && ("navigation" === KK.entryType || "resource" === KK.entryType))(iK))
          for (const pK of iK.serverTiming || []) jK.push({
            timeOrigin: vK,
            timestamp: sK,
            startTime: Math.round(iK.startTime),
            name: pK.name,
            duration: pK.duration,
            entryType: "serverTiming"
          });
        return jK
      }
      const hA = ["video/", "audio/"];

      function NA(KK) {
        return ja(KK) && sa(KK.getReader) && sa(KK.tee)
      }
      const bA = "[SessionReplay] Timeout while trying to read body",
        CA = "[SessionReplay] Failed to read body";

      function DA(KK) {
        return `${CA}: ${KK}`
      }

      function JA(KK) {
        return `[SessionReplay] Body too large to record (> ${KK} bytes)`
      }

      function MA(KK, wK) {
        if (!wK.streamNetworkBody) return function(KK) {
          return new Promise((wK => {
            const iK = setTimeout((() => wK(bA)), 500);
            try {
              KK.clone().text().then((KK => wK(KK)), (KK => wK(DA(KK)))).finally((() => clearTimeout(iK)))
            } catch (KK) {
              clearTimeout(iK), wK(CA)
            }
          }))
        }(KK);
        const iK = iA(wK);
        return function(KK, wK) {
          try {
            var iK, pK;
            const aK = null === (iK = KK.headers) || void 0 === iK || null === (pK = iK.get) || void 0 === pK ? void 0 : pK.call(iK, "content-length");
            if (!aK) return !1;
            const AK = parseInt(aK, 10);
            return Number.isFinite(AK) && AK > wK
          } catch (KK) {
            return !1
          }
        }(KK, iK) ? Promise.resolve(JA(iK)) : function(KK, wK) {
          return new Promise((iK => {
            let pK, aK = !1;

            function AK() {
              try {
                null == pK || pK.cancel().catch((() => {}))
              } catch (KK) {}
            }

            function XK(KK) {
              aK || (aK = !0, clearTimeout(VK), AK(), iK(KK))
            }
            const VK = setTimeout((() => XK(bA)), 500);
            let rK;
            try {
              rK = KK.clone()
            } catch (KK) {
              return void XK(CA)
            }
            const QK = rK.body;
            if (!NA(QK) || "undefined" == typeof TextDecoder) {
              try {
                rK.text().then((KK => XK(KK)), (KK => XK(DA(KK))))
              } catch (KK) {
                XK(CA)
              }
              return
            }
            try {
              pK = QK.getReader()
            } catch (KK) {
              return void XK(CA)
            }
            const WK = [];
            let UK = 0;
            ! function KK() {
              pK.read().then((iK => {
                let {
                  done: pK,
                  value: VK
                } = iK;
                if (aK) AK();
                else if (pK) XK((new TextDecoder).decode(function(KK, wK) {
                  const iK = new Uint8Array(wK);
                  let pK = 0;
                  for (const aK of KK) iK.set(aK, pK), pK += aK.byteLength;
                  return iK
                }(WK, UK)));
                else {
                  if (VK) {
                    if (UK + VK.byteLength > wK) return void XK(JA(wK));
                    UK += VK.byteLength, WK.push(VK)
                  }
                  KK()
                }
              }), (KK => XK(DA(KK))))
            }()
          }))
        }(KK, iK)
      }

      function OA(KK) {
        return dA.apply(this, arguments)
      }

      function dA() {
        return (dA = AK((function*(KK) {
          let {
            r: wK,
            options: iK,
            url: pK
          } = KK;
          const {
            hostname: aK,
            isHostDenied: AK
          } = Sa(pK, iK);
          return AK ? Promise.resolve(aK + " is in deny list") : MA(wK, iK)
        }))).apply(this, arguments)
      }

      function fA(KK) {
        return eA.apply(this, arguments)
      }

      function eA() {
        return (eA = AK((function*(KK) {
          let {
            r: wK,
            options: iK,
            url: pK
          } = KK;
          const aK = function(KK) {
            let {
              r: wK,
              options: iK,
              url: pK
            } = KK;
            var aK;
            if ("chunked" === wK.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const AK = null === (aK = wK.headers.get("Content-Type")) || void 0 === aK ? void 0 : aK.toLowerCase(),
              XK = hA.some((KK => null == AK ? void 0 : AK.startsWith(KK)));
            if (AK && XK) return `Content-Type ${AK} is not supported`;
            const {
              hostname: VK,
              isHostDenied: rK
            } = Sa(pK, iK);
            return rK ? VK + " is in deny list" : null
          }({
            r: wK,
            options: iK,
            url: pK
          });
          return ca(aK) ? MA(wK, iK) : Promise.resolve(aK)
        }))).apply(this, arguments)
      }
      let oA = null;

      function FA(KK, wK, iK) {
        if (!("performance" in wK)) return () => {};
        if (oA) return vA.warn("Network observer already initialised, doing nothing"), () => {};
        const aK = iK ? Object.assign({}, pA, iK) : pA;
        let XK = !0,
          VK = !1;
        const rK = wK => {
            if (!XK) return;
            const iK = [];
            let AK = !1;
            wK.requests.forEach((KK => {
              const wK = "serverTiming" === KK.entryType;
              if (wK && AK) return;
              let pK;
              try {
                pK = aK.maskRequestFn(KK)
              } catch (KK) {
                return VK || (VK = !0, vA.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(wK || (AK = !0))
              }
              wK || (AK = !pK || (KK => !!KK && UA.has(KK))(pK)), pK && iK.push(pK)
            })), iK.length > 0 && KK(pK(pK({}, wK), {}, {
              requests: iK
            }))
          },
          QK = function(KK, wK, iK) {
            try {
              KK({
                requests: cA(wK, iK).flatMap((KK => HA(wK, {
                  entry: KK,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (KK) {
              vA.error("Failed to capture initial performance entries for network capture", KK)
            }
            const pK = wK.PerformanceObserver,
              aK = null == pK ? void 0 : pK.supportedEntryTypes;
            if (!pK || !va(aK)) return;
            const AK = aK.filter((KK => iK.performanceEntryTypeToObserve.includes(KK)));
            if (!AK.length) return;
            const XK = new pK((pK => {
              KK({
                requests: pK.getEntries().filter((KK => sA(KK) || jA(KK) && iK.initiatorTypes.includes(KK.initiatorType) && (KK => !iK.recordBody && !iK.recordHeaders || "xmlhttprequest" !== KK.initiatorType && "fetch" !== KK.initiatorType)(KK))).flatMap((KK => HA(wK, {
                  entry: KK,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return XK.observe({
              entryTypes: AK
            }), () => {
              XK.disconnect()
            }
          }(rK, wK, aK),
          WK = aK.recordHeaders || aK.recordBody;
        if (!QK && !WK) return XK = !1, tA;
        let UK = () => {},
          vK = () => {};
        return WK && (UK = function(KK, wK, iK) {
          if (!iK.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const pK = PA("request", iK.recordHeaders),
            aK = PA("response", iK.recordHeaders),
            AK = za(wK.XMLHttpRequest.prototype, "open", (AK => function(XK, VK) {
              let rK = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                QK = arguments.length > 3 ? arguments[3] : void 0,
                WK = arguments.length > 4 ? arguments[4] : void 0;
              const UK = this;
              try {
                const AK = new Request(VK),
                  rK = {};
                let QK, WK;
                const vK = {},
                  sK = UK.setRequestHeader.bind(UK);
                UK.setRequestHeader = (KK, wK) => (vK[KK] = wK, sK(KK, wK)), pK && (rK.requestHeaders = vK);
                const jK = UK.send.bind(UK);
                UK.send = KK => (qA({
                  type: "request",
                  headers: vK,
                  url: VK,
                  recordBody: iK.recordBody
                }) && (rK.requestBody = LA({
                  body: KK,
                  options: iK,
                  url: VK
                })), QK = wK.performance.now(), jK(KK));
                const tK = () => {
                    UK.removeEventListener("readystatechange", RK), UK.removeEventListener("error", tK), UK.removeEventListener("abort", tK), UK.removeEventListener("timeout", tK)
                  },
                  RK = () => {
                    if (UK.readyState !== UK.DONE) return;
                    tK(), WK = wK.performance.now();
                    const pK = {};
                    UK.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((KK => {
                      const wK = KK.split(": "),
                        iK = wK.shift(),
                        aK = wK.join(": ");
                      iK && (pK[iK] = aK)
                    })), aK && (rK.responseHeaders = pK), qA({
                      type: "response",
                      headers: pK,
                      url: VK,
                      recordBody: iK.recordBody
                    }) && (rK.responseBody = LA({
                      body: UK.response,
                      options: iK,
                      url: VK
                    })), gA(wK, "xmlhttprequest", AK.url, QK, WK).then((iK => {
                      KK({
                        requests: HA(wK, {
                          entry: iK,
                          method: XK,
                          status: null == UK ? void 0 : UK.status,
                          networkRequest: rK,
                          start: QK,
                          end: WK,
                          url: VK.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                UK.addEventListener("readystatechange", RK), UK.addEventListener("error", tK), UK.addEventListener("abort", tK), UK.addEventListener("timeout", tK)
              } catch (KK) {
                vA.error("Failed to instrument XHR for network capture", KK)
              }
              AK.call(UK, XK, VK.toString(), rK, QK, WK)
            }));
          return () => {
            AK()
          }
        }(rK, wK, aK), vK = !0 === aK.captureFetchSynchronously ? function(KK, wK, iK) {
          if (!iK.initiatorTypes.includes("fetch")) return () => {};
          const pK = PA("request", iK.recordHeaders),
            aK = PA("response", iK.recordHeaders),
            XK = za(wK, "fetch", (XK => function(VK, rK) {
              let QK;
              try {
                QK = new Request(VK, rK)
              } catch (KK) {
                vA.error("Failed to instrument fetch for network capture", KK);
                try {
                  return Promise.resolve(XK(VK, rK))
                } catch (KK) {
                  return new Promise(((iK, pK) => pK(KK)))
                }
              }
              const WK = {};
              let UK, vK;
              const sK = AK((function*() {
                  try {
                    const KK = {};
                    QK.headers.forEach(((wK, iK) => {
                      KK[iK] = wK
                    })), pK && (WK.requestHeaders = KK), !NA(null == rK ? void 0 : rK.body) && qA({
                      type: "request",
                      headers: KK,
                      url: VK,
                      recordBody: iK.recordBody
                    }) && (WK.requestBody = yield OA({
                      r: QK,
                      options: iK,
                      url: VK
                    }))
                  } catch (KK) {
                    vA.error("Failed to record fetch request for network capture", KK)
                  }
                }))(),
                jK = (tK = AK((function*(KK) {
                  try {
                    const wK = {};
                    KK.headers.forEach(((KK, iK) => {
                      wK[iK] = KK
                    })), aK && (WK.responseHeaders = wK), qA({
                      type: "response",
                      headers: wK,
                      url: VK,
                      recordBody: iK.recordBody
                    }) && (WK.responseBody = yield fA({
                      r: KK,
                      options: iK,
                      url: VK
                    }))
                  } catch (KK) {
                    vA.error("Failed to record fetch response for network capture", KK)
                  }
                })), function(KK) {
                  return tK.apply(this, arguments)
                });
              var tK;
              try {
                UK = wK.performance.now()
              } catch (KK) {}
              let RK;
              try {
                RK = uA(VK) ? XK(QK) : XK(VK, rK)
              } catch (KK) {
                RK = new Promise(((iK, pK) => pK(KK)))
              }
              const cK = Promise.resolve(RK).then((KK => {
                try {
                  vK = wK.performance.now()
                } catch (KK) {}
                return {
                  status: "fulfilled",
                  response: KK
                }
              }), (KK => ({
                status: "rejected",
                error: KK
              })));
              return AK((function*() {
                let iK;
                try {
                  yield sK;
                  const KK = yield cK;
                  if ("rejected" === KK.status) throw KK.error;
                  return iK = KK.response, yield jK(iK), iK
                } finally {
                  (pK = iK, gA(wK, "fetch", QK.url, UK, vK).then((iK => {
                    KK({
                      requests: HA(wK, {
                        entry: iK,
                        method: QK.method,
                        status: null == pK ? void 0 : pK.status,
                        networkRequest: WK,
                        start: UK,
                        end: vK,
                        url: QK.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var pK
              }))()
            }));
          return () => {
            XK()
          }
        }(rK, wK, aK) : function(KK, wK, iK) {
          if (!iK.initiatorTypes.includes("fetch")) return () => {};
          const pK = PA("request", iK.recordHeaders),
            aK = PA("response", iK.recordHeaders),
            XK = za(wK, "fetch", (XK => function() {
              var VK = AK((function*(AK, VK) {
                let rK, QK;
                try {
                  rK = new Request(AK, VK)
                } catch (KK) {
                  return vA.error("Failed to instrument fetch for network capture", KK), XK(AK, VK)
                }
                const WK = {};
                let UK, vK;
                try {
                  try {
                    const KK = {};
                    rK.headers.forEach(((wK, iK) => {
                      KK[iK] = wK
                    })), pK && (WK.requestHeaders = KK), !NA(null == VK ? void 0 : VK.body) && qA({
                      type: "request",
                      headers: KK,
                      url: AK,
                      recordBody: iK.recordBody
                    }) && (WK.requestBody = yield OA({
                      r: rK,
                      options: iK,
                      url: AK
                    }))
                  } catch (KK) {
                    vA.error("Failed to record fetch request for network capture", KK)
                  }
                  UK = wK.performance.now(), QK = uA(AK) ? yield XK(rK): yield XK(AK, VK), vK = wK.performance.now();
                  try {
                    const KK = {};
                    QK.headers.forEach(((wK, iK) => {
                      KK[iK] = wK
                    })), aK && (WK.responseHeaders = KK), qA({
                      type: "response",
                      headers: KK,
                      url: AK,
                      recordBody: iK.recordBody
                    }) && (WK.responseBody = yield fA({
                      r: QK,
                      options: iK,
                      url: AK
                    }))
                  } catch (KK) {
                    vA.error("Failed to record fetch response for network capture", KK)
                  }
                  return QK
                } finally {
                  gA(wK, "fetch", rK.url, UK, vK).then((iK => {
                    KK({
                      requests: HA(wK, {
                        entry: iK,
                        method: rK.method,
                        status: null == QK ? void 0 : QK.status,
                        networkRequest: WK,
                        start: UK,
                        end: vK,
                        url: rK.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(KK, wK) {
                return VK.apply(this, arguments)
              }
            }()));
          return () => {
            XK()
          }
        }(rK, wK, aK)), oA = () => {
          XK = !1, null == QK || QK(), UK(), vK(), oA = null
        }, oA
      }
      const ZA = "$replay_override_sampling",
        xA = "$replay_override_linked_flag",
        yA = "$replay_override_url_trigger",
        zA = "$replay_override_event_trigger",
        SA = "$session_is_sampled",
        mA = "$session_recording_url_trigger_activated_session",
        TA = "$session_recording_event_trigger_activated_session",
        GA = "$posthog_sr_group_event_trigger_",
        EA = "$posthog_sr_group_url_trigger_",
        kA = "$sess_rec_flush_size",
        lA = "$sdk_debug_replay_event_trigger_status",
        nA = "$sdk_debug_replay_linked_flag_trigger_status",
        BA = "$sdk_debug_replay_matched_recording_trigger_groups",
        KX = "$sdk_debug_replay_pending_trigger_conditions",
        wX = "$sdk_debug_replay_remote_trigger_matching_config",
        iX = "$sdk_debug_replay_trigger_groups_count",
        pX = "$sdk_debug_replay_url_trigger_status",
        aX = "$sdk_debug_rrweb_attached",
        AX = "$sdk_debug_rrweb_start_attempted",
        XX = "$session_recording_start_reason",
        VX = "disabled",
        rX = "sampled",
        QX = "active",
        WX = "buffering",
        UX = "paused",
        vX = "rrweb_error",
        sX = "trigger_activated",
        jX = "trigger_pending",
        tX = "trigger_disabled";

      function RX(KK, wK, iK, pK, aK, AK) {
        return 0 === wK ? tX : (null == KK ? void 0 : KK.get_property(iK ? pK + iK : aK)) === AK ? sX : jX
      }

      function cX(KK, wK, iK) {
        return wK.some((wK => {
          var pK;
          return "regex" === wK.matching && (null !== (pK = null == iK ? void 0 : iK.get(wK.url)) && void 0 !== pK ? pK : new RegExp(wK.url)).test(KK)
        }))
      }

      function PX(KK) {
        return KK.includes("trigger_activated") ? sX : KK.includes("trigger_pending") ? jX : tX
      }

      function uX(KK) {
        const wK = new Set(KK);
        switch (wK.delete(tX), wK.size) {
          case 0:
            return tX;
          case 1:
            return Array.from(wK)[0];
          default:
            return jX
        }
      }
      var YX = class {
          constructor(KK) {
            this.q = KK
          }
          triggerStatus(KK) {
            return PX(this.q.map((wK => wK.triggerStatus(KK))))
          }
          triggerStatusNoSideEffects(KK) {
            return PX(this.q.map((wK => wK.triggerStatusNoSideEffects(KK))))
          }
          stop() {
            this.q.forEach((KK => KK.stop()))
          }
        },
        qX = class {
          constructor(KK) {
            this.q = KK
          }
          triggerStatus(KK) {
            return uX(this.q.map((wK => wK.triggerStatus(KK))))
          }
          triggerStatusNoSideEffects(KK) {
            return uX(this.q.map((wK => wK.triggerStatusNoSideEffects(KK))))
          }
          stop() {
            this.q.forEach((KK => KK.stop()))
          }
        },
        gX = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return sX
          }
          stop() {}
        };
      const IX = KK => "sessionRecording" in KK;
      var LX = class {
          constructor(KK, wK) {
            this._instance = KK, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = wK
          }
          onConfig(KK) {
            var wK, iK;
            this.j = (IX(KK) ? ja(KK.sessionRecording) ? null === (wK = KK.sessionRecording) || void 0 === wK ? void 0 : wK.urlTriggers : [] : null == KK ? void 0 : KK.urlTriggers) || [], this.B = (IX(KK) ? ja(KK.sessionRecording) ? null === (iK = KK.sessionRecording) || void 0 === iK ? void 0 : iK.urlBlocklist : [] : null == KK ? void 0 : KK.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const KK of this.j)
              if ("regex" === KK.matching && !this.H.has(KK.url)) try {
                this.H.set(KK.url, new RegExp(KK.url))
              } catch (wK) {
                da.error("Invalid URL trigger regex pattern:", KK.url, wK)
              }
            for (const KK of this.B)
              if ("regex" === KK.matching && !this.U.has(KK.url)) try {
                this.U.set(KK.url, new RegExp(KK.url))
              } catch (wK) {
                da.error("Invalid URL blocklist regex pattern:", KK.url, wK)
              }
          }
          onRemoteConfig(KK) {
            this.onConfig(KK)
          }
          Z(KK) {
            return RX(this._instance, this.j.length, this.V, EA, mA, KK)
          }
          triggerStatus(KK) {
            const wK = this.triggerStatusNoSideEffects(KK);
            return this._instance.register_for_session({
              [pX]: wK
            }), wK
          }
          triggerStatusNoSideEffects(KK) {
            return this.Z(KK)
          }
          isCurrentUrlBlocked() {
            const KK = ma(this._instance);
            if (!KK) return !1;
            try {
              return cX(KK, this.B, this.U)
            } catch (KK) {
              return !0
            }
          }
          checkUrlBlocklist(KK, wK) {
            const iK = ma(this._instance);
            if (!iK) return;
            if (iK === this.W) return;
            this.W = iK;
            const pK = this.urlBlocked,
              aK = cX(iK, this.B, this.U);
            pK && aK || (aK && !pK ? KK() : !aK && pK && wK())
          }
          checkUrlTriggerConditions(KK, wK, iK, pK) {
            const aK = ma(this._instance);
            if (!aK) return;
            if (aK === this.W) return;
            this.W = aK;
            const AK = this.urlBlocked,
              XK = cX(aK, this.B, this.U);
            XK && !AK ? KK() : !XK && AK && wK();
            const VK = this.Z(pK) === sX,
              rK = cX(aK, this.j, this.H);
            !VK && rK && iK("url", aK)
          }
          stop() {
            this.W = ""
          }
        },
        HX = class {
          constructor(KK) {
            this._instance = KK, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const KK = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [nA]: KK
            }), KK
          }
          triggerStatusNoSideEffects() {
            let KK = jX;
            return Pa(this.linkedFlag) && (KK = tX), this.linkedFlagSeen && (KK = sX), KK
          }
          onConfig(KK, wK) {
            var iK;
            if (this.linkedFlag = (IX(KK) ? ja(KK.sessionRecording) ? null === (iK = KK.sessionRecording) || void 0 === iK ? void 0 : iK.linkedFlag : null : null == KK ? void 0 : KK.linkedFlag) || null, !Pa(this.linkedFlag) && !this.linkedFlagSeen) {
              const KK = Ra(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                iK = Ra(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((pK, aK) => {
                let AK = !1;
                if (ja(aK) && KK in aK) {
                  const wK = aK[KK];
                  AK = Ya(wK) ? !0 === wK : iK ? wK === iK : !!wK
                }
                const XK = AK && !this.linkedFlagSeen;
                this.linkedFlagSeen = AK, XK && wK(KK, iK)
              }))
            }
          }
          onRemoteConfig(KK, wK) {
            this.onConfig(KK, wK)
          }
          stop() {
            this.J()
          }
        },
        hX = class {
          constructor(KK, wK) {
            this._instance = KK, this.K = [], this.V = wK
          }
          onConfig(KK) {
            var wK;
            this.K = (IX(KK) ? ja(KK.sessionRecording) ? null === (wK = KK.sessionRecording) || void 0 === wK ? void 0 : wK.eventTriggers : [] : null == KK ? void 0 : KK.eventTriggers) || []
          }
          onRemoteConfig(KK) {
            this.onConfig(KK)
          }
          X(KK) {
            return RX(this._instance, this.K.length, this.V, GA, TA, KK)
          }
          triggerStatus(KK) {
            const wK = this.triggerStatusNoSideEffects(KK);
            return this._instance.register_for_session({
              [lA]: wK
            }), wK
          }
          triggerStatusNoSideEffects(KK) {
            return this.X(KK)
          }
          checkEventTriggerConditions(KK, wK, iK) {
            if (0 === this.K.length) return;
            const pK = this.X(iK) === sX,
              aK = this.K.includes(KK);
            !pK && aK && wK("event", KK)
          }
          stop() {}
        },
        NX = class {
          constructor(KK, wK, iK) {
            if (this._instance = KK, this.group = wK, this.Y = new LX(KK, wK.id), this.tt = new hX(KK, wK.id), this.et = new HX(KK), wK.conditions.events && wK.conditions.events.length > 0 || wK.conditions.urls && wK.conditions.urls.length > 0 || wK.conditions.flag) {
              const KK = (wK.conditions.events || []).map((KK => KK.name)),
                pK = {
                  urlTriggers: wK.conditions.urls || [],
                  eventTriggers: KK,
                  linkedFlag: wK.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(pK), this.tt.onConfig(pK), this.et.onConfig(pK, iK);
              const aK = [this.tt, this.Y, this.et];
              this.nt = "any" === wK.conditions.matchType ? new YX(aK) : new qX(aK)
            } else this.nt = new gX
          }
          triggerStatus(KK) {
            return this.nt.triggerStatus(KK)
          }
          triggerStatusNoSideEffects(KK) {
            return this.nt.triggerStatusNoSideEffects(KK)
          }
          getPendingTriggerConditions(KK) {
            return "trigger_pending" !== this.triggerStatusNoSideEffects(KK) ? [] : [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(KK)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(KK)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((KK => {
              let {
                status: wK
              } = KK;
              return wK === jX
            })).map((KK => {
              let {
                label: wK
              } = KK;
              return wK
            }))
          }
          checkEventTriggerConditions(KK, wK, iK) {
            this.tt.checkEventTriggerConditions(KK, wK, iK)
          }
          checkUrlTriggerConditions(KK, wK, iK, pK) {
            this.Y.checkUrlTriggerConditions(KK, wK, iK, pK)
          }
          activateTrigger(KK, wK) {
            var iK;
            const pK = "url" === KK ? EA + this.group.id : GA + this.group.id;
            null === (iK = this._instance.persistence) || void 0 === iK || iK.register({
              [pK]: wK
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function bX(KK) {
        if (KK.rrwebError) return vX;
        if (!KK.receivedFlags) return WX;
        if (!KK.isRecordingEnabled) return VX;
        if (KK.urlTriggerMatching.urlBlocked) return UX;
        const wK = !0 === KK.isSampled,
          iK = new YX([KK.eventTriggerMatching, KK.urlTriggerMatching, KK.linkedFlagMatching]).triggerStatus(KK.sessionId);
        return wK ? rX : "trigger_activated" === iK ? QX : "trigger_pending" === iK ? WX : !1 === KK.isSampled ? VX : QX
      }

      function CX(KK) {
        if (KK.rrwebError) return vX;
        if (!KK.receivedFlags) return WX;
        if (!KK.isRecordingEnabled) return VX;
        if (KK.urlTriggerMatching.urlBlocked) return UX;
        const wK = new qX([KK.eventTriggerMatching, KK.urlTriggerMatching, KK.linkedFlagMatching]).triggerStatus(KK.sessionId),
          iK = wK !== tX,
          pK = Ya(KK.isSampled);
        return iK && "trigger_pending" === wK ? WX : iK && "trigger_disabled" === wK || pK && !KK.isSampled ? VX : !0 === KK.isSampled ? rX : QX
      }

      function DX() {
        const KK = [];
        return function(wK, iK) {
          if (ja(iK) || va(iK)) {
            for (; KK.length > 0 && KK[KK.length - 1] !== this;) KK.pop();
            return KK.includes(iK) ? "[Circular]" : (KK.push(iK), iK)
          }
          return iK
        }
      }

      function JX(KK) {
        try {
          const wK = JSON.stringify(KK, DX());
          return wK ? new Blob([wK]).size : 0
        } catch (KK) {
          return -1
        }
      }

      function MX(KK) {
        if (ca(KK)) return 4;
        if (ta(KK)) return 0;
        switch (typeof KK) {
          case "string":
            return KK.length + 2;
          case "number":
            return String(KK).length;
          case "boolean":
            return KK ? 4 : 5;
          case "object": {
            if (va(KK)) {
              let wK = 2;
              for (let iK = 0; KK.length > iK; iK++) {
                iK > 0 && (wK += 1);
                const pK = KK[iK];
                wK += ta(pK) || ca(pK) ? 4 : MX(pK)
              }
              return wK
            }
            const wK = KK;
            let iK = 2,
              pK = !0;
            for (const KK in wK) {
              if (!{}.hasOwnProperty.call(wK, KK)) continue;
              const aK = wK[KK];
              ta(aK) || (pK || (iK += 1), pK = !1, iK += KK.length + 3 + MX(aK))
            }
            return iK
          }
          default:
            return 0
        }
      }

      function OX(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (KK.size >= wK && KK.data.length > 1) {
          const wK = Math.floor(KK.data.length / 2),
            iK = KK.sizes.slice(0, wK),
            pK = KK.sizes.slice(wK);
          return [OX({
            size: iK.reduce(((KK, wK) => KK + wK), 0),
            data: KK.data.slice(0, wK),
            sizes: iK,
            sessionId: KK.sessionId,
            windowId: KK.windowId
          }), OX({
            size: pK.reduce(((KK, wK) => KK + wK), 0),
            data: KK.data.slice(wK),
            sizes: pK,
            sessionId: KK.sessionId,
            windowId: KK.windowId
          })].flatMap((KK => KK))
        }
        return [KK]
      }
      var dX = Uint8Array,
        fX = Uint16Array,
        eX = Uint32Array,
        oX = new dX([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        FX = new dX([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        ZX = new dX([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        xX = function(KK, wK) {
          for (var iK = new fX(31), pK = 0; 31 > pK; ++pK) iK[pK] = wK += 1 << KK[pK - 1];
          var aK = new eX(iK[30]);
          for (pK = 1; 30 > pK; ++pK)
            for (var AK = iK[pK]; iK[pK + 1] > AK; ++AK) aK[AK] = AK - iK[pK] << 5 | pK;
          return [iK, aK]
        },
        yX = xX(oX, 2),
        zX = yX[1];
      yX[0][28] = 258, zX[258] = 28;
      for (var SX = xX(FX, 0)[1], mX = new fX(32768), TX = 0; 32768 > TX; ++TX) {
        var GX = (43690 & TX) >>> 1 | (21845 & TX) << 1;
        mX[TX] = ((65280 & (GX = (61680 & (GX = (52428 & GX) >>> 2 | (13107 & GX) << 2)) >>> 4 | (3855 & GX) << 4)) >>> 8 | (255 & GX) << 8) >>> 1
      }
      var EX = function(KK, wK, iK) {
          for (var pK = KK.length, aK = 0, AK = new fX(wK); pK > aK; ++aK) ++AK[KK[aK] - 1];
          var XK, VK = new fX(wK);
          for (aK = 0; wK > aK; ++aK) VK[aK] = VK[aK - 1] + AK[aK - 1] << 1;
          if (iK) {
            XK = new fX(1 << wK);
            var rK = 15 - wK;
            for (aK = 0; pK > aK; ++aK)
              if (KK[aK])
                for (var QK = aK << 4 | KK[aK], WK = wK - KK[aK], UK = VK[KK[aK] - 1]++ << WK, vK = UK | (1 << WK) - 1; vK >= UK; ++UK) XK[mX[UK] >>> rK] = QK
          } else
            for (XK = new fX(pK), aK = 0; pK > aK; ++aK) XK[aK] = mX[VK[KK[aK] - 1]++] >>> 15 - KK[aK];
          return XK
        },
        kX = new dX(288);
      for (TX = 0; 144 > TX; ++TX) kX[TX] = 8;
      for (TX = 144; 256 > TX; ++TX) kX[TX] = 9;
      for (TX = 256; 280 > TX; ++TX) kX[TX] = 7;
      for (TX = 280; 288 > TX; ++TX) kX[TX] = 8;
      var lX = new dX(32);
      for (TX = 0; 32 > TX; ++TX) lX[TX] = 5;
      var nX = EX(kX, 9, 0),
        BX = EX(lX, 5, 0),
        KV = function(KK) {
          return (KK / 8 | 0) + (7 & KK && 1)
        },
        wV = function(KK, wK, iK) {
          (null == wK || 0 > wK) && (wK = 0), (null == iK || iK > KK.length) && (iK = KK.length);
          var pK = new(KK instanceof fX ? fX : KK instanceof eX ? eX : dX)(iK - wK);
          return pK.set(KK.subarray(wK, iK)), pK
        },
        iV = function(KK, wK, iK) {
          var pK = wK / 8 | 0;
          KK[pK] |= iK <<= 7 & wK, KK[pK + 1] |= iK >>> 8
        },
        pV = function(KK, wK, iK) {
          var pK = wK / 8 | 0;
          KK[pK] |= iK <<= 7 & wK, KK[pK + 1] |= iK >>> 8, KK[pK + 2] |= iK >>> 16
        },
        aV = function(KK, wK) {
          for (var iK = [], pK = 0; KK.length > pK; ++pK) KK[pK] && iK.push({
            s: pK,
            f: KK[pK]
          });
          var aK = iK.length,
            AK = iK.slice();
          if (!aK) return [new dX(0), 0];
          if (1 == aK) {
            var XK = new dX(iK[0].s + 1);
            return XK[iK[0].s] = 1, [XK, 1]
          }
          iK.sort((function(KK, wK) {
            return KK.f - wK.f
          })), iK.push({
            s: -1,
            f: 25001
          });
          var VK = iK[0],
            rK = iK[1],
            QK = 0,
            WK = 1,
            UK = 2;
          for (iK[0] = {
              s: -1,
              f: VK.f + rK.f,
              l: VK,
              r: rK
            }; WK != aK - 1;) VK = iK[iK[UK].f > iK[QK].f ? QK++ : UK++], rK = iK[QK != WK && iK[UK].f > iK[QK].f ? QK++ : UK++], iK[WK++] = {
            s: -1,
            f: VK.f + rK.f,
            l: VK,
            r: rK
          };
          var vK = AK[0].s;
          for (pK = 1; aK > pK; ++pK) AK[pK].s > vK && (vK = AK[pK].s);
          var sK = new fX(vK + 1),
            jK = AV(iK[WK - 1], sK, 0);
          if (jK > wK) {
            pK = 0;
            var tK = 0,
              RK = jK - wK,
              cK = 1 << RK;
            for (AK.sort((function(KK, wK) {
                return sK[wK.s] - sK[KK.s] || KK.f - wK.f
              })); aK > pK; ++pK) {
              var PK = AK[pK].s;
              if (wK >= sK[PK]) break;
              tK += cK - (1 << jK - sK[PK]), sK[PK] = wK
            }
            for (tK >>>= RK; tK > 0;) {
              var uK = AK[pK].s;
              wK > sK[uK] ? tK -= 1 << wK - sK[uK]++ - 1 : ++pK
            }
            for (; pK >= 0 && tK; --pK) {
              var YK = AK[pK].s;
              sK[YK] == wK && (--sK[YK], ++tK)
            }
            jK = wK
          }
          return [new dX(sK), jK]
        },
        AV = function(KK, wK, iK) {
          return -1 == KK.s ? Math.max(AV(KK.l, wK, iK + 1), AV(KK.r, wK, iK + 1)) : wK[KK.s] = iK
        },
        XV = function(KK) {
          for (var wK = KK.length; wK && !KK[--wK];);
          for (var iK = new fX(++wK), pK = 0, aK = KK[0], AK = 1, XK = function(KK) {
              iK[pK++] = KK
            }, VK = 1; wK >= VK; ++VK)
            if (KK[VK] == aK && VK != wK) ++AK;
            else {
              if (!aK && AK > 2) {
                for (; AK > 138; AK -= 138) XK(32754);
                AK > 2 && (XK(AK > 10 ? AK - 11 << 5 | 28690 : AK - 3 << 5 | 12305), AK = 0)
              } else if (AK > 3) {
                for (XK(aK), --AK; AK > 6; AK -= 6) XK(8304);
                AK > 2 && (XK(AK - 3 << 5 | 8208), AK = 0)
              }
              for (; AK--;) XK(aK);
              AK = 1, aK = KK[VK]
            } return [iK.subarray(0, pK), wK]
        },
        VV = function(KK, wK) {
          for (var iK = 0, pK = 0; wK.length > pK; ++pK) iK += KK[pK] * wK[pK];
          return iK
        },
        rV = function(KK, wK, iK) {
          var pK = iK.length,
            aK = KV(wK + 2);
          KK[aK] = 255 & pK, KK[aK + 1] = pK >>> 8, KK[aK + 2] = 255 ^ KK[aK], KK[aK + 3] = 255 ^ KK[aK + 1];
          for (var AK = 0; pK > AK; ++AK) KK[aK + AK + 4] = iK[AK];
          return 8 * (aK + 4 + pK)
        },
        QV = function(KK, wK, iK, pK, aK, AK, XK, VK, rK, QK, WK) {
          iV(wK, WK++, iK), ++aK[256];
          for (var UK = aV(aK, 15), vK = UK[0], sK = UK[1], jK = aV(AK, 15), tK = jK[0], RK = jK[1], cK = XV(vK), PK = cK[0], uK = cK[1], YK = XV(tK), qK = YK[0], gK = YK[1], IK = new fX(19), LK = 0; PK.length > LK; ++LK) IK[31 & PK[LK]]++;
          for (LK = 0; qK.length > LK; ++LK) IK[31 & qK[LK]]++;
          for (var HK = aV(IK, 7), hK = HK[0], NK = HK[1], bK = 19; bK > 4 && !hK[ZX[bK - 1]]; --bK);
          var CK, DK, JK, MK, OK = QK + 5 << 3,
            dK = VV(aK, kX) + VV(AK, lX) + XK,
            fK = VV(aK, vK) + VV(AK, tK) + XK + 14 + 3 * bK + VV(IK, hK) + (2 * IK[16] + 3 * IK[17] + 7 * IK[18]);
          if (dK >= OK && fK >= OK) return rV(wK, WK, KK.subarray(rK, rK + QK));
          if (iV(wK, WK, 1 + (dK > fK)), WK += 2, dK > fK) {
            CK = EX(vK, sK, 0), DK = vK, JK = EX(tK, RK, 0), MK = tK;
            var eK = EX(hK, NK, 0);
            for (iV(wK, WK, uK - 257), iV(wK, WK + 5, gK - 1), iV(wK, WK + 10, bK - 4), WK += 14, LK = 0; bK > LK; ++LK) iV(wK, WK + 3 * LK, hK[ZX[LK]]);
            WK += 3 * bK;
            for (var oK = [PK, qK], FK = 0; 2 > FK; ++FK) {
              var ZK = oK[FK];
              for (LK = 0; ZK.length > LK; ++LK) iV(wK, WK, eK[xK = 31 & ZK[LK]]), WK += hK[xK], xK > 15 && (iV(wK, WK, ZK[LK] >>> 5 & 127), WK += ZK[LK] >>> 12)
            }
          } else CK = nX, DK = kX, JK = BX, MK = lX;
          for (LK = 0; VK > LK; ++LK)
            if (pK[LK] > 255) {
              var xK;
              pV(wK, WK, CK[257 + (xK = pK[LK] >>> 18 & 31)]), WK += DK[xK + 257], xK > 7 && (iV(wK, WK, pK[LK] >>> 23 & 31), WK += oX[xK]);
              var yK = 31 & pK[LK];
              pV(wK, WK, JK[yK]), WK += MK[yK], yK > 3 && (pV(wK, WK, pK[LK] >>> 5 & 8191), WK += FX[yK])
            } else pV(wK, WK, CK[pK[LK]]), WK += DK[pK[LK]];
          return pV(wK, WK, CK[256]), WK + DK[256]
        },
        WV = new eX([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        UV = (new dX(0), function() {
          for (var KK = new eX(256), wK = 0; 256 > wK; ++wK) {
            for (var iK = wK, pK = 9; --pK;) iK = (1 & iK && 3988292384) ^ iK >>> 1;
            KK[wK] = iK
          }
          return KK
        }()),
        vV = function(KK, wK, iK) {
          for (; iK; ++wK) KK[wK] = iK, iK >>>= 8
        };

      function sV(KK, wK) {
        var iK = "";
        if (!wK && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(KK);
        for (var pK = 0; KK.length > pK;) {
          var aK = KK[pK++];
          128 > aK || wK ? iK += String.fromCharCode(aK) : 224 > aK ? iK += String.fromCharCode((31 & aK) << 6 | 63 & KK[pK++]) : 240 > aK ? iK += String.fromCharCode((15 & aK) << 12 | (63 & KK[pK++]) << 6 | 63 & KK[pK++]) : (aK = ((15 & aK) << 18 | (63 & KK[pK++]) << 12 | (63 & KK[pK++]) << 6 | 63 & KK[pK++]) - 65536, iK += String.fromCharCode(55296 | aK >> 10, 56320 | 1023 & aK))
        }
        return iK
      }
      var jV = class {
        constructor(KK) {
          let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var iK, pK, aK, AK;
          this._rrweb = KK, this.it = wK, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const KK = Date.now(),
              wK = KK - this.ot;
            wK > 0 ? (this.ct = Math.min(this.dt, this.ct + wK / 1e3 * this.ht), this.ot = KK) : this.ot = KK
          }, this.ft = KK => {
            if (!this.rt[KK]) {
              var wK, iK;
              this.rt[KK] = !0;
              const pK = this.vt(KK);
              null === (wK = (iK = this.it).onBlockedNode) || void 0 === wK || wK.call(iK, KK, pK)
            }
          }, this.yt = KK => {
            const wK = this.vt(KK);
            if ("svg" !== (null == wK ? void 0 : wK.nodeName) && wK instanceof Element) {
              const KK = wK.closest("svg");
              if (KK) return [this._rrweb.mirror.getId(KK), KK]
            }
            return [KK, wK]
          }, this.vt = KK => this._rrweb.mirror.getNode(KK), this.bt = KK => {
            var wK, iK, pK, aK, AK, XK, VK, rK;
            return (null !== (wK = null === (iK = KK.removes) || void 0 === iK ? void 0 : iK.length) && void 0 !== wK ? wK : 0) + (null !== (pK = null === (aK = KK.attributes) || void 0 === aK ? void 0 : aK.length) && void 0 !== pK ? pK : 0) + (null !== (AK = null === (XK = KK.texts) || void 0 === XK ? void 0 : XK.length) && void 0 !== AK ? AK : 0) + (null !== (VK = null === (rK = KK.adds) || void 0 === rK ? void 0 : rK.length) && void 0 !== VK ? VK : 0)
          }, this.throttleMutations = KK => {
            if (3 !== KK.type || 0 !== KK.data.source) return KK;
            const wK = KK.data,
              iK = this.bt(wK);
            if (wK.attributes) {
              const KK = wK.attributes.length;
              wK.attributes = wK.attributes.filter((KK => {
                const [wK] = this.yt(KK.id);
                return !this.wt.consumeRateLimit(wK) && KK
              }));
              const iK = KK - wK.attributes.length;
              var pK, aK;
              iK > 0 && (null === (pK = (aK = this.it).onDroppedAttributeMutations) || void 0 === pK || pK.call(aK, iK))
            }
            const AK = this.bt(wK);
            if (0 === AK && iK !== AK) return;
            if (this.kt) return KK;
            this.ut();
            const XK = MX(KK);
            var VK, rK;
            return XK > this.ct ? (null === (VK = (rK = this.it).onDroppedOversizedMutation) || void 0 === VK || VK.call(rK, XK), void this._t()) : (this.ct -= XK, KK)
          }, this._t = () => {
            if (this.St) return;
            const KK = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var KK, wK;
              this.St = void 0, this.st = Date.now(), null === (KK = (wK = this.it).requestFullSnapshot) || void 0 === KK || KK.call(wK)
            }), KK)
          }, this.wt = new Ia({
            bucketSize: null !== (iK = this.it.bucketSize) && void 0 !== iK ? iK : 100,
            refillRate: null !== (pK = this.it.refillRate) && void 0 !== pK ? pK : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: da
          }), this.dt = null !== (aK = this.it.bytesBucketSize) && void 0 !== aK ? aK : 0, this.ht = null !== (AK = this.it.bytesRefillRate) && void 0 !== AK ? AK : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const XK = this.it.resyncIntervalMs;
          this.xt = ua(XK) && Number.isFinite(XK) && XK > 0 ? XK : 3e5
        }
        reset() {
          this.rt = {}, this.St && (clearTimeout(this.St), this.St = void 0), this.st = Date.now()
        }
        stop() {
          this.wt.stop(), this.reset(), this.ct = this.dt, this.ot = Date.now(), this.st = -1 / 0
        }
      };
      Math.trunc || (Math.trunc = function(KK) {
        return 0 > KK ? Math.ceil(KK) : Math.floor(KK)
      }), Number.isInteger || (Number.isInteger = function(KK) {
        return ua(KK) && isFinite(KK) && Math.floor(KK) === KK
      }), pa && !ta(pa.crypto) && crypto;
      let tV = null;
      const RV = {
        At() {
          if (!ca(tV)) return tV;
          if (tV = !0, ta(pa)) tV = !1;
          else try {
            const KK = "__support__";
            RV.$t(KK, "xyz"), '"xyz"' !== RV.Ot(KK) && (tV = !1), RV.Pt(KK)
          } catch (KK) {
            tV = !1
          }
          return tV
        },
        Lt(KK) {
          da.error("sessionStorage error: ", KK)
        },
        Ot(KK) {
          try {
            return null == pa ? void 0 : pa.sessionStorage.getItem(KK)
          } catch (KK) {
            RV.Lt(KK)
          }
          return null
        },
        Dt(KK) {
          try {
            return JSON.parse(RV.Ot(KK)) || null
          } catch (KK) {}
          return null
        },
        $t(KK, wK) {
          try {
            return null == pa || pa.sessionStorage.setItem(KK, JSON.stringify(wK)), !0
          } catch (KK) {
            RV.Lt(KK)
          }
          return !1
        },
        Pt(KK) {
          try {
            null == pa || pa.sessionStorage.removeItem(KK)
          } catch (KK) {
            RV.Lt(KK)
          }
        }
      };
      Ma.DEBUG = !1, Ma.LIB_VERSION = "1.438.7", Ma.LIB_NAME = "web";
      var cV = Ma,
        PV = class {
          constructor(KK) {
            if (!KK.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = KK.get_property.bind(KK), this.Nt = KK.persistence.set_property.bind(KK.persistence)
          }
          trackSize(KK, wK) {
            this.Nt(kA, {
              sessionId: KK,
              size: this.currentTrackedSize(KK) + wK
            })
          }
          currentTrackedSize(KK) {
            const wK = this.Ft(kA);
            return ja(iK = wK) && Ra(iK.sessionId) && ua(iK.size) && wK.sessionId === KK ? wK.size : 0;
            var iK
          }
        };

      function uV(KK, wK) {
        return function(KK) {
          let wK = 0;
          for (let iK = 0; KK.length > iK; iK++) wK = (wK << 5) - wK + KK.charCodeAt(iK), wK |= 0;
          return Math.abs(wK)
        }(KK) % 100 < ga(100 * wK, 0, 100, da)
      }
      const YV = (KK, wK) => {
          if (!(KK => {
              try {
                new RegExp(KK)
              } catch (KK) {
                return !1
              }
              return !0
            })(wK)) return !1;
          try {
            return new RegExp(wK).test(KK)
          } catch (KK) {
            return !1
          }
        },
        qV = KK => KK.toLowerCase(),
        gV = {
          exact: (KK, wK) => wK.some((wK => KK.some((KK => wK === KK)))),
          is_not: (KK, wK) => wK.every((wK => KK.every((KK => wK !== KK)))),
          regex: (KK, wK) => wK.some((wK => KK.some((KK => YV(wK, KK))))),
          not_regex: (KK, wK) => wK.every((wK => KK.every((KK => !YV(wK, KK))))),
          icontains: (KK, wK) => wK.map(qV).some((wK => KK.map(qV).some((KK => wK.includes(KK))))),
          not_icontains: (KK, wK) => wK.map(qV).every((wK => KK.map(qV).every((KK => !wK.includes(KK))))),
          gt: (KK, wK) => wK.some((wK => {
            const iK = parseFloat(wK);
            return !isNaN(iK) && KK.some((KK => iK > parseFloat(KK)))
          })),
          lt: (KK, wK) => wK.some((wK => {
            const iK = parseFloat(wK);
            return !isNaN(iK) && KK.some((KK => iK < parseFloat(KK)))
          }))
        },
        IV = new Set(["is_not", "not_icontains", "not_regex"]);

      function LV(KK, wK, iK) {
        return !KK || 0 === KK.length || KK.every((KK => {
          const pK = "person" === KK.type ? iK : wK,
            aK = null == pK ? void 0 : pK[KK.key],
            AK = KK.operator || "exact";
          if (ta(aK) || ca(aK)) return IV.has(AK);
          const XK = gV[AK];
          return !!XK && !ta(KK.value) && !ca(KK.value) && XK(va(KK.value) ? KK.value.map(String) : [String(KK.value)], va(aK) ? aK.map(String) : [String(aK)])
        }))
      }
      const HV = fa("[SessionRecording]");

      function hV(KK, wK) {
        return wK ? KK : "!" + KK
      }

      function NV(KK, wK) {
        return KK === wK || KK !== "!" + wK && null
      }
      var bV = class {
          constructor(KK, wK, iK, pK, aK, AK, XK) {
            this._instance = KK, this.Y = wK, this.tt = iK, this.et = pK, this.qt = aK, this.jt = AK, this.Bt = XK, this.zt = null, this.Ht = CX
          }
          onRemoteConfig(KK) {
            this.zt = ua(KK.sampleRate) ? KK.sampleRate : null, "any" === KK.triggerMatchType ? (this.Ut = new YX([this.tt, this.Y]), this.Ht = bX) : (this.Ut = new qX([this.tt, this.Y]), this.Ht = CX), this._instance.register_for_session({
              [wX]: KK.triggerMatchType
            }), this.Y.onConfig(KK), this.tt.onConfig(KK), this.et.onConfig(KK, ((KK, wK) => {
              this.qt("linked_flag_matched", {
                flag: KK,
                variant: wK
              }), this.Bt()
            }))
          }
          getStatus(KK) {
            return this.Ht({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: KK.isSampled,
              rrwebError: KK.rrwebError,
              urlTriggerMatching: KK.urlTriggerMatching,
              eventTriggerMatching: KK.eventTriggerMatching,
              linkedFlagMatching: KK.linkedFlagMatching,
              sessionId: KK.sessionId
            })
          }
          getMinimumDuration(KK) {
            const wK = this._instance.get_property("$session_recording_remote_config"),
              iK = null == wK ? void 0 : wK.minimumDurationMilliseconds;
            return ua(iK) ? iK : null
          }
          checkUrlTriggers(KK, wK, iK, pK) {
            this.Y.checkUrlTriggerConditions(wK, iK, pK, KK)
          }
          setupEventTriggerListeners(KK, wK, iK) {
            if (0 !== this.tt.K.length && Pa(this.Wt)) return this.Wt = KK((KK => {
              try {
                this.tt.checkEventTriggerConditions(KK.event, iK, wK)
              } catch (KK) {
                HV.error("Could not activate event trigger", KK)
              }
            })), this.Wt
          }
          makeSamplingDecisions(KK) {
            var wK;
            const iK = this.zt;
            var pK, aK;
            if (!ua(iK)) return null === (pK = this._instance.persistence) || void 0 === pK || pK.unregister("$session_is_sampled"), void(null === (aK = this._instance.persistence) || void 0 === aK || aK.unregister("$replay_sample_rate"));
            const AK = this._instance.get_property(SA),
              XK = this._instance.get_property("$replay_sample_rate"),
              VK = NV(AK, KK),
              rK = ua(XK) && XK !== iK,
              QK = ta(XK) && AK === KK,
              WK = rK || QK || !Ya(VK),
              UK = WK ? uV(KK, iK) : VK;
            WK && (UK ? this.qt("sampled") : HV.warn(`Sample rate (${iK}) has determined that this sessionId (${KK}) will not be sent to the server.`)), null === (wK = this._instance.persistence) || void 0 === wK || wK.register({
              $session_is_sampled: hV(KK, UK),
              $replay_sample_rate: ca(XK) && AK === KK ? null : iK
            })
          }
          ensureSamplingDecision(KK) {
            if (!ua(this.zt)) return;
            const wK = this._instance.get_property(SA);
            Ya(NV(wK, KK)) || this.makeSamplingDecisions(KK)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var KK, wK, iK, pK, aK;
            null === (KK = this._instance.persistence) || void 0 === KK || KK.unregister("$session_recording_event_trigger_activated_session"), null === (wK = this._instance.persistence) || void 0 === wK || wK.unregister("$session_recording_url_trigger_activated_session"), null === (iK = this._instance.persistence) || void 0 === iK || iK.unregister("$session_is_sampled"), null === (pK = this._instance.persistence) || void 0 === pK || pK.unregister("$replay_sample_rate"), null === (aK = this._instance.persistence) || void 0 === aK || aK.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(KK) {}
          hasPendingTriggers(KK) {
            var wK;
            return (null === (wK = this.Ut) || void 0 === wK ? void 0 : wK.triggerStatus(KK)) === jX
          }
          getPendingTriggerConditions(KK) {
            return [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(KK)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(KK)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((KK => {
              let {
                status: wK
              } = KK;
              return wK === jX
            })).map((KK => {
              let {
                label: wK
              } = KK;
              return wK
            }))
          }
          stop() {
            var KK;
            null === (KK = this.Wt) || void 0 === KK || KK.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        CV = class {
          constructor(KK, wK, iK, pK, aK) {
            this._instance = KK, this.Y = wK, this.qt = iK, this.Vt = pK, this.Bt = aK, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(KK) {
            KK.triggerGroups && 0 !== KK.triggerGroups.length ? (this.Jt(KK.triggerGroups), this._instance.register_for_session({
              [wX]: "v2_trigger_groups",
              [iX]: KK.triggerGroups.length
            }), this.Y.onConfig(KK)) : HV.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(KK) {
            return function(KK) {
              if (KK.rrwebError) return vX;
              if (!KK.receivedFlags) return WX;
              if (!KK.isRecordingEnabled) return VX;
              if (KK.urlTriggerMatching.urlBlocked) return UX;
              const wK = KK.triggerGroupMatchers,
                iK = KK.triggerGroupSamplingResults;
              if (0 === wK.length) return VX;
              let pK = !1,
                aK = !1;
              for (const AK of wK) {
                const wK = AK.triggerStatus(KK.sessionId);
                if ("trigger_activated" === wK) {
                  const KK = AK.group.id,
                    wK = iK.get(KK);
                  ta(wK) ? da.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: KK
                  }) : !0 === wK && (aK = !0)
                } else "trigger_pending" === wK && (pK = !0)
              }
              return aK ? rX : pK ? WX : VX
            }({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: KK.isSampled,
              rrwebError: KK.rrwebError,
              urlTriggerMatching: KK.urlTriggerMatching,
              eventTriggerMatching: KK.eventTriggerMatching,
              linkedFlagMatching: KK.linkedFlagMatching,
              sessionId: KK.sessionId,
              triggerGroupMatchers: this.Gt,
              triggerGroupSamplingResults: this.Qt,
              minimumDuration: this.getMinimumDuration(KK.sessionId)
            })
          }
          getMinimumDuration(KK) {
            let wK = null;
            for (const iK of this.Gt)
              if ("trigger_activated" === iK.triggerStatus(KK)) {
                const KK = iK.group.minDurationMs;
                ua(KK) && (ca(wK) || wK > KK) && (wK = KK)
              } return wK
          }
          checkUrlTriggers(KK, wK, iK, pK) {
            this.Y.checkUrlBlocklist(wK, iK);
            for (const aK of this.Gt) aK.checkUrlTriggerConditions(wK, iK, (wK => {
              this.Kt(aK, void 0) && (aK.activateTrigger(wK, KK), this.updateActiveTriggers(KK), this.Bt(wK))
            }), KK)
          }
          setupEventTriggerListeners(KK, wK, iK) {
            return this.Wt = KK((KK => {
              var iK;
              if (this.Zt) return HV.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (iK = this.Wt) || void 0 === iK || iK.call(this), void(this.Wt = void 0);
              try {
                for (const iK of this.Gt) iK.checkEventTriggerConditions(KK.event, (pK => {
                  if (!this.Kt(iK, KK.properties)) return;
                  const aK = (iK.group.conditions.events || []).filter((wK => wK.name === KK.event)),
                    AK = this._instance.get_property(Ta);
                  aK.some((wK => !wK.properties || 0 === wK.properties.length || LV(wK.properties, KK.properties, AK))) && (iK.activateTrigger(pK, wK), this.updateActiveTriggers(wK), this.Bt(pK))
                }), wK)
              } catch (KK) {
                HV.error("Could not activate event trigger for trigger groups", KK)
              }
            })), this.Wt
          }
          makeSamplingDecisions(KK) {
            for (const iK of this.Gt) {
              var wK;
              const pK = iK.group,
                aK = pK.id,
                AK = pK.sampleRate,
                XK = "$posthog_sr_group_sampling_" + aK,
                VK = this._instance.get_property(XK);
              let rK = null,
                QK = !1,
                WK = !1,
                UK = !1;
              if (ja(VK)) {
                const wK = VK.sessionId,
                  iK = VK.sampleRate,
                  pK = VK.sampled;
                QK = "string" == typeof wK && wK !== KK, WK = ua(iK) && iK !== AK, rK = wK === KK && ua(iK) && iK === AK && Ya(pK) ? pK : null
              } else rK = VK === KK || null, QK = "string" == typeof VK && VK !== KK, UK = VK === KK;
              const vK = QK || WK || UK || !Ya(rK),
                sK = vK ? uV(KK + aK, AK) : rK;
              vK && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: aK,
                group_name: pK.name,
                sampleRate: AK,
                isSampled: sK
              }), this.Qt.set(aK, sK), null === (wK = this._instance.persistence) || void 0 === wK || wK.register({
                [XK]: {
                  sessionId: KK,
                  sampleRate: AK,
                  sampled: sK
                }
              })
            }
            this.updateActiveTriggers(KK)
          }
          ensureSamplingDecision(KK) {}
          onFlushComplete() {
            this.Zt = !0
          }
          clearConditionalRecordingPersistence() {
            var KK, wK, iK;
            null === (KK = this._instance.persistence) || void 0 === KK || KK.unregister("$session_is_sampled"), null === (wK = this._instance.persistence) || void 0 === wK || wK.unregister("$replay_sample_rate"), null === (iK = this._instance.persistence) || void 0 === iK || iK.unregister("$session_past_minimum_duration");
            for (const XK of this.Gt) {
              var pK, aK, AK;
              const KK = XK.group.id;
              null === (pK = this._instance.persistence) || void 0 === pK || pK.unregister("$posthog_sr_group_event_trigger_" + KK), null === (aK = this._instance.persistence) || void 0 === aK || aK.unregister("$posthog_sr_group_url_trigger_" + KK), null === (AK = this._instance.persistence) || void 0 === AK || AK.unregister("$posthog_sr_group_sampling_" + KK)
            }
          }
          updateActiveTriggers(KK) {
            const wK = [];
            for (const iK of this.Gt) {
              const pK = iK.group,
                aK = pK.id,
                AK = "trigger_activated" === iK.triggerStatus(KK),
                XK = !0 === this.Qt.get(aK);
              AK && wK.push({
                id: aK,
                name: pK.name,
                matched: !0,
                sampled: XK
              })
            }
            this._instance.register_for_session({
              [BA]: wK
            })
          }
          hasPendingTriggers(KK) {
            for (const wK of this.Gt)
              if ("trigger_pending" === wK.triggerStatus(KK)) return !0;
            return !1
          }
          getPendingTriggerConditions(KK) {
            return this.Gt.flatMap((wK => "trigger_pending" !== wK.triggerStatusNoSideEffects(KK) ? [] : wK.getPendingTriggerConditions(KK).map((KK => `trigger group "${wK.group.name}": ${KK}`))))
          }
          stop() {
            var KK;
            null === (KK = this.Wt) || void 0 === KK || KK.call(this), this.Wt = void 0, this.Gt.forEach((KK => KK.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(KK, wK) {
            const iK = KK.group.conditions.properties;
            return !iK || 0 === iK.length || LV(iK, wK, this._instance.get_property(Ta))
          }
          Jt(KK) {
            this.Gt.forEach((KK => KK.stop())), this.Gt = [], this.Qt.clear();
            for (const wK of KK) {
              const KK = new NX(this._instance, wK, ((KK, iK) => {
                this.qt("linked_flag_matched", {
                  flag: KK,
                  variant: iK,
                  group_id: wK.id,
                  group_name: wK.name
                }), this.Bt()
              }));
              this.Gt.push(KK)
            }
          }
        };
      const DV = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        JV = 1e5,
        MV = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        OV = [],
        dV = () => !1,
        fV = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        eV = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        oV = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        FV = "Accommodation AdministrativeArea Country Place State".split(" "),
        ZV = {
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
            potentialAction: eV,
            publisher: oV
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
            item: OV
          },
          Offer: {
            seller: oV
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
            manufacturer: oV,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: oV,
            areaServed: FV,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: OV
          }
        },
        xV = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), ZV.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), ZV.Event],
          [oV, ZV.Organization],
          [FV, ZV.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), ZV.Product]
        ];

      function yV(KK, wK) {
        return Wa.call(KK, wK) ? KK[wK] : void 0
      }

      function zV(KK) {
        const wK = typeof KK;
        return ca(KK) || "string" === wK || "number" === wK || "boolean" === wK
      }

      function SV(KK, wK) {
        return wK && function(KK) {
          return Ra(KK) && /^(https?:\/\/|\/|\.\.?\/)/i.test(KK.trim())
        }(KK) ? wK(KK.trim()) || void 0 : KK
      }

      function mV(KK, wK) {
        return va(KK) && KK.every(zV) ? KK.map((KK => SV(KK, wK))).filter((KK => !ta(KK))) : zV(KK) ? SV(KK, wK) : void 0
      }

      function TV(KK, wK) {
        if ("string" != typeof KK) return;
        const iK = KK.trim(),
          pK = iK.indexOf("#"),
          aK = 0 > pK ? iK : iK.slice(pK + 1);
        if (aK && !(0 > pK && (/^[a-z][a-z\d+.-]*:/i.test(iK) || iK.includes("/") || iK.includes("?")))) try {
          return wK(aK) ? aK : void 0
        } catch (KK) {
          return
        }
      }

      function GV(KK) {
        if (Wa.call(ZV, KK)) return ZV[KK];
        for (const [wK, iK] of xV)
          if (wK.includes(KK)) return iK
      }

      function EV(KK, wK, iK) {
        Object.defineProperty(KK, wK, {
          configurable: !0,
          enumerable: !0,
          value: iK,
          writable: !0
        })
      }

      function kV(KK, wK, iK, pK) {
        if (va(KK)) {
          const aK = KK.map((KK => kV(KK, wK, iK, pK))).filter((KK => !ta(KK)));
          return aK.length ? aK : void 0
        }
        return lV(KK, wK, iK, pK) || void 0
      }

      function lV(KK, wK, iK, pK) {
        if (!ja(KK) || ! function(KK) {
            return KK.remainingNodes ? (KK.remainingNodes--, !0) : (KK.exceeded = !0, !1)
          }(iK)) return null;
        const aK = yV(KK, "@type"),
          AK = function(KK) {
            const wK = new Set,
              iK = "string" == typeof KK ? [KK] : va(KK) ? KK : [],
              pK = [];
            for (const aK of iK) {
              if ("string" != typeof aK) continue;
              const KK = aK.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= KK.length && MV.test(KK) && !wK.has(KK) && (wK.add(KK), pK.push(KK), 20 === pK.length)) break
            }
            return pK
          }(aK),
          XK = AK.filter((KK => !!GV(KK) && (!pK || !pK.length || pK.includes(KK)))),
          VK = {};
        for (const QK of fV) {
          const pK = "@type" === QK ? AK.length ? "string" == typeof aK ? AK[0] : AK : void 0 : "@id" === QK ? TV(yV(KK, QK), wK) : mV(yV(KK, QK), iK.maskUrl);
          ta(pK) || EV(VK, QK, pK)
        }
        for (const QK of XK) {
          const pK = GV(QK);
          for (const aK of Object.keys(pK)) {
            const AK = yV(KK, aK),
              XK = pK[aK];
            if (!0 === XK) {
              const KK = mV(AK, iK.maskUrl);
              ta(KK) || EV(VK, aK, KK)
            } else {
              const KK = kV(AK, wK, iK, XK);
              ta(KK) || EV(VK, aK, KK)
            }
          }
        }
        const rK = kV(yV(KK, "@graph"), wK, iK);
        return ta(rK) || EV(VK, "@graph", rK), Object.keys(VK).length ? VK : null
      }

      function nV(KK, wK, iK) {
        if (!ja(KK)) return null;
        const aK = yV(KK, "@context");
        if ("string" != typeof aK || !/^https?:\/\/schema\.org\/?$/.test(aK)) return null;
        const AK = lV(KK, wK, iK);
        return AK ? pK({
          "@context": "https://schema.org"
        }, AK) : null
      }

      function BV(KK) {
        var wK;
        return "SCRIPT" === KK.nodeName && "application/ld+json" === (null === (wK = KK.getAttribute("type")) || void 0 === wK ? void 0 : wK.trim().toLowerCase())
      }

      function Kr(KK, wK, iK) {
        if ("string" == typeof wK ? KK.classList.contains(wK) : wK && Array.from(KK.classList).some((KK => (wK.lastIndex = 0, wK.test(KK))))) return !0;
        try {
          return !!iK && KK.matches(iK)
        } catch (KK) {
          return !1
        }
      }

      function wr(KK, wK, iK) {
        for (let pK = KK; pK;) {
          if (Kr(pK, wK, iK)) return !0;
          const KK = pK.parentNode;
          pK = pK.parentElement || (KK && KK.nodeType === KK.DOCUMENT_FRAGMENT_NODE ? KK.host : null)
        }
        return !1
      }

      function ir(KK) {
        return BV(KK) ? [KK] : KK.nodeType !== KK.ELEMENT_NODE ? [] : Array.from(KK.querySelectorAll("script")).filter(BV)
      }

      function pr(KK) {
        return ja(KK) ? KK.network_timing : KK
      }
      const ar = fa("[SessionRecording]"),
        Ar = [1, 2, 3, 4, 5, 6, 7, 12],
        Xr = KK => ({
          rrwebMethod: KK,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function Vr() {
        var KK;
        return null == ra || null === (KK = ra.__PosthogExtensions__) || void 0 === KK ? void 0 : KK.rrweb
      }

      function rr() {
        var KK;
        return null === (KK = Vr()) || void 0 === KK ? void 0 : KK.record
      }

      function Qr(KK) {
        try {
          return JSON.stringify(KK)
        } catch (wK) {
          if (wK instanceof RangeError) throw wK;
          return JSON.stringify(KK, DX())
        }
      }

      function Wr(KK) {
        return sV(function(KK, wK) {
          void 0 === wK && (wK = {});
          var iK = function() {
              var KK = 4294967295;
              return {
                p(wK) {
                  for (var iK = KK, pK = 0; wK.length > pK; ++pK) iK = UV[255 & iK ^ wK[pK]] ^ iK >>> 8;
                  KK = iK
                },
                d: () => 4294967295 ^ KK
              }
            }(),
            pK = KK.length;
          iK.p(KK);
          var aK, AK, XK, VK, rK = (VK = 10 + ((aK = wK).filename && aK.filename.length + 1 || 0), function(KK, wK, iK, pK, aK, AK) {
              var XK = KK.length,
                VK = new dX(pK + XK + 5 * (1 + Math.floor(XK / 7e3)) + 8),
                rK = VK.subarray(pK, VK.length - 8),
                QK = 0;
              if (!wK || 8 > XK)
                for (var WK = 0; XK >= WK; WK += 65535) {
                  var UK = WK + 65535;
                  XK > UK ? QK = rV(rK, QK, KK.subarray(WK, UK)) : (rK[WK] = AK, QK = rV(rK, QK, KK.subarray(WK, XK)))
                } else {
                  for (var vK = WV[wK - 1], sK = vK >>> 13, jK = 8191 & vK, tK = (1 << iK) - 1, RK = new fX(32768), cK = new fX(tK + 1), PK = Math.ceil(iK / 3), uK = 2 * PK, YK = function(wK) {
                      return (KK[wK] ^ KK[wK + 1] << PK ^ KK[wK + 2] << uK) & tK
                    }, qK = new eX(25e3), gK = new fX(288), IK = new fX(32), LK = 0, HK = 0, hK = (WK = 0, 0), NK = 0, bK = 0; XK > WK; ++WK) {
                    var CK = YK(WK),
                      DK = 32767 & WK,
                      JK = cK[CK];
                    if (RK[DK] = JK, cK[CK] = DK, WK >= NK) {
                      var MK = XK - WK;
                      if ((LK > 7e3 || hK > 24576) && MK > 423) {
                        QK = QV(KK, rK, 0, qK, gK, IK, HK, hK, bK, WK - bK, QK), hK = LK = HK = 0, bK = WK;
                        for (var OK = 0; 286 > OK; ++OK) gK[OK] = 0;
                        for (OK = 0; 30 > OK; ++OK) IK[OK] = 0
                      }
                      var dK = 2,
                        fK = 0,
                        eK = jK,
                        oK = DK - JK & 32767;
                      if (MK > 2 && CK == YK(WK - oK))
                        for (var FK = Math.min(sK, MK) - 1, ZK = Math.min(32767, WK), xK = Math.min(258, MK); ZK >= oK && --eK && DK != JK;) {
                          if (KK[WK + dK] == KK[WK + dK - oK]) {
                            for (var yK = 0; xK > yK && KK[WK + yK] == KK[WK + yK - oK]; ++yK);
                            if (yK > dK) {
                              if (dK = yK, fK = oK, yK > FK) break;
                              var zK = Math.min(oK, yK - 2),
                                SK = 0;
                              for (OK = 0; zK > OK; ++OK) {
                                var mK = WK - oK + OK + 32768 & 32767,
                                  TK = mK - RK[mK] + 32768 & 32767;
                                TK > SK && (SK = TK, JK = mK)
                              }
                            }
                          }
                          oK += (DK = JK) - (JK = RK[DK]) + 32768 & 32767
                        }
                      if (fK) {
                        qK[hK++] = 268435456 | zX[dK] << 18 | SX[fK];
                        var GK = 31 & zX[dK],
                          EK = 31 & SX[fK];
                        HK += oX[GK] + FX[EK], ++gK[257 + GK], ++IK[EK], NK = WK + dK, ++LK
                      } else qK[hK++] = KK[WK], ++gK[KK[WK]]
                    }
                  }
                  QK = QV(KK, rK, AK, qK, gK, IK, HK, hK, bK, WK - bK, QK)
                }
              return wV(VK, 0, pK + KV(QK) + 8)
            }(AK = KK, null == (XK = wK).level ? 6 : XK.level, null == XK.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(AK.length)))) : 12 + XK.mem, VK, 0, !0)),
            QK = rK.length;
          return function(KK, wK) {
            var iK = wK.filename;
            if (KK[0] = 31, KK[1] = 139, KK[2] = 8, KK[8] = 2 > wK.level ? 4 : 9 == wK.level ? 2 : 0, KK[9] = 3, 0 != wK.mtime && vV(KK, 4, Math.floor(new Date(wK.mtime || Date.now()) / 1e3)), iK) {
              KK[3] = 8;
              for (var pK = 0; iK.length >= pK; ++pK) KK[pK + 10] = iK.charCodeAt(pK)
            }
          }(rK, wK), vV(rK, QK - 8, iK.d()), vV(rK, QK - 4, pK), rK
        }(function(KK) {
          var wK = KK.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(KK);
          for (var iK = new dX(KK.length + (KK.length >>> 1)), pK = 0, aK = function(KK) {
              iK[pK++] = KK
            }, AK = 0; wK > AK; ++AK) {
            if (pK + 5 > iK.length) {
              var XK = new dX(pK + 8 + (wK - AK << 1));
              XK.set(iK), iK = XK
            }
            var VK = KK.charCodeAt(AK);
            128 > VK ? aK(VK) : 2048 > VK ? (aK(192 | VK >>> 6), aK(128 | 63 & VK)) : VK > 55295 && 57344 > VK ? (aK(240 | (VK = 65536 + (1047552 & VK) | 1023 & KK.charCodeAt(++AK)) >>> 18), aK(128 | VK >>> 12 & 63), aK(128 | VK >>> 6 & 63), aK(128 | 63 & VK)) : (aK(224 | VK >>> 12), aK(128 | VK >>> 6 & 63), aK(128 | 63 & VK))
          }
          return wV(iK, 0, pK)
        }(Qr(KK))), !0)
      }

      function Ur(KK) {
        return vr.apply(this, arguments)
      }

      function vr() {
        return vr = AK((function*(KK) {
          const wK = yield function(KK) {
            return Da.apply(this, arguments)
          }(Qr(KK), cV.DEBUG, {
            rethrow: !0
          });
          return sV(new Uint8Array(yield wK.arrayBuffer()), !0)
        })), vr.apply(this, arguments)
      }
      let sr, jr;
      const tr = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let Rr = !1;

      function cr(KK) {
        var wK;
        return va(KK) && 0 === KK.length ? (sr = null !== (wK = sr) && void 0 !== wK ? wK : Wr([]), sr) : Wr(KK)
      }

      function Pr(KK) {
        return ur.apply(this, arguments)
      }

      function ur() {
        return (ur = AK((function*(KK) {
          var wK;
          return va(KK) && 0 === KK.length ? sr || (jr = null !== (wK = jr) && void 0 !== wK ? wK : Ur([]).then((KK => (sr = KK, KK))).catch((KK => {
            throw sr = void 0, jr = void 0, KK
          })), jr) : Ur(KK)
        }))).apply(this, arguments)
      }

      function Yr(KK) {
        return tr && !Rr && function(KK) {
          return 2 === KK.type || 3 === KK.type && (0 === KK.data.source || 8 === KK.data.source)
        }(KK)
      }

      function qr(KK) {
        return {
          event: KK,
          size: MX(KK)
        }
      }

      function gr(KK, wK) {
        return pK(pK({}, KK), {}, {
          data: wK,
          cv: "2024-10"
        })
      }

      function Ir(KK, wK) {
        return pK(pK({}, KK), {}, {
          cv: "2024-10",
          data: pK(pK({}, KK.data), wK)
        })
      }

      function Lr(KK) {
        try {
          if (2 === KK.type) return qr(gr(KK, Wr(KK.data)));
          if (3 === KK.type && 0 === KK.data.source) return qr(Ir(KK, {
            texts: cr(KK.data.texts),
            attributes: cr(KK.data.attributes),
            removes: cr(KK.data.removes),
            adds: cr(KK.data.adds)
          }));
          if (3 === KK.type && 8 === KK.data.source) return qr(Ir(KK, {
            adds: KK.data.adds ? Wr(KK.data.adds) : void 0,
            removes: KK.data.removes ? Wr(KK.data.removes) : void 0
          }))
        } catch (KK) {
          ar.warn("could not compress event - will use uncompressed event", KK)
        }
        return {
          event: KK,
          size: JX(KK)
        }
      }

      function Hr() {
        return (Hr = AK((function*(KK) {
          try {
            if (2 === KK.type) return qr(gr(KK, yield Ur(KK.data)));
            if (3 === KK.type && 0 === KK.data.source) {
              const [wK, iK, pK, aK] = yield Promise.all([Pr(KK.data.texts), Pr(KK.data.attributes), Pr(KK.data.removes), Pr(KK.data.adds)]);
              return qr(Ir(KK, {
                texts: wK,
                attributes: iK,
                removes: pK,
                adds: aK
              }))
            }
            if (3 === KK.type && 8 === KK.data.source) {
              const [wK, iK] = yield Promise.all([KK.data.adds ? Ur(KK.data.adds) : void 0, KK.data.removes ? Ur(KK.data.removes) : void 0]);
              return qr(Ir(KK, {
                adds: wK,
                removes: iK
              }))
            }
          } catch (wK) {
            return (KK => {
              if (!KK || "object" != typeof KK) return !1;
              const wK = "name" in KK ? String(KK.name) : "";
              return (KK => !(!KK || "object" != typeof KK) && "NotReadableError" === ("name" in KK ? String(KK.name) : ""))(KK) || wK === Ha
            })(wK) && (Rr = !0), ar.warn("could not compress event asynchronously - trying synchronous compression", wK), Lr(KK)
          }
          return {
            event: KK,
            size: JX(KK)
          }
        }))).apply(this, arguments)
      }

      function hr(KK, wK) {
        return 5 === KK.type && KK.data.tag === wK
      }

      function Nr(KK) {
        return hr(KK, "sessionIdle")
      }

      function br(KK) {
        return hr(KK, "$session_ending")
      }

      function Cr(KK) {
        return hr(KK, "$session_starting")
      }
      var Dr = class {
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
          return NV(this._instance.get_property(SA), this.sessionId)
        }
        get zt() {
          var KK;
          const wK = null === (KK = this.ne) || void 0 === KK ? void 0 : KK.sampleRate;
          return ua(wK) ? wK : null
        }
        get ie() {
          var KK, wK;
          return null !== (KK = null === (wK = this.re) || void 0 === wK ? void 0 : wK.getMinimumDuration(this.sessionId)) && void 0 !== KK ? KK : null
        }
        constructor(KK, wK) {
          this._instance = KK, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (KK, wK, iK) => {
            var pK, aK, AK, XK;
            if (!iK) return;
            if (KK === this.Xt && wK === this.je) return;
            const VK = !iK.noSessionId && (iK.activityTimeout || iK.sessionPastMaximumLength),
              rK = this.Xt,
              QK = this.je;
            var WK;
            if (VK && this.Vt("$session_ending", {
                currentSessionId: rK,
                currentWindowId: QK,
                nextSessionId: KK,
                nextWindowId: wK,
                changeReason: iK,
                lastActivityTimestamp: this.le,
                flushed_size: null === (WK = this.Be) || void 0 === WK ? void 0 : WK.currentTrackedSize(rK)
              }), null === (pK = this._instance.persistence) || void 0 === pK || pK.unregister("$debug_first_full_snapshot_timestamp"), null === (aK = Vr()) || void 0 === aK || null === (AK = aK.resetMaxDepthState) || void 0 === AK || AK.call(aK), this.Vt("$session_id_change", {
                sessionId: KK,
                windowId: wK,
                changeReason: iK
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === KK && this.je === wK)) {
              const wK = this.Xt !== KK && !1 !== this.de;
              this.de = "unknown", this.He(wK)
            }
            VK && this.Vt("$session_starting", {
              previousSessionId: rK,
              previousWindowId: QK,
              nextSessionId: KK,
              nextWindowId: wK,
              changeReason: iK,
              lastActivityTimestamp: this.le
            }), null === (XK = this.re) || void 0 === XK || XK.makeSamplingDecisions(KK)
          }, this.Ue = !1, this.We = () => {
            var KK;
            return (null === (KK = this._instance.persistence) || void 0 === KK ? void 0 : KK.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var KK, wK;
            if (0 === this.Rt.data.length) return null;
            const iK = null === (KK = this.Rt.data[0]) || void 0 === KK ? void 0 : KK.timestamp,
              pK = null === (wK = this.Rt.data[this.Rt.data.length - 1]) || void 0 === wK ? void 0 : wK.timestamp;
            return ua(iK) && ua(pK) ? pK - iK : null
          }, this.Ge = () => {
            var KK, wK;
            const iK = this.ie;
            if (!ua(iK)) return !1;
            if (null === (KK = null === (wK = this._instance.config.session_recording) || void 0 === wK ? void 0 : wK.strictMinimumDuration) || void 0 === KK || !KK) {
              const KK = this.Qe;
              return ua(KK) && KK >= 0 && iK > KK
            }
            if (this.We()) return !1;
            const pK = this.Ve();
            return !!ca(pK) || iK > pK || (null === (aK = this._instance.persistence) || void 0 === aK || aK.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var aK
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == Aa ? void 0 : Aa.visibilityState) && ("visible" === Aa.visibilityState && (this.Je = !0), this.Vt("window " + Aa.visibilityState, {}))
          }, this.Je = null == wK || wK;
          const {
            sessionId: iK,
            windowId: pK,
            sessionStartTimestamp: aK
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = iK, this.je = pK, this._sessionStartTimestamp = aK, this.et = new HX(this._instance), this.Y = new LX(this._instance), this.tt = new hX(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || ar.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new PV(this._instance)
        }
        setDocumentWasEverVisible(KK) {
          KK && (this.Je = !0)
        }
        get ln() {
          var KK, wK, iK, pK, aK, AK, XK, VK, rK;
          const QK = null === (KK = this.ne) || void 0 === KK ? void 0 : KK.masking,
            WK = {
              maskAllInputs: null === (wK = this._instance.config.session_recording) || void 0 === wK ? void 0 : wK.maskAllInputs,
              maskTextSelector: null === (iK = this._instance.config.session_recording) || void 0 === iK ? void 0 : iK.maskTextSelector,
              blockSelector: null === (pK = this._instance.config.session_recording) || void 0 === pK ? void 0 : pK.blockSelector,
              maskAllElementAttributes: null === (aK = this._instance.config.session_recording) || void 0 === aK ? void 0 : aK.maskAllElementAttributes
            },
            UK = null !== (AK = null == WK ? void 0 : WK.maskAllInputs) && void 0 !== AK ? AK : null == QK ? void 0 : QK.maskAllInputs,
            vK = null !== (XK = null == WK ? void 0 : WK.maskTextSelector) && void 0 !== XK ? XK : null == QK ? void 0 : QK.maskTextSelector,
            sK = null !== (VK = null == WK ? void 0 : WK.blockSelector) && void 0 !== VK ? VK : null == QK ? void 0 : QK.blockSelector,
            jK = null !== (rK = null == WK ? void 0 : WK.maskAllElementAttributes) && void 0 !== rK ? rK : null == QK ? void 0 : QK.maskAllElementAttributes;
          return ta(UK) && ta(vK) && ta(sK) && ta(jK) ? void 0 : {
            maskAllInputs: null == UK || UK,
            maskTextSelector: vK,
            blockSelector: sK,
            maskAllElementAttributes: jK
          }
        }
        un() {
          var KK;
          if (this.xe) return;
          const wK = null === (KK = this.ne) || void 0 === KK ? void 0 : KK.masking;
          if (Pa(wK)) return;
          const iK = this._instance.config.session_recording,
            pK = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((KK => {
              const pK = null == iK ? void 0 : iK[KK],
                aK = wK[KK];
              return !ta(pK) && pK !== aK
            }));
          0 !== pK.length && (this.xe = !0, ar.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + pK.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == iK ? void 0 : iK.maskAllInputs,
              maskTextSelector: null == iK ? void 0 : iK.maskTextSelector,
              blockSelector: null == iK ? void 0 : iK.blockSelector,
              maskAllElementAttributes: null == iK ? void 0 : iK.maskAllElementAttributes
            },
            project: wK
          }))
        }
        get cn() {
          var KK;
          return ga(null === (KK = this._instance.config.session_recording.canvasCapture) || void 0 === KK ? void 0 : KK.resolutionScale, .1, 1, fa("canvas recording resolution scale"), 1)
        }
        get dn() {
          var KK, wK, iK, pK, aK, AK, XK;
          const VK = this._instance.config.session_recording.captureCanvas,
            rK = null === (KK = this.ne) || void 0 === KK ? void 0 : KK.canvasRecording,
            QK = null !== (wK = null !== (iK = null == VK ? void 0 : VK.recordCanvas) && void 0 !== iK ? iK : null == rK ? void 0 : rK.enabled) && void 0 !== wK && wK,
            WK = null !== (pK = null !== (aK = null == VK ? void 0 : VK.canvasFps) && void 0 !== aK ? aK : null == rK ? void 0 : rK.fps) && void 0 !== pK ? pK : 4;
          let UK = null !== (AK = null !== (XK = null == VK ? void 0 : VK.canvasQuality) && void 0 !== XK ? XK : null == rK ? void 0 : rK.quality) && void 0 !== AK ? AK : .4;
          if ("string" == typeof UK) {
            const KK = parseFloat(UK);
            UK = isNaN(KK) ? .4 : KK
          }
          return {
            enabled: QK,
            fps: ga(WK, 0, 12, fa("canvas recording fps"), 4),
            quality: ga(UK, 0, 1, fa("canvas recording quality"), .4)
          }
        }
        get hn() {
          var KK;
          const wK = !!(null === (KK = this.ne) || void 0 === KK ? void 0 : KK.consoleLogRecordingEnabled),
            iK = this._instance.config.enable_recording_console_log;
          return null != iK ? iK : wK
        }
        get fn() {
          var KK, wK, iK;
          const pK = null === (KK = this.ne) || void 0 === KK ? void 0 : KK.networkPayloadCapture,
            aK = {
              recordHeaders: null === (wK = this._instance.config.session_recording) || void 0 === wK ? void 0 : wK.recordHeaders,
              recordBody: null === (iK = this._instance.config.session_recording) || void 0 === iK ? void 0 : iK.recordBody
            },
            AK = (null == aK ? void 0 : aK.recordHeaders) || (null == pK ? void 0 : pK.recordHeaders),
            XK = (null == aK ? void 0 : aK.recordBody) || (null == pK ? void 0 : pK.recordBody),
            VK = pr(this._instance.config.capture_performance),
            rK = pr(null == pK ? void 0 : pK.capturePerformance),
            QK = !!(Ya(VK) ? VK : rK);
          return AK || XK || QK ? {
            recordHeaders: AK,
            recordBody: XK,
            recordPerformance: QK
          } : void 0
        }
        vn() {
          var KK, wK;
          const iK = [],
            aK = null === (KK = ra.__PosthogExtensions__) || void 0 === KK || null === (KK = KK.rrwebPlugins) || void 0 === KK ? void 0 : KK.getRecordConsolePlugin;
          aK && this.hn && iK.push(aK());
          const AK = null === (wK = ra.__PosthogExtensions__) || void 0 === wK || null === (wK = wK.rrwebPlugins) || void 0 === wK ? void 0 : wK.getRecordNetworkPlugin;
          if (this.fn && sa(AK))
            if (!Fa.includes(Xa.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const KK = sa(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              iK.push(AK(pK(pK({}, ((KK, wK, iK) => {
                const aK = {
                    payloadSizeLimitBytes: pA.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...pA.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...wK.payloadHostDenyList || [], ...pA.payloadHostDenyList]
                  },
                  AK = !1 !== KK.session_recording.recordHeaders && wK.recordHeaders,
                  XK = !1 !== KK.session_recording.recordBody && wK.recordBody,
                  VK = !1 !== KK.capture_performance && wK.recordPerformance,
                  rK = (KK => {
                    const wK = iA(KK);
                    return KK => ((null == KK ? void 0 : KK.requestBody) && (KK.requestBody = QA(KK.requestBody, KK.requestHeaders, wK, "Request")), (null == KK ? void 0 : KK.responseBody) && (KK.responseBody = QA(KK.responseBody, KK.responseHeaders, wK, "Response")), KK)
                  })(aK),
                  QK = wK => {
                    return rK(((KK, wK, iK) => {
                      var pK;
                      if (null == iK ? void 0 : iK(KK.name)) return;
                      const aK = Za(KK.name);
                      let AK = 0 === wK.indexOf("http") ? null === (pK = Za(wK)) || void 0 === pK ? void 0 : pK.pathname : wK;
                      "/" === AK && (AK = "");
                      const XK = null == aK ? void 0 : aK.pathname.replace(AK || "", "");
                      return aK && XK && rA.some((KK => 0 === XK.indexOf(KK))) ? void 0 : KK
                    })((VA((pK = wK).requestHeaders), VA(pK.responseHeaders), pK), KK.api_host, iK));
                    var pK
                  },
                  WK = sa(KK.session_recording.maskNetworkRequestFn);
                return WK && sa(KK.session_recording.maskCapturedNetworkRequestFn) ? da.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : WK && (KK.session_recording.maskCapturedNetworkRequestFn = wK => {
                  const iK = KK.session_recording.maskNetworkRequestFn({
                    url: wK.name
                  });
                  return !iK && wK.isInitial ? iK : pK(pK({}, wK), {}, {
                    name: null == iK ? void 0 : iK.url
                  })
                }), aK.maskRequestFn = sa(KK.session_recording.maskCapturedNetworkRequestFn) ? wK => {
                  var iK, pK;
                  const aK = QK(wK);
                  if (!aK) return;
                  const AK = aK.isInitial ? {
                      name: "",
                      entryType: aK.entryType,
                      startTime: aK.startTime,
                      duration: aK.duration,
                      endTime: aK.endTime,
                      timeOrigin: aK.timeOrigin,
                      timestamp: aK.timestamp,
                      isInitial: !0
                    } : void 0,
                    XK = null === (iK = (pK = KK.session_recording).maskCapturedNetworkRequestFn) || void 0 === iK ? void 0 : iK.call(pK, aK);
                  return Pa(XK) && AK ? (UA.add(AK), AK) : null != XK ? XK : void 0
                } : KK => function(KK) {
                  if (!ta(KK)) return KK.requestBody = WA(KK.requestBody, "Request"), KK.responseBody = WA(KK.responseBody, "Response"), KK
                }(QK(KK)), pK(pK(pK({}, pA), aK), {}, {
                  recordHeaders: AK,
                  recordBody: XK,
                  recordPerformance: VK,
                  recordInitialRequests: VK,
                  streamNetworkBody: !0 === KK.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.fn, KK)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else ar.info("NetworkCapture not started because we are on localhost.");
          return iK
        }
        pn(KK) {
          return this._instance.config.disable_capture_url_hashes ? La(KK) : KK
        }
        mn(KK) {
          const wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? La(KK) : this.pn(KK),
            iK = this._instance.config.mask_personal_data_properties ? [...DV, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(KK, wK) {
            if (!KK || !wK || !wK.length) return KK;
            const iK = KK.split("#"),
              pK = iK[1],
              aK = (iK[0] || "").split("?"),
              AK = aK[1],
              XK = aK[0],
              VK = (AK || "").split("&"),
              rK = [];
            for (let WK = 0; VK.length > WK; WK++) {
              const KK = VK[WK].split("=");
              va(KK) && (wK.includes(KK[0]) ? rK.push(KK[0] + "=<masked>") : rK.push(VK[WK]))
            }
            let QK = XK;
            return null != AK && (QK += "?" + rK.join("&")), null != pK && (QK += "#" + pK), QK
          }(wK, iK))
        }
        gn(KK) {
          const wK = this._instance.config.session_recording;
          if (wK.maskCapturedNetworkRequestFn) {
            var iK;
            const pK = wK.maskCapturedNetworkRequestFn({
              name: KK
            });
            return null !== (iK = null == pK ? void 0 : pK.name) && void 0 !== iK ? iK : null == pK ? void 0 : pK.url
          }
          if (wK.maskNetworkRequestFn) {
            const iK = wK.maskNetworkRequestFn({
              url: KK
            });
            return null == iK ? void 0 : iK.url
          }
          return KK
        }
        yn(KK) {
          try {
            return KK.rrwebMethod(), !0
          } catch (wK) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: KK.enqueuedAt || Date.now(),
              attempt: KK.attempt + 1,
              rrwebMethod: KK.rrwebMethod
            }) : ar.warn("could not emit queued rrweb event.", wK, KK), !1
          }
        }
        Vt(KK, wK) {
          return this.yn(Xr((() => rr().addCustomEvent(KK, wK))))
        }
        bn() {
          var KK;
          return this.ae && !0 === (null === (KK = this._instance.config.session_recording) || void 0 === KK ? void 0 : KK.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(KK) {
          if (!this.bn()) return !1;
          try {
            const wK = rr();
            return !!wK && (wK.addCustomEvent("$json_ld", KK), this.bn())
          } catch (KK) {
            return !1
          }
        }
        kn() {
          let KK = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var wK;
            return null === (wK = this._n) || void 0 === wK ? void 0 : wK.scan(KK)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !pa) return;
            const KK = new URL(pa.location.href),
              wK = this.mn(KK.origin + KK.pathname + KK.search);
            this.xn !== wK && (this.xn = wK, this.Vt("$url_changed", {
              href: wK
            }))
          } catch (KK) {}
        }
        Cn() {
          if (this.ce.length) {
            const KK = [...this.ce];
            this.ce = [], KK.forEach((KK => {
              Date.now() - KK.enqueuedAt > 2e3 || this.yn(KK)
            }))
          }
        }
        jt() {
          return this.yn(Xr((() => rr().takeFullSnapshot())))
        }
        get In() {
          var KK, wK, iK;
          if ((null === (KK = this.re) || void 0 === KK ? void 0 : KK.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var pK;
            const KK = null === (pK = this._instance.config.session_recording) || void 0 === pK ? void 0 : pK.trigger_pending_buffer_interval_millis;
            return ua(KK) && Number.isFinite(KK) && KK >= 1e3 && 36e5 >= KK ? KK : 6e4
          }
          return null !== (wK = null === (iK = this._instance.config.session_recording) || void 0 === iK ? void 0 : iK.full_snapshot_interval_millis) && void 0 !== wK ? wK : 3e5
        }
        Mn() {
          if (this.Tn && clearInterval(this.Tn), !0 === this.de) return;
          const KK = this.In;
          KK && (this.Tn = setInterval((() => {
            this.jt()
          }), KK))
        }
        Bt(KK) {
          "event" === KK && this.Rn(), !this.Y.urlBlocked && ["sampled", "active"].includes(this.status) && this.Mn()
        }
        En() {
          var KK;
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (KK = this._n) || void 0 === KK || KK.scan(), clearInterval(this.Tn), ar.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var KK;
          this.Y.urlBlocked && (null === (KK = this._n) || void 0 === KK || KK.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), ar.info("recording resumed"))
        }
        $n(KK, wK) {
          var iK;
          if ("event" === KK && this.Rn(), !this.ue && (null === (iK = this.re) || void 0 === iK ? void 0 : iK.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var pK, aK;
              const iK = "url" === KK ? mA : TA;
              null === (pK = this._instance.persistence) || void 0 === pK || pK.register({
                [iK]: this.sessionId
              }), null === (aK = this.re) || void 0 === aK || aK.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(KK + "_trigger_matched", {
                ["url" === KK ? "matchedUrl" : "matchedEvent"]: wK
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
          const KK = this._instance.get_property("$session_recording_remote_config");
          if (!KK) return;
          let wK;
          try {
            wK = ja(KK) ? KK : JSON.parse(KK)
          } catch (KK) {
            return void ar.warn("persisted remote config for session recording is invalid and will be ignored", KK)
          }
          if (!this.isStarted && !this.Ue) {
            var iK;
            const pK = null !== (iK = wK.cache_timestamp) && void 0 !== iK ? iK : Date.now();
            if (Date.now() - pK > 36e5) return void ar.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: pK,
              persistedConfig: KK
            })
          }
          return wK
        }
        On(KK, wK, iK) {
          this._instance.get_property(KK) && (wK(), iK())
        }
        start(KK) {
          var wK, iK;
          const pK = this.ne;
          if (!pK) return void ar.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const KK = !1 !== this.de && !this.we;
            this.Ke(KK ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = KK, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: aK,
            windowId: AK,
            sessionStartTimestamp: XK
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = aK, this.je = AK, this._sessionStartTimestamp = XK, this.Ln(), null === (wK = this._instance.persistence) || void 0 === wK || wK.unregister("$debug_first_full_snapshot_timestamp"), (null == pK ? void 0 : pK.endpoint) && (this.oe = null == pK ? void 0 : pK.endpoint), this.re = 2 === (null == pK ? void 0 : pK.version) && (null == pK ? void 0 : pK.triggerGroups) && pK.triggerGroups.length > 0 ? new CV(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new bV(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(pK), null === (iK = this.Wt) || void 0 === iK || iK.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((KK, wK) => this.$n(KK, wK))), this.On(ZA, (() => {
            this.overrideSampling()
          }), (() => {
            var KK;
            return null === (KK = this._instance.persistence) || void 0 === KK ? void 0 : KK.unregister(ZA)
          })), this.On(xA, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var KK;
            return null === (KK = this._instance.persistence) || void 0 === KK ? void 0 : KK.unregister(xA)
          })), this.On(zA, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var KK;
            return null === (KK = this._instance.persistence) || void 0 === KK ? void 0 : KK.unregister(zA)
          })), this.On(yA, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var KK;
            return null === (KK = this._instance.persistence) || void 0 === KK ? void 0 : KK.unregister(yA)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (oa(pa, "beforeunload", this.Ze), oa(pa, "pagehide", this.en), oa(pa, "offline", this.nn), oa(pa, "online", this.rn), oa(Aa, "visibilitychange", this.sn), !this.De && sa(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && sa(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((KK, wK, iK) => {
              var pK;
              null === (pK = this.Ne) || void 0 === pK || pK.call(this), this.Ne = void 0, this.qe(KK, wK, iK)
            }))
          })) : sa(this.Yt.on) || ar.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), Pa(this.Le) && (this.Le = this._instance.on("eventCaptured", (KK => {
            try {
              if ("$pageview" === KK.event) {
                const wK = (null == KK ? void 0 : KK.properties.$current_url) ? this.mn(KK.properties.$current_url) : "";
                if (!wK) return;
                this.Vt("$pageview", {
                  href: wK
                })
              }
            } catch (KK) {
              ar.error("Could not add $pageview to rrweb session", KK)
            }
          }))), "active" === this.status && this.qt(KK || "recording_initialized"))
        }
        Fn() {
          var KK, wK, iK, pK, aK, AK;
          null == pa || pa.removeEventListener("beforeunload", this.Ze), null == pa || pa.removeEventListener("pagehide", this.en), null == pa || pa.removeEventListener("offline", this.nn), null == pa || pa.removeEventListener("online", this.rn), null == Aa || Aa.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (KK = this.Le) || void 0 === KK || KK.call(this), this.Le = void 0, null === (wK = this.Wt) || void 0 === wK || wK.call(this), this.Wt = void 0, null === (iK = this.De) || void 0 === iK || iK.call(this), this.De = void 0, null === (pK = this.Fe) || void 0 === pK || pK.call(this), this.Fe = void 0, null === (aK = this.Ne) || void 0 === aK || aK.call(this), this.Ne = void 0, null === (AK = this.re) || void 0 === AK || AK.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var KK, wK;
          null === (KK = this.Bn) || void 0 === KK || KK.stop(), this.ce = [], null === (wK = this._n) || void 0 === wK || wK.stop(), this._n = void 0, this.ae = !1;
          try {
            var iK;
            null === (iK = this.se) || void 0 === iK || iK.call(this)
          } catch (KK) {
            ar.warn("could not stop rrweb", KK)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const KK = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            KK === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), ar.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), ar.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), ar.info("stopped")
        }
        Un() {
          this.Ke(void 0, {
            preserveLogDedup: this.Ue
          }), this.ye = !1
        }
        flushBeforeIdentityReset() {
          (this.isStarted || this.Pe) && (this.Xe(), this.Ye())
        }
        He(KK) {
          this.Ue = !0, this.le = Date.now();
          try {
            var wK, iK;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (wK = Vr()) || void 0 === wK || null === (iK = wK.resetSnapshotCostState) || void 0 === iK || iK.call(wK), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(KK ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(KK) {
          let {
            preserveLogDedup: wK = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !ta(KK), this.Hn = KK, ta(KK)) return void(wK || (this.Vn = void 0));
          if (this.Ue) return;
          const iK = `${this.sessionId}:${KK}`;
          iK !== this.Vn && (this.Vn = iK, ar.info(`holding buffer: ${KK}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: KK = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, KK && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), ar.info("discarded")
        }
        Qn(KK, wK, iK, pK, aK) {
          if (-1 === iK) return this.me += 1, void ar.warn("could not stringify event - dropping it to keep the rest of the recording");
          const AK = {
            $snapshot_bytes: iK,
            $snapshot_data: wK,
            $session_id: pK,
            $window_id: aK
          };
          "disabled" !== this.status ? (this.Zn(KK, pK), this.Jn(AK)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (KK) {
            this.Se || (this.Se = !0, ar.error("could not track full snapshot cost", KK))
          }
        }
        Xn() {
          var KK, wK;
          const iK = null === (KK = Vr()) || void 0 === KK || null === (wK = KK.getLastSnapshotCost) || void 0 === wK ? void 0 : wK.call(KK);
          iK && iK !== this.Wn && (this.Wn = iK, 500 > iK.durationMs || ar.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(iK.durationMs),
            stylesheetMs: Math.round(iK.stylesheetMs),
            nodeCount: iK.nodeCount,
            cssRuleCount: iK.cssRuleCount,
            nonDeferrableCssRuleCount: iK.nonDeferrableCssRuleCount,
            deferredStylesheetCount: iK.deferredStylesheetCount
          }))
        }
        Zn(KK, wK) {
          2 !== KK.type ? 3 === KK.type && (ta(this.Te) || this.Te === wK || this.Re === wK || (this.Re = wK, ar.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: wK
          }), this.jt())) : this.Te = wK
        }
        Yn(KK) {
          KK.counted && KK.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), KK.counted = !1, this.Ae = this.Ae.filter((wK => wK !== KK))
        }
        ti(KK, wK, iK) {
          KK.processed || KK.generation !== this.Oe || (KK.processed = !0, this.Qn(KK.event, wK, iK, KK.targetSessionId, KK.targetWindowId))
        }
        ei(KK) {
          try {
            let wK, iK = KK.event;
            if (KK.compressionEnabled) try {
              ({
                event: iK,
                size: wK
              } = Lr(KK.event))
            } catch (KK) {
              ar.warn("could not process queued compression event - will use uncompressed event", KK)
            }
            ta(wK) && (wK = JX(KK.event));
            try {
              this.ti(KK, iK, wK)
            } catch (KK) {
              ar.warn("could not capture queued compression event", KK)
            }
          } finally {
            this.Yn(KK)
          }
        }
        Xe() {
          [...this.Ae].forEach((KK => {
            try {
              this.ei(KK)
            } catch (KK) {
              ar.warn("could not drain queued compression event", KK)
            }
          }))
        }
        ni(KK, wK, iK, pK) {
          var aK = this;
          const XK = {
            event: KK,
            compressionEnabled: wK,
            targetSessionId: iK,
            targetWindowId: pK,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(XK), this.$e += 1;
          const VK = (rK = AK((function*() {
            try {
              if (XK.processed) return;
              let iK, pK;
              try {
                const aK = wK ? Yr(KK) ? yield function(KK) {
                  return Hr.apply(this, arguments)
                }(KK): Lr(KK): {
                  event: KK,
                  size: JX(KK)
                };
                iK = aK.event, pK = aK.size
              } catch (wK) {
                ar.warn("could not process queued compression event - will use uncompressed event", wK), iK = KK, pK = JX(KK)
              }
              aK.ti(XK, iK, pK)
            } finally {
              aK.Yn(XK)
            }
          })), function() {
            return rK.apply(this, arguments)
          });
          var rK;
          this.jn = this.jn ? this.jn.catch((() => {})).then(VK) : VK()
        }
        onRRwebEmit(KK) {
          var wK, iK, pK, aK, AK, XK, VK, rK, QK, WK, UK, vK;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !KK || !ja(KK)) return;
          if (4 === KK.type) {
            const wK = this.mn(KK.data.href);
            if (this.xn = wK, !wK) return;
            KK.data.href = wK
          } else this.Sn();
          if (null === (wK = this.re) || void 0 === wK || wK.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((KK, wK) => this.$n(KK, wK))), this.Y.urlBlocked && (5 !== (WK = KK).type || "recording paused" !== WK.data.tag)) return;
          2 === KK.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (UK = this.Bn) || void 0 === UK || UK.reset(), null === (vK = this._instance.persistence) || void 0 === vK || vK.register_once({
            $debug_first_full_snapshot_timestamp: KK.timestamp
          }, void 0));
          const sK = 2 === KK.type && (null === (iK = this.re) || void 0 === iK ? void 0 : iK.hasPendingTriggers(this.sessionId));
          sK && this.ii();
          const jK = this.Bn ? this.Bn.throttleMutations(KK) : KK;
          if (!jK) return void(!0 === this.de && this.he++);
          const tK = function(KK) {
              const wK = KK;
              if (wK && ja(wK) && 6 === wK.type && ja(wK.data) && "rrweb/console@1" === wK.data.plugin) {
                wK.data.payload.payload.length > 10 && (wK.data.payload.payload = wK.data.payload.payload.slice(0, 10), wK.data.payload.payload.push("...[truncated]"));
                const iK = [];
                for (let KK = 0; wK.data.payload.payload.length > KK; KK++) iK.push(wK.data.payload.payload[KK] && wK.data.payload.payload[KK].length > 2e3 ? wK.data.payload.payload[KK].slice(0, 2e3) + "...[truncated]" : wK.data.payload.payload[KK]);
                return wK.data.payload.payload = iK, KK
              }
              return KK
            }(jK),
            RK = function(KK) {
              return br(KK) ? KK.data.payload : null
            }(tK),
            cK = function(KK) {
              return Cr(KK) ? KK.data.payload : null
            }(tK),
            PK = function(KK) {
              return Nr(KK) ? KK.data.payload : null
            }(tK);
          RK || cK ? (null == RK ? void 0 : RK.lastActivityTimestamp) && (tK.timestamp = RK.lastActivityTimestamp) : (null == PK ? void 0 : PK.sessionId) || this.ri(tK);
          const uK = null !== (pK = null !== (aK = null !== (AK = null == RK ? void 0 : RK.currentSessionId) && void 0 !== AK ? AK : null == cK ? void 0 : cK.nextSessionId) && void 0 !== aK ? aK : null == PK ? void 0 : PK.sessionId) && void 0 !== pK ? pK : this.Xt,
            YK = null !== (XK = null !== (VK = null !== (rK = null == RK ? void 0 : RK.currentWindowId) && void 0 !== rK ? rK : null == cK ? void 0 : cK.nextWindowId) && void 0 !== VK ? VK : null == PK ? void 0 : PK.windowId) && void 0 !== XK ? XK : this.je;
          if (!0 === this.de && ! function(KK) {
              return Nr(KK) || br(KK) || Cr(KK)
            }(tK)) return void(function(KK) {
            return 2 === KK.type || 4 === KK.type || 3 === KK.type && 9 !== KK.data.source
          }(tK) && this.he++);
          2 === tK.type && (this.he = 0), PK && (tK.timestamp = PK.lastActivityTimestamp + PK.threshold);
          const qK = this.ae;
          this.ae = !0, sK ? this.kn(!0) : qK || this.kn();
          const gK = null === (QK = this._instance.config.session_recording.compress_events) || void 0 === QK || QK;
          if (5 === tK.type && "$json_ld" === tK.data.tag) {
            let wK;
            try {
              wK = pa ? this.mn(pa.location.href) : void 0
            } catch (KK) {}
            tK.data.href = wK
          }
          if (this.$e > 0 || gK && Yr(tK)) return void this.ni(tK, gK, uK, YK);
          const {
            event: IK,
            size: LK
          } = gK ? Lr(tK) : {
            event: tK,
            size: JX(tK)
          };
          this.Qn(tK, IK, LK, uK, YK)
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
          }) : VX
        }
        log(KK) {
          let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var iK;
          null === (iK = this._instance.sessionRecording) || void 0 === iK || iK.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: wK,
                trace: [],
                payload: [JSON.stringify(KK)]
              }
            },
            timestamp: Date.now()
          })
        }
        overrideLinkedFlag() {
          this.et.linkedFlagSeen = !0, this.jt(), this.Rn(), this.qt("linked_flag_overridden")
        }
        overrideSampling() {
          var KK;
          null === (KK = this._instance.persistence) || void 0 === KK || KK.register({
            $session_is_sampled: this.sessionId,
            $replay_sample_rate: null
          }), this.jt(), this.Rn(), this.qt("sampling_overridden")
        }
        overrideTrigger(KK) {
          this.$n(KK), this.Rn()
        }
        oi() {
          try {
            var KK;
            const wK = null == pa || null === (KK = pa.location) || void 0 === KK ? void 0 : KK.href;
            if (!wK) return;
            const iK = this.mn(wK);
            if (!iK) return;
            return new URL(iK).hostname || void 0
          } catch (KK) {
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
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((KK => 5 === (null == KK ? void 0 : KK.type) && !br(KK) && !Cr(KK)))
        }
        li() {
          var KK, wK;
          return null !== (KK = null === (wK = this.re) || void 0 === wK ? void 0 : wK.getPendingTriggerConditions(this.sessionId)) && void 0 !== KK ? KK : []
        }
        ui(KK) {
          if ("buffering" !== KK) return ta(this.ci) || this._instance.register_for_session({
            [KX]: []
          }), void(this.ci = void 0);
          const wK = this.li();
          if (0 === wK.length) return ta(this.ci) || this._instance.register_for_session({
            [KX]: []
          }), void(this.ci = void 0);
          const iK = wK.join(", "),
            pK = `${this.sessionId}:${iK}`;
          pK !== this.ci && (this.ci = pK, this._instance.register_for_session({
            [KX]: wK
          }), ar.info(`buffering: ${iK}`))
        }
        di() {
          var KK;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (KK = this._instance.persistence) || void 0 === KK ? void 0 : KK.hi) && RV.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, RV.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const KK = RV.Dt(this.an);
          RV.Pt(this.an), ja(KK) && va(KK.data) && 0 !== KK.data.length && va(KK.sizes) && KK.sizes.length === KK.data.length && ua(KK.size) && KK.sessionId === this.Xt && KK.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = KK))
        }
        Ye() {
          let KK = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var wK;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (KK && this.fi(), this.Rt);
          const iK = this.Rt;
          null === (wK = this.re) || void 0 === wK || wK.ensureSamplingDecision(this.sessionId);
          const aK = this.Ge(),
            AK = this.status;
          if (this.ui(AK), "buffering" === AK || "paused" === AK || "disabled" === AK || aK) return !KK || "active" !== AK && "sampled" !== AK || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== iK) return this.Rt;
          if (iK.data.length > 0) {
            var XK;
            const KK = this.oi();
            OX(iK).forEach((wK => {
              try {
                var iK;
                null === (iK = this.Be) || void 0 === iK || iK.trackSize(wK.sessionId, wK.size), this.mi(pK(pK(pK(pK({
                  $snapshot_bytes: wK.size,
                  $snapshot_data: wK.data,
                  $session_id: wK.sessionId,
                  $window_id: wK.windowId,
                  $lib: cV.LIB_NAME,
                  $lib_version: cV.LIB_VERSION,
                  $snapshot_host: KK
                }, this.fe > 0 ? {
                  $sdk_debug_replay_throttled_mutations_dropped: this.fe
                } : {}), this.ve > 0 ? {
                  $sdk_debug_replay_oversized_mutations_dropped: this.ve
                } : {}), this.pe > 0 ? {
                  $sdk_debug_replay_oversized_mutation_bytes_dropped: this.pe
                } : {}), this.me > 0 ? {
                  $sdk_debug_replay_unstringifiable_events_dropped: this.me
                } : {}))
              } catch (KK) {
                ar.warn("could not capture snapshot chunk - skipping it", KK)
              }
            })), ta(this.pi) || (RV.Pt(this.an), this.pi = void 0), null === (XK = this.re) || void 0 === XK || XK.onFlushComplete()
          }
          return this.tn()
        }
        Jn(KK) {
          var wK;
          const iK = 2 + ((null === (wK = this.Rt) || void 0 === wK ? void 0 : wK.data.length) || 0),
            pK = KK.$session_id,
            aK = this.Rt.sessionId !== pK;
          if (aK || !0 !== this.de && !this.ge && this.Rt.size + KK.$snapshot_bytes + iK > 943718.4) {
            const wK = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== wK) return;
            aK && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = pK, this.Rt.windowId = KK.$window_id
          }
          this.ge && (this.be || this.Rt.size + KK.$snapshot_bytes + iK > 943718.4) ? this.be = !0 : (this.Rt.size += KK.$snapshot_bytes, this.Rt.data.push(KK.$snapshot_data), this.Rt.sizes.push(KK.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
        }
        mi(KK) {
          this._instance.capture("$snapshot", KK, {
            _url: this._instance.requestRouter.endpointFor("api", this.oe),
            _noTruncate: !0,
            _batchKey: "recordings",
            skip_client_rate_limiting: !0
          })
        }
        get Qe() {
          var KK, wK;
          const iK = null === (KK = this.Rt) || void 0 === KK ? void 0 : KK.data[(null === (wK = this.Rt) || void 0 === wK ? void 0 : wK.data.length) - 1];
          return iK ? iK.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let KK = -1;
          for (let wK = this.Rt.data.length - 1; wK >= 0; wK--)
            if (4 === this.Rt.data[wK].type) {
              KK = wK;
              break
            } return 0 > KK ? this.tn() : (this.Rt.data = this.Rt.data.slice(KK), this.Rt.sizes = this.Rt.sizes.slice(KK), this.Rt.size = this.Rt.sizes.reduce(((KK, wK) => KK + wK), 0), this.Rt)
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
        qt(KK, wK) {
          this._instance.register_for_session({
            [XX]: KK
          }), ar.info(KK.replace("_", " "), wK), "session_id_changed" !== KK && this.Vt("$recording_started", pK({
            reason: KK
          }, wK))
        }
        gi(KK) {
          var wK;
          return 3 === KK.type && -1 !== Ar.indexOf(null === (wK = KK.data) || void 0 === wK ? void 0 : wK.source)
        }
        ri(KK) {
          const wK = this.gi(KK);
          wK || !0 === this.de || KK.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: KK.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: iK,
            sessionId: pK
          } = this.Yt.checkAndGetSessionAndWindowId(!wK, KK.timestamp);
          let aK = !1;
          if (wK && (this.le = KK.timestamp, this.de)) {
            const wK = "unknown" === this.de;
            this.de = !1, wK || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: KK.type
            }), aK = !0)
          }
          const AK = this.Xt !== pK,
            XK = this.je !== iK;
          if (this.je = iK, this.Xt = pK, AK || XK) {
            const KK = AK && !1 !== this.de;
            KK && (this.de = "unknown"), this.He(KK)
          } else if (wK && this.Rn(), aK) {
            var VK;
            const KK = ["sampled", "active"].includes(this.status) || (null === (VK = this.re) || void 0 === VK ? void 0 : VK.hasPendingTriggers(this.sessionId));
            this.he > 0 && KK && this.jt(), this.kn(), this.Mn()
          }
        }
        ze() {
          var KK;
          null === (KK = this.re) || void 0 === KK || KK.clearConditionalRecordingPersistence()
        }
        get sdkDebugProperties() {
          var KK;
          return {
            $recording_status: this.status,
            $sdk_debug_replay_flush_hold_reason: this.Hn,
            $sdk_debug_replay_internal_buffer_length: this.Rt.data.length,
            $sdk_debug_replay_internal_buffer_size: this.Rt.size,
            $sdk_debug_session_start: this._sessionStartTimestamp,
            $sdk_debug_replay_flushed_size: null === (KK = this.Be) || void 0 === KK ? void 0 : KK.currentTrackedSize(this.sessionId),
            $sdk_debug_replay_rrweb_error: this.ke,
            [aX]: this.yi,
            [AX]: this._e
          }
        }
        get yi() {
          var KK, wK, iK;
          return !!this.se && (null === (KK = null === (wK = rr()) || void 0 === wK || null === (iK = wK.isRecording) || void 0 === iK ? void 0 : iK.call(wK)) || void 0 === KK || KK)
        }
        Dn() {
          var KK;
          if (this.se) return;
          this._e = !0;
          const wK = {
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
            iK = this._instance.config.session_recording;
          for (const [WK, UK] of Object.entries(iK || {}))
            if (WK in wK)
              if ("maskInputOptions" === WK) wK.maskInputOptions = pK({
                password: !0
              }, UK);
              else if ("sampling" === WK) {
            const KK = null != UK ? UK : {},
              iK = {};
            ta(KK.mousemove) || (iK.mousemove = KK.mousemove), ta(KK.mouseInteraction) || (iK.mouseInteraction = KK.mouseInteraction), wK.sampling = iK
          } else wK[WK] = UK;
          var aK, AK, XK, VK;
          !0 === (null == iK ? void 0 : iK.captureJsonLd) && !0 !== wK.slimDOMOptions && "all" !== wK.slimDOMOptions && (wK.slimDOMOptions = pK(pK({}, wK.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (wK.recordCanvas = !0, wK.sampling = pK(pK({}, wK.sampling), {}, {
            canvas: this.dn.fps
          }), wK.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, wK.canvasResolutionScale = this.cn, wK.canvasMasking = {
            configured: () => {
              var KK;
              return sa(null === (KK = this._instance.config.session_recording) || void 0 === KK || null === (KK = KK.canvasCapture) || void 0 === KK ? void 0 : KK.maskRegionsFn)
            },
            regionsFn: KK => {
              var wK;
              const iK = null === (wK = this._instance.config.session_recording) || void 0 === wK || null === (wK = wK.canvasCapture) || void 0 === wK ? void 0 : wK.maskRegionsFn;
              if (sa(iK)) try {
                var pK;
                return null !== (pK = iK(KK)) && void 0 !== pK ? pK : null
              } catch (KK) {
                return this.Ie || (this.Ie = !0, ar.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", KK)), null
              }
            }
          }), this.ln && (wK.maskAllInputs = null === (aK = this.ln.maskAllInputs) || void 0 === aK || aK, wK.maskTextSelector = null !== (AK = this.ln.maskTextSelector) && void 0 !== AK ? AK : void 0, wK.blockSelector = null !== (XK = this.ln.blockSelector) && void 0 !== XK ? XK : void 0, wK.maskAllElementAttributes = null !== (VK = this.ln.maskAllElementAttributes) && void 0 !== VK && VK), wK.maskAllElementAttributes && wK.maskAttributeFn && (wK.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, ar.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const rK = rr();
          if (!rK) return void ar.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (KK = this.Bn) && void 0 !== KK ? KK : new jV(rK, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (KK, wK) => {
              const iK = `Too many mutations on node '${KK}'. Rate limiting. This could be due to SVG animations or something similar`;
              ar.info(iK, {
                node: wK
              }), this.log("[SessionRecording] " + iK, "warn")
            },
            onDroppedAttributeMutations: KK => this.fe += KK,
            bytesRefillRate: this._instance.config.session_recording.__mutationBytesRefillRate,
            bytesBucketSize: this._instance.config.session_recording.__mutationBytesBucketSize,
            resyncIntervalMs: this.In,
            onDroppedOversizedMutation: KK => {
              0 === this.ve && this.log("[SessionRecording] Dropped an oversized DOM mutation to keep the recording playable. The recording will resync with a full snapshot.", "warn"), this.ve += 1, this.pe += KK
            },
            requestFullSnapshot: () => this.jt()
          });
          const QK = this.vn();
          if (this.se = rK(pK(pK({
              emit: KK => {
                this.onRRwebEmit(KK)
              },
              plugins: QK,
              errorHandler: (KK, wK) => "rrweb" === wK && (this.Me || (this.Me = !0, ar.error("rrweb internal error - recording will continue but may be incomplete", KK)), !0)
            }, wK), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void ar.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == iK ? void 0 : iK.captureJsonLd) && Aa && (null == pa ? void 0 : pa.MutationObserver) && !this._n && (this._n = function(KK, wK, iK) {
            const pK = new WeakMap,
              aK = iK.getCaptureState || (() => !0);
            let AK = JV;
            const XK = function(KK, wK) {
                const iK = wK.attributeFilter;
                return wK.maskAllElementAttributes || wK.maskAttributeFn || (null == iK ? void 0 : iK.length) && !iK.includes("id") ? dV : iK => {
                  const pK = KK.getElementById(iK);
                  return !!pK && "SCRIPT" !== pK.nodeName && (!wK.isRecordedElement || wK.isRecordedElement(pK)) && !wr(pK, wK.blockClass, wK.blockSelector)
                }
              }(KK, iK),
              VK = wK => {
                try {
                  const VK = aK();
                  if (!AK || !1 === VK || !wK.isConnected || wK.ownerDocument !== KK || function(KK, wK) {
                      return wr(KK, wK.blockClass, wK.blockSelector) || wr(KK, wK.maskTextClass, wK.maskTextSelector)
                    }(wK, iK)) return;
                  const rK = function(KK) {
                    let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dV,
                      iK = arguments.length > 2 ? arguments[2] : void 0;
                    if (!KK || KK.length > JV) return null;
                    try {
                      const pK = JSON.parse(KK),
                        aK = {
                          maskUrl: iK,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        AK = va(pK) ? pK.map((KK => nV(KK, wK, aK))) : nV(pK, wK, aK);
                      if (aK.exceeded || ca(AK) || va(AK) && (!AK.length || AK.some(ca))) return null;
                      const XK = JSON.stringify(AK);
                      return XK.length > 2e4 ? null : [AK, XK]
                    } catch (KK) {
                      return null
                    }
                  }(wK.text, XK, iK.maskUrl);
                  if (!rK) return void pK.delete(wK);
                  const [QK, WK] = rK;
                  if (ca(VK)) return void pK.set(wK, WK);
                  if (pK.get(wK) !== WK) {
                    if (WK.length > AK) return void(AK = 0);
                    iK.emit(QK) && (pK.set(wK, WK), AK -= WK.length)
                  }
                } catch (KK) {
                  return
                }
              };
            try {
              const iK = new wK((KK => {
                try {
                  if (!AK || !1 === aK()) return;
                  const wK = KK => {
                    for (const wK of ir(KK)) VK(wK)
                  };
                  for (const iK of KK)
                    if ("childList" === iK.type) BV(iK.target) && VK(iK.target), iK.addedNodes.forEach(wK);
                    else if ("characterData" === iK.type) {
                    const KK = iK.target.parentNode;
                    KK && BV(KK) && VK(KK)
                  } else "attributes" === iK.type && BV(iK.target) && VK(iK.target)
                } catch (KK) {
                  return
                }
              }));
              return iK.observe(KK, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let wK = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  AK && !1 !== aK() && ir(KK.documentElement).forEach((KK => {
                    wK && pK.delete(KK), VK(KK)
                  }))
                },
                stop: () => iK.disconnect()
              }
            } catch (KK) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(Aa, pa.MutationObserver, {
            maskUrl: KK => this.mn(KK),
            attributeFilter: wK.attributeFilter,
            blockClass: wK.blockClass,
            blockSelector: wK.blockSelector,
            isRecordedElement: KK => rK.mirror.getId(KK) > 0,
            maskAllElementAttributes: wK.maskAllElementAttributes,
            maskAttributeFn: wK.maskAttributeFn,
            maskTextClass: wK.maskTextClass,
            maskTextSelector: wK.maskTextSelector,
            getCaptureState: () => {
              var KK;
              return !0 !== (null === (KK = this._instance.config.session_recording) || void 0 === KK ? void 0 : KK.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: KK => this.wn(KK)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = Ya(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: wK,
            activePlugins: QK.map((KK => null == KK ? void 0 : KK.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(KK, wK) {
          return this.Vt(KK, wK)
        }
      };
      ra.__PosthogExtensions__ = ra.__PosthogExtensions__ || {}, ra.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: KK => ({
          name: "rrweb/console@1",
          observer: ia,
          options: KK
        }),
        getRecordNetworkPlugin: KK => ({
          name: "rrweb/network@1",
          observer: FA,
          options: KK
        })
      }, ra.__PosthogExtensions__.rrweb = {
        record: Fp,
        version: "v2",
        wasMaxDepthReached: () => ii,
        resetMaxDepthState() {
          ii = !1, wi = !1
        },
        getLastSnapshotCost: () => FK,
        getMutationCost: () => pK({}, SK),
        getDeferredStylesheetStats: () => pK({}, mK),
        getDiscardedDurationSamples: () => DK,
        getObserverInitFailures: () => ni.size ? Array.from(ni) : void 0,
        resetSnapshotCostState() {
          dK = 0, fK = 0, eK = 0, CK = 0, DK = 0, oK = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, FK = null, ZK = null, xK = [], yK = 0, zK = 0, SK = {
            slowestBatchMs: 0
          }, mK = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, ra.__PosthogExtensions__.initSessionRecording = (KK, wK) => new Dr(KK, wK)
    }()
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);