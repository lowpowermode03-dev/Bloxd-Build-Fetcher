export const id = 71;
export const ids = [71];
export const modules = {
  42839: () => {
    ! function() {
      function VV(GV) {
        return (VV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
          return typeof VV
        } : function(VV) {
          return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
        })(GV)
      }

      function GV(GV, FV, kV) {
        return (FV = function(GV) {
          var FV = function(GV) {
            if ("object" != VV(GV) || !GV) return GV;
            var FV = GV[Symbol.toPrimitive];
            if (void 0 !== FV) {
              var kV = FV.call(GV, "string");
              if ("object" != VV(kV)) return kV;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(GV)
          }(GV);
          return "symbol" == VV(FV) ? FV : FV + ""
        }(FV)) in GV ? Object.defineProperty(GV, FV, {
          value: kV,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : GV[FV] = kV, GV
      }

      function FV(VV, GV) {
        var FV = Object.keys(VV);
        if (Object.getOwnPropertySymbols) {
          var kV = Object.getOwnPropertySymbols(VV);
          GV && (kV = kV.filter((function(GV) {
            return Object.getOwnPropertyDescriptor(VV, GV).enumerable
          }))), FV.push.apply(FV, kV)
        }
        return FV
      }

      function kV(VV) {
        for (var kV = 1; arguments.length > kV; kV++) {
          var iV = null != arguments[kV] ? arguments[kV] : {};
          kV % 2 ? FV(Object(iV), !0).forEach((function(FV) {
            GV(VV, FV, iV[FV])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(iV)) : FV(Object(iV)).forEach((function(GV) {
            Object.defineProperty(VV, GV, Object.getOwnPropertyDescriptor(iV, GV))
          }))
        }
        return VV
      }

      function iV(VV, GV, FV, kV, iV, lV, fV) {
        try {
          var KV = VV[lV](fV),
            yV = KV.value
        } catch (VV) {
          return void FV(VV)
        }
        KV.done ? GV(yV) : Promise.resolve(yV).then(kV, iV)
      }

      function lV(VV) {
        return function() {
          var GV = this,
            FV = arguments;
          return new Promise((function(kV, lV) {
            var fV = VV.apply(GV, FV);

            function KV(VV) {
              iV(fV, kV, lV, KV, yV, "next", VV)
            }

            function yV(VV) {
              iV(fV, kV, lV, KV, yV, "throw", VV)
            }
            KV(void 0)
          }))
        }
      }
      const fV = ["type"];
      var KV = function(VV) {
          return VV[VV.DomContentLoaded = 0] = "DomContentLoaded", VV[VV.Load = 1] = "Load", VV[VV.FullSnapshot = 2] = "FullSnapshot", VV[VV.IncrementalSnapshot = 3] = "IncrementalSnapshot", VV[VV.Meta = 4] = "Meta", VV[VV.Custom = 5] = "Custom", VV[VV.Plugin = 6] = "Plugin", VV
        }({}),
        yV = function(VV) {
          return VV[VV.Mutation = 0] = "Mutation", VV[VV.MouseMove = 1] = "MouseMove", VV[VV.MouseInteraction = 2] = "MouseInteraction", VV[VV.Scroll = 3] = "Scroll", VV[VV.ViewportResize = 4] = "ViewportResize", VV[VV.Input = 5] = "Input", VV[VV.TouchMove = 6] = "TouchMove", VV[VV.MediaInteraction = 7] = "MediaInteraction", VV[VV.StyleSheetRule = 8] = "StyleSheetRule", VV[VV.CanvasMutation = 9] = "CanvasMutation", VV[VV.Font = 10] = "Font", VV[VV.Log = 11] = "Log", VV[VV.Drag = 12] = "Drag", VV[VV.StyleDeclaration = 13] = "StyleDeclaration", VV[VV.Selection = 14] = "Selection", VV[VV.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", VV[VV.CustomElement = 16] = "CustomElement", VV
        }({}),
        IV = function(VV) {
          return VV[VV.MouseUp = 0] = "MouseUp", VV[VV.MouseDown = 1] = "MouseDown", VV[VV.Click = 2] = "Click", VV[VV.ContextMenu = 3] = "ContextMenu", VV[VV.DblClick = 4] = "DblClick", VV[VV.Focus = 5] = "Focus", VV[VV.Blur = 6] = "Blur", VV[VV.TouchStart = 7] = "TouchStart", VV[VV.TouchMove_Departed = 8] = "TouchMove_Departed", VV[VV.TouchEnd = 9] = "TouchEnd", VV[VV.TouchCancel = 10] = "TouchCancel", VV
        }({}),
        dV = function(VV) {
          return VV[VV.Mouse = 0] = "Mouse", VV[VV.Pen = 1] = "Pen", VV[VV.Touch = 2] = "Touch", VV
        }({}),
        XV = function(VV) {
          return VV[VV["2D"] = 0] = "2D", VV[VV.WebGL = 1] = "WebGL", VV[VV.WebGL2 = 2] = "WebGL2", VV
        }({}),
        MV = function(VV) {
          return VV[VV.Play = 0] = "Play", VV[VV.Pause = 1] = "Pause", VV[VV.Seeked = 2] = "Seeked", VV[VV.VolumeChange = 3] = "VolumeChange", VV[VV.RateChange = 4] = "RateChange", VV
        }({}),
        LV = function(VV) {
          return VV[VV.Document = 0] = "Document", VV[VV.DocumentType = 1] = "DocumentType", VV[VV.Element = 2] = "Element", VV[VV.Text = 3] = "Text", VV[VV.CDATA = 4] = "CDATA", VV[VV.Comment = 5] = "Comment", VV
        }({});

      function jV(VV, GV) {
        return -1 !== VV.indexOf(GV)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var RV = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${RV.source}`, "i"), new RegExp(RV.source, "gi"), "0".repeat(32), "0".repeat(16);
      var eV = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        gV = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        YV = {};

      function wV(VV) {
        if (YV[VV]) return YV[VV];
        const GV = function(VV) {
            var GV, FV;
            const kV = null === (GV = globalThis) || void 0 === GV || null === (GV = GV.Zone) || void 0 === GV || null === (FV = GV.__symbol__) || void 0 === FV ? void 0 : FV.call(GV, VV);
            return kV && globalThis[kV] ? globalThis[kV] : void 0
          }(VV) || globalThis[VV],
          FV = GV.prototype,
          kV = VV in eV ? eV[VV] : void 0,
          iV = Boolean(kV && kV.every((VV => {
            var GV;
            return Boolean(null === (GV = Object.getOwnPropertyDescriptor(FV, VV)) || void 0 === GV || null === (GV = GV.get) || void 0 === GV ? void 0 : GV.toString().includes("[native code]"))
          }))),
          lV = VV in gV ? gV[VV] : void 0,
          fV = Boolean(lV && lV.every((VV => {
            var GV;
            return "function" == typeof FV[VV] && (null === (GV = FV[VV]) || void 0 === GV ? void 0 : GV.toString().includes("[native code]"))
          })));
        if (iV && fV) return YV[VV] = GV.prototype, GV.prototype;
        const KV = document.createElement("iframe");
        KV.style.display = "none";
        let yV = !1;
        try {
          document.body.appendChild(KV);
          const kV = KV.contentWindow;
          if (!kV) return GV.prototype;
          const iV = kV[VV].prototype;
          return iV ? (jV(IV = navigator.userAgent, "AppleWebKit") && !jV(IV, "Chrome") && (KV.classList.add("rr-block", "ph-no-capture"), KV.setAttribute("__rrwebUntaintedPrototype", VV), yV = !0), YV[VV] = iV) : FV
        } catch (VV) {
          return FV
        } finally {
          !yV && KV.parentNode && document.body.removeChild(KV)
        }
        var IV
      }
      var oV = Object.create(null);

      function OV(VV, GV, FV) {
        var kV;
        const iV = oV[VV],
          lV = iV[FV];
        if (lV) return lV.call(GV);
        const fV = wV(VV),
          KV = null === (kV = Object.getOwnPropertyDescriptor(fV, FV)) || void 0 === kV ? void 0 : kV.get;
        return KV ? (iV[FV] = KV, KV.call(GV)) : GV[FV]
      }
      oV.Node = Object.create(null), oV.ShadowRoot = Object.create(null), oV.MutationObserver = Object.create(null), oV.Element = Object.create(null);
      var tV, qV = {};

      function AV(VV, GV, FV) {
        const kV = `${VV}.${String(FV)}`;
        if (qV[kV]) return qV[kV].bind(GV);
        const iV = wV(VV)[FV];
        return "function" != typeof iV ? GV[FV] : (qV[kV] = iV, iV.bind(GV))
      }

      function TV() {
        return wV("MutationObserver").constructor
      }

      function cV(VV, GV, FV) {
        try {
          if (!(GV in VV)) return () => {};
          const kV = VV[GV],
            iV = {
              next: kV
            },
            lV = FV((function() {
              for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
              return iV.next.apply(this, GV)
            }));
          return "function" == typeof lV && (lV.prototype = lV.prototype || {}, Object.defineProperties(lV, {
            __rrweb_original__: {
              enumerable: !1,
              value: kV
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: iV
            }
          })), VV[GV] = lV, () => {
            if (VV[GV] === lV) return void(VV[GV] = iV.next);
            const FV = VV => {
              var GV;
              return "function" == typeof VV ? null !== (GV = VV.__rrweb_layer__) && void 0 !== GV ? GV : VV.__posthog_layer__ : void 0
            };
            let kV = VV[GV],
              fV = FV(kV);
            for (; fV;) {
              if (fV.next === lV) return void(fV.next = iV.next);
              kV = fV.next, fV = FV(kV)
            }
          }
        } catch (VV) {
          return () => {}
        }
      }
      var pV = {
        childNodes: VV => OV("Node", VV, "childNodes"),
        parentNode: VV => OV("Node", VV, "parentNode"),
        parentElement: VV => OV("Node", VV, "parentElement"),
        textContent: VV => OV("Node", VV, "textContent"),
        isConnected(VV) {
          if (void 0 === tV) {
            var GV;
            const VV = null === (GV = Object.getOwnPropertyDescriptor(wV("Node"), "isConnected")) || void 0 === GV ? void 0 : GV.get;
            tV = (null == VV ? void 0 : VV.toString().includes("[native code]")) ? VV : null
          }
          return null == tV ? void 0 : tV.call(VV)
        },
        contains: (VV, GV) => AV("Node", VV, "contains")(GV),
        getRootNode: VV => AV("Node", VV, "getRootNode")(),
        host: VV => VV && "host" in VV ? OV("ShadowRoot", VV, "host") : null,
        styleSheets: VV => VV.styleSheets,
        shadowRoot: VV => VV && "shadowRoot" in VV ? OV("Element", VV, "shadowRoot") : null,
        querySelector: (VV, GV) => AV("Element", VV, "querySelector")(GV),
        querySelectorAll: (VV, GV) => AV("Element", VV, "querySelectorAll")(GV),
        mutationObserver: TV,
        patch: cV
      };

      function aV() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (VV) {}
        return Date.now()
      }
      var BV = 0,
        mV = 0;

      function DV() {
        BV += 1
      }

      function CV() {
        return BV
      }

      function UV(VV, GV) {
        return (GV !== BV || VV > 6e4) && (mV += 1, !0)
      }
      var JV = 0,
        EV = 0,
        uV = 0,
        rV = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        ZV = null,
        WV = null,
        vV = [],
        SV = 0,
        PV = 0,
        HV = {
          slowestBatchMs: 0
        },
        nV = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function xV(VV) {
        var GV;
        (JV += 1) > 1 || (rV = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, vV = [], SV = 0, WV = (GV = VV) && GV > 0 ? GV : null, EV = aV(), uV = BV)
      }

      function sV() {
        return 0 === JV ? ZV || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (JV -= 1) > 0 ? rV : (rV.durationMs = aV() - EV, rV.deferredStylesheetCount = SV, nV.deferredCount += SV, WV = null, UV(rV.durationMs, uV) ? rV : ZV = rV)
      }

      function NV(VV, GV, FV) {
        let kV = VV.length;
        if (FV >= 32) return kV;
        for (let iV = 0; VV.length > iV; iV++) {
          const lV = VV[iV];
          try {
            const VV = lV.cssRules;
            if (VV && VV.length) kV += NV(VV, GV, FV + 1);
            else if (GV && lV.styleSheet) {
              const VV = lV.styleSheet;
              if (!GV.has(VV)) {
                GV.add(VV);
                const iV = VV.rules || VV.cssRules;
                iV && (kV += NV(iV, GV, FV + 1))
              }
            }
          } catch (VV) {}
        }
        return kV
      }

      function zV(VV) {
        if (0 === JV) return;
        const GV = NV(VV, null, 0);
        rV.cssRuleCount += GV, PV > 0 && (rV.nonDeferrableCssRuleCount += GV)
      }

      function bV(VV) {
        PV += 1;
        try {
          return VV()
        } finally {
          PV -= 1
        }
      }

      function hV(VV) {
        JV > 0 && (rV.stylesheetMs += VV)
      }

      function QV(VV) {
        if (0 === JV || null === WV) return !1;
        const GV = rV.cssRuleCount - rV.nonDeferrableCssRuleCount;
        return GV >= WV || GV + function(VV) {
          try {
            const GV = VV && (VV.rules || VV.cssRules);
            if (!GV) return 0;
            const FV = new WeakSet;
            return FV.add(VV), NV(GV, FV, 0)
          } catch (VV) {
            return 0
          }
        }(VV) > WV
      }

      function VG() {
        const VV = vV;
        return vV = [], VV
      }

      function GG() {
        nV.failedCount += 1
      }

      function FG(VV) {
        VV > 0 && (nV.abandonedCount += VV)
      }

      function kG(VV) {
        return kG = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
          return typeof VV
        } : function(VV) {
          return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
        }, kG(VV)
      }

      function iG(VV, GV, FV) {
        return (GV = function(VV) {
          var GV = function(VV) {
            if ("object" != kG(VV) || !VV) return VV;
            var GV = VV[Symbol.toPrimitive];
            if (void 0 !== GV) {
              var FV = GV.call(VV, "string");
              if ("object" != kG(FV)) return FV;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(VV)
          }(VV);
          return "symbol" == kG(GV) ? GV : GV + ""
        }(GV)) in VV ? Object.defineProperty(VV, GV, {
          value: FV,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : VV[GV] = FV, VV
      }

      function lG(VV) {
        return VV.nodeType === VV.ELEMENT_NODE
      }

      function fG(VV) {
        const GV = VV && "host" in VV && "mode" in VV && pV.host(VV) || null;
        return Boolean(GV && "shadowRoot" in GV && pV.shadowRoot(GV) === VV)
      }

      function KG(VV) {
        return "[object ShadowRoot]" === {}.toString.call(VV)
      }

      function yG(VV) {
        return VV.includes(" background-clip: text;") && !VV.includes(" -webkit-background-clip: text;") && (VV = VV.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), VV
      }

      function IG(VV) {
        const {
          cssText: GV
        } = VV;
        if (3 > GV.split('"').length) return GV;
        const FV = ["@import", `url(${JSON.stringify(VV.href)})`];
        return "" === VV.layerName ? FV.push("layer") : VV.layerName && FV.push(`layer(${VV.layerName})`), VV.supportsText && FV.push(`supports(${VV.supportsText})`), VV.media.length && FV.push(VV.media.mediaText), FV.join(" ") + ";"
      }
      var dG = 0;

      function XG(VV) {
        const GV = 0 === dG,
          FV = GV ? aV() : 0;
        dG += 1;
        try {
          const GV = VV.rules || VV.cssRules;
          if (!GV) return null;
          zV(GV);
          let FV = VV.href;
          return !FV && VV.ownerNode && (FV = VV.ownerNode.baseURI), yG(Array.from(GV, (VV => MG(VV, FV))).join(""))
        } catch (VV) {
          return null
        } finally {
          dG -= 1, GV && hV(aV() - FV)
        }
      }

      function MG(VV, GV) {
        if (jG(VV)) {
          let GV;
          try {
            GV = XG(VV.styleSheet) || IG(VV)
          } catch (FV) {
            GV = VV.cssText
          }
          try {
            var FV;
            if (GV && (null === (FV = VV.styleSheet) || void 0 === FV ? void 0 : FV.href)) return BG(GV, VV.styleSheet.href)
          } catch (VV) {}
          return GV
        } {
          let FV = VV.cssText;
          return RG(VV) && VV.selectorText.includes(":") && (FV = LG(FV)), GV ? BG(FV, GV) : FV
        }
      }

      function LG(VV) {
        return VV.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function jG(VV) {
        return "styleSheet" in VV
      }

      function RG(VV) {
        return "selectorText" in VV
      }
      var eG = /^-?[A-Za-z_][\w-]*$/,
        gG = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
      var YG = class {
        constructor() {
          iG(this, "idNodeMap", new Map), iG(this, "nodeMetaMap", new WeakMap)
        }
        getId(VV) {
          var GV, FV;
          return VV && null !== (GV = null === (FV = this.getMeta(VV)) || void 0 === FV ? void 0 : FV.id) && void 0 !== GV ? GV : -1
        }
        QJ(VV) {
          return this.idNodeMap.get(VV) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(VV) {
          return this.nodeMetaMap.get(VV) || null
        }
        removeNodeFromMap(VV) {
          const GV = this.getId(VV);
          if (this.idNodeMap.delete(GV), VV.childNodes && VV.childNodes.forEach((VV => this.removeNodeFromMap(VV))), lG(VV)) {
            const GV = pV.shadowRoot(VV);
            GV && this.removeNodeFromMap(GV), "IFRAME" === VV.nodeName && VV.contentDocument && this.removeNodeFromMap(VV.contentDocument)
          }
        }
        has(VV) {
          return this.idNodeMap.has(VV)
        }
        hasNode(VV) {
          return this.nodeMetaMap.has(VV)
        }
        add(VV, GV) {
          this.idNodeMap.set(GV.id, VV), this.nodeMetaMap.set(VV, GV)
        }
        replace(VV, GV) {
          const FV = this.QJ(VV);
          if (FV) {
            const VV = this.nodeMetaMap.get(FV);
            VV && this.nodeMetaMap.set(GV, VV)
          }
          this.idNodeMap.set(VV, GV)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function wG(VV) {
        let {
          element: GV,
          maskInputOptions: FV,
          tagName: kV,
          type: iV,
          value: lV,
          maskInputFn: fV
        } = VV, KV = lV || "";
        const yV = iV && oG(iV);
        return (FV[kV.toLowerCase()] || yV && FV[yV]) && (KV = fV ? fV(KV, GV) : "*".repeat(KV.length)), KV
      }

      function oG(VV) {
        return VV.toLowerCase()
      }
      var OG = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function tG(VV) {
        let {
          element: GV,
          name: FV,
          value: kV,
          maskAllElementAttributes: iV,
          maskAttributeFn: lV,
          isGenerated: fV = !1
        } = VV;
        return kV ? iV ? fV && OG.has(oG(FV)) ? kV : "*".repeat(kV.length) : lV ? lV(FV, kV, GV) : kV : kV
      }
      var qG = "__rrweb_original__";

      function AG(VV) {
        try {
          const GV = VV.type;
          return VV.hasAttribute("data-rr-is-password") ? "password" : GV ? oG(GV) : null
        } catch (VV) {
          return null
        }
      }
      var TG = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        cG = /^(?:[a-z+]+:)?\/\//i,
        pG = /^www\..*/i,
        aG = /^(data:)([^,]*),(.*)/i;

      function BG(VV, GV) {
        return (VV || "").replace(TG, ((VV, FV, kV, iV, lV, fV) => {
          const KV = kV || lV || fV,
            yV = FV || iV || "";
          if (!KV) return VV;
          if (cG.test(KV) || pG.test(KV)) return `url(${yV}${KV}${yV})`;
          if (aG.test(KV)) return `url(${yV}${KV}${yV})`;
          if ("/" === KV[0]) return `url(${yV}${function(VV){let GV="";return GV=VV.indexOf("//")>-1?VV.split("/").slice(0,3).join("/"):VV.split("/")[0],GV=GV.split("?")[0],GV}(GV)+KV}${yV})`;
          const IV = GV.split("/"),
            dV = KV.split("/");
          IV.pop();
          for (const GV of dV) "." !== GV && (".." === GV ? IV.pop() : IV.push(GV));
          return `url(${yV}${IV.join("/")}${yV})`
        }))
      }
      var mG, DG, CG = new Map,
        UG = 1,
        JG = new RegExp("[^a-z0-9-_:]");

      function EG() {
        return UG++
      }
      var uG = !1,
        rG = /^[^ \t\n\r\u000c]+/,
        ZG = /^[, \t\n\r\u000c]+/,
        WG = new WeakMap;

      function vG(VV, GV) {
        return GV && "" !== GV.trim() ? SG(VV, GV) : GV
      }

      function SG(VV, GV) {
        let FV = WG.get(VV);
        if (FV || (FV = VV.createElement("a"), WG.set(VV, FV)), GV) {
          if (GV.startsWith("blob:") || GV.startsWith("data:")) return GV
        } else GV = "";
        return FV.setAttribute("href", GV), FV.href
      }

      function PG(VV, GV) {
        return (null == GV ? void 0 : GV.maxBase64ImageLength) ? function(VV, GV) {
          return GV && VV.length > GV ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : VV
        }(VV, GV.maxBase64ImageLength) : VV
      }

      function HG(VV, GV, FV, kV, iV, lV) {
        if (!kV) return kV;
        if ("src" === FV || "href" === FV && ("use" !== GV || "#" !== kV[0])) {
          if ("link" === GV && iV) {
            var fV;
            const VV = null === (fV = iV.sheet) || void 0 === fV ? void 0 : fV.href;
            if (VV) return VV
          }
          const FV = vG(VV, kV);
          if (FV.startsWith("data:")) {
            if ("img" === GV && iV) {
              let VV = FV;
              return ((null == lV ? void 0 : lV.type) || void 0 !== (null == lV ? void 0 : lV.quality)) && (VV = function(VV, GV, FV, kV) {
                if (1e5 > GV.length) return GV;
                if (!VV.complete || 0 === VV.naturalWidth) return GV;
                if (VV.naturalWidth > 4096 || VV.naturalHeight > 4096) return GV;
                const iV = CG.get(GV);
                if (iV && iV.type === FV && iV.quality === kV) return iV.result;
                try {
                  const iV = document.createElement("canvas");
                  iV.width = VV.naturalWidth, iV.height = VV.naturalHeight;
                  const lV = iV.getContext("2d");
                  if (!lV) return GV;
                  lV.drawImage(VV, 0, 0);
                  const fV = iV.toDataURL(FV || "image/webp", null != kV ? kV : .4),
                    KV = GV.length > fV.length ? fV : GV;
                  if (CG.size >= 10) {
                    const VV = CG.keys().next().value;
                    void 0 !== VV && CG.delete(VV)
                  }
                  return CG.set(GV, {
                    type: FV,
                    quality: kV,
                    result: KV
                  }), KV
                } catch (VV) {
                  return GV
                }
              }(iV, FV, lV.type, lV.quality)), PG(VV, lV)
            }
            if ("image" === GV) return PG(FV, lV)
          }
          return FV
        }
        if ("xlink:href" === FV && "#" !== kV[0]) {
          const FV = vG(VV, kV);
          return "image" === GV && FV.startsWith("data:") ? PG(FV, lV) : FV
        }
        return "background" !== FV || "table" !== GV && "td" !== GV && "th" !== GV ? "srcset" === FV ? function(VV, GV) {
          if ("" === GV.trim()) return GV;
          let FV = 0;

          function kV(VV) {
            let kV;
            const iV = VV.exec(GV.substring(FV));
            return iV ? (kV = iV[0], FV += kV.length, kV) : ""
          }
          const iV = [];
          for (; kV(ZG), GV.length > FV;) {
            let lV = kV(rG);
            if ("," === lV.slice(-1)) lV = vG(VV, lV.substring(0, lV.length - 1)), iV.push(lV);
            else {
              let kV = "";
              lV = vG(VV, lV);
              let fV = !1;
              for (;;) {
                const VV = GV.charAt(FV);
                if ("" === VV) {
                  iV.push((lV + kV).trim());
                  break
                }
                if (fV) ")" === VV && (fV = !1);
                else {
                  if ("," === VV) {
                    FV += 1, iV.push((lV + kV).trim());
                    break
                  }
                  "(" === VV && (fV = !0)
                }
                kV += VV, FV += 1
              }
            }
          }
          return iV.join(", ")
        }(VV, kV) : "style" === FV ? BG(kV, SG(VV)) : "object" === GV && "data" === FV ? vG(VV, kV) : kV : vG(VV, kV)
      }

      function nG(VV, GV, FV) {
        return ("video" === VV || "audio" === VV) && "autoplay" === oG(GV)
      }

      function xG(VV) {
        return "string" == typeof VV && oG(VV).split(/\s+/).includes("stylesheet")
      }

      function sG(VV, GV, FV) {
        if (!VV) return !1;
        if (VV.nodeType !== VV.ELEMENT_NODE) return !!FV && sG(pV.parentNode(VV), GV, FV);
        for (let kV = VV.classList.length; kV--;)
          if (GV.test(VV.classList[kV])) return !0;
        return !!FV && sG(pV.parentNode(VV), GV, FV)
      }

      function NG(VV, GV, FV, kV) {
        let iV;
        if (lG(VV)) {
          if (iV = VV, !pV.childNodes(iV).length) return !1
        } else {
          if (null === pV.parentElement(VV)) return !1;
          iV = pV.parentElement(VV)
        }
        try {
          if ("string" == typeof GV) {
            if (kV) {
              if (iV.closest(`.${GV}`)) return !0
            } else if (iV.classList.contains(GV)) return !0
          } else if (sG(iV, GV, kV)) return !0;
          if (FV)
            if (kV) {
              if (iV.closest(FV)) return !0
            } else if (iV.matches(FV)) return !0
        } catch (VV) {}
        return !1
      }

      function zG(VV, GV, FV) {
        const kV = VV.removeEventListener;
        "function" == typeof kV && kV.call(VV, GV, FV)
      }
      var bG = new Map;

      function hG(VV, GV) {
        return Array.from(VV.styleSheets).find((VV => VV.href === GV))
      }

      function QG(VV) {
        return null == VV ? "" : VV.toLowerCase()
      }
      var VF = !1,
        GF = !1;

      function FF(VV, GV) {
        const {
          doc: FV,
          mirror: kV,
          blockClass: iV,
          blockSelector: lV,
          maskTextClass: fV,
          maskTextSelector: KV,
          skipChild: yV = !1,
          inlineStylesheet: IV = !0,
          maskInputOptions: dV = {},
          maskTextFn: XV,
          maskInputFn: MV,
          maskAllElementAttributes: jV = !1,
          maskAttributeFn: RV,
          slimDOMOptions: eV,
          dataURLOptions: gV = {},
          inlineImages: YV = !1,
          recordCanvas: wV = !1,
          canvasMaskingConfigured: oV,
          onSerialize: OV,
          onIframeLoad: tV,
          iframeLoadTimeout: qV = 5e3,
          onIframeListenerRegistered: AV,
          onStylesheetLoad: TV,
          stylesheetLoadTimeout: cV = 5e3,
          keepIframeSrcFn: aV = () => !1,
          newlyAddedElement: BV = !1,
          depth: mV = 0,
          maxDepth: DV = 50
        } = GV;
        let {
          needsMask: CV
        } = GV, {
          preserveWhiteSpace: UV = !0
        } = GV;
        if (mV >= DV) return GF = !0, VF || (VF = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${DV}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        CV || (CV = NG(VV, fV, KV, void 0 === CV)), JV > 0 && (rV.nodeCount += 1);
        const EV = function(VV, GV) {
          const {
            doc: FV,
            mirror: kV,
            blockClass: iV,
            blockSelector: lV,
            needsMask: fV,
            inlineStylesheet: KV,
            maskInputOptions: yV = {},
            maskTextFn: IV,
            maskInputFn: dV,
            maskAllElementAttributes: XV = !1,
            maskAttributeFn: MV,
            dataURLOptions: jV = {},
            inlineImages: RV,
            recordCanvas: eV,
            canvasMaskingConfigured: gV,
            keepIframeSrcFn: YV,
            newlyAddedElement: wV = !1
          } = GV, oV = function(VV, GV) {
            if (!GV.hasNode(VV)) return;
            const FV = GV.getId(VV);
            return 1 === FV ? void 0 : FV
          }(FV, kV);
          switch (VV.nodeType) {
            case VV.DOCUMENT_NODE:
              return "CSS1Compat" !== VV.compatMode ? {
                type: LV.Document,
                childNodes: [],
                compatMode: VV.compatMode
              } : {
                type: LV.Document,
                childNodes: []
              };
            case VV.DOCUMENT_TYPE_NODE:
              return {
                type: LV.DocumentType, name: VV.name, publicId: VV.publicId, systemId: VV.systemId, rootId: oV
              };
            case VV.ELEMENT_NODE:
              return function(VV, GV) {
                const {
                  doc: FV,
                  blockClass: kV,
                  blockSelector: iV,
                  inlineStylesheet: lV,
                  maskInputOptions: fV = {},
                  maskInputFn: KV,
                  maskAllElementAttributes: yV = !1,
                  maskAttributeFn: IV,
                  dataURLOptions: dV = {},
                  inlineImages: XV,
                  recordCanvas: MV,
                  canvasMaskingConfigured: jV,
                  keepIframeSrcFn: RV,
                  newlyAddedElement: eV = !1,
                  rootId: gV
                } = GV, YV = function(VV, GV, FV) {
                  try {
                    if ("string" == typeof GV) {
                      if (VV.classList.contains(GV)) return !0
                    } else
                      for (let FV = VV.classList.length; FV--;)
                        if (GV.test(VV.classList[FV])) return !0;
                    if (FV) return VV.matches(FV)
                  } catch (VV) {}
                  return !1
                }(VV, kV, iV), wV = function(VV) {
                  if (VV instanceof HTMLFormElement) return "form";
                  const GV = oG(VV.tagName);
                  return JG.test(GV) ? "div" : GV
                }(VV), oV = new Set;
                let OV = {};
                const tV = VV.attributes.length;
                for (let LV = 0; tV > LV; LV++) {
                  const GV = VV.attributes[LV];
                  nG(wV, GV.name) || (OV[GV.name] = HG(FV, wV, oG(GV.name), GV.value, VV, dV))
                }
                if ("link" === wV && lV && !YV && xG(OV.rel)) {
                  let GV = VV.sheet;
                  if (!GV) {
                    const kV = function(VV) {
                      return VV.href
                    }(VV);
                    kV && (GV = hG(FV, kV), !GV && kV.includes(".css")) && (GV = hG(FV, window.location.origin + "/" + kV.replace(window.location.href, "")))
                  }
                  let kV = null;
                  GV && (QV(GV) ? JV > 0 && (vV.push(VV), SV += 1) : kV = XG(GV)), kV && (delete OV.rel, delete OV.href, OV._cssText = kV)
                }
                var qV;
                if ("style" === wV && VV.sheet && !(VV.innerText || pV.textContent(VV) || "").trim().length) {
                  const GV = bV((() => XG(VV.sheet)));
                  GV && (OV._cssText = GV)
                }
                if ("input" === wV || "textarea" === wV || "select" === wV) {
                  const GV = VV.value,
                    FV = VV.checked;
                  "radio" !== OV.type && "checkbox" !== OV.type && "submit" !== OV.type && "button" !== OV.type && GV ? OV.value = wG({
                    element: VV,
                    type: AG(VV),
                    tagName: wV,
                    value: GV,
                    maskInputOptions: fV,
                    maskInputFn: KV
                  }) : FV && (OV.checked = FV)
                }
                if ("option" === wV && (VV.selected && !fV.select ? OV.selected = !0 : delete OV.selected), "dialog" === wV && VV.open) {
                  try {
                    OV.rr_open_mode = VV.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (VV) {
                    OV.rr_open_mode = "modal", OV.ph_rr_could_not_detect_modal = !0
                  }
                  oV.add("rr_open_mode")
                }
                if ("canvas" === wV && MV && !(null == jV ? void 0 : jV())) try {
                  if ("2d" === VV.__context)(function(VV) {
                    const GV = VV.getContext("2d");
                    if (!GV) return !0;
                    for (let FV = 0; VV.width > FV; FV += 50)
                      for (let kV = 0; VV.height > kV; kV += 50) {
                        const iV = GV.getImageData,
                          lV = qG in iV ? iV[qG] : iV;
                        let fV;
                        try {
                          fV = lV.call(GV, FV, kV, Math.min(50, VV.width - FV), Math.min(50, VV.height - kV))
                        } catch (VV) {
                          return !1
                        }
                        if (new Uint32Array(fV.data.buffer).some((VV => 0 !== VV))) return !1
                      }
                    return !0
                  })(VV) || (OV.rr_dataURL = VV.toDataURL(dV.type, dV.quality));
                  else if (!("__context" in VV)) {
                    const GV = VV.toDataURL(dV.type, dV.quality),
                      kV = FV.createElement("canvas");
                    kV.width = VV.width, kV.height = VV.height, GV !== kV.toDataURL(dV.type, dV.quality) && (OV.rr_dataURL = GV)
                  }
                } catch (VV) {
                  "SecurityError" === (null == (qV = VV) ? void 0 : qV.name) ? uG || (uG = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", qV)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", qV)
                }
                let AV, TV = !1;
                if ("img" === wV && XV) {
                  mG || (mG = FV.createElement("canvas"), DG = mG.getContext("2d"));
                  const GV = VV,
                    kV = GV.currentSrc || GV.getAttribute("src") || "<unknown-src>",
                    iV = GV.crossOrigin,
                    lV = (GV, FV) => TV ? tG({
                      element: VV,
                      name: GV,
                      value: FV,
                      maskAllElementAttributes: yV,
                      maskAttributeFn: IV
                    }) : FV,
                    fV = () => {
                      zG(GV, "load", fV);
                      try {
                        mG.width = GV.naturalWidth, mG.height = GV.naturalHeight, DG.drawImage(GV, 0, 0);
                        const VV = mG.toDataURL(dV.type, dV.quality);
                        OV.rr_dataURL = lV("rr_dataURL", VV)
                      } catch (VV) {
                        if ("anonymous" !== GV.crossOrigin) return GV.crossOrigin = "anonymous", void(GV.complete && 0 !== GV.naturalWidth ? fV() : GV.addEventListener("load", fV));
                        console.warn(`Cannot inline img src=${kV}! Error: ${VV}`)
                      }
                      "anonymous" === GV.crossOrigin && (iV ? OV.crossOrigin = lV("crossOrigin", iV) : GV.removeAttribute("crossorigin"))
                    };
                  GV.complete && 0 !== GV.naturalWidth ? fV() : GV.addEventListener("load", fV)
                }
                if ("audio" === wV || "video" === wV) {
                  const GV = OV;
                  GV.rr_mediaState = VV.paused ? "paused" : "played", oV.add("rr_mediaState"), GV.rr_mediaCurrentTime = VV.currentTime, GV.rr_mediaPlaybackRate = VV.playbackRate, GV.rr_mediaMuted = VV.muted, GV.rr_mediaLoop = VV.loop, GV.rr_mediaVolume = VV.volume
                }
                if (eV || (VV.scrollLeft && (OV.rr_scrollLeft = VV.scrollLeft), VV.scrollTop && (OV.rr_scrollTop = VV.scrollTop)), YV) {
                  var cV, aV, BV;
                  const {
                    width: GV,
                    height: kV,
                    left: iV,
                    top: lV
                  } = VV.getBoundingClientRect(), fV = null === (cV = FV.defaultView) || void 0 === cV ? void 0 : cV.getComputedStyle(VV);
                  OV = {
                    class: OV.class,
                    rr_width: `${GV}px`,
                    rr_height: `${kV}px`,
                    rr_left: `${Math.floor(iV+((null===(aV=FV.defaultView)||void 0===aV?void 0:aV.scrollX)||0))}px`,
                    rr_top: `${Math.floor(lV+((null===(BV=FV.defaultView)||void 0===BV?void 0:BV.scrollY)||0))}px`
                  }, oV.add("rr_width"), oV.add("rr_height"), oV.add("rr_left"), oV.add("rr_top"), fV && (OV.rr_position = fV.position || "static", oV.add("rr_position"), fV.transform && "none" !== fV.transform && (OV.rr_transform = fV.transform, oV.add("rr_transform")), fV.display && fV.display.startsWith("inline") && (OV.rr_display = fV.display, oV.add("rr_display")))
                }
                if ("iframe" !== wV || RV(OV.src) || (VV.contentDocument || (OV.rr_src = OV.src), delete OV.src), yV || IV)
                  for (const [LV, pV] of Object.entries(OV)) "string" != typeof pV && null !== pV || (OV[LV] = tG({
                    element: VV,
                    name: LV,
                    value: pV,
                    maskAllElementAttributes: yV,
                    maskAttributeFn: IV,
                    isGenerated: oV.has(LV)
                  }));
                TV = !0;
                try {
                  customElements.get(wV) && (AV = !0)
                } catch (VV) {}
                return {
                  type: LV.Element,
                  tagName: wV,
                  attributes: OV,
                  childNodes: [],
                  isSVG: (mV = VV, Boolean("svg" === mV.tagName || mV.ownerSVGElement) || void 0),
                  needBlock: YV,
                  rootId: gV,
                  isCustom: AV
                };
                var mV
              }(VV, {
                doc: FV,
                blockClass: iV,
                blockSelector: lV,
                inlineStylesheet: KV,
                maskInputOptions: yV,
                maskInputFn: dV,
                maskAllElementAttributes: XV,
                maskAttributeFn: MV,
                dataURLOptions: jV,
                inlineImages: RV,
                recordCanvas: eV,
                canvasMaskingConfigured: gV,
                keepIframeSrcFn: YV,
                newlyAddedElement: wV,
                rootId: oV
              });
            case VV.TEXT_NODE:
              return function(VV, GV) {
                const {
                  needsMask: FV,
                  maskTextFn: kV,
                  rootId: iV
                } = GV, lV = pV.parentNode(VV), fV = lV && lV.tagName;
                let KV = pV.textContent(VV);
                const yV = "STYLE" === fV || void 0,
                  IV = "SCRIPT" === fV || void 0;
                if (yV && KV) {
                  try {
                    var dV;
                    if (VV.nextSibling || VV.previousSibling);
                    else if (QV(lV.sheet));
                    else if (null === (dV = lV.sheet) || void 0 === dV ? void 0 : dV.cssRules) {
                      const VV = XG(lV.sheet);
                      VV && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(VV) && (KV = VV)
                    }
                  } catch (GV) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${GV}`, VV)
                  }
                  KV = BG(KV, SG(GV.doc))
                }
                return IV && (KV = "SCRIPT_PLACEHOLDER"), !yV && !IV && KV && FV && (KV = kV ? kV(KV, pV.parentElement(VV)) : KV.replace(/[\S]/g, "*")), {
                  type: LV.Text,
                  textContent: KV || "",
                  isStyle: yV,
                  rootId: iV
                }
              }(VV, {
                doc: FV,
                needsMask: fV,
                maskTextFn: IV,
                rootId: oV
              });
            case VV.CDATA_SECTION_NODE:
              return {
                type: LV.CDATA, textContent: "", rootId: oV
              };
            case VV.COMMENT_NODE:
              return {
                type: LV.Comment, textContent: pV.textContent(VV) || "", rootId: oV
              };
            default:
              return !1
          }
        }(VV, {
          doc: FV,
          mirror: kV,
          blockClass: iV,
          blockSelector: lV,
          needsMask: CV,
          inlineStylesheet: IV,
          maskInputOptions: dV,
          maskTextFn: XV,
          maskInputFn: MV,
          maskAllElementAttributes: jV,
          maskAttributeFn: RV,
          dataURLOptions: gV,
          inlineImages: YV,
          recordCanvas: wV,
          canvasMaskingConfigured: oV,
          keepIframeSrcFn: aV,
          newlyAddedElement: BV
        });
        if (!EV) return console.warn(VV, "not serialized"), null;
        let uV;
        uV = kV.hasNode(VV) ? kV.getId(VV) : function(VV, GV) {
          if (GV.comment && VV.type === LV.Comment) return !0;
          if (VV.type === LV.Element) {
            if (GV.script && ("script" === VV.tagName || "link" === VV.tagName && ("preload" === VV.attributes.rel && "script" === VV.attributes.as || "modulepreload" === VV.attributes.rel) || "link" === VV.tagName && "prefetch" === VV.attributes.rel && "string" == typeof VV.attributes.href && "js" === function(VV) {
                var GV;
                let FV;
                try {
                  FV = new URL(VV, window.location.href)
                } catch (VV) {
                  return null
                }
                const kV = FV.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (GV = null == kV ? void 0 : kV[1]) && void 0 !== GV ? GV : null
              }(VV.attributes.href))) return !0;
            if (GV.headFavicon && ("link" === VV.tagName && "shortcut icon" === VV.attributes.rel || "meta" === VV.tagName && (QG(VV.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === QG(VV.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(QG(VV.attributes.rel))))) return !0;
            if ("meta" === VV.tagName) {
              if (GV.headMetaDescKeywords && QG(VV.attributes.name).match(/^description|keywords$/)) return !0;
              if (GV.headMetaSocial && (QG(VV.attributes.property).match(/^(og|twitter|fb):/) || QG(VV.attributes.name).match(/^(og|twitter):/) || "pinterest" === QG(VV.attributes.name))) return !0;
              if (GV.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(QG(VV.attributes.name))) return !0;
              if (GV.headMetaHttpEquiv && void 0 !== VV.attributes["http-equiv"]) return !0;
              if (GV.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(QG(VV.attributes.name)) || QG(VV.attributes.property).match(/^article:/) || QG(VV.attributes.property).match(/^product:/))) return !0;
              if (GV.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(QG(VV.attributes.name))) return !0
            }
          }
          return !1
        }(EV, eV) || !UV && EV.type === LV.Text && !EV.isStyle && !EV.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : EG();
        const ZV = Object.assign(EV, {
          id: uV
        });
        if (kV.add(VV, ZV), -2 === uV) return null;
        OV && OV(VV);
        let WV = !yV;
        if (ZV.type === LV.Element) {
          WV = WV && !ZV.needBlock, delete ZV.needBlock;
          const GV = pV.shadowRoot(VV);
          GV && KG(GV) && (ZV.isShadowHost = !0)
        }
        if ((ZV.type === LV.Document || ZV.type === LV.Element) && WV) {
          eV.headWhitespace && ZV.type === LV.Element && "head" === ZV.tagName && (UV = !1);
          const GV = {
            doc: FV,
            mirror: kV,
            blockClass: iV,
            blockSelector: lV,
            needsMask: CV,
            maskTextClass: fV,
            maskTextSelector: KV,
            skipChild: yV,
            inlineStylesheet: IV,
            maskInputOptions: dV,
            maskTextFn: XV,
            maskInputFn: MV,
            maskAllElementAttributes: jV,
            maskAttributeFn: RV,
            slimDOMOptions: eV,
            dataURLOptions: gV,
            inlineImages: YV,
            recordCanvas: wV,
            canvasMaskingConfigured: oV,
            preserveWhiteSpace: UV,
            onSerialize: OV,
            onIframeLoad: tV,
            iframeLoadTimeout: qV,
            onIframeListenerRegistered: AV,
            onStylesheetLoad: TV,
            stylesheetLoadTimeout: cV,
            keepIframeSrcFn: aV,
            depth: mV + 1,
            maxDepth: DV
          };
          if (ZV.type === LV.Element && "textarea" === ZV.tagName && void 0 !== ZV.attributes.value);
          else
            for (const FV of Array.from(pV.childNodes(VV))) {
              const VV = FF(FV, GV);
              VV && ZV.childNodes.push(VV)
            }
          let BV = null;
          if (lG(VV) && (BV = pV.shadowRoot(VV)))
            for (const VV of Array.from(pV.childNodes(BV))) {
              const FV = FF(VV, GV);
              FV && (KG(BV) && (FV.isShadow = !0), ZV.childNodes.push(FV))
            }
        }
        const PV = pV.parentNode(VV);
        if (PV && fG(PV) && KG(PV) && (ZV.isShadow = !0), ZV.type === LV.Element && "iframe" === ZV.tagName) {
          const GV = function(VV, GV, FV) {
            const kV = () => {},
              iV = VV.contentWindow;
            if (!iV) return kV;
            let lV;
            try {
              lV = iV.document.readyState
            } catch (VV) {
              return kV
            }
            const fV = () => GV();
            if ("complete" !== lV) {
              let kV = !1,
                iV = null;
              const lV = () => {
                  kV || (kV = !0, null !== iV && (clearTimeout(iV), iV = null), zG(VV, "load", KV), VV.addEventListener("load", fV), GV())
                },
                KV = () => lV();
              return iV = setTimeout(lV, FV), VV.addEventListener("load", KV), () => {
                null !== iV && (clearTimeout(iV), iV = null), kV ? zG(VV, "load", fV) : (kV = !0, zG(VV, "load", KV))
              }
            }
            const KV = "about:blank";
            let yV;
            try {
              yV = iV.location.href
            } catch (VV) {
              return kV
            }
            if (yV !== KV || VV.src === KV || "" === VV.src) {
              const FV = setTimeout(GV, 0);
              return VV.addEventListener("load", fV), () => {
                clearTimeout(FV), zG(VV, "load", fV)
              }
            }
            return VV.addEventListener("load", fV), () => {
              zG(VV, "load", fV)
            }
          }(VV, (() => {
            const GV = VV.contentDocument;
            if (GV && tV) {
              const FV = FF(GV, {
                doc: GV,
                mirror: kV,
                blockClass: iV,
                blockSelector: lV,
                needsMask: CV,
                maskTextClass: fV,
                maskTextSelector: KV,
                skipChild: !1,
                inlineStylesheet: IV,
                maskInputOptions: dV,
                maskTextFn: XV,
                maskInputFn: MV,
                maskAllElementAttributes: jV,
                maskAttributeFn: RV,
                slimDOMOptions: eV,
                dataURLOptions: gV,
                inlineImages: YV,
                recordCanvas: wV,
                canvasMaskingConfigured: oV,
                preserveWhiteSpace: UV,
                onSerialize: OV,
                onIframeLoad: tV,
                iframeLoadTimeout: qV,
                onIframeListenerRegistered: AV,
                onStylesheetLoad: TV,
                stylesheetLoadTimeout: cV,
                keepIframeSrcFn: aV,
                depth: mV + 1,
                maxDepth: DV
              });
              FV && tV(VV, FV)
            }
          }), qV);
          null == AV || AV(VV, GV)
        }
        return ZV.type === LV.Element && "link" === ZV.tagName && xG(ZV.attributes.rel) && function(GV, yV, LV) {
          if (bG.has(GV)) return;
          let AV;
          try {
            AV = GV.sheet
          } catch (VV) {
            return
          }
          if (AV) return;
          const pV = new AbortController;
          let BV = !1;
          const JV = () => {
              if (!BV) {
                BV = !0;
                try {
                  (() => {
                    if (TV) {
                      const GV = FF(VV, {
                        doc: FV,
                        mirror: kV,
                        blockClass: iV,
                        blockSelector: lV,
                        needsMask: CV,
                        maskTextClass: fV,
                        maskTextSelector: KV,
                        skipChild: !1,
                        inlineStylesheet: IV,
                        maskInputOptions: dV,
                        maskTextFn: XV,
                        maskInputFn: MV,
                        maskAllElementAttributes: jV,
                        maskAttributeFn: RV,
                        slimDOMOptions: eV,
                        dataURLOptions: gV,
                        inlineImages: YV,
                        recordCanvas: wV,
                        canvasMaskingConfigured: oV,
                        preserveWhiteSpace: UV,
                        onSerialize: OV,
                        onIframeLoad: tV,
                        iframeLoadTimeout: qV,
                        onStylesheetLoad: TV,
                        stylesheetLoadTimeout: cV,
                        keepIframeSrcFn: aV,
                        depth: mV,
                        maxDepth: DV
                      });
                      GV && TV(VV, GV)
                    }
                  })()
                } finally {
                  bG.delete(GV), pV.abort()
                }
              }
            },
            EV = setTimeout(JV, LV);
          pV.signal.addEventListener("abort", (() => clearTimeout(EV)), {
            once: !0
          }), GV.addEventListener("load", JV, {
            signal: pV.signal,
            once: !0
          }), bG.set(GV, pV)
        }(VV, 0, cV), ZV
      }

      function kF(VV) {
        return !0 === VV || "all" === VV ? {
          script: !0,
          comment: !0,
          headFavicon: !0,
          headWhitespace: !0,
          headMetaSocial: !0,
          headMetaRobots: !0,
          headMetaHttpEquiv: !0,
          headMetaVerification: !0,
          headMetaAuthorship: "all" === VV,
          headMetaDescKeywords: "all" === VV,
          headTitleMutations: "all" === VV
        } : !1 === VV ? {} : VV
      }
      var iF = class VV {
        constructor() {
          iG(this, "parentElement", null), iG(this, "parentNode", null), iG(this, "ownerDocument", void 0), iG(this, "firstChild", null), iG(this, "lastChild", null), iG(this, "previousSibling", null), iG(this, "nextSibling", null), iG(this, "ELEMENT_NODE", 1), iG(this, "TEXT_NODE", 3), iG(this, "nodeType", void 0), iG(this, "nodeName", void 0), iG(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const VV = [];
          let GV = this.firstChild;
          for (; GV;) VV.push(GV), GV = GV.nextSibling;
          return VV
        }
        contains(GV) {
          if (!(GV instanceof VV)) return !1;
          if (GV.ownerDocument !== this.ownerDocument) return !1;
          if (GV === this) return !0;
          for (; GV.parentNode;) {
            if (GV.parentNode === this) return !0;
            GV = GV.parentNode
          }
          return !1
        }
        appendChild(VV) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(VV, GV) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(VV) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function lF(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const kV = {
          capture: !0,
          passive: !0
        };
        return FV.addEventListener(VV, GV, kV), () => fF(FV, VV, GV, kV)
      }

      function fF(VV, GV, FV, kV) {
        KF((() => {
          const iV = VV.removeEventListener;
          "function" == typeof iV && (void 0 !== kV ? iV.call(VV, GV, FV, kV) : iV.call(VV, GV, FV))
        }))
      }

      function KF(VV) {
        try {
          VV()
        } catch (VV) {
          if (!(VV instanceof DOMException && "SecurityError" === VV.name)) throw VV
        }
      }

      function yF(VV) {
        VV.forEach((VV => {
          if ("function" == typeof VV) try {
            VV()
          } catch (VV) {}
        }))
      }
      var IF = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        dF = {
          map: {},
          getId: () => (console.warn(IF), -1),
          QJ: () => (console.warn(IF), null),
          removeNodeFromMap() {
            console.warn(IF)
          },
          has: () => (console.warn(IF), !1),
          reset() {
            console.warn(IF)
          }
        };

      function XF(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          kV = null,
          iV = 0;
        return function() {
          for (var lV = arguments.length, fV = new Array(lV), KV = 0; KV < lV; KV++) fV[KV] = arguments[KV];
          const yV = Date.now();
          iV || !1 !== FV.leading || (iV = yV);
          const IV = GV - (yV - iV),
            dV = this;
          0 >= IV || IV > GV ? (kV && (clearTimeout(kV), kV = null), iV = yV, VV.apply(dV, fV)) : kV || !1 === FV.trailing || (kV = setTimeout((() => {
            iV = !1 === FV.leading ? 0 : Date.now(), kV = null, VV.apply(dV, fV)
          }), IV))
        }
      }

      function MF(VV, GV, FV, kV) {
        let iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const lV = iV.Object.getOwnPropertyDescriptor(VV, GV),
          fV = () => MF(VV, GV, lV || {}, !0);
        if (kV) return iV.Object.defineProperty(VV, GV, FV), fV;
        const KV = function(VV) {
          let GV = "function" == typeof VV.setTimeout ? VV.setTimeout : void 0;
          try {
            var FV, kV;
            const iV = null === (FV = VV.Zone) || void 0 === FV || null === (kV = FV.__symbol__) || void 0 === kV ? void 0 : kV.call(FV, "setTimeout"),
              lV = iV ? VV[iV] : void 0;
            "function" == typeof lV && (GV = lV)
          } catch (VV) {}
          if (!GV) return () => {};
          const iV = GV;
          return GV => {
            try {
              iV.call(VV, GV, 0)
            } catch (VV) {}
          }
        }(iV);
        return iV.Object.defineProperty(VV, GV, {
          set(VV) {
            if (KV((() => {
                try {
                  FV.set.call(this, VV)
                } catch (VV) {}
              })), lV && lV.set) {
              if (lV.get) try {
                lV.get.call(this)
              } catch (VV) {
                return
              }
              lV.set.call(this, VV)
            }
          }
        }), fV
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (dF = new Proxy(dF, {
        get: (VV, GV, FV) => ("map" === GV && console.warn(IF), Reflect.get(VV, GV, FV))
      }));
      var LF = Date.now;

      function jF(VV) {
        var GV, FV, kV, iV;
        const lV = VV.document;
        return {
          left: lV.scrollingElement ? lV.scrollingElement.scrollLeft : void 0 !== VV.pageXOffset ? VV.pageXOffset : lV.documentElement.scrollLeft || (null == lV ? void 0 : lV.body) && (null === (GV = pV.parentElement(lV.body)) || void 0 === GV ? void 0 : GV.scrollLeft) || (null == lV || null === (FV = lV.body) || void 0 === FV ? void 0 : FV.scrollLeft) || 0,
          top: lV.scrollingElement ? lV.scrollingElement.scrollTop : void 0 !== VV.pageYOffset ? VV.pageYOffset : (null == lV ? void 0 : lV.documentElement.scrollTop) || (null == lV ? void 0 : lV.body) && (null === (kV = pV.parentElement(lV.body)) || void 0 === kV ? void 0 : kV.scrollTop) || (null == lV || null === (iV = lV.body) || void 0 === iV ? void 0 : iV.scrollTop) || 0
        }
      }

      function RF() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function eF() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function gF(VV) {
        return VV ? VV.nodeType === VV.ELEMENT_NODE ? VV : pV.parentElement(VV) : null
      }

      function YF(VV, GV, FV, kV) {
        if (!VV) return !1;
        const iV = gF(VV);
        if (!iV) return !1;
        try {
          if ("string" == typeof GV) {
            if (iV.classList.contains(GV)) return !0;
            if (kV && null !== iV.closest("." + GV)) return !0
          } else if (sG(iV, GV, kV)) return !0
        } catch (VV) {}
        if (FV) {
          if (iV.matches(FV)) return !0;
          if (kV && null !== iV.closest(FV)) return !0
        }
        return !1
      }

      function wF(VV, GV, FV) {
        return !("TITLE" !== VV.tagName || !FV.headTitleMutations) || -2 === GV.getId(VV)
      }

      function oF(VV, GV) {
        if (fG(VV)) return !1;
        const FV = GV.getId(VV);
        if (!GV.has(FV)) return !0;
        const kV = pV.parentNode(VV);
        return (!kV || kV.nodeType !== VV.DOCUMENT_NODE) && (!kV || oF(kV, GV))
      }

      function OF(VV) {
        return Boolean(VV.changedTouches)
      }

      function tF(VV, GV) {
        return Boolean("IFRAME" === VV.nodeName && GV.getMeta(VV))
      }

      function qF(VV, GV) {
        return Boolean("LINK" === VV.nodeName && VV.nodeType === VV.ELEMENT_NODE && VV.getAttribute && "stylesheet" === VV.getAttribute("rel") && GV.getMeta(VV))
      }

      function AF(VV) {
        return !!VV && (VV instanceof iF && "shadowRoot" in VV ? Boolean(VV.shadowRoot) : Boolean(pV.shadowRoot(VV)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (LF = () => (new Date).getTime());
      var TF = class {
        constructor() {
          iG(this, "id", 1), iG(this, "styleIDMap", new WeakMap), iG(this, "idStyleMap", new Map)
        }
        getId(VV) {
          var GV;
          return null !== (GV = this.styleIDMap.get(VV)) && void 0 !== GV ? GV : -1
        }
        has(VV) {
          return this.styleIDMap.has(VV)
        }
        add(VV, GV) {
          if (this.has(VV)) return this.getId(VV);
          let FV;
          return FV = void 0 === GV ? this.id++ : GV, this.styleIDMap.set(VV, FV), this.idStyleMap.set(FV, VV), FV
        }
        getStyle(VV) {
          return this.idStyleMap.get(VV) || null
        }
        reset() {
          this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
        }
        generateId() {
          return this.id++
        }
      };

      function cF(VV) {
        var GV;
        let FV = null;
        return "getRootNode" in VV && (null === (GV = pV.getRootNode(VV)) || void 0 === GV ? void 0 : GV.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && pV.host(pV.getRootNode(VV)) && (FV = pV.host(pV.getRootNode(VV))), FV
      }

      function pF(VV) {
        const GV = VV.ownerDocument;
        if (!GV) return !1;
        if (pV.contains(GV, VV)) return !0;
        const FV = pV.isConnected(VV);
        return "boolean" == typeof FV ? FV : function(VV) {
          const GV = VV.ownerDocument;
          if (!GV) return !1;
          const FV = function(VV) {
            let GV, FV = VV;
            for (; GV = cF(FV);) FV = GV;
            return FV
          }(VV);
          return pV.contains(GV, FV)
        }(VV)
      }

      function aF(VV) {
        return "__ln" in VV
      }
      var BF, mF = class {
          constructor() {
            iG(this, "length", 0), iG(this, "head", null), iG(this, "tail", null)
          }
          get(VV) {
            if (VV >= this.length) throw new Error("Position outside of list range");
            let GV = this.head;
            for (let FV = 0; VV > FV; FV++) GV = (null == GV ? void 0 : GV.next) || null;
            return GV
          }
          addNode(VV) {
            const GV = {
              value: VV,
              previous: null,
              next: null
            };
            if (VV.__ln = GV, VV.previousSibling && aF(VV.previousSibling)) {
              const FV = VV.previousSibling.__ln.next;
              GV.next = FV, GV.previous = VV.previousSibling.__ln, VV.previousSibling.__ln.next = GV, FV && (FV.previous = GV)
            } else if (VV.nextSibling && aF(VV.nextSibling) && VV.nextSibling.__ln.previous) {
              const FV = VV.nextSibling.__ln.previous;
              GV.previous = FV, GV.next = VV.nextSibling.__ln, VV.nextSibling.__ln.previous = GV, FV && (FV.next = GV)
            } else this.head && (this.head.previous = GV), GV.next = this.head, this.head = GV;
            null === GV.next && (this.tail = GV), this.length++
          }
          removeNode(VV) {
            const GV = VV.__ln;
            this.head && (GV.previous ? (GV.previous.next = GV.next, GV.next ? GV.next.previous = GV.previous : this.tail = GV.previous) : (this.head = GV.next, this.head ? this.head.previous = null : this.tail = null), VV.__ln && delete VV.__ln, this.length--)
          }
        },
        DF = (VV, GV) => `${VV}@${GV}`,
        CF = class {
          constructor() {
            iG(this, "frozen", !1), iG(this, "locked", !1), iG(this, "texts", []), iG(this, "attributes", []), iG(this, "attributeMap", new WeakMap), iG(this, "generatedAttributes", new WeakMap), iG(this, "removes", []), iG(this, "mapRemoves", new Set), iG(this, "movedMap", {}), iG(this, "addedSet", new Set), iG(this, "movedSet", new Set), iG(this, "droppedSet", new Set), iG(this, "removesSubTreeCache", new Set), iG(this, "mutationCb", void 0), iG(this, "blockClass", void 0), iG(this, "blockSelector", void 0), iG(this, "maskTextClass", void 0), iG(this, "maskTextSelector", void 0), iG(this, "inlineStylesheet", void 0), iG(this, "maskInputOptions", void 0), iG(this, "maskTextFn", void 0), iG(this, "maskInputFn", void 0), iG(this, "maskAllElementAttributes", void 0), iG(this, "maskAttributeFn", void 0), iG(this, "keepIframeSrcFn", void 0), iG(this, "recordCanvas", void 0), iG(this, "canvasMaskingConfigured", void 0), iG(this, "inlineImages", void 0), iG(this, "slimDOMOptions", void 0), iG(this, "dataURLOptions", void 0), iG(this, "doc", void 0), iG(this, "mirror", void 0), iG(this, "iframeManager", void 0), iG(this, "stylesheetManager", void 0), iG(this, "shadowDomManager", void 0), iG(this, "canvasManager", void 0), iG(this, "processedNodeManager", void 0), iG(this, "unattachedDoc", void 0), iG(this, "canvasManagerReleased", !1), iG(this, "processMutations", (VV => {
              VV.forEach(this.processMutation), this.emit()
            })), iG(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const VV = aV(),
                GV = CV();
              try {
                this.processBufferedMutations()
              } finally {
                FV = aV() - VV, kV = GV, JV > 0 || UV(FV, null != kV ? kV : BV) || FV > HV.slowestBatchMs && (HV.slowestBatchMs = FV)
              }
              var FV, kV
            })), iG(this, "processBufferedMutations", (() => {
              const VV = [],
                GV = new Set,
                FV = new mF,
                kV = VV => {
                  let GV = VV,
                    FV = -2;
                  for (; - 2 === FV;) GV = GV && GV.nextSibling, FV = GV && this.mirror.getId(GV);
                  return FV
                };
              let iV;
              const lV = lV => {
                var fV;
                const KV = pV.parentNode(lV);
                if (!KV || !pF(lV) || "TEXTAREA" === KV.tagName) return;
                if (this.isBlockedAtEmission(KV)) return;
                const yV = fG(KV) ? this.mirror.getId(cF(lV)) : this.mirror.getId(KV),
                  IV = kV(lV);
                if (-1 === yV || -1 === IV) return FV.addNode(lV);
                null !== (fV = iV) && void 0 !== fV || (iV = {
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
                  onSerialize: VV => {
                    tF(VV, this.mirror) && this.iframeManager.addIframe(VV), qF(VV, this.mirror) && this.stylesheetManager.trackLinkElement(VV), AF(VV) && !YF(VV, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(pV.shadowRoot(VV), this.doc)
                  },
                  onIframeLoad: (VV, GV) => {
                    this.iframeManager.attachIframe(VV, GV), this.shadowDomManager.observeAttachShadow(VV)
                  },
                  onIframeListenerRegistered: (VV, GV) => {
                    this.iframeManager.registerLoadListenerDisposer(VV, GV)
                  },
                  onStylesheetLoad: (VV, GV) => {
                    this.stylesheetManager.attachLinkElement(VV, GV)
                  }
                });
                const dV = FF(lV, iV);
                dV && (VV.push({
                  parentId: yV,
                  nextId: IV,
                  node: dV
                }), GV.add(dV.id))
              };
              for (const yV of this.mapRemoves) this.mapRemoves.delete(yV), this.mirror.removeNodeFromMap(yV);
              for (const yV of this.movedSet) JF(this.removesSubTreeCache, yV) && !this.movedSet.has(pV.parentNode(yV)) || lV(yV);
              for (const yV of this.addedSet) EF(this.droppedSet, yV) || JF(this.removesSubTreeCache, yV) ? EF(this.movedSet, yV) ? lV(yV) : this.droppedSet.add(yV) : lV(yV);
              let fV = null;
              for (; FV.length;) {
                let VV = null;
                if (fV) {
                  const GV = this.mirror.getId(pV.parentNode(fV.value)),
                    FV = kV(fV.value); - 1 !== GV && -1 !== FV && (VV = fV)
                }
                if (!VV) {
                  let GV = FV.tail;
                  for (; GV;) {
                    const FV = GV;
                    if (GV = GV.previous, FV) {
                      const GV = this.mirror.getId(pV.parentNode(FV.value));
                      if (-1 === kV(FV.value)) continue;
                      if (-1 !== GV) {
                        VV = FV;
                        break
                      } {
                        const GV = pV.parentNode(FV.value);
                        if (GV && GV.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const kV = pV.host(GV);
                          if (-1 !== this.mirror.getId(kV)) {
                            VV = FV;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!VV) {
                  for (; FV.head;) FV.removeNode(FV.head.value);
                  break
                }
                fV = VV.previous, FV.removeNode(VV.value), lV(VV.value)
              }
              const KV = {
                texts: this.texts.filter((VV => !this.isBlockedAtEmission(VV.node))).map((VV => {
                  const GV = VV.node,
                    FV = pV.parentNode(GV);
                  return FV && "TEXTAREA" === FV.tagName && this.genTextAreaValueMutation(FV), {
                    id: this.mirror.getId(GV),
                    value: VV.value
                  }
                })).filter((VV => !GV.has(VV.id))).filter((VV => this.mirror.has(VV.id))),
                attributes: this.attributes.filter((VV => !this.isBlockedAtEmission(VV.node))).map((VV => {
                  const {
                    attributes: GV
                  } = VV;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof GV.style) {
                    const FV = JSON.stringify(VV.styleDiff),
                      kV = JSON.stringify(VV._unchangedStyles);
                    GV.style.length > FV.length && (FV + kV).split("var(").length === GV.style.split("var(").length && (GV.style = VV.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [kV, iV] of Object.entries(GV))
                      if ("string" == typeof iV || null === iV) {
                        var FV;
                        GV[kV] = tG({
                          element: VV.node,
                          name: kV,
                          value: iV,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (FV = this.generatedAttributes.get(VV.node)) || void 0 === FV ? void 0 : FV.has(kV)
                        })
                      } return {
                    id: this.mirror.getId(VV.node),
                    attributes: GV
                  }
                })).filter((VV => !GV.has(VV.id))).filter((VV => this.mirror.has(VV.id))),
                removes: this.removes,
                adds: VV
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (KV.texts.length || KV.attributes.length || KV.removes.length || KV.adds.length) && this.mutationCb(KV)
            })), iG(this, "bufferBelongsToIframe", (VV => this.doc === VV.contentDocument)), iG(this, "genTextAreaValueMutation", (VV => {
              let GV = this.attributeMap.get(VV);
              GV || (GV = {
                node: VV,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(GV), this.attributeMap.set(VV, GV));
              const FV = Array.from(pV.childNodes(VV), (VV => pV.textContent(VV) || "")).join("");
              GV.attributes.value = wG({
                element: VV,
                maskInputOptions: this.maskInputOptions,
                tagName: VV.tagName,
                type: AG(VV),
                value: FV,
                maskInputFn: this.maskInputFn
              })
            })), iG(this, "processMutation", (VV => {
              if (!wF(VV.target, this.mirror, this.slimDOMOptions)) switch (VV.type) {
                case "characterData": {
                  const GV = pV.textContent(VV.target);
                  YF(VV.target, this.blockClass, this.blockSelector, !1) || GV === VV.oldValue || this.texts.push({
                    value: NG(VV.target, this.maskTextClass, this.maskTextSelector, !0) && GV ? this.maskTextFn ? this.maskTextFn(GV, gF(VV.target)) : GV.replace(/[\S]/g, "*") : GV,
                    node: VV.target
                  });
                  break
                }
                case "attributes": {
                  var GV;
                  const kV = VV.target,
                    iV = oG(kV.tagName),
                    lV = VV.attributeName,
                    fV = null !== (GV = VV.attributeNamespace) && void 0 !== GV ? GV : null;
                  let KV = function(VV, GV, FV) {
                      if (!FV) return GV;
                      const kV = VV.getAttributeNodeNS(FV, GV);
                      if (kV) return kV.name;
                      if ("http://www.w3.org/1999/xlink" === FV) return `xlink:${GV}`;
                      if ("http://www.w3.org/XML/1998/namespace" === FV) return `xml:${GV}`;
                      if ("http://www.w3.org/2000/xmlns/" === FV) return "xmlns" === GV ? GV : `xmlns:${GV}`;
                      const iV = VV.lookupPrefix(FV);
                      return iV ? `${iV}:${GV}` : GV
                    }(kV, lV, fV),
                    yV = fV ? kV.getAttributeNS(fV, lV) : VV.target.getAttribute(lV);
                  if ("value" === KV) {
                    const VV = kV,
                      GV = AG(VV);
                    yV = wG({
                      element: VV,
                      maskInputOptions: this.maskInputOptions,
                      tagName: kV.tagName,
                      type: GV,
                      value: yV,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (YF(VV.target, this.blockClass, this.blockSelector, !1) || yV === VV.oldValue) return;
                  let IV = this.attributeMap.get(VV.target);
                  const dV = "iframe" === iV && "src" === KV;
                  if (dV && !this.keepIframeSrcFn(yV) && kV.contentDocument) return;
                  if ("type" === KV && "input" === iV && "password" === (VV.oldValue || "").toLowerCase() && kV.setAttribute("data-rr-is-password", "true"), !nG(iV, KV)) {
                    var FV;
                    IV || (IV = {
                      node: VV.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(IV), this.attributeMap.set(VV.target, IV));
                    const GV = HG(this.doc, iV, oG(KV), yV, kV, this.dataURLOptions);
                    if (dV && !this.keepIframeSrcFn(yV) && (KV = "rr_src"), IV.attributes[KV] = GV, null === (FV = this.generatedAttributes.get(VV.target)) || void 0 === FV || FV.delete(KV), "style" === KV) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (VV) {
                        this.unattachedDoc = this.doc
                      }
                      const GV = this.unattachedDoc.createElement("span"),
                        FV = kV.style;
                      VV.oldValue && (GV.style.cssText = VV.oldValue);
                      for (const VV of Array.from(FV)) {
                        const kV = FV.getPropertyValue(VV),
                          iV = FV.getPropertyPriority(VV);
                        kV !== GV.style.getPropertyValue(VV) || iV !== GV.style.getPropertyPriority(VV) ? IV.styleDiff[VV] = "" === iV ? kV : [kV, iV] : IV._unchangedStyles[VV] = [kV, iV]
                      }
                      for (const VV of Array.from(GV.style)) "" === FV.getPropertyValue(VV) && (IV.styleDiff[VV] = !1)
                    } else if ("open" === KV && "dialog" === iV) {
                      IV.attributes.rr_open_mode = kV.matches("dialog:modal") ? "modal" : "non-modal";
                      let GV = this.generatedAttributes.get(VV.target);
                      GV || (GV = new Set, this.generatedAttributes.set(VV.target, GV)), GV.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (YF(VV.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === VV.target.tagName) return void this.genTextAreaValueMutation(VV.target);
                  VV.addedNodes.forEach((GV => this.genAdds(GV, VV.target))), VV.removedNodes.forEach((GV => {
                    const FV = this.mirror.getId(GV),
                      kV = fG(VV.target) ? this.mirror.getId(pV.host(VV.target)) : this.mirror.getId(VV.target);
                    YF(VV.target, this.blockClass, this.blockSelector, !1) || wF(GV, this.mirror, this.slimDOMOptions) || ! function(VV, GV) {
                      return -1 !== GV.getId(VV)
                    }(GV, this.mirror) || (this.addedSet.has(GV) ? (UF(this.addedSet, GV), this.droppedSet.add(GV)) : this.addedSet.has(VV.target) && -1 === FV || oF(VV.target, this.mirror) || (this.movedSet.has(GV) && this.movedMap[DF(FV, kV)] ? UF(this.movedSet, GV) : (this.removes.push({
                      parentId: kV,
                      id: FV,
                      isShadow: !(!fG(VV.target) || !KG(VV.target)) || void 0
                    }), function(VV, GV) {
                      const FV = [VV];
                      for (; FV.length;) {
                        const VV = FV.pop();
                        GV.has(VV) || (GV.add(VV), pV.childNodes(VV).forEach((VV => FV.push(VV))))
                      }
                    }(GV, this.removesSubTreeCache))), this.mapRemoves.add(GV))
                  }))
              }
            })), iG(this, "genAdds", ((VV, GV) => {
              if (!this.processedNodeManager.inOtherBuffer(VV, this)) {
                if (this.addedSet.has(VV)) return this.addedSet.delete(VV), void this.addedSet.add(VV);
                if (!this.movedSet.has(VV)) {
                  if (this.mirror.hasNode(VV)) {
                    if (wF(VV, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(VV);
                    let FV = null;
                    GV && this.mirror.hasNode(GV) && (FV = this.mirror.getId(GV)), FV && -1 !== FV && (this.movedMap[DF(this.mirror.getId(VV), FV)] = !0)
                  } else this.addedSet.add(VV), this.droppedSet.delete(VV);
                  if (!YF(VV, this.blockClass, this.blockSelector, !1)) {
                    if (VV.nodeType === VV.TEXT_NODE) return;
                    const GV = pV.childNodes(VV);
                    for (let VV = 0, FV = GV.length; FV > VV; VV++) {
                      const FV = GV[VV];
                      FV && this.genAdds(FV)
                    }
                    if (AF(VV)) {
                      const GV = pV.childNodes(pV.shadowRoot(VV));
                      for (let FV = 0, kV = GV.length; kV > FV; FV++) {
                        const kV = GV[FV];
                        kV && (this.processedNodeManager.add(kV, this), this.genAdds(kV, VV))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(VV) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((GV => {
              this[GV] = VV[GV]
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
            for (const VV of this.mapRemoves) this.mapRemoves.delete(VV), this.mirror.removeNodeFromMap(VV)
          }
          isBlockedAtEmission(VV) {
            const GV = this.blockClass,
              FV = GV && "string" != typeof GV && (GV.global || GV.sticky) ? new RegExp(GV) : null;
            for (; VV;) {
              if (FV && (FV.lastIndex = 0), YF(VV, FV || GV, this.blockSelector, !0)) return !0;
              const kV = "getRootNode" in VV ? pV.getRootNode(VV) : null;
              VV = (null == kV ? void 0 : kV.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? pV.host(kV) : null
            }
            return !1
          }
        };

      function UF(VV, GV) {
        const FV = [GV];
        for (; FV.length;) {
          const GV = FV.pop();
          if (VV.delete(GV), GV.nodeType === GV.TEXT_NODE) continue;
          const kV = pV.childNodes(GV);
          for (let VV = 0, iV = kV.length; iV > VV; VV++) {
            const GV = kV[VV];
            GV && FV.push(GV)
          }
        }
      }

      function JF(VV, GV, FV) {
        return 0 !== VV.size && function(VV, GV) {
          const FV = pV.parentNode(GV);
          return !!FV && VV.has(FV)
        }(VV, GV)
      }

      function EF(VV, GV) {
        if (0 === VV.size) return !1;
        let FV = pV.parentNode(GV);
        for (; FV;) {
          if (VV.has(FV)) return !0;
          FV = pV.parentNode(FV)
        }
        return !1
      }
      var uF = function(VV) {
          let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return BF ? function() {
            try {
              return VV(...arguments)
            } catch (VV) {
              if (BF && !0 === BF(VV, GV)) return;
              throw VV
            }
          } : VV
        },
        rF = [];

      function ZF(VV) {
        try {
          if ("composedPath" in VV) {
            const GV = VV.composedPath();
            if (GV.length) return GV[0]
          } else if ("path" in VV && VV.path.length) return VV.path[0]
        } catch (VV) {}
        return VV && VV.target
      }

      function WF(VV, GV) {
        const FV = new CF;
        let kV;
        FV.init(VV);
        try {
          kV = new(TV())(uF(FV.processMutations.bind(FV)));
          const iV = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return VV.attributeFilter && VV.attributeFilter.length > 0 && (iV.attributeFilter = VV.attributeFilter), kV.observe(GV, iV), rF.push(FV), {
            observer: kV,
            buffer: FV
          }
        } catch (VV) {
          try {
            null == kV || kV.disconnect(), FV.destroy(), FV.reset()
          } catch (VV) {}
          throw VV
        }
      }

      function vF(VV) {
        let {
          scrollCb: GV,
          doc: FV,
          mirror: kV,
          blockClass: iV,
          blockSelector: lV,
          sampling: fV
        } = VV;
        const KV = new Map,
          yV = VV => {
            const fV = ZF(VV);
            if (!fV || YF(fV, iV, lV, !0)) return;
            const yV = kV.getId(fV);
            let IV, dV;
            if (fV === FV && FV.defaultView) {
              const VV = jF(FV.defaultView);
              IV = VV.left, dV = VV.top
            } else IV = fV.scrollLeft, dV = fV.scrollTop;
            const XV = `${IV},${dV}`;
            KV.get(yV) !== XV && (KV.set(yV, XV), GV({
              id: yV,
              x: IV,
              y: dV
            }))
          },
          IV = [lF("scroll", uF(XF(uF((VV => yV(VV))), fV.scroll || 100)), FV)];
        return "onscrollend" in FV && IV.push(lF("scrollend", uF(yV), FV)), () => IV.forEach((VV => VV()))
      }

      function SF(VV, GV) {
        for (let FV = rF.length - 1; FV >= 0; FV--) {
          const kV = rF[FV];
          if (!kV) continue;
          let iV = kV.bufferBelongsToIframe(VV);
          !iV && GV && GV.has(kV.bufferDoc()) && (iV = !0), iV && (kV.reset(), rF.splice(FV, 1))
        }
      }
      var PF = ["INPUT", "TEXTAREA", "SELECT"],
        HF = new WeakMap;

      function nF(VV) {
        return function VV(GV, FV) {
          if (bF("CSSGroupingRule") && GV.parentRule instanceof CSSGroupingRule || bF("CSSMediaRule") && GV.parentRule instanceof CSSMediaRule || bF("CSSSupportsRule") && GV.parentRule instanceof CSSSupportsRule || bF("CSSConditionRule") && GV.parentRule instanceof CSSConditionRule) {
            const kV = Array.from(GV.parentRule.cssRules).indexOf(GV);
            return FV.unshift(kV), VV(GV.parentRule, FV)
          }
          if (GV.parentStyleSheet) {
            const VV = Array.from(GV.parentStyleSheet.cssRules).indexOf(GV);
            FV.unshift(VV)
          }
          return FV
        }(VV, [])
      }

      function xF(VV, GV, FV) {
        let kV, iV;
        return VV ? (VV.ownerNode ? kV = GV.getId(VV.ownerNode) : iV = FV.getId(VV), {
          styleId: iV,
          id: kV
        }) : {}
      }

      function sF(VV, GV) {
        let {
          mirror: FV,
          stylesheetManager: kV
        } = VV;
        var iV, lV;
        let fV = null;
        fV = FV.getId("#document" === GV.nodeName ? GV : pV.host(GV));
        const KV = "#document" === GV.nodeName ? null === (iV = GV.defaultView) || void 0 === iV ? void 0 : iV.Document : null === (lV = GV.ownerDocument) || void 0 === lV || null === (lV = lV.defaultView) || void 0 === lV ? void 0 : lV.ShadowRoot,
          yV = (null == KV ? void 0 : KV.prototype) ? Object.getOwnPropertyDescriptor(null == KV ? void 0 : KV.prototype, "adoptedStyleSheets") : void 0;
        return null !== fV && -1 !== fV && KV && yV ? (Object.defineProperty(GV, "adoptedStyleSheets", {
          configurable: yV.configurable,
          enumerable: yV.enumerable,
          get() {
            var VV;
            return null === (VV = yV.get) || void 0 === VV ? void 0 : VV.call(this)
          },
          set(VV) {
            let GV;
            try {
              var FV;
              GV = null === (FV = yV.set) || void 0 === FV ? void 0 : FV.call(this, VV)
            } catch (VV) {
              if (VV && "object" == typeof VV && "NotAllowedError" === VV.name) return;
              throw VV
            }
            if (null !== fV && -1 !== fV) try {
              kV.adoptStyleSheets(VV, fV)
            } catch (VV) {}
            return GV
          }
        }), uF((() => {
          Object.defineProperty(GV, "adoptedStyleSheets", {
            configurable: yV.configurable,
            enumerable: yV.enumerable,
            get: yV.get,
            set: yV.set
          })
        }))) : () => {}
      }
      var NF = new Set;

      function zF(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const FV = VV.doc.defaultView;
        if (!FV) return () => {};
        let iV, lV;
        ! function(VV, GV) {
          const {
            mutationCb: FV,
            mousemoveCb: kV,
            mouseInteractionCb: iV,
            scrollCb: lV,
            viewportResizeCb: fV,
            inputCb: KV,
            mediaInteractionCb: yV,
            styleSheetRuleCb: IV,
            styleDeclarationCb: dV,
            canvasMutationCb: XV,
            fontCb: MV,
            selectionCb: LV,
            customElementCb: jV
          } = VV;
          VV.mutationCb = function() {
            GV.mutation && GV.mutation(...arguments), FV(...arguments)
          }, VV.mousemoveCb = function() {
            GV.mousemove && GV.mousemove(...arguments), kV(...arguments)
          }, VV.mouseInteractionCb = function() {
            GV.mouseInteraction && GV.mouseInteraction(...arguments), iV(...arguments)
          }, VV.scrollCb = function() {
            GV.scroll && GV.scroll(...arguments), lV(...arguments)
          }, VV.viewportResizeCb = function() {
            GV.viewportResize && GV.viewportResize(...arguments), fV(...arguments)
          }, VV.inputCb = function() {
            GV.input && GV.input(...arguments), KV(...arguments)
          }, VV.mediaInteractionCb = function() {
            GV.mediaInteaction && GV.mediaInteaction(...arguments), yV(...arguments)
          }, VV.styleSheetRuleCb = function() {
            GV.styleSheetRule && GV.styleSheetRule(...arguments), IV(...arguments)
          }, VV.styleDeclarationCb = function() {
            GV.styleDeclaration && GV.styleDeclaration(...arguments), dV(...arguments)
          }, VV.canvasMutationCb = function() {
            GV.canvasMutation && GV.canvasMutation(...arguments), XV(...arguments)
          }, VV.fontCb = function() {
            GV.font && GV.font(...arguments), MV(...arguments)
          }, VV.selectionCb = function() {
            GV.selection && GV.selection(...arguments), LV(...arguments)
          }, VV.customElementCb = function() {
            GV.customElement && GV.customElement(...arguments), jV(...arguments)
          }
        }(VV, GV);
        const fV = [],
          KV = uF((() => {
            try {
              if (lV) try {
                lV.destroy(), lV.reset()
              } finally {
                const VV = rF.indexOf(lV); - 1 !== VV && rF.splice(VV, 1)
              }
              VV.shadowDomManager.resetForDoc(VV.doc), null == iV || iV.disconnect()
            } finally {
              yF(fV)
            }
          })),
          XV = (VV, GV) => {
            const FV = uF((() => {
              try {
                return GV()
              } catch (GV) {
                throw NF.add(VV), GV
              }
            }))();
            "function" == typeof FV && fV.push(FV)
          };
        try {
          if (VV.recordDOM && XV("mutation", (() => {
              const GV = WF(VV, VV.doc);
              iV = GV.observer, lV = GV.buffer
            })), XV("move", (() => function(VV) {
              let {
                mousemoveCb: GV,
                sampling: FV,
                doc: kV,
                mirror: iV
              } = VV;
              if (!1 === FV.mousemove) return () => {};
              const lV = "number" == typeof FV.mousemove ? FV.mousemove : 50,
                fV = "number" == typeof FV.mousemoveCallback ? FV.mousemoveCallback : 500;
              let KV, IV = [];
              const dV = XF(uF((VV => {
                  const FV = Date.now() - KV;
                  GV(IV.map((VV => (VV.timeOffset -= FV, VV))), VV), IV = [], KV = null
                })), fV),
                XV = uF(XF(uF((VV => {
                  const GV = ZF(VV),
                    {
                      clientX: FV,
                      clientY: kV
                    } = OF(VV) ? VV.changedTouches[0] : VV;
                  KV || (KV = LF()), IV.push({
                    x: FV,
                    y: kV,
                    id: iV.getId(GV),
                    timeOffset: LF() - KV
                  }), dV("undefined" != typeof DragEvent && VV instanceof DragEvent ? yV.Drag : VV instanceof MouseEvent ? yV.MouseMove : yV.TouchMove)
                })), lV, {
                  trailing: !1
                })),
                MV = [lF("mousemove", XV, kV), lF("touchmove", XV, kV), lF("drag", XV, kV)];
              return uF((() => {
                MV.forEach((VV => VV()))
              }))
            }(VV))), XV("mouseInteraction", (() => function(VV) {
              let {
                mouseInteractionCb: GV,
                doc: FV,
                mirror: iV,
                blockClass: lV,
                blockSelector: fV,
                sampling: KV
              } = VV;
              if (!1 === KV.mouseInteraction) return () => {};
              const yV = !0 === KV.mouseInteraction || void 0 === KV.mouseInteraction ? {} : KV.mouseInteraction,
                XV = [];
              let MV = null;
              return Object.keys(IV).filter((VV => Number.isNaN(Number(VV)) && !VV.endsWith("_Departed") && !1 !== yV[VV])).forEach((VV => {
                let KV = oG(VV);
                const yV = (VV => FV => {
                  const KV = ZF(FV);
                  if (YF(KV, lV, fV, !0)) return;
                  let yV = null,
                    XV = VV;
                  if ("pointerType" in FV) {
                    switch (FV.pointerType) {
                      case "mouse":
                        yV = dV.Mouse;
                        break;
                      case "touch":
                        yV = dV.Touch;
                        break;
                      case "pen":
                        yV = dV.Pen
                    }
                    yV === dV.Touch && (IV[VV] === IV.MouseDown ? XV = "TouchStart" : IV[VV] === IV.MouseUp && (XV = "TouchEnd"))
                  } else OF(FV) && (yV = dV.Touch);
                  null !== yV ? (MV = yV, (XV.startsWith("Touch") && yV === dV.Touch || XV.startsWith("Mouse") && yV === dV.Mouse) && (yV = null)) : IV[VV] === IV.Click && (yV = MV, MV = null);
                  const LV = OF(FV) ? FV.changedTouches[0] : FV;
                  if (!LV) return;
                  const jV = iV.getId(KV),
                    {
                      clientX: RV,
                      clientY: eV
                    } = LV;
                  uF(GV)(kV({
                    type: IV[XV],
                    id: jV,
                    x: RV,
                    y: eV
                  }, null !== yV && {
                    pointerType: yV
                  }))
                })(VV);
                if (window.PointerEvent) switch (IV[VV]) {
                  case IV.MouseDown:
                  case IV.MouseUp:
                    KV = KV.replace("mouse", "pointer");
                    break;
                  case IV.TouchStart:
                  case IV.TouchEnd:
                    return
                }
                XV.push(lF(KV, yV, FV))
              })), uF((() => {
                XV.forEach((VV => VV()))
              }))
            }(VV))), XV("scroll", (() => vF(VV))), XV("viewportResize", (() => function(VV, GV) {
              let {
                viewportResizeCb: FV
              } = VV, {
                win: kV
              } = GV, iV = -1, lV = -1;
              return lF("resize", uF(XF(uF((() => {
                const VV = RF(),
                  GV = eF();
                iV === VV && lV === GV || (FV({
                  width: Number(GV),
                  height: Number(VV)
                }), iV = VV, lV = GV)
              })), 200)), kV)
            }(VV, {
              win: FV
            }))), XV("input", (() => function(VV) {
              let {
                inputCb: GV,
                doc: FV,
                mirror: iV,
                blockClass: lV,
                blockSelector: fV,
                ignoreClass: KV,
                ignoreSelector: yV,
                maskInputOptions: IV,
                maskInputFn: dV,
                sampling: XV,
                userTriggeredOnInput: MV
              } = VV;

              function LV(VV) {
                let GV = ZF(VV);
                const kV = VV.isTrusted,
                  iV = FV.defaultView;
                if (GV && iV && !(GV instanceof iV.HTMLElement)) return;
                const XV = GV && GV.tagName;
                if (GV && "OPTION" === XV && (GV = pV.parentElement(GV)), !GV || !XV || 0 > PF.indexOf(XV) || YF(GV, lV, fV, !0)) return;
                if (GV.classList.contains(KV) || yV && GV.matches(yV)) return;
                let LV = GV.value,
                  RV = !1;
                const eV = AG(GV) || "";
                "radio" === eV || "checkbox" === eV ? RV = GV.checked : (IV[XV.toLowerCase()] || IV[eV]) && (LV = wG({
                  element: GV,
                  maskInputOptions: IV,
                  tagName: XV,
                  type: eV,
                  value: LV,
                  maskInputFn: dV
                })), jV(GV, MV ? {
                  text: LV,
                  isChecked: RV,
                  userTriggered: kV
                } : {
                  text: LV,
                  isChecked: RV
                });
                const gV = GV.name;
                "radio" === eV && gV && RV && FV.querySelectorAll(`input[type="radio"][name="${gV}"]`).forEach((VV => {
                  if (VV !== GV) {
                    const GV = VV.value;
                    jV(VV, MV ? {
                      text: GV,
                      isChecked: !RV,
                      userTriggered: !1
                    } : {
                      text: GV,
                      isChecked: !RV
                    })
                  }
                }))
              }

              function jV(VV, FV) {
                const lV = HF.get(VV);
                if (!lV || lV.text !== FV.text || lV.isChecked !== FV.isChecked) {
                  HF.set(VV, FV);
                  const lV = iV.getId(VV);
                  uF(GV)(kV(kV({}, FV), {}, {
                    id: lV
                  }))
                }
              }
              const RV = ("last" === XV.input ? ["change"] : ["input", "change"]).map((VV => lF(VV, uF(LV), FV))),
                eV = FV.defaultView;
              if (!eV) return () => {
                RV.forEach((VV => VV()))
              };
              const gV = eV.Object.getOwnPropertyDescriptor(eV.HTMLInputElement.prototype, "value");
              return gV && gV.set && RV.push(...[
                [eV.HTMLInputElement.prototype, "value"],
                [eV.HTMLInputElement.prototype, "checked"],
                [eV.HTMLSelectElement.prototype, "value"],
                [eV.HTMLTextAreaElement.prototype, "value"],
                [eV.HTMLSelectElement.prototype, "selectedIndex"],
                [eV.HTMLOptionElement.prototype, "selected"]
              ].map((VV => MF(VV[0], VV[1], {
                set() {
                  uF(LV)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, eV)))), uF((() => {
                yF(RV)
              }))
            }(VV))), XV("mediaInteraction", (() => function(VV) {
              let {
                mediaInteractionCb: GV,
                blockClass: FV,
                blockSelector: kV,
                mirror: iV,
                sampling: lV,
                doc: fV
              } = VV;
              const KV = uF((VV => XF(uF((lV => {
                  const fV = ZF(lV);
                  if (!fV || YF(fV, FV, kV, !0)) return;
                  const {
                    currentTime: KV,
                    volume: yV,
                    muted: IV,
                    playbackRate: dV,
                    loop: XV
                  } = fV;
                  GV({
                    type: VV,
                    id: iV.getId(fV),
                    currentTime: KV,
                    volume: yV,
                    muted: IV,
                    playbackRate: dV,
                    loop: XV
                  })
                })), lV.media || 500))),
                yV = [lF("play", KV(MV.Play), fV), lF("pause", KV(MV.Pause), fV), lF("seeked", KV(MV.Seeked), fV), lF("volumechange", KV(MV.VolumeChange), fV), lF("ratechange", KV(MV.RateChange), fV)];
              return uF((() => {
                yV.forEach((VV => VV()))
              }))
            }(VV))), VV.recordDOM) {
            const GV = function(VV) {
              const GV = new Map,
                FV = new Set;
              let kV = !0;
              const iV = VV => {
                  if (kV) try {
                    VV()
                  } catch (VV) {}
                },
                lV = VV => {
                  var FV;
                  const kV = GV.get(VV);
                  if (kV) {
                    for (; null === (FV = kV[0]) || void 0 === FV ? void 0 : FV.ready;) {
                      const VV = kV.shift();
                      (null == VV ? void 0 : VV.emit) && iV(VV.emit)
                    }
                    0 === kV.length && GV.delete(VV)
                  }
                };
              return {
                queueMutation(VV, FV) {
                  if (!VV) return void iV(FV);
                  const kV = GV.get(VV);
                  kV ? (kV.push({
                    emit: FV,
                    ready: !0
                  }), lV(VV)) : iV(FV)
                },
                queuePendingMutation(fV, KV, yV) {
                  if (!kV) return () => {};
                  let IV = GV.get(fV);
                  IV || (IV = [], GV.set(fV, IV));
                  const dV = {
                    emit: KV,
                    ready: !1
                  };
                  IV.push(dV);
                  let XV, MV = !1,
                    LV = !1;
                  const jV = () => {
                    MV || LV || (MV = !0, void 0 !== XV && FV.delete(XV), dV.ready = !0, dV.emit = void 0, lV(fV))
                  };
                  try {
                    XV = VV.setTimeout(jV, 5e3), MV || LV ? VV.clearTimeout(XV) : FV.add(XV)
                  } catch (VV) {
                    jV()
                  }
                  return GV => {
                    !LV && kV && (LV = !0, void 0 !== XV && (VV.clearTimeout(XV), FV.delete(XV)), MV ? GV && iV(yV) : (dV.ready = !0, GV || (dV.emit = void 0), lV(fV)))
                  }
                },
                reset() {
                  kV = !1, FV.forEach((GV => VV.clearTimeout(GV))), FV.clear(), GV.clear()
                }
              }
            }(FV);
            fV.push(GV.reset), XV("styleSheet", (() => function(VV, GV) {
              let {
                styleSheetRuleCb: FV,
                mirror: kV,
                stylesheetManager: iV
              } = VV, {
                win: lV,
                mutationQueue: fV
              } = GV;
              if (!lV.CSSStyleSheet || !lV.CSSStyleSheet.prototype) return () => {};
              const KV = lV.CSSStyleSheet.prototype.insertRule;
              lV.CSSStyleSheet.prototype.insertRule = new Proxy(KV, {
                apply: uF(((VV, GV, lV) => {
                  const [KV] = lV, yV = VV.apply(GV, lV);
                  iV.onCssomSheetMutation(GV);
                  const {
                    id: IV,
                    styleId: dV
                  } = xF(GV, kV, iV.styleMirror);
                  return (IV && -1 !== IV || dV && -1 !== dV) && fV.queueMutation(GV, (() => FV({
                    id: IV,
                    styleId: dV,
                    adds: [{
                      rule: KV,
                      index: yV
                    }]
                  }))), yV
                }), "host")
              }), lV.CSSStyleSheet.prototype.addRule = function(VV, GV) {
                let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return lV.CSSStyleSheet.prototype.insertRule.apply(this, [`${VV} { ${GV} }`, FV])
              };
              const yV = lV.CSSStyleSheet.prototype.deleteRule;
              let IV, dV;
              lV.CSSStyleSheet.prototype.deleteRule = new Proxy(yV, {
                apply: uF(((VV, GV, lV) => {
                  const [KV] = lV, yV = VV.apply(GV, lV);
                  iV.onCssomSheetMutation(GV);
                  const {
                    id: IV,
                    styleId: dV
                  } = xF(GV, kV, iV.styleMirror);
                  return (IV && -1 !== IV || dV && -1 !== dV) && fV.queueMutation(GV, (() => FV({
                    id: IV,
                    styleId: dV,
                    removes: [{
                      index: KV
                    }]
                  }))), yV
                }), "host")
              }), lV.CSSStyleSheet.prototype.removeRule = function(VV) {
                return lV.CSSStyleSheet.prototype.deleteRule.apply(this, [VV])
              }, lV.CSSStyleSheet.prototype.replace && (IV = lV.CSSStyleSheet.prototype.replace, lV.CSSStyleSheet.prototype.replace = new Proxy(IV, {
                apply: uF(((VV, GV, lV) => {
                  const [KV] = lV, yV = VV.apply(GV, lV);
                  try {
                    const VV = null == yV ? void 0 : yV.then;
                    if (GV.ownerNode || !yV || "function" != typeof VV) return yV;
                    iV.onCssomSheetMutation(GV);
                    const {
                      id: lV,
                      styleId: IV
                    } = xF(GV, kV, iV.styleMirror);
                    if (!(lV && -1 !== lV || IV && -1 !== IV)) return yV;
                    const dV = fV.queuePendingMutation(GV, (() => FV({
                      id: lV,
                      styleId: IV,
                      replace: KV
                    })), (() => {
                      const VV = XG(GV);
                      null !== VV && FV({
                        id: lV,
                        styleId: IV,
                        replace: VV
                      })
                    }));
                    try {
                      VV.call(yV, (() => dV(!0)), (() => dV(!1)))
                    } catch (FV) {
                      dV(!1)
                    }
                  } catch (FV) {}
                  return yV
                }), "host")
              })), lV.CSSStyleSheet.prototype.replaceSync && (dV = lV.CSSStyleSheet.prototype.replaceSync, lV.CSSStyleSheet.prototype.replaceSync = new Proxy(dV, {
                apply: uF(((VV, GV, lV) => {
                  const [KV] = lV, yV = VV.apply(GV, lV);
                  iV.onCssomSheetMutation(GV);
                  const {
                    id: IV,
                    styleId: dV
                  } = xF(GV, kV, iV.styleMirror);
                  return (IV && -1 !== IV || dV && -1 !== dV) && fV.queueMutation(GV, (() => FV({
                    id: IV,
                    styleId: dV,
                    replaceSync: KV
                  }))), yV
                }), "host")
              }));
              const XV = {};
              hF("CSSGroupingRule") ? XV.CSSGroupingRule = lV.CSSGroupingRule : (hF("CSSMediaRule") && (XV.CSSMediaRule = lV.CSSMediaRule), hF("CSSConditionRule") && (XV.CSSConditionRule = lV.CSSConditionRule), hF("CSSSupportsRule") && (XV.CSSSupportsRule = lV.CSSSupportsRule));
              const MV = {};
              return Object.entries(XV).forEach((VV => {
                let [GV, lV] = VV;
                MV[GV] = {
                  insertRule: lV.prototype.insertRule,
                  deleteRule: lV.prototype.deleteRule
                }, lV.prototype.insertRule = new Proxy(MV[GV].insertRule, {
                  apply: uF(((VV, GV, lV) => {
                    const [KV] = lV, yV = VV.apply(GV, lV);
                    iV.onCssomSheetMutation(GV.parentStyleSheet);
                    const {
                      id: IV,
                      styleId: dV
                    } = xF(GV.parentStyleSheet, kV, iV.styleMirror);
                    if (GV.parentStyleSheet && (IV && -1 !== IV || dV && -1 !== dV)) {
                      const VV = [...nF(GV), yV];
                      fV.queueMutation(GV.parentStyleSheet, (() => FV({
                        id: IV,
                        styleId: dV,
                        adds: [{
                          rule: KV,
                          index: VV
                        }]
                      })))
                    }
                    return yV
                  }), "host")
                }), lV.prototype.deleteRule = new Proxy(MV[GV].deleteRule, {
                  apply: uF(((VV, GV, lV) => {
                    const [KV] = lV, yV = VV.apply(GV, lV);
                    iV.onCssomSheetMutation(GV.parentStyleSheet);
                    const {
                      id: IV,
                      styleId: dV
                    } = xF(GV.parentStyleSheet, kV, iV.styleMirror);
                    if (GV.parentStyleSheet && (IV && -1 !== IV || dV && -1 !== dV)) {
                      const VV = [...nF(GV), KV];
                      fV.queueMutation(GV.parentStyleSheet, (() => FV({
                        id: IV,
                        styleId: dV,
                        removes: [{
                          index: VV
                        }]
                      })))
                    }
                    return yV
                  }), "host")
                })
              })), uF((() => {
                lV.CSSStyleSheet.prototype.insertRule = KV, lV.CSSStyleSheet.prototype.deleteRule = yV, IV && (lV.CSSStyleSheet.prototype.replace = IV), dV && (lV.CSSStyleSheet.prototype.replaceSync = dV), Object.entries(XV).forEach((VV => {
                  let [GV, FV] = VV;
                  FV.prototype.insertRule = MV[GV].insertRule, FV.prototype.deleteRule = MV[GV].deleteRule
                }))
              }))
            }(VV, {
              win: FV,
              mutationQueue: GV
            }))), XV("adoptedStyleSheet", (() => sF(VV, VV.doc))), XV("styleDeclaration", (() => function(VV, GV) {
              let {
                styleDeclarationCb: FV,
                mirror: kV,
                ignoreCSSAttributes: iV,
                stylesheetManager: lV
              } = VV, {
                win: fV,
                mutationQueue: KV
              } = GV;
              const yV = fV.CSSStyleDeclaration.prototype.setProperty;
              fV.CSSStyleDeclaration.prototype.setProperty = new Proxy(yV, {
                apply: uF(((VV, GV, fV) => {
                  var yV;
                  const [IV, dV, XV] = fV, MV = VV.apply(GV, fV);
                  if (iV.has(IV)) return MV;
                  const LV = null === (yV = GV.parentRule) || void 0 === yV ? void 0 : yV.parentStyleSheet;
                  lV.onCssomSheetMutation(LV);
                  const {
                    id: jV,
                    styleId: RV
                  } = xF(LV, kV, lV.styleMirror);
                  if (jV && -1 !== jV || RV && -1 !== RV) {
                    const VV = nF(GV.parentRule);
                    KV.queueMutation(LV, (() => FV({
                      id: jV,
                      styleId: RV,
                      set: {
                        property: IV,
                        value: dV,
                        priority: XV
                      },
                      index: VV
                    })))
                  }
                  return MV
                }), "host")
              });
              const IV = fV.CSSStyleDeclaration.prototype.removeProperty;
              return fV.CSSStyleDeclaration.prototype.removeProperty = new Proxy(IV, {
                apply: uF(((VV, GV, fV) => {
                  var yV;
                  const [IV] = fV, dV = VV.apply(GV, fV);
                  if (iV.has(IV)) return dV;
                  const XV = null === (yV = GV.parentRule) || void 0 === yV ? void 0 : yV.parentStyleSheet;
                  lV.onCssomSheetMutation(XV);
                  const {
                    id: MV,
                    styleId: LV
                  } = xF(XV, kV, lV.styleMirror);
                  if (MV && -1 !== MV || LV && -1 !== LV) {
                    const VV = nF(GV.parentRule);
                    KV.queueMutation(XV, (() => FV({
                      id: MV,
                      styleId: LV,
                      remove: {
                        property: IV
                      },
                      index: VV
                    })))
                  }
                  return dV
                }), "host")
              }), uF((() => {
                fV.CSSStyleDeclaration.prototype.setProperty = yV, fV.CSSStyleDeclaration.prototype.removeProperty = IV
              }))
            }(VV, {
              win: FV,
              mutationQueue: GV
            }))), VV.collectFonts && XV("font", (() => function(VV) {
              let {
                fontCb: GV,
                doc: FV
              } = VV;
              const kV = FV.defaultView;
              if (!kV) return () => {};
              const iV = [],
                lV = new WeakMap,
                fV = kV.FontFace;
              kV.FontFace = function(VV, GV, FV) {
                const kV = new fV(VV, GV, FV);
                return lV.set(kV, {
                  family: VV,
                  buffer: "string" != typeof GV,
                  descriptors: FV,
                  fontSource: "string" == typeof GV ? GV : JSON.stringify(Array.from(new Uint8Array(GV)))
                }), kV
              };
              const KV = cV(FV.fonts, "add", (function(VV) {
                return function(FV) {
                  return setTimeout(uF((() => {
                    const VV = lV.get(FV);
                    VV && (GV(VV), lV.delete(FV))
                  })), 0), VV.apply(this, [FV])
                }
              }));
              return iV.push((() => {
                kV.FontFace = fV
              })), iV.push(KV), uF((() => {
                iV.forEach((VV => VV()))
              }))
            }(VV)))
          }
          XV("selection", (() => function(VV) {
            const {
              doc: GV,
              mirror: FV,
              blockClass: kV,
              blockSelector: iV,
              selectionCb: lV
            } = VV;
            let fV = !0;
            const KV = uF((() => {
              const VV = GV.getSelection();
              if (!VV || fV && (null == VV ? void 0 : VV.isCollapsed)) return;
              fV = VV.isCollapsed || !1;
              const KV = [],
                yV = VV.rangeCount || 0;
              for (let GV = 0; yV > GV; GV++) {
                const {
                  startContainer: lV,
                  startOffset: fV,
                  endContainer: yV,
                  endOffset: IV
                } = VV.getRangeAt(GV);
                YF(lV, kV, iV, !0) || YF(yV, kV, iV, !0) || KV.push({
                  start: FV.getId(lV),
                  startOffset: fV,
                  end: FV.getId(yV),
                  endOffset: IV
                })
              }
              lV({
                ranges: KV
              })
            }));
            return KV(), lF("selectionchange", KV)
          }(VV))), XV("customElement", (() => function(VV) {
            let {
              doc: GV,
              customElementCb: FV
            } = VV;
            const kV = GV.defaultView;
            return kV && kV.customElements ? cV(kV.customElements, "define", (function(VV) {
              return function(GV, kV, iV) {
                try {
                  FV({
                    define: {
                      name: GV
                    }
                  })
                } catch (VV) {
                  console.warn(`Custom element callback failed for ${GV}`)
                }
                return VV.apply(this, [GV, kV, iV])
              }
            })) : () => {}
          }(VV)));
          for (const GV of VV.plugins) XV(`plugin:${GV.name}`, (() => GV.observer(GV.callback, FV, GV.options)))
        } catch (VV) {
          try {
            KV()
          } catch (VV) {}
          throw VV
        }
        return KV
      }

      function bF(VV) {
        return void 0 !== window[VV]
      }

      function hF(VV) {
        return Boolean(void 0 !== window[VV] && window[VV].prototype && "insertRule" in window[VV].prototype && "deleteRule" in window[VV].prototype)
      }
      var QF = class {
          constructor(VV) {
            iG(this, "generateIdFn", void 0), iG(this, "iframeRemoteIdToLocalIdMap", new WeakMap), iG(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = VV
          }
          getId(VV, GV, FV, kV) {
            if (0 > GV) return GV;
            const iV = FV || this.getRemoteIdToLocalIdMap(VV),
              lV = kV || this.getLocalIdToRemoteIdMap(VV);
            let fV = iV.get(GV);
            return void 0 === fV && (fV = this.generateIdFn(), iV.set(GV, fV), lV.set(fV, GV)), fV
          }
          getIds(VV, GV) {
            const FV = this.getRemoteIdToLocalIdMap(VV),
              kV = this.getLocalIdToRemoteIdMap(VV);
            return GV.map((GV => this.getId(VV, GV, FV, kV)))
          }
          getRemoteId(VV, GV, FV) {
            var kV;
            return "number" != typeof GV || 0 > GV ? GV : null !== (kV = (FV || this.getLocalIdToRemoteIdMap(VV)).get(GV)) && void 0 !== kV ? kV : -1
          }
          getRemoteIds(VV, GV) {
            const FV = this.getLocalIdToRemoteIdMap(VV);
            return GV.map((GV => this.getRemoteId(VV, GV, FV)))
          }
          reset(VV) {
            if (!VV) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(VV), this.iframeLocalIdToRemoteIdMap.delete(VV)
          }
          getRemoteIdToLocalIdMap(VV) {
            let GV = this.iframeRemoteIdToLocalIdMap.get(VV);
            return GV || (GV = new Map, this.iframeRemoteIdToLocalIdMap.set(VV, GV)), GV
          }
          getLocalIdToRemoteIdMap(VV) {
            let GV = this.iframeLocalIdToRemoteIdMap.get(VV);
            return GV || (GV = new Map, this.iframeLocalIdToRemoteIdMap.set(VV, GV)), GV
          }
        },
        Vk = class {
          constructor(VV) {
            iG(this, "iframes", new WeakMap), iG(this, "crossOriginIframeMap", new WeakMap), iG(this, "crossOriginIframeMirror", new QF(EG)), iG(this, "crossOriginIframeStyleMirror", void 0), iG(this, "crossOriginIframeRootIdMap", new WeakMap), iG(this, "mirror", void 0), iG(this, "mutationCb", void 0), iG(this, "wrappedEmit", void 0), iG(this, "loadListener", void 0), iG(this, "pageHideListener", void 0), iG(this, "stylesheetManager", void 0), iG(this, "recordCrossOriginIframes", void 0), iG(this, "messageHandler", void 0), iG(this, "nestedIframeListeners", new Map), iG(this, "attachedWindows", new WeakMap), iG(this, "attachedDocuments", new WeakMap), iG(this, "attachedIframes", new Map), iG(this, "loadListenerDisposers", new WeakMap), iG(this, "iframeElementsById", new Map), iG(this, "pageHideHandlers", new WeakMap), this.mutationCb = VV.mutationCb, this.wrappedEmit = VV.wrappedEmit, this.stylesheetManager = VV.stylesheetManager, this.recordCrossOriginIframes = VV.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new QF(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = VV.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(VV) {
            this.iframes.set(VV, !0), VV.contentWindow && this.crossOriginIframeMap.set(VV.contentWindow, VV)
          }
          registerLoadListenerDisposer(VV, GV) {
            let FV = this.loadListenerDisposers.get(VV);
            FV || (FV = new Set, this.loadListenerDisposers.set(VV, FV)), FV.add(GV);
            const kV = this.mirror.getId(VV); - 1 !== kV && this.iframeElementsById.set(kV, VV)
          }
          getIframeElementById(VV) {
            var GV, FV, kV;
            return null !== (GV = null !== (FV = null === (kV = this.attachedIframes.get(VV)) || void 0 === kV ? void 0 : kV.element) && void 0 !== FV ? FV : this.iframeElementsById.get(VV)) && void 0 !== GV ? GV : null
          }
          forgetIframeId(VV) {
            this.attachedIframes.delete(VV), this.iframeElementsById.delete(VV)
          }
          disposeLoadListeners(VV) {
            const GV = this.loadListenerDisposers.get(VV);
            GV && (GV.forEach((VV => KF(VV))), this.loadListenerDisposers.delete(VV))
          }
          removePageHideListener(VV) {
            const GV = this.pageHideHandlers.get(VV);
            GV && (GV.forEach((VV => {
              let {
                win: GV,
                handler: FV
              } = VV;
              fF(GV, "pagehide", FV)
            })), this.pageHideHandlers.delete(VV))
          }
          addLoadListener(VV) {
            this.loadListener = VV
          }
          addPageHideListener(VV) {
            this.pageHideListener = VV
          }
          removeLoadListener() {
            this.loadListener = void 0
          }
          trackIframeContent(VV, GV) {
            const FV = this.mirror.getId(VV);
            return this.attachedIframes.set(FV, {
              element: VV,
              content: GV
            }), FV
          }
          attachIframe(VV, GV) {
            var FV;
            const kV = this.trackIframeContent(VV, GV);
            if (VV.contentDocument) {
              let GV = this.attachedDocuments.get(VV);
              GV || (GV = new Set, this.attachedDocuments.set(VV, GV)), GV.add(VV.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: kV,
                nextId: null,
                node: GV
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const iV = VV.contentWindow;
            if (this.recordCrossOriginIframes && iV && !this.nestedIframeListeners.has(iV)) {
              const GV = this.handleMessage.bind(this);
              KF((() => {
                iV.addEventListener("message", GV), this.nestedIframeListeners.set(iV, GV);
                let FV = this.attachedWindows.get(VV);
                FV || (FV = new Set, this.attachedWindows.set(VV, FV)), FV.add(iV)
              }))
            }
            KF((() => {
              const GV = VV.contentWindow;
              if (!GV) return;
              let FV = this.pageHideHandlers.get(VV);
              if (FV)
                for (const VV of FV)
                  if (VV.win === GV) return;
              const kV = () => {
                var GV;
                null === (GV = this.pageHideListener) || void 0 === GV || GV.call(this, VV), VV.contentDocument && this.mirror.removeNodeFromMap(VV.contentDocument)
              };
              GV.addEventListener("pagehide", kV), FV || (FV = new Set, this.pageHideHandlers.set(VV, FV)), FV.add({
                win: GV,
                handler: kV
              })
            })), null === (FV = this.loadListener) || void 0 === FV || FV.call(this, VV), VV.contentDocument && VV.contentDocument.adoptedStyleSheets && VV.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(VV.contentDocument.adoptedStyleSheets, this.mirror.getId(VV.contentDocument))
          }
          handleMessage(VV) {
            const GV = VV;
            if ("rrweb" !== GV.data.type || GV.origin !== GV.data.origin) return;
            if (!VV.source) return;
            const FV = this.crossOriginIframeMap.get(VV.source);
            if (!FV) return;
            const kV = this.transformCrossOriginEvent(FV, GV.data.event);
            kV && this.wrappedEmit(kV, GV.data.isCheckout)
          }
          transformCrossOriginEvent(VV, GV) {
            switch (GV.type) {
              case KV.FullSnapshot: {
                this.crossOriginIframeMirror.reset(VV), this.crossOriginIframeStyleMirror.reset(VV), this.replaceIdOnNode(GV.data.node, VV);
                const FV = GV.data.node.id;
                return this.crossOriginIframeRootIdMap.set(VV, FV), this.patchRootIdOnNode(GV.data.node, FV), this.trackIframeContent(VV, GV.data.node), {
                  timestamp: GV.timestamp,
                  type: KV.IncrementalSnapshot,
                  data: {
                    source: yV.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(VV),
                      nextId: null,
                      node: GV.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case KV.Meta:
              case KV.Load:
              case KV.DomContentLoaded:
                return !1;
              case KV.Plugin:
                return GV;
              case KV.Custom:
                return this.replaceIds(GV.data.payload, VV, ["id", "parentId", "previousId", "nextId"]), GV;
              case KV.IncrementalSnapshot:
                switch (GV.data.source) {
                  case yV.Mutation:
                    return GV.data.adds.forEach((GV => {
                      this.replaceIds(GV, VV, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(GV.node, VV);
                      const FV = this.crossOriginIframeRootIdMap.get(VV);
                      FV && this.patchRootIdOnNode(GV.node, FV)
                    })), GV.data.removes.forEach((GV => {
                      this.replaceIds(GV, VV, ["parentId", "id"])
                    })), GV.data.attributes.forEach((GV => {
                      this.replaceIds(GV, VV, ["id"])
                    })), GV.data.texts.forEach((GV => {
                      this.replaceIds(GV, VV, ["id"])
                    })), GV;
                  case yV.Drag:
                  case yV.TouchMove:
                  case yV.MouseMove:
                    return GV.data.positions.forEach((GV => {
                      this.replaceIds(GV, VV, ["id"])
                    })), GV;
                  case yV.ViewportResize:
                    return !1;
                  case yV.MediaInteraction:
                  case yV.MouseInteraction:
                  case yV.Scroll:
                  case yV.CanvasMutation:
                  case yV.Input:
                    return this.replaceIds(GV.data, VV, ["id"]), GV;
                  case yV.StyleSheetRule:
                  case yV.StyleDeclaration:
                    return this.replaceIds(GV.data, VV, ["id"]), this.replaceStyleIds(GV.data, VV, ["styleId"]), GV;
                  case yV.Font:
                    return GV;
                  case yV.Selection:
                    return GV.data.ranges.forEach((GV => {
                      this.replaceIds(GV, VV, ["start", "end"])
                    })), GV;
                  case yV.AdoptedStyleSheet:
                    var FV;
                    return this.replaceIds(GV.data, VV, ["id"]), this.replaceStyleIds(GV.data, VV, ["styleIds"]), null === (FV = GV.data.styles) || void 0 === FV || FV.forEach((GV => {
                      this.replaceStyleIds(GV, VV, ["styleId"])
                    })), GV
                }
            }
            return !1
          }
          replace(VV, GV, FV, kV) {
            for (const iV of kV)(Array.isArray(GV[iV]) || "number" == typeof GV[iV]) && (GV[iV] = Array.isArray(GV[iV]) ? VV.getIds(FV, GV[iV]) : VV.getId(FV, GV[iV]));
            return GV
          }
          replaceIds(VV, GV, FV) {
            return this.replace(this.crossOriginIframeMirror, VV, GV, FV)
          }
          replaceStyleIds(VV, GV, FV) {
            return this.replace(this.crossOriginIframeStyleMirror, VV, GV, FV)
          }
          replaceIdOnNode(VV, GV) {
            this.replaceIds(VV, GV, ["id", "rootId"]), "childNodes" in VV && VV.childNodes.forEach((VV => {
              this.replaceIdOnNode(VV, GV)
            }))
          }
          patchRootIdOnNode(VV, GV) {
            VV.type === LV.Document || VV.rootId || (VV.rootId = GV), "childNodes" in VV && VV.childNodes.forEach((VV => {
              this.patchRootIdOnNode(VV, GV)
            }))
          }
          removeIframeById(VV) {
            const GV = this.attachedIframes.get(VV),
              FV = (null == GV ? void 0 : GV.element) || this.iframeElementsById.get(VV) || this.mirror.QJ(VV);
            if (this.iframeElementsById.delete(VV), FV) {
              const VV = FV.contentWindow,
                GV = this.attachedWindows.get(FV);
              GV && (GV.forEach((VV => {
                const GV = this.nestedIframeListeners.get(VV);
                GV && (fF(VV, "message", GV), this.nestedIframeListeners.delete(VV)), this.crossOriginIframeMap.delete(VV)
              })), this.attachedWindows.delete(FV)), VV && this.nestedIframeListeners.has(VV) && (fF(VV, "message", this.nestedIframeListeners.get(VV)), this.nestedIframeListeners.delete(VV)), VV && this.crossOriginIframeMap.delete(VV), this.iframes.delete(FV), this.disposeLoadListeners(FV), this.removePageHideListener(FV);
              const kV = this.attachedDocuments.get(FV);
              kV && (kV.forEach((VV => {
                KF((() => this.mirror.removeNodeFromMap(VV)))
              })), KF((() => SF(FV, kV))), this.attachedDocuments.delete(FV))
            }
            GV && this.attachedIframes.delete(VV)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const VV = [];
            this.attachedIframes.forEach(((GV, FV) => {
              this.mirror.has(FV) || VV.push(FV)
            })), VV.forEach((VV => this.removeIframeById(VV)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((VV, GV) => {
              let {
                content: FV
              } = VV;
              this.mirror.has(GV) ? this.mutationCb({
                adds: [{
                  parentId: GV,
                  nextId: null,
                  node: FV
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(GV)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && fF(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((VV, GV) => {
              fF(GV, "message", VV)
            })), this.nestedIframeListeners.clear();
            const VV = new Set;
            this.iframeElementsById.forEach((GV => VV.add(GV))), this.attachedIframes.forEach((GV => {
              let {
                element: FV
              } = GV;
              return VV.add(FV)
            })), VV.forEach((VV => {
              this.disposeLoadListeners(VV), this.removePageHideListener(VV)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        Gk = class {
          constructor(VV) {
            iG(this, "shadowDoms", new WeakSet), iG(this, "mutationCb", void 0), iG(this, "scrollCb", void 0), iG(this, "bypassOptions", void 0), iG(this, "mirror", void 0), iG(this, "restoreHandlers", []), this.mutationCb = VV.mutationCb, this.scrollCb = VV.scrollCb, this.bypassOptions = VV.bypassOptions, this.mirror = VV.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(VV, GV) {
            var FV, iV;
            if (!KG(VV)) return;
            if (this.shadowDoms.has(VV)) return;
            this.shadowDoms.add(VV);
            const lV = null !== (FV = null === (iV = pV.host(VV)) || void 0 === iV ? void 0 : iV.ownerDocument) && void 0 !== FV ? FV : GV,
              {
                observer: fV,
                buffer: KV
              } = WF(kV(kV({}, this.bypassOptions), {}, {
                doc: lV,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), VV);
            this.restoreHandlers.push({
              doc: lV,
              handler() {
                fV.disconnect(), KV.destroy(), KV.releaseCanvasManager();
                const VV = rF.indexOf(KV); - 1 !== VV && rF.splice(VV, 1)
              }
            }), this.restoreHandlers.push({
              doc: lV,
              handler: vF(kV(kV({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: VV,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              VV.adoptedStyleSheets && VV.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(VV.adoptedStyleSheets, this.mirror.getId(pV.host(VV))), this.restoreHandlers.push({
                doc: lV,
                handler: sF({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, VV)
              })
            }), 0)
          }
          observeAttachShadow(VV) {
            KF((() => {
              const GV = VV.contentWindow,
                FV = VV.contentDocument;
              GV && FV && this.patchAttachShadow(GV.Element, FV)
            }))
          }
          patchAttachShadow(VV, GV) {
            const FV = this;
            this.restoreHandlers.push({
              doc: GV,
              handler: cV(VV.prototype, "attachShadow", (function(VV) {
                return function(kV) {
                  const iV = VV.call(this, kV),
                    lV = pV.shadowRoot(this);
                  return lV && pF(this) && FV.addShadowRoot(lV, GV), iV
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((VV => {
              let {
                handler: GV
              } = VV;
              try {
                GV()
              } catch (GV) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(VV) {
            const GV = [];
            for (const FV of this.restoreHandlers)
              if (FV.doc === VV) try {
                FV.handler()
              } catch (VV) {} else GV.push(FV);
            this.restoreHandlers = GV
          }
        },
        Fk = "skip-frame";

      function kk(VV) {
        if ("object" != typeof VV || null === VV) return !1;
        const {
          x: GV,
          y: FV,
          width: kV,
          height: iV
        } = VV;
        return Number.isFinite(GV) && Number.isFinite(FV) && Number.isFinite(kV) && Number.isFinite(iV) && kV >= 0 && iV >= 0
      }
      for (var ik = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", lk = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), fk = 0; 64 > fk; fk++) lk[ik.charCodeAt(fk)] = fk;
      var Kk = function(VV) {
          var GV, FV = new Uint8Array(VV),
            kV = FV.length,
            iV = "";
          for (GV = 0; kV > GV; GV += 3) iV += ik[FV[GV] >> 2], iV += ik[(3 & FV[GV]) << 4 | FV[GV + 1] >> 4], iV += ik[(15 & FV[GV + 1]) << 2 | FV[GV + 2] >> 6], iV += ik[63 & FV[GV + 2]];
          return kV % 3 == 2 ? iV = iV.substring(0, iV.length - 1) + "=" : kV % 3 == 1 && (iV = iV.substring(0, iV.length - 2) + "=="), iV
        },
        yk = !1,
        Ik = new Map,
        dk = (VV, GV, FV) => {
          if (!VV || !Lk(VV, GV) && "object" != typeof VV) return;
          const kV = function(VV, GV) {
            let FV = Ik.get(VV);
            return FV || (FV = new Map, Ik.set(VV, FV)), FV.has(GV) || FV.set(GV, []), FV.get(GV)
          }(FV, VV.constructor.name);
          let iV = kV.indexOf(VV);
          return -1 === iV && (iV = kV.length, kV.push(VV)), iV
        };

      function Xk(VV, GV, FV, kV) {
        if (VV instanceof Array) return VV.map((VV => Xk(VV, GV, FV, kV)));
        if (null === VV) return VV;
        if (VV instanceof Float32Array || VV instanceof Float64Array || VV instanceof Int32Array || VV instanceof Uint32Array || VV instanceof Uint8Array || VV instanceof Uint16Array || VV instanceof Int16Array || VV instanceof Int8Array || VV instanceof Uint8ClampedArray) return {
          rr_type: VV.constructor.name,
          args: [Object.values(VV)]
        };
        if (VV instanceof ArrayBuffer) return {
          rr_type: VV.constructor.name,
          base64: Kk(VV)
        };
        if (VV instanceof DataView) return {
          rr_type: VV.constructor.name,
          args: [Xk(VV.buffer, GV, FV, kV), VV.byteOffset, VV.byteLength]
        };
        if (VV instanceof HTMLImageElement) {
          const GV = VV.constructor.name,
            {
              src: FV
            } = VV;
          return {
            rr_type: GV,
            src: FV
          }
        }
        if (VV instanceof HTMLCanvasElement) {
          const GV = "HTMLImageElement";
          let FV;
          try {
            FV = VV.toDataURL(kV.type, kV.quality)
          } catch (VV) {
            throw function(VV) {
              "SecurityError" === (null == VV ? void 0 : VV.name) ? yk || (yk = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", VV)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", VV)
            }(VV), VV
          }
          return {
            rr_type: GV,
            src: FV
          }
        }
        return VV instanceof ImageData ? {
          rr_type: VV.constructor.name,
          args: [Xk(VV.data, GV, FV, kV), VV.width, VV.height]
        } : Lk(VV, GV) || "object" == typeof VV ? {
          rr_type: VV.constructor.name,
          index: dk(VV, GV, FV)
        } : VV
      }
      var Mk = (VV, GV, FV, kV) => VV.map((VV => Xk(VV, GV, FV, kV))),
        Lk = (VV, GV) => {
          const FV = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((VV => "function" == typeof GV[VV]));
          return Boolean(FV.find((FV => VV instanceof GV[FV])))
        },
        jk = ["webgl", "webgl2"];

      function Rk(VV) {
        return "nodeType" in VV
      }

      function ek(VV, GV, FV, iV) {
        const lV = [];
        try {
          if (iV) {
            const iV = function(VV, GV, FV) {
              const iV = VV.GPUCanvasContext;
              if ((null == iV ? void 0 : iV.prototype) && "function" == typeof iV.prototype.configure) return cV(iV.prototype, "configure", (function(iV) {
                return function(lV) {
                  const fV = function(VV) {
                    const {
                      canvas: GV
                    } = VV;
                    return GV && "object" == typeof GV ? GV : null
                  }(this);
                  if (!fV || Rk(fV) && YF(fV, GV, FV, !0)) return iV.call(this, lV);
                  Rk(fV) && !("__context" in fV) && (fV.__context = "webgpu");
                  const KV = function(VV) {
                    const GV = VV.GPUTextureUsage;
                    return GV ? GV.COPY_SRC | GV.RENDER_ATTACHMENT : null
                  }(VV);
                  return iV.call(this, null !== KV && lV ? kV(kV({}, lV), {}, {
                    usage: "number" == typeof lV.usage ? lV.usage | KV : KV
                  }) : lV)
                }
              }))
            }(VV, GV, FV);
            iV && lV.push(iV)
          }
          const fV = cV(VV.HTMLCanvasElement.prototype, "getContext", (function(VV) {
            return function(kV) {
              const lV = function(VV) {
                return "experimental-webgl" === VV ? "webgl" : VV
              }(kV);
              for (var fV = arguments.length, KV = new Array(fV > 1 ? fV - 1 : 0), yV = 1; yV < fV; yV++) KV[yV - 1] = arguments[yV];
              if (!YF(this, GV, FV, !0) && ("__context" in this || (this.__context = lV), iV && jk.includes(lV)))
                if (KV[0] && "object" == typeof KV[0]) {
                  const VV = KV[0];
                  VV.preserveDrawingBuffer || (VV.preserveDrawingBuffer = !0)
                } else KV.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return VV.apply(this, [kV, ...KV])
            }
          }));
          lV.push(fV)
        } catch (VV) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          lV.forEach((VV => VV()))
        }
      }

      function gk(VV, GV, FV, kV, iV, lV, fV) {
        const KV = [],
          yV = Object.getOwnPropertyNames(VV);
        for (const IV of yV)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(IV)) try {
            if ("function" != typeof VV[IV]) continue;
            const yV = cV(VV, IV, (function(VV) {
              return function() {
                for (var KV = arguments.length, yV = new Array(KV), dV = 0; dV < KV; dV++) yV[dV] = arguments[dV];
                const XV = VV.apply(this, yV);
                if (dk(XV, lV, this), this.canvas && "tagName" in this.canvas && !YF(this.canvas, kV, iV, !0)) {
                  let kV;
                  try {
                    kV = Mk(yV, lV, this, fV)
                  } catch (VV) {}
                  kV && FV(this.canvas, {
                    type: GV,
                    property: IV,
                    args: kV
                  })
                }
                return XV
              }
            }));
            KV.push(yV)
          } catch (lV) {
            const fV = MF(VV, IV, {
              set(VV) {
                this.canvas && "tagName" in this.canvas && !YF(this.canvas, kV, iV, !0) && FV(this.canvas, {
                  type: GV,
                  property: IV,
                  args: [VV],
                  setter: !0
                })
              }
            });
            KV.push(fV)
          }
        return KV
      }
      var Yk = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        wk = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", Yk], {
          type: "text/javascript;charset=utf-8"
        });

      function Ok(VV) {
        let GV;
        try {
          if (GV = wk && (self.URL || self.webkitURL).createObjectURL(wk), !GV) throw "";
          const FV = new Worker(GV, {
            name: null == VV ? void 0 : VV.name
          });
          return FV.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(GV)
          })), FV
        } catch (GV) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(Yk), {
            name: null == VV ? void 0 : VV.name
          })
        }
      }
      var tk = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function qk(VV) {
        for (var GV = arguments.length, FV = new Array(GV > 1 ? GV - 1 : 0), kV = 1; kV < GV; kV++) FV[kV - 1] = arguments[kV];
        console.warn(`[replay] canvas capture: ${VV}`, ...FV)
      }
      var Ak, Tk, ck, pk = class {
          onFullSnapshot() {
            var VV;
            null === (VV = this.resetFrameDedup) || void 0 === VV || VV.call(this)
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
          constructor(VV) {
            iG(this, "pendingCanvasMutations", new Map), iG(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), iG(this, "mirror", void 0), iG(this, "mutationCb", void 0), iG(this, "resetObservers", void 0), iG(this, "frozen", !1), iG(this, "locked", !1), iG(this, "rafIdTimestamp", null), iG(this, "rafIdFlush", null), iG(this, "refCount", 0), iG(this, "torndown", !1), iG(this, "resetFrameDedup", null), iG(this, "processMutation", ((VV, GV) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(VV) || this.pendingCanvasMutations.set(VV, []), this.pendingCanvasMutations.get(VV).push(GV)
            }));
            const {
              sampling: GV = "all",
              win: FV,
              blockClass: kV,
              blockSelector: iV,
              recordCanvas: lV,
              dataURLOptions: fV,
              resolutionScale: KV,
              canvasMasking: yV
            } = VV;
            this.mutationCb = VV.mutationCb, this.mirror = VV.mirror, lV && "all" === GV && this.initCanvasMutationObserver(FV, kV, iV, fV), lV && "number" == typeof GV && this.initCanvasFPSObserver(GV, FV, kV, iV, {
              dataURLOptions: fV,
              resolutionScale: KV,
              canvasMasking: yV
            })
          }
          initCanvasFPSObserver(VV, GV, FV, kV, iV) {
            var fV = this;
            if (!("OffscreenCanvas" in GV)) return void qk("disabled because this browser does not support OffscreenCanvas");
            const KV = "number" == typeof iV.resolutionScale && Number.isFinite(iV.resolutionScale) ? Math.min(1, Math.max(.1, iV.resolutionScale)) : 1,
              yV = ek(GV, FV, kV, !0),
              IV = new Map;
            let dV;
            try {
              dV = new Ok
            } catch (VV) {
              return qk(`disabled because the encode worker did not start. ${tk}`, VV), void yV()
            }
            let MV = !1;
            dV.onerror = VV => {
              var GV;
              MV = !0, qk(`stopped because the encode worker failed. ${tk}`, VV), cancelAnimationFrame(eV), null === (GV = dV.terminate) || void 0 === GV || GV.call(dV), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              dV.postMessage({
                resetFrameDedup: !0
              })
            }, dV.onmessage = VV => {
              const {
                id: GV
              } = VV.data;
              if (IV.set(GV, !1), !("base64" in VV.data)) return;
              const {
                base64: FV,
                type: kV,
                displayWidth: iV,
                displayHeight: lV
              } = VV.data;
              this.mutationCb({
                id: GV,
                type: XV["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, iV, lV]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: FV
                      }],
                      type: kV
                    }]
                  }, 0, 0, iV, lV]
                }],
                displayWidth: iV,
                displayHeight: lV
              })
            };
            let LV = !1,
              jV = !1;
            const RV = 1e3 / VV;
            let eV, gV = 0;
            const YV = VV => {
              var yV;
              MV || (gV && RV > VV - gV || (gV = VV, (() => {
                const VV = [],
                  iV = GV => {
                    try {
                      GV.querySelectorAll("canvas").forEach((GV => {
                        YF(GV, FV, kV, !0) || VV.push(GV)
                      })), GV.querySelectorAll("*").forEach((VV => {
                        VV.shadowRoot && iV(VV.shadowRoot)
                      }))
                    } catch (VV) {}
                  };
                return iV(GV.document), VV
              })().forEach((yV = lV((function*(VV) {
                const GV = fV.mirror.getId(VV);
                if (-1 !== GV && !IV.get(GV) && 0 !== VV.width && 0 !== VV.height) {
                  IV.set(GV, !0);
                  try {
                    if (["webgl", "webgl2"].includes(VV.__context)) {
                      var FV, kV;
                      const iV = VV.getContext(VV.__context);
                      if (null == iV || null === (FV = iV.isContextLost) || void 0 === FV ? void 0 : FV.call(iV)) return void IV.set(GV, !1);
                      !1 === (null == iV || null === (kV = iV.getContextAttributes()) || void 0 === kV ? void 0 : kV.preserveDrawingBuffer) && iV.clear(iV.COLOR_BUFFER_BIT)
                    }
                    const lV = VV.clientWidth || VV.width,
                      fV = VV.clientHeight || VV.height,
                      yV = Math.max(1, Math.round(lV * KV)),
                      XV = Math.max(1, Math.round(fV * KV)),
                      MV = function(VV, GV, FV, kV, iV, lV) {
                        if (!VV || "function" != typeof VV.regionsFn) return;
                        let fV;
                        try {
                          fV = VV.regionsFn(GV)
                        } catch (VV) {
                          return Fk
                        }
                        if (void 0 === fV) return;
                        if (!Array.isArray(fV) || !fV.every(kk)) return Fk;
                        const KV = FV / iV,
                          yV = kV / lV;
                        return fV.filter((VV => VV.width > 0 && VV.height > 0)).map((VV => {
                          const GV = Math.floor(VV.x * KV),
                            FV = Math.floor(VV.y * yV);
                          return {
                            x: GV,
                            y: FV,
                            width: Math.ceil((VV.x + VV.width) * KV) - GV,
                            height: Math.ceil((VV.y + VV.height) * yV) - FV
                          }
                        }))
                      }(iV.canvasMasking, VV, yV, XV, lV, fV);
                    if ("skip-frame" === MV) return LV || (LV = !0, qk("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void IV.set(GV, !1);
                    const jV = yield createImageBitmap(VV, 1 > KV ? {
                      resizeWidth: yV,
                      resizeHeight: XV,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: yV,
                      resizeHeight: XV
                    });
                    dV.postMessage({
                      id: GV,
                      bitmap: jV,
                      width: yV,
                      height: XV,
                      displayWidth: lV,
                      displayHeight: fV,
                      dataURLOptions: iV.dataURLOptions,
                      maskRegions: MV
                    }, [jV])
                  } catch (VV) {
                    jV || (jV = !0, qk("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", VV)), IV.set(GV, !1)
                  }
                }
              })), function(VV) {
                return yV.apply(this, arguments)
              }))), eV = requestAnimationFrame(YV))
            };
            eV = requestAnimationFrame(YV), this.resetObservers = () => {
              var VV;
              yV(), cancelAnimationFrame(eV), null === (VV = dV.terminate) || void 0 === VV || VV.call(dV), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(VV, GV, FV, kV) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const iV = ek(VV, GV, FV, !1),
              lV = function(VV, GV, FV, kV, iV) {
                const lV = [],
                  fV = Object.getOwnPropertyNames(GV.CanvasRenderingContext2D.prototype);
                for (const KV of fV) try {
                  if ("function" != typeof GV.CanvasRenderingContext2D.prototype[KV]) continue;
                  const fV = cV(GV.CanvasRenderingContext2D.prototype, KV, (function(lV) {
                    return function() {
                      for (var fV = arguments.length, yV = new Array(fV), IV = 0; IV < fV; IV++) yV[IV] = arguments[IV];
                      return YF(this.canvas, FV, kV, !0) || setTimeout((() => {
                        let FV;
                        try {
                          FV = Mk(yV, GV, this, iV)
                        } catch (VV) {
                          return
                        }
                        VV(this.canvas, {
                          type: XV["2D"],
                          property: KV,
                          args: FV
                        })
                      }), 0), lV.apply(this, yV)
                    }
                  }));
                  lV.push(fV)
                } catch (iV) {
                  const fV = MF(GV.CanvasRenderingContext2D.prototype, KV, {
                    set(GV) {
                      YF(this.canvas, FV, kV, !0) || VV(this.canvas, {
                        type: XV["2D"],
                        property: KV,
                        args: [GV],
                        setter: !0
                      })
                    }
                  });
                  lV.push(fV)
                }
                return () => {
                  lV.forEach((VV => VV()))
                }
              }(this.processMutation.bind(this), VV, GV, FV, kV),
              fV = function(VV, GV, FV, kV, iV) {
                const lV = [];
                return void 0 !== GV.WebGLRenderingContext && lV.push(...gk(GV.WebGLRenderingContext.prototype, XV.WebGL, VV, FV, kV, GV, iV)), void 0 !== GV.WebGL2RenderingContext && lV.push(...gk(GV.WebGL2RenderingContext.prototype, XV.WebGL2, VV, FV, kV, GV, iV)), () => {
                  lV.forEach((VV => VV()))
                }
              }(this.processMutation.bind(this), VV, GV, FV, kV);
            this.resetObservers = () => {
              iV(), lV(), fV()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const VV = GV => {
              this.rafStamps.latestId = GV, this.rafIdTimestamp = requestAnimationFrame(VV)
            };
            this.rafIdTimestamp = requestAnimationFrame(VV)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((VV, GV) => {
              const FV = this.mirror.getId(GV);
              this.flushPendingCanvasMutationFor(GV, FV)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(VV, GV) {
            if (this.frozen || this.locked) return;
            const FV = this.pendingCanvasMutations.get(VV);
            if (!FV || -1 === GV) return;
            const kV = FV.map((VV => function(VV, GV) {
                if (null == VV) return {};
                var FV, kV, iV = function(VV, GV) {
                  if (null == VV) return {};
                  var FV = {};
                  for (var kV in VV)
                    if ({}.hasOwnProperty.call(VV, kV)) {
                      if (GV.includes(kV)) continue;
                      FV[kV] = VV[kV]
                    } return FV
                }(VV, GV);
                if (Object.getOwnPropertySymbols) {
                  var lV = Object.getOwnPropertySymbols(VV);
                  for (kV = 0; lV.length > kV; kV++) GV.includes(FV = lV[kV]) || {}.propertyIsEnumerable.call(VV, FV) && (iV[FV] = VV[FV])
                }
                return iV
              }(VV, fV))),
              {
                type: iV
              } = FV[0];
            this.mutationCb({
              id: GV,
              type: iV,
              commands: kV
            }), this.pendingCanvasMutations.delete(VV)
          }
        },
        ak = class {
          constructor(VV) {
            var GV;
            iG(this, "trackedLinkElements", new WeakSet), iG(this, "pendingDeferredSheets", new Set), iG(this, "mutationCb", void 0), iG(this, "adoptedStyleSheetCb", void 0), iG(this, "maskAllElementAttributes", void 0), iG(this, "maskAttributeFn", void 0), iG(this, "styleMirror", new TF), this.mutationCb = VV.mutationCb, this.adoptedStyleSheetCb = VV.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (GV = VV.maskAllElementAttributes) && void 0 !== GV && GV, this.maskAttributeFn = VV.maskAttributeFn
          }
          attachLinkElement(VV, GV) {
            "_cssText" in GV.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: GV.id,
                attributes: GV.attributes
              }]
            }), this.trackLinkElement(VV)
          }
          beginDeferredLinkInlining(VV, GV) {
            if (-1 === GV || !VV.isConnected) return null;
            let FV = null,
              kV = null;
            try {
              kV = VV.sheet, kV && (FV = function(VV) {
                const GV = [];
                let FV = !1,
                  kV = null;
                const iV = new Map;

                function lV(VV) {
                  const iV = GV.pop();
                  if ("group" === iV.kind) {
                    if (null === VV) {
                      for (; GV.length > 0 && "group" === GV[GV.length - 1].kind;) GV.pop();
                      return void lV(null)
                    }
                    const FV = GV[GV.length - 1];
                    return FV.parts.push(VV), void(FV.index += 1)
                  }
                  if (!iV.importRule) return FV = !0, void(kV = VV);
                  fV(GV[GV.length - 1], iV.importRule, VV)
                }

                function fV(VV, GV, FV) {
                  try {
                    let iV;
                    try {
                      iV = FV || IG(GV)
                    } catch (VV) {
                      iV = GV.cssText
                    }
                    try {
                      var kV;
                      iV && (null === (kV = GV.styleSheet) || void 0 === kV ? void 0 : kV.href) && (iV = BG(iV, GV.styleSheet.href))
                    } catch (VV) {}
                    iV && VV.parts.push(iV), VV.index += 1
                  } catch (VV) {
                    lV(null)
                  }
                }

                function KV(VV) {
                  const FV = VV.rules[VV.index];
                  if ("sheet" === VV.kind && jG(FV)) {
                    const kV = iV.get(FV);
                    return null === kV ? (VV.parts.push(FV.cssText), void(VV.index += 1)) : kV ? void GV.push({
                      kind: "sheet",
                      sheet: kV.sheet,
                      rules: kV.rules,
                      sheetHref: kV.sheetHref,
                      index: 0,
                      parts: [],
                      importRule: FV
                    }) : void fV(VV, FV, null)
                  }
                  if (function(VV, FV) {
                      try {
                        const kV = function(VV) {
                          const GV = VV;
                          if (!GV.cssRules || 0 === GV.cssRules.length) return null;
                          if (GV.media && "string" == typeof GV.media.mediaText) return `@media ${GV.media.mediaText} {`;
                          if (RG(VV)) {
                            if ("number" == typeof GV.type && 1 !== GV.type) return null;
                            const FV = GV.style ? GV.style.cssText : "";
                            return `${VV.selectorText} {${FV?" "+FV:""}`
                          }
                          if ("containerName" in GV) return "string" != typeof GV.containerQuery || GV.containerName && !eG.test(GV.containerName) ? null : `@container ${GV.containerName?`${GV.containerName} `:""}${GV.containerQuery} {`;
                          if ("string" == typeof GV.conditionText) {
                            let kV = "";
                            try {
                              var FV;
                              kV = (null === (FV = VV.constructor) || void 0 === FV ? void 0 : FV.name) || ""
                            } catch (VV) {
                              return null
                            }
                            return "" === kV || "Object" === kV || "CSSSupportsRule" === kV ? `@supports ${GV.conditionText} {` : null
                          }
                          return "string" == typeof GV.name ? "keyText" in GV.cssRules[0] ? eG.test(GV.name) ? `@keyframes ${GV.name} {` : null : "" === GV.name ? "@layer {" : gG.test(GV.name) ? `@layer ${GV.name} {` : null : null
                        }(VV);
                        if (null === kV) return !1;
                        const iV = FV.sheetHref;
                        return GV.push({
                          kind: "group",
                          rules: Array.from(VV.cssRules),
                          sheetHref: iV,
                          index: 0,
                          parts: [],
                          prelude: iV ? BG(kV, iV) : kV,
                          fixColons: "sheet" === FV.kind && RG(VV) && VV.selectorText.includes(":")
                        }), !0
                      } catch (VV) {
                        return !1
                      }
                    }(FV, VV)) return;
                  let kV = FV.cssText;
                  "sheet" === VV.kind && RG(FV) && FV.selectorText.includes(":") && (kV = LG(kV)), VV.parts.push(VV.sheetHref ? BG(kV, VV.sheetHref) : kV), VV.index += 1
                }
                return function(VV) {
                  try {
                    const FV = VV.rules || VV.cssRules;
                    if (!FV) return !1;
                    zV(FV);
                    let kV = VV.href;
                    !kV && VV.ownerNode && (kV = VV.ownerNode.baseURI);
                    const lV = Array.from(FV);
                    return GV.push({
                        kind: "sheet",
                        sheet: VV,
                        rules: lV,
                        sheetHref: kV,
                        index: 0,
                        parts: [],
                        importRule: null
                      }),
                      function(VV, GV) {
                        const FV = [{
                          sheet: GV,
                          rules: VV,
                          index: 0
                        }];
                        for (; FV.length > 0;) {
                          const GV = FV[FV.length - 1];
                          if (GV.index >= GV.rules.length) {
                            FV.pop();
                            continue
                          }
                          const kV = GV.rules[GV.index];
                          if (GV.index += 1, !jG(kV) || iV.has(kV)) continue;
                          let lV = null;
                          try {
                            lV = kV.styleSheet
                          } catch (VV) {
                            iV.set(kV, null);
                            continue
                          }
                          if (lV && !FV.some((VV => VV.sheet === lV))) try {
                            const VV = lV.rules || lV.cssRules;
                            if (!VV) continue;
                            zV(VV);
                            let GV = lV.href;
                            !GV && lV.ownerNode && (GV = lV.ownerNode.baseURI);
                            const fV = Array.from(VV);
                            iV.set(kV, {
                              sheet: lV,
                              rules: fV,
                              sheetHref: GV
                            }), FV.push({
                              sheet: lV,
                              rules: fV,
                              index: 0
                            })
                          } catch (VV) {}
                        }
                      }(lV, VV), !0
                  } catch (VV) {
                    return !1
                  }
                }(VV) || (FV = !0), {
                  advance(VV) {
                    if (FV) return !0;
                    const iV = aV();
                    let fV = VV > 0 ? VV : 1;
                    try {
                      for (; !FV && fV > 0;) {
                        const FV = GV[GV.length - 1];
                        if (FV.index >= FV.rules.length) {
                          let GV = null;
                          try {
                            if ("group" === FV.kind) {
                              const VV = FV.prelude + FV.parts.join("") + "}";
                              GV = FV.fixColons ? LG(VV) : VV
                            } else GV = yG(FV.parts.join(""))
                          } catch (VV) {}
                          lV(GV)
                        } else {
                          fV -= 1;
                          try {
                            KV(FV)
                          } catch (VV) {
                            lV(null)
                          }
                        }
                      }
                    } catch (VV) {
                      FV = !0, kV = null
                    } finally {
                      hV(aV() - iV)
                    }
                    return FV
                  },
                  text: () => FV ? kV : null,
                  remainingRules() {
                    if (FV) return 0;
                    let VV = 0;
                    for (const FV of GV) VV += FV.rules.length - FV.index;
                    return VV
                  }
                }
              }(kV))
            } catch (VV) {}
            if (!FV || !kV) return GG(), null;
            const iV = FV;
            let lV = !1;
            const fV = {
              sheet: kV,
              invalidate() {
                lV = !0
              }
            };
            this.pendingDeferredSheets.add(fV);
            let KV = !1;
            return {
              advance: FV => {
                if (KV) return !0;
                const yV = aV(),
                  IV = CV();
                let dV = !0;
                try {
                  if (lV) return KV = !0, GG(), !0;
                  if (!iV.advance(FV)) return dV = !1, !1;
                  KV = !0;
                  const fV = iV.text();
                  if (!VV.isConnected) return !0;
                  let yV = null;
                  try {
                    yV = VV.sheet
                  } catch (VV) {}
                  return yV !== kV ? (GG(), !0) : fV ? (this.emitCssTextMutation(VV, GV, fV), !0) : (GG(), !0)
                } finally {
                  dV && this.pendingDeferredSheets.delete(fV), UV(XV = aV() - yV, null != (MV = IV) ? MV : BV) || (nV.totalMs += XV, XV > nV.slowestSliceMs && (nV.slowestSliceMs = XV))
                }
                var XV, MV
              },
              remainingRules: () => iV.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(fV)
              }
            }
          }
          onCssomSheetMutation(VV) {
            if (VV && 0 !== this.pendingDeferredSheets.size)
              for (const GV of this.pendingDeferredSheets) GV.sheet === VV && (this.pendingDeferredSheets.delete(GV), GV.invalidate())
          }
          inlineDeferredLinkElement(VV, GV) {
            var FV;
            null === (FV = this.beginDeferredLinkInlining(VV, GV)) || void 0 === FV || FV.advance(1 / 0)
          }
          emitCssTextMutation(VV, GV, FV) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: GV,
                attributes: {
                  _cssText: tG({
                    element: VV,
                    name: "_cssText",
                    value: FV,
                    maskAllElementAttributes: this.maskAllElementAttributes,
                    maskAttributeFn: this.maskAttributeFn
                  })
                }
              }]
            })
          }
          trackLinkElement(VV) {
            this.trackedLinkElements.has(VV) || (this.trackedLinkElements.add(VV), this.trackStylesheetInLinkElement(VV))
          }
          adoptStyleSheets(VV, GV) {
            if (0 === VV.length) return;
            const FV = {
                id: GV,
                styleIds: []
              },
              kV = [];
            for (const iV of VV) {
              let VV;
              if (this.styleMirror.has(iV)) VV = this.styleMirror.getId(iV);
              else {
                const GV = this.styleMirror.add(iV);
                VV = GV;
                const FV = aV();
                try {
                  bV((() => {
                    try {
                      const VV = iV.rules || iV.cssRules;
                      VV && zV(VV)
                    } catch (VV) {}
                    kV.push({
                      styleId: GV,
                      rules: Array.from(iV.rules || CSSRule, ((VV, GV) => ({
                        rule: MG(VV, iV.href),
                        index: GV
                      })))
                    })
                  }))
                } finally {
                  hV(aV() - FV)
                }
              }
              FV.styleIds.push(VV)
            }
            kV.length > 0 && (FV.styles = kV), this.adoptedStyleSheetCb(FV)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), bG.forEach((VV => VV.abort())), bG.clear()
          }
          trackStylesheetInLinkElement(VV) {}
        },
        Bk = class {
          constructor() {
            iG(this, "nodeMap", new WeakMap), iG(this, "active", !1)
          }
          inOtherBuffer(VV, GV) {
            const FV = this.nodeMap.get(VV);
            return FV && Array.from(FV).some((VV => VV !== GV))
          }
          add(VV, GV) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(VV, (this.nodeMap.get(VV) || new Set).add(GV))
          }
          destroy() {}
        },
        mk = !1;
      try {
        if (2 !== Array.from([1], (VV => 2 * VV))[0]) {
          var Dk;
          const VV = document.createElement("iframe");
          document.body.appendChild(VV), Array.from = (null === (Dk = VV.contentWindow) || void 0 === Dk ? void 0 : Dk.Array.from) || Array.from, document.body.removeChild(VV)
        }
      } catch (VV) {
        console.debug("Unable to override Array.from", VV)
      }
      var Ck = new YG,
        Uk = new Set([yV.Mutation, yV.MediaInteraction, yV.StyleSheetRule, yV.CanvasMutation, yV.Font, yV.Log, yV.StyleDeclaration, yV.AdoptedStyleSheet]);

      function Jk(VV) {
        const GV = window;
        if ("function" == typeof GV.requestIdleCallback) {
          const FV = GV.requestIdleCallback(VV, {
            timeout: 2e3
          });
          return {
            cancel() {
              var VV;
              return null === (VV = GV.cancelIdleCallback) || void 0 === VV ? void 0 : VV.call(GV, FV)
            }
          }
        }
        const FV = setTimeout(VV, 250);
        return {
          cancel: () => clearTimeout(FV)
        }
      }

      function Ek() {
        let VV, GV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          FV = !1,
          iV = !1;
        const {
          emit: lV,
          checkoutEveryNms: fV,
          checkoutEveryNth: IV,
          blockClass: dV = "rr-block",
          blockSelector: XV = null,
          ignoreClass: MV = "rr-ignore",
          ignoreSelector: LV = null,
          maskTextClass: jV = "rr-mask",
          maskTextSelector: RV = null,
          inlineStylesheet: eV = !0,
          inlineStylesheetBudgetRules: gV,
          maskAllInputs: YV,
          maskInputOptions: wV,
          slimDOMOptions: oV,
          maskInputFn: OV,
          maskTextFn: tV,
          maskAllElementAttributes: qV = !1,
          maskAttributeFn: AV,
          hooks: TV,
          packFn: cV,
          sampling: aV = {},
          dataURLOptions: BV = {},
          canvasResolutionScale: mV,
          canvasMasking: CV,
          mousemoveWait: UV,
          recordDOM: JV = !0,
          recordCanvas: EV = !1,
          recordCrossOriginIframes: uV = !1,
          recordAfter: rV = ("DOMContentLoaded" === GV.recordAfter ? GV.recordAfter : "load"),
          userTriggeredOnInput: ZV = !1,
          collectFonts: WV = !1,
          inlineImages: vV = !1,
          plugins: SV,
          keepIframeSrcFn: PV = () => !1,
          ignoreCSSAttributes: HV = new Set([]),
          attributeFilter: nV,
          errorHandler: NV
        } = GV;
        ! function(VV) {
          BF = VV
        }(NV);
        const zV = kV({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, BV),
          bV = !uV || window.parent === window;
        let hV = !1;
        if (!bV) try {
          window.parent.document && (hV = !1)
        } catch (GV) {
          hV = !0
        }
        if (bV && !lV) throw new Error("emit function is required");
        if (!bV && !hV) return () => {};
        void 0 !== UV && void 0 === aV.mousemove && (aV.mousemove = UV), Ck.reset();
        const QV = !0 === YV ? {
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
          } : void 0 !== wV ? wV : {
            password: !0
          },
          GG = kF(void 0 !== oV && oV);
        let kG;
        ! function() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in VV && !VV.NodeList.prototype.forEach && (VV.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in VV && !VV.DOMTokenList.prototype.forEach && (VV.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let iG = 0;
        const lG = new Map;
        let fG, KG;
        const yG = VV => {
          for (const GV of SV || []) GV.eventProcessor && (VV = GV.eventProcessor(VV));
          return cV && !hV && (VV = cV(VV)), VV
        };
        Ak = (VV, GV) => {
          var FV;
          const kV = VV;
          if (kV.timestamp = LF(), !(null === (FV = rF[0]) || void 0 === FV ? void 0 : FV.isFrozen()) || kV.type === KV.FullSnapshot || kV.type === KV.IncrementalSnapshot && Uk.has(kV.data.source) || rF.forEach((VV => VV.unfreeze())), bV) null == lV || lV(yG(kV), GV);
          else if (hV) {
            const VV = {
              type: "rrweb",
              event: yG(kV),
              origin: window.location.origin,
              isCheckout: GV
            };
            window.parent.postMessage(VV, "*")
          }
          if (kV.type === KV.FullSnapshot) kG = kV, iG = 0;
          else if (kV.type === KV.IncrementalSnapshot) {
            if (kV.data.source === yV.Mutation && kV.data.isAttachIframe) return;
            iG++, (IV && iG >= IV || fV && kV.timestamp - kG.timestamp > fV) && Tk(!0)
          }
        };
        const IG = VV => {
            if (VV.removes && VV.removes.length > 0) {
              const GV = VV.adds.length > 0 ? new Set(VV.adds.map((VV => VV.node.id))) : null,
                FV = new Set;
              if (VV.adds.length > 0)
                for (const kV of VV.adds) {
                  const VV = Ck.QJ(kV.node.id);
                  VV && "IFRAME" === VV.nodeName && FV.add(VV)
                }
              VV.removes.forEach((VV => {
                let {
                  id: kV
                } = VV;
                if (GV && GV.has(kV)) return;
                const iV = LG.getIframeElementById(kV);
                iV && FV.has(iV) ? LG.forgetIframeId(kV) : (null == fG || fG(kV), LG.removeIframeById(kV))
              })), null == KG || KG(), LG.cleanupDetachedIframes()
            }
            Ak({
              type: KV.IncrementalSnapshot,
              data: kV({
                source: yV.Mutation
              }, VV)
            })
          },
          dG = VV => Ak({
            type: KV.IncrementalSnapshot,
            data: kV({
              source: yV.Scroll
            }, VV)
          }),
          XG = VV => Ak({
            type: KV.IncrementalSnapshot,
            data: kV({
              source: yV.CanvasMutation
            }, VV)
          }),
          MG = new ak({
            mutationCb: IG,
            adoptedStyleSheetCb: VV => Ak({
              type: KV.IncrementalSnapshot,
              data: kV({
                source: yV.AdoptedStyleSheet
              }, VV)
            }),
            maskAllElementAttributes: qV,
            maskAttributeFn: AV
          }),
          LG = new Vk({
            mirror: Ck,
            mutationCb: IG,
            stylesheetManager: MG,
            recordCrossOriginIframes: uV,
            wrappedEmit: Ak
          });
        for (const kV of SV || []) kV.getMirror && kV.getMirror({
          nodeMirror: Ck,
          crossOriginIframeMirror: LG.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: LG.crossOriginIframeStyleMirror
        });
        const jG = new Bk,
          RG = null == CV ? void 0 : CV.configured;
        ck = new pk({
          recordCanvas: EV,
          mutationCb: XG,
          win: window,
          blockClass: dV,
          blockSelector: XV,
          mirror: Ck,
          sampling: aV.canvas,
          dataURLOptions: zV,
          resolutionScale: mV,
          canvasMasking: CV
        });
        const eG = new Gk({
          mutationCb: IG,
          scrollCb: dG,
          bypassOptions: {
            blockClass: dV,
            blockSelector: XV,
            maskTextClass: jV,
            maskTextSelector: RV,
            inlineStylesheet: eV,
            maskInputOptions: QV,
            dataURLOptions: zV,
            maskTextFn: tV,
            maskInputFn: OV,
            maskAllElementAttributes: qV,
            maskAttributeFn: AV,
            recordCanvas: EV,
            canvasMaskingConfigured: RG,
            inlineImages: vV,
            sampling: aV,
            slimDOMOptions: GG,
            iframeManager: LG,
            stylesheetManager: MG,
            canvasManager: ck,
            keepIframeSrcFn: PV,
            processedNodeManager: jG,
            attributeFilter: nV
          },
          mirror: Ck
        });
        Tk = function() {
          let GV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (JV) {
            xV(gV);
            try {
              if (Ak({
                  type: KV.Meta,
                  data: {
                    href: window.location.href,
                    width: eF(),
                    height: RF()
                  }
                }, GV), FV) return;
              null == VV || VV.cancel(), VV = void 0, MG.reset(), eG.init(), rF.forEach((VV => VV.lock()));
              let kV = null,
                iV = [];
              try {
                kV = function(VV, GV) {
                  const {
                    mirror: FV = new YG,
                    blockClass: kV = "rr-block",
                    blockSelector: iV = null,
                    maskTextClass: lV = "rr-mask",
                    maskTextSelector: fV = null,
                    inlineStylesheet: KV = !0,
                    inlineImages: yV = !1,
                    recordCanvas: IV = !1,
                    canvasMaskingConfigured: dV,
                    maskAllInputs: XV = !1,
                    maskTextFn: MV,
                    maskInputFn: LV,
                    maskAllElementAttributes: jV = !1,
                    maskAttributeFn: RV,
                    slimDOM: eV = !1,
                    dataURLOptions: gV,
                    preserveWhiteSpace: YV,
                    onSerialize: wV,
                    onIframeLoad: oV,
                    iframeLoadTimeout: OV,
                    onIframeListenerRegistered: tV,
                    onStylesheetLoad: qV,
                    stylesheetLoadTimeout: AV,
                    keepIframeSrcFn: TV = () => !1,
                    maxDepth: cV,
                    inlineStylesheetBudgetRules: pV
                  } = GV || {}, aV = !0 === XV ? {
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
                  } : !1 === XV ? {
                    password: !0
                  } : XV, BV = kF(eV);
                  xV(pV);
                  try {
                    return FF(VV, {
                      doc: VV,
                      mirror: FV,
                      blockClass: kV,
                      blockSelector: iV,
                      maskTextClass: lV,
                      maskTextSelector: fV,
                      skipChild: !1,
                      inlineStylesheet: KV,
                      maskInputOptions: aV,
                      maskTextFn: MV,
                      maskInputFn: LV,
                      maskAllElementAttributes: jV,
                      maskAttributeFn: RV,
                      slimDOMOptions: BV,
                      dataURLOptions: gV,
                      inlineImages: yV,
                      recordCanvas: IV,
                      canvasMaskingConfigured: dV,
                      preserveWhiteSpace: YV,
                      onSerialize: wV,
                      onIframeLoad: oV,
                      iframeLoadTimeout: OV,
                      onIframeListenerRegistered: tV,
                      onStylesheetLoad: qV,
                      stylesheetLoadTimeout: AV,
                      keepIframeSrcFn: TV,
                      newlyAddedElement: !1,
                      maxDepth: cV
                    })
                  } finally {
                    sV()
                  }
                }(document, {
                  mirror: Ck,
                  blockClass: dV,
                  blockSelector: XV,
                  maskTextClass: jV,
                  maskTextSelector: RV,
                  inlineStylesheet: eV,
                  maskAllInputs: QV,
                  inlineStylesheetBudgetRules: gV,
                  maskTextFn: tV,
                  maskInputFn: OV,
                  maskAllElementAttributes: qV,
                  maskAttributeFn: AV,
                  slimDOM: GG,
                  dataURLOptions: zV,
                  recordCanvas: EV,
                  canvasMaskingConfigured: RG,
                  inlineImages: vV,
                  onSerialize(VV) {
                    tF(VV, Ck) && LG.addIframe(VV), qF(VV, Ck) && MG.trackLinkElement(VV), AF(VV) && eG.addShadowRoot(pV.shadowRoot(VV), document)
                  },
                  onIframeLoad(VV, GV) {
                    LG.attachIframe(VV, GV), eG.observeAttachShadow(VV)
                  },
                  onIframeListenerRegistered(VV, GV) {
                    LG.registerLoadListenerDisposer(VV, GV)
                  },
                  onStylesheetLoad(VV, GV) {
                    MG.attachLinkElement(VV, GV)
                  },
                  keepIframeSrcFn: PV
                })
              } finally {
                iV = VG()
              }
              if (FV) return;
              if (!kV) return console.warn("Failed to snapshot the document");
              if (Ak({
                  type: KV.FullSnapshot,
                  data: {
                    node: kV,
                    initialOffset: jF(window)
                  }
                }, GV), FV) return;
              if (rF.forEach((VV => VV.unlock())), ck.onFullSnapshot(), iV.length) {
                const GV = function(VV, GV, FV) {
                  let kV = !1,
                    iV = null,
                    lV = 0,
                    fV = null;
                  const KV = () => null !== fV || VV.length > lV,
                    yV = () => {
                      const FV = VV[lV];
                      VV[lV] = null, lV += 1, FV && KF((() => {
                        fV = GV.beginDeferredLinkInlining(FV, Ck.getId(FV))
                      }))
                    },
                    IV = () => {
                      if (!fV) return;
                      const VV = fV;
                      let GV = !0;
                      KF((() => {
                        GV = VV.advance(200)
                      })), GV && (fV = null)
                    },
                    dV = VV => {
                      if (iV = null, kV) return;
                      let GV = 0;
                      do {
                        try {
                          fV || yV(), IV()
                        } catch (VV) {
                          null == fV || fV.discard(), fV = null, FG(1)
                        }
                        GV += 1
                      } while (!kV && KV() && (VV ? !VV.didTimeout && VV.timeRemaining() > 5 : 10 > GV));
                      kV || (KV() ? iV = Jk(dV) : FV())
                    };
                  return iV = Jk(dV), {
                    cancel() {
                      kV = !0, null == fV || fV.discard(), fV = null, null == iV || iV.cancel(), iV = null
                    },
                    flush() {
                      if (kV) return;
                      kV = !0, null == iV || iV.cancel(), iV = null;
                      let GV = 0,
                        dV = 0;
                      for (; KV() && 50 > GV;) {
                        fV || yV();
                        const FV = fV;
                        if (FV)
                          if (Math.floor(FV.remainingRules() / 200) + 1 > 50 - GV) FV.discard(), fV = null, dV += 1;
                          else {
                            try {
                              IV()
                            } catch (VV) {
                              null == fV || fV.discard(), fV = null, dV += 1
                            }
                            GV += 1
                          }
                      }
                      if (KV() || dV > 0) {
                        let GV = dV + (null !== fV ? 1 : 0);
                        for (let FV = lV; VV.length > FV; FV++) null !== VV[FV] && (GV += 1);
                        FG(GV), null == fV || fV.discard(), fV = null
                      }
                      FV()
                    }
                  }
                }(iV, MG, (() => {
                  VV === GV && (VV = void 0)
                }));
                VV = GV
              }
              uV && LG.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && MG.adoptStyleSheets(document.adoptedStyleSheets, Ck.getId(document))
            } finally {
              sV()
            }
          }
        };
        try {
          const GV = [];
          GV.push(lF("pagehide", (() => {
            try {
              null == VV || VV.flush()
            } catch (GV) {}
            VV = void 0
          }), window));
          for (const VV of ["visibilitychange", "freeze", "resume"]) GV.push(lF(VV, DV, document));
          fG = VV => {
            const FV = lG.get(VV);
            FV && (FV.forEach((VV => {
              KF(VV);
              const FV = GV.indexOf(VV); - 1 !== FV && GV.splice(FV, 1)
            })), lG.delete(VV))
          }, KG = () => {
            for (const [GV] of lG) {
              const FV = Ck.QJ(GV);
              if (FV) try {
                FV.contentDocument && FV.contentDocument.defaultView || null == fG || fG(GV)
              } catch (VV) {
                null == fG || fG(GV)
              } else null == fG || fG(GV)
            }
          };
          const lV = VV => {
            var GV;
            return uF(zF)({
              mutationCb: IG,
              mousemoveCb: (VV, GV) => Ak({
                type: KV.IncrementalSnapshot,
                data: {
                  source: GV,
                  positions: VV
                }
              }),
              mouseInteractionCb: VV => Ak({
                type: KV.IncrementalSnapshot,
                data: kV({
                  source: yV.MouseInteraction
                }, VV)
              }),
              scrollCb: dG,
              viewportResizeCb: VV => Ak({
                type: KV.IncrementalSnapshot,
                data: kV({
                  source: yV.ViewportResize
                }, VV)
              }),
              inputCb: VV => Ak({
                type: KV.IncrementalSnapshot,
                data: kV({
                  source: yV.Input
                }, VV)
              }),
              mediaInteractionCb: VV => Ak({
                type: KV.IncrementalSnapshot,
                data: kV({
                  source: yV.MediaInteraction
                }, VV)
              }),
              styleSheetRuleCb: VV => Ak({
                type: KV.IncrementalSnapshot,
                data: kV({
                  source: yV.StyleSheetRule
                }, VV)
              }),
              styleDeclarationCb: VV => Ak({
                type: KV.IncrementalSnapshot,
                data: kV({
                  source: yV.StyleDeclaration
                }, VV)
              }),
              canvasMutationCb: XG,
              fontCb: VV => Ak({
                type: KV.IncrementalSnapshot,
                data: kV({
                  source: yV.Font
                }, VV)
              }),
              selectionCb(VV) {
                Ak({
                  type: KV.IncrementalSnapshot,
                  data: kV({
                    source: yV.Selection
                  }, VV)
                })
              },
              customElementCb(VV) {
                Ak({
                  type: KV.IncrementalSnapshot,
                  data: kV({
                    source: yV.CustomElement
                  }, VV)
                })
              },
              blockClass: dV,
              ignoreClass: MV,
              ignoreSelector: LV,
              maskTextClass: jV,
              maskTextSelector: RV,
              maskInputOptions: QV,
              inlineStylesheet: eV,
              sampling: aV,
              recordDOM: JV,
              recordCanvas: EV,
              canvasMaskingConfigured: RG,
              inlineImages: vV,
              userTriggeredOnInput: ZV,
              collectFonts: WV,
              doc: VV,
              maskInputFn: OV,
              maskTextFn: tV,
              maskAllElementAttributes: qV,
              maskAttributeFn: AV,
              keepIframeSrcFn: PV,
              blockSelector: XV,
              slimDOMOptions: GG,
              dataURLOptions: zV,
              mirror: Ck,
              iframeManager: LG,
              stylesheetManager: MG,
              shadowDomManager: eG,
              processedNodeManager: jG,
              canvasManager: ck,
              ignoreCSSAttributes: HV,
              attributeFilter: nV,
              plugins: (null == SV || null === (GV = SV.filter((VV => VV.observer))) || void 0 === GV ? void 0 : GV.map((VV => ({
                name: VV.name,
                observer: VV.observer,
                options: VV.options,
                callback: GV => Ak({
                  type: KV.Plugin,
                  data: {
                    plugin: VV.name,
                    payload: GV
                  }
                })
              })))) || []
            }, TV)
          };
          LG.addLoadListener((VV => {
            try {
              const FV = Ck.getId(VV),
                kV = lV(VV.contentDocument);
              if ("function" == typeof kV && (GV.push(kV), -1 !== FV)) {
                let VV = lG.get(FV);
                VV || (VV = new Set, lG.set(FV, VV)), VV.add(kV)
              }
            } catch (GV) {
              console.warn(GV)
            }
          })), LG.addPageHideListener((VV => {
            const GV = Ck.getId(VV);
            null == fG || fG(GV), SF(VV)
          }));
          let fV = -1;
          const IV = VV => Ak({
              type: KV.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: VV
              }
            }),
            gV = () => {
              var VV, GV, FV, kV;
              const iV = document,
                lV = null !== (VV = null !== (GV = null !== (FV = null !== (kV = iV.fullscreenElement) && void 0 !== kV ? kV : iV.webkitFullscreenElement) && void 0 !== FV ? FV : iV.mozFullScreenElement) && void 0 !== GV ? GV : iV.msFullscreenElement) && void 0 !== VV ? VV : null,
                KV = lV ? Ck.getId(lV) : -1;
              KV !== fV && (-1 !== fV && IV({
                id: fV,
                enter: !1
              }), fV = KV, -1 !== KV && IV({
                id: KV,
                enter: !0
              }))
            },
            YV = () => {
              if (FV || iV) return;
              if (iV = !0, Tk(), FV) return;
              const VV = lV(document);
              FV ? "function" == typeof VV && yF([VV]) : ("function" == typeof VV && GV.push(VV), GV.push(lF("fullscreenchange", gV)), GV.push(lF("webkitfullscreenchange", gV)), GV.push(lF("mozfullscreenchange", gV)), GV.push(lF("MSFullscreenChange", gV)), mk = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? YV() : (GV.push(lF("DOMContentLoaded", (() => {
            Ak({
              type: KV.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === rV && setTimeout(YV, 0)
          }))), GV.push(lF("load", (() => {
            Ak({
              type: KV.Load,
              data: {}
            }), "load" === rV && YV()
          }), window))), () => {
            FV = !0;
            try {
              null == VV || VV.flush()
            } catch (GV) {}
            VV = void 0, yF(GV), jG.destroy(), LG.removeLoadListener(), LG.destroy(), lG.clear(), eG.reset(), Ck.reset(), mk = !1, BF = void 0
          }
        } catch (GV) {
          console.warn(GV)
        }
      }
      Ek.addCustomEvent = (VV, GV) => {
        if (!mk) throw new Error("please add custom event after start recording");
        Ak({
          type: KV.Custom,
          data: {
            tag: VV,
            payload: GV
          }
        })
      }, Ek.freezePage = () => {
        rF.forEach((VV => VV.freeze()))
      }, Ek.takeFullSnapshot = VV => {
        if (!mk) throw new Error("please take full snapshot after start recording");
        Tk(VV)
      }, Ek.isRecording = () => mk, Ek.mirror = Ck, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var uk = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${uk.source}`, "i"), new RegExp(uk.source, "gi"), "0".repeat(32), "0".repeat(16);
      var rk = Object.create(null);

      function Zk(VV) {
        return Zk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
          return typeof VV
        } : function(VV) {
          return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
        }, Zk(VV)
      }

      function Wk(VV, GV, FV) {
        return (GV = function(VV) {
          var GV = function(VV) {
            if ("object" != Zk(VV) || !VV) return VV;
            var GV = VV[Symbol.toPrimitive];
            if (void 0 !== GV) {
              var FV = GV.call(VV, "string");
              if ("object" != Zk(FV)) return FV;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(VV)
          }(VV);
          return "symbol" == Zk(GV) ? GV : GV + ""
        }(GV)) in VV ? Object.defineProperty(VV, GV, {
          value: FV,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : VV[GV] = FV, VV
      }
      rk.Node = Object.create(null), rk.ShadowRoot = Object.create(null), rk.MutationObserver = Object.create(null), rk.Element = Object.create(null);
      var vk = class {
          constructor(VV) {
            Wk(this, "fileName", void 0), Wk(this, "functionName", void 0), Wk(this, "lineNumber", void 0), Wk(this, "columnNumber", void 0), this.fileName = VV.fileName || "", this.functionName = VV.functionName || "", this.lineNumber = VV.lineNumber, this.columnNumber = VV.columnNumber
          }
          toString() {
            const VV = this.lineNumber || "",
              GV = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${VV}:${GV})` : `${this.fileName}:${VV}:${GV}`
          }
        },
        Sk = /(^|@)\S+:\d+/,
        Pk = /^\s*at .*(\S+:\d+|\(native\))/m,
        Hk = /^(eval@)?(\[native code])?$/,
        nk = {
          parse(VV) {
            return VV ? void 0 !== VV.stacktrace || void 0 !== VV["opera#sourceloc"] ? this.parseOpera(VV) : VV.stack && VV.stack.match(Pk) ? this.parseV8OrIE(VV) : VV.stack ? this.parseFFOrSafari(VV) : [] : []
          },
          extractLocation(VV) {
            if (-1 === VV.indexOf(":")) return [VV];
            const GV = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(VV.replace(/[()]/g, ""));
            if (!GV) throw new Error(`Cannot parse given url: ${VV}`);
            return [GV[1], GV[2] || void 0, GV[3] || void 0]
          },
          parseV8OrIE(VV) {
            return VV.stack.split("\n").filter((function(VV) {
              return !!VV.match(Pk)
            }), this).map((function(VV) {
              VV.indexOf("(eval ") > -1 && (VV = VV.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let GV = VV.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const FV = GV.match(/ (\((.+):(\d+):(\d+)\)$)/);
              GV = FV ? GV.replace(FV[0], "") : GV;
              const kV = GV.split(/\s+/).slice(1),
                iV = this.extractLocation(FV ? FV[1] : kV.pop());
              return new vk({
                functionName: kV.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(iV[0]) > -1 ? void 0 : iV[0],
                lineNumber: iV[1],
                columnNumber: iV[2]
              })
            }), this)
          },
          parseFFOrSafari(VV) {
            return VV.stack.split("\n").filter((function(VV) {
              return !VV.match(Hk)
            }), this).map((function(VV) {
              if (VV.indexOf(" > eval") > -1 && (VV = VV.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === VV.indexOf("@") && -1 === VV.indexOf(":")) return new vk({
                functionName: VV
              });
              {
                const GV = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  FV = VV.match(GV),
                  kV = FV && FV[1] ? FV[1] : void 0,
                  iV = this.extractLocation(VV.replace(GV, ""));
                return new vk({
                  functionName: kV,
                  fileName: iV[0],
                  lineNumber: iV[1],
                  columnNumber: iV[2]
                })
              }
            }), this)
          },
          parseOpera(VV) {
            return !VV.stacktrace || VV.message.indexOf("\n") > -1 && VV.message.split("\n").length > VV.stacktrace.split("\n").length ? this.parseOpera9(VV) : VV.stack ? this.parseOpera11(VV) : this.parseOpera10(VV)
          },
          parseOpera9(VV) {
            const GV = /Line (\d+).*script (?:in )?(\S+)/i,
              FV = VV.message.split("\n"),
              kV = [];
            for (let iV = 2, lV = FV.length; lV > iV; iV += 2) {
              const VV = GV.exec(FV[iV]);
              VV && kV.push(new vk({
                fileName: VV[2],
                lineNumber: parseFloat(VV[1])
              }))
            }
            return kV
          },
          parseOpera10(VV) {
            const GV = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              FV = VV.stacktrace.split("\n"),
              kV = [];
            for (let iV = 0, lV = FV.length; lV > iV; iV += 2) {
              const VV = GV.exec(FV[iV]);
              VV && kV.push(new vk({
                functionName: VV[3] || void 0,
                fileName: VV[2],
                lineNumber: parseFloat(VV[1])
              }))
            }
            return kV
          },
          parseOpera11(VV) {
            return VV.stack.split("\n").filter((function(VV) {
              return !!VV.match(Sk) && !VV.match(/^Error created at/)
            }), this).map((function(VV) {
              const GV = VV.split("@"),
                FV = this.extractLocation(GV.pop());
              return new vk({
                functionName: (GV.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: FV[0],
                lineNumber: FV[1],
                columnNumber: FV[2]
              })
            }), this)
          }
        };

      function xk(VV) {
        if (!VV || !VV.outerHTML) return "";
        let GV = "";
        for (; VV.parentElement;) {
          let FV = VV.localName;
          if (!FV) break;
          FV = FV.toLowerCase();
          const kV = VV.parentElement,
            iV = [];
          if (kV.children && kV.children.length > 0)
            for (let VV = 0; kV.children.length > VV; VV++) {
              const GV = kV.children[VV];
              GV.localName && GV.localName.toLowerCase && GV.localName.toLowerCase() === FV && iV.push(GV)
            }
          iV.length > 1 && (FV += `:eq(${iV.indexOf(VV)})`), GV = FV + (GV ? ">" + GV : ""), VV = kV
        }
        return GV
      }

      function sk(VV) {
        return Array.isArray(VV)
      }

      function Nk(VV) {
        return "object" == typeof VV && null !== VV && !sk(VV)
      }

      function zk(VV, GV) {
        if (0 === GV) return !0;
        const FV = Object.keys(VV);
        for (const kV of FV)
          if (Nk(VV[kV]) && zk(VV[kV], GV - 1)) return !0;
        return !1
      }

      function bk(VV, GV) {
        const FV = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(FV, GV);
        const kV = [],
          iV = [];
        return JSON.stringify(VV, (function(VV, GV) {
          if (kV.length > 0) {
            const FV = kV.indexOf(this);
            ~FV ? kV.splice(FV + 1) : kV.push(this), ~FV ? iV.splice(FV, 1 / 0, VV) : iV.push(VV), ~kV.indexOf(GV) && (GV = kV[0] === GV ? "[Circular ~]" : "[Circular ~." + iV.slice(0, kV.indexOf(GV)).join(".") + "]")
          } else kV.push(GV);
          if (null === GV) return GV;
          if (void 0 === GV) return "undefined";
          if (Nk(lV = GV) && Object.keys(lV).length > FV.numOfKeysLimit || "function" == typeof lV || Nk(lV) && zk(lV, FV.depthOfLimit)) return function(VV) {
            let GV = VV.toString();
            return FV.stringLengthLimit && GV.length > FV.stringLengthLimit && (GV = `${GV.slice(0,FV.stringLengthLimit)}...`), GV
          }(GV);
          var lV;
          if ("bigint" == typeof GV) return GV.toString() + "n";
          if (GV instanceof Event) {
            const VV = {};
            for (const FV in GV) {
              const kV = GV[FV];
              VV[FV] = sk(kV) ? xk(kV.length ? kV[0] : null) : kV
            }
            return VV
          }
          return GV instanceof Node ? GV instanceof HTMLElement ? GV ? GV.outerHTML : "" : GV.nodeName : GV instanceof Error ? GV.stack ? GV.stack + "\nEnd of stack for Error object" : GV.name + ": " + GV.message : GV
        }))
      }
      var hk = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function Qk(VV, GV, FV) {
        const kV = FV ? Object.assign({}, hk, FV) : hk,
          iV = kV.logger;
        if (!iV) return () => {};
        let lV;
        lV = "string" == typeof iV ? GV[iV] : iV;
        let fV = 0,
          KV = !1,
          yV = !0;
        const IV = [];
        if (kV.level.includes("error")) {
          const FV = GV => {
            const FV = GV.message;
            VV({
              level: "error",
              trace: nk.parse(GV.error).map((VV => VV.toString())),
              payload: [bk(FV, kV.stringifyOptions)]
            })
          };
          GV.addEventListener("error", FV), IV.push((() => {
            GV.removeEventListener("error", FV)
          }));
          const iV = GV => {
            let FV, iV;
            GV.reason instanceof Error ? (FV = GV.reason, iV = [bk(`Uncaught (in promise) ${FV.name}: ${FV.message}`, kV.stringifyOptions)]) : (FV = new Error, iV = [bk("Uncaught (in promise)", kV.stringifyOptions), bk(GV.reason, kV.stringifyOptions)]), VV({
              level: "error",
              trace: nk.parse(FV).map((VV => VV.toString())),
              payload: iV
            })
          };
          GV.addEventListener("unhandledrejection", iV), IV.push((() => {
            GV.removeEventListener("unhandledrejection", iV)
          }))
        }
        for (const XV of kV.level) IV.push(dV(lV, XV));
        return () => {
          yV = !1, IV.forEach((VV => VV()))
        };

        function dV(GV, FV) {
          return GV[FV] ? function(iV, lV) {
            try {
              if (!(lV in iV)) return () => {};
              const IV = iV[lV],
                dV = {
                  next: IV
                },
                XV = (iV => function() {
                  for (var lV = arguments.length, IV = new Array(lV), dV = 0; dV < lV; dV++) IV[dV] = arguments[dV];
                  if (iV.apply(GV, IV), yV && !("assert" === FV && IV[0] || KV)) {
                    KV = !0;
                    try {
                      const GV = nk.parse(new Error).map((VV => VV.toString())).splice(1),
                        iV = ("assert" === FV ? IV.slice(1) : IV).map((VV => bk(VV, kV.stringifyOptions)));
                      fV++, kV.lengthThreshold > fV ? VV({
                        level: FV,
                        trace: GV,
                        payload: iV
                      }) : fV === kV.lengthThreshold && VV({
                        level: "warn",
                        trace: [],
                        payload: [bk("The number of log records reached the threshold.")]
                      })
                    } catch (VV) {
                      iV.apply(GV, ["rrweb logger error:", VV, ...IV])
                    } finally {
                      KV = !1
                    }
                  }
                })((function() {
                  for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
                  return dV.next.apply(this, GV)
                }));
              return "function" == typeof XV && (XV.prototype = XV.prototype || {}, Object.defineProperties(XV, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: IV
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: dV
                }
              })), iV[lV] = XV, () => {
                if (iV[lV] === XV) return void(iV[lV] = dV.next);
                const VV = VV => {
                  var GV;
                  return "function" == typeof VV ? null !== (GV = VV.__rrweb_layer__) && void 0 !== GV ? GV : VV.__posthog_layer__ : void 0
                };
                let GV = iV[lV],
                  FV = VV(GV);
                for (; FV;) {
                  if (FV.next === XV) return void(FV.next = dV.next);
                  GV = FV.next, FV = VV(GV)
                }
              }
            } catch (VV) {
              return () => {}
            }
          }(GV, FV) : () => {}
        }
      }
      const Vi = "u" > typeof window ? window : void 0,
        Gi = "u" > typeof globalThis ? globalThis : Vi,
        Fi = null == Gi ? void 0 : Gi.document,
        ki = null == Gi ? void 0 : Gi.location;
      null != Gi && Gi.XMLHttpRequest && new Gi.XMLHttpRequest;
      const ii = "undefined" != typeof globalThis ? globalThis : Vi;
      ii && "undefined" == typeof self && (ii.self = ii), ii && "undefined" == typeof File && (ii.File = function() {});
      const li = null != Vi ? Vi : {},
        fi = Object.prototype,
        Ki = fi.hasOwnProperty,
        yi = fi.toString,
        Ii = Array.isArray || function(VV) {
          return "[object Array]" === yi.call(VV)
        },
        di = VV => "function" == typeof VV,
        Xi = VV => VV === Object(VV) && !Ii(VV),
        Mi = VV => void 0 === VV,
        Li = VV => "[object String]" == yi.call(VV),
        ji = VV => null === VV,
        Ri = VV => Mi(VV) || ji(VV),
        ei = VV => "[object Number]" == yi.call(VV) && VV == VV,
        gi = VV => "[object Boolean]" === yi.call(VV),
        Yi = VV => VV instanceof FormData;

      function wi(VV, GV, FV, kV, iV) {
        return GV > FV && (kV.warn("min cannot be greater than max."), GV = FV), ei(VV) ? VV > FV ? (kV.warn(" cannot be  greater than max: " + FV + ". Using max value instead."), FV) : GV > VV ? (kV.warn(" cannot be less than min: " + GV + ". Using min value instead."), GV) : VV : (kV.warn(" must be a number. using max or fallback. max: " + FV + ", fallback: " + iV), wi(null != iV ? iV : FV, GV, FV, kV))
      }
      var oi = class {
        constructor(VV) {
          this.C = {}, this.I = VV.I, this.R = wi(VV.bucketSize, 0, 100, VV.A), this.$ = wi(VV.refillRate, 0, this.R, VV.A), this.O = wi(VV.refillInterval, 0, 864e5, VV.A)
        }
        F(VV, GV) {
          const FV = Math.floor((GV - VV.lastAccess) / this.O);
          FV > 0 && (VV.tokens = Math.min(VV.tokens + FV * this.$, this.R), VV.lastAccess = VV.lastAccess + FV * this.O)
        }
        consumeRateLimit(VV) {
          var GV;
          const FV = Date.now(),
            kV = String(VV);
          let iV = this.C[kV];
          return iV ? this.F(iV, FV) : (iV = {
            tokens: this.R,
            lastAccess: FV
          }, this.C[kV] = iV), 0 === iV.tokens || (iV.tokens--, 0 === iV.tokens && (null === (GV = this.I) || void 0 === GV || GV.call(this, VV)), 0 === iV.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function Oi(VV) {
        return VV ? VV.split("#")[0] : VV
      }
      const ti = "NativeGzipValidationError";
      let qi;
      const Ai = VV => {
          throw function(VV, GV) {
            const FV = new Error(GV);
            try {
              Object.defineProperty(FV, "name", {
                value: VV,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (VV) {}
            return FV
          }(ti, `Native gzip produced invalid output: ${VV}`)
        },
        Ti = (ci = lV((function*(VV, GV) {
          18 > VV.size && Ai("too-short");
          const FV = new Uint8Array(yield VV.slice(0, 10).arrayBuffer());
          var kV;
          (2 > (kV = FV).length || 31 !== kV[0] || 139 !== kV[1] || 8 !== FV[2]) && Ai("invalid-header");
          const iV = new DataView(yield VV.slice(VV.size - 8).arrayBuffer());
          iV.getUint32(0, !0) !== (VV => {
            const GV = (() => {
              if (qi) return qi;
              qi = [];
              for (let VV = 0; 256 > VV; VV++) {
                let GV = VV;
                for (let VV = 0; 8 > VV; VV++) GV = 1 & GV ? 3988292384 ^ GV >>> 1 : GV >>> 1;
                qi[VV] = GV >>> 0
              }
              return qi
            })();
            let FV = 4294967295;
            for (let kV = 0; VV.length > kV; kV++) FV = GV[255 & (FV ^ VV[kV])] ^ FV >>> 8;
            return (4294967295 ^ FV) >>> 0
          })(GV) && Ai("invalid-crc");
          const lV = GV.length >>> 0;
          iV.getUint32(4, !0) !== lV && Ai("invalid-size")
        })), function(VV, GV) {
          return ci.apply(this, arguments)
        });
      var ci;

      function ai() {
        return ai = lV((function*(VV) {
          let GV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            FV = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const GV = (new TextEncoder).encode(VV),
              FV = new globalThis.CompressionStream("gzip"),
              iV = FV.writable.getWriter(),
              fV = iV.write(GV).then((() => iV.close())).catch((kV = lV((function*(VV) {
                try {
                  yield iV.abort(VV)
                } catch (VV) {}
                throw VV
              })), function(VV) {
                return kV.apply(this, arguments)
              })),
              KV = new Response(FV.readable).blob(),
              [yV] = yield Promise.all([KV, fV]);
            return yield Ti(yV, GV), yV
          } catch (VV) {
            if (null == FV ? void 0 : FV.rethrow) throw VV;
            return GV && console.error("Failed to gzip compress data", VV), null
          }
          var kV
        })), ai.apply(this, arguments)
      }
      const Bi = "0.9.4",
        mi = {
          DEBUG: !1,
          LIB_VERSION: Bi,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: Bi
        },
        Di = function(VV) {
          let {
            debugEnabled: GV
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const FV = {
            N(FV) {
              let kV;
              try {
                kV = typeof window > "u" ? void 0 : window
              } catch (VV) {
                return
              }
              for (var iV = arguments.length, lV = new Array(iV > 1 ? iV - 1 : 0), fV = 1; fV < iV; fV++) lV[fV - 1] = arguments[fV];
              kV && (mi.DEBUG || kV.POSTHOG_DEBUG || GV) && !Mi(kV.console) && kV.console && ("__rrweb_original__" in kV.console[FV] ? kV.console[FV].__rrweb_original__ : kV.console[FV])(VV, ...lV)
            },
            debug() {
              for (var VV = arguments.length, GV = new Array(VV), kV = 0; kV < VV; kV++) GV[kV] = arguments[kV];
              FV.N("debug", ...GV)
            },
            info() {
              for (var VV = arguments.length, GV = new Array(VV), kV = 0; kV < VV; kV++) GV[kV] = arguments[kV];
              FV.N("log", ...GV)
            },
            warn() {
              for (var VV = arguments.length, GV = new Array(VV), kV = 0; kV < VV; kV++) GV[kV] = arguments[kV];
              FV.N("warn", ...GV)
            },
            error() {
              for (var VV = arguments.length, GV = new Array(VV), kV = 0; kV < VV; kV++) GV[kV] = arguments[kV];
              FV.N("error", ...GV)
            },
            critical() {
              for (var GV = arguments.length, FV = new Array(GV), kV = 0; kV < GV; kV++) FV[kV] = arguments[kV];
              console.error(VV, ...FV)
            },
            uninitializedWarning(VV) {
              FV.error(`You must initialize PostHog before calling ${VV}`)
            },
            createLogger: (GV, FV) => Di(`${VV} ${GV}`, FV)
          };
          return FV
        },
        Ci = Di("[PostHog.js]"),
        Ui = Ci.createLogger;

      function Ji(VV, GV) {
        if (!Ri(VV))
          if (Ii(VV)) VV.forEach(GV);
          else if (Yi(VV)) VV.forEach(((VV, FV) => GV(VV, FV)));
        else
          for (const FV in VV) Ki.call(VV, FV) && GV(VV[FV], FV)
      }

      function Ei(VV, GV, FV, kV) {
        const {
          capture: iV = !1,
          passive: lV = !0
        } = null != kV ? kV : {};
        null == VV || VV.addEventListener(GV, FV, {
          capture: iV,
          passive: lV
        })
      }
      const ui = ["localhost", "127.0.0.1"],
        ri = VV => {
          const GV = null == Fi ? void 0 : Fi.createElement("a");
          return Mi(GV) ? null : (GV.href = VV, GV)
        },
        Zi = () => {},
        Wi = VV => {
          var GV;
          if (di(VV)) return null !== (GV = VV.__posthog_layer__) && void 0 !== GV ? GV : VV.__rrweb_layer__
        };

      function vi(VV, GV, FV) {
        try {
          if (!(GV in VV)) return Zi;
          const kV = {
              next: VV[GV]
            },
            iV = FV((function() {
              for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
              return kV.next.apply(this, GV)
            }));
          return di(iV) && (iV.prototype = iV.prototype || {}, Object.defineProperties(iV, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: kV
            }
          })), VV[GV] = iV, () => {
            if (VV[GV] === iV) return void(VV[GV] = kV.next);
            let FV = VV[GV],
              lV = Wi(FV);
            for (; lV;) {
              if (lV.next === iV) return void(lV.next = kV.next);
              FV = lV.next, lV = Wi(FV)
            }
          }
        } catch (VV) {
          return Zi
        }
      }

      function Si(VV, GV) {
        var FV;
        const kV = function(VV) {
            try {
              return "string" == typeof VV ? new URL(VV).hostname : "url" in VV ? new URL(VV.url).hostname : VV.hostname
            } catch (VV) {
              return null
            }
          }(VV),
          iV = {
            hostname: kV,
            isHostDenied: !1
          };
        if (!(null === (FV = GV.payloadHostDenyList) || void 0 === FV ? void 0 : FV.length) || !(null == kV ? void 0 : kV.trim().length)) return iV;
        for (const lV of GV.payloadHostDenyList)
          if (kV.endsWith(lV)) return {
            hostname: kV,
            isHostDenied: !0
          };
        return iV
      }

      function Pi(VV) {
        var GV;
        const FV = null == Vi || null === (GV = Vi.location) || void 0 === GV ? void 0 : GV.href;
        return Mi(FV) ? void 0 : function(VV, GV) {
          var FV;
          const kV = null == VV || null === (FV = VV.config) || void 0 === FV ? void 0 : FV.get_current_url;
          if (!di(kV)) return GV;
          try {
            const VV = kV(GV);
            return Li(VV) && VV ? VV : GV
          } catch (VV) {
            return Ci.error("Error in get_current_url, falling back to window.location.href", VV), GV
          }
        }(VV, FV)
      }
      const Hi = "$stored_person_properties",
        ni = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        xi = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        si = [16, 15, 14, 13],
        Ni = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        zi = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        bi = /[0-9A-Za-z_]/;

      function Qi(VV) {
        let GV = 0,
          FV = !1;
        for (let kV = VV.length - 1; kV >= 0; kV--) {
          let iV = VV.charCodeAt(kV) - 48;
          FV && (iV *= 2, iV > 9 && (iV -= 9)), GV += iV, FV = !FV
        }
        return GV % 10 == 0
      }
      const Vl = 1e6;

      function Gl(VV) {
        var GV;
        return Math.min(Vl, null !== (GV = VV.payloadSizeLimitBytes) && void 0 !== GV ? GV : Vl)
      }
      const Fl = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: VV => VV,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: Vl,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        kl = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        il = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        ll = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        fl = VV => {
          Ri(VV) || Ji(Object.keys(VV), (GV => {
            (VV => {
              const GV = VV.toLowerCase();
              return kl.includes(GV) || ll.some((VV => GV.includes(VV)))
            })(GV) && (VV[GV] = "redacted")
          }))
        },
        Kl = ["/s/", "/e/", "/i/"];

      function yl(VV, GV, FV, kV) {
        if (Ri(VV)) return VV;
        let iV = (null == GV ? void 0 : GV["content-length"]) || function(VV) {
          return new Blob([VV]).size
        }(VV);
        return Li(iV) && (iV = parseInt(iV)), iV > FV ? `[SessionRecording] ${kV} body too large to record (${iV} bytes)` : VV
      }

      function Il(VV, GV) {
        if (Ri(VV)) return VV;
        let FV = VV;
        return function(VV) {
          let GV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (Ri(VV)) return !1;
          if (Li(VV)) {
            if (VV = VV.trim(), GV ? ni.test((VV || "").replace(/[- ]/g, "")) : function(VV) {
                let GV;
                for (xi.lastIndex = 0; GV = xi.exec(VV);) {
                  const VV = GV[2];
                  if (!VV) continue;
                  const FV = VV.replace(/[- ]/g, "");
                  for (let GV = 0; FV.length > GV; GV++)
                    for (const VV of si) {
                      const kV = GV + VV;
                      if (FV.length >= kV) {
                        const VV = FV.slice(GV, kV);
                        if (ni.test(VV) && Qi(VV)) return !0
                      }
                    }
                }
                return !1
              }(VV)) return !1;
            if (GV ? Ni.test(VV) : function(VV) {
                let GV;
                for (zi.lastIndex = 0; GV = zi.exec(VV);) {
                  const VV = GV[1],
                    FV = GV[3];
                  if (!(VV && FV && bi.test(VV) && bi.test(FV))) return !0
                }
                return !1
              }(VV)) return !1
          }
          return !0
        }(FV, !1) || (FV = "[SessionRecording] " + GV + " body redacted"), Ji(il, (VV => {
          (null == FV ? void 0 : FV.length) && -1 !== (null == FV ? void 0 : FV.indexOf(VV)) && (FV = "[SessionRecording] " + GV + " body redacted as might contain: " + VV)
        })), FV
      }
      const dl = new WeakSet,
        Xl = Ui("[Recorder]"),
        Ml = VV => "navigation" === VV.entryType,
        Ll = VV => "resource" === VV.entryType,
        jl = () => {};

      function Rl(VV, GV) {
        var FV;
        return Ml(GV) && "complete" === (null === (FV = VV.document) || void 0 === FV ? void 0 : FV.readyState) && GV.loadEventEnd > 0
      }

      function el(VV, GV) {
        return GV.recordInitialRequests ? VV.performance.getEntries().filter((FV => Rl(VV, FV) || Ll(FV) && GV.initiatorTypes.includes(FV.initiatorType))) : GV.performanceEntryTypeToObserve.includes("navigation") ? function(VV) {
          var GV;
          return "complete" !== (null === (GV = VV.document) || void 0 === GV ? void 0 : GV.readyState) ? [] : VV.performance.getEntriesByType("navigation").filter((GV => Rl(VV, GV)))
        }(VV) : []
      }

      function gl(VV, GV) {
        return !!GV && (gi(GV) || GV[VV])
      }

      function Yl(VV) {
        if ("undefined" == typeof Request) return !1;
        if (VV instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(VV)
        } catch (VV) {
          return !1
        }
      }
      const wl = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function ol(VV) {
        let {
          type: GV,
          recordBody: FV,
          headers: kV,
          url: iV
        } = VV;

        function lV(VV) {
          const GV = Object.keys(kV).find((VV => "content-type" === VV.toLowerCase())),
            FV = GV && kV[GV];
          return VV.some((VV => null == FV ? void 0 : FV.toLowerCase().includes(VV)))
        }
        if (!FV) return !1;
        if (function VV(GV) {
            try {
              return "string" == typeof GV ? GV.startsWith("blob:") : GV instanceof URL ? "blob:" === GV.protocol : !!Yl(GV) && VV(GV.url)
            } catch (VV) {
              return !1
            }
          }(iV)) return !1;
        if (lV(wl)) return !1;
        if (gi(FV)) return !0;
        if (Ii(FV)) return lV(FV);
        const fV = FV[GV];
        return gi(fV) ? fV : lV(fV)
      }

      function Ol(VV, GV, FV, kV, iV) {
        return tl.apply(this, arguments)
      }

      function tl() {
        return tl = lV((function*(VV, GV, FV, kV, iV) {
          let lV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (lV > 10) return Xl.warn("Failed to get performance entry for request", {
            url: FV,
            initiatorType: GV
          }), null;
          const fV = function(VV, GV) {
            for (let FV = VV.length - 1; FV >= 0; FV -= 1)
              if (GV(VV[FV])) return VV[FV]
          }(VV.performance.getEntriesByName(FV), (VV => Ll(VV) && VV.initiatorType === GV && (Mi(kV) || VV.startTime >= kV) && (Mi(iV) || iV >= VV.startTime)));
          return fV || (yield new Promise((VV => setTimeout(VV, 50 * lV))), Ol(VV, GV, FV, kV, iV, lV + 1))
        })), tl.apply(this, arguments)
      }

      function ql(VV) {
        let {
          body: GV,
          options: FV,
          url: kV
        } = VV;
        if (Ri(GV)) return null;
        const {
          hostname: iV,
          isHostDenied: lV
        } = Si(kV, FV);
        if (lV) return iV + " is in deny list";
        if (Li(GV)) return GV;
        if ((VV => "u" > typeof Document && VV instanceof Document)(GV)) return GV.textContent;
        if (Yi(GV)) return function(VV) {
          let GV, FV, kV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const iV = [];
          return Ji(VV, (function(VV, kV) {
            Mi(VV) || Mi(kV) || "undefined" === kV || (GV = encodeURIComponent((VV => VV instanceof File)(VV) ? VV.name : VV.toString()), FV = encodeURIComponent(kV), iV[iV.length] = FV + "=" + GV)
          })), iV.join(kV)
        }(GV);
        if (Xi(GV)) try {
          return JSON.stringify(GV)
        } catch (GV) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(GV)
      }

      function Al(VV, GV) {
        let {
          entry: FV,
          method: iV,
          status: lV,
          networkRequest: fV,
          isInitial: KV,
          start: yV,
          end: IV,
          url: dV,
          initiatorType: XV
        } = GV;
        yV = FV ? FV.startTime : yV, IV = FV ? FV.responseEnd : IV;
        const MV = Math.floor(Date.now() - VV.performance.now()),
          LV = Math.floor(MV + (yV || 0)),
          jV = [kV(kV({}, FV ? JSON.parse(JSON.stringify(FV.toJSON())) : {
            name: dV
          }), {}, {
            startTime: Mi(yV) ? void 0 : Math.round(yV),
            endTime: Mi(IV) ? void 0 : Math.round(IV),
            timeOrigin: MV,
            timestamp: LV,
            method: iV,
            initiatorType: XV || (FV ? FV.initiatorType : void 0),
            status: lV,
            requestHeaders: fV.requestHeaders,
            requestBody: fV.requestBody,
            responseHeaders: fV.responseHeaders,
            responseBody: fV.responseBody,
            isInitial: KV
          })];
        if ((VV => !ji(VV) && ("navigation" === VV.entryType || "resource" === VV.entryType))(FV))
          for (const kV of FV.serverTiming || []) jV.push({
            timeOrigin: MV,
            timestamp: LV,
            startTime: Math.round(FV.startTime),
            name: kV.name,
            duration: kV.duration,
            entryType: "serverTiming"
          });
        return jV
      }
      const Tl = ["video/", "audio/"];

      function cl(VV) {
        return Xi(VV) && di(VV.getReader) && di(VV.tee)
      }
      const pl = "[SessionReplay] Timeout while trying to read body",
        al = "[SessionReplay] Failed to read body";

      function Bl(VV) {
        return `${al}: ${VV}`
      }

      function ml(VV) {
        return `[SessionReplay] Body too large to record (> ${VV} bytes)`
      }

      function Dl(VV, GV) {
        if (!GV.streamNetworkBody) return function(VV) {
          return new Promise((GV => {
            const FV = setTimeout((() => GV(pl)), 500);
            try {
              VV.clone().text().then((VV => GV(VV)), (VV => GV(Bl(VV)))).finally((() => clearTimeout(FV)))
            } catch (VV) {
              clearTimeout(FV), GV(al)
            }
          }))
        }(VV);
        const FV = Gl(GV);
        return function(VV, GV) {
          try {
            var FV, kV;
            const iV = null === (FV = VV.headers) || void 0 === FV || null === (kV = FV.get) || void 0 === kV ? void 0 : kV.call(FV, "content-length");
            if (!iV) return !1;
            const lV = parseInt(iV, 10);
            return Number.isFinite(lV) && lV > GV
          } catch (VV) {
            return !1
          }
        }(VV, FV) ? Promise.resolve(ml(FV)) : function(VV, GV) {
          return new Promise((FV => {
            let kV, iV = !1;

            function lV() {
              try {
                null == kV || kV.cancel().catch((() => {}))
              } catch (VV) {}
            }

            function fV(VV) {
              iV || (iV = !0, clearTimeout(KV), lV(), FV(VV))
            }
            const KV = setTimeout((() => fV(pl)), 500);
            let yV;
            try {
              yV = VV.clone()
            } catch (VV) {
              return void fV(al)
            }
            const IV = yV.body;
            if (!cl(IV) || "undefined" == typeof TextDecoder) {
              try {
                yV.text().then((VV => fV(VV)), (VV => fV(Bl(VV))))
              } catch (VV) {
                fV(al)
              }
              return
            }
            try {
              kV = IV.getReader()
            } catch (VV) {
              return void fV(al)
            }
            const dV = [];
            let XV = 0;
            ! function VV() {
              kV.read().then((FV => {
                let {
                  done: kV,
                  value: KV
                } = FV;
                if (iV) lV();
                else if (kV) fV((new TextDecoder).decode(function(VV, GV) {
                  const FV = new Uint8Array(GV);
                  let kV = 0;
                  for (const iV of VV) FV.set(iV, kV), kV += iV.byteLength;
                  return FV
                }(dV, XV)));
                else {
                  if (KV) {
                    if (XV + KV.byteLength > GV) return void fV(ml(GV));
                    XV += KV.byteLength, dV.push(KV)
                  }
                  VV()
                }
              }), (VV => fV(Bl(VV))))
            }()
          }))
        }(VV, FV)
      }

      function Cl(VV) {
        return Ul.apply(this, arguments)
      }

      function Ul() {
        return (Ul = lV((function*(VV) {
          let {
            r: GV,
            options: FV,
            url: kV
          } = VV;
          const {
            hostname: iV,
            isHostDenied: lV
          } = Si(kV, FV);
          return lV ? Promise.resolve(iV + " is in deny list") : Dl(GV, FV)
        }))).apply(this, arguments)
      }

      function Jl(VV) {
        return El.apply(this, arguments)
      }

      function El() {
        return (El = lV((function*(VV) {
          let {
            r: GV,
            options: FV,
            url: kV
          } = VV;
          const iV = function(VV) {
            let {
              r: GV,
              options: FV,
              url: kV
            } = VV;
            var iV;
            if ("chunked" === GV.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const lV = null === (iV = GV.headers.get("Content-Type")) || void 0 === iV ? void 0 : iV.toLowerCase(),
              fV = Tl.some((VV => null == lV ? void 0 : lV.startsWith(VV)));
            if (lV && fV) return `Content-Type ${lV} is not supported`;
            const {
              hostname: KV,
              isHostDenied: yV
            } = Si(kV, FV);
            return yV ? KV + " is in deny list" : null
          }({
            r: GV,
            options: FV,
            url: kV
          });
          return ji(iV) ? Dl(GV, FV) : Promise.resolve(iV)
        }))).apply(this, arguments)
      }
      let ul = null;

      function rl(VV, GV, FV) {
        if (!("performance" in GV)) return () => {};
        if (ul) return Xl.warn("Network observer already initialised, doing nothing"), () => {};
        const iV = FV ? Object.assign({}, Fl, FV) : Fl;
        let fV = !0,
          KV = !1;
        const yV = GV => {
            if (!fV) return;
            const FV = [];
            let lV = !1;
            GV.requests.forEach((VV => {
              const GV = "serverTiming" === VV.entryType;
              if (GV && lV) return;
              let kV;
              try {
                kV = iV.maskRequestFn(VV)
              } catch (VV) {
                return KV || (KV = !0, Xl.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(GV || (lV = !0))
              }
              GV || (lV = !kV || (VV => !!VV && dl.has(VV))(kV)), kV && FV.push(kV)
            })), FV.length > 0 && VV(kV(kV({}, GV), {}, {
              requests: FV
            }))
          },
          IV = function(VV, GV, FV) {
            try {
              VV({
                requests: el(GV, FV).flatMap((VV => Al(GV, {
                  entry: VV,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (VV) {
              Xl.error("Failed to capture initial performance entries for network capture", VV)
            }
            const kV = GV.PerformanceObserver,
              iV = null == kV ? void 0 : kV.supportedEntryTypes;
            if (!kV || !Ii(iV)) return;
            const lV = iV.filter((VV => FV.performanceEntryTypeToObserve.includes(VV)));
            if (!lV.length) return;
            const fV = new kV((kV => {
              VV({
                requests: kV.getEntries().filter((VV => Ml(VV) || Ll(VV) && FV.initiatorTypes.includes(VV.initiatorType) && (VV => !FV.recordBody && !FV.recordHeaders || "xmlhttprequest" !== VV.initiatorType && "fetch" !== VV.initiatorType)(VV))).flatMap((VV => Al(GV, {
                  entry: VV,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return fV.observe({
              entryTypes: lV
            }), () => {
              fV.disconnect()
            }
          }(yV, GV, iV),
          dV = iV.recordHeaders || iV.recordBody;
        if (!IV && !dV) return fV = !1, jl;
        let XV = () => {},
          MV = () => {};
        return dV && (XV = function(VV, GV, FV) {
          if (!FV.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const kV = gl("request", FV.recordHeaders),
            iV = gl("response", FV.recordHeaders),
            lV = vi(GV.XMLHttpRequest.prototype, "open", (lV => function(fV, KV) {
              let yV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                IV = arguments.length > 3 ? arguments[3] : void 0,
                dV = arguments.length > 4 ? arguments[4] : void 0;
              const XV = this;
              try {
                const lV = new Request(KV),
                  yV = {};
                let IV, dV;
                const MV = {},
                  LV = XV.setRequestHeader.bind(XV);
                XV.setRequestHeader = (VV, GV) => (MV[VV] = GV, LV(VV, GV)), kV && (yV.requestHeaders = MV);
                const jV = XV.send.bind(XV);
                XV.send = VV => (ol({
                  type: "request",
                  headers: MV,
                  url: KV,
                  recordBody: FV.recordBody
                }) && (yV.requestBody = ql({
                  body: VV,
                  options: FV,
                  url: KV
                })), IV = GV.performance.now(), jV(VV));
                const RV = () => {
                    XV.removeEventListener("readystatechange", eV), XV.removeEventListener("error", RV), XV.removeEventListener("abort", RV), XV.removeEventListener("timeout", RV)
                  },
                  eV = () => {
                    if (XV.readyState !== XV.DONE) return;
                    RV(), dV = GV.performance.now();
                    const kV = {};
                    XV.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((VV => {
                      const GV = VV.split(": "),
                        FV = GV.shift(),
                        iV = GV.join(": ");
                      FV && (kV[FV] = iV)
                    })), iV && (yV.responseHeaders = kV), ol({
                      type: "response",
                      headers: kV,
                      url: KV,
                      recordBody: FV.recordBody
                    }) && (yV.responseBody = ql({
                      body: XV.response,
                      options: FV,
                      url: KV
                    })), Ol(GV, "xmlhttprequest", lV.url, IV, dV).then((FV => {
                      VV({
                        requests: Al(GV, {
                          entry: FV,
                          method: fV,
                          status: null == XV ? void 0 : XV.status,
                          networkRequest: yV,
                          start: IV,
                          end: dV,
                          url: KV.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                XV.addEventListener("readystatechange", eV), XV.addEventListener("error", RV), XV.addEventListener("abort", RV), XV.addEventListener("timeout", RV)
              } catch (VV) {
                Xl.error("Failed to instrument XHR for network capture", VV)
              }
              lV.call(XV, fV, KV.toString(), yV, IV, dV)
            }));
          return () => {
            lV()
          }
        }(yV, GV, iV), MV = !0 === iV.captureFetchSynchronously ? function(VV, GV, FV) {
          if (!FV.initiatorTypes.includes("fetch")) return () => {};
          const kV = gl("request", FV.recordHeaders),
            iV = gl("response", FV.recordHeaders),
            fV = vi(GV, "fetch", (fV => function(KV, yV) {
              let IV;
              try {
                IV = new Request(KV, yV)
              } catch (VV) {
                Xl.error("Failed to instrument fetch for network capture", VV);
                try {
                  return Promise.resolve(fV(KV, yV))
                } catch (VV) {
                  return new Promise(((FV, kV) => kV(VV)))
                }
              }
              const dV = {};
              let XV, MV;
              const LV = lV((function*() {
                  try {
                    const VV = {};
                    IV.headers.forEach(((GV, FV) => {
                      VV[FV] = GV
                    })), kV && (dV.requestHeaders = VV), !cl(null == yV ? void 0 : yV.body) && ol({
                      type: "request",
                      headers: VV,
                      url: KV,
                      recordBody: FV.recordBody
                    }) && (dV.requestBody = yield Cl({
                      r: IV,
                      options: FV,
                      url: KV
                    }))
                  } catch (VV) {
                    Xl.error("Failed to record fetch request for network capture", VV)
                  }
                }))(),
                jV = (RV = lV((function*(VV) {
                  try {
                    const GV = {};
                    VV.headers.forEach(((VV, FV) => {
                      GV[FV] = VV
                    })), iV && (dV.responseHeaders = GV), ol({
                      type: "response",
                      headers: GV,
                      url: KV,
                      recordBody: FV.recordBody
                    }) && (dV.responseBody = yield Jl({
                      r: VV,
                      options: FV,
                      url: KV
                    }))
                  } catch (VV) {
                    Xl.error("Failed to record fetch response for network capture", VV)
                  }
                })), function(VV) {
                  return RV.apply(this, arguments)
                });
              var RV;
              try {
                XV = GV.performance.now()
              } catch (VV) {}
              let eV;
              try {
                eV = Yl(KV) ? fV(IV) : fV(KV, yV)
              } catch (VV) {
                eV = new Promise(((FV, kV) => kV(VV)))
              }
              const gV = Promise.resolve(eV).then((VV => {
                try {
                  MV = GV.performance.now()
                } catch (VV) {}
                return {
                  status: "fulfilled",
                  response: VV
                }
              }), (VV => ({
                status: "rejected",
                error: VV
              })));
              return lV((function*() {
                let FV;
                try {
                  yield LV;
                  const VV = yield gV;
                  if ("rejected" === VV.status) throw VV.error;
                  return FV = VV.response, yield jV(FV), FV
                } finally {
                  (kV = FV, Ol(GV, "fetch", IV.url, XV, MV).then((FV => {
                    VV({
                      requests: Al(GV, {
                        entry: FV,
                        method: IV.method,
                        status: null == kV ? void 0 : kV.status,
                        networkRequest: dV,
                        start: XV,
                        end: MV,
                        url: IV.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var kV
              }))()
            }));
          return () => {
            fV()
          }
        }(yV, GV, iV) : function(VV, GV, FV) {
          if (!FV.initiatorTypes.includes("fetch")) return () => {};
          const kV = gl("request", FV.recordHeaders),
            iV = gl("response", FV.recordHeaders),
            fV = vi(GV, "fetch", (fV => function() {
              var KV = lV((function*(lV, KV) {
                let yV, IV;
                try {
                  yV = new Request(lV, KV)
                } catch (VV) {
                  return Xl.error("Failed to instrument fetch for network capture", VV), fV(lV, KV)
                }
                const dV = {};
                let XV, MV;
                try {
                  try {
                    const VV = {};
                    yV.headers.forEach(((GV, FV) => {
                      VV[FV] = GV
                    })), kV && (dV.requestHeaders = VV), !cl(null == KV ? void 0 : KV.body) && ol({
                      type: "request",
                      headers: VV,
                      url: lV,
                      recordBody: FV.recordBody
                    }) && (dV.requestBody = yield Cl({
                      r: yV,
                      options: FV,
                      url: lV
                    }))
                  } catch (VV) {
                    Xl.error("Failed to record fetch request for network capture", VV)
                  }
                  XV = GV.performance.now(), IV = Yl(lV) ? yield fV(yV): yield fV(lV, KV), MV = GV.performance.now();
                  try {
                    const VV = {};
                    IV.headers.forEach(((GV, FV) => {
                      VV[FV] = GV
                    })), iV && (dV.responseHeaders = VV), ol({
                      type: "response",
                      headers: VV,
                      url: lV,
                      recordBody: FV.recordBody
                    }) && (dV.responseBody = yield Jl({
                      r: IV,
                      options: FV,
                      url: lV
                    }))
                  } catch (VV) {
                    Xl.error("Failed to record fetch response for network capture", VV)
                  }
                  return IV
                } finally {
                  Ol(GV, "fetch", yV.url, XV, MV).then((FV => {
                    VV({
                      requests: Al(GV, {
                        entry: FV,
                        method: yV.method,
                        status: null == IV ? void 0 : IV.status,
                        networkRequest: dV,
                        start: XV,
                        end: MV,
                        url: yV.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(VV, GV) {
                return KV.apply(this, arguments)
              }
            }()));
          return () => {
            fV()
          }
        }(yV, GV, iV)), ul = () => {
          fV = !1, null == IV || IV(), XV(), MV(), ul = null
        }, ul
      }
      const Zl = "$replay_override_sampling",
        Wl = "$replay_override_linked_flag",
        vl = "$replay_override_url_trigger",
        Sl = "$replay_override_event_trigger",
        Pl = "$session_is_sampled",
        Hl = "$session_recording_url_trigger_activated_session",
        nl = "$session_recording_event_trigger_activated_session",
        xl = "$posthog_sr_group_event_trigger_",
        sl = "$posthog_sr_group_url_trigger_",
        Nl = "$sess_rec_flush_size",
        zl = "$sdk_debug_replay_event_trigger_status",
        bl = "$sdk_debug_replay_linked_flag_trigger_status",
        hl = "$sdk_debug_replay_matched_recording_trigger_groups",
        Ql = "$sdk_debug_replay_pending_trigger_conditions",
        Vf = "$sdk_debug_replay_remote_trigger_matching_config",
        Gf = "$sdk_debug_replay_trigger_groups_count",
        Ff = "$sdk_debug_replay_url_trigger_status",
        kf = "$sdk_debug_rrweb_attached",
        lf = "$sdk_debug_rrweb_start_attempted",
        ff = "$session_recording_start_reason",
        Kf = "disabled",
        yf = "sampled",
        If = "active",
        df = "buffering",
        Xf = "paused",
        Mf = "rrweb_error",
        Lf = "trigger_activated",
        jf = "trigger_pending",
        Rf = "trigger_disabled";

      function ef(VV, GV, FV, kV, iV, lV) {
        return 0 === GV ? Rf : (null == VV ? void 0 : VV.get_property(FV ? kV + FV : iV)) === lV ? Lf : jf
      }

      function gf(VV, GV, FV) {
        return GV.some((GV => {
          var kV;
          return "regex" === GV.matching && (null !== (kV = null == FV ? void 0 : FV.get(GV.url)) && void 0 !== kV ? kV : new RegExp(GV.url)).test(VV)
        }))
      }

      function Yf(VV) {
        return VV.includes("trigger_activated") ? Lf : VV.includes("trigger_pending") ? jf : Rf
      }

      function wf(VV) {
        const GV = new Set(VV);
        switch (GV.delete(Rf), GV.size) {
          case 0:
            return Rf;
          case 1:
            return Array.from(GV)[0];
          default:
            return jf
        }
      }
      var of = class {
        constructor(VV) {
          this.q = VV
        }
        triggerStatus(VV) {
          return Yf(this.q.map((GV => GV.triggerStatus(VV))))
        }
        triggerStatusNoSideEffects(VV) {
          return Yf(this.q.map((GV => GV.triggerStatusNoSideEffects(VV))))
        }
        stop() {
          this.q.forEach((VV => VV.stop()))
        }
      }, Of = class {
        constructor(VV) {
          this.q = VV
        }
        triggerStatus(VV) {
          return wf(this.q.map((GV => GV.triggerStatus(VV))))
        }
        triggerStatusNoSideEffects(VV) {
          return wf(this.q.map((GV => GV.triggerStatusNoSideEffects(VV))))
        }
        stop() {
          this.q.forEach((VV => VV.stop()))
        }
      }, tf = class {
        triggerStatus() {
          return this.triggerStatusNoSideEffects()
        }
        triggerStatusNoSideEffects() {
          return Lf
        }
        stop() {}
      };
      const qf = VV => "sessionRecording" in VV;
      var Af = class {
          constructor(VV, GV) {
            this._instance = VV, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = GV
          }
          onConfig(VV) {
            var GV, FV;
            this.j = (qf(VV) ? Xi(VV.sessionRecording) ? null === (GV = VV.sessionRecording) || void 0 === GV ? void 0 : GV.urlTriggers : [] : null == VV ? void 0 : VV.urlTriggers) || [], this.B = (qf(VV) ? Xi(VV.sessionRecording) ? null === (FV = VV.sessionRecording) || void 0 === FV ? void 0 : FV.urlBlocklist : [] : null == VV ? void 0 : VV.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const VV of this.j)
              if ("regex" === VV.matching && !this.H.has(VV.url)) try {
                this.H.set(VV.url, new RegExp(VV.url))
              } catch (GV) {
                Ci.error("Invalid URL trigger regex pattern:", VV.url, GV)
              }
            for (const VV of this.B)
              if ("regex" === VV.matching && !this.U.has(VV.url)) try {
                this.U.set(VV.url, new RegExp(VV.url))
              } catch (GV) {
                Ci.error("Invalid URL blocklist regex pattern:", VV.url, GV)
              }
          }
          onRemoteConfig(VV) {
            this.onConfig(VV)
          }
          Z(VV) {
            return ef(this._instance, this.j.length, this.V, sl, Hl, VV)
          }
          triggerStatus(VV) {
            const GV = this.triggerStatusNoSideEffects(VV);
            return this._instance.register_for_session({
              [Ff]: GV
            }), GV
          }
          triggerStatusNoSideEffects(VV) {
            return this.Z(VV)
          }
          isCurrentUrlBlocked() {
            const VV = Pi(this._instance);
            if (!VV) return !1;
            try {
              return gf(VV, this.B, this.U)
            } catch (VV) {
              return !0
            }
          }
          checkUrlBlocklist(VV, GV) {
            const FV = Pi(this._instance);
            if (!FV) return;
            if (FV === this.W) return;
            this.W = FV;
            const kV = this.urlBlocked,
              iV = gf(FV, this.B, this.U);
            kV && iV || (iV && !kV ? VV() : !iV && kV && GV())
          }
          checkUrlTriggerConditions(VV, GV, FV, kV) {
            const iV = Pi(this._instance);
            if (!iV) return;
            if (iV === this.W) return;
            this.W = iV;
            const lV = this.urlBlocked,
              fV = gf(iV, this.B, this.U);
            fV && !lV ? VV() : !fV && lV && GV();
            const KV = this.Z(kV) === Lf,
              yV = gf(iV, this.j, this.H);
            !KV && yV && FV("url", iV)
          }
          stop() {
            this.W = ""
          }
        },
        Tf = class {
          constructor(VV) {
            this._instance = VV, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const VV = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [bl]: VV
            }), VV
          }
          triggerStatusNoSideEffects() {
            let VV = jf;
            return Ri(this.linkedFlag) && (VV = Rf), this.linkedFlagSeen && (VV = Lf), VV
          }
          onConfig(VV, GV) {
            var FV;
            if (this.linkedFlag = (qf(VV) ? Xi(VV.sessionRecording) ? null === (FV = VV.sessionRecording) || void 0 === FV ? void 0 : FV.linkedFlag : null : null == VV ? void 0 : VV.linkedFlag) || null, !Ri(this.linkedFlag) && !this.linkedFlagSeen) {
              const VV = Li(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                FV = Li(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((kV, iV) => {
                let lV = !1;
                if (Xi(iV) && VV in iV) {
                  const GV = iV[VV];
                  lV = gi(GV) ? !0 === GV : FV ? GV === FV : !!GV
                }
                const fV = lV && !this.linkedFlagSeen;
                this.linkedFlagSeen = lV, fV && GV(VV, FV)
              }))
            }
          }
          onRemoteConfig(VV, GV) {
            this.onConfig(VV, GV)
          }
          stop() {
            this.J()
          }
        },
        pf = class {
          constructor(VV, GV) {
            this._instance = VV, this.K = [], this.V = GV
          }
          onConfig(VV) {
            var GV;
            this.K = (qf(VV) ? Xi(VV.sessionRecording) ? null === (GV = VV.sessionRecording) || void 0 === GV ? void 0 : GV.eventTriggers : [] : null == VV ? void 0 : VV.eventTriggers) || []
          }
          onRemoteConfig(VV) {
            this.onConfig(VV)
          }
          X(VV) {
            return ef(this._instance, this.K.length, this.V, xl, nl, VV)
          }
          triggerStatus(VV) {
            const GV = this.triggerStatusNoSideEffects(VV);
            return this._instance.register_for_session({
              [zl]: GV
            }), GV
          }
          triggerStatusNoSideEffects(VV) {
            return this.X(VV)
          }
          checkEventTriggerConditions(VV, GV, FV) {
            if (0 === this.K.length) return;
            const kV = this.X(FV) === Lf,
              iV = this.K.includes(VV);
            !kV && iV && GV("event", VV)
          }
          stop() {}
        },
        af = class {
          constructor(VV, GV, FV) {
            if (this._instance = VV, this.group = GV, this.Y = new Af(VV, GV.id), this.tt = new pf(VV, GV.id), this.et = new Tf(VV), GV.conditions.events && GV.conditions.events.length > 0 || GV.conditions.urls && GV.conditions.urls.length > 0 || GV.conditions.flag) {
              const VV = (GV.conditions.events || []).map((VV => VV.name)),
                kV = {
                  urlTriggers: GV.conditions.urls || [],
                  eventTriggers: VV,
                  linkedFlag: GV.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(kV), this.tt.onConfig(kV), this.et.onConfig(kV, FV);
              const iV = [this.tt, this.Y, this.et];
              this.nt = "any" === GV.conditions.matchType ? new of(iV) : new Of(iV)
            } else this.nt = new tf
          }
          triggerStatus(VV) {
            return this.nt.triggerStatus(VV)
          }
          triggerStatusNoSideEffects(VV) {
            return this.nt.triggerStatusNoSideEffects(VV)
          }
          getPendingTriggerConditions(VV) {
            return "trigger_pending" !== this.triggerStatusNoSideEffects(VV) ? [] : [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(VV)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(VV)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((VV => {
              let {
                status: GV
              } = VV;
              return GV === jf
            })).map((VV => {
              let {
                label: GV
              } = VV;
              return GV
            }))
          }
          checkEventTriggerConditions(VV, GV, FV) {
            this.tt.checkEventTriggerConditions(VV, GV, FV)
          }
          checkUrlTriggerConditions(VV, GV, FV, kV) {
            this.Y.checkUrlTriggerConditions(VV, GV, FV, kV)
          }
          activateTrigger(VV, GV) {
            var FV;
            const kV = "url" === VV ? sl + this.group.id : xl + this.group.id;
            null === (FV = this._instance.persistence) || void 0 === FV || FV.register({
              [kV]: GV
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function Bf(VV) {
        if (VV.rrwebError) return Mf;
        if (!VV.receivedFlags) return df;
        if (!VV.isRecordingEnabled) return Kf;
        if (VV.urlTriggerMatching.urlBlocked) return Xf;
        const GV = !0 === VV.isSampled,
          FV = new of([VV.eventTriggerMatching, VV.urlTriggerMatching, VV.linkedFlagMatching]).triggerStatus(VV.sessionId);
        return GV ? yf : "trigger_activated" === FV ? If : "trigger_pending" === FV ? df : !1 === VV.isSampled ? Kf : If
      }

      function mf(VV) {
        if (VV.rrwebError) return Mf;
        if (!VV.receivedFlags) return df;
        if (!VV.isRecordingEnabled) return Kf;
        if (VV.urlTriggerMatching.urlBlocked) return Xf;
        const GV = new Of([VV.eventTriggerMatching, VV.urlTriggerMatching, VV.linkedFlagMatching]).triggerStatus(VV.sessionId),
          FV = GV !== Rf,
          kV = gi(VV.isSampled);
        return FV && "trigger_pending" === GV ? df : FV && "trigger_disabled" === GV || kV && !VV.isSampled ? Kf : !0 === VV.isSampled ? yf : If
      }

      function Df() {
        const VV = [];
        return function(GV, FV) {
          if (Xi(FV) || Ii(FV)) {
            for (; VV.length > 0 && VV[VV.length - 1] !== this;) VV.pop();
            return VV.includes(FV) ? "[Circular]" : (VV.push(FV), FV)
          }
          return FV
        }
      }

      function Cf(VV) {
        try {
          const GV = JSON.stringify(VV, Df());
          return GV ? new Blob([GV]).size : 0
        } catch (VV) {
          return -1
        }
      }

      function Uf(VV) {
        if (ji(VV)) return 4;
        if (Mi(VV)) return 0;
        switch (typeof VV) {
          case "string":
            return VV.length + 2;
          case "number":
            return String(VV).length;
          case "boolean":
            return VV ? 4 : 5;
          case "object": {
            if (Ii(VV)) {
              let GV = 2;
              for (let FV = 0; VV.length > FV; FV++) {
                FV > 0 && (GV += 1);
                const kV = VV[FV];
                GV += Mi(kV) || ji(kV) ? 4 : Uf(kV)
              }
              return GV
            }
            const GV = VV;
            let FV = 2,
              kV = !0;
            for (const VV in GV) {
              if (!{}.hasOwnProperty.call(GV, VV)) continue;
              const iV = GV[VV];
              Mi(iV) || (kV || (FV += 1), kV = !1, FV += VV.length + 3 + Uf(iV))
            }
            return FV
          }
          default:
            return 0
        }
      }

      function Jf(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (VV.size >= GV && VV.data.length > 1) {
          const GV = Math.floor(VV.data.length / 2),
            FV = VV.sizes.slice(0, GV),
            kV = VV.sizes.slice(GV);
          return [Jf({
            size: FV.reduce(((VV, GV) => VV + GV), 0),
            data: VV.data.slice(0, GV),
            sizes: FV,
            sessionId: VV.sessionId,
            windowId: VV.windowId
          }), Jf({
            size: kV.reduce(((VV, GV) => VV + GV), 0),
            data: VV.data.slice(GV),
            sizes: kV,
            sessionId: VV.sessionId,
            windowId: VV.windowId
          })].flatMap((VV => VV))
        }
        return [VV]
      }
      var Ef = Uint8Array,
        uf = Uint16Array,
        rf = Uint32Array,
        Zf = new Ef([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        Wf = new Ef([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        vf = new Ef([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        Sf = function(VV, GV) {
          for (var FV = new uf(31), kV = 0; 31 > kV; ++kV) FV[kV] = GV += 1 << VV[kV - 1];
          var iV = new rf(FV[30]);
          for (kV = 1; 30 > kV; ++kV)
            for (var lV = FV[kV]; FV[kV + 1] > lV; ++lV) iV[lV] = lV - FV[kV] << 5 | kV;
          return [FV, iV]
        },
        Pf = Sf(Zf, 2),
        Hf = Pf[1];
      Pf[0][28] = 258, Hf[258] = 28;
      for (var nf = Sf(Wf, 0)[1], xf = new uf(32768), sf = 0; 32768 > sf; ++sf) {
        var Nf = (43690 & sf) >>> 1 | (21845 & sf) << 1;
        xf[sf] = ((65280 & (Nf = (61680 & (Nf = (52428 & Nf) >>> 2 | (13107 & Nf) << 2)) >>> 4 | (3855 & Nf) << 4)) >>> 8 | (255 & Nf) << 8) >>> 1
      }
      var zf = function(VV, GV, FV) {
          for (var kV = VV.length, iV = 0, lV = new uf(GV); kV > iV; ++iV) ++lV[VV[iV] - 1];
          var fV, KV = new uf(GV);
          for (iV = 0; GV > iV; ++iV) KV[iV] = KV[iV - 1] + lV[iV - 1] << 1;
          if (FV) {
            fV = new uf(1 << GV);
            var yV = 15 - GV;
            for (iV = 0; kV > iV; ++iV)
              if (VV[iV])
                for (var IV = iV << 4 | VV[iV], dV = GV - VV[iV], XV = KV[VV[iV] - 1]++ << dV, MV = XV | (1 << dV) - 1; MV >= XV; ++XV) fV[xf[XV] >>> yV] = IV
          } else
            for (fV = new uf(kV), iV = 0; kV > iV; ++iV) fV[iV] = xf[KV[VV[iV] - 1]++] >>> 15 - VV[iV];
          return fV
        },
        bf = new Ef(288);
      for (sf = 0; 144 > sf; ++sf) bf[sf] = 8;
      for (sf = 144; 256 > sf; ++sf) bf[sf] = 9;
      for (sf = 256; 280 > sf; ++sf) bf[sf] = 7;
      for (sf = 280; 288 > sf; ++sf) bf[sf] = 8;
      var hf = new Ef(32);
      for (sf = 0; 32 > sf; ++sf) hf[sf] = 5;
      var Qf = zf(bf, 9, 0),
        VK = zf(hf, 5, 0),
        GK = function(VV) {
          return (VV / 8 | 0) + (7 & VV && 1)
        },
        FK = function(VV, GV, FV) {
          (null == GV || 0 > GV) && (GV = 0), (null == FV || FV > VV.length) && (FV = VV.length);
          var kV = new(VV instanceof uf ? uf : VV instanceof rf ? rf : Ef)(FV - GV);
          return kV.set(VV.subarray(GV, FV)), kV
        },
        kK = function(VV, GV, FV) {
          var kV = GV / 8 | 0;
          VV[kV] |= FV <<= 7 & GV, VV[kV + 1] |= FV >>> 8
        },
        iK = function(VV, GV, FV) {
          var kV = GV / 8 | 0;
          VV[kV] |= FV <<= 7 & GV, VV[kV + 1] |= FV >>> 8, VV[kV + 2] |= FV >>> 16
        },
        lK = function(VV, GV) {
          for (var FV = [], kV = 0; VV.length > kV; ++kV) VV[kV] && FV.push({
            s: kV,
            f: VV[kV]
          });
          var iV = FV.length,
            lV = FV.slice();
          if (!iV) return [new Ef(0), 0];
          if (1 == iV) {
            var fV = new Ef(FV[0].s + 1);
            return fV[FV[0].s] = 1, [fV, 1]
          }
          FV.sort((function(VV, GV) {
            return VV.f - GV.f
          })), FV.push({
            s: -1,
            f: 25001
          });
          var KV = FV[0],
            yV = FV[1],
            IV = 0,
            dV = 1,
            XV = 2;
          for (FV[0] = {
              s: -1,
              f: KV.f + yV.f,
              l: KV,
              r: yV
            }; dV != iV - 1;) KV = FV[FV[XV].f > FV[IV].f ? IV++ : XV++], yV = FV[IV != dV && FV[XV].f > FV[IV].f ? IV++ : XV++], FV[dV++] = {
            s: -1,
            f: KV.f + yV.f,
            l: KV,
            r: yV
          };
          var MV = lV[0].s;
          for (kV = 1; iV > kV; ++kV) lV[kV].s > MV && (MV = lV[kV].s);
          var LV = new uf(MV + 1),
            jV = fK(FV[dV - 1], LV, 0);
          if (jV > GV) {
            kV = 0;
            var RV = 0,
              eV = jV - GV,
              gV = 1 << eV;
            for (lV.sort((function(VV, GV) {
                return LV[GV.s] - LV[VV.s] || VV.f - GV.f
              })); iV > kV; ++kV) {
              var YV = lV[kV].s;
              if (GV >= LV[YV]) break;
              RV += gV - (1 << jV - LV[YV]), LV[YV] = GV
            }
            for (RV >>>= eV; RV > 0;) {
              var wV = lV[kV].s;
              GV > LV[wV] ? RV -= 1 << GV - LV[wV]++ - 1 : ++kV
            }
            for (; kV >= 0 && RV; --kV) {
              var oV = lV[kV].s;
              LV[oV] == GV && (--LV[oV], ++RV)
            }
            jV = GV
          }
          return [new Ef(LV), jV]
        },
        fK = function(VV, GV, FV) {
          return -1 == VV.s ? Math.max(fK(VV.l, GV, FV + 1), fK(VV.r, GV, FV + 1)) : GV[VV.s] = FV
        },
        KK = function(VV) {
          for (var GV = VV.length; GV && !VV[--GV];);
          for (var FV = new uf(++GV), kV = 0, iV = VV[0], lV = 1, fV = function(VV) {
              FV[kV++] = VV
            }, KV = 1; GV >= KV; ++KV)
            if (VV[KV] == iV && KV != GV) ++lV;
            else {
              if (!iV && lV > 2) {
                for (; lV > 138; lV -= 138) fV(32754);
                lV > 2 && (fV(lV > 10 ? lV - 11 << 5 | 28690 : lV - 3 << 5 | 12305), lV = 0)
              } else if (lV > 3) {
                for (fV(iV), --lV; lV > 6; lV -= 6) fV(8304);
                lV > 2 && (fV(lV - 3 << 5 | 8208), lV = 0)
              }
              for (; lV--;) fV(iV);
              lV = 1, iV = VV[KV]
            } return [FV.subarray(0, kV), GV]
        },
        yK = function(VV, GV) {
          for (var FV = 0, kV = 0; GV.length > kV; ++kV) FV += VV[kV] * GV[kV];
          return FV
        },
        IK = function(VV, GV, FV) {
          var kV = FV.length,
            iV = GK(GV + 2);
          VV[iV] = 255 & kV, VV[iV + 1] = kV >>> 8, VV[iV + 2] = 255 ^ VV[iV], VV[iV + 3] = 255 ^ VV[iV + 1];
          for (var lV = 0; kV > lV; ++lV) VV[iV + lV + 4] = FV[lV];
          return 8 * (iV + 4 + kV)
        },
        dK = function(VV, GV, FV, kV, iV, lV, fV, KV, yV, IV, dV) {
          kK(GV, dV++, FV), ++iV[256];
          for (var XV = lK(iV, 15), MV = XV[0], LV = XV[1], jV = lK(lV, 15), RV = jV[0], eV = jV[1], gV = KK(MV), YV = gV[0], wV = gV[1], oV = KK(RV), OV = oV[0], tV = oV[1], qV = new uf(19), AV = 0; YV.length > AV; ++AV) qV[31 & YV[AV]]++;
          for (AV = 0; OV.length > AV; ++AV) qV[31 & OV[AV]]++;
          for (var TV = lK(qV, 7), cV = TV[0], pV = TV[1], aV = 19; aV > 4 && !cV[vf[aV - 1]]; --aV);
          var BV, mV, DV, CV, UV = IV + 5 << 3,
            JV = yK(iV, bf) + yK(lV, hf) + fV,
            EV = yK(iV, MV) + yK(lV, RV) + fV + 14 + 3 * aV + yK(qV, cV) + (2 * qV[16] + 3 * qV[17] + 7 * qV[18]);
          if (JV >= UV && EV >= UV) return IK(GV, dV, VV.subarray(yV, yV + IV));
          if (kK(GV, dV, 1 + (JV > EV)), dV += 2, JV > EV) {
            BV = zf(MV, LV, 0), mV = MV, DV = zf(RV, eV, 0), CV = RV;
            var uV = zf(cV, pV, 0);
            for (kK(GV, dV, wV - 257), kK(GV, dV + 5, tV - 1), kK(GV, dV + 10, aV - 4), dV += 14, AV = 0; aV > AV; ++AV) kK(GV, dV + 3 * AV, cV[vf[AV]]);
            dV += 3 * aV;
            for (var rV = [YV, OV], ZV = 0; 2 > ZV; ++ZV) {
              var WV = rV[ZV];
              for (AV = 0; WV.length > AV; ++AV) kK(GV, dV, uV[vV = 31 & WV[AV]]), dV += cV[vV], vV > 15 && (kK(GV, dV, WV[AV] >>> 5 & 127), dV += WV[AV] >>> 12)
            }
          } else BV = Qf, mV = bf, DV = VK, CV = hf;
          for (AV = 0; KV > AV; ++AV)
            if (kV[AV] > 255) {
              var vV;
              iK(GV, dV, BV[257 + (vV = kV[AV] >>> 18 & 31)]), dV += mV[vV + 257], vV > 7 && (kK(GV, dV, kV[AV] >>> 23 & 31), dV += Zf[vV]);
              var SV = 31 & kV[AV];
              iK(GV, dV, DV[SV]), dV += CV[SV], SV > 3 && (iK(GV, dV, kV[AV] >>> 5 & 8191), dV += Wf[SV])
            } else iK(GV, dV, BV[kV[AV]]), dV += mV[kV[AV]];
          return iK(GV, dV, BV[256]), dV + mV[256]
        },
        XK = new rf([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        MK = (new Ef(0), function() {
          for (var VV = new rf(256), GV = 0; 256 > GV; ++GV) {
            for (var FV = GV, kV = 9; --kV;) FV = (1 & FV && 3988292384) ^ FV >>> 1;
            VV[GV] = FV
          }
          return VV
        }()),
        LK = function(VV, GV, FV) {
          for (; FV; ++GV) VV[GV] = FV, FV >>>= 8
        };

      function jK(VV, GV) {
        var FV = "";
        if (!GV && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(VV);
        for (var kV = 0; VV.length > kV;) {
          var iV = VV[kV++];
          128 > iV || GV ? FV += String.fromCharCode(iV) : 224 > iV ? FV += String.fromCharCode((31 & iV) << 6 | 63 & VV[kV++]) : 240 > iV ? FV += String.fromCharCode((15 & iV) << 12 | (63 & VV[kV++]) << 6 | 63 & VV[kV++]) : (iV = ((15 & iV) << 18 | (63 & VV[kV++]) << 12 | (63 & VV[kV++]) << 6 | 63 & VV[kV++]) - 65536, FV += String.fromCharCode(55296 | iV >> 10, 56320 | 1023 & iV))
        }
        return FV
      }
      var RK = class {
        constructor(VV) {
          let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var FV, kV, iV, lV;
          this._rrweb = VV, this.it = GV, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const VV = Date.now(),
              GV = VV - this.ot;
            GV > 0 ? (this.ct = Math.min(this.dt, this.ct + GV / 1e3 * this.ht), this.ot = VV) : this.ot = VV
          }, this.ft = VV => {
            if (!this.rt[VV]) {
              var GV, FV;
              this.rt[VV] = !0;
              const kV = this.vt(VV);
              null === (GV = (FV = this.it).onBlockedNode) || void 0 === GV || GV.call(FV, VV, kV)
            }
          }, this.yt = VV => {
            const GV = this.vt(VV);
            if ("svg" !== (null == GV ? void 0 : GV.nodeName) && GV instanceof Element) {
              const VV = GV.closest("svg");
              if (VV) return [this._rrweb.mirror.getId(VV), VV]
            }
            return [VV, GV]
          }, this.vt = VV => this._rrweb.mirror.QJ(VV), this.bt = VV => {
            var GV, FV, kV, iV, lV, fV, KV, yV;
            return (null !== (GV = null === (FV = VV.removes) || void 0 === FV ? void 0 : FV.length) && void 0 !== GV ? GV : 0) + (null !== (kV = null === (iV = VV.attributes) || void 0 === iV ? void 0 : iV.length) && void 0 !== kV ? kV : 0) + (null !== (lV = null === (fV = VV.texts) || void 0 === fV ? void 0 : fV.length) && void 0 !== lV ? lV : 0) + (null !== (KV = null === (yV = VV.adds) || void 0 === yV ? void 0 : yV.length) && void 0 !== KV ? KV : 0)
          }, this.throttleMutations = VV => {
            if (3 !== VV.type || 0 !== VV.data.source) return VV;
            const GV = VV.data,
              FV = this.bt(GV);
            if (GV.attributes) {
              const VV = GV.attributes.length;
              GV.attributes = GV.attributes.filter((VV => {
                const [GV] = this.yt(VV.id);
                return !this.wt.consumeRateLimit(GV) && VV
              }));
              const FV = VV - GV.attributes.length;
              var kV, iV;
              FV > 0 && (null === (kV = (iV = this.it).onDroppedAttributeMutations) || void 0 === kV || kV.call(iV, FV))
            }
            const lV = this.bt(GV);
            if (0 === lV && FV !== lV) return;
            if (this.kt) return VV;
            this.ut();
            const fV = Uf(VV);
            var KV, yV;
            return fV > this.ct ? (null === (KV = (yV = this.it).onDroppedOversizedMutation) || void 0 === KV || KV.call(yV, fV), void this._t()) : (this.ct -= fV, VV)
          }, this._t = () => {
            if (this.St) return;
            const VV = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var VV, GV;
              this.St = void 0, this.st = Date.now(), null === (VV = (GV = this.it).requestFullSnapshot) || void 0 === VV || VV.call(GV)
            }), VV)
          }, this.wt = new oi({
            bucketSize: null !== (FV = this.it.bucketSize) && void 0 !== FV ? FV : 100,
            refillRate: null !== (kV = this.it.refillRate) && void 0 !== kV ? kV : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: Ci
          }), this.dt = null !== (iV = this.it.bytesBucketSize) && void 0 !== iV ? iV : 0, this.ht = null !== (lV = this.it.bytesRefillRate) && void 0 !== lV ? lV : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const fV = this.it.resyncIntervalMs;
          this.xt = ei(fV) && Number.isFinite(fV) && fV > 0 ? fV : 3e5
        }
        reset() {
          this.rt = {}, this.St && (clearTimeout(this.St), this.St = void 0), this.st = Date.now()
        }
        stop() {
          this.wt.stop(), this.reset(), this.ct = this.dt, this.ot = Date.now(), this.st = -1 / 0
        }
      };
      Math.trunc || (Math.trunc = function(VV) {
        return 0 > VV ? Math.ceil(VV) : Math.floor(VV)
      }), Number.isInteger || (Number.isInteger = function(VV) {
        return ei(VV) && isFinite(VV) && Math.floor(VV) === VV
      }), Vi && !Mi(Vi.crypto) && crypto;
      let eK = null;
      const gK = {
        At() {
          if (!ji(eK)) return eK;
          if (eK = !0, Mi(Vi)) eK = !1;
          else try {
            const VV = "__support__";
            gK.$t(VV, "xyz"), '"xyz"' !== gK.Ot(VV) && (eK = !1), gK.Pt(VV)
          } catch (VV) {
            eK = !1
          }
          return eK
        },
        Lt(VV) {
          Ci.error("sessionStorage error: ", VV)
        },
        Ot(VV) {
          try {
            return null == Vi ? void 0 : Vi.sessionStorage.getItem(VV)
          } catch (VV) {
            gK.Lt(VV)
          }
          return null
        },
        Dt(VV) {
          try {
            return JSON.parse(gK.Ot(VV)) || null
          } catch (VV) {}
          return null
        },
        $t(VV, GV) {
          try {
            return null == Vi || Vi.sessionStorage.setItem(VV, JSON.stringify(GV)), !0
          } catch (VV) {
            gK.Lt(VV)
          }
          return !1
        },
        Pt(VV) {
          try {
            null == Vi || Vi.sessionStorage.removeItem(VV)
          } catch (VV) {
            gK.Lt(VV)
          }
        }
      };
      mi.DEBUG = !1, mi.LIB_VERSION = "1.438.7", mi.LIB_NAME = "web";
      var YK = mi,
        wK = class {
          constructor(VV) {
            if (!VV.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = VV.get_property.bind(VV), this.Nt = VV.persistence.set_property.bind(VV.persistence)
          }
          trackSize(VV, GV) {
            this.Nt(Nl, {
              sessionId: VV,
              size: this.currentTrackedSize(VV) + GV
            })
          }
          currentTrackedSize(VV) {
            const GV = this.Ft(Nl);
            return Xi(FV = GV) && Li(FV.sessionId) && ei(FV.size) && GV.sessionId === VV ? GV.size : 0;
            var FV
          }
        };

      function oK(VV, GV) {
        return function(VV) {
          let GV = 0;
          for (let FV = 0; VV.length > FV; FV++) GV = (GV << 5) - GV + VV.charCodeAt(FV), GV |= 0;
          return Math.abs(GV)
        }(VV) % 100 < wi(100 * GV, 0, 100, Ci)
      }
      const OK = (VV, GV) => {
          if (!(VV => {
              try {
                new RegExp(VV)
              } catch (VV) {
                return !1
              }
              return !0
            })(GV)) return !1;
          try {
            return new RegExp(GV).test(VV)
          } catch (VV) {
            return !1
          }
        },
        tK = VV => VV.toLowerCase(),
        qK = {
          exact: (VV, GV) => GV.some((GV => VV.some((VV => GV === VV)))),
          is_not: (VV, GV) => GV.every((GV => VV.every((VV => GV !== VV)))),
          regex: (VV, GV) => GV.some((GV => VV.some((VV => OK(GV, VV))))),
          not_regex: (VV, GV) => GV.every((GV => VV.every((VV => !OK(GV, VV))))),
          icontains: (VV, GV) => GV.map(tK).some((GV => VV.map(tK).some((VV => GV.includes(VV))))),
          not_icontains: (VV, GV) => GV.map(tK).every((GV => VV.map(tK).every((VV => !GV.includes(VV))))),
          gt: (VV, GV) => GV.some((GV => {
            const FV = parseFloat(GV);
            return !isNaN(FV) && VV.some((VV => FV > parseFloat(VV)))
          })),
          lt: (VV, GV) => GV.some((GV => {
            const FV = parseFloat(GV);
            return !isNaN(FV) && VV.some((VV => FV < parseFloat(VV)))
          }))
        },
        AK = new Set(["is_not", "not_icontains", "not_regex"]);

      function TK(VV, GV, FV) {
        return !VV || 0 === VV.length || VV.every((VV => {
          const kV = "person" === VV.type ? FV : GV,
            iV = null == kV ? void 0 : kV[VV.key],
            lV = VV.operator || "exact";
          if (Mi(iV) || ji(iV)) return AK.has(lV);
          const fV = qK[lV];
          return !!fV && !Mi(VV.value) && !ji(VV.value) && fV(Ii(VV.value) ? VV.value.map(String) : [String(VV.value)], Ii(iV) ? iV.map(String) : [String(iV)])
        }))
      }
      const cK = Ui("[SessionRecording]");

      function pK(VV, GV) {
        return GV ? VV : "!" + VV
      }

      function aK(VV, GV) {
        return VV === GV || VV !== "!" + GV && null
      }
      var BK = class {
          constructor(VV, GV, FV, kV, iV, lV, fV) {
            this._instance = VV, this.Y = GV, this.tt = FV, this.et = kV, this.qt = iV, this.jt = lV, this.Bt = fV, this.zt = null, this.Ht = mf
          }
          onRemoteConfig(VV) {
            this.zt = ei(VV.sampleRate) ? VV.sampleRate : null, "any" === VV.triggerMatchType ? (this.Ut = new of([this.tt, this.Y]), this.Ht = Bf) : (this.Ut = new Of([this.tt, this.Y]), this.Ht = mf), this._instance.register_for_session({
              [Vf]: VV.triggerMatchType
            }), this.Y.onConfig(VV), this.tt.onConfig(VV), this.et.onConfig(VV, ((VV, GV) => {
              this.qt("linked_flag_matched", {
                flag: VV,
                variant: GV
              }), this.Bt()
            }))
          }
          getStatus(VV) {
            return this.Ht({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: VV.isSampled,
              rrwebError: VV.rrwebError,
              urlTriggerMatching: VV.urlTriggerMatching,
              eventTriggerMatching: VV.eventTriggerMatching,
              linkedFlagMatching: VV.linkedFlagMatching,
              sessionId: VV.sessionId
            })
          }
          getMinimumDuration(VV) {
            const GV = this._instance.get_property("$session_recording_remote_config"),
              FV = null == GV ? void 0 : GV.minimumDurationMilliseconds;
            return ei(FV) ? FV : null
          }
          checkUrlTriggers(VV, GV, FV, kV) {
            this.Y.checkUrlTriggerConditions(GV, FV, kV, VV)
          }
          setupEventTriggerListeners(VV, GV, FV) {
            if (0 !== this.tt.K.length && Ri(this.Wt)) return this.Wt = VV((VV => {
              try {
                this.tt.checkEventTriggerConditions(VV.event, FV, GV)
              } catch (VV) {
                cK.error("Could not activate event trigger", VV)
              }
            })), this.Wt
          }
          makeSamplingDecisions(VV) {
            var GV;
            const FV = this.zt;
            var kV, iV;
            if (!ei(FV)) return null === (kV = this._instance.persistence) || void 0 === kV || kV.unregister("$session_is_sampled"), void(null === (iV = this._instance.persistence) || void 0 === iV || iV.unregister("$replay_sample_rate"));
            const lV = this._instance.get_property(Pl),
              fV = this._instance.get_property("$replay_sample_rate"),
              KV = aK(lV, VV),
              yV = ei(fV) && fV !== FV,
              IV = Mi(fV) && lV === VV,
              dV = yV || IV || !gi(KV),
              XV = dV ? oK(VV, FV) : KV;
            dV && (XV ? this.qt("sampled") : cK.warn(`Sample rate (${FV}) has determined that this sessionId (${VV}) will not be sent to the server.`)), null === (GV = this._instance.persistence) || void 0 === GV || GV.register({
              $session_is_sampled: pK(VV, XV),
              $replay_sample_rate: ji(fV) && lV === VV ? null : FV
            })
          }
          ensureSamplingDecision(VV) {
            if (!ei(this.zt)) return;
            const GV = this._instance.get_property(Pl);
            gi(aK(GV, VV)) || this.makeSamplingDecisions(VV)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var VV, GV, FV, kV, iV;
            null === (VV = this._instance.persistence) || void 0 === VV || VV.unregister("$session_recording_event_trigger_activated_session"), null === (GV = this._instance.persistence) || void 0 === GV || GV.unregister("$session_recording_url_trigger_activated_session"), null === (FV = this._instance.persistence) || void 0 === FV || FV.unregister("$session_is_sampled"), null === (kV = this._instance.persistence) || void 0 === kV || kV.unregister("$replay_sample_rate"), null === (iV = this._instance.persistence) || void 0 === iV || iV.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(VV) {}
          hasPendingTriggers(VV) {
            var GV;
            return (null === (GV = this.Ut) || void 0 === GV ? void 0 : GV.triggerStatus(VV)) === jf
          }
          getPendingTriggerConditions(VV) {
            return [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(VV)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(VV)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((VV => {
              let {
                status: GV
              } = VV;
              return GV === jf
            })).map((VV => {
              let {
                label: GV
              } = VV;
              return GV
            }))
          }
          stop() {
            var VV;
            null === (VV = this.Wt) || void 0 === VV || VV.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        mK = class {
          constructor(VV, GV, FV, kV, iV) {
            this._instance = VV, this.Y = GV, this.qt = FV, this.Vt = kV, this.Bt = iV, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(VV) {
            VV.triggerGroups && 0 !== VV.triggerGroups.length ? (this.Jt(VV.triggerGroups), this._instance.register_for_session({
              [Vf]: "v2_trigger_groups",
              [Gf]: VV.triggerGroups.length
            }), this.Y.onConfig(VV)) : cK.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(VV) {
            return function(VV) {
              if (VV.rrwebError) return Mf;
              if (!VV.receivedFlags) return df;
              if (!VV.isRecordingEnabled) return Kf;
              if (VV.urlTriggerMatching.urlBlocked) return Xf;
              const GV = VV.triggerGroupMatchers,
                FV = VV.triggerGroupSamplingResults;
              if (0 === GV.length) return Kf;
              let kV = !1,
                iV = !1;
              for (const lV of GV) {
                const GV = lV.triggerStatus(VV.sessionId);
                if ("trigger_activated" === GV) {
                  const VV = lV.group.id,
                    GV = FV.get(VV);
                  Mi(GV) ? Ci.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: VV
                  }) : !0 === GV && (iV = !0)
                } else "trigger_pending" === GV && (kV = !0)
              }
              return iV ? yf : kV ? df : Kf
            }({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: VV.isSampled,
              rrwebError: VV.rrwebError,
              urlTriggerMatching: VV.urlTriggerMatching,
              eventTriggerMatching: VV.eventTriggerMatching,
              linkedFlagMatching: VV.linkedFlagMatching,
              sessionId: VV.sessionId,
              triggerGroupMatchers: this.Gt,
              triggerGroupSamplingResults: this.Qt,
              minimumDuration: this.getMinimumDuration(VV.sessionId)
            })
          }
          getMinimumDuration(VV) {
            let GV = null;
            for (const FV of this.Gt)
              if ("trigger_activated" === FV.triggerStatus(VV)) {
                const VV = FV.group.minDurationMs;
                ei(VV) && (ji(GV) || GV > VV) && (GV = VV)
              } return GV
          }
          checkUrlTriggers(VV, GV, FV, kV) {
            this.Y.checkUrlBlocklist(GV, FV);
            for (const iV of this.Gt) iV.checkUrlTriggerConditions(GV, FV, (GV => {
              this.Kt(iV, void 0) && (iV.activateTrigger(GV, VV), this.updateActiveTriggers(VV), this.Bt(GV))
            }), VV)
          }
          setupEventTriggerListeners(VV, GV, FV) {
            return this.Wt = VV((VV => {
              var FV;
              if (this.Zt) return cK.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (FV = this.Wt) || void 0 === FV || FV.call(this), void(this.Wt = void 0);
              try {
                for (const FV of this.Gt) FV.checkEventTriggerConditions(VV.event, (kV => {
                  if (!this.Kt(FV, VV.properties)) return;
                  const iV = (FV.group.conditions.events || []).filter((GV => GV.name === VV.event)),
                    lV = this._instance.get_property(Hi);
                  iV.some((GV => !GV.properties || 0 === GV.properties.length || TK(GV.properties, VV.properties, lV))) && (FV.activateTrigger(kV, GV), this.updateActiveTriggers(GV), this.Bt(kV))
                }), GV)
              } catch (VV) {
                cK.error("Could not activate event trigger for trigger groups", VV)
              }
            })), this.Wt
          }
          makeSamplingDecisions(VV) {
            for (const FV of this.Gt) {
              var GV;
              const kV = FV.group,
                iV = kV.id,
                lV = kV.sampleRate,
                fV = "$posthog_sr_group_sampling_" + iV,
                KV = this._instance.get_property(fV);
              let yV = null,
                IV = !1,
                dV = !1,
                XV = !1;
              if (Xi(KV)) {
                const GV = KV.sessionId,
                  FV = KV.sampleRate,
                  kV = KV.sampled;
                IV = "string" == typeof GV && GV !== VV, dV = ei(FV) && FV !== lV, yV = GV === VV && ei(FV) && FV === lV && gi(kV) ? kV : null
              } else yV = KV === VV || null, IV = "string" == typeof KV && KV !== VV, XV = KV === VV;
              const MV = IV || dV || XV || !gi(yV),
                LV = MV ? oK(VV + iV, lV) : yV;
              MV && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: iV,
                group_name: kV.name,
                sampleRate: lV,
                isSampled: LV
              }), this.Qt.set(iV, LV), null === (GV = this._instance.persistence) || void 0 === GV || GV.register({
                [fV]: {
                  sessionId: VV,
                  sampleRate: lV,
                  sampled: LV
                }
              })
            }
            this.updateActiveTriggers(VV)
          }
          ensureSamplingDecision(VV) {}
          onFlushComplete() {
            this.Zt = !0
          }
          clearConditionalRecordingPersistence() {
            var VV, GV, FV;
            null === (VV = this._instance.persistence) || void 0 === VV || VV.unregister("$session_is_sampled"), null === (GV = this._instance.persistence) || void 0 === GV || GV.unregister("$replay_sample_rate"), null === (FV = this._instance.persistence) || void 0 === FV || FV.unregister("$session_past_minimum_duration");
            for (const fV of this.Gt) {
              var kV, iV, lV;
              const VV = fV.group.id;
              null === (kV = this._instance.persistence) || void 0 === kV || kV.unregister("$posthog_sr_group_event_trigger_" + VV), null === (iV = this._instance.persistence) || void 0 === iV || iV.unregister("$posthog_sr_group_url_trigger_" + VV), null === (lV = this._instance.persistence) || void 0 === lV || lV.unregister("$posthog_sr_group_sampling_" + VV)
            }
          }
          updateActiveTriggers(VV) {
            const GV = [];
            for (const FV of this.Gt) {
              const kV = FV.group,
                iV = kV.id,
                lV = "trigger_activated" === FV.triggerStatus(VV),
                fV = !0 === this.Qt.get(iV);
              lV && GV.push({
                id: iV,
                name: kV.name,
                matched: !0,
                sampled: fV
              })
            }
            this._instance.register_for_session({
              [hl]: GV
            })
          }
          hasPendingTriggers(VV) {
            for (const GV of this.Gt)
              if ("trigger_pending" === GV.triggerStatus(VV)) return !0;
            return !1
          }
          getPendingTriggerConditions(VV) {
            return this.Gt.flatMap((GV => "trigger_pending" !== GV.triggerStatusNoSideEffects(VV) ? [] : GV.getPendingTriggerConditions(VV).map((VV => `trigger group "${GV.group.name}": ${VV}`))))
          }
          stop() {
            var VV;
            null === (VV = this.Wt) || void 0 === VV || VV.call(this), this.Wt = void 0, this.Gt.forEach((VV => VV.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(VV, GV) {
            const FV = VV.group.conditions.properties;
            return !FV || 0 === FV.length || TK(FV, GV, this._instance.get_property(Hi))
          }
          Jt(VV) {
            this.Gt.forEach((VV => VV.stop())), this.Gt = [], this.Qt.clear();
            for (const GV of VV) {
              const VV = new af(this._instance, GV, ((VV, FV) => {
                this.qt("linked_flag_matched", {
                  flag: VV,
                  variant: FV,
                  group_id: GV.id,
                  group_name: GV.name
                }), this.Bt()
              }));
              this.Gt.push(VV)
            }
          }
        };
      const DK = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        CK = 1e5,
        UK = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        JK = [],
        EK = () => !1,
        uK = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        rK = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        ZK = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        WK = "Accommodation AdministrativeArea Country Place State".split(" "),
        vK = {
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
            potentialAction: rK,
            publisher: ZK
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
            item: JK
          },
          Offer: {
            seller: ZK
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
            manufacturer: ZK,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: ZK,
            areaServed: WK,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: JK
          }
        },
        SK = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), vK.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), vK.Event],
          [ZK, vK.Organization],
          [WK, vK.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), vK.Product]
        ];

      function PK(VV, GV) {
        return Ki.call(VV, GV) ? VV[GV] : void 0
      }

      function HK(VV) {
        const GV = typeof VV;
        return ji(VV) || "string" === GV || "number" === GV || "boolean" === GV
      }

      function nK(VV, GV) {
        return GV && function(VV) {
          return Li(VV) && /^(https?:\/\/|\/|\.\.?\/)/i.test(VV.trim())
        }(VV) ? GV(VV.trim()) || void 0 : VV
      }

      function xK(VV, GV) {
        return Ii(VV) && VV.every(HK) ? VV.map((VV => nK(VV, GV))).filter((VV => !Mi(VV))) : HK(VV) ? nK(VV, GV) : void 0
      }

      function sK(VV, GV) {
        if ("string" != typeof VV) return;
        const FV = VV.trim(),
          kV = FV.indexOf("#"),
          iV = 0 > kV ? FV : FV.slice(kV + 1);
        if (iV && !(0 > kV && (/^[a-z][a-z\d+.-]*:/i.test(FV) || FV.includes("/") || FV.includes("?")))) try {
          return GV(iV) ? iV : void 0
        } catch (VV) {
          return
        }
      }

      function NK(VV) {
        if (Ki.call(vK, VV)) return vK[VV];
        for (const [GV, FV] of SK)
          if (GV.includes(VV)) return FV
      }

      function zK(VV, GV, FV) {
        Object.defineProperty(VV, GV, {
          configurable: !0,
          enumerable: !0,
          value: FV,
          writable: !0
        })
      }

      function bK(VV, GV, FV, kV) {
        if (Ii(VV)) {
          const iV = VV.map((VV => bK(VV, GV, FV, kV))).filter((VV => !Mi(VV)));
          return iV.length ? iV : void 0
        }
        return hK(VV, GV, FV, kV) || void 0
      }

      function hK(VV, GV, FV, kV) {
        if (!Xi(VV) || ! function(VV) {
            return VV.remainingNodes ? (VV.remainingNodes--, !0) : (VV.exceeded = !0, !1)
          }(FV)) return null;
        const iV = PK(VV, "@type"),
          lV = function(VV) {
            const GV = new Set,
              FV = "string" == typeof VV ? [VV] : Ii(VV) ? VV : [],
              kV = [];
            for (const iV of FV) {
              if ("string" != typeof iV) continue;
              const VV = iV.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= VV.length && UK.test(VV) && !GV.has(VV) && (GV.add(VV), kV.push(VV), 20 === kV.length)) break
            }
            return kV
          }(iV),
          fV = lV.filter((VV => !!NK(VV) && (!kV || !kV.length || kV.includes(VV)))),
          KV = {};
        for (const IV of uK) {
          const kV = "@type" === IV ? lV.length ? "string" == typeof iV ? lV[0] : lV : void 0 : "@id" === IV ? sK(PK(VV, IV), GV) : xK(PK(VV, IV), FV.maskUrl);
          Mi(kV) || zK(KV, IV, kV)
        }
        for (const IV of fV) {
          const kV = NK(IV);
          for (const iV of Object.keys(kV)) {
            const lV = PK(VV, iV),
              fV = kV[iV];
            if (!0 === fV) {
              const VV = xK(lV, FV.maskUrl);
              Mi(VV) || zK(KV, iV, VV)
            } else {
              const VV = bK(lV, GV, FV, fV);
              Mi(VV) || zK(KV, iV, VV)
            }
          }
        }
        const yV = bK(PK(VV, "@graph"), GV, FV);
        return Mi(yV) || zK(KV, "@graph", yV), Object.keys(KV).length ? KV : null
      }

      function QK(VV, GV, FV) {
        if (!Xi(VV)) return null;
        const iV = PK(VV, "@context");
        if ("string" != typeof iV || !/^https?:\/\/schema\.org\/?$/.test(iV)) return null;
        const lV = hK(VV, GV, FV);
        return lV ? kV({
          "@context": "https://schema.org"
        }, lV) : null
      }

      function Vy(VV) {
        var GV;
        return "SCRIPT" === VV.nodeName && "application/ld+json" === (null === (GV = VV.getAttribute("type")) || void 0 === GV ? void 0 : GV.trim().toLowerCase())
      }

      function Gy(VV, GV, FV) {
        if ("string" == typeof GV ? VV.classList.contains(GV) : GV && Array.from(VV.classList).some((VV => (GV.lastIndex = 0, GV.test(VV))))) return !0;
        try {
          return !!FV && VV.matches(FV)
        } catch (VV) {
          return !1
        }
      }

      function Fy(VV, GV, FV) {
        for (let kV = VV; kV;) {
          if (Gy(kV, GV, FV)) return !0;
          const VV = kV.parentNode;
          kV = kV.parentElement || (VV && VV.nodeType === VV.DOCUMENT_FRAGMENT_NODE ? VV.host : null)
        }
        return !1
      }

      function ky(VV) {
        return Vy(VV) ? [VV] : VV.nodeType !== VV.ELEMENT_NODE ? [] : Array.from(VV.querySelectorAll("script")).filter(Vy)
      }

      function iy(VV) {
        return Xi(VV) ? VV.network_timing : VV
      }
      const ly = Ui("[SessionRecording]"),
        fy = [1, 2, 3, 4, 5, 6, 7, 12],
        Ky = VV => ({
          rrwebMethod: VV,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function yy() {
        var VV;
        return null == li || null === (VV = li.__PosthogExtensions__) || void 0 === VV ? void 0 : VV.rrweb
      }

      function Iy() {
        var VV;
        return null === (VV = yy()) || void 0 === VV ? void 0 : VV.record
      }

      function dy(VV) {
        try {
          return JSON.stringify(VV)
        } catch (GV) {
          if (GV instanceof RangeError) throw GV;
          return JSON.stringify(VV, Df())
        }
      }

      function Xy(VV) {
        return jK(function(VV, GV) {
          void 0 === GV && (GV = {});
          var FV = function() {
              var VV = 4294967295;
              return {
                p(GV) {
                  for (var FV = VV, kV = 0; GV.length > kV; ++kV) FV = MK[255 & FV ^ GV[kV]] ^ FV >>> 8;
                  VV = FV
                },
                d: () => 4294967295 ^ VV
              }
            }(),
            kV = VV.length;
          FV.p(VV);
          var iV, lV, fV, KV, yV = (KV = 10 + ((iV = GV).filename && iV.filename.length + 1 || 0), function(VV, GV, FV, kV, iV, lV) {
              var fV = VV.length,
                KV = new Ef(kV + fV + 5 * (1 + Math.floor(fV / 7e3)) + 8),
                yV = KV.subarray(kV, KV.length - 8),
                IV = 0;
              if (!GV || 8 > fV)
                for (var dV = 0; fV >= dV; dV += 65535) {
                  var XV = dV + 65535;
                  fV > XV ? IV = IK(yV, IV, VV.subarray(dV, XV)) : (yV[dV] = lV, IV = IK(yV, IV, VV.subarray(dV, fV)))
                } else {
                  for (var MV = XK[GV - 1], LV = MV >>> 13, jV = 8191 & MV, RV = (1 << FV) - 1, eV = new uf(32768), gV = new uf(RV + 1), YV = Math.ceil(FV / 3), wV = 2 * YV, oV = function(GV) {
                      return (VV[GV] ^ VV[GV + 1] << YV ^ VV[GV + 2] << wV) & RV
                    }, OV = new rf(25e3), tV = new uf(288), qV = new uf(32), AV = 0, TV = 0, cV = (dV = 0, 0), pV = 0, aV = 0; fV > dV; ++dV) {
                    var BV = oV(dV),
                      mV = 32767 & dV,
                      DV = gV[BV];
                    if (eV[mV] = DV, gV[BV] = mV, dV >= pV) {
                      var CV = fV - dV;
                      if ((AV > 7e3 || cV > 24576) && CV > 423) {
                        IV = dK(VV, yV, 0, OV, tV, qV, TV, cV, aV, dV - aV, IV), cV = AV = TV = 0, aV = dV;
                        for (var UV = 0; 286 > UV; ++UV) tV[UV] = 0;
                        for (UV = 0; 30 > UV; ++UV) qV[UV] = 0
                      }
                      var JV = 2,
                        EV = 0,
                        uV = jV,
                        rV = mV - DV & 32767;
                      if (CV > 2 && BV == oV(dV - rV))
                        for (var ZV = Math.min(LV, CV) - 1, WV = Math.min(32767, dV), vV = Math.min(258, CV); WV >= rV && --uV && mV != DV;) {
                          if (VV[dV + JV] == VV[dV + JV - rV]) {
                            for (var SV = 0; vV > SV && VV[dV + SV] == VV[dV + SV - rV]; ++SV);
                            if (SV > JV) {
                              if (JV = SV, EV = rV, SV > ZV) break;
                              var PV = Math.min(rV, SV - 2),
                                HV = 0;
                              for (UV = 0; PV > UV; ++UV) {
                                var nV = dV - rV + UV + 32768 & 32767,
                                  xV = nV - eV[nV] + 32768 & 32767;
                                xV > HV && (HV = xV, DV = nV)
                              }
                            }
                          }
                          rV += (mV = DV) - (DV = eV[mV]) + 32768 & 32767
                        }
                      if (EV) {
                        OV[cV++] = 268435456 | Hf[JV] << 18 | nf[EV];
                        var sV = 31 & Hf[JV],
                          NV = 31 & nf[EV];
                        TV += Zf[sV] + Wf[NV], ++tV[257 + sV], ++qV[NV], pV = dV + JV, ++AV
                      } else OV[cV++] = VV[dV], ++tV[VV[dV]]
                    }
                  }
                  IV = dK(VV, yV, lV, OV, tV, qV, TV, cV, aV, dV - aV, IV)
                }
              return FK(KV, 0, kV + GK(IV) + 8)
            }(lV = VV, null == (fV = GV).level ? 6 : fV.level, null == fV.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(lV.length)))) : 12 + fV.mem, KV, 0, !0)),
            IV = yV.length;
          return function(VV, GV) {
            var FV = GV.filename;
            if (VV[0] = 31, VV[1] = 139, VV[2] = 8, VV[8] = 2 > GV.level ? 4 : 9 == GV.level ? 2 : 0, VV[9] = 3, 0 != GV.mtime && LK(VV, 4, Math.floor(new Date(GV.mtime || Date.now()) / 1e3)), FV) {
              VV[3] = 8;
              for (var kV = 0; FV.length >= kV; ++kV) VV[kV + 10] = FV.charCodeAt(kV)
            }
          }(yV, GV), LK(yV, IV - 8, FV.d()), LK(yV, IV - 4, kV), yV
        }(function(VV) {
          var GV = VV.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(VV);
          for (var FV = new Ef(VV.length + (VV.length >>> 1)), kV = 0, iV = function(VV) {
              FV[kV++] = VV
            }, lV = 0; GV > lV; ++lV) {
            if (kV + 5 > FV.length) {
              var fV = new Ef(kV + 8 + (GV - lV << 1));
              fV.set(FV), FV = fV
            }
            var KV = VV.charCodeAt(lV);
            128 > KV ? iV(KV) : 2048 > KV ? (iV(192 | KV >>> 6), iV(128 | 63 & KV)) : KV > 55295 && 57344 > KV ? (iV(240 | (KV = 65536 + (1047552 & KV) | 1023 & VV.charCodeAt(++lV)) >>> 18), iV(128 | KV >>> 12 & 63), iV(128 | KV >>> 6 & 63), iV(128 | 63 & KV)) : (iV(224 | KV >>> 12), iV(128 | KV >>> 6 & 63), iV(128 | 63 & KV))
          }
          return FK(FV, 0, kV)
        }(dy(VV))), !0)
      }

      function My(VV) {
        return Ly.apply(this, arguments)
      }

      function Ly() {
        return Ly = lV((function*(VV) {
          const GV = yield function(VV) {
            return ai.apply(this, arguments)
          }(dy(VV), YK.DEBUG, {
            rethrow: !0
          });
          return jK(new Uint8Array(yield GV.arrayBuffer()), !0)
        })), Ly.apply(this, arguments)
      }
      let jy, Ry;
      const ey = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let gy = !1;

      function Yy(VV) {
        var GV;
        return Ii(VV) && 0 === VV.length ? (jy = null !== (GV = jy) && void 0 !== GV ? GV : Xy([]), jy) : Xy(VV)
      }

      function wy(VV) {
        return oy.apply(this, arguments)
      }

      function oy() {
        return (oy = lV((function*(VV) {
          var GV;
          return Ii(VV) && 0 === VV.length ? jy || (Ry = null !== (GV = Ry) && void 0 !== GV ? GV : My([]).then((VV => (jy = VV, VV))).catch((VV => {
            throw jy = void 0, Ry = void 0, VV
          })), Ry) : My(VV)
        }))).apply(this, arguments)
      }

      function Oy(VV) {
        return ey && !gy && function(VV) {
          return 2 === VV.type || 3 === VV.type && (0 === VV.data.source || 8 === VV.data.source)
        }(VV)
      }

      function ty(VV) {
        return {
          event: VV,
          size: Uf(VV)
        }
      }

      function qy(VV, GV) {
        return kV(kV({}, VV), {}, {
          data: GV,
          cv: "2024-10"
        })
      }

      function Ay(VV, GV) {
        return kV(kV({}, VV), {}, {
          cv: "2024-10",
          data: kV(kV({}, VV.data), GV)
        })
      }

      function Ty(VV) {
        try {
          if (2 === VV.type) return ty(qy(VV, Xy(VV.data)));
          if (3 === VV.type && 0 === VV.data.source) return ty(Ay(VV, {
            texts: Yy(VV.data.texts),
            attributes: Yy(VV.data.attributes),
            removes: Yy(VV.data.removes),
            adds: Yy(VV.data.adds)
          }));
          if (3 === VV.type && 8 === VV.data.source) return ty(Ay(VV, {
            adds: VV.data.adds ? Xy(VV.data.adds) : void 0,
            removes: VV.data.removes ? Xy(VV.data.removes) : void 0
          }))
        } catch (VV) {
          ly.warn("could not compress event - will use uncompressed event", VV)
        }
        return {
          event: VV,
          size: Cf(VV)
        }
      }

      function cy() {
        return (cy = lV((function*(VV) {
          try {
            if (2 === VV.type) return ty(qy(VV, yield My(VV.data)));
            if (3 === VV.type && 0 === VV.data.source) {
              const [GV, FV, kV, iV] = yield Promise.all([wy(VV.data.texts), wy(VV.data.attributes), wy(VV.data.removes), wy(VV.data.adds)]);
              return ty(Ay(VV, {
                texts: GV,
                attributes: FV,
                removes: kV,
                adds: iV
              }))
            }
            if (3 === VV.type && 8 === VV.data.source) {
              const [GV, FV] = yield Promise.all([VV.data.adds ? My(VV.data.adds) : void 0, VV.data.removes ? My(VV.data.removes) : void 0]);
              return ty(Ay(VV, {
                adds: GV,
                removes: FV
              }))
            }
          } catch (GV) {
            return (VV => {
              if (!VV || "object" != typeof VV) return !1;
              const GV = "name" in VV ? String(VV.name) : "";
              return (VV => !(!VV || "object" != typeof VV) && "NotReadableError" === ("name" in VV ? String(VV.name) : ""))(VV) || GV === ti
            })(GV) && (gy = !0), ly.warn("could not compress event asynchronously - trying synchronous compression", GV), Ty(VV)
          }
          return {
            event: VV,
            size: Cf(VV)
          }
        }))).apply(this, arguments)
      }

      function py(VV, GV) {
        return 5 === VV.type && VV.data.tag === GV
      }

      function ay(VV) {
        return py(VV, "sessionIdle")
      }

      function By(VV) {
        return py(VV, "$session_ending")
      }

      function my(VV) {
        return py(VV, "$session_starting")
      }
      var Dy = class {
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
          return aK(this._instance.get_property(Pl), this.sessionId)
        }
        get zt() {
          var VV;
          const GV = null === (VV = this.ne) || void 0 === VV ? void 0 : VV.sampleRate;
          return ei(GV) ? GV : null
        }
        get ie() {
          var VV, GV;
          return null !== (VV = null === (GV = this.re) || void 0 === GV ? void 0 : GV.getMinimumDuration(this.sessionId)) && void 0 !== VV ? VV : null
        }
        constructor(VV, GV) {
          this._instance = VV, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (VV, GV, FV) => {
            var kV, iV, lV, fV;
            if (!FV) return;
            if (VV === this.Xt && GV === this.je) return;
            const KV = !FV.noSessionId && (FV.activityTimeout || FV.sessionPastMaximumLength),
              yV = this.Xt,
              IV = this.je;
            var dV;
            if (KV && this.Vt("$session_ending", {
                currentSessionId: yV,
                currentWindowId: IV,
                nextSessionId: VV,
                nextWindowId: GV,
                changeReason: FV,
                lastActivityTimestamp: this.le,
                flushed_size: null === (dV = this.Be) || void 0 === dV ? void 0 : dV.currentTrackedSize(yV)
              }), null === (kV = this._instance.persistence) || void 0 === kV || kV.unregister("$debug_first_full_snapshot_timestamp"), null === (iV = yy()) || void 0 === iV || null === (lV = iV.resetMaxDepthState) || void 0 === lV || lV.call(iV), this.Vt("$session_id_change", {
                sessionId: VV,
                windowId: GV,
                changeReason: FV
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === VV && this.je === GV)) {
              const GV = this.Xt !== VV && !1 !== this.de;
              this.de = "unknown", this.He(GV)
            }
            KV && this.Vt("$session_starting", {
              previousSessionId: yV,
              previousWindowId: IV,
              nextSessionId: VV,
              nextWindowId: GV,
              changeReason: FV,
              lastActivityTimestamp: this.le
            }), null === (fV = this.re) || void 0 === fV || fV.makeSamplingDecisions(VV)
          }, this.Ue = !1, this.We = () => {
            var VV;
            return (null === (VV = this._instance.persistence) || void 0 === VV ? void 0 : VV.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var VV, GV;
            if (0 === this.Rt.data.length) return null;
            const FV = null === (VV = this.Rt.data[0]) || void 0 === VV ? void 0 : VV.timestamp,
              kV = null === (GV = this.Rt.data[this.Rt.data.length - 1]) || void 0 === GV ? void 0 : GV.timestamp;
            return ei(FV) && ei(kV) ? kV - FV : null
          }, this.Ge = () => {
            var VV, GV;
            const FV = this.ie;
            if (!ei(FV)) return !1;
            if (null === (VV = null === (GV = this._instance.config.session_recording) || void 0 === GV ? void 0 : GV.strictMinimumDuration) || void 0 === VV || !VV) {
              const VV = this.Qe;
              return ei(VV) && VV >= 0 && FV > VV
            }
            if (this.We()) return !1;
            const kV = this.Ve();
            return !!ji(kV) || FV > kV || (null === (iV = this._instance.persistence) || void 0 === iV || iV.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var iV
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == Fi ? void 0 : Fi.visibilityState) && ("visible" === Fi.visibilityState && (this.Je = !0), this.Vt("window " + Fi.visibilityState, {}))
          }, this.Je = null == GV || GV;
          const {
            sessionId: FV,
            windowId: kV,
            sessionStartTimestamp: iV
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = FV, this.je = kV, this._sessionStartTimestamp = iV, this.et = new Tf(this._instance), this.Y = new Af(this._instance), this.tt = new pf(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || ly.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new wK(this._instance)
        }
        setDocumentWasEverVisible(VV) {
          VV && (this.Je = !0)
        }
        get ln() {
          var VV, GV, FV, kV, iV, lV, fV, KV, yV;
          const IV = null === (VV = this.ne) || void 0 === VV ? void 0 : VV.masking,
            dV = {
              maskAllInputs: null === (GV = this._instance.config.session_recording) || void 0 === GV ? void 0 : GV.maskAllInputs,
              maskTextSelector: null === (FV = this._instance.config.session_recording) || void 0 === FV ? void 0 : FV.maskTextSelector,
              blockSelector: null === (kV = this._instance.config.session_recording) || void 0 === kV ? void 0 : kV.blockSelector,
              maskAllElementAttributes: null === (iV = this._instance.config.session_recording) || void 0 === iV ? void 0 : iV.maskAllElementAttributes
            },
            XV = null !== (lV = null == dV ? void 0 : dV.maskAllInputs) && void 0 !== lV ? lV : null == IV ? void 0 : IV.maskAllInputs,
            MV = null !== (fV = null == dV ? void 0 : dV.maskTextSelector) && void 0 !== fV ? fV : null == IV ? void 0 : IV.maskTextSelector,
            LV = null !== (KV = null == dV ? void 0 : dV.blockSelector) && void 0 !== KV ? KV : null == IV ? void 0 : IV.blockSelector,
            jV = null !== (yV = null == dV ? void 0 : dV.maskAllElementAttributes) && void 0 !== yV ? yV : null == IV ? void 0 : IV.maskAllElementAttributes;
          return Mi(XV) && Mi(MV) && Mi(LV) && Mi(jV) ? void 0 : {
            maskAllInputs: null == XV || XV,
            maskTextSelector: MV,
            blockSelector: LV,
            maskAllElementAttributes: jV
          }
        }
        un() {
          var VV;
          if (this.xe) return;
          const GV = null === (VV = this.ne) || void 0 === VV ? void 0 : VV.masking;
          if (Ri(GV)) return;
          const FV = this._instance.config.session_recording,
            kV = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((VV => {
              const kV = null == FV ? void 0 : FV[VV],
                iV = GV[VV];
              return !Mi(kV) && kV !== iV
            }));
          0 !== kV.length && (this.xe = !0, ly.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + kV.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == FV ? void 0 : FV.maskAllInputs,
              maskTextSelector: null == FV ? void 0 : FV.maskTextSelector,
              blockSelector: null == FV ? void 0 : FV.blockSelector,
              maskAllElementAttributes: null == FV ? void 0 : FV.maskAllElementAttributes
            },
            project: GV
          }))
        }
        get cn() {
          var VV;
          return wi(null === (VV = this._instance.config.session_recording.canvasCapture) || void 0 === VV ? void 0 : VV.resolutionScale, .1, 1, Ui("canvas recording resolution scale"), 1)
        }
        get dn() {
          var VV, GV, FV, kV, iV, lV, fV;
          const KV = this._instance.config.session_recording.captureCanvas,
            yV = null === (VV = this.ne) || void 0 === VV ? void 0 : VV.canvasRecording,
            IV = null !== (GV = null !== (FV = null == KV ? void 0 : KV.recordCanvas) && void 0 !== FV ? FV : null == yV ? void 0 : yV.enabled) && void 0 !== GV && GV,
            dV = null !== (kV = null !== (iV = null == KV ? void 0 : KV.canvasFps) && void 0 !== iV ? iV : null == yV ? void 0 : yV.fps) && void 0 !== kV ? kV : 4;
          let XV = null !== (lV = null !== (fV = null == KV ? void 0 : KV.canvasQuality) && void 0 !== fV ? fV : null == yV ? void 0 : yV.quality) && void 0 !== lV ? lV : .4;
          if ("string" == typeof XV) {
            const VV = parseFloat(XV);
            XV = isNaN(VV) ? .4 : VV
          }
          return {
            enabled: IV,
            fps: wi(dV, 0, 12, Ui("canvas recording fps"), 4),
            quality: wi(XV, 0, 1, Ui("canvas recording quality"), .4)
          }
        }
        get hn() {
          var VV;
          const GV = !!(null === (VV = this.ne) || void 0 === VV ? void 0 : VV.consoleLogRecordingEnabled),
            FV = this._instance.config.enable_recording_console_log;
          return null != FV ? FV : GV
        }
        get cX() {
          var VV, GV, FV;
          const kV = null === (VV = this.ne) || void 0 === VV ? void 0 : VV.networkPayloadCapture,
            iV = {
              recordHeaders: null === (GV = this._instance.config.session_recording) || void 0 === GV ? void 0 : GV.recordHeaders,
              recordBody: null === (FV = this._instance.config.session_recording) || void 0 === FV ? void 0 : FV.recordBody
            },
            lV = (null == iV ? void 0 : iV.recordHeaders) || (null == kV ? void 0 : kV.recordHeaders),
            fV = (null == iV ? void 0 : iV.recordBody) || (null == kV ? void 0 : kV.recordBody),
            KV = iy(this._instance.config.capture_performance),
            yV = iy(null == kV ? void 0 : kV.capturePerformance),
            IV = !!(gi(KV) ? KV : yV);
          return lV || fV || IV ? {
            recordHeaders: lV,
            recordBody: fV,
            recordPerformance: IV
          } : void 0
        }
        vn() {
          var VV, GV;
          const FV = [],
            iV = null === (VV = li.__PosthogExtensions__) || void 0 === VV || null === (VV = VV.rrwebPlugins) || void 0 === VV ? void 0 : VV.getRecordConsolePlugin;
          iV && this.hn && FV.push(iV());
          const lV = null === (GV = li.__PosthogExtensions__) || void 0 === GV || null === (GV = GV.rrwebPlugins) || void 0 === GV ? void 0 : GV.getRecordNetworkPlugin;
          if (this.cX && di(lV))
            if (!ui.includes(ki.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const VV = di(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              FV.push(lV(kV(kV({}, ((VV, GV, FV) => {
                const iV = {
                    payloadSizeLimitBytes: Fl.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...Fl.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...GV.payloadHostDenyList || [], ...Fl.payloadHostDenyList]
                  },
                  lV = !1 !== VV.session_recording.recordHeaders && GV.recordHeaders,
                  fV = !1 !== VV.session_recording.recordBody && GV.recordBody,
                  KV = !1 !== VV.capture_performance && GV.recordPerformance,
                  yV = (VV => {
                    const GV = Gl(VV);
                    return VV => ((null == VV ? void 0 : VV.requestBody) && (VV.requestBody = yl(VV.requestBody, VV.requestHeaders, GV, "Request")), (null == VV ? void 0 : VV.responseBody) && (VV.responseBody = yl(VV.responseBody, VV.responseHeaders, GV, "Response")), VV)
                  })(iV),
                  IV = GV => {
                    return yV(((VV, GV, FV) => {
                      var kV;
                      if (null == FV ? void 0 : FV(VV.name)) return;
                      const iV = ri(VV.name);
                      let lV = 0 === GV.indexOf("http") ? null === (kV = ri(GV)) || void 0 === kV ? void 0 : kV.pathname : GV;
                      "/" === lV && (lV = "");
                      const fV = null == iV ? void 0 : iV.pathname.replace(lV || "", "");
                      return iV && fV && Kl.some((VV => 0 === fV.indexOf(VV))) ? void 0 : VV
                    })((fl((kV = GV).requestHeaders), fl(kV.responseHeaders), kV), VV.api_host, FV));
                    var kV
                  },
                  dV = di(VV.session_recording.maskNetworkRequestFn);
                return dV && di(VV.session_recording.maskCapturedNetworkRequestFn) ? Ci.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : dV && (VV.session_recording.maskCapturedNetworkRequestFn = GV => {
                  const FV = VV.session_recording.maskNetworkRequestFn({
                    url: GV.name
                  });
                  return !FV && GV.isInitial ? FV : kV(kV({}, GV), {}, {
                    name: null == FV ? void 0 : FV.url
                  })
                }), iV.maskRequestFn = di(VV.session_recording.maskCapturedNetworkRequestFn) ? GV => {
                  var FV, kV;
                  const iV = IV(GV);
                  if (!iV) return;
                  const lV = iV.isInitial ? {
                      name: "",
                      entryType: iV.entryType,
                      startTime: iV.startTime,
                      duration: iV.duration,
                      endTime: iV.endTime,
                      timeOrigin: iV.timeOrigin,
                      timestamp: iV.timestamp,
                      isInitial: !0
                    } : void 0,
                    fV = null === (FV = (kV = VV.session_recording).maskCapturedNetworkRequestFn) || void 0 === FV ? void 0 : FV.call(kV, iV);
                  return Ri(fV) && lV ? (dl.add(lV), lV) : null != fV ? fV : void 0
                } : VV => function(VV) {
                  if (!Mi(VV)) return VV.requestBody = Il(VV.requestBody, "Request"), VV.responseBody = Il(VV.responseBody, "Response"), VV
                }(IV(VV)), kV(kV(kV({}, Fl), iV), {}, {
                  recordHeaders: lV,
                  recordBody: fV,
                  recordPerformance: KV,
                  recordInitialRequests: KV,
                  streamNetworkBody: !0 === VV.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.cX, VV)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else ly.info("NetworkCapture not started because we are on localhost.");
          return FV
        }
        pn(VV) {
          return this._instance.config.disable_capture_url_hashes ? Oi(VV) : VV
        }
        mn(VV) {
          const GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? Oi(VV) : this.pn(VV),
            FV = this._instance.config.mask_personal_data_properties ? [...DK, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(VV, GV) {
            if (!VV || !GV || !GV.length) return VV;
            const FV = VV.split("#"),
              kV = FV[1],
              iV = (FV[0] || "").split("?"),
              lV = iV[1],
              fV = iV[0],
              KV = (lV || "").split("&"),
              yV = [];
            for (let dV = 0; KV.length > dV; dV++) {
              const VV = KV[dV].split("=");
              Ii(VV) && (GV.includes(VV[0]) ? yV.push(VV[0] + "=<masked>") : yV.push(KV[dV]))
            }
            let IV = fV;
            return null != lV && (IV += "?" + yV.join("&")), null != kV && (IV += "#" + kV), IV
          }(GV, FV))
        }
        gn(VV) {
          const GV = this._instance.config.session_recording;
          if (GV.maskCapturedNetworkRequestFn) {
            var FV;
            const kV = GV.maskCapturedNetworkRequestFn({
              name: VV
            });
            return null !== (FV = null == kV ? void 0 : kV.name) && void 0 !== FV ? FV : null == kV ? void 0 : kV.url
          }
          if (GV.maskNetworkRequestFn) {
            const FV = GV.maskNetworkRequestFn({
              url: VV
            });
            return null == FV ? void 0 : FV.url
          }
          return VV
        }
        yn(VV) {
          try {
            return VV.rrwebMethod(), !0
          } catch (GV) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: VV.enqueuedAt || Date.now(),
              attempt: VV.attempt + 1,
              rrwebMethod: VV.rrwebMethod
            }) : ly.warn("could not emit queued rrweb event.", GV, VV), !1
          }
        }
        Vt(VV, GV) {
          return this.yn(Ky((() => Iy().addCustomEvent(VV, GV))))
        }
        bn() {
          var VV;
          return this.ae && !0 === (null === (VV = this._instance.config.session_recording) || void 0 === VV ? void 0 : VV.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(VV) {
          if (!this.bn()) return !1;
          try {
            const GV = Iy();
            return !!GV && (GV.addCustomEvent("$json_ld", VV), this.bn())
          } catch (VV) {
            return !1
          }
        }
        kn() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var GV;
            return null === (GV = this._n) || void 0 === GV ? void 0 : GV.scan(VV)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !Vi) return;
            const VV = new URL(Vi.location.href),
              GV = this.mn(VV.origin + VV.pathname + VV.search);
            this.xn !== GV && (this.xn = GV, this.Vt("$url_changed", {
              href: GV
            }))
          } catch (VV) {}
        }
        Cn() {
          if (this.ce.length) {
            const VV = [...this.ce];
            this.ce = [], VV.forEach((VV => {
              Date.now() - VV.enqueuedAt > 2e3 || this.yn(VV)
            }))
          }
        }
        jt() {
          return this.yn(Ky((() => Iy().takeFullSnapshot())))
        }
        get In() {
          var VV, GV, FV;
          if ((null === (VV = this.re) || void 0 === VV ? void 0 : VV.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var kV;
            const VV = null === (kV = this._instance.config.session_recording) || void 0 === kV ? void 0 : kV.trigger_pending_buffer_interval_millis;
            return ei(VV) && Number.isFinite(VV) && VV >= 1e3 && 36e5 >= VV ? VV : 6e4
          }
          return null !== (GV = null === (FV = this._instance.config.session_recording) || void 0 === FV ? void 0 : FV.full_snapshot_interval_millis) && void 0 !== GV ? GV : 3e5
        }
        Mn() {
          if (this.Tn && clearInterval(this.Tn), !0 === this.de) return;
          const VV = this.In;
          VV && (this.Tn = setInterval((() => {
            this.jt()
          }), VV))
        }
        Bt(VV) {
          "event" === VV && this.Rn(), !this.Y.urlBlocked && ["sampled", "active"].includes(this.status) && this.Mn()
        }
        En() {
          var VV;
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (VV = this._n) || void 0 === VV || VV.scan(), clearInterval(this.Tn), ly.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var VV;
          this.Y.urlBlocked && (null === (VV = this._n) || void 0 === VV || VV.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), ly.info("recording resumed"))
        }
        $n(VV, GV) {
          var FV;
          if ("event" === VV && this.Rn(), !this.ue && (null === (FV = this.re) || void 0 === FV ? void 0 : FV.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var kV, iV;
              const FV = "url" === VV ? Hl : nl;
              null === (kV = this._instance.persistence) || void 0 === kV || kV.register({
                [FV]: this.sessionId
              }), null === (iV = this.re) || void 0 === iV || iV.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(VV + "_trigger_matched", {
                ["url" === VV ? "matchedUrl" : "matchedEvent"]: GV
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
          const VV = this._instance.get_property("$session_recording_remote_config");
          if (!VV) return;
          let GV;
          try {
            GV = Xi(VV) ? VV : JSON.parse(VV)
          } catch (VV) {
            return void ly.warn("persisted remote config for session recording is invalid and will be ignored", VV)
          }
          if (!this.isStarted && !this.Ue) {
            var FV;
            const kV = null !== (FV = GV.cache_timestamp) && void 0 !== FV ? FV : Date.now();
            if (Date.now() - kV > 36e5) return void ly.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: kV,
              persistedConfig: VV
            })
          }
          return GV
        }
        On(VV, GV, FV) {
          this._instance.get_property(VV) && (GV(), FV())
        }
        start(VV) {
          var GV, FV;
          const kV = this.ne;
          if (!kV) return void ly.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const VV = !1 !== this.de && !this.we;
            this.Ke(VV ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = VV, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: iV,
            windowId: lV,
            sessionStartTimestamp: fV
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = iV, this.je = lV, this._sessionStartTimestamp = fV, this.Ln(), null === (GV = this._instance.persistence) || void 0 === GV || GV.unregister("$debug_first_full_snapshot_timestamp"), (null == kV ? void 0 : kV.endpoint) && (this.oe = null == kV ? void 0 : kV.endpoint), this.re = 2 === (null == kV ? void 0 : kV.version) && (null == kV ? void 0 : kV.triggerGroups) && kV.triggerGroups.length > 0 ? new mK(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new BK(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(kV), null === (FV = this.Wt) || void 0 === FV || FV.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((VV, GV) => this.$n(VV, GV))), this.On(Zl, (() => {
            this.overrideSampling()
          }), (() => {
            var VV;
            return null === (VV = this._instance.persistence) || void 0 === VV ? void 0 : VV.unregister(Zl)
          })), this.On(Wl, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var VV;
            return null === (VV = this._instance.persistence) || void 0 === VV ? void 0 : VV.unregister(Wl)
          })), this.On(Sl, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var VV;
            return null === (VV = this._instance.persistence) || void 0 === VV ? void 0 : VV.unregister(Sl)
          })), this.On(vl, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var VV;
            return null === (VV = this._instance.persistence) || void 0 === VV ? void 0 : VV.unregister(vl)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (Ei(Vi, "beforeunload", this.Ze), Ei(Vi, "pagehide", this.en), Ei(Vi, "offline", this.nn), Ei(Vi, "online", this.rn), Ei(Fi, "visibilitychange", this.sn), !this.De && di(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && di(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((VV, GV, FV) => {
              var kV;
              null === (kV = this.Ne) || void 0 === kV || kV.call(this), this.Ne = void 0, this.qe(VV, GV, FV)
            }))
          })) : di(this.Yt.on) || ly.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), Ri(this.Le) && (this.Le = this._instance.on("eventCaptured", (VV => {
            try {
              if ("$pageview" === VV.event) {
                const GV = (null == VV ? void 0 : VV.properties.$current_url) ? this.mn(VV.properties.$current_url) : "";
                if (!GV) return;
                this.Vt("$pageview", {
                  href: GV
                })
              }
            } catch (VV) {
              ly.error("Could not add $pageview to rrweb session", VV)
            }
          }))), "active" === this.status && this.qt(VV || "recording_initialized"))
        }
        Fn() {
          var VV, GV, FV, kV, iV, lV;
          null == Vi || Vi.removeEventListener("beforeunload", this.Ze), null == Vi || Vi.removeEventListener("pagehide", this.en), null == Vi || Vi.removeEventListener("offline", this.nn), null == Vi || Vi.removeEventListener("online", this.rn), null == Fi || Fi.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (VV = this.Le) || void 0 === VV || VV.call(this), this.Le = void 0, null === (GV = this.Wt) || void 0 === GV || GV.call(this), this.Wt = void 0, null === (FV = this.De) || void 0 === FV || FV.call(this), this.De = void 0, null === (kV = this.Fe) || void 0 === kV || kV.call(this), this.Fe = void 0, null === (iV = this.Ne) || void 0 === iV || iV.call(this), this.Ne = void 0, null === (lV = this.re) || void 0 === lV || lV.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var VV, GV;
          null === (VV = this.Bn) || void 0 === VV || VV.stop(), this.ce = [], null === (GV = this._n) || void 0 === GV || GV.stop(), this._n = void 0, this.ae = !1;
          try {
            var FV;
            null === (FV = this.se) || void 0 === FV || FV.call(this)
          } catch (VV) {
            ly.warn("could not stop rrweb", VV)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const VV = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            VV === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), ly.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), ly.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), ly.info("stopped")
        }
        Un() {
          this.Ke(void 0, {
            preserveLogDedup: this.Ue
          }), this.ye = !1
        }
        flushBeforeIdentityReset() {
          (this.isStarted || this.Pe) && (this.Xe(), this.Ye())
        }
        He(VV) {
          this.Ue = !0, this.le = Date.now();
          try {
            var GV, FV;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (GV = yy()) || void 0 === GV || null === (FV = GV.resetSnapshotCostState) || void 0 === FV || FV.call(GV), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(VV ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(VV) {
          let {
            preserveLogDedup: GV = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !Mi(VV), this.Hn = VV, Mi(VV)) return void(GV || (this.Vn = void 0));
          if (this.Ue) return;
          const FV = `${this.sessionId}:${VV}`;
          FV !== this.Vn && (this.Vn = FV, ly.info(`holding buffer: ${VV}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: VV = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, VV && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), ly.info("discarded")
        }
        Qn(VV, GV, FV, kV, iV) {
          if (-1 === FV) return this.me += 1, void ly.warn("could not stringify event - dropping it to keep the rest of the recording");
          const lV = {
            $snapshot_bytes: FV,
            $snapshot_data: GV,
            $session_id: kV,
            $window_id: iV
          };
          "disabled" !== this.status ? (this.Zn(VV, kV), this.Jn(lV)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (VV) {
            this.Se || (this.Se = !0, ly.error("could not track full snapshot cost", VV))
          }
        }
        Xn() {
          var VV, GV;
          const FV = null === (VV = yy()) || void 0 === VV || null === (GV = VV.getLastSnapshotCost) || void 0 === GV ? void 0 : GV.call(VV);
          FV && FV !== this.Wn && (this.Wn = FV, 500 > FV.durationMs || ly.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(FV.durationMs),
            stylesheetMs: Math.round(FV.stylesheetMs),
            nodeCount: FV.nodeCount,
            cssRuleCount: FV.cssRuleCount,
            nonDeferrableCssRuleCount: FV.nonDeferrableCssRuleCount,
            deferredStylesheetCount: FV.deferredStylesheetCount
          }))
        }
        Zn(VV, GV) {
          2 !== VV.type ? 3 === VV.type && (Mi(this.Te) || this.Te === GV || this.Re === GV || (this.Re = GV, ly.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: GV
          }), this.jt())) : this.Te = GV
        }
        Yn(VV) {
          VV.counted && VV.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), VV.counted = !1, this.Ae = this.Ae.filter((GV => GV !== VV))
        }
        ti(VV, GV, FV) {
          VV.processed || VV.generation !== this.Oe || (VV.processed = !0, this.Qn(VV.event, GV, FV, VV.targetSessionId, VV.targetWindowId))
        }
        ei(VV) {
          try {
            let GV, FV = VV.event;
            if (VV.compressionEnabled) try {
              ({
                event: FV,
                size: GV
              } = Ty(VV.event))
            } catch (VV) {
              ly.warn("could not process queued compression event - will use uncompressed event", VV)
            }
            Mi(GV) && (GV = Cf(VV.event));
            try {
              this.ti(VV, FV, GV)
            } catch (VV) {
              ly.warn("could not capture queued compression event", VV)
            }
          } finally {
            this.Yn(VV)
          }
        }
        Xe() {
          [...this.Ae].forEach((VV => {
            try {
              this.ei(VV)
            } catch (VV) {
              ly.warn("could not drain queued compression event", VV)
            }
          }))
        }
        ni(VV, GV, FV, kV) {
          var iV = this;
          const fV = {
            event: VV,
            compressionEnabled: GV,
            targetSessionId: FV,
            targetWindowId: kV,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(fV), this.$e += 1;
          const KV = (yV = lV((function*() {
            try {
              if (fV.processed) return;
              let FV, kV;
              try {
                const iV = GV ? Oy(VV) ? yield function(VV) {
                  return cy.apply(this, arguments)
                }(VV): Ty(VV): {
                  event: VV,
                  size: Cf(VV)
                };
                FV = iV.event, kV = iV.size
              } catch (GV) {
                ly.warn("could not process queued compression event - will use uncompressed event", GV), FV = VV, kV = Cf(VV)
              }
              iV.ti(fV, FV, kV)
            } finally {
              iV.Yn(fV)
            }
          })), function() {
            return yV.apply(this, arguments)
          });
          var yV;
          this.jn = this.jn ? this.jn.catch((() => {})).then(KV) : KV()
        }
        onRRwebEmit(VV) {
          var GV, FV, kV, iV, lV, fV, KV, yV, IV, dV, XV, MV;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !VV || !Xi(VV)) return;
          if (4 === VV.type) {
            const GV = this.mn(VV.data.href);
            if (this.xn = GV, !GV) return;
            VV.data.href = GV
          } else this.Sn();
          if (null === (GV = this.re) || void 0 === GV || GV.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((VV, GV) => this.$n(VV, GV))), this.Y.urlBlocked && (5 !== (dV = VV).type || "recording paused" !== dV.data.tag)) return;
          2 === VV.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (XV = this.Bn) || void 0 === XV || XV.reset(), null === (MV = this._instance.persistence) || void 0 === MV || MV.register_once({
            $debug_first_full_snapshot_timestamp: VV.timestamp
          }, void 0));
          const LV = 2 === VV.type && (null === (FV = this.re) || void 0 === FV ? void 0 : FV.hasPendingTriggers(this.sessionId));
          LV && this.ii();
          const jV = this.Bn ? this.Bn.throttleMutations(VV) : VV;
          if (!jV) return void(!0 === this.de && this.he++);
          const RV = function(VV) {
              const GV = VV;
              if (GV && Xi(GV) && 6 === GV.type && Xi(GV.data) && "rrweb/console@1" === GV.data.plugin) {
                GV.data.payload.payload.length > 10 && (GV.data.payload.payload = GV.data.payload.payload.slice(0, 10), GV.data.payload.payload.push("...[truncated]"));
                const FV = [];
                for (let VV = 0; GV.data.payload.payload.length > VV; VV++) FV.push(GV.data.payload.payload[VV] && GV.data.payload.payload[VV].length > 2e3 ? GV.data.payload.payload[VV].slice(0, 2e3) + "...[truncated]" : GV.data.payload.payload[VV]);
                return GV.data.payload.payload = FV, VV
              }
              return VV
            }(jV),
            eV = function(VV) {
              return By(VV) ? VV.data.payload : null
            }(RV),
            gV = function(VV) {
              return my(VV) ? VV.data.payload : null
            }(RV),
            YV = function(VV) {
              return ay(VV) ? VV.data.payload : null
            }(RV);
          eV || gV ? (null == eV ? void 0 : eV.lastActivityTimestamp) && (RV.timestamp = eV.lastActivityTimestamp) : (null == YV ? void 0 : YV.sessionId) || this.ri(RV);
          const wV = null !== (kV = null !== (iV = null !== (lV = null == eV ? void 0 : eV.currentSessionId) && void 0 !== lV ? lV : null == gV ? void 0 : gV.nextSessionId) && void 0 !== iV ? iV : null == YV ? void 0 : YV.sessionId) && void 0 !== kV ? kV : this.Xt,
            oV = null !== (fV = null !== (KV = null !== (yV = null == eV ? void 0 : eV.currentWindowId) && void 0 !== yV ? yV : null == gV ? void 0 : gV.nextWindowId) && void 0 !== KV ? KV : null == YV ? void 0 : YV.windowId) && void 0 !== fV ? fV : this.je;
          if (!0 === this.de && ! function(VV) {
              return ay(VV) || By(VV) || my(VV)
            }(RV)) return void(function(VV) {
            return 2 === VV.type || 4 === VV.type || 3 === VV.type && 9 !== VV.data.source
          }(RV) && this.he++);
          2 === RV.type && (this.he = 0), YV && (RV.timestamp = YV.lastActivityTimestamp + YV.threshold);
          const OV = this.ae;
          this.ae = !0, LV ? this.kn(!0) : OV || this.kn();
          const tV = null === (IV = this._instance.config.session_recording.compress_events) || void 0 === IV || IV;
          if (5 === RV.type && "$json_ld" === RV.data.tag) {
            let GV;
            try {
              GV = Vi ? this.mn(Vi.location.href) : void 0
            } catch (VV) {}
            RV.data.href = GV
          }
          if (this.$e > 0 || tV && Oy(RV)) return void this.ni(RV, tV, wV, oV);
          const {
            event: qV,
            size: AV
          } = tV ? Ty(RV) : {
            event: RV,
            size: Cf(RV)
          };
          this.Qn(RV, qV, AV, wV, oV)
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
          }) : Kf
        }
        log(VV) {
          let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var FV;
          null === (FV = this._instance.sessionRecording) || void 0 === FV || FV.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: GV,
                trace: [],
                payload: [JSON.stringify(VV)]
              }
            },
            timestamp: Date.now()
          })
        }
        overrideLinkedFlag() {
          this.et.linkedFlagSeen = !0, this.jt(), this.Rn(), this.qt("linked_flag_overridden")
        }
        overrideSampling() {
          var VV;
          null === (VV = this._instance.persistence) || void 0 === VV || VV.register({
            $session_is_sampled: this.sessionId,
            $replay_sample_rate: null
          }), this.jt(), this.Rn(), this.qt("sampling_overridden")
        }
        overrideTrigger(VV) {
          this.$n(VV), this.Rn()
        }
        oi() {
          try {
            var VV;
            const GV = null == Vi || null === (VV = Vi.location) || void 0 === VV ? void 0 : VV.href;
            if (!GV) return;
            const FV = this.mn(GV);
            if (!FV) return;
            return new URL(FV).hostname || void 0
          } catch (VV) {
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
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((VV => 5 === (null == VV ? void 0 : VV.type) && !By(VV) && !my(VV)))
        }
        li() {
          var VV, GV;
          return null !== (VV = null === (GV = this.re) || void 0 === GV ? void 0 : GV.getPendingTriggerConditions(this.sessionId)) && void 0 !== VV ? VV : []
        }
        ui(VV) {
          if ("buffering" !== VV) return Mi(this.ci) || this._instance.register_for_session({
            [Ql]: []
          }), void(this.ci = void 0);
          const GV = this.li();
          if (0 === GV.length) return Mi(this.ci) || this._instance.register_for_session({
            [Ql]: []
          }), void(this.ci = void 0);
          const FV = GV.join(", "),
            kV = `${this.sessionId}:${FV}`;
          kV !== this.ci && (this.ci = kV, this._instance.register_for_session({
            [Ql]: GV
          }), ly.info(`buffering: ${FV}`))
        }
        di() {
          var VV;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (VV = this._instance.persistence) || void 0 === VV ? void 0 : VV.hi) && gK.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, gK.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const VV = gK.Dt(this.an);
          gK.Pt(this.an), Xi(VV) && Ii(VV.data) && 0 !== VV.data.length && Ii(VV.sizes) && VV.sizes.length === VV.data.length && ei(VV.size) && VV.sessionId === this.Xt && VV.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = VV))
        }
        Ye() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var GV;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (VV && this.fi(), this.Rt);
          const FV = this.Rt;
          null === (GV = this.re) || void 0 === GV || GV.ensureSamplingDecision(this.sessionId);
          const iV = this.Ge(),
            lV = this.status;
          if (this.ui(lV), "buffering" === lV || "paused" === lV || "disabled" === lV || iV) return !VV || "active" !== lV && "sampled" !== lV || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== FV) return this.Rt;
          if (FV.data.length > 0) {
            var fV;
            const VV = this.oi();
            Jf(FV).forEach((GV => {
              try {
                var FV;
                null === (FV = this.Be) || void 0 === FV || FV.trackSize(GV.sessionId, GV.size), this.mi(kV(kV(kV(kV({
                  $snapshot_bytes: GV.size,
                  $snapshot_data: GV.data,
                  $session_id: GV.sessionId,
                  $window_id: GV.windowId,
                  $lib: YK.LIB_NAME,
                  $lib_version: YK.LIB_VERSION,
                  $snapshot_host: VV
                }, this.fe > 0 ? {
                  $sdk_debug_replay_throttled_mutations_dropped: this.fe
                } : {}), this.ve > 0 ? {
                  $sdk_debug_replay_oversized_mutations_dropped: this.ve
                } : {}), this.pe > 0 ? {
                  $sdk_debug_replay_oversized_mutation_bytes_dropped: this.pe
                } : {}), this.me > 0 ? {
                  $sdk_debug_replay_unstringifiable_events_dropped: this.me
                } : {}))
              } catch (VV) {
                ly.warn("could not capture snapshot chunk - skipping it", VV)
              }
            })), Mi(this.pi) || (gK.Pt(this.an), this.pi = void 0), null === (fV = this.re) || void 0 === fV || fV.onFlushComplete()
          }
          return this.tn()
        }
        Jn(VV) {
          var GV;
          const FV = 2 + ((null === (GV = this.Rt) || void 0 === GV ? void 0 : GV.data.length) || 0),
            kV = VV.$session_id,
            iV = this.Rt.sessionId !== kV;
          if (iV || !0 !== this.de && !this.ge && this.Rt.size + VV.$snapshot_bytes + FV > 943718.4) {
            const GV = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== GV) return;
            iV && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = kV, this.Rt.windowId = VV.$window_id
          }
          this.ge && (this.be || this.Rt.size + VV.$snapshot_bytes + FV > 943718.4) ? this.be = !0 : (this.Rt.size += VV.$snapshot_bytes, this.Rt.data.push(VV.$snapshot_data), this.Rt.sizes.push(VV.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
        }
        mi(VV) {
          this._instance.capture("$snapshot", VV, {
            _url: this._instance.requestRouter.endpointFor("api", this.oe),
            _noTruncate: !0,
            _batchKey: "recordings",
            skip_client_rate_limiting: !0
          })
        }
        get Qe() {
          var VV, GV;
          const FV = null === (VV = this.Rt) || void 0 === VV ? void 0 : VV.data[(null === (GV = this.Rt) || void 0 === GV ? void 0 : GV.data.length) - 1];
          return FV ? FV.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let VV = -1;
          for (let GV = this.Rt.data.length - 1; GV >= 0; GV--)
            if (4 === this.Rt.data[GV].type) {
              VV = GV;
              break
            } return 0 > VV ? this.tn() : (this.Rt.data = this.Rt.data.slice(VV), this.Rt.sizes = this.Rt.sizes.slice(VV), this.Rt.size = this.Rt.sizes.reduce(((VV, GV) => VV + GV), 0), this.Rt)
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
        qt(VV, GV) {
          this._instance.register_for_session({
            [ff]: VV
          }), ly.info(VV.replace("_", " "), GV), "session_id_changed" !== VV && this.Vt("$recording_started", kV({
            reason: VV
          }, GV))
        }
        gi(VV) {
          var GV;
          return 3 === VV.type && -1 !== fy.indexOf(null === (GV = VV.data) || void 0 === GV ? void 0 : GV.source)
        }
        ri(VV) {
          const GV = this.gi(VV);
          GV || !0 === this.de || VV.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: VV.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: FV,
            sessionId: kV
          } = this.Yt.checkAndGetSessionAndWindowId(!GV, VV.timestamp);
          let iV = !1;
          if (GV && (this.le = VV.timestamp, this.de)) {
            const GV = "unknown" === this.de;
            this.de = !1, GV || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: VV.type
            }), iV = !0)
          }
          const lV = this.Xt !== kV,
            fV = this.je !== FV;
          if (this.je = FV, this.Xt = kV, lV || fV) {
            const VV = lV && !1 !== this.de;
            VV && (this.de = "unknown"), this.He(VV)
          } else if (GV && this.Rn(), iV) {
            var KV;
            const VV = ["sampled", "active"].includes(this.status) || (null === (KV = this.re) || void 0 === KV ? void 0 : KV.hasPendingTriggers(this.sessionId));
            this.he > 0 && VV && this.jt(), this.kn(), this.Mn()
          }
        }
        ze() {
          var VV;
          null === (VV = this.re) || void 0 === VV || VV.clearConditionalRecordingPersistence()
        }
        get sdkDebugProperties() {
          var VV;
          return {
            $recording_status: this.status,
            $sdk_debug_replay_flush_hold_reason: this.Hn,
            $sdk_debug_replay_internal_buffer_length: this.Rt.data.length,
            $sdk_debug_replay_internal_buffer_size: this.Rt.size,
            $sdk_debug_session_start: this._sessionStartTimestamp,
            $sdk_debug_replay_flushed_size: null === (VV = this.Be) || void 0 === VV ? void 0 : VV.currentTrackedSize(this.sessionId),
            $sdk_debug_replay_rrweb_error: this.ke,
            [kf]: this.yi,
            [lf]: this._e
          }
        }
        get yi() {
          var VV, GV, FV;
          return !!this.se && (null === (VV = null === (GV = Iy()) || void 0 === GV || null === (FV = GV.isRecording) || void 0 === FV ? void 0 : FV.call(GV)) || void 0 === VV || VV)
        }
        Dn() {
          var VV;
          if (this.se) return;
          this._e = !0;
          const GV = {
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
            FV = this._instance.config.session_recording;
          for (const [dV, XV] of Object.entries(FV || {}))
            if (dV in GV)
              if ("maskInputOptions" === dV) GV.maskInputOptions = kV({
                password: !0
              }, XV);
              else if ("sampling" === dV) {
            const VV = null != XV ? XV : {},
              FV = {};
            Mi(VV.mousemove) || (FV.mousemove = VV.mousemove), Mi(VV.mouseInteraction) || (FV.mouseInteraction = VV.mouseInteraction), GV.sampling = FV
          } else GV[dV] = XV;
          var iV, lV, fV, KV;
          !0 === (null == FV ? void 0 : FV.captureJsonLd) && !0 !== GV.slimDOMOptions && "all" !== GV.slimDOMOptions && (GV.slimDOMOptions = kV(kV({}, GV.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (GV.recordCanvas = !0, GV.sampling = kV(kV({}, GV.sampling), {}, {
            canvas: this.dn.fps
          }), GV.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, GV.canvasResolutionScale = this.cn, GV.canvasMasking = {
            configured: () => {
              var VV;
              return di(null === (VV = this._instance.config.session_recording) || void 0 === VV || null === (VV = VV.canvasCapture) || void 0 === VV ? void 0 : VV.maskRegionsFn)
            },
            regionsFn: VV => {
              var GV;
              const FV = null === (GV = this._instance.config.session_recording) || void 0 === GV || null === (GV = GV.canvasCapture) || void 0 === GV ? void 0 : GV.maskRegionsFn;
              if (di(FV)) try {
                var kV;
                return null !== (kV = FV(VV)) && void 0 !== kV ? kV : null
              } catch (VV) {
                return this.Ie || (this.Ie = !0, ly.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", VV)), null
              }
            }
          }), this.ln && (GV.maskAllInputs = null === (iV = this.ln.maskAllInputs) || void 0 === iV || iV, GV.maskTextSelector = null !== (lV = this.ln.maskTextSelector) && void 0 !== lV ? lV : void 0, GV.blockSelector = null !== (fV = this.ln.blockSelector) && void 0 !== fV ? fV : void 0, GV.maskAllElementAttributes = null !== (KV = this.ln.maskAllElementAttributes) && void 0 !== KV && KV), GV.maskAllElementAttributes && GV.maskAttributeFn && (GV.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, ly.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const yV = Iy();
          if (!yV) return void ly.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (VV = this.Bn) && void 0 !== VV ? VV : new RK(yV, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (VV, GV) => {
              const FV = `Too many mutations on node '${VV}'. Rate limiting. This could be due to SVG animations or something similar`;
              ly.info(FV, {
                node: GV
              }), this.log("[SessionRecording] " + FV, "warn")
            },
            onDroppedAttributeMutations: VV => this.fe += VV,
            bytesRefillRate: this._instance.config.session_recording.__mutationBytesRefillRate,
            bytesBucketSize: this._instance.config.session_recording.__mutationBytesBucketSize,
            resyncIntervalMs: this.In,
            onDroppedOversizedMutation: VV => {
              0 === this.ve && this.log("[SessionRecording] Dropped an oversized DOM mutation to keep the recording playable. The recording will resync with a full snapshot.", "warn"), this.ve += 1, this.pe += VV
            },
            requestFullSnapshot: () => this.jt()
          });
          const IV = this.vn();
          if (this.se = yV(kV(kV({
              emit: VV => {
                this.onRRwebEmit(VV)
              },
              plugins: IV,
              errorHandler: (VV, GV) => "rrweb" === GV && (this.Me || (this.Me = !0, ly.error("rrweb internal error - recording will continue but may be incomplete", VV)), !0)
            }, GV), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void ly.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == FV ? void 0 : FV.captureJsonLd) && Fi && (null == Vi ? void 0 : Vi.MutationObserver) && !this._n && (this._n = function(VV, GV, FV) {
            const kV = new WeakMap,
              iV = FV.getCaptureState || (() => !0);
            let lV = CK;
            const fV = function(VV, GV) {
                const FV = GV.attributeFilter;
                return GV.maskAllElementAttributes || GV.maskAttributeFn || (null == FV ? void 0 : FV.length) && !FV.includes("id") ? EK : FV => {
                  const kV = VV.getElementById(FV);
                  return !!kV && "SCRIPT" !== kV.nodeName && (!GV.isRecordedElement || GV.isRecordedElement(kV)) && !Fy(kV, GV.blockClass, GV.blockSelector)
                }
              }(VV, FV),
              KV = GV => {
                try {
                  const KV = iV();
                  if (!lV || !1 === KV || !GV.isConnected || GV.ownerDocument !== VV || function(VV, GV) {
                      return Fy(VV, GV.blockClass, GV.blockSelector) || Fy(VV, GV.maskTextClass, GV.maskTextSelector)
                    }(GV, FV)) return;
                  const yV = function(VV) {
                    let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EK,
                      FV = arguments.length > 2 ? arguments[2] : void 0;
                    if (!VV || VV.length > CK) return null;
                    try {
                      const kV = JSON.parse(VV),
                        iV = {
                          maskUrl: FV,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        lV = Ii(kV) ? kV.map((VV => QK(VV, GV, iV))) : QK(kV, GV, iV);
                      if (iV.exceeded || ji(lV) || Ii(lV) && (!lV.length || lV.some(ji))) return null;
                      const fV = JSON.stringify(lV);
                      return fV.length > 2e4 ? null : [lV, fV]
                    } catch (VV) {
                      return null
                    }
                  }(GV.text, fV, FV.maskUrl);
                  if (!yV) return void kV.delete(GV);
                  const [IV, dV] = yV;
                  if (ji(KV)) return void kV.set(GV, dV);
                  if (kV.get(GV) !== dV) {
                    if (dV.length > lV) return void(lV = 0);
                    FV.emit(IV) && (kV.set(GV, dV), lV -= dV.length)
                  }
                } catch (VV) {
                  return
                }
              };
            try {
              const FV = new GV((VV => {
                try {
                  if (!lV || !1 === iV()) return;
                  const GV = VV => {
                    for (const GV of ky(VV)) KV(GV)
                  };
                  for (const FV of VV)
                    if ("childList" === FV.type) Vy(FV.target) && KV(FV.target), FV.addedNodes.forEach(GV);
                    else if ("characterData" === FV.type) {
                    const VV = FV.target.parentNode;
                    VV && Vy(VV) && KV(VV)
                  } else "attributes" === FV.type && Vy(FV.target) && KV(FV.target)
                } catch (VV) {
                  return
                }
              }));
              return FV.observe(VV, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let GV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  lV && !1 !== iV() && ky(VV.documentElement).forEach((VV => {
                    GV && kV.delete(VV), KV(VV)
                  }))
                },
                stop: () => FV.disconnect()
              }
            } catch (VV) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(Fi, Vi.MutationObserver, {
            maskUrl: VV => this.mn(VV),
            attributeFilter: GV.attributeFilter,
            blockClass: GV.blockClass,
            blockSelector: GV.blockSelector,
            isRecordedElement: VV => yV.mirror.getId(VV) > 0,
            maskAllElementAttributes: GV.maskAllElementAttributes,
            maskAttributeFn: GV.maskAttributeFn,
            maskTextClass: GV.maskTextClass,
            maskTextSelector: GV.maskTextSelector,
            getCaptureState: () => {
              var VV;
              return !0 !== (null === (VV = this._instance.config.session_recording) || void 0 === VV ? void 0 : VV.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: VV => this.wn(VV)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = gi(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: GV,
            activePlugins: IV.map((VV => null == VV ? void 0 : VV.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(VV, GV) {
          return this.Vt(VV, GV)
        }
      };
      li.__PosthogExtensions__ = li.__PosthogExtensions__ || {}, li.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: VV => ({
          name: "rrweb/console@1",
          observer: Qk,
          options: VV
        }),
        getRecordNetworkPlugin: VV => ({
          name: "rrweb/network@1",
          observer: rl,
          options: VV
        })
      }, li.__PosthogExtensions__.rrweb = {
        record: Ek,
        version: "v2",
        wasMaxDepthReached: () => GF,
        resetMaxDepthState() {
          GF = !1, VF = !1
        },
        getLastSnapshotCost: () => ZV,
        getMutationCost: () => kV({}, HV),
        getDeferredStylesheetStats: () => kV({}, nV),
        getDiscardedDurationSamples: () => mV,
        getObserverInitFailures: () => NF.size ? Array.from(NF) : void 0,
        resetSnapshotCostState() {
          JV = 0, EV = 0, uV = 0, BV = 0, mV = 0, rV = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, ZV = null, WV = null, vV = [], SV = 0, PV = 0, HV = {
            slowestBatchMs: 0
          }, nV = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, li.__PosthogExtensions__.initSessionRecording = (VV, GV) => new Dy(VV, GV)
    }()
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);