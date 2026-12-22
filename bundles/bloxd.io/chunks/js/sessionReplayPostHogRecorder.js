export const id = 71;
export const ids = [71];
export const modules = {
  42978: () => {
    ! function() {
      function FF(LF) {
        return (FF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
          return typeof FF
        } : function(FF) {
          return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
        })(LF)
      }

      function LF(LF, yF, EF) {
        return (yF = function(LF) {
          var yF = function(LF) {
            if ("object" != FF(LF) || !LF) return LF;
            var yF = LF[Symbol.toPrimitive];
            if (void 0 !== yF) {
              var EF = yF.call(LF, "string");
              if ("object" != FF(EF)) return EF;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(LF)
          }(LF);
          return "symbol" == FF(yF) ? yF : yF + ""
        }(yF)) in LF ? Object.defineProperty(LF, yF, {
          value: EF,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : LF[yF] = EF, LF
      }

      function yF(FF, LF) {
        var yF = Object.keys(FF);
        if (Object.getOwnPropertySymbols) {
          var EF = Object.getOwnPropertySymbols(FF);
          LF && (EF = EF.filter((function(LF) {
            return Object.getOwnPropertyDescriptor(FF, LF).enumerable
          }))), yF.push.apply(yF, EF)
        }
        return yF
      }

      function EF(FF) {
        for (var EF = 1; arguments.length > EF; EF++) {
          var VF = null != arguments[EF] ? arguments[EF] : {};
          EF % 2 ? yF(Object(VF), !0).forEach((function(yF) {
            LF(FF, yF, VF[yF])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(VF)) : yF(Object(VF)).forEach((function(LF) {
            Object.defineProperty(FF, LF, Object.getOwnPropertyDescriptor(VF, LF))
          }))
        }
        return FF
      }

      function VF(FF, LF, yF, EF, VF, UF, ZF) {
        try {
          var pF = FF[UF](ZF),
            uF = pF.value
        } catch (FF) {
          return void yF(FF)
        }
        pF.done ? LF(uF) : Promise.resolve(uF).then(EF, VF)
      }

      function UF(FF) {
        return function() {
          var LF = this,
            yF = arguments;
          return new Promise((function(EF, UF) {
            var ZF = FF.apply(LF, yF);

            function pF(FF) {
              VF(ZF, EF, UF, pF, uF, "next", FF)
            }

            function uF(FF) {
              VF(ZF, EF, UF, pF, uF, "throw", FF)
            }
            pF(void 0)
          }))
        }
      }
      const ZF = ["type"];
      var pF = function(FF) {
          return FF[FF.DomContentLoaded = 0] = "DomContentLoaded", FF[FF.Load = 1] = "Load", FF[FF.FullSnapshot = 2] = "FullSnapshot", FF[FF.IncrementalSnapshot = 3] = "IncrementalSnapshot", FF[FF.Meta = 4] = "Meta", FF[FF.Custom = 5] = "Custom", FF[FF.Plugin = 6] = "Plugin", FF
        }({}),
        uF = function(FF) {
          return FF[FF.Mutation = 0] = "Mutation", FF[FF.MouseMove = 1] = "MouseMove", FF[FF.MouseInteraction = 2] = "MouseInteraction", FF[FF.Scroll = 3] = "Scroll", FF[FF.ViewportResize = 4] = "ViewportResize", FF[FF.Input = 5] = "Input", FF[FF.TouchMove = 6] = "TouchMove", FF[FF.MediaInteraction = 7] = "MediaInteraction", FF[FF.StyleSheetRule = 8] = "StyleSheetRule", FF[FF.CanvasMutation = 9] = "CanvasMutation", FF[FF.Font = 10] = "Font", FF[FF.Log = 11] = "Log", FF[FF.Drag = 12] = "Drag", FF[FF.StyleDeclaration = 13] = "StyleDeclaration", FF[FF.Selection = 14] = "Selection", FF[FF.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", FF[FF.CustomElement = 16] = "CustomElement", FF
        }({}),
        HF = function(FF) {
          return FF[FF.MouseUp = 0] = "MouseUp", FF[FF.MouseDown = 1] = "MouseDown", FF[FF.Click = 2] = "Click", FF[FF.ContextMenu = 3] = "ContextMenu", FF[FF.DblClick = 4] = "DblClick", FF[FF.Focus = 5] = "Focus", FF[FF.Blur = 6] = "Blur", FF[FF.TouchStart = 7] = "TouchStart", FF[FF.TouchMove_Departed = 8] = "TouchMove_Departed", FF[FF.TouchEnd = 9] = "TouchEnd", FF[FF.TouchCancel = 10] = "TouchCancel", FF
        }({}),
        NF = function(FF) {
          return FF[FF.Mouse = 0] = "Mouse", FF[FF.Pen = 1] = "Pen", FF[FF.Touch = 2] = "Touch", FF
        }({}),
        rF = function(FF) {
          return FF[FF["2D"] = 0] = "2D", FF[FF.WebGL = 1] = "WebGL", FF[FF.WebGL2 = 2] = "WebGL2", FF
        }({}),
        AF = function(FF) {
          return FF[FF.Play = 0] = "Play", FF[FF.Pause = 1] = "Pause", FF[FF.Seeked = 2] = "Seeked", FF[FF.VolumeChange = 3] = "VolumeChange", FF[FF.RateChange = 4] = "RateChange", FF
        }({}),
        CF = function(FF) {
          return FF[FF.Document = 0] = "Document", FF[FF.DocumentType = 1] = "DocumentType", FF[FF.Element = 2] = "Element", FF[FF.Text = 3] = "Text", FF[FF.CDATA = 4] = "CDATA", FF[FF.Comment = 5] = "Comment", FF
        }({});

      function JF(FF, LF) {
        return -1 !== FF.indexOf(LF)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var GF = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${GF.source}`, "i"), new RegExp(GF.source, "gi"), "0".repeat(32), "0".repeat(16);
      var eF = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        bF = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        vF = {};

      function QF(FF) {
        if (vF[FF]) return vF[FF];
        const LF = function(FF) {
            var LF, yF;
            const EF = null === (LF = globalThis) || void 0 === LF || null === (LF = LF.Zone) || void 0 === LF || null === (yF = LF.__symbol__) || void 0 === yF ? void 0 : yF.call(LF, FF);
            return EF && globalThis[EF] ? globalThis[EF] : void 0
          }(FF) || globalThis[FF],
          yF = LF.prototype,
          EF = FF in eF ? eF[FF] : void 0,
          VF = Boolean(EF && EF.every((FF => {
            var LF;
            return Boolean(null === (LF = Object.getOwnPropertyDescriptor(yF, FF)) || void 0 === LF || null === (LF = LF.get) || void 0 === LF ? void 0 : LF.toString().includes("[native code]"))
          }))),
          UF = FF in bF ? bF[FF] : void 0,
          ZF = Boolean(UF && UF.every((FF => {
            var LF;
            return "function" == typeof yF[FF] && (null === (LF = yF[FF]) || void 0 === LF ? void 0 : LF.toString().includes("[native code]"))
          })));
        if (VF && ZF) return vF[FF] = LF.prototype, LF.prototype;
        const pF = document.createElement("iframe");
        pF.style.display = "none";
        let uF = !1;
        try {
          document.body.appendChild(pF);
          const EF = pF.contentWindow;
          if (!EF) return LF.prototype;
          const VF = EF[FF].prototype;
          return VF ? (JF(HF = navigator.userAgent, "AppleWebKit") && !JF(HF, "Chrome") && (pF.classList.add("rr-block", "ph-no-capture"), pF.setAttribute("__rrwebUntaintedPrototype", FF), uF = !0), vF[FF] = VF) : yF
        } catch (FF) {
          return yF
        } finally {
          !uF && pF.parentNode && document.body.removeChild(pF)
        }
        var HF
      }
      var MF = Object.create(null);

      function wF(FF, LF, yF) {
        var EF;
        const VF = MF[FF],
          UF = VF[yF];
        if (UF) return UF.call(LF);
        const ZF = QF(FF),
          pF = null === (EF = Object.getOwnPropertyDescriptor(ZF, yF)) || void 0 === EF ? void 0 : EF.get;
        return pF ? (VF[yF] = pF, pF.call(LF)) : LF[yF]
      }
      MF.Node = Object.create(null), MF.ShadowRoot = Object.create(null), MF.MutationObserver = Object.create(null), MF.Element = Object.create(null);
      var aF, RF = {};

      function qF(FF, LF, yF) {
        const EF = `${FF}.${String(yF)}`;
        if (RF[EF]) return RF[EF].bind(LF);
        const VF = QF(FF)[yF];
        return "function" != typeof VF ? LF[yF] : (RF[EF] = VF, VF.bind(LF))
      }

      function gF() {
        return QF("MutationObserver").constructor
      }

      function fF(FF, LF, yF) {
        try {
          if (!(LF in FF)) return () => {};
          const EF = FF[LF],
            VF = {
              next: EF
            },
            UF = yF((function() {
              for (var FF = arguments.length, LF = new Array(FF), yF = 0; yF < FF; yF++) LF[yF] = arguments[yF];
              return VF.next.apply(this, LF)
            }));
          return "function" == typeof UF && (UF.prototype = UF.prototype || {}, Object.defineProperties(UF, {
            __rrweb_original__: {
              enumerable: !1,
              value: EF
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: VF
            }
          })), FF[LF] = UF, () => {
            if (FF[LF] === UF) return void(FF[LF] = VF.next);
            const yF = FF => {
              var LF;
              return "function" == typeof FF ? null !== (LF = FF.__rrweb_layer__) && void 0 !== LF ? LF : FF.__posthog_layer__ : void 0
            };
            let EF = FF[LF],
              ZF = yF(EF);
            for (; ZF;) {
              if (ZF.next === UF) return void(ZF.next = VF.next);
              EF = ZF.next, ZF = yF(EF)
            }
          }
        } catch (FF) {
          return () => {}
        }
      }
      var tF = {
        childNodes: FF => wF("Node", FF, "childNodes"),
        parentNode: FF => wF("Node", FF, "parentNode"),
        parentElement: FF => wF("Node", FF, "parentElement"),
        textContent: FF => wF("Node", FF, "textContent"),
        isConnected(FF) {
          if (void 0 === aF) {
            var LF;
            const FF = null === (LF = Object.getOwnPropertyDescriptor(QF("Node"), "isConnected")) || void 0 === LF ? void 0 : LF.get;
            aF = (null == FF ? void 0 : FF.toString().includes("[native code]")) ? FF : null
          }
          return null == aF ? void 0 : aF.call(FF)
        },
        contains: (FF, LF) => qF("Node", FF, "contains")(LF),
        getRootNode: FF => qF("Node", FF, "getRootNode")(),
        host: FF => FF && "host" in FF ? wF("ShadowRoot", FF, "host") : null,
        styleSheets: FF => FF.styleSheets,
        shadowRoot: FF => FF && "shadowRoot" in FF ? wF("Element", FF, "shadowRoot") : null,
        querySelector: (FF, LF) => qF("Element", FF, "querySelector")(LF),
        querySelectorAll: (FF, LF) => qF("Element", FF, "querySelectorAll")(LF),
        mutationObserver: gF,
        patch: fF
      };

      function XF() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (FF) {}
        return Date.now()
      }
      var kF = 0,
        PF = 0;

      function nF() {
        kF += 1
      }

      function IF() {
        return kF
      }

      function DF(FF, LF) {
        return (LF !== kF || FF > 6e4) && (PF += 1, !0)
      }
      var WF = 0,
        KF = 0,
        cF = 0,
        mF = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        hF = null,
        zF = null,
        BF = [],
        oF = 0,
        sF = 0,
        SF = {
          slowestBatchMs: 0
        },
        lF = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function OF(FF) {
        var LF;
        (WF += 1) > 1 || (mF = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, BF = [], oF = 0, zF = (LF = FF) && LF > 0 ? LF : null, KF = XF(), cF = kF)
      }

      function jF() {
        return 0 === WF ? hF || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (WF -= 1) > 0 ? mF : (mF.durationMs = XF() - KF, mF.deferredStylesheetCount = oF, lF.deferredCount += oF, zF = null, DF(mF.durationMs, cF) ? mF : hF = mF)
      }

      function YF(FF, LF, yF) {
        let EF = FF.length;
        if (yF >= 32) return EF;
        for (let VF = 0; FF.length > VF; VF++) {
          const UF = FF[VF];
          try {
            const FF = UF.cssRules;
            if (FF && FF.length) EF += YF(FF, LF, yF + 1);
            else if (LF && UF.styleSheet) {
              const FF = UF.styleSheet;
              if (!LF.has(FF)) {
                LF.add(FF);
                const VF = FF.rules || FF.cssRules;
                VF && (EF += YF(VF, LF, yF + 1))
              }
            }
          } catch (FF) {}
        }
        return EF
      }

      function xF(FF) {
        if (0 === WF) return;
        const LF = YF(FF, null, 0);
        mF.cssRuleCount += LF, sF > 0 && (mF.nonDeferrableCssRuleCount += LF)
      }

      function TF(FF) {
        sF += 1;
        try {
          return FF()
        } finally {
          sF -= 1
        }
      }

      function iF(FF) {
        WF > 0 && (mF.stylesheetMs += FF)
      }

      function dF(FF) {
        if (0 === WF || null === zF) return !1;
        const LF = mF.cssRuleCount - mF.nonDeferrableCssRuleCount;
        return LF >= zF || LF + function(FF) {
          try {
            const LF = FF && (FF.rules || FF.cssRules);
            if (!LF) return 0;
            const yF = new WeakSet;
            return yF.add(FF), YF(LF, yF, 0)
          } catch (FF) {
            return 0
          }
        }(FF) > zF
      }

      function FL() {
        const FF = BF;
        return BF = [], FF
      }

      function LL() {
        lF.failedCount += 1
      }

      function yL(FF) {
        FF > 0 && (lF.abandonedCount += FF)
      }

      function EL(FF) {
        return EL = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
          return typeof FF
        } : function(FF) {
          return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
        }, EL(FF)
      }

      function VL(FF, LF, yF) {
        return (LF = function(FF) {
          var LF = function(FF) {
            if ("object" != EL(FF) || !FF) return FF;
            var LF = FF[Symbol.toPrimitive];
            if (void 0 !== LF) {
              var yF = LF.call(FF, "string");
              if ("object" != EL(yF)) return yF;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(FF)
          }(FF);
          return "symbol" == EL(LF) ? LF : LF + ""
        }(LF)) in FF ? Object.defineProperty(FF, LF, {
          value: yF,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : FF[LF] = yF, FF
      }

      function UL(FF) {
        return FF.nodeType === FF.ELEMENT_NODE
      }

      function ZL(FF) {
        const LF = FF && "host" in FF && "mode" in FF && tF.host(FF) || null;
        return Boolean(LF && "shadowRoot" in LF && tF.shadowRoot(LF) === FF)
      }

      function pL(FF) {
        return "[object ShadowRoot]" === {}.toString.call(FF)
      }

      function uL(FF) {
        return FF.includes(" background-clip: text;") && !FF.includes(" -webkit-background-clip: text;") && (FF = FF.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), FF
      }

      function HL(FF) {
        const {
          cssText: LF
        } = FF;
        if (3 > LF.split('"').length) return LF;
        const yF = ["@import", `url(${JSON.stringify(FF.href)})`];
        return "" === FF.layerName ? yF.push("layer") : FF.layerName && yF.push(`layer(${FF.layerName})`), FF.supportsText && yF.push(`supports(${FF.supportsText})`), FF.media.length && yF.push(FF.media.mediaText), yF.join(" ") + ";"
      }
      var NL = 0;

      function rL(FF) {
        const LF = 0 === NL,
          yF = LF ? XF() : 0;
        NL += 1;
        try {
          const LF = FF.rules || FF.cssRules;
          if (!LF) return null;
          xF(LF);
          let yF = FF.href;
          return !yF && FF.ownerNode && (yF = FF.ownerNode.baseURI), uL(Array.from(LF, (FF => AL(FF, yF))).join(""))
        } catch (FF) {
          return null
        } finally {
          NL -= 1, LF && iF(XF() - yF)
        }
      }

      function AL(FF, LF) {
        if (JL(FF)) {
          let LF;
          try {
            LF = rL(FF.styleSheet) || HL(FF)
          } catch (yF) {
            LF = FF.cssText
          }
          try {
            var yF;
            if (LF && (null === (yF = FF.styleSheet) || void 0 === yF ? void 0 : yF.href)) return kL(LF, FF.styleSheet.href)
          } catch (FF) {}
          return LF
        } {
          let yF = FF.cssText;
          return GL(FF) && FF.selectorText.includes(":") && (yF = CL(yF)), LF ? kL(yF, LF) : yF
        }
      }

      function CL(FF) {
        return FF.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function JL(FF) {
        return "styleSheet" in FF
      }

      function GL(FF) {
        return "selectorText" in FF
      }
      var eL = /^-?[A-Za-z_][\w-]*$/,
        bL = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
      var vL = class {
        constructor() {
          VL(this, "idNodeMap", new Map), VL(this, "nodeMetaMap", new WeakMap)
        }
        getId(FF) {
          var LF, yF;
          return FF && null !== (LF = null === (yF = this.getMeta(FF)) || void 0 === yF ? void 0 : yF.id) && void 0 !== LF ? LF : -1
        }
        Cz(FF) {
          return this.idNodeMap.get(FF) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(FF) {
          return this.nodeMetaMap.get(FF) || null
        }
        removeNodeFromMap(FF) {
          const LF = this.getId(FF);
          if (this.idNodeMap.delete(LF), FF.childNodes && FF.childNodes.forEach((FF => this.removeNodeFromMap(FF))), UL(FF)) {
            const LF = tF.shadowRoot(FF);
            LF && this.removeNodeFromMap(LF), "IFRAME" === FF.nodeName && FF.contentDocument && this.removeNodeFromMap(FF.contentDocument)
          }
        }
        has(FF) {
          return this.idNodeMap.has(FF)
        }
        hasNode(FF) {
          return this.nodeMetaMap.has(FF)
        }
        add(FF, LF) {
          this.idNodeMap.set(LF.id, FF), this.nodeMetaMap.set(FF, LF)
        }
        replace(FF, LF) {
          const yF = this.Cz(FF);
          if (yF) {
            const FF = this.nodeMetaMap.get(yF);
            FF && this.nodeMetaMap.set(LF, FF)
          }
          this.idNodeMap.set(FF, LF)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function QL(FF) {
        let {
          element: LF,
          maskInputOptions: yF,
          tagName: EF,
          type: VF,
          value: UF,
          maskInputFn: ZF
        } = FF, pF = UF || "";
        const uF = VF && ML(VF);
        return (yF[EF.toLowerCase()] || uF && yF[uF]) && (pF = ZF ? ZF(pF, LF) : "*".repeat(pF.length)), pF
      }

      function ML(FF) {
        return FF.toLowerCase()
      }
      var wL = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function aL(FF) {
        let {
          element: LF,
          name: yF,
          value: EF,
          maskAllElementAttributes: VF,
          maskAttributeFn: UF,
          isGenerated: ZF = !1
        } = FF;
        return EF ? VF ? ZF && wL.has(ML(yF)) ? EF : "*".repeat(EF.length) : UF ? UF(yF, EF, LF) : EF : EF
      }
      var RL = "__rrweb_original__";

      function qL(FF) {
        try {
          const LF = FF.type;
          return FF.hasAttribute("data-rr-is-password") ? "password" : LF ? ML(LF) : null
        } catch (FF) {
          return null
        }
      }
      var gL = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        fL = /^(?:[a-z+]+:)?\/\//i,
        tL = /^www\..*/i,
        XL = /^(data:)([^,]*),(.*)/i;

      function kL(FF, LF) {
        return (FF || "").replace(gL, ((FF, yF, EF, VF, UF, ZF) => {
          const pF = EF || UF || ZF,
            uF = yF || VF || "";
          if (!pF) return FF;
          if (fL.test(pF) || tL.test(pF)) return `url(${uF}${pF}${uF})`;
          if (XL.test(pF)) return `url(${uF}${pF}${uF})`;
          if ("/" === pF[0]) return `url(${uF}${function(FF){let LF="";return LF=FF.indexOf("//")>-1?FF.split("/").slice(0,3).join("/"):FF.split("/")[0],LF=LF.split("?")[0],LF}(LF)+pF}${uF})`;
          const HF = LF.split("/"),
            NF = pF.split("/");
          HF.pop();
          for (const LF of NF) "." !== LF && (".." === LF ? HF.pop() : HF.push(LF));
          return `url(${uF}${HF.join("/")}${uF})`
        }))
      }
      var PL, nL, IL = new Map,
        DL = 1,
        WL = new RegExp("[^a-z0-9-_:]");

      function KL() {
        return DL++
      }
      var cL = !1,
        mL = /^[^ \t\n\r\u000c]+/,
        hL = /^[, \t\n\r\u000c]+/,
        zL = new WeakMap;

      function BL(FF, LF) {
        return LF && "" !== LF.trim() ? oL(FF, LF) : LF
      }

      function oL(FF, LF) {
        let yF = zL.get(FF);
        if (yF || (yF = FF.createElement("a"), zL.set(FF, yF)), LF) {
          if (LF.startsWith("blob:") || LF.startsWith("data:")) return LF
        } else LF = "";
        return yF.setAttribute("href", LF), yF.href
      }

      function sL(FF, LF) {
        return (null == LF ? void 0 : LF.maxBase64ImageLength) ? function(FF, LF) {
          return LF && FF.length > LF ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : FF
        }(FF, LF.maxBase64ImageLength) : FF
      }

      function SL(FF, LF, yF, EF, VF, UF) {
        if (!EF) return EF;
        if ("src" === yF || "href" === yF && ("use" !== LF || "#" !== EF[0])) {
          if ("link" === LF && VF) {
            var ZF;
            const FF = null === (ZF = VF.sheet) || void 0 === ZF ? void 0 : ZF.href;
            if (FF) return FF
          }
          const yF = BL(FF, EF);
          if (yF.startsWith("data:")) {
            if ("img" === LF && VF) {
              let FF = yF;
              return ((null == UF ? void 0 : UF.type) || void 0 !== (null == UF ? void 0 : UF.quality)) && (FF = function(FF, LF, yF, EF) {
                if (1e5 > LF.length) return LF;
                if (!FF.complete || 0 === FF.naturalWidth) return LF;
                if (FF.naturalWidth > 4096 || FF.naturalHeight > 4096) return LF;
                const VF = IL.get(LF);
                if (VF && VF.type === yF && VF.quality === EF) return VF.result;
                try {
                  const VF = document.createElement("canvas");
                  VF.width = FF.naturalWidth, VF.height = FF.naturalHeight;
                  const UF = VF.getContext("2d");
                  if (!UF) return LF;
                  UF.drawImage(FF, 0, 0);
                  const ZF = VF.toDataURL(yF || "image/webp", null != EF ? EF : .4),
                    pF = LF.length > ZF.length ? ZF : LF;
                  if (IL.size >= 10) {
                    const FF = IL.keys().next().value;
                    void 0 !== FF && IL.delete(FF)
                  }
                  return IL.set(LF, {
                    type: yF,
                    quality: EF,
                    result: pF
                  }), pF
                } catch (FF) {
                  return LF
                }
              }(VF, yF, UF.type, UF.quality)), sL(FF, UF)
            }
            if ("image" === LF) return sL(yF, UF)
          }
          return yF
        }
        if ("xlink:href" === yF && "#" !== EF[0]) {
          const yF = BL(FF, EF);
          return "image" === LF && yF.startsWith("data:") ? sL(yF, UF) : yF
        }
        return "background" !== yF || "table" !== LF && "td" !== LF && "th" !== LF ? "srcset" === yF ? function(FF, LF) {
          if ("" === LF.trim()) return LF;
          let yF = 0;

          function EF(FF) {
            let EF;
            const VF = FF.exec(LF.substring(yF));
            return VF ? (EF = VF[0], yF += EF.length, EF) : ""
          }
          const VF = [];
          for (; EF(hL), LF.length > yF;) {
            let UF = EF(mL);
            if ("," === UF.slice(-1)) UF = BL(FF, UF.substring(0, UF.length - 1)), VF.push(UF);
            else {
              let EF = "";
              UF = BL(FF, UF);
              let ZF = !1;
              for (;;) {
                const FF = LF.charAt(yF);
                if ("" === FF) {
                  VF.push((UF + EF).trim());
                  break
                }
                if (ZF) ")" === FF && (ZF = !1);
                else {
                  if ("," === FF) {
                    yF += 1, VF.push((UF + EF).trim());
                    break
                  }
                  "(" === FF && (ZF = !0)
                }
                EF += FF, yF += 1
              }
            }
          }
          return VF.join(", ")
        }(FF, EF) : "style" === yF ? kL(EF, oL(FF)) : "object" === LF && "data" === yF ? BL(FF, EF) : EF : BL(FF, EF)
      }

      function lL(FF, LF, yF) {
        return ("video" === FF || "audio" === FF) && "autoplay" === ML(LF)
      }

      function OL(FF) {
        return "string" == typeof FF && ML(FF).split(/\s+/).includes("stylesheet")
      }

      function jL(FF, LF, yF) {
        if (!FF) return !1;
        if (FF.nodeType !== FF.ELEMENT_NODE) return !!yF && jL(tF.parentNode(FF), LF, yF);
        for (let EF = FF.classList.length; EF--;)
          if (LF.test(FF.classList[EF])) return !0;
        return !!yF && jL(tF.parentNode(FF), LF, yF)
      }

      function YL(FF, LF, yF, EF) {
        let VF;
        if (UL(FF)) {
          if (VF = FF, !tF.childNodes(VF).length) return !1
        } else {
          if (null === tF.parentElement(FF)) return !1;
          VF = tF.parentElement(FF)
        }
        try {
          if ("string" == typeof LF) {
            if (EF) {
              if (VF.closest(`.${LF}`)) return !0
            } else if (VF.classList.contains(LF)) return !0
          } else if (jL(VF, LF, EF)) return !0;
          if (yF)
            if (EF) {
              if (VF.closest(yF)) return !0
            } else if (VF.matches(yF)) return !0
        } catch (FF) {}
        return !1
      }

      function xL(FF, LF, yF) {
        const EF = FF.removeEventListener;
        "function" == typeof EF && EF.call(FF, LF, yF)
      }
      var TL = new Map;

      function iL(FF, LF) {
        return Array.from(FF.styleSheets).find((FF => FF.href === LF))
      }

      function dL(FF) {
        return null == FF ? "" : FF.toLowerCase()
      }
      var Fy = !1,
        Ly = !1;

      function yy(FF, LF) {
        const {
          doc: yF,
          mirror: EF,
          blockClass: VF,
          blockSelector: UF,
          maskTextClass: ZF,
          maskTextSelector: pF,
          skipChild: uF = !1,
          inlineStylesheet: HF = !0,
          maskInputOptions: NF = {},
          maskTextFn: rF,
          maskInputFn: AF,
          maskAllElementAttributes: JF = !1,
          maskAttributeFn: GF,
          slimDOMOptions: eF,
          dataURLOptions: bF = {},
          inlineImages: vF = !1,
          recordCanvas: QF = !1,
          canvasMaskingConfigured: MF,
          onSerialize: wF,
          onIframeLoad: aF,
          iframeLoadTimeout: RF = 5e3,
          onIframeListenerRegistered: qF,
          onStylesheetLoad: gF,
          stylesheetLoadTimeout: fF = 5e3,
          keepIframeSrcFn: XF = () => !1,
          newlyAddedElement: kF = !1,
          depth: PF = 0,
          maxDepth: nF = 50
        } = LF;
        let {
          needsMask: IF
        } = LF, {
          preserveWhiteSpace: DF = !0
        } = LF;
        if (PF >= nF) return Ly = !0, Fy || (Fy = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${nF}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        IF || (IF = YL(FF, ZF, pF, void 0 === IF)), WF > 0 && (mF.nodeCount += 1);
        const KF = function(FF, LF) {
          const {
            doc: yF,
            mirror: EF,
            blockClass: VF,
            blockSelector: UF,
            needsMask: ZF,
            inlineStylesheet: pF,
            maskInputOptions: uF = {},
            maskTextFn: HF,
            maskInputFn: NF,
            maskAllElementAttributes: rF = !1,
            maskAttributeFn: AF,
            dataURLOptions: JF = {},
            inlineImages: GF,
            recordCanvas: eF,
            canvasMaskingConfigured: bF,
            keepIframeSrcFn: vF,
            newlyAddedElement: QF = !1
          } = LF, MF = function(FF, LF) {
            if (!LF.hasNode(FF)) return;
            const yF = LF.getId(FF);
            return 1 === yF ? void 0 : yF
          }(yF, EF);
          switch (FF.nodeType) {
            case FF.DOCUMENT_NODE:
              return "CSS1Compat" !== FF.compatMode ? {
                type: CF.Document,
                childNodes: [],
                compatMode: FF.compatMode
              } : {
                type: CF.Document,
                childNodes: []
              };
            case FF.DOCUMENT_TYPE_NODE:
              return {
                type: CF.DocumentType, name: FF.name, publicId: FF.publicId, systemId: FF.systemId, rootId: MF
              };
            case FF.ELEMENT_NODE:
              return function(FF, LF) {
                const {
                  doc: yF,
                  blockClass: EF,
                  blockSelector: VF,
                  inlineStylesheet: UF,
                  maskInputOptions: ZF = {},
                  maskInputFn: pF,
                  maskAllElementAttributes: uF = !1,
                  maskAttributeFn: HF,
                  dataURLOptions: NF = {},
                  inlineImages: rF,
                  recordCanvas: AF,
                  canvasMaskingConfigured: JF,
                  keepIframeSrcFn: GF,
                  newlyAddedElement: eF = !1,
                  rootId: bF
                } = LF, vF = function(FF, LF, yF) {
                  try {
                    if ("string" == typeof LF) {
                      if (FF.classList.contains(LF)) return !0
                    } else
                      for (let yF = FF.classList.length; yF--;)
                        if (LF.test(FF.classList[yF])) return !0;
                    if (yF) return FF.matches(yF)
                  } catch (FF) {}
                  return !1
                }(FF, EF, VF), QF = function(FF) {
                  if (FF instanceof HTMLFormElement) return "form";
                  const LF = ML(FF.tagName);
                  return WL.test(LF) ? "div" : LF
                }(FF), MF = new Set;
                let wF = {};
                const aF = FF.attributes.length;
                for (let CF = 0; aF > CF; CF++) {
                  const LF = FF.attributes[CF];
                  lL(QF, LF.name) || (wF[LF.name] = SL(yF, QF, ML(LF.name), LF.value, FF, NF))
                }
                if ("link" === QF && UF && !vF && OL(wF.rel)) {
                  let LF = FF.sheet;
                  if (!LF) {
                    const EF = function(FF) {
                      return FF.href
                    }(FF);
                    EF && (LF = iL(yF, EF), !LF && EF.includes(".css")) && (LF = iL(yF, window.location.origin + "/" + EF.replace(window.location.href, "")))
                  }
                  let EF = null;
                  LF && (dF(LF) ? WF > 0 && (BF.push(FF), oF += 1) : EF = rL(LF)), EF && (delete wF.rel, delete wF.href, wF._cssText = EF)
                }
                var RF;
                if ("style" === QF && FF.sheet && !(FF.innerText || tF.textContent(FF) || "").trim().length) {
                  const LF = TF((() => rL(FF.sheet)));
                  LF && (wF._cssText = LF)
                }
                if ("input" === QF || "textarea" === QF || "select" === QF) {
                  const LF = FF.value,
                    yF = FF.checked;
                  "radio" !== wF.type && "checkbox" !== wF.type && "submit" !== wF.type && "button" !== wF.type && LF ? wF.value = QL({
                    element: FF,
                    type: qL(FF),
                    tagName: QF,
                    value: LF,
                    maskInputOptions: ZF,
                    maskInputFn: pF
                  }) : yF && (wF.checked = yF)
                }
                if ("option" === QF && (FF.selected && !ZF.select ? wF.selected = !0 : delete wF.selected), "dialog" === QF && FF.open) {
                  try {
                    wF.rr_open_mode = FF.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (FF) {
                    wF.rr_open_mode = "modal", wF.ph_rr_could_not_detect_modal = !0
                  }
                  MF.add("rr_open_mode")
                }
                if ("canvas" === QF && AF && !(null == JF ? void 0 : JF())) try {
                  if ("2d" === FF.__context)(function(FF) {
                    const LF = FF.getContext("2d");
                    if (!LF) return !0;
                    for (let yF = 0; FF.width > yF; yF += 50)
                      for (let EF = 0; FF.height > EF; EF += 50) {
                        const VF = LF.getImageData,
                          UF = RL in VF ? VF[RL] : VF;
                        let ZF;
                        try {
                          ZF = UF.call(LF, yF, EF, Math.min(50, FF.width - yF), Math.min(50, FF.height - EF))
                        } catch (FF) {
                          return !1
                        }
                        if (new Uint32Array(ZF.data.buffer).some((FF => 0 !== FF))) return !1
                      }
                    return !0
                  })(FF) || (wF.rr_dataURL = FF.toDataURL(NF.type, NF.quality));
                  else if (!("__context" in FF)) {
                    const LF = FF.toDataURL(NF.type, NF.quality),
                      EF = yF.createElement("canvas");
                    EF.width = FF.width, EF.height = FF.height, LF !== EF.toDataURL(NF.type, NF.quality) && (wF.rr_dataURL = LF)
                  }
                } catch (FF) {
                  "SecurityError" === (null == (RF = FF) ? void 0 : RF.name) ? cL || (cL = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", RF)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", RF)
                }
                let qF, gF = !1;
                if ("img" === QF && rF) {
                  PL || (PL = yF.createElement("canvas"), nL = PL.getContext("2d"));
                  const LF = FF,
                    EF = LF.currentSrc || LF.getAttribute("src") || "<unknown-src>",
                    VF = LF.crossOrigin,
                    UF = (LF, yF) => gF ? aL({
                      element: FF,
                      name: LF,
                      value: yF,
                      maskAllElementAttributes: uF,
                      maskAttributeFn: HF
                    }) : yF,
                    ZF = () => {
                      xL(LF, "load", ZF);
                      try {
                        PL.width = LF.naturalWidth, PL.height = LF.naturalHeight, nL.drawImage(LF, 0, 0);
                        const FF = PL.toDataURL(NF.type, NF.quality);
                        wF.rr_dataURL = UF("rr_dataURL", FF)
                      } catch (FF) {
                        if ("anonymous" !== LF.crossOrigin) return LF.crossOrigin = "anonymous", void(LF.complete && 0 !== LF.naturalWidth ? ZF() : LF.addEventListener("load", ZF));
                        console.warn(`Cannot inline img src=${EF}! Error: ${FF}`)
                      }
                      "anonymous" === LF.crossOrigin && (VF ? wF.crossOrigin = UF("crossOrigin", VF) : LF.removeAttribute("crossorigin"))
                    };
                  LF.complete && 0 !== LF.naturalWidth ? ZF() : LF.addEventListener("load", ZF)
                }
                if ("audio" === QF || "video" === QF) {
                  const LF = wF;
                  LF.rr_mediaState = FF.paused ? "paused" : "played", MF.add("rr_mediaState"), LF.rr_mediaCurrentTime = FF.currentTime, LF.rr_mediaPlaybackRate = FF.playbackRate, LF.rr_mediaMuted = FF.muted, LF.rr_mediaLoop = FF.loop, LF.rr_mediaVolume = FF.volume
                }
                if (eF || (FF.scrollLeft && (wF.rr_scrollLeft = FF.scrollLeft), FF.scrollTop && (wF.rr_scrollTop = FF.scrollTop)), vF) {
                  var fF, XF, kF;
                  const {
                    width: LF,
                    height: EF,
                    left: VF,
                    top: UF
                  } = FF.getBoundingClientRect(), ZF = null === (fF = yF.defaultView) || void 0 === fF ? void 0 : fF.getComputedStyle(FF);
                  wF = {
                    class: wF.class,
                    rr_width: `${LF}px`,
                    rr_height: `${EF}px`,
                    rr_left: `${Math.floor(VF+((null===(XF=yF.defaultView)||void 0===XF?void 0:XF.scrollX)||0))}px`,
                    rr_top: `${Math.floor(UF+((null===(kF=yF.defaultView)||void 0===kF?void 0:kF.scrollY)||0))}px`
                  }, MF.add("rr_width"), MF.add("rr_height"), MF.add("rr_left"), MF.add("rr_top"), ZF && (wF.rr_position = ZF.position || "static", MF.add("rr_position"), ZF.transform && "none" !== ZF.transform && (wF.rr_transform = ZF.transform, MF.add("rr_transform")), ZF.display && ZF.display.startsWith("inline") && (wF.rr_display = ZF.display, MF.add("rr_display")))
                }
                if ("iframe" !== QF || GF(wF.src) || (FF.contentDocument || (wF.rr_src = wF.src), delete wF.src), uF || HF)
                  for (const [CF, tF] of Object.entries(wF)) "string" != typeof tF && null !== tF || (wF[CF] = aL({
                    element: FF,
                    name: CF,
                    value: tF,
                    maskAllElementAttributes: uF,
                    maskAttributeFn: HF,
                    isGenerated: MF.has(CF)
                  }));
                gF = !0;
                try {
                  customElements.get(QF) && (qF = !0)
                } catch (FF) {}
                return {
                  type: CF.Element,
                  tagName: QF,
                  attributes: wF,
                  childNodes: [],
                  isSVG: (PF = FF, Boolean("svg" === PF.tagName || PF.ownerSVGElement) || void 0),
                  needBlock: vF,
                  rootId: bF,
                  isCustom: qF
                };
                var PF
              }(FF, {
                doc: yF,
                blockClass: VF,
                blockSelector: UF,
                inlineStylesheet: pF,
                maskInputOptions: uF,
                maskInputFn: NF,
                maskAllElementAttributes: rF,
                maskAttributeFn: AF,
                dataURLOptions: JF,
                inlineImages: GF,
                recordCanvas: eF,
                canvasMaskingConfigured: bF,
                keepIframeSrcFn: vF,
                newlyAddedElement: QF,
                rootId: MF
              });
            case FF.TEXT_NODE:
              return function(FF, LF) {
                const {
                  needsMask: yF,
                  maskTextFn: EF,
                  rootId: VF
                } = LF, UF = tF.parentNode(FF), ZF = UF && UF.tagName;
                let pF = tF.textContent(FF);
                const uF = "STYLE" === ZF || void 0,
                  HF = "SCRIPT" === ZF || void 0;
                if (uF && pF) {
                  try {
                    var NF;
                    if (FF.nextSibling || FF.previousSibling);
                    else if (dF(UF.sheet));
                    else if (null === (NF = UF.sheet) || void 0 === NF ? void 0 : NF.cssRules) {
                      const FF = rL(UF.sheet);
                      FF && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(FF) && (pF = FF)
                    }
                  } catch (LF) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${LF}`, FF)
                  }
                  pF = kL(pF, oL(LF.doc))
                }
                return HF && (pF = "SCRIPT_PLACEHOLDER"), !uF && !HF && pF && yF && (pF = EF ? EF(pF, tF.parentElement(FF)) : pF.replace(/[\S]/g, "*")), {
                  type: CF.Text,
                  textContent: pF || "",
                  isStyle: uF,
                  rootId: VF
                }
              }(FF, {
                doc: yF,
                needsMask: ZF,
                maskTextFn: HF,
                rootId: MF
              });
            case FF.CDATA_SECTION_NODE:
              return {
                type: CF.CDATA, textContent: "", rootId: MF
              };
            case FF.COMMENT_NODE:
              return {
                type: CF.Comment, textContent: tF.textContent(FF) || "", rootId: MF
              };
            default:
              return !1
          }
        }(FF, {
          doc: yF,
          mirror: EF,
          blockClass: VF,
          blockSelector: UF,
          needsMask: IF,
          inlineStylesheet: HF,
          maskInputOptions: NF,
          maskTextFn: rF,
          maskInputFn: AF,
          maskAllElementAttributes: JF,
          maskAttributeFn: GF,
          dataURLOptions: bF,
          inlineImages: vF,
          recordCanvas: QF,
          canvasMaskingConfigured: MF,
          keepIframeSrcFn: XF,
          newlyAddedElement: kF
        });
        if (!KF) return console.warn(FF, "not serialized"), null;
        let cF;
        cF = EF.hasNode(FF) ? EF.getId(FF) : function(FF, LF) {
          if (LF.comment && FF.type === CF.Comment) return !0;
          if (FF.type === CF.Element) {
            if (LF.script && ("script" === FF.tagName || "link" === FF.tagName && ("preload" === FF.attributes.rel && "script" === FF.attributes.as || "modulepreload" === FF.attributes.rel) || "link" === FF.tagName && "prefetch" === FF.attributes.rel && "string" == typeof FF.attributes.href && "js" === function(FF) {
                var LF;
                let yF;
                try {
                  yF = new URL(FF, window.location.href)
                } catch (FF) {
                  return null
                }
                const EF = yF.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (LF = null == EF ? void 0 : EF[1]) && void 0 !== LF ? LF : null
              }(FF.attributes.href))) return !0;
            if (LF.headFavicon && ("link" === FF.tagName && "shortcut icon" === FF.attributes.rel || "meta" === FF.tagName && (dL(FF.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === dL(FF.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(dL(FF.attributes.rel))))) return !0;
            if ("meta" === FF.tagName) {
              if (LF.headMetaDescKeywords && dL(FF.attributes.name).match(/^description|keywords$/)) return !0;
              if (LF.headMetaSocial && (dL(FF.attributes.property).match(/^(og|twitter|fb):/) || dL(FF.attributes.name).match(/^(og|twitter):/) || "pinterest" === dL(FF.attributes.name))) return !0;
              if (LF.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(dL(FF.attributes.name))) return !0;
              if (LF.headMetaHttpEquiv && void 0 !== FF.attributes["http-equiv"]) return !0;
              if (LF.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(dL(FF.attributes.name)) || dL(FF.attributes.property).match(/^article:/) || dL(FF.attributes.property).match(/^product:/))) return !0;
              if (LF.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(dL(FF.attributes.name))) return !0
            }
          }
          return !1
        }(KF, eF) || !DF && KF.type === CF.Text && !KF.isStyle && !KF.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : KL();
        const hF = Object.assign(KF, {
          id: cF
        });
        if (EF.add(FF, hF), -2 === cF) return null;
        wF && wF(FF);
        let zF = !uF;
        if (hF.type === CF.Element) {
          zF = zF && !hF.needBlock, delete hF.needBlock;
          const LF = tF.shadowRoot(FF);
          LF && pL(LF) && (hF.isShadowHost = !0)
        }
        if ((hF.type === CF.Document || hF.type === CF.Element) && zF) {
          eF.headWhitespace && hF.type === CF.Element && "head" === hF.tagName && (DF = !1);
          const LF = {
            doc: yF,
            mirror: EF,
            blockClass: VF,
            blockSelector: UF,
            needsMask: IF,
            maskTextClass: ZF,
            maskTextSelector: pF,
            skipChild: uF,
            inlineStylesheet: HF,
            maskInputOptions: NF,
            maskTextFn: rF,
            maskInputFn: AF,
            maskAllElementAttributes: JF,
            maskAttributeFn: GF,
            slimDOMOptions: eF,
            dataURLOptions: bF,
            inlineImages: vF,
            recordCanvas: QF,
            canvasMaskingConfigured: MF,
            preserveWhiteSpace: DF,
            onSerialize: wF,
            onIframeLoad: aF,
            iframeLoadTimeout: RF,
            onIframeListenerRegistered: qF,
            onStylesheetLoad: gF,
            stylesheetLoadTimeout: fF,
            keepIframeSrcFn: XF,
            depth: PF + 1,
            maxDepth: nF
          };
          if (hF.type === CF.Element && "textarea" === hF.tagName && void 0 !== hF.attributes.value);
          else
            for (const yF of Array.from(tF.childNodes(FF))) {
              const FF = yy(yF, LF);
              FF && hF.childNodes.push(FF)
            }
          let kF = null;
          if (UL(FF) && (kF = tF.shadowRoot(FF)))
            for (const FF of Array.from(tF.childNodes(kF))) {
              const yF = yy(FF, LF);
              yF && (pL(kF) && (yF.isShadow = !0), hF.childNodes.push(yF))
            }
        }
        const sF = tF.parentNode(FF);
        if (sF && ZL(sF) && pL(sF) && (hF.isShadow = !0), hF.type === CF.Element && "iframe" === hF.tagName) {
          const LF = function(FF, LF, yF) {
            const EF = () => {},
              VF = FF.contentWindow;
            if (!VF) return EF;
            let UF;
            try {
              UF = VF.document.readyState
            } catch (FF) {
              return EF
            }
            const ZF = () => LF();
            if ("complete" !== UF) {
              let EF = !1,
                VF = null;
              const UF = () => {
                  EF || (EF = !0, null !== VF && (clearTimeout(VF), VF = null), xL(FF, "load", pF), FF.addEventListener("load", ZF), LF())
                },
                pF = () => UF();
              return VF = setTimeout(UF, yF), FF.addEventListener("load", pF), () => {
                null !== VF && (clearTimeout(VF), VF = null), EF ? xL(FF, "load", ZF) : (EF = !0, xL(FF, "load", pF))
              }
            }
            const pF = "about:blank";
            let uF;
            try {
              uF = VF.location.href
            } catch (FF) {
              return EF
            }
            if (uF !== pF || FF.src === pF || "" === FF.src) {
              const yF = setTimeout(LF, 0);
              return FF.addEventListener("load", ZF), () => {
                clearTimeout(yF), xL(FF, "load", ZF)
              }
            }
            return FF.addEventListener("load", ZF), () => {
              xL(FF, "load", ZF)
            }
          }(FF, (() => {
            const LF = FF.contentDocument;
            if (LF && aF) {
              const yF = yy(LF, {
                doc: LF,
                mirror: EF,
                blockClass: VF,
                blockSelector: UF,
                needsMask: IF,
                maskTextClass: ZF,
                maskTextSelector: pF,
                skipChild: !1,
                inlineStylesheet: HF,
                maskInputOptions: NF,
                maskTextFn: rF,
                maskInputFn: AF,
                maskAllElementAttributes: JF,
                maskAttributeFn: GF,
                slimDOMOptions: eF,
                dataURLOptions: bF,
                inlineImages: vF,
                recordCanvas: QF,
                canvasMaskingConfigured: MF,
                preserveWhiteSpace: DF,
                onSerialize: wF,
                onIframeLoad: aF,
                iframeLoadTimeout: RF,
                onIframeListenerRegistered: qF,
                onStylesheetLoad: gF,
                stylesheetLoadTimeout: fF,
                keepIframeSrcFn: XF,
                depth: PF + 1,
                maxDepth: nF
              });
              yF && aF(FF, yF)
            }
          }), RF);
          null == qF || qF(FF, LF)
        }
        return hF.type === CF.Element && "link" === hF.tagName && OL(hF.attributes.rel) && function(LF, uF, CF) {
          if (TL.has(LF)) return;
          let qF;
          try {
            qF = LF.sheet
          } catch (FF) {
            return
          }
          if (qF) return;
          const tF = new AbortController;
          let kF = !1;
          const WF = () => {
              if (!kF) {
                kF = !0;
                try {
                  (() => {
                    if (gF) {
                      const LF = yy(FF, {
                        doc: yF,
                        mirror: EF,
                        blockClass: VF,
                        blockSelector: UF,
                        needsMask: IF,
                        maskTextClass: ZF,
                        maskTextSelector: pF,
                        skipChild: !1,
                        inlineStylesheet: HF,
                        maskInputOptions: NF,
                        maskTextFn: rF,
                        maskInputFn: AF,
                        maskAllElementAttributes: JF,
                        maskAttributeFn: GF,
                        slimDOMOptions: eF,
                        dataURLOptions: bF,
                        inlineImages: vF,
                        recordCanvas: QF,
                        canvasMaskingConfigured: MF,
                        preserveWhiteSpace: DF,
                        onSerialize: wF,
                        onIframeLoad: aF,
                        iframeLoadTimeout: RF,
                        onStylesheetLoad: gF,
                        stylesheetLoadTimeout: fF,
                        keepIframeSrcFn: XF,
                        depth: PF,
                        maxDepth: nF
                      });
                      LF && gF(FF, LF)
                    }
                  })()
                } finally {
                  TL.delete(LF), tF.abort()
                }
              }
            },
            KF = setTimeout(WF, CF);
          tF.signal.addEventListener("abort", (() => clearTimeout(KF)), {
            once: !0
          }), LF.addEventListener("load", WF, {
            signal: tF.signal,
            once: !0
          }), TL.set(LF, tF)
        }(FF, 0, fF), hF
      }

      function Ey(FF) {
        return !0 === FF || "all" === FF ? {
          script: !0,
          comment: !0,
          headFavicon: !0,
          headWhitespace: !0,
          headMetaSocial: !0,
          headMetaRobots: !0,
          headMetaHttpEquiv: !0,
          headMetaVerification: !0,
          headMetaAuthorship: "all" === FF,
          headMetaDescKeywords: "all" === FF,
          headTitleMutations: "all" === FF
        } : !1 === FF ? {} : FF
      }
      var Vy = class FF {
        constructor() {
          VL(this, "parentElement", null), VL(this, "parentNode", null), VL(this, "ownerDocument", void 0), VL(this, "firstChild", null), VL(this, "lastChild", null), VL(this, "previousSibling", null), VL(this, "nextSibling", null), VL(this, "ELEMENT_NODE", 1), VL(this, "TEXT_NODE", 3), VL(this, "nodeType", void 0), VL(this, "nodeName", void 0), VL(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const FF = [];
          let LF = this.firstChild;
          for (; LF;) FF.push(LF), LF = LF.nextSibling;
          return FF
        }
        contains(LF) {
          if (!(LF instanceof FF)) return !1;
          if (LF.ownerDocument !== this.ownerDocument) return !1;
          if (LF === this) return !0;
          for (; LF.parentNode;) {
            if (LF.parentNode === this) return !0;
            LF = LF.parentNode
          }
          return !1
        }
        appendChild(FF) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(FF, LF) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(FF) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function Uy(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const EF = {
          capture: !0,
          passive: !0
        };
        return yF.addEventListener(FF, LF, EF), () => Zy(yF, FF, LF, EF)
      }

      function Zy(FF, LF, yF, EF) {
        py((() => {
          const VF = FF.removeEventListener;
          "function" == typeof VF && (void 0 !== EF ? VF.call(FF, LF, yF, EF) : VF.call(FF, LF, yF))
        }))
      }

      function py(FF) {
        try {
          FF()
        } catch (FF) {
          if (!(FF instanceof DOMException && "SecurityError" === FF.name)) throw FF
        }
      }

      function uy(FF) {
        FF.forEach((FF => {
          if ("function" == typeof FF) try {
            FF()
          } catch (FF) {}
        }))
      }
      var Hy = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        Ny = {
          map: {},
          getId: () => (console.warn(Hy), -1),
          Cz: () => (console.warn(Hy), null),
          removeNodeFromMap() {
            console.warn(Hy)
          },
          has: () => (console.warn(Hy), !1),
          reset() {
            console.warn(Hy)
          }
        };

      function ry(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          EF = null,
          VF = 0;
        return function() {
          for (var UF = arguments.length, ZF = new Array(UF), pF = 0; pF < UF; pF++) ZF[pF] = arguments[pF];
          const uF = Date.now();
          VF || !1 !== yF.leading || (VF = uF);
          const HF = LF - (uF - VF),
            NF = this;
          0 >= HF || HF > LF ? (EF && (clearTimeout(EF), EF = null), VF = uF, FF.apply(NF, ZF)) : EF || !1 === yF.trailing || (EF = setTimeout((() => {
            VF = !1 === yF.leading ? 0 : Date.now(), EF = null, FF.apply(NF, ZF)
          }), HF))
        }
      }

      function Ay(FF, LF, yF, EF) {
        let VF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const UF = VF.Object.getOwnPropertyDescriptor(FF, LF),
          ZF = () => Ay(FF, LF, UF || {}, !0);
        if (EF) return VF.Object.defineProperty(FF, LF, yF), ZF;
        const pF = function(FF) {
          let LF = "function" == typeof FF.setTimeout ? FF.setTimeout : void 0;
          try {
            var yF, EF;
            const VF = null === (yF = FF.Zone) || void 0 === yF || null === (EF = yF.__symbol__) || void 0 === EF ? void 0 : EF.call(yF, "setTimeout"),
              UF = VF ? FF[VF] : void 0;
            "function" == typeof UF && (LF = UF)
          } catch (FF) {}
          if (!LF) return () => {};
          const VF = LF;
          return LF => {
            try {
              VF.call(FF, LF, 0)
            } catch (FF) {}
          }
        }(VF);
        return VF.Object.defineProperty(FF, LF, {
          set(FF) {
            if (pF((() => {
                try {
                  yF.set.call(this, FF)
                } catch (FF) {}
              })), UF && UF.set) {
              if (UF.get) try {
                UF.get.call(this)
              } catch (FF) {
                return
              }
              UF.set.call(this, FF)
            }
          }
        }), ZF
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (Ny = new Proxy(Ny, {
        get: (FF, LF, yF) => ("map" === LF && console.warn(Hy), Reflect.get(FF, LF, yF))
      }));
      var Cy = Date.now;

      function Jy(FF) {
        var LF, yF, EF, VF;
        const UF = FF.document;
        return {
          left: UF.scrollingElement ? UF.scrollingElement.scrollLeft : void 0 !== FF.pageXOffset ? FF.pageXOffset : UF.documentElement.scrollLeft || (null == UF ? void 0 : UF.body) && (null === (LF = tF.parentElement(UF.body)) || void 0 === LF ? void 0 : LF.scrollLeft) || (null == UF || null === (yF = UF.body) || void 0 === yF ? void 0 : yF.scrollLeft) || 0,
          top: UF.scrollingElement ? UF.scrollingElement.scrollTop : void 0 !== FF.pageYOffset ? FF.pageYOffset : (null == UF ? void 0 : UF.documentElement.scrollTop) || (null == UF ? void 0 : UF.body) && (null === (EF = tF.parentElement(UF.body)) || void 0 === EF ? void 0 : EF.scrollTop) || (null == UF || null === (VF = UF.body) || void 0 === VF ? void 0 : VF.scrollTop) || 0
        }
      }

      function Gy() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function ey() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function by(FF) {
        return FF ? FF.nodeType === FF.ELEMENT_NODE ? FF : tF.parentElement(FF) : null
      }

      function vy(FF, LF, yF, EF) {
        if (!FF) return !1;
        const VF = by(FF);
        if (!VF) return !1;
        try {
          if ("string" == typeof LF) {
            if (VF.classList.contains(LF)) return !0;
            if (EF && null !== VF.closest("." + LF)) return !0
          } else if (jL(VF, LF, EF)) return !0
        } catch (FF) {}
        if (yF) {
          if (VF.matches(yF)) return !0;
          if (EF && null !== VF.closest(yF)) return !0
        }
        return !1
      }

      function Qy(FF, LF, yF) {
        return !("TITLE" !== FF.tagName || !yF.headTitleMutations) || -2 === LF.getId(FF)
      }

      function My(FF, LF) {
        if (ZL(FF)) return !1;
        const yF = LF.getId(FF);
        if (!LF.has(yF)) return !0;
        const EF = tF.parentNode(FF);
        return (!EF || EF.nodeType !== FF.DOCUMENT_NODE) && (!EF || My(EF, LF))
      }

      function wy(FF) {
        return Boolean(FF.changedTouches)
      }

      function ay(FF, LF) {
        return Boolean("IFRAME" === FF.nodeName && LF.getMeta(FF))
      }

      function Ry(FF, LF) {
        return Boolean("LINK" === FF.nodeName && FF.nodeType === FF.ELEMENT_NODE && FF.getAttribute && "stylesheet" === FF.getAttribute("rel") && LF.getMeta(FF))
      }

      function qy(FF) {
        return !!FF && (FF instanceof Vy && "shadowRoot" in FF ? Boolean(FF.shadowRoot) : Boolean(tF.shadowRoot(FF)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (Cy = () => (new Date).getTime());
      var gy = class {
        constructor() {
          VL(this, "id", 1), VL(this, "styleIDMap", new WeakMap), VL(this, "idStyleMap", new Map)
        }
        getId(FF) {
          var LF;
          return null !== (LF = this.styleIDMap.get(FF)) && void 0 !== LF ? LF : -1
        }
        has(FF) {
          return this.styleIDMap.has(FF)
        }
        add(FF, LF) {
          if (this.has(FF)) return this.getId(FF);
          let yF;
          return yF = void 0 === LF ? this.id++ : LF, this.styleIDMap.set(FF, yF), this.idStyleMap.set(yF, FF), yF
        }
        getStyle(FF) {
          return this.idStyleMap.get(FF) || null
        }
        reset() {
          this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
        }
        generateId() {
          return this.id++
        }
      };

      function fy(FF) {
        var LF;
        let yF = null;
        return "getRootNode" in FF && (null === (LF = tF.getRootNode(FF)) || void 0 === LF ? void 0 : LF.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && tF.host(tF.getRootNode(FF)) && (yF = tF.host(tF.getRootNode(FF))), yF
      }

      function ty(FF) {
        const LF = FF.ownerDocument;
        if (!LF) return !1;
        if (tF.contains(LF, FF)) return !0;
        const yF = tF.isConnected(FF);
        return "boolean" == typeof yF ? yF : function(FF) {
          const LF = FF.ownerDocument;
          if (!LF) return !1;
          const yF = function(FF) {
            let LF, yF = FF;
            for (; LF = fy(yF);) yF = LF;
            return yF
          }(FF);
          return tF.contains(LF, yF)
        }(FF)
      }

      function Xy(FF) {
        return "__ln" in FF
      }
      var ky, Py = class {
          constructor() {
            VL(this, "length", 0), VL(this, "head", null), VL(this, "tail", null)
          }
          get(FF) {
            if (FF >= this.length) throw new Error("Position outside of list range");
            let LF = this.head;
            for (let yF = 0; FF > yF; yF++) LF = (null == LF ? void 0 : LF.next) || null;
            return LF
          }
          addNode(FF) {
            const LF = {
              value: FF,
              previous: null,
              next: null
            };
            if (FF.__ln = LF, FF.previousSibling && Xy(FF.previousSibling)) {
              const yF = FF.previousSibling.__ln.next;
              LF.next = yF, LF.previous = FF.previousSibling.__ln, FF.previousSibling.__ln.next = LF, yF && (yF.previous = LF)
            } else if (FF.nextSibling && Xy(FF.nextSibling) && FF.nextSibling.__ln.previous) {
              const yF = FF.nextSibling.__ln.previous;
              LF.previous = yF, LF.next = FF.nextSibling.__ln, FF.nextSibling.__ln.previous = LF, yF && (yF.next = LF)
            } else this.head && (this.head.previous = LF), LF.next = this.head, this.head = LF;
            null === LF.next && (this.tail = LF), this.length++
          }
          removeNode(FF) {
            const LF = FF.__ln;
            this.head && (LF.previous ? (LF.previous.next = LF.next, LF.next ? LF.next.previous = LF.previous : this.tail = LF.previous) : (this.head = LF.next, this.head ? this.head.previous = null : this.tail = null), FF.__ln && delete FF.__ln, this.length--)
          }
        },
        ny = (FF, LF) => `${FF}@${LF}`,
        Iy = class {
          constructor() {
            VL(this, "frozen", !1), VL(this, "locked", !1), VL(this, "texts", []), VL(this, "attributes", []), VL(this, "attributeMap", new WeakMap), VL(this, "generatedAttributes", new WeakMap), VL(this, "removes", []), VL(this, "mapRemoves", new Set), VL(this, "movedMap", {}), VL(this, "addedSet", new Set), VL(this, "movedSet", new Set), VL(this, "droppedSet", new Set), VL(this, "removesSubTreeCache", new Set), VL(this, "mutationCb", void 0), VL(this, "blockClass", void 0), VL(this, "blockSelector", void 0), VL(this, "maskTextClass", void 0), VL(this, "maskTextSelector", void 0), VL(this, "inlineStylesheet", void 0), VL(this, "maskInputOptions", void 0), VL(this, "maskTextFn", void 0), VL(this, "maskInputFn", void 0), VL(this, "maskAllElementAttributes", void 0), VL(this, "maskAttributeFn", void 0), VL(this, "keepIframeSrcFn", void 0), VL(this, "recordCanvas", void 0), VL(this, "canvasMaskingConfigured", void 0), VL(this, "inlineImages", void 0), VL(this, "slimDOMOptions", void 0), VL(this, "dataURLOptions", void 0), VL(this, "doc", void 0), VL(this, "mirror", void 0), VL(this, "iframeManager", void 0), VL(this, "stylesheetManager", void 0), VL(this, "shadowDomManager", void 0), VL(this, "canvasManager", void 0), VL(this, "processedNodeManager", void 0), VL(this, "unattachedDoc", void 0), VL(this, "canvasManagerReleased", !1), VL(this, "processMutations", (FF => {
              FF.forEach(this.processMutation), this.emit()
            })), VL(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const FF = XF(),
                LF = IF();
              try {
                this.processBufferedMutations()
              } finally {
                yF = XF() - FF, EF = LF, WF > 0 || DF(yF, null != EF ? EF : kF) || yF > SF.slowestBatchMs && (SF.slowestBatchMs = yF)
              }
              var yF, EF
            })), VL(this, "processBufferedMutations", (() => {
              const FF = [],
                LF = new Set,
                yF = new Py,
                EF = FF => {
                  let LF = FF,
                    yF = -2;
                  for (; - 2 === yF;) LF = LF && LF.nextSibling, yF = LF && this.mirror.getId(LF);
                  return yF
                };
              let VF;
              const UF = UF => {
                var ZF;
                const pF = tF.parentNode(UF);
                if (!pF || !ty(UF) || "TEXTAREA" === pF.tagName) return;
                if (this.isBlockedAtEmission(pF)) return;
                const uF = ZL(pF) ? this.mirror.getId(fy(UF)) : this.mirror.getId(pF),
                  HF = EF(UF);
                if (-1 === uF || -1 === HF) return yF.addNode(UF);
                null !== (ZF = VF) && void 0 !== ZF || (VF = {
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
                  onSerialize: FF => {
                    ay(FF, this.mirror) && this.iframeManager.addIframe(FF), Ry(FF, this.mirror) && this.stylesheetManager.trackLinkElement(FF), qy(FF) && !vy(FF, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(tF.shadowRoot(FF), this.doc)
                  },
                  onIframeLoad: (FF, LF) => {
                    this.iframeManager.attachIframe(FF, LF), this.shadowDomManager.observeAttachShadow(FF)
                  },
                  onIframeListenerRegistered: (FF, LF) => {
                    this.iframeManager.registerLoadListenerDisposer(FF, LF)
                  },
                  onStylesheetLoad: (FF, LF) => {
                    this.stylesheetManager.attachLinkElement(FF, LF)
                  }
                });
                const NF = yy(UF, VF);
                NF && (FF.push({
                  parentId: uF,
                  nextId: HF,
                  node: NF
                }), LF.add(NF.id))
              };
              for (const uF of this.mapRemoves) this.mapRemoves.delete(uF), this.mirror.removeNodeFromMap(uF);
              for (const uF of this.movedSet) Wy(this.removesSubTreeCache, uF) && !this.movedSet.has(tF.parentNode(uF)) || UF(uF);
              for (const uF of this.addedSet) Ky(this.droppedSet, uF) || Wy(this.removesSubTreeCache, uF) ? Ky(this.movedSet, uF) ? UF(uF) : this.droppedSet.add(uF) : UF(uF);
              let ZF = null;
              for (; yF.length;) {
                let FF = null;
                if (ZF) {
                  const LF = this.mirror.getId(tF.parentNode(ZF.value)),
                    yF = EF(ZF.value); - 1 !== LF && -1 !== yF && (FF = ZF)
                }
                if (!FF) {
                  let LF = yF.tail;
                  for (; LF;) {
                    const yF = LF;
                    if (LF = LF.previous, yF) {
                      const LF = this.mirror.getId(tF.parentNode(yF.value));
                      if (-1 === EF(yF.value)) continue;
                      if (-1 !== LF) {
                        FF = yF;
                        break
                      } {
                        const LF = tF.parentNode(yF.value);
                        if (LF && LF.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const EF = tF.host(LF);
                          if (-1 !== this.mirror.getId(EF)) {
                            FF = yF;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!FF) {
                  for (; yF.head;) yF.removeNode(yF.head.value);
                  break
                }
                ZF = FF.previous, yF.removeNode(FF.value), UF(FF.value)
              }
              const pF = {
                texts: this.texts.filter((FF => !this.isBlockedAtEmission(FF.node))).map((FF => {
                  const LF = FF.node,
                    yF = tF.parentNode(LF);
                  return yF && "TEXTAREA" === yF.tagName && this.genTextAreaValueMutation(yF), {
                    id: this.mirror.getId(LF),
                    value: FF.value
                  }
                })).filter((FF => !LF.has(FF.id))).filter((FF => this.mirror.has(FF.id))),
                attributes: this.attributes.filter((FF => !this.isBlockedAtEmission(FF.node))).map((FF => {
                  const {
                    attributes: LF
                  } = FF;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof LF.style) {
                    const yF = JSON.stringify(FF.styleDiff),
                      EF = JSON.stringify(FF._unchangedStyles);
                    LF.style.length > yF.length && (yF + EF).split("var(").length === LF.style.split("var(").length && (LF.style = FF.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [EF, VF] of Object.entries(LF))
                      if ("string" == typeof VF || null === VF) {
                        var yF;
                        LF[EF] = aL({
                          element: FF.node,
                          name: EF,
                          value: VF,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (yF = this.generatedAttributes.get(FF.node)) || void 0 === yF ? void 0 : yF.has(EF)
                        })
                      } return {
                    id: this.mirror.getId(FF.node),
                    attributes: LF
                  }
                })).filter((FF => !LF.has(FF.id))).filter((FF => this.mirror.has(FF.id))),
                removes: this.removes,
                adds: FF
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (pF.texts.length || pF.attributes.length || pF.removes.length || pF.adds.length) && this.mutationCb(pF)
            })), VL(this, "bufferBelongsToIframe", (FF => this.doc === FF.contentDocument)), VL(this, "genTextAreaValueMutation", (FF => {
              let LF = this.attributeMap.get(FF);
              LF || (LF = {
                node: FF,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(LF), this.attributeMap.set(FF, LF));
              const yF = Array.from(tF.childNodes(FF), (FF => tF.textContent(FF) || "")).join("");
              LF.attributes.value = QL({
                element: FF,
                maskInputOptions: this.maskInputOptions,
                tagName: FF.tagName,
                type: qL(FF),
                value: yF,
                maskInputFn: this.maskInputFn
              })
            })), VL(this, "processMutation", (FF => {
              if (!Qy(FF.target, this.mirror, this.slimDOMOptions)) switch (FF.type) {
                case "characterData": {
                  const LF = tF.textContent(FF.target);
                  vy(FF.target, this.blockClass, this.blockSelector, !1) || LF === FF.oldValue || this.texts.push({
                    value: YL(FF.target, this.maskTextClass, this.maskTextSelector, !0) && LF ? this.maskTextFn ? this.maskTextFn(LF, by(FF.target)) : LF.replace(/[\S]/g, "*") : LF,
                    node: FF.target
                  });
                  break
                }
                case "attributes": {
                  var LF;
                  const EF = FF.target,
                    VF = ML(EF.tagName),
                    UF = FF.attributeName,
                    ZF = null !== (LF = FF.attributeNamespace) && void 0 !== LF ? LF : null;
                  let pF = function(FF, LF, yF) {
                      if (!yF) return LF;
                      const EF = FF.getAttributeNodeNS(yF, LF);
                      if (EF) return EF.name;
                      if ("http://www.w3.org/1999/xlink" === yF) return `xlink:${LF}`;
                      if ("http://www.w3.org/XML/1998/namespace" === yF) return `xml:${LF}`;
                      if ("http://www.w3.org/2000/xmlns/" === yF) return "xmlns" === LF ? LF : `xmlns:${LF}`;
                      const VF = FF.lookupPrefix(yF);
                      return VF ? `${VF}:${LF}` : LF
                    }(EF, UF, ZF),
                    uF = ZF ? EF.getAttributeNS(ZF, UF) : FF.target.getAttribute(UF);
                  if ("value" === pF) {
                    const FF = EF,
                      LF = qL(FF);
                    uF = QL({
                      element: FF,
                      maskInputOptions: this.maskInputOptions,
                      tagName: EF.tagName,
                      type: LF,
                      value: uF,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (vy(FF.target, this.blockClass, this.blockSelector, !1) || uF === FF.oldValue) return;
                  let HF = this.attributeMap.get(FF.target);
                  const NF = "iframe" === VF && "src" === pF;
                  if (NF && !this.keepIframeSrcFn(uF) && EF.contentDocument) return;
                  if ("type" === pF && "input" === VF && "password" === (FF.oldValue || "").toLowerCase() && EF.setAttribute("data-rr-is-password", "true"), !lL(VF, pF)) {
                    var yF;
                    HF || (HF = {
                      node: FF.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(HF), this.attributeMap.set(FF.target, HF));
                    const LF = SL(this.doc, VF, ML(pF), uF, EF, this.dataURLOptions);
                    if (NF && !this.keepIframeSrcFn(uF) && (pF = "rr_src"), HF.attributes[pF] = LF, null === (yF = this.generatedAttributes.get(FF.target)) || void 0 === yF || yF.delete(pF), "style" === pF) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (FF) {
                        this.unattachedDoc = this.doc
                      }
                      const LF = this.unattachedDoc.createElement("span"),
                        yF = EF.style;
                      FF.oldValue && (LF.style.cssText = FF.oldValue);
                      for (const FF of Array.from(yF)) {
                        const EF = yF.getPropertyValue(FF),
                          VF = yF.getPropertyPriority(FF);
                        EF !== LF.style.getPropertyValue(FF) || VF !== LF.style.getPropertyPriority(FF) ? HF.styleDiff[FF] = "" === VF ? EF : [EF, VF] : HF._unchangedStyles[FF] = [EF, VF]
                      }
                      for (const FF of Array.from(LF.style)) "" === yF.getPropertyValue(FF) && (HF.styleDiff[FF] = !1)
                    } else if ("open" === pF && "dialog" === VF) {
                      HF.attributes.rr_open_mode = EF.matches("dialog:modal") ? "modal" : "non-modal";
                      let LF = this.generatedAttributes.get(FF.target);
                      LF || (LF = new Set, this.generatedAttributes.set(FF.target, LF)), LF.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (vy(FF.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === FF.target.tagName) return void this.genTextAreaValueMutation(FF.target);
                  FF.addedNodes.forEach((LF => this.genAdds(LF, FF.target))), FF.removedNodes.forEach((LF => {
                    const yF = this.mirror.getId(LF),
                      EF = ZL(FF.target) ? this.mirror.getId(tF.host(FF.target)) : this.mirror.getId(FF.target);
                    vy(FF.target, this.blockClass, this.blockSelector, !1) || Qy(LF, this.mirror, this.slimDOMOptions) || ! function(FF, LF) {
                      return -1 !== LF.getId(FF)
                    }(LF, this.mirror) || (this.addedSet.has(LF) ? (Dy(this.addedSet, LF), this.droppedSet.add(LF)) : this.addedSet.has(FF.target) && -1 === yF || My(FF.target, this.mirror) || (this.movedSet.has(LF) && this.movedMap[ny(yF, EF)] ? Dy(this.movedSet, LF) : (this.removes.push({
                      parentId: EF,
                      id: yF,
                      isShadow: !(!ZL(FF.target) || !pL(FF.target)) || void 0
                    }), function(FF, LF) {
                      const yF = [FF];
                      for (; yF.length;) {
                        const FF = yF.pop();
                        LF.has(FF) || (LF.add(FF), tF.childNodes(FF).forEach((FF => yF.push(FF))))
                      }
                    }(LF, this.removesSubTreeCache))), this.mapRemoves.add(LF))
                  }))
              }
            })), VL(this, "genAdds", ((FF, LF) => {
              if (!this.processedNodeManager.inOtherBuffer(FF, this)) {
                if (this.addedSet.has(FF)) return this.addedSet.delete(FF), void this.addedSet.add(FF);
                if (!this.movedSet.has(FF)) {
                  if (this.mirror.hasNode(FF)) {
                    if (Qy(FF, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(FF);
                    let yF = null;
                    LF && this.mirror.hasNode(LF) && (yF = this.mirror.getId(LF)), yF && -1 !== yF && (this.movedMap[ny(this.mirror.getId(FF), yF)] = !0)
                  } else this.addedSet.add(FF), this.droppedSet.delete(FF);
                  if (!vy(FF, this.blockClass, this.blockSelector, !1)) {
                    if (FF.nodeType === FF.TEXT_NODE) return;
                    const LF = tF.childNodes(FF);
                    for (let FF = 0, yF = LF.length; yF > FF; FF++) {
                      const yF = LF[FF];
                      yF && this.genAdds(yF)
                    }
                    if (qy(FF)) {
                      const LF = tF.childNodes(tF.shadowRoot(FF));
                      for (let yF = 0, EF = LF.length; EF > yF; yF++) {
                        const EF = LF[yF];
                        EF && (this.processedNodeManager.add(EF, this), this.genAdds(EF, FF))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(FF) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((LF => {
              this[LF] = FF[LF]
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
            for (const FF of this.mapRemoves) this.mapRemoves.delete(FF), this.mirror.removeNodeFromMap(FF)
          }
          isBlockedAtEmission(FF) {
            const LF = this.blockClass,
              yF = LF && "string" != typeof LF && (LF.global || LF.sticky) ? new RegExp(LF) : null;
            for (; FF;) {
              if (yF && (yF.lastIndex = 0), vy(FF, yF || LF, this.blockSelector, !0)) return !0;
              const EF = "getRootNode" in FF ? tF.getRootNode(FF) : null;
              FF = (null == EF ? void 0 : EF.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? tF.host(EF) : null
            }
            return !1
          }
        };

      function Dy(FF, LF) {
        const yF = [LF];
        for (; yF.length;) {
          const LF = yF.pop();
          if (FF.delete(LF), LF.nodeType === LF.TEXT_NODE) continue;
          const EF = tF.childNodes(LF);
          for (let FF = 0, VF = EF.length; VF > FF; FF++) {
            const LF = EF[FF];
            LF && yF.push(LF)
          }
        }
      }

      function Wy(FF, LF, yF) {
        return 0 !== FF.size && function(FF, LF) {
          const yF = tF.parentNode(LF);
          return !!yF && FF.has(yF)
        }(FF, LF)
      }

      function Ky(FF, LF) {
        if (0 === FF.size) return !1;
        let yF = tF.parentNode(LF);
        for (; yF;) {
          if (FF.has(yF)) return !0;
          yF = tF.parentNode(yF)
        }
        return !1
      }
      var cy = function(FF) {
          let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return ky ? function() {
            try {
              return FF(...arguments)
            } catch (FF) {
              if (ky && !0 === ky(FF, LF)) return;
              throw FF
            }
          } : FF
        },
        my = [];

      function hy(FF) {
        try {
          if ("composedPath" in FF) {
            const LF = FF.composedPath();
            if (LF.length) return LF[0]
          } else if ("path" in FF && FF.path.length) return FF.path[0]
        } catch (FF) {}
        return FF && FF.target
      }

      function zy(FF, LF) {
        const yF = new Iy;
        let EF;
        yF.init(FF);
        try {
          EF = new(gF())(cy(yF.processMutations.bind(yF)));
          const VF = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return FF.attributeFilter && FF.attributeFilter.length > 0 && (VF.attributeFilter = FF.attributeFilter), EF.observe(LF, VF), my.push(yF), {
            observer: EF,
            buffer: yF
          }
        } catch (FF) {
          try {
            null == EF || EF.disconnect(), yF.destroy(), yF.reset()
          } catch (FF) {}
          throw FF
        }
      }

      function By(FF) {
        let {
          scrollCb: LF,
          doc: yF,
          mirror: EF,
          blockClass: VF,
          blockSelector: UF,
          sampling: ZF
        } = FF;
        const pF = new Map,
          uF = FF => {
            const ZF = hy(FF);
            if (!ZF || vy(ZF, VF, UF, !0)) return;
            const uF = EF.getId(ZF);
            let HF, NF;
            if (ZF === yF && yF.defaultView) {
              const FF = Jy(yF.defaultView);
              HF = FF.left, NF = FF.top
            } else HF = ZF.scrollLeft, NF = ZF.scrollTop;
            const rF = `${HF},${NF}`;
            pF.get(uF) !== rF && (pF.set(uF, rF), LF({
              id: uF,
              x: HF,
              y: NF
            }))
          },
          HF = [Uy("scroll", cy(ry(cy((FF => uF(FF))), ZF.scroll || 100)), yF)];
        return "onscrollend" in yF && HF.push(Uy("scrollend", cy(uF), yF)), () => HF.forEach((FF => FF()))
      }

      function oy(FF, LF) {
        for (let yF = my.length - 1; yF >= 0; yF--) {
          const EF = my[yF];
          if (!EF) continue;
          let VF = EF.bufferBelongsToIframe(FF);
          !VF && LF && LF.has(EF.bufferDoc()) && (VF = !0), VF && (EF.reset(), my.splice(yF, 1))
        }
      }
      var sy = ["INPUT", "TEXTAREA", "SELECT"],
        Sy = new WeakMap;

      function ly(FF) {
        return function FF(LF, yF) {
          if (Ty("CSSGroupingRule") && LF.parentRule instanceof CSSGroupingRule || Ty("CSSMediaRule") && LF.parentRule instanceof CSSMediaRule || Ty("CSSSupportsRule") && LF.parentRule instanceof CSSSupportsRule || Ty("CSSConditionRule") && LF.parentRule instanceof CSSConditionRule) {
            const EF = Array.from(LF.parentRule.cssRules).indexOf(LF);
            return yF.unshift(EF), FF(LF.parentRule, yF)
          }
          if (LF.parentStyleSheet) {
            const FF = Array.from(LF.parentStyleSheet.cssRules).indexOf(LF);
            yF.unshift(FF)
          }
          return yF
        }(FF, [])
      }

      function Oy(FF, LF, yF) {
        let EF, VF;
        return FF ? (FF.ownerNode ? EF = LF.getId(FF.ownerNode) : VF = yF.getId(FF), {
          styleId: VF,
          id: EF
        }) : {}
      }

      function jy(FF, LF) {
        let {
          mirror: yF,
          stylesheetManager: EF
        } = FF;
        var VF, UF;
        let ZF = null;
        ZF = yF.getId("#document" === LF.nodeName ? LF : tF.host(LF));
        const pF = "#document" === LF.nodeName ? null === (VF = LF.defaultView) || void 0 === VF ? void 0 : VF.Document : null === (UF = LF.ownerDocument) || void 0 === UF || null === (UF = UF.defaultView) || void 0 === UF ? void 0 : UF.ShadowRoot,
          uF = (null == pF ? void 0 : pF.prototype) ? Object.getOwnPropertyDescriptor(null == pF ? void 0 : pF.prototype, "adoptedStyleSheets") : void 0;
        return null !== ZF && -1 !== ZF && pF && uF ? (Object.defineProperty(LF, "adoptedStyleSheets", {
          configurable: uF.configurable,
          enumerable: uF.enumerable,
          get() {
            var FF;
            return null === (FF = uF.get) || void 0 === FF ? void 0 : FF.call(this)
          },
          set(FF) {
            let LF;
            try {
              var yF;
              LF = null === (yF = uF.set) || void 0 === yF ? void 0 : yF.call(this, FF)
            } catch (FF) {
              if (FF && "object" == typeof FF && "NotAllowedError" === FF.name) return;
              throw FF
            }
            if (null !== ZF && -1 !== ZF) try {
              EF.adoptStyleSheets(FF, ZF)
            } catch (FF) {}
            return LF
          }
        }), cy((() => {
          Object.defineProperty(LF, "adoptedStyleSheets", {
            configurable: uF.configurable,
            enumerable: uF.enumerable,
            get: uF.get,
            set: uF.set
          })
        }))) : () => {}
      }
      var Yy = new Set;

      function xy(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const yF = FF.doc.defaultView;
        if (!yF) return () => {};
        let VF, UF;
        ! function(FF, LF) {
          const {
            mutationCb: yF,
            mousemoveCb: EF,
            mouseInteractionCb: VF,
            scrollCb: UF,
            viewportResizeCb: ZF,
            inputCb: pF,
            mediaInteractionCb: uF,
            styleSheetRuleCb: HF,
            styleDeclarationCb: NF,
            canvasMutationCb: rF,
            fontCb: AF,
            selectionCb: CF,
            customElementCb: JF
          } = FF;
          FF.mutationCb = function() {
            LF.mutation && LF.mutation(...arguments), yF(...arguments)
          }, FF.mousemoveCb = function() {
            LF.mousemove && LF.mousemove(...arguments), EF(...arguments)
          }, FF.mouseInteractionCb = function() {
            LF.mouseInteraction && LF.mouseInteraction(...arguments), VF(...arguments)
          }, FF.scrollCb = function() {
            LF.scroll && LF.scroll(...arguments), UF(...arguments)
          }, FF.viewportResizeCb = function() {
            LF.viewportResize && LF.viewportResize(...arguments), ZF(...arguments)
          }, FF.inputCb = function() {
            LF.input && LF.input(...arguments), pF(...arguments)
          }, FF.mediaInteractionCb = function() {
            LF.mediaInteaction && LF.mediaInteaction(...arguments), uF(...arguments)
          }, FF.styleSheetRuleCb = function() {
            LF.styleSheetRule && LF.styleSheetRule(...arguments), HF(...arguments)
          }, FF.styleDeclarationCb = function() {
            LF.styleDeclaration && LF.styleDeclaration(...arguments), NF(...arguments)
          }, FF.canvasMutationCb = function() {
            LF.canvasMutation && LF.canvasMutation(...arguments), rF(...arguments)
          }, FF.fontCb = function() {
            LF.font && LF.font(...arguments), AF(...arguments)
          }, FF.selectionCb = function() {
            LF.selection && LF.selection(...arguments), CF(...arguments)
          }, FF.customElementCb = function() {
            LF.customElement && LF.customElement(...arguments), JF(...arguments)
          }
        }(FF, LF);
        const ZF = [],
          pF = cy((() => {
            try {
              if (UF) try {
                UF.destroy(), UF.reset()
              } finally {
                const FF = my.indexOf(UF); - 1 !== FF && my.splice(FF, 1)
              }
              FF.shadowDomManager.resetForDoc(FF.doc), null == VF || VF.disconnect()
            } finally {
              uy(ZF)
            }
          })),
          rF = (FF, LF) => {
            const yF = cy((() => {
              try {
                return LF()
              } catch (LF) {
                throw Yy.add(FF), LF
              }
            }))();
            "function" == typeof yF && ZF.push(yF)
          };
        try {
          if (FF.recordDOM && rF("mutation", (() => {
              const LF = zy(FF, FF.doc);
              VF = LF.observer, UF = LF.buffer
            })), rF("move", (() => function(FF) {
              let {
                mousemoveCb: LF,
                sampling: yF,
                doc: EF,
                mirror: VF
              } = FF;
              if (!1 === yF.mousemove) return () => {};
              const UF = "number" == typeof yF.mousemove ? yF.mousemove : 50,
                ZF = "number" == typeof yF.mousemoveCallback ? yF.mousemoveCallback : 500;
              let pF, HF = [];
              const NF = ry(cy((FF => {
                  const yF = Date.now() - pF;
                  LF(HF.map((FF => (FF.timeOffset -= yF, FF))), FF), HF = [], pF = null
                })), ZF),
                rF = cy(ry(cy((FF => {
                  const LF = hy(FF),
                    {
                      clientX: yF,
                      clientY: EF
                    } = wy(FF) ? FF.changedTouches[0] : FF;
                  pF || (pF = Cy()), HF.push({
                    x: yF,
                    y: EF,
                    id: VF.getId(LF),
                    timeOffset: Cy() - pF
                  }), NF("undefined" != typeof DragEvent && FF instanceof DragEvent ? uF.Drag : FF instanceof MouseEvent ? uF.MouseMove : uF.TouchMove)
                })), UF, {
                  trailing: !1
                })),
                AF = [Uy("mousemove", rF, EF), Uy("touchmove", rF, EF), Uy("drag", rF, EF)];
              return cy((() => {
                AF.forEach((FF => FF()))
              }))
            }(FF))), rF("mouseInteraction", (() => function(FF) {
              let {
                mouseInteractionCb: LF,
                doc: yF,
                mirror: VF,
                blockClass: UF,
                blockSelector: ZF,
                sampling: pF
              } = FF;
              if (!1 === pF.mouseInteraction) return () => {};
              const uF = !0 === pF.mouseInteraction || void 0 === pF.mouseInteraction ? {} : pF.mouseInteraction,
                rF = [];
              let AF = null;
              return Object.keys(HF).filter((FF => Number.isNaN(Number(FF)) && !FF.endsWith("_Departed") && !1 !== uF[FF])).forEach((FF => {
                let pF = ML(FF);
                const uF = (FF => yF => {
                  const pF = hy(yF);
                  if (vy(pF, UF, ZF, !0)) return;
                  let uF = null,
                    rF = FF;
                  if ("pointerType" in yF) {
                    switch (yF.pointerType) {
                      case "mouse":
                        uF = NF.Mouse;
                        break;
                      case "touch":
                        uF = NF.Touch;
                        break;
                      case "pen":
                        uF = NF.Pen
                    }
                    uF === NF.Touch && (HF[FF] === HF.MouseDown ? rF = "TouchStart" : HF[FF] === HF.MouseUp && (rF = "TouchEnd"))
                  } else wy(yF) && (uF = NF.Touch);
                  null !== uF ? (AF = uF, (rF.startsWith("Touch") && uF === NF.Touch || rF.startsWith("Mouse") && uF === NF.Mouse) && (uF = null)) : HF[FF] === HF.Click && (uF = AF, AF = null);
                  const CF = wy(yF) ? yF.changedTouches[0] : yF;
                  if (!CF) return;
                  const JF = VF.getId(pF),
                    {
                      clientX: GF,
                      clientY: eF
                    } = CF;
                  cy(LF)(EF({
                    type: HF[rF],
                    id: JF,
                    x: GF,
                    y: eF
                  }, null !== uF && {
                    pointerType: uF
                  }))
                })(FF);
                if (window.PointerEvent) switch (HF[FF]) {
                  case HF.MouseDown:
                  case HF.MouseUp:
                    pF = pF.replace("mouse", "pointer");
                    break;
                  case HF.TouchStart:
                  case HF.TouchEnd:
                    return
                }
                rF.push(Uy(pF, uF, yF))
              })), cy((() => {
                rF.forEach((FF => FF()))
              }))
            }(FF))), rF("scroll", (() => By(FF))), rF("viewportResize", (() => function(FF, LF) {
              let {
                viewportResizeCb: yF
              } = FF, {
                win: EF
              } = LF, VF = -1, UF = -1;
              return Uy("resize", cy(ry(cy((() => {
                const FF = Gy(),
                  LF = ey();
                VF === FF && UF === LF || (yF({
                  width: Number(LF),
                  height: Number(FF)
                }), VF = FF, UF = LF)
              })), 200)), EF)
            }(FF, {
              win: yF
            }))), rF("input", (() => function(FF) {
              let {
                inputCb: LF,
                doc: yF,
                mirror: VF,
                blockClass: UF,
                blockSelector: ZF,
                ignoreClass: pF,
                ignoreSelector: uF,
                maskInputOptions: HF,
                maskInputFn: NF,
                sampling: rF,
                userTriggeredOnInput: AF
              } = FF;

              function CF(FF) {
                let LF = hy(FF);
                const EF = FF.isTrusted,
                  VF = yF.defaultView;
                if (LF && VF && !(LF instanceof VF.HTMLElement)) return;
                const rF = LF && LF.tagName;
                if (LF && "OPTION" === rF && (LF = tF.parentElement(LF)), !LF || !rF || 0 > sy.indexOf(rF) || vy(LF, UF, ZF, !0)) return;
                if (LF.classList.contains(pF) || uF && LF.matches(uF)) return;
                let CF = LF.value,
                  GF = !1;
                const eF = qL(LF) || "";
                "radio" === eF || "checkbox" === eF ? GF = LF.checked : (HF[rF.toLowerCase()] || HF[eF]) && (CF = QL({
                  element: LF,
                  maskInputOptions: HF,
                  tagName: rF,
                  type: eF,
                  value: CF,
                  maskInputFn: NF
                })), JF(LF, AF ? {
                  text: CF,
                  isChecked: GF,
                  userTriggered: EF
                } : {
                  text: CF,
                  isChecked: GF
                });
                const bF = LF.name;
                "radio" === eF && bF && GF && yF.querySelectorAll(`input[type="radio"][name="${bF}"]`).forEach((FF => {
                  if (FF !== LF) {
                    const LF = FF.value;
                    JF(FF, AF ? {
                      text: LF,
                      isChecked: !GF,
                      userTriggered: !1
                    } : {
                      text: LF,
                      isChecked: !GF
                    })
                  }
                }))
              }

              function JF(FF, yF) {
                const UF = Sy.get(FF);
                if (!UF || UF.text !== yF.text || UF.isChecked !== yF.isChecked) {
                  Sy.set(FF, yF);
                  const UF = VF.getId(FF);
                  cy(LF)(EF(EF({}, yF), {}, {
                    id: UF
                  }))
                }
              }
              const GF = ("last" === rF.input ? ["change"] : ["input", "change"]).map((FF => Uy(FF, cy(CF), yF))),
                eF = yF.defaultView;
              if (!eF) return () => {
                GF.forEach((FF => FF()))
              };
              const bF = eF.Object.getOwnPropertyDescriptor(eF.HTMLInputElement.prototype, "value");
              return bF && bF.set && GF.push(...[
                [eF.HTMLInputElement.prototype, "value"],
                [eF.HTMLInputElement.prototype, "checked"],
                [eF.HTMLSelectElement.prototype, "value"],
                [eF.HTMLTextAreaElement.prototype, "value"],
                [eF.HTMLSelectElement.prototype, "selectedIndex"],
                [eF.HTMLOptionElement.prototype, "selected"]
              ].map((FF => Ay(FF[0], FF[1], {
                set() {
                  cy(CF)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, eF)))), cy((() => {
                uy(GF)
              }))
            }(FF))), rF("mediaInteraction", (() => function(FF) {
              let {
                mediaInteractionCb: LF,
                blockClass: yF,
                blockSelector: EF,
                mirror: VF,
                sampling: UF,
                doc: ZF
              } = FF;
              const pF = cy((FF => ry(cy((UF => {
                  const ZF = hy(UF);
                  if (!ZF || vy(ZF, yF, EF, !0)) return;
                  const {
                    currentTime: pF,
                    volume: uF,
                    muted: HF,
                    playbackRate: NF,
                    loop: rF
                  } = ZF;
                  LF({
                    type: FF,
                    id: VF.getId(ZF),
                    currentTime: pF,
                    volume: uF,
                    muted: HF,
                    playbackRate: NF,
                    loop: rF
                  })
                })), UF.media || 500))),
                uF = [Uy("play", pF(AF.Play), ZF), Uy("pause", pF(AF.Pause), ZF), Uy("seeked", pF(AF.Seeked), ZF), Uy("volumechange", pF(AF.VolumeChange), ZF), Uy("ratechange", pF(AF.RateChange), ZF)];
              return cy((() => {
                uF.forEach((FF => FF()))
              }))
            }(FF))), FF.recordDOM) {
            const LF = function(FF) {
              const LF = new Map,
                yF = new Set;
              let EF = !0;
              const VF = FF => {
                  if (EF) try {
                    FF()
                  } catch (FF) {}
                },
                UF = FF => {
                  var yF;
                  const EF = LF.get(FF);
                  if (EF) {
                    for (; null === (yF = EF[0]) || void 0 === yF ? void 0 : yF.ready;) {
                      const FF = EF.shift();
                      (null == FF ? void 0 : FF.emit) && VF(FF.emit)
                    }
                    0 === EF.length && LF.delete(FF)
                  }
                };
              return {
                queueMutation(FF, yF) {
                  if (!FF) return void VF(yF);
                  const EF = LF.get(FF);
                  EF ? (EF.push({
                    emit: yF,
                    ready: !0
                  }), UF(FF)) : VF(yF)
                },
                queuePendingMutation(ZF, pF, uF) {
                  if (!EF) return () => {};
                  let HF = LF.get(ZF);
                  HF || (HF = [], LF.set(ZF, HF));
                  const NF = {
                    emit: pF,
                    ready: !1
                  };
                  HF.push(NF);
                  let rF, AF = !1,
                    CF = !1;
                  const JF = () => {
                    AF || CF || (AF = !0, void 0 !== rF && yF.delete(rF), NF.ready = !0, NF.emit = void 0, UF(ZF))
                  };
                  try {
                    rF = FF.setTimeout(JF, 5e3), AF || CF ? FF.clearTimeout(rF) : yF.add(rF)
                  } catch (FF) {
                    JF()
                  }
                  return LF => {
                    !CF && EF && (CF = !0, void 0 !== rF && (FF.clearTimeout(rF), yF.delete(rF)), AF ? LF && VF(uF) : (NF.ready = !0, LF || (NF.emit = void 0), UF(ZF)))
                  }
                },
                reset() {
                  EF = !1, yF.forEach((LF => FF.clearTimeout(LF))), yF.clear(), LF.clear()
                }
              }
            }(yF);
            ZF.push(LF.reset), rF("styleSheet", (() => function(FF, LF) {
              let {
                styleSheetRuleCb: yF,
                mirror: EF,
                stylesheetManager: VF
              } = FF, {
                win: UF,
                mutationQueue: ZF
              } = LF;
              if (!UF.CSSStyleSheet || !UF.CSSStyleSheet.prototype) return () => {};
              const pF = UF.CSSStyleSheet.prototype.insertRule;
              UF.CSSStyleSheet.prototype.insertRule = new Proxy(pF, {
                apply: cy(((FF, LF, UF) => {
                  const [pF] = UF, uF = FF.apply(LF, UF);
                  VF.onCssomSheetMutation(LF);
                  const {
                    id: HF,
                    styleId: NF
                  } = Oy(LF, EF, VF.styleMirror);
                  return (HF && -1 !== HF || NF && -1 !== NF) && ZF.queueMutation(LF, (() => yF({
                    id: HF,
                    styleId: NF,
                    adds: [{
                      rule: pF,
                      index: uF
                    }]
                  }))), uF
                }), "host")
              }), UF.CSSStyleSheet.prototype.addRule = function(FF, LF) {
                let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return UF.CSSStyleSheet.prototype.insertRule.apply(this, [`${FF} { ${LF} }`, yF])
              };
              const uF = UF.CSSStyleSheet.prototype.deleteRule;
              let HF, NF;
              UF.CSSStyleSheet.prototype.deleteRule = new Proxy(uF, {
                apply: cy(((FF, LF, UF) => {
                  const [pF] = UF, uF = FF.apply(LF, UF);
                  VF.onCssomSheetMutation(LF);
                  const {
                    id: HF,
                    styleId: NF
                  } = Oy(LF, EF, VF.styleMirror);
                  return (HF && -1 !== HF || NF && -1 !== NF) && ZF.queueMutation(LF, (() => yF({
                    id: HF,
                    styleId: NF,
                    removes: [{
                      index: pF
                    }]
                  }))), uF
                }), "host")
              }), UF.CSSStyleSheet.prototype.removeRule = function(FF) {
                return UF.CSSStyleSheet.prototype.deleteRule.apply(this, [FF])
              }, UF.CSSStyleSheet.prototype.replace && (HF = UF.CSSStyleSheet.prototype.replace, UF.CSSStyleSheet.prototype.replace = new Proxy(HF, {
                apply: cy(((FF, LF, UF) => {
                  const [pF] = UF, uF = FF.apply(LF, UF);
                  try {
                    const FF = null == uF ? void 0 : uF.then;
                    if (LF.ownerNode || !uF || "function" != typeof FF) return uF;
                    VF.onCssomSheetMutation(LF);
                    const {
                      id: UF,
                      styleId: HF
                    } = Oy(LF, EF, VF.styleMirror);
                    if (!(UF && -1 !== UF || HF && -1 !== HF)) return uF;
                    const NF = ZF.queuePendingMutation(LF, (() => yF({
                      id: UF,
                      styleId: HF,
                      replace: pF
                    })), (() => {
                      const FF = rL(LF);
                      null !== FF && yF({
                        id: UF,
                        styleId: HF,
                        replace: FF
                      })
                    }));
                    try {
                      FF.call(uF, (() => NF(!0)), (() => NF(!1)))
                    } catch (yF) {
                      NF(!1)
                    }
                  } catch (yF) {}
                  return uF
                }), "host")
              })), UF.CSSStyleSheet.prototype.replaceSync && (NF = UF.CSSStyleSheet.prototype.replaceSync, UF.CSSStyleSheet.prototype.replaceSync = new Proxy(NF, {
                apply: cy(((FF, LF, UF) => {
                  const [pF] = UF, uF = FF.apply(LF, UF);
                  VF.onCssomSheetMutation(LF);
                  const {
                    id: HF,
                    styleId: NF
                  } = Oy(LF, EF, VF.styleMirror);
                  return (HF && -1 !== HF || NF && -1 !== NF) && ZF.queueMutation(LF, (() => yF({
                    id: HF,
                    styleId: NF,
                    replaceSync: pF
                  }))), uF
                }), "host")
              }));
              const rF = {};
              iy("CSSGroupingRule") ? rF.CSSGroupingRule = UF.CSSGroupingRule : (iy("CSSMediaRule") && (rF.CSSMediaRule = UF.CSSMediaRule), iy("CSSConditionRule") && (rF.CSSConditionRule = UF.CSSConditionRule), iy("CSSSupportsRule") && (rF.CSSSupportsRule = UF.CSSSupportsRule));
              const AF = {};
              return Object.entries(rF).forEach((FF => {
                let [LF, UF] = FF;
                AF[LF] = {
                  insertRule: UF.prototype.insertRule,
                  deleteRule: UF.prototype.deleteRule
                }, UF.prototype.insertRule = new Proxy(AF[LF].insertRule, {
                  apply: cy(((FF, LF, UF) => {
                    const [pF] = UF, uF = FF.apply(LF, UF);
                    VF.onCssomSheetMutation(LF.parentStyleSheet);
                    const {
                      id: HF,
                      styleId: NF
                    } = Oy(LF.parentStyleSheet, EF, VF.styleMirror);
                    if (LF.parentStyleSheet && (HF && -1 !== HF || NF && -1 !== NF)) {
                      const FF = [...ly(LF), uF];
                      ZF.queueMutation(LF.parentStyleSheet, (() => yF({
                        id: HF,
                        styleId: NF,
                        adds: [{
                          rule: pF,
                          index: FF
                        }]
                      })))
                    }
                    return uF
                  }), "host")
                }), UF.prototype.deleteRule = new Proxy(AF[LF].deleteRule, {
                  apply: cy(((FF, LF, UF) => {
                    const [pF] = UF, uF = FF.apply(LF, UF);
                    VF.onCssomSheetMutation(LF.parentStyleSheet);
                    const {
                      id: HF,
                      styleId: NF
                    } = Oy(LF.parentStyleSheet, EF, VF.styleMirror);
                    if (LF.parentStyleSheet && (HF && -1 !== HF || NF && -1 !== NF)) {
                      const FF = [...ly(LF), pF];
                      ZF.queueMutation(LF.parentStyleSheet, (() => yF({
                        id: HF,
                        styleId: NF,
                        removes: [{
                          index: FF
                        }]
                      })))
                    }
                    return uF
                  }), "host")
                })
              })), cy((() => {
                UF.CSSStyleSheet.prototype.insertRule = pF, UF.CSSStyleSheet.prototype.deleteRule = uF, HF && (UF.CSSStyleSheet.prototype.replace = HF), NF && (UF.CSSStyleSheet.prototype.replaceSync = NF), Object.entries(rF).forEach((FF => {
                  let [LF, yF] = FF;
                  yF.prototype.insertRule = AF[LF].insertRule, yF.prototype.deleteRule = AF[LF].deleteRule
                }))
              }))
            }(FF, {
              win: yF,
              mutationQueue: LF
            }))), rF("adoptedStyleSheet", (() => jy(FF, FF.doc))), rF("styleDeclaration", (() => function(FF, LF) {
              let {
                styleDeclarationCb: yF,
                mirror: EF,
                ignoreCSSAttributes: VF,
                stylesheetManager: UF
              } = FF, {
                win: ZF,
                mutationQueue: pF
              } = LF;
              const uF = ZF.CSSStyleDeclaration.prototype.setProperty;
              ZF.CSSStyleDeclaration.prototype.setProperty = new Proxy(uF, {
                apply: cy(((FF, LF, ZF) => {
                  var uF;
                  const [HF, NF, rF] = ZF, AF = FF.apply(LF, ZF);
                  if (VF.has(HF)) return AF;
                  const CF = null === (uF = LF.parentRule) || void 0 === uF ? void 0 : uF.parentStyleSheet;
                  UF.onCssomSheetMutation(CF);
                  const {
                    id: JF,
                    styleId: GF
                  } = Oy(CF, EF, UF.styleMirror);
                  if (JF && -1 !== JF || GF && -1 !== GF) {
                    const FF = ly(LF.parentRule);
                    pF.queueMutation(CF, (() => yF({
                      id: JF,
                      styleId: GF,
                      set: {
                        property: HF,
                        value: NF,
                        priority: rF
                      },
                      index: FF
                    })))
                  }
                  return AF
                }), "host")
              });
              const HF = ZF.CSSStyleDeclaration.prototype.removeProperty;
              return ZF.CSSStyleDeclaration.prototype.removeProperty = new Proxy(HF, {
                apply: cy(((FF, LF, ZF) => {
                  var uF;
                  const [HF] = ZF, NF = FF.apply(LF, ZF);
                  if (VF.has(HF)) return NF;
                  const rF = null === (uF = LF.parentRule) || void 0 === uF ? void 0 : uF.parentStyleSheet;
                  UF.onCssomSheetMutation(rF);
                  const {
                    id: AF,
                    styleId: CF
                  } = Oy(rF, EF, UF.styleMirror);
                  if (AF && -1 !== AF || CF && -1 !== CF) {
                    const FF = ly(LF.parentRule);
                    pF.queueMutation(rF, (() => yF({
                      id: AF,
                      styleId: CF,
                      remove: {
                        property: HF
                      },
                      index: FF
                    })))
                  }
                  return NF
                }), "host")
              }), cy((() => {
                ZF.CSSStyleDeclaration.prototype.setProperty = uF, ZF.CSSStyleDeclaration.prototype.removeProperty = HF
              }))
            }(FF, {
              win: yF,
              mutationQueue: LF
            }))), FF.collectFonts && rF("font", (() => function(FF) {
              let {
                fontCb: LF,
                doc: yF
              } = FF;
              const EF = yF.defaultView;
              if (!EF) return () => {};
              const VF = [],
                UF = new WeakMap,
                ZF = EF.FontFace;
              EF.FontFace = function(FF, LF, yF) {
                const EF = new ZF(FF, LF, yF);
                return UF.set(EF, {
                  family: FF,
                  buffer: "string" != typeof LF,
                  descriptors: yF,
                  fontSource: "string" == typeof LF ? LF : JSON.stringify(Array.from(new Uint8Array(LF)))
                }), EF
              };
              const pF = fF(yF.fonts, "add", (function(FF) {
                return function(yF) {
                  return setTimeout(cy((() => {
                    const FF = UF.get(yF);
                    FF && (LF(FF), UF.delete(yF))
                  })), 0), FF.apply(this, [yF])
                }
              }));
              return VF.push((() => {
                EF.FontFace = ZF
              })), VF.push(pF), cy((() => {
                VF.forEach((FF => FF()))
              }))
            }(FF)))
          }
          rF("selection", (() => function(FF) {
            const {
              doc: LF,
              mirror: yF,
              blockClass: EF,
              blockSelector: VF,
              selectionCb: UF
            } = FF;
            let ZF = !0;
            const pF = cy((() => {
              const FF = LF.getSelection();
              if (!FF || ZF && (null == FF ? void 0 : FF.isCollapsed)) return;
              ZF = FF.isCollapsed || !1;
              const pF = [],
                uF = FF.rangeCount || 0;
              for (let LF = 0; uF > LF; LF++) {
                const {
                  startContainer: UF,
                  startOffset: ZF,
                  endContainer: uF,
                  endOffset: HF
                } = FF.getRangeAt(LF);
                vy(UF, EF, VF, !0) || vy(uF, EF, VF, !0) || pF.push({
                  start: yF.getId(UF),
                  startOffset: ZF,
                  end: yF.getId(uF),
                  endOffset: HF
                })
              }
              UF({
                AA: pF
              })
            }));
            return pF(), Uy("selectionchange", pF)
          }(FF))), rF("customElement", (() => function(FF) {
            let {
              doc: LF,
              customElementCb: yF
            } = FF;
            const EF = LF.defaultView;
            return EF && EF.customElements ? fF(EF.customElements, "define", (function(FF) {
              return function(LF, EF, VF) {
                try {
                  yF({
                    define: {
                      name: LF
                    }
                  })
                } catch (FF) {
                  console.warn(`Custom element callback failed for ${LF}`)
                }
                return FF.apply(this, [LF, EF, VF])
              }
            })) : () => {}
          }(FF)));
          for (const LF of FF.plugins) rF(`plugin:${LF.name}`, (() => LF.observer(LF.callback, yF, LF.options)))
        } catch (FF) {
          try {
            pF()
          } catch (FF) {}
          throw FF
        }
        return pF
      }

      function Ty(FF) {
        return void 0 !== window[FF]
      }

      function iy(FF) {
        return Boolean(void 0 !== window[FF] && window[FF].prototype && "insertRule" in window[FF].prototype && "deleteRule" in window[FF].prototype)
      }
      var dy = class {
          constructor(FF) {
            VL(this, "generateIdFn", void 0), VL(this, "iframeRemoteIdToLocalIdMap", new WeakMap), VL(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = FF
          }
          getId(FF, LF, yF, EF) {
            if (0 > LF) return LF;
            const VF = yF || this.getRemoteIdToLocalIdMap(FF),
              UF = EF || this.getLocalIdToRemoteIdMap(FF);
            let ZF = VF.get(LF);
            return void 0 === ZF && (ZF = this.generateIdFn(), VF.set(LF, ZF), UF.set(ZF, LF)), ZF
          }
          getIds(FF, LF) {
            const yF = this.getRemoteIdToLocalIdMap(FF),
              EF = this.getLocalIdToRemoteIdMap(FF);
            return LF.map((LF => this.getId(FF, LF, yF, EF)))
          }
          getRemoteId(FF, LF, yF) {
            var EF;
            return "number" != typeof LF || 0 > LF ? LF : null !== (EF = (yF || this.getLocalIdToRemoteIdMap(FF)).get(LF)) && void 0 !== EF ? EF : -1
          }
          getRemoteIds(FF, LF) {
            const yF = this.getLocalIdToRemoteIdMap(FF);
            return LF.map((LF => this.getRemoteId(FF, LF, yF)))
          }
          reset(FF) {
            if (!FF) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(FF), this.iframeLocalIdToRemoteIdMap.delete(FF)
          }
          getRemoteIdToLocalIdMap(FF) {
            let LF = this.iframeRemoteIdToLocalIdMap.get(FF);
            return LF || (LF = new Map, this.iframeRemoteIdToLocalIdMap.set(FF, LF)), LF
          }
          getLocalIdToRemoteIdMap(FF) {
            let LF = this.iframeLocalIdToRemoteIdMap.get(FF);
            return LF || (LF = new Map, this.iframeLocalIdToRemoteIdMap.set(FF, LF)), LF
          }
        },
        FE = class {
          constructor(FF) {
            VL(this, "iframes", new WeakMap), VL(this, "crossOriginIframeMap", new WeakMap), VL(this, "crossOriginIframeMirror", new dy(KL)), VL(this, "crossOriginIframeStyleMirror", void 0), VL(this, "crossOriginIframeRootIdMap", new WeakMap), VL(this, "mirror", void 0), VL(this, "mutationCb", void 0), VL(this, "wrappedEmit", void 0), VL(this, "loadListener", void 0), VL(this, "pageHideListener", void 0), VL(this, "stylesheetManager", void 0), VL(this, "recordCrossOriginIframes", void 0), VL(this, "messageHandler", void 0), VL(this, "nestedIframeListeners", new Map), VL(this, "attachedWindows", new WeakMap), VL(this, "attachedDocuments", new WeakMap), VL(this, "attachedIframes", new Map), VL(this, "loadListenerDisposers", new WeakMap), VL(this, "iframeElementsById", new Map), VL(this, "pageHideHandlers", new WeakMap), this.mutationCb = FF.mutationCb, this.wrappedEmit = FF.wrappedEmit, this.stylesheetManager = FF.stylesheetManager, this.recordCrossOriginIframes = FF.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new dy(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = FF.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(FF) {
            this.iframes.set(FF, !0), FF.contentWindow && this.crossOriginIframeMap.set(FF.contentWindow, FF)
          }
          registerLoadListenerDisposer(FF, LF) {
            let yF = this.loadListenerDisposers.get(FF);
            yF || (yF = new Set, this.loadListenerDisposers.set(FF, yF)), yF.add(LF);
            const EF = this.mirror.getId(FF); - 1 !== EF && this.iframeElementsById.set(EF, FF)
          }
          getIframeElementById(FF) {
            var LF, yF, EF;
            return null !== (LF = null !== (yF = null === (EF = this.attachedIframes.get(FF)) || void 0 === EF ? void 0 : EF.element) && void 0 !== yF ? yF : this.iframeElementsById.get(FF)) && void 0 !== LF ? LF : null
          }
          forgetIframeId(FF) {
            this.attachedIframes.delete(FF), this.iframeElementsById.delete(FF)
          }
          disposeLoadListeners(FF) {
            const LF = this.loadListenerDisposers.get(FF);
            LF && (LF.forEach((FF => py(FF))), this.loadListenerDisposers.delete(FF))
          }
          removePageHideListener(FF) {
            const LF = this.pageHideHandlers.get(FF);
            LF && (LF.forEach((FF => {
              let {
                win: LF,
                handler: yF
              } = FF;
              Zy(LF, "pagehide", yF)
            })), this.pageHideHandlers.delete(FF))
          }
          addLoadListener(FF) {
            this.loadListener = FF
          }
          addPageHideListener(FF) {
            this.pageHideListener = FF
          }
          removeLoadListener() {
            this.loadListener = void 0
          }
          trackIframeContent(FF, LF) {
            const yF = this.mirror.getId(FF);
            return this.attachedIframes.set(yF, {
              element: FF,
              content: LF
            }), yF
          }
          attachIframe(FF, LF) {
            var yF;
            const EF = this.trackIframeContent(FF, LF);
            if (FF.contentDocument) {
              let LF = this.attachedDocuments.get(FF);
              LF || (LF = new Set, this.attachedDocuments.set(FF, LF)), LF.add(FF.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: EF,
                nextId: null,
                node: LF
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const VF = FF.contentWindow;
            if (this.recordCrossOriginIframes && VF && !this.nestedIframeListeners.has(VF)) {
              const LF = this.handleMessage.bind(this);
              py((() => {
                VF.addEventListener("message", LF), this.nestedIframeListeners.set(VF, LF);
                let yF = this.attachedWindows.get(FF);
                yF || (yF = new Set, this.attachedWindows.set(FF, yF)), yF.add(VF)
              }))
            }
            py((() => {
              const LF = FF.contentWindow;
              if (!LF) return;
              let yF = this.pageHideHandlers.get(FF);
              if (yF)
                for (const FF of yF)
                  if (FF.win === LF) return;
              const EF = () => {
                var LF;
                null === (LF = this.pageHideListener) || void 0 === LF || LF.call(this, FF), FF.contentDocument && this.mirror.removeNodeFromMap(FF.contentDocument)
              };
              LF.addEventListener("pagehide", EF), yF || (yF = new Set, this.pageHideHandlers.set(FF, yF)), yF.add({
                win: LF,
                handler: EF
              })
            })), null === (yF = this.loadListener) || void 0 === yF || yF.call(this, FF), FF.contentDocument && FF.contentDocument.adoptedStyleSheets && FF.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(FF.contentDocument.adoptedStyleSheets, this.mirror.getId(FF.contentDocument))
          }
          handleMessage(FF) {
            const LF = FF;
            if ("rrweb" !== LF.data.type || LF.origin !== LF.data.origin) return;
            if (!FF.source) return;
            const yF = this.crossOriginIframeMap.get(FF.source);
            if (!yF) return;
            const EF = this.transformCrossOriginEvent(yF, LF.data.event);
            EF && this.wrappedEmit(EF, LF.data.isCheckout)
          }
          transformCrossOriginEvent(FF, LF) {
            switch (LF.type) {
              case pF.FullSnapshot: {
                this.crossOriginIframeMirror.reset(FF), this.crossOriginIframeStyleMirror.reset(FF), this.replaceIdOnNode(LF.data.node, FF);
                const yF = LF.data.node.id;
                return this.crossOriginIframeRootIdMap.set(FF, yF), this.patchRootIdOnNode(LF.data.node, yF), this.trackIframeContent(FF, LF.data.node), {
                  timestamp: LF.timestamp,
                  type: pF.IncrementalSnapshot,
                  data: {
                    source: uF.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(FF),
                      nextId: null,
                      node: LF.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case pF.Meta:
              case pF.Load:
              case pF.DomContentLoaded:
                return !1;
              case pF.Plugin:
                return LF;
              case pF.Custom:
                return this.replaceIds(LF.data.payload, FF, ["id", "parentId", "previousId", "nextId"]), LF;
              case pF.IncrementalSnapshot:
                switch (LF.data.source) {
                  case uF.Mutation:
                    return LF.data.adds.forEach((LF => {
                      this.replaceIds(LF, FF, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(LF.node, FF);
                      const yF = this.crossOriginIframeRootIdMap.get(FF);
                      yF && this.patchRootIdOnNode(LF.node, yF)
                    })), LF.data.removes.forEach((LF => {
                      this.replaceIds(LF, FF, ["parentId", "id"])
                    })), LF.data.attributes.forEach((LF => {
                      this.replaceIds(LF, FF, ["id"])
                    })), LF.data.texts.forEach((LF => {
                      this.replaceIds(LF, FF, ["id"])
                    })), LF;
                  case uF.Drag:
                  case uF.TouchMove:
                  case uF.MouseMove:
                    return LF.data.positions.forEach((LF => {
                      this.replaceIds(LF, FF, ["id"])
                    })), LF;
                  case uF.ViewportResize:
                    return !1;
                  case uF.MediaInteraction:
                  case uF.MouseInteraction:
                  case uF.Scroll:
                  case uF.CanvasMutation:
                  case uF.Input:
                    return this.replaceIds(LF.data, FF, ["id"]), LF;
                  case uF.StyleSheetRule:
                  case uF.StyleDeclaration:
                    return this.replaceIds(LF.data, FF, ["id"]), this.replaceStyleIds(LF.data, FF, ["styleId"]), LF;
                  case uF.Font:
                    return LF;
                  case uF.Selection:
                    return LF.data.AA.forEach((LF => {
                      this.replaceIds(LF, FF, ["start", "end"])
                    })), LF;
                  case uF.AdoptedStyleSheet:
                    var yF;
                    return this.replaceIds(LF.data, FF, ["id"]), this.replaceStyleIds(LF.data, FF, ["styleIds"]), null === (yF = LF.data.styles) || void 0 === yF || yF.forEach((LF => {
                      this.replaceStyleIds(LF, FF, ["styleId"])
                    })), LF
                }
            }
            return !1
          }
          replace(FF, LF, yF, EF) {
            for (const VF of EF)(Array.isArray(LF[VF]) || "number" == typeof LF[VF]) && (LF[VF] = Array.isArray(LF[VF]) ? FF.getIds(yF, LF[VF]) : FF.getId(yF, LF[VF]));
            return LF
          }
          replaceIds(FF, LF, yF) {
            return this.replace(this.crossOriginIframeMirror, FF, LF, yF)
          }
          replaceStyleIds(FF, LF, yF) {
            return this.replace(this.crossOriginIframeStyleMirror, FF, LF, yF)
          }
          replaceIdOnNode(FF, LF) {
            this.replaceIds(FF, LF, ["id", "rootId"]), "childNodes" in FF && FF.childNodes.forEach((FF => {
              this.replaceIdOnNode(FF, LF)
            }))
          }
          patchRootIdOnNode(FF, LF) {
            FF.type === CF.Document || FF.rootId || (FF.rootId = LF), "childNodes" in FF && FF.childNodes.forEach((FF => {
              this.patchRootIdOnNode(FF, LF)
            }))
          }
          removeIframeById(FF) {
            const LF = this.attachedIframes.get(FF),
              yF = (null == LF ? void 0 : LF.element) || this.iframeElementsById.get(FF) || this.mirror.Cz(FF);
            if (this.iframeElementsById.delete(FF), yF) {
              const FF = yF.contentWindow,
                LF = this.attachedWindows.get(yF);
              LF && (LF.forEach((FF => {
                const LF = this.nestedIframeListeners.get(FF);
                LF && (Zy(FF, "message", LF), this.nestedIframeListeners.delete(FF)), this.crossOriginIframeMap.delete(FF)
              })), this.attachedWindows.delete(yF)), FF && this.nestedIframeListeners.has(FF) && (Zy(FF, "message", this.nestedIframeListeners.get(FF)), this.nestedIframeListeners.delete(FF)), FF && this.crossOriginIframeMap.delete(FF), this.iframes.delete(yF), this.disposeLoadListeners(yF), this.removePageHideListener(yF);
              const EF = this.attachedDocuments.get(yF);
              EF && (EF.forEach((FF => {
                py((() => this.mirror.removeNodeFromMap(FF)))
              })), py((() => oy(yF, EF))), this.attachedDocuments.delete(yF))
            }
            LF && this.attachedIframes.delete(FF)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const FF = [];
            this.attachedIframes.forEach(((LF, yF) => {
              this.mirror.has(yF) || FF.push(yF)
            })), FF.forEach((FF => this.removeIframeById(FF)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((FF, LF) => {
              let {
                content: yF
              } = FF;
              this.mirror.has(LF) ? this.mutationCb({
                adds: [{
                  parentId: LF,
                  nextId: null,
                  node: yF
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(LF)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && Zy(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((FF, LF) => {
              Zy(LF, "message", FF)
            })), this.nestedIframeListeners.clear();
            const FF = new Set;
            this.iframeElementsById.forEach((LF => FF.add(LF))), this.attachedIframes.forEach((LF => {
              let {
                element: yF
              } = LF;
              return FF.add(yF)
            })), FF.forEach((FF => {
              this.disposeLoadListeners(FF), this.removePageHideListener(FF)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        LE = class {
          constructor(FF) {
            VL(this, "shadowDoms", new WeakSet), VL(this, "mutationCb", void 0), VL(this, "scrollCb", void 0), VL(this, "bypassOptions", void 0), VL(this, "mirror", void 0), VL(this, "restoreHandlers", []), this.mutationCb = FF.mutationCb, this.scrollCb = FF.scrollCb, this.bypassOptions = FF.bypassOptions, this.mirror = FF.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(FF, LF) {
            var yF, VF;
            if (!pL(FF)) return;
            if (this.shadowDoms.has(FF)) return;
            this.shadowDoms.add(FF);
            const UF = null !== (yF = null === (VF = tF.host(FF)) || void 0 === VF ? void 0 : VF.ownerDocument) && void 0 !== yF ? yF : LF,
              {
                observer: ZF,
                buffer: pF
              } = zy(EF(EF({}, this.bypassOptions), {}, {
                doc: UF,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), FF);
            this.restoreHandlers.push({
              doc: UF,
              handler() {
                ZF.disconnect(), pF.destroy(), pF.releaseCanvasManager();
                const FF = my.indexOf(pF); - 1 !== FF && my.splice(FF, 1)
              }
            }), this.restoreHandlers.push({
              doc: UF,
              handler: By(EF(EF({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: FF,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              FF.adoptedStyleSheets && FF.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(FF.adoptedStyleSheets, this.mirror.getId(tF.host(FF))), this.restoreHandlers.push({
                doc: UF,
                handler: jy({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, FF)
              })
            }), 0)
          }
          observeAttachShadow(FF) {
            py((() => {
              const LF = FF.contentWindow,
                yF = FF.contentDocument;
              LF && yF && this.patchAttachShadow(LF.Element, yF)
            }))
          }
          patchAttachShadow(FF, LF) {
            const yF = this;
            this.restoreHandlers.push({
              doc: LF,
              handler: fF(FF.prototype, "attachShadow", (function(FF) {
                return function(EF) {
                  const VF = FF.call(this, EF),
                    UF = tF.shadowRoot(this);
                  return UF && ty(this) && yF.addShadowRoot(UF, LF), VF
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((FF => {
              let {
                handler: LF
              } = FF;
              try {
                LF()
              } catch (LF) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(FF) {
            const LF = [];
            for (const yF of this.restoreHandlers)
              if (yF.doc === FF) try {
                yF.handler()
              } catch (FF) {} else LF.push(yF);
            this.restoreHandlers = LF
          }
        },
        yE = "skip-frame";

      function EE(FF) {
        if ("object" != typeof FF || null === FF) return !1;
        const {
          x: LF,
          y: yF,
          width: EF,
          height: VF
        } = FF;
        return Number.isFinite(LF) && Number.isFinite(yF) && Number.isFinite(EF) && Number.isFinite(VF) && EF >= 0 && VF >= 0
      }
      for (var VE = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", UE = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), ZE = 0; 64 > ZE; ZE++) UE[VE.charCodeAt(ZE)] = ZE;
      var pE = function(FF) {
          var LF, yF = new Uint8Array(FF),
            EF = yF.length,
            VF = "";
          for (LF = 0; EF > LF; LF += 3) VF += VE[yF[LF] >> 2], VF += VE[(3 & yF[LF]) << 4 | yF[LF + 1] >> 4], VF += VE[(15 & yF[LF + 1]) << 2 | yF[LF + 2] >> 6], VF += VE[63 & yF[LF + 2]];
          return EF % 3 == 2 ? VF = VF.substring(0, VF.length - 1) + "=" : EF % 3 == 1 && (VF = VF.substring(0, VF.length - 2) + "=="), VF
        },
        uE = !1,
        HE = new Map,
        NE = (FF, LF, yF) => {
          if (!FF || !CE(FF, LF) && "object" != typeof FF) return;
          const EF = function(FF, LF) {
            let yF = HE.get(FF);
            return yF || (yF = new Map, HE.set(FF, yF)), yF.has(LF) || yF.set(LF, []), yF.get(LF)
          }(yF, FF.constructor.name);
          let VF = EF.indexOf(FF);
          return -1 === VF && (VF = EF.length, EF.push(FF)), VF
        };

      function rE(FF, LF, yF, EF) {
        if (FF instanceof Array) return FF.map((FF => rE(FF, LF, yF, EF)));
        if (null === FF) return FF;
        if (FF instanceof Float32Array || FF instanceof Float64Array || FF instanceof Int32Array || FF instanceof Uint32Array || FF instanceof Uint8Array || FF instanceof Uint16Array || FF instanceof Int16Array || FF instanceof Int8Array || FF instanceof Uint8ClampedArray) return {
          rr_type: FF.constructor.name,
          args: [Object.values(FF)]
        };
        if (FF instanceof ArrayBuffer) return {
          rr_type: FF.constructor.name,
          base64: pE(FF)
        };
        if (FF instanceof DataView) return {
          rr_type: FF.constructor.name,
          args: [rE(FF.buffer, LF, yF, EF), FF.byteOffset, FF.byteLength]
        };
        if (FF instanceof HTMLImageElement) {
          const LF = FF.constructor.name,
            {
              src: yF
            } = FF;
          return {
            rr_type: LF,
            src: yF
          }
        }
        if (FF instanceof HTMLCanvasElement) {
          const LF = "HTMLImageElement";
          let yF;
          try {
            yF = FF.toDataURL(EF.type, EF.quality)
          } catch (FF) {
            throw function(FF) {
              "SecurityError" === (null == FF ? void 0 : FF.name) ? uE || (uE = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", FF)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", FF)
            }(FF), FF
          }
          return {
            rr_type: LF,
            src: yF
          }
        }
        return FF instanceof ImageData ? {
          rr_type: FF.constructor.name,
          args: [rE(FF.data, LF, yF, EF), FF.width, FF.height]
        } : CE(FF, LF) || "object" == typeof FF ? {
          rr_type: FF.constructor.name,
          index: NE(FF, LF, yF)
        } : FF
      }
      var AE = (FF, LF, yF, EF) => FF.map((FF => rE(FF, LF, yF, EF))),
        CE = (FF, LF) => {
          const yF = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((FF => "function" == typeof LF[FF]));
          return Boolean(yF.find((yF => FF instanceof LF[yF])))
        },
        JE = ["webgl", "webgl2"];

      function GE(FF) {
        return "nodeType" in FF
      }

      function eE(FF, LF, yF, VF) {
        const UF = [];
        try {
          if (VF) {
            const VF = function(FF, LF, yF) {
              const VF = FF.GPUCanvasContext;
              if ((null == VF ? void 0 : VF.prototype) && "function" == typeof VF.prototype.configure) return fF(VF.prototype, "configure", (function(VF) {
                return function(UF) {
                  const ZF = function(FF) {
                    const {
                      canvas: LF
                    } = FF;
                    return LF && "object" == typeof LF ? LF : null
                  }(this);
                  if (!ZF || GE(ZF) && vy(ZF, LF, yF, !0)) return VF.call(this, UF);
                  GE(ZF) && !("__context" in ZF) && (ZF.__context = "webgpu");
                  const pF = function(FF) {
                    const LF = FF.GPUTextureUsage;
                    return LF ? LF.COPY_SRC | LF.RENDER_ATTACHMENT : null
                  }(FF);
                  return VF.call(this, null !== pF && UF ? EF(EF({}, UF), {}, {
                    usage: "number" == typeof UF.usage ? UF.usage | pF : pF
                  }) : UF)
                }
              }))
            }(FF, LF, yF);
            VF && UF.push(VF)
          }
          const ZF = fF(FF.HTMLCanvasElement.prototype, "getContext", (function(FF) {
            return function(EF) {
              const UF = function(FF) {
                return "experimental-webgl" === FF ? "webgl" : FF
              }(EF);
              for (var ZF = arguments.length, pF = new Array(ZF > 1 ? ZF - 1 : 0), uF = 1; uF < ZF; uF++) pF[uF - 1] = arguments[uF];
              if (!vy(this, LF, yF, !0) && ("__context" in this || (this.__context = UF), VF && JE.includes(UF)))
                if (pF[0] && "object" == typeof pF[0]) {
                  const FF = pF[0];
                  FF.preserveDrawingBuffer || (FF.preserveDrawingBuffer = !0)
                } else pF.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return FF.apply(this, [EF, ...pF])
            }
          }));
          UF.push(ZF)
        } catch (FF) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          UF.forEach((FF => FF()))
        }
      }

      function bE(FF, LF, yF, EF, VF, UF, ZF) {
        const pF = [],
          uF = Object.getOwnPropertyNames(FF);
        for (const HF of uF)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(HF)) try {
            if ("function" != typeof FF[HF]) continue;
            const uF = fF(FF, HF, (function(FF) {
              return function() {
                for (var pF = arguments.length, uF = new Array(pF), NF = 0; NF < pF; NF++) uF[NF] = arguments[NF];
                const rF = FF.apply(this, uF);
                if (NE(rF, UF, this), this.canvas && "tagName" in this.canvas && !vy(this.canvas, EF, VF, !0)) {
                  let EF;
                  try {
                    EF = AE(uF, UF, this, ZF)
                  } catch (FF) {}
                  EF && yF(this.canvas, {
                    type: LF,
                    property: HF,
                    args: EF
                  })
                }
                return rF
              }
            }));
            pF.push(uF)
          } catch (UF) {
            const ZF = Ay(FF, HF, {
              set(FF) {
                this.canvas && "tagName" in this.canvas && !vy(this.canvas, EF, VF, !0) && yF(this.canvas, {
                  type: LF,
                  property: HF,
                  args: [FF],
                  setter: !0
                })
              }
            });
            pF.push(ZF)
          }
        return pF
      }
      var vE = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        QE = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", vE], {
          type: "text/javascript;charset=utf-8"
        });

      function ME(FF) {
        let LF;
        try {
          if (LF = QE && (self.URL || self.webkitURL).createObjectURL(QE), !LF) throw "";
          const yF = new Worker(LF, {
            name: null == FF ? void 0 : FF.name
          });
          return yF.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(LF)
          })), yF
        } catch (LF) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(vE), {
            name: null == FF ? void 0 : FF.name
          })
        }
      }
      var wE = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function aE(FF) {
        for (var LF = arguments.length, yF = new Array(LF > 1 ? LF - 1 : 0), EF = 1; EF < LF; EF++) yF[EF - 1] = arguments[EF];
        console.warn(`[replay] canvas capture: ${FF}`, ...yF)
      }
      var RE, qE, gE, fE = class {
          onFullSnapshot() {
            var FF;
            null === (FF = this.resetFrameDedup) || void 0 === FF || FF.call(this)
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
          constructor(FF) {
            VL(this, "pendingCanvasMutations", new Map), VL(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), VL(this, "mirror", void 0), VL(this, "mutationCb", void 0), VL(this, "resetObservers", void 0), VL(this, "frozen", !1), VL(this, "locked", !1), VL(this, "rafIdTimestamp", null), VL(this, "rafIdFlush", null), VL(this, "refCount", 0), VL(this, "torndown", !1), VL(this, "resetFrameDedup", null), VL(this, "processMutation", ((FF, LF) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(FF) || this.pendingCanvasMutations.set(FF, []), this.pendingCanvasMutations.get(FF).push(LF)
            }));
            const {
              sampling: LF = "all",
              win: yF,
              blockClass: EF,
              blockSelector: VF,
              recordCanvas: UF,
              dataURLOptions: ZF,
              resolutionScale: pF,
              canvasMasking: uF
            } = FF;
            this.mutationCb = FF.mutationCb, this.mirror = FF.mirror, UF && "all" === LF && this.initCanvasMutationObserver(yF, EF, VF, ZF), UF && "number" == typeof LF && this.initCanvasFPSObserver(LF, yF, EF, VF, {
              dataURLOptions: ZF,
              resolutionScale: pF,
              canvasMasking: uF
            })
          }
          initCanvasFPSObserver(FF, LF, yF, EF, VF) {
            var ZF = this;
            if (!("OffscreenCanvas" in LF)) return void aE("disabled because this browser does not support OffscreenCanvas");
            const pF = "number" == typeof VF.resolutionScale && Number.isFinite(VF.resolutionScale) ? Math.min(1, Math.max(.1, VF.resolutionScale)) : 1,
              uF = eE(LF, yF, EF, !0),
              HF = new Map;
            let NF;
            try {
              NF = new ME
            } catch (FF) {
              return aE(`disabled because the encode worker did not start. ${wE}`, FF), void uF()
            }
            let AF = !1;
            NF.onerror = FF => {
              var LF;
              AF = !0, aE(`stopped because the encode worker failed. ${wE}`, FF), cancelAnimationFrame(eF), null === (LF = NF.terminate) || void 0 === LF || LF.call(NF), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              NF.postMessage({
                resetFrameDedup: !0
              })
            }, NF.onmessage = FF => {
              const {
                id: LF
              } = FF.data;
              if (HF.set(LF, !1), !("base64" in FF.data)) return;
              const {
                base64: yF,
                type: EF,
                displayWidth: VF,
                displayHeight: UF
              } = FF.data;
              this.mutationCb({
                id: LF,
                type: rF["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, VF, UF]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: yF
                      }],
                      type: EF
                    }]
                  }, 0, 0, VF, UF]
                }],
                displayWidth: VF,
                displayHeight: UF
              })
            };
            let CF = !1,
              JF = !1;
            const GF = 1e3 / FF;
            let eF, bF = 0;
            const vF = FF => {
              var uF;
              AF || (bF && GF > FF - bF || (bF = FF, (() => {
                const FF = [],
                  VF = LF => {
                    try {
                      LF.querySelectorAll("canvas").forEach((LF => {
                        vy(LF, yF, EF, !0) || FF.push(LF)
                      })), LF.querySelectorAll("*").forEach((FF => {
                        FF.shadowRoot && VF(FF.shadowRoot)
                      }))
                    } catch (FF) {}
                  };
                return VF(LF.document), FF
              })().forEach((uF = UF((function*(FF) {
                const LF = ZF.mirror.getId(FF);
                if (-1 !== LF && !HF.get(LF) && 0 !== FF.width && 0 !== FF.height) {
                  HF.set(LF, !0);
                  try {
                    if (["webgl", "webgl2"].includes(FF.__context)) {
                      var yF, EF;
                      const VF = FF.getContext(FF.__context);
                      if (null == VF || null === (yF = VF.isContextLost) || void 0 === yF ? void 0 : yF.call(VF)) return void HF.set(LF, !1);
                      !1 === (null == VF || null === (EF = VF.getContextAttributes()) || void 0 === EF ? void 0 : EF.preserveDrawingBuffer) && VF.clear(VF.COLOR_BUFFER_BIT)
                    }
                    const UF = FF.clientWidth || FF.width,
                      ZF = FF.clientHeight || FF.height,
                      uF = Math.max(1, Math.round(UF * pF)),
                      rF = Math.max(1, Math.round(ZF * pF)),
                      AF = function(FF, LF, yF, EF, VF, UF) {
                        if (!FF || "function" != typeof FF.regionsFn) return;
                        let ZF;
                        try {
                          ZF = FF.regionsFn(LF)
                        } catch (FF) {
                          return yE
                        }
                        if (void 0 === ZF) return;
                        if (!Array.isArray(ZF) || !ZF.every(EE)) return yE;
                        const pF = yF / VF,
                          uF = EF / UF;
                        return ZF.filter((FF => FF.width > 0 && FF.height > 0)).map((FF => {
                          const LF = Math.floor(FF.x * pF),
                            yF = Math.floor(FF.y * uF);
                          return {
                            x: LF,
                            y: yF,
                            width: Math.ceil((FF.x + FF.width) * pF) - LF,
                            height: Math.ceil((FF.y + FF.height) * uF) - yF
                          }
                        }))
                      }(VF.canvasMasking, FF, uF, rF, UF, ZF);
                    if ("skip-frame" === AF) return CF || (CF = !0, aE("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void HF.set(LF, !1);
                    const JF = yield createImageBitmap(FF, 1 > pF ? {
                      resizeWidth: uF,
                      resizeHeight: rF,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: uF,
                      resizeHeight: rF
                    });
                    NF.postMessage({
                      id: LF,
                      bitmap: JF,
                      width: uF,
                      height: rF,
                      displayWidth: UF,
                      displayHeight: ZF,
                      dataURLOptions: VF.dataURLOptions,
                      maskRegions: AF
                    }, [JF])
                  } catch (FF) {
                    JF || (JF = !0, aE("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", FF)), HF.set(LF, !1)
                  }
                }
              })), function(FF) {
                return uF.apply(this, arguments)
              }))), eF = requestAnimationFrame(vF))
            };
            eF = requestAnimationFrame(vF), this.resetObservers = () => {
              var FF;
              uF(), cancelAnimationFrame(eF), null === (FF = NF.terminate) || void 0 === FF || FF.call(NF), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(FF, LF, yF, EF) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const VF = eE(FF, LF, yF, !1),
              UF = function(FF, LF, yF, EF, VF) {
                const UF = [],
                  ZF = Object.getOwnPropertyNames(LF.CanvasRenderingContext2D.prototype);
                for (const pF of ZF) try {
                  if ("function" != typeof LF.CanvasRenderingContext2D.prototype[pF]) continue;
                  const ZF = fF(LF.CanvasRenderingContext2D.prototype, pF, (function(UF) {
                    return function() {
                      for (var ZF = arguments.length, uF = new Array(ZF), HF = 0; HF < ZF; HF++) uF[HF] = arguments[HF];
                      return vy(this.canvas, yF, EF, !0) || setTimeout((() => {
                        let yF;
                        try {
                          yF = AE(uF, LF, this, VF)
                        } catch (FF) {
                          return
                        }
                        FF(this.canvas, {
                          type: rF["2D"],
                          property: pF,
                          args: yF
                        })
                      }), 0), UF.apply(this, uF)
                    }
                  }));
                  UF.push(ZF)
                } catch (VF) {
                  const ZF = Ay(LF.CanvasRenderingContext2D.prototype, pF, {
                    set(LF) {
                      vy(this.canvas, yF, EF, !0) || FF(this.canvas, {
                        type: rF["2D"],
                        property: pF,
                        args: [LF],
                        setter: !0
                      })
                    }
                  });
                  UF.push(ZF)
                }
                return () => {
                  UF.forEach((FF => FF()))
                }
              }(this.processMutation.bind(this), FF, LF, yF, EF),
              ZF = function(FF, LF, yF, EF, VF) {
                const UF = [];
                return void 0 !== LF.WebGLRenderingContext && UF.push(...bE(LF.WebGLRenderingContext.prototype, rF.WebGL, FF, yF, EF, LF, VF)), void 0 !== LF.WebGL2RenderingContext && UF.push(...bE(LF.WebGL2RenderingContext.prototype, rF.WebGL2, FF, yF, EF, LF, VF)), () => {
                  UF.forEach((FF => FF()))
                }
              }(this.processMutation.bind(this), FF, LF, yF, EF);
            this.resetObservers = () => {
              VF(), UF(), ZF()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const FF = LF => {
              this.rafStamps.latestId = LF, this.rafIdTimestamp = requestAnimationFrame(FF)
            };
            this.rafIdTimestamp = requestAnimationFrame(FF)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((FF, LF) => {
              const yF = this.mirror.getId(LF);
              this.flushPendingCanvasMutationFor(LF, yF)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(FF, LF) {
            if (this.frozen || this.locked) return;
            const yF = this.pendingCanvasMutations.get(FF);
            if (!yF || -1 === LF) return;
            const EF = yF.map((FF => function(FF, LF) {
                if (null == FF) return {};
                var yF, EF, VF = function(FF, LF) {
                  if (null == FF) return {};
                  var yF = {};
                  for (var EF in FF)
                    if ({}.hasOwnProperty.call(FF, EF)) {
                      if (LF.includes(EF)) continue;
                      yF[EF] = FF[EF]
                    } return yF
                }(FF, LF);
                if (Object.getOwnPropertySymbols) {
                  var UF = Object.getOwnPropertySymbols(FF);
                  for (EF = 0; UF.length > EF; EF++) LF.includes(yF = UF[EF]) || {}.propertyIsEnumerable.call(FF, yF) && (VF[yF] = FF[yF])
                }
                return VF
              }(FF, ZF))),
              {
                type: VF
              } = yF[0];
            this.mutationCb({
              id: LF,
              type: VF,
              commands: EF
            }), this.pendingCanvasMutations.delete(FF)
          }
        },
        tE = class {
          constructor(FF) {
            var LF;
            VL(this, "trackedLinkElements", new WeakSet), VL(this, "pendingDeferredSheets", new Set), VL(this, "mutationCb", void 0), VL(this, "adoptedStyleSheetCb", void 0), VL(this, "maskAllElementAttributes", void 0), VL(this, "maskAttributeFn", void 0), VL(this, "styleMirror", new gy), this.mutationCb = FF.mutationCb, this.adoptedStyleSheetCb = FF.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (LF = FF.maskAllElementAttributes) && void 0 !== LF && LF, this.maskAttributeFn = FF.maskAttributeFn
          }
          attachLinkElement(FF, LF) {
            "_cssText" in LF.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: LF.id,
                attributes: LF.attributes
              }]
            }), this.trackLinkElement(FF)
          }
          beginDeferredLinkInlining(FF, LF) {
            if (-1 === LF || !FF.isConnected) return null;
            let yF = null,
              EF = null;
            try {
              EF = FF.sheet, EF && (yF = function(FF) {
                const LF = [];
                let yF = !1,
                  EF = null;
                const VF = new Map;

                function UF(FF) {
                  const VF = LF.pop();
                  if ("group" === VF.kind) {
                    if (null === FF) {
                      for (; LF.length > 0 && "group" === LF[LF.length - 1].kind;) LF.pop();
                      return void UF(null)
                    }
                    const yF = LF[LF.length - 1];
                    return yF.parts.push(FF), void(yF.index += 1)
                  }
                  if (!VF.importRule) return yF = !0, void(EF = FF);
                  ZF(LF[LF.length - 1], VF.importRule, FF)
                }

                function ZF(FF, LF, yF) {
                  try {
                    let VF;
                    try {
                      VF = yF || HL(LF)
                    } catch (FF) {
                      VF = LF.cssText
                    }
                    try {
                      var EF;
                      VF && (null === (EF = LF.styleSheet) || void 0 === EF ? void 0 : EF.href) && (VF = kL(VF, LF.styleSheet.href))
                    } catch (FF) {}
                    VF && FF.parts.push(VF), FF.index += 1
                  } catch (FF) {
                    UF(null)
                  }
                }

                function pF(FF) {
                  const yF = FF.rules[FF.index];
                  if ("sheet" === FF.kind && JL(yF)) {
                    const EF = VF.get(yF);
                    return null === EF ? (FF.parts.push(yF.cssText), void(FF.index += 1)) : EF ? void LF.push({
                      kind: "sheet",
                      sheet: EF.sheet,
                      rules: EF.rules,
                      sheetHref: EF.sheetHref,
                      index: 0,
                      parts: [],
                      importRule: yF
                    }) : void ZF(FF, yF, null)
                  }
                  if (function(FF, yF) {
                      try {
                        const EF = function(FF) {
                          const LF = FF;
                          if (!LF.cssRules || 0 === LF.cssRules.length) return null;
                          if (LF.media && "string" == typeof LF.media.mediaText) return `@media ${LF.media.mediaText} {`;
                          if (GL(FF)) {
                            if ("number" == typeof LF.type && 1 !== LF.type) return null;
                            const yF = LF.style ? LF.style.cssText : "";
                            return `${FF.selectorText} {${yF?" "+yF:""}`
                          }
                          if ("containerName" in LF) return "string" != typeof LF.containerQuery || LF.containerName && !eL.test(LF.containerName) ? null : `@container ${LF.containerName?`${LF.containerName} `:""}${LF.containerQuery} {`;
                          if ("string" == typeof LF.conditionText) {
                            let EF = "";
                            try {
                              var yF;
                              EF = (null === (yF = FF.constructor) || void 0 === yF ? void 0 : yF.name) || ""
                            } catch (FF) {
                              return null
                            }
                            return "" === EF || "Object" === EF || "CSSSupportsRule" === EF ? `@supports ${LF.conditionText} {` : null
                          }
                          return "string" == typeof LF.name ? "keyText" in LF.cssRules[0] ? eL.test(LF.name) ? `@keyframes ${LF.name} {` : null : "" === LF.name ? "@layer {" : bL.test(LF.name) ? `@layer ${LF.name} {` : null : null
                        }(FF);
                        if (null === EF) return !1;
                        const VF = yF.sheetHref;
                        return LF.push({
                          kind: "group",
                          rules: Array.from(FF.cssRules),
                          sheetHref: VF,
                          index: 0,
                          parts: [],
                          prelude: VF ? kL(EF, VF) : EF,
                          fixColons: "sheet" === yF.kind && GL(FF) && FF.selectorText.includes(":")
                        }), !0
                      } catch (FF) {
                        return !1
                      }
                    }(yF, FF)) return;
                  let EF = yF.cssText;
                  "sheet" === FF.kind && GL(yF) && yF.selectorText.includes(":") && (EF = CL(EF)), FF.parts.push(FF.sheetHref ? kL(EF, FF.sheetHref) : EF), FF.index += 1
                }
                return function(FF) {
                  try {
                    const yF = FF.rules || FF.cssRules;
                    if (!yF) return !1;
                    xF(yF);
                    let EF = FF.href;
                    !EF && FF.ownerNode && (EF = FF.ownerNode.baseURI);
                    const UF = Array.from(yF);
                    return LF.push({
                        kind: "sheet",
                        sheet: FF,
                        rules: UF,
                        sheetHref: EF,
                        index: 0,
                        parts: [],
                        importRule: null
                      }),
                      function(FF, LF) {
                        const yF = [{
                          sheet: LF,
                          rules: FF,
                          index: 0
                        }];
                        for (; yF.length > 0;) {
                          const LF = yF[yF.length - 1];
                          if (LF.index >= LF.rules.length) {
                            yF.pop();
                            continue
                          }
                          const EF = LF.rules[LF.index];
                          if (LF.index += 1, !JL(EF) || VF.has(EF)) continue;
                          let UF = null;
                          try {
                            UF = EF.styleSheet
                          } catch (FF) {
                            VF.set(EF, null);
                            continue
                          }
                          if (UF && !yF.some((FF => FF.sheet === UF))) try {
                            const FF = UF.rules || UF.cssRules;
                            if (!FF) continue;
                            xF(FF);
                            let LF = UF.href;
                            !LF && UF.ownerNode && (LF = UF.ownerNode.baseURI);
                            const ZF = Array.from(FF);
                            VF.set(EF, {
                              sheet: UF,
                              rules: ZF,
                              sheetHref: LF
                            }), yF.push({
                              sheet: UF,
                              rules: ZF,
                              index: 0
                            })
                          } catch (FF) {}
                        }
                      }(UF, FF), !0
                  } catch (FF) {
                    return !1
                  }
                }(FF) || (yF = !0), {
                  advance(FF) {
                    if (yF) return !0;
                    const VF = XF();
                    let ZF = FF > 0 ? FF : 1;
                    try {
                      for (; !yF && ZF > 0;) {
                        const yF = LF[LF.length - 1];
                        if (yF.index >= yF.rules.length) {
                          let LF = null;
                          try {
                            if ("group" === yF.kind) {
                              const FF = yF.prelude + yF.parts.join("") + "}";
                              LF = yF.fixColons ? CL(FF) : FF
                            } else LF = uL(yF.parts.join(""))
                          } catch (FF) {}
                          UF(LF)
                        } else {
                          ZF -= 1;
                          try {
                            pF(yF)
                          } catch (FF) {
                            UF(null)
                          }
                        }
                      }
                    } catch (FF) {
                      yF = !0, EF = null
                    } finally {
                      iF(XF() - VF)
                    }
                    return yF
                  },
                  text: () => yF ? EF : null,
                  remainingRules() {
                    if (yF) return 0;
                    let FF = 0;
                    for (const yF of LF) FF += yF.rules.length - yF.index;
                    return FF
                  }
                }
              }(EF))
            } catch (FF) {}
            if (!yF || !EF) return LL(), null;
            const VF = yF;
            let UF = !1;
            const ZF = {
              sheet: EF,
              invalidate() {
                UF = !0
              }
            };
            this.pendingDeferredSheets.add(ZF);
            let pF = !1;
            return {
              advance: yF => {
                if (pF) return !0;
                const uF = XF(),
                  HF = IF();
                let NF = !0;
                try {
                  if (UF) return pF = !0, LL(), !0;
                  if (!VF.advance(yF)) return NF = !1, !1;
                  pF = !0;
                  const ZF = VF.text();
                  if (!FF.isConnected) return !0;
                  let uF = null;
                  try {
                    uF = FF.sheet
                  } catch (FF) {}
                  return uF !== EF ? (LL(), !0) : ZF ? (this.emitCssTextMutation(FF, LF, ZF), !0) : (LL(), !0)
                } finally {
                  NF && this.pendingDeferredSheets.delete(ZF), DF(rF = XF() - uF, null != (AF = HF) ? AF : kF) || (lF.totalMs += rF, rF > lF.slowestSliceMs && (lF.slowestSliceMs = rF))
                }
                var rF, AF
              },
              remainingRules: () => VF.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(ZF)
              }
            }
          }
          onCssomSheetMutation(FF) {
            if (FF && 0 !== this.pendingDeferredSheets.size)
              for (const LF of this.pendingDeferredSheets) LF.sheet === FF && (this.pendingDeferredSheets.delete(LF), LF.invalidate())
          }
          inlineDeferredLinkElement(FF, LF) {
            var yF;
            null === (yF = this.beginDeferredLinkInlining(FF, LF)) || void 0 === yF || yF.advance(1 / 0)
          }
          emitCssTextMutation(FF, LF, yF) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: LF,
                attributes: {
                  _cssText: aL({
                    element: FF,
                    name: "_cssText",
                    value: yF,
                    maskAllElementAttributes: this.maskAllElementAttributes,
                    maskAttributeFn: this.maskAttributeFn
                  })
                }
              }]
            })
          }
          trackLinkElement(FF) {
            this.trackedLinkElements.has(FF) || (this.trackedLinkElements.add(FF), this.trackStylesheetInLinkElement(FF))
          }
          adoptStyleSheets(FF, LF) {
            if (0 === FF.length) return;
            const yF = {
                id: LF,
                styleIds: []
              },
              EF = [];
            for (const VF of FF) {
              let FF;
              if (this.styleMirror.has(VF)) FF = this.styleMirror.getId(VF);
              else {
                const LF = this.styleMirror.add(VF);
                FF = LF;
                const yF = XF();
                try {
                  TF((() => {
                    try {
                      const FF = VF.rules || VF.cssRules;
                      FF && xF(FF)
                    } catch (FF) {}
                    EF.push({
                      styleId: LF,
                      rules: Array.from(VF.rules || CSSRule, ((FF, LF) => ({
                        rule: AL(FF, VF.href),
                        index: LF
                      })))
                    })
                  }))
                } finally {
                  iF(XF() - yF)
                }
              }
              yF.styleIds.push(FF)
            }
            EF.length > 0 && (yF.styles = EF), this.adoptedStyleSheetCb(yF)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), TL.forEach((FF => FF.abort())), TL.clear()
          }
          trackStylesheetInLinkElement(FF) {}
        },
        XE = class {
          constructor() {
            VL(this, "nodeMap", new WeakMap), VL(this, "active", !1)
          }
          inOtherBuffer(FF, LF) {
            const yF = this.nodeMap.get(FF);
            return yF && Array.from(yF).some((FF => FF !== LF))
          }
          add(FF, LF) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(FF, (this.nodeMap.get(FF) || new Set).add(LF))
          }
          destroy() {}
        },
        kE = !1;
      try {
        if (2 !== Array.from([1], (FF => 2 * FF))[0]) {
          var PE;
          const FF = document.createElement("iframe");
          document.body.appendChild(FF), Array.from = (null === (PE = FF.contentWindow) || void 0 === PE ? void 0 : PE.Array.from) || Array.from, document.body.removeChild(FF)
        }
      } catch (FF) {
        console.debug("Unable to override Array.from", FF)
      }
      var nE = new vL,
        IE = new Set([uF.Mutation, uF.MediaInteraction, uF.StyleSheetRule, uF.CanvasMutation, uF.Font, uF.Log, uF.StyleDeclaration, uF.AdoptedStyleSheet]);

      function DE(FF) {
        const LF = window;
        if ("function" == typeof LF.requestIdleCallback) {
          const yF = LF.requestIdleCallback(FF, {
            timeout: 2e3
          });
          return {
            cancel() {
              var FF;
              return null === (FF = LF.cancelIdleCallback) || void 0 === FF ? void 0 : FF.call(LF, yF)
            }
          }
        }
        const yF = setTimeout(FF, 250);
        return {
          cancel: () => clearTimeout(yF)
        }
      }

      function WE() {
        let FF, LF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          yF = !1,
          VF = !1;
        const {
          emit: UF,
          checkoutEveryNms: ZF,
          checkoutEveryNth: HF,
          blockClass: NF = "rr-block",
          blockSelector: rF = null,
          ignoreClass: AF = "rr-ignore",
          ignoreSelector: CF = null,
          maskTextClass: JF = "rr-mask",
          maskTextSelector: GF = null,
          inlineStylesheet: eF = !0,
          inlineStylesheetBudgetRules: bF,
          maskAllInputs: vF,
          maskInputOptions: QF,
          slimDOMOptions: MF,
          maskInputFn: wF,
          maskTextFn: aF,
          maskAllElementAttributes: RF = !1,
          maskAttributeFn: qF,
          hooks: gF,
          packFn: fF,
          sampling: XF = {},
          dataURLOptions: kF = {},
          canvasResolutionScale: PF,
          canvasMasking: IF,
          mousemoveWait: DF,
          recordDOM: WF = !0,
          recordCanvas: KF = !1,
          recordCrossOriginIframes: cF = !1,
          recordAfter: mF = ("DOMContentLoaded" === LF.recordAfter ? LF.recordAfter : "load"),
          userTriggeredOnInput: hF = !1,
          collectFonts: zF = !1,
          inlineImages: BF = !1,
          plugins: oF,
          keepIframeSrcFn: sF = () => !1,
          ignoreCSSAttributes: SF = new Set([]),
          attributeFilter: lF,
          errorHandler: YF
        } = LF;
        ! function(FF) {
          ky = FF
        }(YF);
        const xF = EF({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, kF),
          TF = !cF || window.parent === window;
        let iF = !1;
        if (!TF) try {
          window.parent.document && (iF = !1)
        } catch (LF) {
          iF = !0
        }
        if (TF && !UF) throw new Error("emit function is required");
        if (!TF && !iF) return () => {};
        void 0 !== DF && void 0 === XF.mousemove && (XF.mousemove = DF), nE.reset();
        const dF = !0 === vF ? {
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
          } : void 0 !== QF ? QF : {
            password: !0
          },
          LL = Ey(void 0 !== MF && MF);
        let EL;
        ! function() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in FF && !FF.NodeList.prototype.forEach && (FF.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in FF && !FF.DOMTokenList.prototype.forEach && (FF.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let VL = 0;
        const UL = new Map;
        let ZL, pL;
        const uL = FF => {
          for (const LF of oF || []) LF.eventProcessor && (FF = LF.eventProcessor(FF));
          return fF && !iF && (FF = fF(FF)), FF
        };
        RE = (FF, LF) => {
          var yF;
          const EF = FF;
          if (EF.timestamp = Cy(), !(null === (yF = my[0]) || void 0 === yF ? void 0 : yF.isFrozen()) || EF.type === pF.FullSnapshot || EF.type === pF.IncrementalSnapshot && IE.has(EF.data.source) || my.forEach((FF => FF.unfreeze())), TF) null == UF || UF(uL(EF), LF);
          else if (iF) {
            const FF = {
              type: "rrweb",
              event: uL(EF),
              origin: window.location.origin,
              isCheckout: LF
            };
            window.parent.postMessage(FF, "*")
          }
          if (EF.type === pF.FullSnapshot) EL = EF, VL = 0;
          else if (EF.type === pF.IncrementalSnapshot) {
            if (EF.data.source === uF.Mutation && EF.data.isAttachIframe) return;
            VL++, (HF && VL >= HF || ZF && EF.timestamp - EL.timestamp > ZF) && qE(!0)
          }
        };
        const HL = FF => {
            if (FF.removes && FF.removes.length > 0) {
              const LF = FF.adds.length > 0 ? new Set(FF.adds.map((FF => FF.node.id))) : null,
                yF = new Set;
              if (FF.adds.length > 0)
                for (const EF of FF.adds) {
                  const FF = nE.Cz(EF.node.id);
                  FF && "IFRAME" === FF.nodeName && yF.add(FF)
                }
              FF.removes.forEach((FF => {
                let {
                  id: EF
                } = FF;
                if (LF && LF.has(EF)) return;
                const VF = CL.getIframeElementById(EF);
                VF && yF.has(VF) ? CL.forgetIframeId(EF) : (null == ZL || ZL(EF), CL.removeIframeById(EF))
              })), null == pL || pL(), CL.cleanupDetachedIframes()
            }
            RE({
              type: pF.IncrementalSnapshot,
              data: EF({
                source: uF.Mutation
              }, FF)
            })
          },
          NL = FF => RE({
            type: pF.IncrementalSnapshot,
            data: EF({
              source: uF.Scroll
            }, FF)
          }),
          rL = FF => RE({
            type: pF.IncrementalSnapshot,
            data: EF({
              source: uF.CanvasMutation
            }, FF)
          }),
          AL = new tE({
            mutationCb: HL,
            adoptedStyleSheetCb: FF => RE({
              type: pF.IncrementalSnapshot,
              data: EF({
                source: uF.AdoptedStyleSheet
              }, FF)
            }),
            maskAllElementAttributes: RF,
            maskAttributeFn: qF
          }),
          CL = new FE({
            mirror: nE,
            mutationCb: HL,
            stylesheetManager: AL,
            recordCrossOriginIframes: cF,
            wrappedEmit: RE
          });
        for (const EF of oF || []) EF.getMirror && EF.getMirror({
          nodeMirror: nE,
          crossOriginIframeMirror: CL.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: CL.crossOriginIframeStyleMirror
        });
        const JL = new XE,
          GL = null == IF ? void 0 : IF.configured;
        gE = new fE({
          recordCanvas: KF,
          mutationCb: rL,
          win: window,
          blockClass: NF,
          blockSelector: rF,
          mirror: nE,
          sampling: XF.canvas,
          dataURLOptions: xF,
          resolutionScale: PF,
          canvasMasking: IF
        });
        const eL = new LE({
          mutationCb: HL,
          scrollCb: NL,
          bypassOptions: {
            blockClass: NF,
            blockSelector: rF,
            maskTextClass: JF,
            maskTextSelector: GF,
            inlineStylesheet: eF,
            maskInputOptions: dF,
            dataURLOptions: xF,
            maskTextFn: aF,
            maskInputFn: wF,
            maskAllElementAttributes: RF,
            maskAttributeFn: qF,
            recordCanvas: KF,
            canvasMaskingConfigured: GL,
            inlineImages: BF,
            sampling: XF,
            slimDOMOptions: LL,
            iframeManager: CL,
            stylesheetManager: AL,
            canvasManager: gE,
            keepIframeSrcFn: sF,
            processedNodeManager: JL,
            attributeFilter: lF
          },
          mirror: nE
        });
        qE = function() {
          let LF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (WF) {
            OF(bF);
            try {
              if (RE({
                  type: pF.Meta,
                  data: {
                    href: window.location.href,
                    width: ey(),
                    height: Gy()
                  }
                }, LF), yF) return;
              null == FF || FF.cancel(), FF = void 0, AL.reset(), eL.init(), my.forEach((FF => FF.lock()));
              let EF = null,
                VF = [];
              try {
                EF = function(FF, LF) {
                  const {
                    mirror: yF = new vL,
                    blockClass: EF = "rr-block",
                    blockSelector: VF = null,
                    maskTextClass: UF = "rr-mask",
                    maskTextSelector: ZF = null,
                    inlineStylesheet: pF = !0,
                    inlineImages: uF = !1,
                    recordCanvas: HF = !1,
                    canvasMaskingConfigured: NF,
                    maskAllInputs: rF = !1,
                    maskTextFn: AF,
                    maskInputFn: CF,
                    maskAllElementAttributes: JF = !1,
                    maskAttributeFn: GF,
                    slimDOM: eF = !1,
                    dataURLOptions: bF,
                    preserveWhiteSpace: vF,
                    onSerialize: QF,
                    onIframeLoad: MF,
                    iframeLoadTimeout: wF,
                    onIframeListenerRegistered: aF,
                    onStylesheetLoad: RF,
                    stylesheetLoadTimeout: qF,
                    keepIframeSrcFn: gF = () => !1,
                    maxDepth: fF,
                    inlineStylesheetBudgetRules: tF
                  } = LF || {}, XF = !0 === rF ? {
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
                  } : !1 === rF ? {
                    password: !0
                  } : rF, kF = Ey(eF);
                  OF(tF);
                  try {
                    return yy(FF, {
                      doc: FF,
                      mirror: yF,
                      blockClass: EF,
                      blockSelector: VF,
                      maskTextClass: UF,
                      maskTextSelector: ZF,
                      skipChild: !1,
                      inlineStylesheet: pF,
                      maskInputOptions: XF,
                      maskTextFn: AF,
                      maskInputFn: CF,
                      maskAllElementAttributes: JF,
                      maskAttributeFn: GF,
                      slimDOMOptions: kF,
                      dataURLOptions: bF,
                      inlineImages: uF,
                      recordCanvas: HF,
                      canvasMaskingConfigured: NF,
                      preserveWhiteSpace: vF,
                      onSerialize: QF,
                      onIframeLoad: MF,
                      iframeLoadTimeout: wF,
                      onIframeListenerRegistered: aF,
                      onStylesheetLoad: RF,
                      stylesheetLoadTimeout: qF,
                      keepIframeSrcFn: gF,
                      newlyAddedElement: !1,
                      maxDepth: fF
                    })
                  } finally {
                    jF()
                  }
                }(document, {
                  mirror: nE,
                  blockClass: NF,
                  blockSelector: rF,
                  maskTextClass: JF,
                  maskTextSelector: GF,
                  inlineStylesheet: eF,
                  maskAllInputs: dF,
                  inlineStylesheetBudgetRules: bF,
                  maskTextFn: aF,
                  maskInputFn: wF,
                  maskAllElementAttributes: RF,
                  maskAttributeFn: qF,
                  slimDOM: LL,
                  dataURLOptions: xF,
                  recordCanvas: KF,
                  canvasMaskingConfigured: GL,
                  inlineImages: BF,
                  onSerialize(FF) {
                    ay(FF, nE) && CL.addIframe(FF), Ry(FF, nE) && AL.trackLinkElement(FF), qy(FF) && eL.addShadowRoot(tF.shadowRoot(FF), document)
                  },
                  onIframeLoad(FF, LF) {
                    CL.attachIframe(FF, LF), eL.observeAttachShadow(FF)
                  },
                  onIframeListenerRegistered(FF, LF) {
                    CL.registerLoadListenerDisposer(FF, LF)
                  },
                  onStylesheetLoad(FF, LF) {
                    AL.attachLinkElement(FF, LF)
                  },
                  keepIframeSrcFn: sF
                })
              } finally {
                VF = FL()
              }
              if (yF) return;
              if (!EF) return console.warn("Failed to snapshot the document");
              if (RE({
                  type: pF.FullSnapshot,
                  data: {
                    node: EF,
                    initialOffset: Jy(window)
                  }
                }, LF), yF) return;
              if (my.forEach((FF => FF.unlock())), gE.onFullSnapshot(), VF.length) {
                const LF = function(FF, LF, yF) {
                  let EF = !1,
                    VF = null,
                    UF = 0,
                    ZF = null;
                  const pF = () => null !== ZF || FF.length > UF,
                    uF = () => {
                      const yF = FF[UF];
                      FF[UF] = null, UF += 1, yF && py((() => {
                        ZF = LF.beginDeferredLinkInlining(yF, nE.getId(yF))
                      }))
                    },
                    HF = () => {
                      if (!ZF) return;
                      const FF = ZF;
                      let LF = !0;
                      py((() => {
                        LF = FF.advance(200)
                      })), LF && (ZF = null)
                    },
                    NF = FF => {
                      if (VF = null, EF) return;
                      let LF = 0;
                      do {
                        try {
                          ZF || uF(), HF()
                        } catch (FF) {
                          null == ZF || ZF.discard(), ZF = null, yL(1)
                        }
                        LF += 1
                      } while (!EF && pF() && (FF ? !FF.didTimeout && FF.timeRemaining() > 5 : 10 > LF));
                      EF || (pF() ? VF = DE(NF) : yF())
                    };
                  return VF = DE(NF), {
                    cancel() {
                      EF = !0, null == ZF || ZF.discard(), ZF = null, null == VF || VF.cancel(), VF = null
                    },
                    flush() {
                      if (EF) return;
                      EF = !0, null == VF || VF.cancel(), VF = null;
                      let LF = 0,
                        NF = 0;
                      for (; pF() && 50 > LF;) {
                        ZF || uF();
                        const yF = ZF;
                        if (yF)
                          if (Math.floor(yF.remainingRules() / 200) + 1 > 50 - LF) yF.discard(), ZF = null, NF += 1;
                          else {
                            try {
                              HF()
                            } catch (FF) {
                              null == ZF || ZF.discard(), ZF = null, NF += 1
                            }
                            LF += 1
                          }
                      }
                      if (pF() || NF > 0) {
                        let LF = NF + (null !== ZF ? 1 : 0);
                        for (let yF = UF; FF.length > yF; yF++) null !== FF[yF] && (LF += 1);
                        yL(LF), null == ZF || ZF.discard(), ZF = null
                      }
                      yF()
                    }
                  }
                }(VF, AL, (() => {
                  FF === LF && (FF = void 0)
                }));
                FF = LF
              }
              cF && CL.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && AL.adoptStyleSheets(document.adoptedStyleSheets, nE.getId(document))
            } finally {
              jF()
            }
          }
        };
        try {
          const LF = [];
          LF.push(Uy("pagehide", (() => {
            try {
              null == FF || FF.flush()
            } catch (LF) {}
            FF = void 0
          }), window));
          for (const FF of ["visibilitychange", "freeze", "resume"]) LF.push(Uy(FF, nF, document));
          ZL = FF => {
            const yF = UL.get(FF);
            yF && (yF.forEach((FF => {
              py(FF);
              const yF = LF.indexOf(FF); - 1 !== yF && LF.splice(yF, 1)
            })), UL.delete(FF))
          }, pL = () => {
            for (const [LF] of UL) {
              const yF = nE.Cz(LF);
              if (yF) try {
                yF.contentDocument && yF.contentDocument.defaultView || null == ZL || ZL(LF)
              } catch (FF) {
                null == ZL || ZL(LF)
              } else null == ZL || ZL(LF)
            }
          };
          const UF = FF => {
            var LF;
            return cy(xy)({
              mutationCb: HL,
              mousemoveCb: (FF, LF) => RE({
                type: pF.IncrementalSnapshot,
                data: {
                  source: LF,
                  positions: FF
                }
              }),
              mouseInteractionCb: FF => RE({
                type: pF.IncrementalSnapshot,
                data: EF({
                  source: uF.MouseInteraction
                }, FF)
              }),
              scrollCb: NL,
              viewportResizeCb: FF => RE({
                type: pF.IncrementalSnapshot,
                data: EF({
                  source: uF.ViewportResize
                }, FF)
              }),
              inputCb: FF => RE({
                type: pF.IncrementalSnapshot,
                data: EF({
                  source: uF.Input
                }, FF)
              }),
              mediaInteractionCb: FF => RE({
                type: pF.IncrementalSnapshot,
                data: EF({
                  source: uF.MediaInteraction
                }, FF)
              }),
              styleSheetRuleCb: FF => RE({
                type: pF.IncrementalSnapshot,
                data: EF({
                  source: uF.StyleSheetRule
                }, FF)
              }),
              styleDeclarationCb: FF => RE({
                type: pF.IncrementalSnapshot,
                data: EF({
                  source: uF.StyleDeclaration
                }, FF)
              }),
              canvasMutationCb: rL,
              fontCb: FF => RE({
                type: pF.IncrementalSnapshot,
                data: EF({
                  source: uF.Font
                }, FF)
              }),
              selectionCb(FF) {
                RE({
                  type: pF.IncrementalSnapshot,
                  data: EF({
                    source: uF.Selection
                  }, FF)
                })
              },
              customElementCb(FF) {
                RE({
                  type: pF.IncrementalSnapshot,
                  data: EF({
                    source: uF.CustomElement
                  }, FF)
                })
              },
              blockClass: NF,
              ignoreClass: AF,
              ignoreSelector: CF,
              maskTextClass: JF,
              maskTextSelector: GF,
              maskInputOptions: dF,
              inlineStylesheet: eF,
              sampling: XF,
              recordDOM: WF,
              recordCanvas: KF,
              canvasMaskingConfigured: GL,
              inlineImages: BF,
              userTriggeredOnInput: hF,
              collectFonts: zF,
              doc: FF,
              maskInputFn: wF,
              maskTextFn: aF,
              maskAllElementAttributes: RF,
              maskAttributeFn: qF,
              keepIframeSrcFn: sF,
              blockSelector: rF,
              slimDOMOptions: LL,
              dataURLOptions: xF,
              mirror: nE,
              iframeManager: CL,
              stylesheetManager: AL,
              shadowDomManager: eL,
              processedNodeManager: JL,
              canvasManager: gE,
              ignoreCSSAttributes: SF,
              attributeFilter: lF,
              plugins: (null == oF || null === (LF = oF.filter((FF => FF.observer))) || void 0 === LF ? void 0 : LF.map((FF => ({
                name: FF.name,
                observer: FF.observer,
                options: FF.options,
                callback: LF => RE({
                  type: pF.Plugin,
                  data: {
                    plugin: FF.name,
                    payload: LF
                  }
                })
              })))) || []
            }, gF)
          };
          CL.addLoadListener((FF => {
            try {
              const yF = nE.getId(FF),
                EF = UF(FF.contentDocument);
              if ("function" == typeof EF && (LF.push(EF), -1 !== yF)) {
                let FF = UL.get(yF);
                FF || (FF = new Set, UL.set(yF, FF)), FF.add(EF)
              }
            } catch (LF) {
              console.warn(LF)
            }
          })), CL.addPageHideListener((FF => {
            const LF = nE.getId(FF);
            null == ZL || ZL(LF), oy(FF)
          }));
          let ZF = -1;
          const HF = FF => RE({
              type: pF.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: FF
              }
            }),
            bF = () => {
              var FF, LF, yF, EF;
              const VF = document,
                UF = null !== (FF = null !== (LF = null !== (yF = null !== (EF = VF.fullscreenElement) && void 0 !== EF ? EF : VF.webkitFullscreenElement) && void 0 !== yF ? yF : VF.mozFullScreenElement) && void 0 !== LF ? LF : VF.msFullscreenElement) && void 0 !== FF ? FF : null,
                pF = UF ? nE.getId(UF) : -1;
              pF !== ZF && (-1 !== ZF && HF({
                id: ZF,
                enter: !1
              }), ZF = pF, -1 !== pF && HF({
                id: pF,
                enter: !0
              }))
            },
            vF = () => {
              if (yF || VF) return;
              if (VF = !0, qE(), yF) return;
              const FF = UF(document);
              yF ? "function" == typeof FF && uy([FF]) : ("function" == typeof FF && LF.push(FF), LF.push(Uy("fullscreenchange", bF)), LF.push(Uy("webkitfullscreenchange", bF)), LF.push(Uy("mozfullscreenchange", bF)), LF.push(Uy("MSFullscreenChange", bF)), kE = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? vF() : (LF.push(Uy("DOMContentLoaded", (() => {
            RE({
              type: pF.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === mF && setTimeout(vF, 0)
          }))), LF.push(Uy("load", (() => {
            RE({
              type: pF.Load,
              data: {}
            }), "load" === mF && vF()
          }), window))), () => {
            yF = !0;
            try {
              null == FF || FF.flush()
            } catch (LF) {}
            FF = void 0, uy(LF), JL.destroy(), CL.removeLoadListener(), CL.destroy(), UL.clear(), eL.reset(), nE.reset(), kE = !1, ky = void 0
          }
        } catch (LF) {
          console.warn(LF)
        }
      }
      WE.addCustomEvent = (FF, LF) => {
        if (!kE) throw new Error("please add custom event after start recording");
        RE({
          type: pF.Custom,
          data: {
            tag: FF,
            payload: LF
          }
        })
      }, WE.freezePage = () => {
        my.forEach((FF => FF.freeze()))
      }, WE.takeFullSnapshot = FF => {
        if (!kE) throw new Error("please take full snapshot after start recording");
        qE(FF)
      }, WE.isRecording = () => kE, WE.mirror = nE, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var KE = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${KE.source}`, "i"), new RegExp(KE.source, "gi"), "0".repeat(32), "0".repeat(16);
      var cE = Object.create(null);

      function mE(FF) {
        return mE = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
          return typeof FF
        } : function(FF) {
          return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
        }, mE(FF)
      }

      function hE(FF, LF, yF) {
        return (LF = function(FF) {
          var LF = function(FF) {
            if ("object" != mE(FF) || !FF) return FF;
            var LF = FF[Symbol.toPrimitive];
            if (void 0 !== LF) {
              var yF = LF.call(FF, "string");
              if ("object" != mE(yF)) return yF;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(FF)
          }(FF);
          return "symbol" == mE(LF) ? LF : LF + ""
        }(LF)) in FF ? Object.defineProperty(FF, LF, {
          value: yF,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : FF[LF] = yF, FF
      }
      cE.Node = Object.create(null), cE.ShadowRoot = Object.create(null), cE.MutationObserver = Object.create(null), cE.Element = Object.create(null);
      var zE = class {
          constructor(FF) {
            hE(this, "fileName", void 0), hE(this, "functionName", void 0), hE(this, "lineNumber", void 0), hE(this, "columnNumber", void 0), this.fileName = FF.fileName || "", this.functionName = FF.functionName || "", this.lineNumber = FF.lineNumber, this.columnNumber = FF.columnNumber
          }
          toString() {
            const FF = this.lineNumber || "",
              LF = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${FF}:${LF})` : `${this.fileName}:${FF}:${LF}`
          }
        },
        BE = /(^|@)\S+:\d+/,
        oE = /^\s*at .*(\S+:\d+|\(native\))/m,
        sE = /^(eval@)?(\[native code])?$/,
        SE = {
          parse(FF) {
            return FF ? void 0 !== FF.stacktrace || void 0 !== FF["opera#sourceloc"] ? this.parseOpera(FF) : FF.stack && FF.stack.match(oE) ? this.parseV8OrIE(FF) : FF.stack ? this.parseFFOrSafari(FF) : [] : []
          },
          extractLocation(FF) {
            if (-1 === FF.indexOf(":")) return [FF];
            const LF = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(FF.replace(/[()]/g, ""));
            if (!LF) throw new Error(`Cannot parse given url: ${FF}`);
            return [LF[1], LF[2] || void 0, LF[3] || void 0]
          },
          parseV8OrIE(FF) {
            return FF.stack.split("\n").filter((function(FF) {
              return !!FF.match(oE)
            }), this).map((function(FF) {
              FF.indexOf("(eval ") > -1 && (FF = FF.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let LF = FF.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const yF = LF.match(/ (\((.+):(\d+):(\d+)\)$)/);
              LF = yF ? LF.replace(yF[0], "") : LF;
              const EF = LF.split(/\s+/).slice(1),
                VF = this.extractLocation(yF ? yF[1] : EF.pop());
              return new zE({
                functionName: EF.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(VF[0]) > -1 ? void 0 : VF[0],
                lineNumber: VF[1],
                columnNumber: VF[2]
              })
            }), this)
          },
          parseFFOrSafari(FF) {
            return FF.stack.split("\n").filter((function(FF) {
              return !FF.match(sE)
            }), this).map((function(FF) {
              if (FF.indexOf(" > eval") > -1 && (FF = FF.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === FF.indexOf("@") && -1 === FF.indexOf(":")) return new zE({
                functionName: FF
              });
              {
                const LF = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  yF = FF.match(LF),
                  EF = yF && yF[1] ? yF[1] : void 0,
                  VF = this.extractLocation(FF.replace(LF, ""));
                return new zE({
                  functionName: EF,
                  fileName: VF[0],
                  lineNumber: VF[1],
                  columnNumber: VF[2]
                })
              }
            }), this)
          },
          parseOpera(FF) {
            return !FF.stacktrace || FF.message.indexOf("\n") > -1 && FF.message.split("\n").length > FF.stacktrace.split("\n").length ? this.parseOpera9(FF) : FF.stack ? this.parseOpera11(FF) : this.parseOpera10(FF)
          },
          parseOpera9(FF) {
            const LF = /Line (\d+).*script (?:in )?(\S+)/i,
              yF = FF.message.split("\n"),
              EF = [];
            for (let VF = 2, UF = yF.length; UF > VF; VF += 2) {
              const FF = LF.exec(yF[VF]);
              FF && EF.push(new zE({
                fileName: FF[2],
                lineNumber: parseFloat(FF[1])
              }))
            }
            return EF
          },
          parseOpera10(FF) {
            const LF = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              yF = FF.stacktrace.split("\n"),
              EF = [];
            for (let VF = 0, UF = yF.length; UF > VF; VF += 2) {
              const FF = LF.exec(yF[VF]);
              FF && EF.push(new zE({
                functionName: FF[3] || void 0,
                fileName: FF[2],
                lineNumber: parseFloat(FF[1])
              }))
            }
            return EF
          },
          parseOpera11(FF) {
            return FF.stack.split("\n").filter((function(FF) {
              return !!FF.match(BE) && !FF.match(/^Error created at/)
            }), this).map((function(FF) {
              const LF = FF.split("@"),
                yF = this.extractLocation(LF.pop());
              return new zE({
                functionName: (LF.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: yF[0],
                lineNumber: yF[1],
                columnNumber: yF[2]
              })
            }), this)
          }
        };

      function lE(FF) {
        if (!FF || !FF.outerHTML) return "";
        let LF = "";
        for (; FF.parentElement;) {
          let yF = FF.localName;
          if (!yF) break;
          yF = yF.toLowerCase();
          const EF = FF.parentElement,
            VF = [];
          if (EF.children && EF.children.length > 0)
            for (let FF = 0; EF.children.length > FF; FF++) {
              const LF = EF.children[FF];
              LF.localName && LF.localName.toLowerCase && LF.localName.toLowerCase() === yF && VF.push(LF)
            }
          VF.length > 1 && (yF += `:eq(${VF.indexOf(FF)})`), LF = yF + (LF ? ">" + LF : ""), FF = EF
        }
        return LF
      }

      function OE(FF) {
        return Array.isArray(FF)
      }

      function jE(FF) {
        return "object" == typeof FF && null !== FF && !OE(FF)
      }

      function YE(FF, LF) {
        if (0 === LF) return !0;
        const yF = Object.keys(FF);
        for (const EF of yF)
          if (jE(FF[EF]) && YE(FF[EF], LF - 1)) return !0;
        return !1
      }

      function xE(FF, LF) {
        const yF = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(yF, LF);
        const EF = [],
          VF = [];
        return JSON.stringify(FF, (function(FF, LF) {
          if (EF.length > 0) {
            const yF = EF.indexOf(this);
            ~yF ? EF.splice(yF + 1) : EF.push(this), ~yF ? VF.splice(yF, 1 / 0, FF) : VF.push(FF), ~EF.indexOf(LF) && (LF = EF[0] === LF ? "[Circular ~]" : "[Circular ~." + VF.slice(0, EF.indexOf(LF)).join(".") + "]")
          } else EF.push(LF);
          if (null === LF) return LF;
          if (void 0 === LF) return "undefined";
          if (jE(UF = LF) && Object.keys(UF).length > yF.numOfKeysLimit || "function" == typeof UF || jE(UF) && YE(UF, yF.depthOfLimit)) return function(FF) {
            let LF = FF.toString();
            return yF.stringLengthLimit && LF.length > yF.stringLengthLimit && (LF = `${LF.slice(0,yF.stringLengthLimit)}...`), LF
          }(LF);
          var UF;
          if ("bigint" == typeof LF) return LF.toString() + "n";
          if (LF instanceof Event) {
            const FF = {};
            for (const yF in LF) {
              const EF = LF[yF];
              FF[yF] = OE(EF) ? lE(EF.length ? EF[0] : null) : EF
            }
            return FF
          }
          return LF instanceof Node ? LF instanceof HTMLElement ? LF ? LF.outerHTML : "" : LF.nodeName : LF instanceof Error ? LF.stack ? LF.stack + "\nEnd of stack for Error object" : LF.name + ": " + LF.message : LF
        }))
      }
      var TE = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function iE(FF, LF, yF) {
        const EF = yF ? Object.assign({}, TE, yF) : TE,
          VF = EF.logger;
        if (!VF) return () => {};
        let UF;
        UF = "string" == typeof VF ? LF[VF] : VF;
        let ZF = 0,
          pF = !1,
          uF = !0;
        const HF = [];
        if (EF.level.includes("error")) {
          const yF = LF => {
            const yF = LF.message;
            FF({
              level: "error",
              trace: SE.parse(LF.error).map((FF => FF.toString())),
              payload: [xE(yF, EF.stringifyOptions)]
            })
          };
          LF.addEventListener("error", yF), HF.push((() => {
            LF.removeEventListener("error", yF)
          }));
          const VF = LF => {
            let yF, VF;
            LF.reason instanceof Error ? (yF = LF.reason, VF = [xE(`Uncaught (in promise) ${yF.name}: ${yF.message}`, EF.stringifyOptions)]) : (yF = new Error, VF = [xE("Uncaught (in promise)", EF.stringifyOptions), xE(LF.reason, EF.stringifyOptions)]), FF({
              level: "error",
              trace: SE.parse(yF).map((FF => FF.toString())),
              payload: VF
            })
          };
          LF.addEventListener("unhandledrejection", VF), HF.push((() => {
            LF.removeEventListener("unhandledrejection", VF)
          }))
        }
        for (const rF of EF.level) HF.push(NF(UF, rF));
        return () => {
          uF = !1, HF.forEach((FF => FF()))
        };

        function NF(LF, yF) {
          return LF[yF] ? function(VF, UF) {
            try {
              if (!(UF in VF)) return () => {};
              const HF = VF[UF],
                NF = {
                  next: HF
                },
                rF = (VF => function() {
                  for (var UF = arguments.length, HF = new Array(UF), NF = 0; NF < UF; NF++) HF[NF] = arguments[NF];
                  if (VF.apply(LF, HF), uF && !("assert" === yF && HF[0] || pF)) {
                    pF = !0;
                    try {
                      const LF = SE.parse(new Error).map((FF => FF.toString())).splice(1),
                        VF = ("assert" === yF ? HF.slice(1) : HF).map((FF => xE(FF, EF.stringifyOptions)));
                      ZF++, EF.lengthThreshold > ZF ? FF({
                        level: yF,
                        trace: LF,
                        payload: VF
                      }) : ZF === EF.lengthThreshold && FF({
                        level: "warn",
                        trace: [],
                        payload: [xE("The number of log records reached the threshold.")]
                      })
                    } catch (FF) {
                      VF.apply(LF, ["rrweb logger error:", FF, ...HF])
                    } finally {
                      pF = !1
                    }
                  }
                })((function() {
                  for (var FF = arguments.length, LF = new Array(FF), yF = 0; yF < FF; yF++) LF[yF] = arguments[yF];
                  return NF.next.apply(this, LF)
                }));
              return "function" == typeof rF && (rF.prototype = rF.prototype || {}, Object.defineProperties(rF, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: HF
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: NF
                }
              })), VF[UF] = rF, () => {
                if (VF[UF] === rF) return void(VF[UF] = NF.next);
                const FF = FF => {
                  var LF;
                  return "function" == typeof FF ? null !== (LF = FF.__rrweb_layer__) && void 0 !== LF ? LF : FF.__posthog_layer__ : void 0
                };
                let LF = VF[UF],
                  yF = FF(LF);
                for (; yF;) {
                  if (yF.next === rF) return void(yF.next = NF.next);
                  LF = yF.next, yF = FF(LF)
                }
              }
            } catch (FF) {
              return () => {}
            }
          }(LF, yF) : () => {}
        }
      }
      const dE = "u" > typeof window ? window : void 0,
        FV = "u" > typeof globalThis ? globalThis : dE,
        LV = null == FV ? void 0 : FV.document,
        yV = null == FV ? void 0 : FV.location;
      null != FV && FV.XMLHttpRequest && new FV.XMLHttpRequest;
      const EV = "undefined" != typeof globalThis ? globalThis : dE;
      EV && "undefined" == typeof self && (EV.self = EV), EV && "undefined" == typeof File && (EV.File = function() {});
      const VV = null != dE ? dE : {},
        UV = Object.prototype,
        ZV = UV.hasOwnProperty,
        pV = UV.toString,
        uV = Array.isArray || function(FF) {
          return "[object Array]" === pV.call(FF)
        },
        HV = FF => "function" == typeof FF,
        NV = FF => FF === Object(FF) && !uV(FF),
        rV = FF => void 0 === FF,
        AV = FF => "[object String]" == pV.call(FF),
        CV = FF => null === FF,
        JV = FF => rV(FF) || CV(FF),
        GV = FF => "[object Number]" == pV.call(FF) && FF == FF,
        eV = FF => "[object Boolean]" === pV.call(FF),
        bV = FF => FF instanceof FormData;

      function vV(FF, LF, yF, EF, VF) {
        return LF > yF && (EF.warn("min cannot be greater than max."), LF = yF), GV(FF) ? FF > yF ? (EF.warn(" cannot be  greater than max: " + yF + ". Using max value instead."), yF) : LF > FF ? (EF.warn(" cannot be less than min: " + LF + ". Using min value instead."), LF) : FF : (EF.warn(" must be a number. using max or fallback. max: " + yF + ", fallback: " + VF), vV(null != VF ? VF : yF, LF, yF, EF))
      }
      var QV = class {
        constructor(FF) {
          this.C = {}, this.I = FF.I, this.R = vV(FF.bucketSize, 0, 100, FF.A), this.$ = vV(FF.refillRate, 0, this.R, FF.A), this.O = vV(FF.refillInterval, 0, 864e5, FF.A)
        }
        F(FF, LF) {
          const yF = Math.floor((LF - FF.lastAccess) / this.O);
          yF > 0 && (FF.tokens = Math.min(FF.tokens + yF * this.$, this.R), FF.lastAccess = FF.lastAccess + yF * this.O)
        }
        consumeRateLimit(FF) {
          var LF;
          const yF = Date.now(),
            EF = String(FF);
          let VF = this.C[EF];
          return VF ? this.F(VF, yF) : (VF = {
            tokens: this.R,
            lastAccess: yF
          }, this.C[EF] = VF), 0 === VF.tokens || (VF.tokens--, 0 === VF.tokens && (null === (LF = this.I) || void 0 === LF || LF.call(this, FF)), 0 === VF.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function MV(FF) {
        return FF ? FF.split("#")[0] : FF
      }
      const wV = "NativeGzipValidationError";
      let aV;
      const RV = FF => {
          throw function(FF, LF) {
            const yF = new Error(LF);
            try {
              Object.defineProperty(yF, "name", {
                value: FF,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (FF) {}
            return yF
          }(wV, `Native gzip produced invalid output: ${FF}`)
        },
        qV = (gV = UF((function*(FF, LF) {
          18 > FF.size && RV("too-short");
          const yF = new Uint8Array(yield FF.slice(0, 10).arrayBuffer());
          var EF;
          (2 > (EF = yF).length || 31 !== EF[0] || 139 !== EF[1] || 8 !== yF[2]) && RV("invalid-header");
          const VF = new DataView(yield FF.slice(FF.size - 8).arrayBuffer());
          VF.getUint32(0, !0) !== (FF => {
            const LF = (() => {
              if (aV) return aV;
              aV = [];
              for (let FF = 0; 256 > FF; FF++) {
                let LF = FF;
                for (let FF = 0; 8 > FF; FF++) LF = 1 & LF ? 3988292384 ^ LF >>> 1 : LF >>> 1;
                aV[FF] = LF >>> 0
              }
              return aV
            })();
            let yF = 4294967295;
            for (let EF = 0; FF.length > EF; EF++) yF = LF[255 & (yF ^ FF[EF])] ^ yF >>> 8;
            return (4294967295 ^ yF) >>> 0
          })(LF) && RV("invalid-crc");
          const UF = LF.length >>> 0;
          VF.getUint32(4, !0) !== UF && RV("invalid-size")
        })), function(FF, LF) {
          return gV.apply(this, arguments)
        });
      var gV;

      function fV() {
        return fV = UF((function*(FF) {
          let LF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            yF = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const LF = (new TextEncoder).encode(FF),
              yF = new globalThis.CompressionStream("gzip"),
              VF = yF.writable.getWriter(),
              ZF = VF.write(LF).then((() => VF.close())).catch((EF = UF((function*(FF) {
                try {
                  yield VF.abort(FF)
                } catch (FF) {}
                throw FF
              })), function(FF) {
                return EF.apply(this, arguments)
              })),
              pF = new Response(yF.readable).blob(),
              [uF] = yield Promise.all([pF, ZF]);
            return yield qV(uF, LF), uF
          } catch (FF) {
            if (null == yF ? void 0 : yF.rethrow) throw FF;
            return LF && console.error("Failed to gzip compress data", FF), null
          }
          var EF
        })), fV.apply(this, arguments)
      }
      const tV = "0.9.4",
        XV = {
          DEBUG: !1,
          LIB_VERSION: tV,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: tV
        },
        kV = function(FF) {
          let {
            debugEnabled: LF
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const yF = {
            N(yF) {
              let EF;
              try {
                EF = typeof window > "u" ? void 0 : window
              } catch (FF) {
                return
              }
              for (var VF = arguments.length, UF = new Array(VF > 1 ? VF - 1 : 0), ZF = 1; ZF < VF; ZF++) UF[ZF - 1] = arguments[ZF];
              EF && (XV.DEBUG || EF.POSTHOG_DEBUG || LF) && !rV(EF.console) && EF.console && ("__rrweb_original__" in EF.console[yF] ? EF.console[yF].__rrweb_original__ : EF.console[yF])(FF, ...UF)
            },
            debug() {
              for (var FF = arguments.length, LF = new Array(FF), EF = 0; EF < FF; EF++) LF[EF] = arguments[EF];
              yF.N("debug", ...LF)
            },
            info() {
              for (var FF = arguments.length, LF = new Array(FF), EF = 0; EF < FF; EF++) LF[EF] = arguments[EF];
              yF.N("log", ...LF)
            },
            warn() {
              for (var FF = arguments.length, LF = new Array(FF), EF = 0; EF < FF; EF++) LF[EF] = arguments[EF];
              yF.N("warn", ...LF)
            },
            error() {
              for (var FF = arguments.length, LF = new Array(FF), EF = 0; EF < FF; EF++) LF[EF] = arguments[EF];
              yF.N("error", ...LF)
            },
            critical() {
              for (var LF = arguments.length, yF = new Array(LF), EF = 0; EF < LF; EF++) yF[EF] = arguments[EF];
              console.error(FF, ...yF)
            },
            uninitializedWarning(FF) {
              yF.error(`You must initialize PostHog before calling ${FF}`)
            },
            createLogger: (LF, yF) => kV(`${FF} ${LF}`, yF)
          };
          return yF
        },
        PV = kV("[PostHog.js]"),
        nV = PV.createLogger;

      function IV(FF, LF) {
        if (!JV(FF))
          if (uV(FF)) FF.forEach(LF);
          else if (bV(FF)) FF.forEach(((FF, yF) => LF(FF, yF)));
        else
          for (const yF in FF) ZV.call(FF, yF) && LF(FF[yF], yF)
      }

      function DV(FF, LF, yF, EF) {
        const {
          capture: VF = !1,
          passive: UF = !0
        } = null != EF ? EF : {};
        null == FF || FF.addEventListener(LF, yF, {
          capture: VF,
          passive: UF
        })
      }
      const WV = ["localhost", "127.0.0.1"],
        KV = FF => {
          const LF = null == LV ? void 0 : LV.createElement("a");
          return rV(LF) ? null : (LF.href = FF, LF)
        },
        cV = () => {},
        mV = FF => {
          var LF;
          if (HV(FF)) return null !== (LF = FF.__posthog_layer__) && void 0 !== LF ? LF : FF.__rrweb_layer__
        };

      function hV(FF, LF, yF) {
        try {
          if (!(LF in FF)) return cV;
          const EF = {
              next: FF[LF]
            },
            VF = yF((function() {
              for (var FF = arguments.length, LF = new Array(FF), yF = 0; yF < FF; yF++) LF[yF] = arguments[yF];
              return EF.next.apply(this, LF)
            }));
          return HV(VF) && (VF.prototype = VF.prototype || {}, Object.defineProperties(VF, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: EF
            }
          })), FF[LF] = VF, () => {
            if (FF[LF] === VF) return void(FF[LF] = EF.next);
            let yF = FF[LF],
              UF = mV(yF);
            for (; UF;) {
              if (UF.next === VF) return void(UF.next = EF.next);
              yF = UF.next, UF = mV(yF)
            }
          }
        } catch (FF) {
          return cV
        }
      }

      function zV(FF, LF) {
        var yF;
        const EF = function(FF) {
            try {
              return "string" == typeof FF ? new URL(FF).hostname : "url" in FF ? new URL(FF.url).hostname : FF.hostname
            } catch (FF) {
              return null
            }
          }(FF),
          VF = {
            hostname: EF,
            isHostDenied: !1
          };
        if (!(null === (yF = LF.payloadHostDenyList) || void 0 === yF ? void 0 : yF.length) || !(null == EF ? void 0 : EF.trim().length)) return VF;
        for (const UF of LF.payloadHostDenyList)
          if (EF.endsWith(UF)) return {
            hostname: EF,
            isHostDenied: !0
          };
        return VF
      }

      function BV(FF) {
        var LF;
        const yF = null == dE || null === (LF = dE.location) || void 0 === LF ? void 0 : LF.href;
        return rV(yF) ? void 0 : function(FF, LF) {
          var yF;
          const EF = null == FF || null === (yF = FF.config) || void 0 === yF ? void 0 : yF.get_current_url;
          if (!HV(EF)) return LF;
          try {
            const FF = EF(LF);
            return AV(FF) && FF ? FF : LF
          } catch (FF) {
            return PV.error("Error in get_current_url, falling back to window.location.href", FF), LF
          }
        }(FF, yF)
      }
      const oV = "$stored_person_properties",
        sV = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        SV = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        lV = [16, 15, 14, 13],
        OV = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        jV = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        YV = /[0-9A-Za-z_]/;

      function xV(FF) {
        let LF = 0,
          yF = !1;
        for (let EF = FF.length - 1; EF >= 0; EF--) {
          let VF = FF.charCodeAt(EF) - 48;
          yF && (VF *= 2, VF > 9 && (VF -= 9)), LF += VF, yF = !yF
        }
        return LF % 10 == 0
      }
      const TV = 1e6;

      function iV(FF) {
        var LF;
        return Math.min(TV, null !== (LF = FF.payloadSizeLimitBytes) && void 0 !== LF ? LF : TV)
      }
      const dV = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: FF => FF,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: TV,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        FU = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        LU = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        yU = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        EU = FF => {
          JV(FF) || IV(Object.keys(FF), (LF => {
            (FF => {
              const LF = FF.toLowerCase();
              return FU.includes(LF) || yU.some((FF => LF.includes(FF)))
            })(LF) && (FF[LF] = "redacted")
          }))
        },
        VU = ["/s/", "/e/", "/i/"];

      function UU(FF, LF, yF, EF) {
        if (JV(FF)) return FF;
        let VF = (null == LF ? void 0 : LF["content-length"]) || function(FF) {
          return new Blob([FF]).size
        }(FF);
        return AV(VF) && (VF = parseInt(VF)), VF > yF ? `[SessionRecording] ${EF} body too large to record (${VF} bytes)` : FF
      }

      function ZU(FF, LF) {
        if (JV(FF)) return FF;
        let yF = FF;
        return function(FF) {
          let LF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (JV(FF)) return !1;
          if (AV(FF)) {
            if (FF = FF.trim(), LF ? sV.test((FF || "").replace(/[- ]/g, "")) : function(FF) {
                let LF;
                for (SV.lastIndex = 0; LF = SV.exec(FF);) {
                  const FF = LF[2];
                  if (!FF) continue;
                  const yF = FF.replace(/[- ]/g, "");
                  for (let LF = 0; yF.length > LF; LF++)
                    for (const FF of lV) {
                      const EF = LF + FF;
                      if (yF.length >= EF) {
                        const FF = yF.slice(LF, EF);
                        if (sV.test(FF) && xV(FF)) return !0
                      }
                    }
                }
                return !1
              }(FF)) return !1;
            if (LF ? OV.test(FF) : function(FF) {
                let LF;
                for (jV.lastIndex = 0; LF = jV.exec(FF);) {
                  const FF = LF[1],
                    yF = LF[3];
                  if (!(FF && yF && YV.test(FF) && YV.test(yF))) return !0
                }
                return !1
              }(FF)) return !1
          }
          return !0
        }(yF, !1) || (yF = "[SessionRecording] " + LF + " body redacted"), IV(LU, (FF => {
          (null == yF ? void 0 : yF.length) && -1 !== (null == yF ? void 0 : yF.indexOf(FF)) && (yF = "[SessionRecording] " + LF + " body redacted as might contain: " + FF)
        })), yF
      }
      const pU = new WeakSet,
        uU = nV("[Recorder]"),
        HU = FF => "navigation" === FF.entryType,
        NU = FF => "resource" === FF.entryType,
        rU = () => {};

      function AU(FF, LF) {
        var yF;
        return HU(LF) && "complete" === (null === (yF = FF.document) || void 0 === yF ? void 0 : yF.readyState) && LF.loadEventEnd > 0
      }

      function CU(FF, LF) {
        return LF.recordInitialRequests ? FF.performance.getEntries().filter((yF => AU(FF, yF) || NU(yF) && LF.initiatorTypes.includes(yF.initiatorType))) : LF.performanceEntryTypeToObserve.includes("navigation") ? function(FF) {
          var LF;
          return "complete" !== (null === (LF = FF.document) || void 0 === LF ? void 0 : LF.readyState) ? [] : FF.performance.getEntriesByType("navigation").filter((LF => AU(FF, LF)))
        }(FF) : []
      }

      function JU(FF, LF) {
        return !!LF && (eV(LF) || LF[FF])
      }

      function GU(FF) {
        if ("undefined" == typeof Request) return !1;
        if (FF instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(FF)
        } catch (FF) {
          return !1
        }
      }
      const eU = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function bU(FF) {
        let {
          type: LF,
          recordBody: yF,
          headers: EF,
          url: VF
        } = FF;

        function UF(FF) {
          const LF = Object.keys(EF).find((FF => "content-type" === FF.toLowerCase())),
            yF = LF && EF[LF];
          return FF.some((FF => null == yF ? void 0 : yF.toLowerCase().includes(FF)))
        }
        if (!yF) return !1;
        if (function FF(LF) {
            try {
              return "string" == typeof LF ? LF.startsWith("blob:") : LF instanceof URL ? "blob:" === LF.protocol : !!GU(LF) && FF(LF.url)
            } catch (FF) {
              return !1
            }
          }(VF)) return !1;
        if (UF(eU)) return !1;
        if (eV(yF)) return !0;
        if (uV(yF)) return UF(yF);
        const ZF = yF[LF];
        return eV(ZF) ? ZF : UF(ZF)
      }

      function vU(FF, LF, yF, EF, VF) {
        return QU.apply(this, arguments)
      }

      function QU() {
        return QU = UF((function*(FF, LF, yF, EF, VF) {
          let UF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (UF > 10) return uU.warn("Failed to get performance entry for request", {
            url: yF,
            initiatorType: LF
          }), null;
          const ZF = function(FF, LF) {
            for (let yF = FF.length - 1; yF >= 0; yF -= 1)
              if (LF(FF[yF])) return FF[yF]
          }(FF.performance.getEntriesByName(yF), (FF => NU(FF) && FF.initiatorType === LF && (rV(EF) || FF.startTime >= EF) && (rV(VF) || VF >= FF.startTime)));
          return ZF || (yield new Promise((FF => setTimeout(FF, 50 * UF))), vU(FF, LF, yF, EF, VF, UF + 1))
        })), QU.apply(this, arguments)
      }

      function MU(FF) {
        let {
          body: LF,
          options: yF,
          url: EF
        } = FF;
        if (JV(LF)) return null;
        const {
          hostname: VF,
          isHostDenied: UF
        } = zV(EF, yF);
        if (UF) return VF + " is in deny list";
        if (AV(LF)) return LF;
        if ((FF => "u" > typeof Document && FF instanceof Document)(LF)) return LF.textContent;
        if (bV(LF)) return function(FF) {
          let LF, yF, EF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const VF = [];
          return IV(FF, (function(FF, EF) {
            rV(FF) || rV(EF) || "undefined" === EF || (LF = encodeURIComponent((FF => FF instanceof File)(FF) ? FF.name : FF.toString()), yF = encodeURIComponent(EF), VF[VF.length] = yF + "=" + LF)
          })), VF.join(EF)
        }(LF);
        if (NV(LF)) try {
          return JSON.stringify(LF)
        } catch (LF) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(LF)
      }

      function wU(FF, LF) {
        let {
          entry: yF,
          method: VF,
          status: UF,
          networkRequest: ZF,
          isInitial: pF,
          start: uF,
          end: HF,
          url: NF,
          initiatorType: rF
        } = LF;
        uF = yF ? yF.startTime : uF, HF = yF ? yF.responseEnd : HF;
        const AF = Math.floor(Date.now() - FF.performance.now()),
          CF = Math.floor(AF + (uF || 0)),
          JF = [EF(EF({}, yF ? JSON.parse(JSON.stringify(yF.toJSON())) : {
            name: NF
          }), {}, {
            startTime: rV(uF) ? void 0 : Math.round(uF),
            endTime: rV(HF) ? void 0 : Math.round(HF),
            timeOrigin: AF,
            timestamp: CF,
            method: VF,
            initiatorType: rF || (yF ? yF.initiatorType : void 0),
            status: UF,
            requestHeaders: ZF.requestHeaders,
            requestBody: ZF.requestBody,
            responseHeaders: ZF.responseHeaders,
            responseBody: ZF.responseBody,
            isInitial: pF
          })];
        if ((FF => !CV(FF) && ("navigation" === FF.entryType || "resource" === FF.entryType))(yF))
          for (const EF of yF.serverTiming || []) JF.push({
            timeOrigin: AF,
            timestamp: CF,
            startTime: Math.round(yF.startTime),
            name: EF.name,
            duration: EF.duration,
            entryType: "serverTiming"
          });
        return JF
      }
      const aU = ["video/", "audio/"];

      function RU(FF) {
        return NV(FF) && HV(FF.getReader) && HV(FF.tee)
      }
      const qU = "[SessionReplay] Timeout while trying to read body",
        gU = "[SessionReplay] Failed to read body";

      function fU(FF) {
        return `${gU}: ${FF}`
      }

      function tU(FF) {
        return `[SessionReplay] Body too large to record (> ${FF} bytes)`
      }

      function XU(FF, LF) {
        if (!LF.streamNetworkBody) return function(FF) {
          return new Promise((LF => {
            const yF = setTimeout((() => LF(qU)), 500);
            try {
              FF.clone().text().then((FF => LF(FF)), (FF => LF(fU(FF)))).finally((() => clearTimeout(yF)))
            } catch (FF) {
              clearTimeout(yF), LF(gU)
            }
          }))
        }(FF);
        const yF = iV(LF);
        return function(FF, LF) {
          try {
            var yF, EF;
            const VF = null === (yF = FF.headers) || void 0 === yF || null === (EF = yF.get) || void 0 === EF ? void 0 : EF.call(yF, "content-length");
            if (!VF) return !1;
            const UF = parseInt(VF, 10);
            return Number.isFinite(UF) && UF > LF
          } catch (FF) {
            return !1
          }
        }(FF, yF) ? Promise.resolve(tU(yF)) : function(FF, LF) {
          return new Promise((yF => {
            let EF, VF = !1;

            function UF() {
              try {
                null == EF || EF.cancel().catch((() => {}))
              } catch (FF) {}
            }

            function ZF(FF) {
              VF || (VF = !0, clearTimeout(pF), UF(), yF(FF))
            }
            const pF = setTimeout((() => ZF(qU)), 500);
            let uF;
            try {
              uF = FF.clone()
            } catch (FF) {
              return void ZF(gU)
            }
            const HF = uF.body;
            if (!RU(HF) || "undefined" == typeof TextDecoder) {
              try {
                uF.text().then((FF => ZF(FF)), (FF => ZF(fU(FF))))
              } catch (FF) {
                ZF(gU)
              }
              return
            }
            try {
              EF = HF.getReader()
            } catch (FF) {
              return void ZF(gU)
            }
            const NF = [];
            let rF = 0;
            ! function FF() {
              EF.read().then((yF => {
                let {
                  done: EF,
                  value: pF
                } = yF;
                if (VF) UF();
                else if (EF) ZF((new TextDecoder).decode(function(FF, LF) {
                  const yF = new Uint8Array(LF);
                  let EF = 0;
                  for (const VF of FF) yF.set(VF, EF), EF += VF.byteLength;
                  return yF
                }(NF, rF)));
                else {
                  if (pF) {
                    if (rF + pF.byteLength > LF) return void ZF(tU(LF));
                    rF += pF.byteLength, NF.push(pF)
                  }
                  FF()
                }
              }), (FF => ZF(fU(FF))))
            }()
          }))
        }(FF, yF)
      }

      function kU(FF) {
        return PU.apply(this, arguments)
      }

      function PU() {
        return (PU = UF((function*(FF) {
          let {
            r: LF,
            options: yF,
            url: EF
          } = FF;
          const {
            hostname: VF,
            isHostDenied: UF
          } = zV(EF, yF);
          return UF ? Promise.resolve(VF + " is in deny list") : XU(LF, yF)
        }))).apply(this, arguments)
      }

      function nU(FF) {
        return IU.apply(this, arguments)
      }

      function IU() {
        return (IU = UF((function*(FF) {
          let {
            r: LF,
            options: yF,
            url: EF
          } = FF;
          const VF = function(FF) {
            let {
              r: LF,
              options: yF,
              url: EF
            } = FF;
            var VF;
            if ("chunked" === LF.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const UF = null === (VF = LF.headers.get("Content-Type")) || void 0 === VF ? void 0 : VF.toLowerCase(),
              ZF = aU.some((FF => null == UF ? void 0 : UF.startsWith(FF)));
            if (UF && ZF) return `Content-Type ${UF} is not supported`;
            const {
              hostname: pF,
              isHostDenied: uF
            } = zV(EF, yF);
            return uF ? pF + " is in deny list" : null
          }({
            r: LF,
            options: yF,
            url: EF
          });
          return CV(VF) ? XU(LF, yF) : Promise.resolve(VF)
        }))).apply(this, arguments)
      }
      let DU = null;

      function WU(FF, LF, yF) {
        if (!("performance" in LF)) return () => {};
        if (DU) return uU.warn("Network observer already initialised, doing nothing"), () => {};
        const VF = yF ? Object.assign({}, dV, yF) : dV;
        let ZF = !0,
          pF = !1;
        const uF = LF => {
            if (!ZF) return;
            const yF = [];
            let UF = !1;
            LF.requests.forEach((FF => {
              const LF = "serverTiming" === FF.entryType;
              if (LF && UF) return;
              let EF;
              try {
                EF = VF.maskRequestFn(FF)
              } catch (FF) {
                return pF || (pF = !0, uU.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(LF || (UF = !0))
              }
              LF || (UF = !EF || (FF => !!FF && pU.has(FF))(EF)), EF && yF.push(EF)
            })), yF.length > 0 && FF(EF(EF({}, LF), {}, {
              requests: yF
            }))
          },
          HF = function(FF, LF, yF) {
            try {
              FF({
                requests: CU(LF, yF).flatMap((FF => wU(LF, {
                  entry: FF,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (FF) {
              uU.error("Failed to capture initial performance entries for network capture", FF)
            }
            const EF = LF.PerformanceObserver,
              VF = null == EF ? void 0 : EF.supportedEntryTypes;
            if (!EF || !uV(VF)) return;
            const UF = VF.filter((FF => yF.performanceEntryTypeToObserve.includes(FF)));
            if (!UF.length) return;
            const ZF = new EF((EF => {
              FF({
                requests: EF.getEntries().filter((FF => HU(FF) || NU(FF) && yF.initiatorTypes.includes(FF.initiatorType) && (FF => !yF.recordBody && !yF.recordHeaders || "xmlhttprequest" !== FF.initiatorType && "fetch" !== FF.initiatorType)(FF))).flatMap((FF => wU(LF, {
                  entry: FF,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return ZF.observe({
              entryTypes: UF
            }), () => {
              ZF.disconnect()
            }
          }(uF, LF, VF),
          NF = VF.recordHeaders || VF.recordBody;
        if (!HF && !NF) return ZF = !1, rU;
        let rF = () => {},
          AF = () => {};
        return NF && (rF = function(FF, LF, yF) {
          if (!yF.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const EF = JU("request", yF.recordHeaders),
            VF = JU("response", yF.recordHeaders),
            UF = hV(LF.XMLHttpRequest.prototype, "open", (UF => function(ZF, pF) {
              let uF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                HF = arguments.length > 3 ? arguments[3] : void 0,
                NF = arguments.length > 4 ? arguments[4] : void 0;
              const rF = this;
              try {
                const UF = new Request(pF),
                  uF = {};
                let HF, NF;
                const AF = {},
                  CF = rF.setRequestHeader.bind(rF);
                rF.setRequestHeader = (FF, LF) => (AF[FF] = LF, CF(FF, LF)), EF && (uF.requestHeaders = AF);
                const JF = rF.send.bind(rF);
                rF.send = FF => (bU({
                  type: "request",
                  headers: AF,
                  url: pF,
                  recordBody: yF.recordBody
                }) && (uF.requestBody = MU({
                  body: FF,
                  options: yF,
                  url: pF
                })), HF = LF.performance.now(), JF(FF));
                const GF = () => {
                    rF.removeEventListener("readystatechange", eF), rF.removeEventListener("error", GF), rF.removeEventListener("abort", GF), rF.removeEventListener("timeout", GF)
                  },
                  eF = () => {
                    if (rF.readyState !== rF.DONE) return;
                    GF(), NF = LF.performance.now();
                    const EF = {};
                    rF.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((FF => {
                      const LF = FF.split(": "),
                        yF = LF.shift(),
                        VF = LF.join(": ");
                      yF && (EF[yF] = VF)
                    })), VF && (uF.responseHeaders = EF), bU({
                      type: "response",
                      headers: EF,
                      url: pF,
                      recordBody: yF.recordBody
                    }) && (uF.responseBody = MU({
                      body: rF.response,
                      options: yF,
                      url: pF
                    })), vU(LF, "xmlhttprequest", UF.url, HF, NF).then((yF => {
                      FF({
                        requests: wU(LF, {
                          entry: yF,
                          method: ZF,
                          status: null == rF ? void 0 : rF.status,
                          networkRequest: uF,
                          start: HF,
                          end: NF,
                          url: pF.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                rF.addEventListener("readystatechange", eF), rF.addEventListener("error", GF), rF.addEventListener("abort", GF), rF.addEventListener("timeout", GF)
              } catch (FF) {
                uU.error("Failed to instrument XHR for network capture", FF)
              }
              UF.call(rF, ZF, pF.toString(), uF, HF, NF)
            }));
          return () => {
            UF()
          }
        }(uF, LF, VF), AF = !0 === VF.captureFetchSynchronously ? function(FF, LF, yF) {
          if (!yF.initiatorTypes.includes("fetch")) return () => {};
          const EF = JU("request", yF.recordHeaders),
            VF = JU("response", yF.recordHeaders),
            ZF = hV(LF, "fetch", (ZF => function(pF, uF) {
              let HF;
              try {
                HF = new Request(pF, uF)
              } catch (FF) {
                uU.error("Failed to instrument fetch for network capture", FF);
                try {
                  return Promise.resolve(ZF(pF, uF))
                } catch (FF) {
                  return new Promise(((yF, EF) => EF(FF)))
                }
              }
              const NF = {};
              let rF, AF;
              const CF = UF((function*() {
                  try {
                    const FF = {};
                    HF.headers.forEach(((LF, yF) => {
                      FF[yF] = LF
                    })), EF && (NF.requestHeaders = FF), !RU(null == uF ? void 0 : uF.body) && bU({
                      type: "request",
                      headers: FF,
                      url: pF,
                      recordBody: yF.recordBody
                    }) && (NF.requestBody = yield kU({
                      r: HF,
                      options: yF,
                      url: pF
                    }))
                  } catch (FF) {
                    uU.error("Failed to record fetch request for network capture", FF)
                  }
                }))(),
                JF = (GF = UF((function*(FF) {
                  try {
                    const LF = {};
                    FF.headers.forEach(((FF, yF) => {
                      LF[yF] = FF
                    })), VF && (NF.responseHeaders = LF), bU({
                      type: "response",
                      headers: LF,
                      url: pF,
                      recordBody: yF.recordBody
                    }) && (NF.responseBody = yield nU({
                      r: FF,
                      options: yF,
                      url: pF
                    }))
                  } catch (FF) {
                    uU.error("Failed to record fetch response for network capture", FF)
                  }
                })), function(FF) {
                  return GF.apply(this, arguments)
                });
              var GF;
              try {
                rF = LF.performance.now()
              } catch (FF) {}
              let eF;
              try {
                eF = GU(pF) ? ZF(HF) : ZF(pF, uF)
              } catch (FF) {
                eF = new Promise(((yF, EF) => EF(FF)))
              }
              const bF = Promise.resolve(eF).then((FF => {
                try {
                  AF = LF.performance.now()
                } catch (FF) {}
                return {
                  status: "fulfilled",
                  response: FF
                }
              }), (FF => ({
                status: "rejected",
                error: FF
              })));
              return UF((function*() {
                let yF;
                try {
                  yield CF;
                  const FF = yield bF;
                  if ("rejected" === FF.status) throw FF.error;
                  return yF = FF.response, yield JF(yF), yF
                } finally {
                  (EF = yF, vU(LF, "fetch", HF.url, rF, AF).then((yF => {
                    FF({
                      requests: wU(LF, {
                        entry: yF,
                        method: HF.method,
                        status: null == EF ? void 0 : EF.status,
                        networkRequest: NF,
                        start: rF,
                        end: AF,
                        url: HF.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var EF
              }))()
            }));
          return () => {
            ZF()
          }
        }(uF, LF, VF) : function(FF, LF, yF) {
          if (!yF.initiatorTypes.includes("fetch")) return () => {};
          const EF = JU("request", yF.recordHeaders),
            VF = JU("response", yF.recordHeaders),
            ZF = hV(LF, "fetch", (ZF => function() {
              var pF = UF((function*(UF, pF) {
                let uF, HF;
                try {
                  uF = new Request(UF, pF)
                } catch (FF) {
                  return uU.error("Failed to instrument fetch for network capture", FF), ZF(UF, pF)
                }
                const NF = {};
                let rF, AF;
                try {
                  try {
                    const FF = {};
                    uF.headers.forEach(((LF, yF) => {
                      FF[yF] = LF
                    })), EF && (NF.requestHeaders = FF), !RU(null == pF ? void 0 : pF.body) && bU({
                      type: "request",
                      headers: FF,
                      url: UF,
                      recordBody: yF.recordBody
                    }) && (NF.requestBody = yield kU({
                      r: uF,
                      options: yF,
                      url: UF
                    }))
                  } catch (FF) {
                    uU.error("Failed to record fetch request for network capture", FF)
                  }
                  rF = LF.performance.now(), HF = GU(UF) ? yield ZF(uF): yield ZF(UF, pF), AF = LF.performance.now();
                  try {
                    const FF = {};
                    HF.headers.forEach(((LF, yF) => {
                      FF[yF] = LF
                    })), VF && (NF.responseHeaders = FF), bU({
                      type: "response",
                      headers: FF,
                      url: UF,
                      recordBody: yF.recordBody
                    }) && (NF.responseBody = yield nU({
                      r: HF,
                      options: yF,
                      url: UF
                    }))
                  } catch (FF) {
                    uU.error("Failed to record fetch response for network capture", FF)
                  }
                  return HF
                } finally {
                  vU(LF, "fetch", uF.url, rF, AF).then((yF => {
                    FF({
                      requests: wU(LF, {
                        entry: yF,
                        method: uF.method,
                        status: null == HF ? void 0 : HF.status,
                        networkRequest: NF,
                        start: rF,
                        end: AF,
                        url: uF.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(FF, LF) {
                return pF.apply(this, arguments)
              }
            }()));
          return () => {
            ZF()
          }
        }(uF, LF, VF)), DU = () => {
          ZF = !1, null == HF || HF(), rF(), AF(), DU = null
        }, DU
      }
      const KU = "$replay_override_sampling",
        cU = "$replay_override_linked_flag",
        mU = "$replay_override_url_trigger",
        hU = "$replay_override_event_trigger",
        zU = "$session_is_sampled",
        BU = "$session_recording_url_trigger_activated_session",
        oU = "$session_recording_event_trigger_activated_session",
        sU = "$posthog_sr_group_event_trigger_",
        SU = "$posthog_sr_group_url_trigger_",
        lU = "$sess_rec_flush_size",
        OU = "$sdk_debug_replay_event_trigger_status",
        jU = "$sdk_debug_replay_linked_flag_trigger_status",
        YU = "$sdk_debug_replay_matched_recording_trigger_groups",
        xU = "$sdk_debug_replay_pending_trigger_conditions",
        TU = "$sdk_debug_replay_remote_trigger_matching_config",
        iU = "$sdk_debug_replay_trigger_groups_count",
        dU = "$sdk_debug_replay_url_trigger_status",
        FZ = "$sdk_debug_rrweb_attached",
        LZ = "$sdk_debug_rrweb_start_attempted",
        yZ = "$session_recording_start_reason",
        EZ = "disabled",
        VZ = "sampled",
        UZ = "active",
        ZZ = "buffering",
        pZ = "paused",
        uZ = "rrweb_error",
        HZ = "trigger_activated",
        NZ = "trigger_pending",
        rZ = "trigger_disabled";

      function AZ(FF, LF, yF, EF, VF, UF) {
        return 0 === LF ? rZ : (null == FF ? void 0 : FF.get_property(yF ? EF + yF : VF)) === UF ? HZ : NZ
      }

      function CZ(FF, LF, yF) {
        return LF.some((LF => {
          var EF;
          return "regex" === LF.matching && (null !== (EF = null == yF ? void 0 : yF.get(LF.url)) && void 0 !== EF ? EF : new RegExp(LF.url)).test(FF)
        }))
      }

      function JZ(FF) {
        return FF.includes("trigger_activated") ? HZ : FF.includes("trigger_pending") ? NZ : rZ
      }

      function GZ(FF) {
        const LF = new Set(FF);
        switch (LF.delete(rZ), LF.size) {
          case 0:
            return rZ;
          case 1:
            return Array.from(LF)[0];
          default:
            return NZ
        }
      }
      var eZ = class {
          constructor(FF) {
            this.q = FF
          }
          triggerStatus(FF) {
            return JZ(this.q.map((LF => LF.triggerStatus(FF))))
          }
          triggerStatusNoSideEffects(FF) {
            return JZ(this.q.map((LF => LF.triggerStatusNoSideEffects(FF))))
          }
          stop() {
            this.q.forEach((FF => FF.stop()))
          }
        },
        bZ = class {
          constructor(FF) {
            this.q = FF
          }
          triggerStatus(FF) {
            return GZ(this.q.map((LF => LF.triggerStatus(FF))))
          }
          triggerStatusNoSideEffects(FF) {
            return GZ(this.q.map((LF => LF.triggerStatusNoSideEffects(FF))))
          }
          stop() {
            this.q.forEach((FF => FF.stop()))
          }
        },
        vZ = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return HZ
          }
          stop() {}
        };
      const QZ = FF => "sessionRecording" in FF;
      var MZ = class {
          constructor(FF, LF) {
            this._instance = FF, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = LF
          }
          onConfig(FF) {
            var LF, yF;
            this.j = (QZ(FF) ? NV(FF.sessionRecording) ? null === (LF = FF.sessionRecording) || void 0 === LF ? void 0 : LF.urlTriggers : [] : null == FF ? void 0 : FF.urlTriggers) || [], this.B = (QZ(FF) ? NV(FF.sessionRecording) ? null === (yF = FF.sessionRecording) || void 0 === yF ? void 0 : yF.urlBlocklist : [] : null == FF ? void 0 : FF.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const FF of this.j)
              if ("regex" === FF.matching && !this.H.has(FF.url)) try {
                this.H.set(FF.url, new RegExp(FF.url))
              } catch (LF) {
                PV.error("Invalid URL trigger regex pattern:", FF.url, LF)
              }
            for (const FF of this.B)
              if ("regex" === FF.matching && !this.U.has(FF.url)) try {
                this.U.set(FF.url, new RegExp(FF.url))
              } catch (LF) {
                PV.error("Invalid URL blocklist regex pattern:", FF.url, LF)
              }
          }
          onRemoteConfig(FF) {
            this.onConfig(FF)
          }
          Z(FF) {
            return AZ(this._instance, this.j.length, this.V, SU, BU, FF)
          }
          triggerStatus(FF) {
            const LF = this.triggerStatusNoSideEffects(FF);
            return this._instance.register_for_session({
              [dU]: LF
            }), LF
          }
          triggerStatusNoSideEffects(FF) {
            return this.Z(FF)
          }
          isCurrentUrlBlocked() {
            const FF = BV(this._instance);
            if (!FF) return !1;
            try {
              return CZ(FF, this.B, this.U)
            } catch (FF) {
              return !0
            }
          }
          checkUrlBlocklist(FF, LF) {
            const yF = BV(this._instance);
            if (!yF) return;
            if (yF === this.W) return;
            this.W = yF;
            const EF = this.urlBlocked,
              VF = CZ(yF, this.B, this.U);
            EF && VF || (VF && !EF ? FF() : !VF && EF && LF())
          }
          checkUrlTriggerConditions(FF, LF, yF, EF) {
            const VF = BV(this._instance);
            if (!VF) return;
            if (VF === this.W) return;
            this.W = VF;
            const UF = this.urlBlocked,
              ZF = CZ(VF, this.B, this.U);
            ZF && !UF ? FF() : !ZF && UF && LF();
            const pF = this.Z(EF) === HZ,
              uF = CZ(VF, this.j, this.H);
            !pF && uF && yF("url", VF)
          }
          stop() {
            this.W = ""
          }
        },
        wZ = class {
          constructor(FF) {
            this._instance = FF, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const FF = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [jU]: FF
            }), FF
          }
          triggerStatusNoSideEffects() {
            let FF = NZ;
            return JV(this.linkedFlag) && (FF = rZ), this.linkedFlagSeen && (FF = HZ), FF
          }
          onConfig(FF, LF) {
            var yF;
            if (this.linkedFlag = (QZ(FF) ? NV(FF.sessionRecording) ? null === (yF = FF.sessionRecording) || void 0 === yF ? void 0 : yF.linkedFlag : null : null == FF ? void 0 : FF.linkedFlag) || null, !JV(this.linkedFlag) && !this.linkedFlagSeen) {
              const FF = AV(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                yF = AV(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((EF, VF) => {
                let UF = !1;
                if (NV(VF) && FF in VF) {
                  const LF = VF[FF];
                  UF = eV(LF) ? !0 === LF : yF ? LF === yF : !!LF
                }
                const ZF = UF && !this.linkedFlagSeen;
                this.linkedFlagSeen = UF, ZF && LF(FF, yF)
              }))
            }
          }
          onRemoteConfig(FF, LF) {
            this.onConfig(FF, LF)
          }
          stop() {
            this.J()
          }
        },
        aZ = class {
          constructor(FF, LF) {
            this._instance = FF, this.K = [], this.V = LF
          }
          onConfig(FF) {
            var LF;
            this.K = (QZ(FF) ? NV(FF.sessionRecording) ? null === (LF = FF.sessionRecording) || void 0 === LF ? void 0 : LF.eventTriggers : [] : null == FF ? void 0 : FF.eventTriggers) || []
          }
          onRemoteConfig(FF) {
            this.onConfig(FF)
          }
          X(FF) {
            return AZ(this._instance, this.K.length, this.V, sU, oU, FF)
          }
          triggerStatus(FF) {
            const LF = this.triggerStatusNoSideEffects(FF);
            return this._instance.register_for_session({
              [OU]: LF
            }), LF
          }
          triggerStatusNoSideEffects(FF) {
            return this.X(FF)
          }
          checkEventTriggerConditions(FF, LF, yF) {
            if (0 === this.K.length) return;
            const EF = this.X(yF) === HZ,
              VF = this.K.includes(FF);
            !EF && VF && LF("event", FF)
          }
          stop() {}
        },
        RZ = class {
          constructor(FF, LF, yF) {
            if (this._instance = FF, this.group = LF, this.Y = new MZ(FF, LF.id), this.tt = new aZ(FF, LF.id), this.et = new wZ(FF), LF.conditions.events && LF.conditions.events.length > 0 || LF.conditions.urls && LF.conditions.urls.length > 0 || LF.conditions.flag) {
              const FF = (LF.conditions.events || []).map((FF => FF.name)),
                EF = {
                  urlTriggers: LF.conditions.urls || [],
                  eventTriggers: FF,
                  linkedFlag: LF.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(EF), this.tt.onConfig(EF), this.et.onConfig(EF, yF);
              const VF = [this.tt, this.Y, this.et];
              this.nt = "any" === LF.conditions.matchType ? new eZ(VF) : new bZ(VF)
            } else this.nt = new vZ
          }
          triggerStatus(FF) {
            return this.nt.triggerStatus(FF)
          }
          triggerStatusNoSideEffects(FF) {
            return this.nt.triggerStatusNoSideEffects(FF)
          }
          getPendingTriggerConditions(FF) {
            return "trigger_pending" !== this.triggerStatusNoSideEffects(FF) ? [] : [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(FF)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(FF)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((FF => {
              let {
                status: LF
              } = FF;
              return LF === NZ
            })).map((FF => {
              let {
                label: LF
              } = FF;
              return LF
            }))
          }
          checkEventTriggerConditions(FF, LF, yF) {
            this.tt.checkEventTriggerConditions(FF, LF, yF)
          }
          checkUrlTriggerConditions(FF, LF, yF, EF) {
            this.Y.checkUrlTriggerConditions(FF, LF, yF, EF)
          }
          activateTrigger(FF, LF) {
            var yF;
            const EF = "url" === FF ? SU + this.group.id : sU + this.group.id;
            null === (yF = this._instance.persistence) || void 0 === yF || yF.register({
              [EF]: LF
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function qZ(FF) {
        if (FF.rrwebError) return uZ;
        if (!FF.receivedFlags) return ZZ;
        if (!FF.isRecordingEnabled) return EZ;
        if (FF.urlTriggerMatching.urlBlocked) return pZ;
        const LF = !0 === FF.isSampled,
          yF = new eZ([FF.eventTriggerMatching, FF.urlTriggerMatching, FF.linkedFlagMatching]).triggerStatus(FF.sessionId);
        return LF ? VZ : "trigger_activated" === yF ? UZ : "trigger_pending" === yF ? ZZ : !1 === FF.isSampled ? EZ : UZ
      }

      function gZ(FF) {
        if (FF.rrwebError) return uZ;
        if (!FF.receivedFlags) return ZZ;
        if (!FF.isRecordingEnabled) return EZ;
        if (FF.urlTriggerMatching.urlBlocked) return pZ;
        const LF = new bZ([FF.eventTriggerMatching, FF.urlTriggerMatching, FF.linkedFlagMatching]).triggerStatus(FF.sessionId),
          yF = LF !== rZ,
          EF = eV(FF.isSampled);
        return yF && "trigger_pending" === LF ? ZZ : yF && "trigger_disabled" === LF || EF && !FF.isSampled ? EZ : !0 === FF.isSampled ? VZ : UZ
      }

      function fZ() {
        const FF = [];
        return function(LF, yF) {
          if (NV(yF) || uV(yF)) {
            for (; FF.length > 0 && FF[FF.length - 1] !== this;) FF.pop();
            return FF.includes(yF) ? "[Circular]" : (FF.push(yF), yF)
          }
          return yF
        }
      }

      function tZ(FF) {
        try {
          const LF = JSON.stringify(FF, fZ());
          return LF ? new Blob([LF]).size : 0
        } catch (FF) {
          return -1
        }
      }

      function XZ(FF) {
        if (CV(FF)) return 4;
        if (rV(FF)) return 0;
        switch (typeof FF) {
          case "string":
            return FF.length + 2;
          case "number":
            return String(FF).length;
          case "boolean":
            return FF ? 4 : 5;
          case "object": {
            if (uV(FF)) {
              let LF = 2;
              for (let yF = 0; FF.length > yF; yF++) {
                yF > 0 && (LF += 1);
                const EF = FF[yF];
                LF += rV(EF) || CV(EF) ? 4 : XZ(EF)
              }
              return LF
            }
            const LF = FF;
            let yF = 2,
              EF = !0;
            for (const FF in LF) {
              if (!{}.hasOwnProperty.call(LF, FF)) continue;
              const VF = LF[FF];
              rV(VF) || (EF || (yF += 1), EF = !1, yF += FF.length + 3 + XZ(VF))
            }
            return yF
          }
          default:
            return 0
        }
      }

      function kZ(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (FF.size >= LF && FF.data.length > 1) {
          const LF = Math.floor(FF.data.length / 2),
            yF = FF.sizes.slice(0, LF),
            EF = FF.sizes.slice(LF);
          return [kZ({
            size: yF.reduce(((FF, LF) => FF + LF), 0),
            data: FF.data.slice(0, LF),
            sizes: yF,
            sessionId: FF.sessionId,
            windowId: FF.windowId
          }), kZ({
            size: EF.reduce(((FF, LF) => FF + LF), 0),
            data: FF.data.slice(LF),
            sizes: EF,
            sessionId: FF.sessionId,
            windowId: FF.windowId
          })].flatMap((FF => FF))
        }
        return [FF]
      }
      var PZ = Uint8Array,
        nZ = Uint16Array,
        IZ = Uint32Array,
        DZ = new PZ([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        WZ = new PZ([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        KZ = new PZ([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        cZ = function(FF, LF) {
          for (var yF = new nZ(31), EF = 0; 31 > EF; ++EF) yF[EF] = LF += 1 << FF[EF - 1];
          var VF = new IZ(yF[30]);
          for (EF = 1; 30 > EF; ++EF)
            for (var UF = yF[EF]; yF[EF + 1] > UF; ++UF) VF[UF] = UF - yF[EF] << 5 | EF;
          return [yF, VF]
        },
        mZ = cZ(DZ, 2),
        hZ = mZ[1];
      mZ[0][28] = 258, hZ[258] = 28;
      for (var zZ = cZ(WZ, 0)[1], BZ = new nZ(32768), oZ = 0; 32768 > oZ; ++oZ) {
        var sZ = (43690 & oZ) >>> 1 | (21845 & oZ) << 1;
        BZ[oZ] = ((65280 & (sZ = (61680 & (sZ = (52428 & sZ) >>> 2 | (13107 & sZ) << 2)) >>> 4 | (3855 & sZ) << 4)) >>> 8 | (255 & sZ) << 8) >>> 1
      }
      var SZ = function(FF, LF, yF) {
          for (var EF = FF.length, VF = 0, UF = new nZ(LF); EF > VF; ++VF) ++UF[FF[VF] - 1];
          var ZF, pF = new nZ(LF);
          for (VF = 0; LF > VF; ++VF) pF[VF] = pF[VF - 1] + UF[VF - 1] << 1;
          if (yF) {
            ZF = new nZ(1 << LF);
            var uF = 15 - LF;
            for (VF = 0; EF > VF; ++VF)
              if (FF[VF])
                for (var HF = VF << 4 | FF[VF], NF = LF - FF[VF], rF = pF[FF[VF] - 1]++ << NF, AF = rF | (1 << NF) - 1; AF >= rF; ++rF) ZF[BZ[rF] >>> uF] = HF
          } else
            for (ZF = new nZ(EF), VF = 0; EF > VF; ++VF) ZF[VF] = BZ[pF[FF[VF] - 1]++] >>> 15 - FF[VF];
          return ZF
        },
        lZ = new PZ(288);
      for (oZ = 0; 144 > oZ; ++oZ) lZ[oZ] = 8;
      for (oZ = 144; 256 > oZ; ++oZ) lZ[oZ] = 9;
      for (oZ = 256; 280 > oZ; ++oZ) lZ[oZ] = 7;
      for (oZ = 280; 288 > oZ; ++oZ) lZ[oZ] = 8;
      var OZ = new PZ(32);
      for (oZ = 0; 32 > oZ; ++oZ) OZ[oZ] = 5;
      var jZ = SZ(lZ, 9, 0),
        YZ = SZ(OZ, 5, 0),
        xZ = function(FF) {
          return (FF / 8 | 0) + (7 & FF && 1)
        },
        TZ = function(FF, LF, yF) {
          (null == LF || 0 > LF) && (LF = 0), (null == yF || yF > FF.length) && (yF = FF.length);
          var EF = new(FF instanceof nZ ? nZ : FF instanceof IZ ? IZ : PZ)(yF - LF);
          return EF.set(FF.subarray(LF, yF)), EF
        },
        iZ = function(FF, LF, yF) {
          var EF = LF / 8 | 0;
          FF[EF] |= yF <<= 7 & LF, FF[EF + 1] |= yF >>> 8
        },
        dZ = function(FF, LF, yF) {
          var EF = LF / 8 | 0;
          FF[EF] |= yF <<= 7 & LF, FF[EF + 1] |= yF >>> 8, FF[EF + 2] |= yF >>> 16
        },
        Fp = function(FF, LF) {
          for (var yF = [], EF = 0; FF.length > EF; ++EF) FF[EF] && yF.push({
            s: EF,
            f: FF[EF]
          });
          var VF = yF.length,
            UF = yF.slice();
          if (!VF) return [new PZ(0), 0];
          if (1 == VF) {
            var ZF = new PZ(yF[0].s + 1);
            return ZF[yF[0].s] = 1, [ZF, 1]
          }
          yF.sort((function(FF, LF) {
            return FF.f - LF.f
          })), yF.push({
            s: -1,
            f: 25001
          });
          var pF = yF[0],
            uF = yF[1],
            HF = 0,
            NF = 1,
            rF = 2;
          for (yF[0] = {
              s: -1,
              f: pF.f + uF.f,
              l: pF,
              r: uF
            }; NF != VF - 1;) pF = yF[yF[rF].f > yF[HF].f ? HF++ : rF++], uF = yF[HF != NF && yF[rF].f > yF[HF].f ? HF++ : rF++], yF[NF++] = {
            s: -1,
            f: pF.f + uF.f,
            l: pF,
            r: uF
          };
          var AF = UF[0].s;
          for (EF = 1; VF > EF; ++EF) UF[EF].s > AF && (AF = UF[EF].s);
          var CF = new nZ(AF + 1),
            JF = Lp(yF[NF - 1], CF, 0);
          if (JF > LF) {
            EF = 0;
            var GF = 0,
              eF = JF - LF,
              bF = 1 << eF;
            for (UF.sort((function(FF, LF) {
                return CF[LF.s] - CF[FF.s] || FF.f - LF.f
              })); VF > EF; ++EF) {
              var vF = UF[EF].s;
              if (LF >= CF[vF]) break;
              GF += bF - (1 << JF - CF[vF]), CF[vF] = LF
            }
            for (GF >>>= eF; GF > 0;) {
              var QF = UF[EF].s;
              LF > CF[QF] ? GF -= 1 << LF - CF[QF]++ - 1 : ++EF
            }
            for (; EF >= 0 && GF; --EF) {
              var MF = UF[EF].s;
              CF[MF] == LF && (--CF[MF], ++GF)
            }
            JF = LF
          }
          return [new PZ(CF), JF]
        },
        Lp = function(FF, LF, yF) {
          return -1 == FF.s ? Math.max(Lp(FF.l, LF, yF + 1), Lp(FF.r, LF, yF + 1)) : LF[FF.s] = yF
        },
        yp = function(FF) {
          for (var LF = FF.length; LF && !FF[--LF];);
          for (var yF = new nZ(++LF), EF = 0, VF = FF[0], UF = 1, ZF = function(FF) {
              yF[EF++] = FF
            }, pF = 1; LF >= pF; ++pF)
            if (FF[pF] == VF && pF != LF) ++UF;
            else {
              if (!VF && UF > 2) {
                for (; UF > 138; UF -= 138) ZF(32754);
                UF > 2 && (ZF(UF > 10 ? UF - 11 << 5 | 28690 : UF - 3 << 5 | 12305), UF = 0)
              } else if (UF > 3) {
                for (ZF(VF), --UF; UF > 6; UF -= 6) ZF(8304);
                UF > 2 && (ZF(UF - 3 << 5 | 8208), UF = 0)
              }
              for (; UF--;) ZF(VF);
              UF = 1, VF = FF[pF]
            } return [yF.subarray(0, EF), LF]
        },
        Ep = function(FF, LF) {
          for (var yF = 0, EF = 0; LF.length > EF; ++EF) yF += FF[EF] * LF[EF];
          return yF
        },
        Vp = function(FF, LF, yF) {
          var EF = yF.length,
            VF = xZ(LF + 2);
          FF[VF] = 255 & EF, FF[VF + 1] = EF >>> 8, FF[VF + 2] = 255 ^ FF[VF], FF[VF + 3] = 255 ^ FF[VF + 1];
          for (var UF = 0; EF > UF; ++UF) FF[VF + UF + 4] = yF[UF];
          return 8 * (VF + 4 + EF)
        },
        Up = function(FF, LF, yF, EF, VF, UF, ZF, pF, uF, HF, NF) {
          iZ(LF, NF++, yF), ++VF[256];
          for (var rF = Fp(VF, 15), AF = rF[0], CF = rF[1], JF = Fp(UF, 15), GF = JF[0], eF = JF[1], bF = yp(AF), vF = bF[0], QF = bF[1], MF = yp(GF), wF = MF[0], aF = MF[1], RF = new nZ(19), qF = 0; vF.length > qF; ++qF) RF[31 & vF[qF]]++;
          for (qF = 0; wF.length > qF; ++qF) RF[31 & wF[qF]]++;
          for (var gF = Fp(RF, 7), fF = gF[0], tF = gF[1], XF = 19; XF > 4 && !fF[KZ[XF - 1]]; --XF);
          var kF, PF, nF, IF, DF = HF + 5 << 3,
            WF = Ep(VF, lZ) + Ep(UF, OZ) + ZF,
            KF = Ep(VF, AF) + Ep(UF, GF) + ZF + 14 + 3 * XF + Ep(RF, fF) + (2 * RF[16] + 3 * RF[17] + 7 * RF[18]);
          if (WF >= DF && KF >= DF) return Vp(LF, NF, FF.subarray(uF, uF + HF));
          if (iZ(LF, NF, 1 + (WF > KF)), NF += 2, WF > KF) {
            kF = SZ(AF, CF, 0), PF = AF, nF = SZ(GF, eF, 0), IF = GF;
            var cF = SZ(fF, tF, 0);
            for (iZ(LF, NF, QF - 257), iZ(LF, NF + 5, aF - 1), iZ(LF, NF + 10, XF - 4), NF += 14, qF = 0; XF > qF; ++qF) iZ(LF, NF + 3 * qF, fF[KZ[qF]]);
            NF += 3 * XF;
            for (var mF = [vF, wF], hF = 0; 2 > hF; ++hF) {
              var zF = mF[hF];
              for (qF = 0; zF.length > qF; ++qF) iZ(LF, NF, cF[BF = 31 & zF[qF]]), NF += fF[BF], BF > 15 && (iZ(LF, NF, zF[qF] >>> 5 & 127), NF += zF[qF] >>> 12)
            }
          } else kF = jZ, PF = lZ, nF = YZ, IF = OZ;
          for (qF = 0; pF > qF; ++qF)
            if (EF[qF] > 255) {
              var BF;
              dZ(LF, NF, kF[257 + (BF = EF[qF] >>> 18 & 31)]), NF += PF[BF + 257], BF > 7 && (iZ(LF, NF, EF[qF] >>> 23 & 31), NF += DZ[BF]);
              var oF = 31 & EF[qF];
              dZ(LF, NF, nF[oF]), NF += IF[oF], oF > 3 && (dZ(LF, NF, EF[qF] >>> 5 & 8191), NF += WZ[oF])
            } else dZ(LF, NF, kF[EF[qF]]), NF += PF[EF[qF]];
          return dZ(LF, NF, kF[256]), NF + PF[256]
        },
        Zp = new IZ([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        pp = (new PZ(0), function() {
          for (var FF = new IZ(256), LF = 0; 256 > LF; ++LF) {
            for (var yF = LF, EF = 9; --EF;) yF = (1 & yF && 3988292384) ^ yF >>> 1;
            FF[LF] = yF
          }
          return FF
        }()),
        Hp = function(FF, LF, yF) {
          for (; yF; ++LF) FF[LF] = yF, yF >>>= 8
        };

      function Np(FF, LF) {
        var yF = "";
        if (!LF && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(FF);
        for (var EF = 0; FF.length > EF;) {
          var VF = FF[EF++];
          128 > VF || LF ? yF += String.fromCharCode(VF) : 224 > VF ? yF += String.fromCharCode((31 & VF) << 6 | 63 & FF[EF++]) : 240 > VF ? yF += String.fromCharCode((15 & VF) << 12 | (63 & FF[EF++]) << 6 | 63 & FF[EF++]) : (VF = ((15 & VF) << 18 | (63 & FF[EF++]) << 12 | (63 & FF[EF++]) << 6 | 63 & FF[EF++]) - 65536, yF += String.fromCharCode(55296 | VF >> 10, 56320 | 1023 & VF))
        }
        return yF
      }
      var rp = class {
        constructor(FF) {
          let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var yF, EF, VF, UF;
          this._rrweb = FF, this.it = LF, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const FF = Date.now(),
              LF = FF - this.ot;
            LF > 0 ? (this.ct = Math.min(this.dt, this.ct + LF / 1e3 * this.ht), this.ot = FF) : this.ot = FF
          }, this.ft = FF => {
            if (!this.rt[FF]) {
              var LF, yF;
              this.rt[FF] = !0;
              const EF = this.vt(FF);
              null === (LF = (yF = this.it).onBlockedNode) || void 0 === LF || LF.call(yF, FF, EF)
            }
          }, this.yt = FF => {
            const LF = this.vt(FF);
            if ("svg" !== (null == LF ? void 0 : LF.nodeName) && LF instanceof Element) {
              const FF = LF.closest("svg");
              if (FF) return [this._rrweb.mirror.getId(FF), FF]
            }
            return [FF, LF]
          }, this.vt = FF => this._rrweb.mirror.Cz(FF), this.bt = FF => {
            var LF, yF, EF, VF, UF, ZF, pF, uF;
            return (null !== (LF = null === (yF = FF.removes) || void 0 === yF ? void 0 : yF.length) && void 0 !== LF ? LF : 0) + (null !== (EF = null === (VF = FF.attributes) || void 0 === VF ? void 0 : VF.length) && void 0 !== EF ? EF : 0) + (null !== (UF = null === (ZF = FF.texts) || void 0 === ZF ? void 0 : ZF.length) && void 0 !== UF ? UF : 0) + (null !== (pF = null === (uF = FF.adds) || void 0 === uF ? void 0 : uF.length) && void 0 !== pF ? pF : 0)
          }, this.throttleMutations = FF => {
            if (3 !== FF.type || 0 !== FF.data.source) return FF;
            const LF = FF.data,
              yF = this.bt(LF);
            if (LF.attributes) {
              const FF = LF.attributes.length;
              LF.attributes = LF.attributes.filter((FF => {
                const [LF] = this.yt(FF.id);
                return !this.wt.consumeRateLimit(LF) && FF
              }));
              const yF = FF - LF.attributes.length;
              var EF, VF;
              yF > 0 && (null === (EF = (VF = this.it).onDroppedAttributeMutations) || void 0 === EF || EF.call(VF, yF))
            }
            const UF = this.bt(LF);
            if (0 === UF && yF !== UF) return;
            if (this.kt) return FF;
            this.ut();
            const ZF = XZ(FF);
            var pF, uF;
            return ZF > this.ct ? (null === (pF = (uF = this.it).onDroppedOversizedMutation) || void 0 === pF || pF.call(uF, ZF), void this._t()) : (this.ct -= ZF, FF)
          }, this._t = () => {
            if (this.St) return;
            const FF = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var FF, LF;
              this.St = void 0, this.st = Date.now(), null === (FF = (LF = this.it).requestFullSnapshot) || void 0 === FF || FF.call(LF)
            }), FF)
          }, this.wt = new QV({
            bucketSize: null !== (yF = this.it.bucketSize) && void 0 !== yF ? yF : 100,
            refillRate: null !== (EF = this.it.refillRate) && void 0 !== EF ? EF : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: PV
          }), this.dt = null !== (VF = this.it.bytesBucketSize) && void 0 !== VF ? VF : 0, this.ht = null !== (UF = this.it.bytesRefillRate) && void 0 !== UF ? UF : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const ZF = this.it.resyncIntervalMs;
          this.xt = GV(ZF) && Number.isFinite(ZF) && ZF > 0 ? ZF : 3e5
        }
        reset() {
          this.rt = {}, this.St && (clearTimeout(this.St), this.St = void 0), this.st = Date.now()
        }
        stop() {
          this.wt.stop(), this.reset(), this.ct = this.dt, this.ot = Date.now(), this.st = -1 / 0
        }
      };
      Math.trunc || (Math.trunc = function(FF) {
        return 0 > FF ? Math.ceil(FF) : Math.floor(FF)
      }), Number.isInteger || (Number.isInteger = function(FF) {
        return GV(FF) && isFinite(FF) && Math.floor(FF) === FF
      }), dE && !rV(dE.crypto) && crypto;
      let Ap = null;
      const Cp = {
        At() {
          if (!CV(Ap)) return Ap;
          if (Ap = !0, rV(dE)) Ap = !1;
          else try {
            const FF = "__support__";
            Cp.$t(FF, "xyz"), '"xyz"' !== Cp.Ot(FF) && (Ap = !1), Cp.Pt(FF)
          } catch (FF) {
            Ap = !1
          }
          return Ap
        },
        Lt(FF) {
          PV.error("sessionStorage error: ", FF)
        },
        Ot(FF) {
          try {
            return null == dE ? void 0 : dE.sessionStorage.getItem(FF)
          } catch (FF) {
            Cp.Lt(FF)
          }
          return null
        },
        Dt(FF) {
          try {
            return JSON.parse(Cp.Ot(FF)) || null
          } catch (FF) {}
          return null
        },
        $t(FF, LF) {
          try {
            return null == dE || dE.sessionStorage.setItem(FF, JSON.stringify(LF)), !0
          } catch (FF) {
            Cp.Lt(FF)
          }
          return !1
        },
        Pt(FF) {
          try {
            null == dE || dE.sessionStorage.removeItem(FF)
          } catch (FF) {
            Cp.Lt(FF)
          }
        }
      };
      XV.DEBUG = !1, XV.LIB_VERSION = "1.438.7", XV.LIB_NAME = "web";
      var Jp = XV,
        Gp = class {
          constructor(FF) {
            if (!FF.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = FF.get_property.bind(FF), this.Nt = FF.persistence.set_property.bind(FF.persistence)
          }
          trackSize(FF, LF) {
            this.Nt(lU, {
              sessionId: FF,
              size: this.currentTrackedSize(FF) + LF
            })
          }
          currentTrackedSize(FF) {
            const LF = this.Ft(lU);
            return NV(yF = LF) && AV(yF.sessionId) && GV(yF.size) && LF.sessionId === FF ? LF.size : 0;
            var yF
          }
        };

      function ep(FF, LF) {
        return function(FF) {
          let LF = 0;
          for (let yF = 0; FF.length > yF; yF++) LF = (LF << 5) - LF + FF.charCodeAt(yF), LF |= 0;
          return Math.abs(LF)
        }(FF) % 100 < vV(100 * LF, 0, 100, PV)
      }
      const bp = (FF, LF) => {
          if (!(FF => {
              try {
                new RegExp(FF)
              } catch (FF) {
                return !1
              }
              return !0
            })(LF)) return !1;
          try {
            return new RegExp(LF).test(FF)
          } catch (FF) {
            return !1
          }
        },
        vp = FF => FF.toLowerCase(),
        Qp = {
          exact: (FF, LF) => LF.some((LF => FF.some((FF => LF === FF)))),
          is_not: (FF, LF) => LF.every((LF => FF.every((FF => LF !== FF)))),
          regex: (FF, LF) => LF.some((LF => FF.some((FF => bp(LF, FF))))),
          not_regex: (FF, LF) => LF.every((LF => FF.every((FF => !bp(LF, FF))))),
          icontains: (FF, LF) => LF.map(vp).some((LF => FF.map(vp).some((FF => LF.includes(FF))))),
          not_icontains: (FF, LF) => LF.map(vp).every((LF => FF.map(vp).every((FF => !LF.includes(FF))))),
          gt: (FF, LF) => LF.some((LF => {
            const yF = parseFloat(LF);
            return !isNaN(yF) && FF.some((FF => yF > parseFloat(FF)))
          })),
          lt: (FF, LF) => LF.some((LF => {
            const yF = parseFloat(LF);
            return !isNaN(yF) && FF.some((FF => yF < parseFloat(FF)))
          }))
        },
        Mp = new Set(["is_not", "not_icontains", "not_regex"]);

      function wp(FF, LF, yF) {
        return !FF || 0 === FF.length || FF.every((FF => {
          const EF = "person" === FF.type ? yF : LF,
            VF = null == EF ? void 0 : EF[FF.key],
            UF = FF.operator || "exact";
          if (rV(VF) || CV(VF)) return Mp.has(UF);
          const ZF = Qp[UF];
          return !!ZF && !rV(FF.value) && !CV(FF.value) && ZF(uV(FF.value) ? FF.value.map(String) : [String(FF.value)], uV(VF) ? VF.map(String) : [String(VF)])
        }))
      }
      const ap = nV("[SessionRecording]");

      function Rp(FF, LF) {
        return LF ? FF : "!" + FF
      }

      function qp(FF, LF) {
        return FF === LF || FF !== "!" + LF && null
      }
      var gp = class {
          constructor(FF, LF, yF, EF, VF, UF, ZF) {
            this._instance = FF, this.Y = LF, this.tt = yF, this.et = EF, this.qt = VF, this.jt = UF, this.Bt = ZF, this.zt = null, this.Ht = gZ
          }
          onRemoteConfig(FF) {
            this.zt = GV(FF.sampleRate) ? FF.sampleRate : null, "any" === FF.triggerMatchType ? (this.Ut = new eZ([this.tt, this.Y]), this.Ht = qZ) : (this.Ut = new bZ([this.tt, this.Y]), this.Ht = gZ), this._instance.register_for_session({
              [TU]: FF.triggerMatchType
            }), this.Y.onConfig(FF), this.tt.onConfig(FF), this.et.onConfig(FF, ((FF, LF) => {
              this.qt("linked_flag_matched", {
                flag: FF,
                variant: LF
              }), this.Bt()
            }))
          }
          getStatus(FF) {
            return this.Ht({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: FF.isSampled,
              rrwebError: FF.rrwebError,
              urlTriggerMatching: FF.urlTriggerMatching,
              eventTriggerMatching: FF.eventTriggerMatching,
              linkedFlagMatching: FF.linkedFlagMatching,
              sessionId: FF.sessionId
            })
          }
          getMinimumDuration(FF) {
            const LF = this._instance.get_property("$session_recording_remote_config"),
              yF = null == LF ? void 0 : LF.minimumDurationMilliseconds;
            return GV(yF) ? yF : null
          }
          checkUrlTriggers(FF, LF, yF, EF) {
            this.Y.checkUrlTriggerConditions(LF, yF, EF, FF)
          }
          setupEventTriggerListeners(FF, LF, yF) {
            if (0 !== this.tt.K.length && JV(this.Wt)) return this.Wt = FF((FF => {
              try {
                this.tt.checkEventTriggerConditions(FF.event, yF, LF)
              } catch (FF) {
                ap.error("Could not activate event trigger", FF)
              }
            })), this.Wt
          }
          makeSamplingDecisions(FF) {
            var LF;
            const yF = this.zt;
            var EF, VF;
            if (!GV(yF)) return null === (EF = this._instance.persistence) || void 0 === EF || EF.unregister("$session_is_sampled"), void(null === (VF = this._instance.persistence) || void 0 === VF || VF.unregister("$replay_sample_rate"));
            const UF = this._instance.get_property(zU),
              ZF = this._instance.get_property("$replay_sample_rate"),
              pF = qp(UF, FF),
              uF = GV(ZF) && ZF !== yF,
              HF = rV(ZF) && UF === FF,
              NF = uF || HF || !eV(pF),
              rF = NF ? ep(FF, yF) : pF;
            NF && (rF ? this.qt("sampled") : ap.warn(`Sample rate (${yF}) has determined that this sessionId (${FF}) will not be sent to the server.`)), null === (LF = this._instance.persistence) || void 0 === LF || LF.register({
              $session_is_sampled: Rp(FF, rF),
              $replay_sample_rate: CV(ZF) && UF === FF ? null : yF
            })
          }
          ensureSamplingDecision(FF) {
            if (!GV(this.zt)) return;
            const LF = this._instance.get_property(zU);
            eV(qp(LF, FF)) || this.makeSamplingDecisions(FF)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var FF, LF, yF, EF, VF;
            null === (FF = this._instance.persistence) || void 0 === FF || FF.unregister("$session_recording_event_trigger_activated_session"), null === (LF = this._instance.persistence) || void 0 === LF || LF.unregister("$session_recording_url_trigger_activated_session"), null === (yF = this._instance.persistence) || void 0 === yF || yF.unregister("$session_is_sampled"), null === (EF = this._instance.persistence) || void 0 === EF || EF.unregister("$replay_sample_rate"), null === (VF = this._instance.persistence) || void 0 === VF || VF.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(FF) {}
          hasPendingTriggers(FF) {
            var LF;
            return (null === (LF = this.Ut) || void 0 === LF ? void 0 : LF.triggerStatus(FF)) === NZ
          }
          getPendingTriggerConditions(FF) {
            return [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(FF)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(FF)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((FF => {
              let {
                status: LF
              } = FF;
              return LF === NZ
            })).map((FF => {
              let {
                label: LF
              } = FF;
              return LF
            }))
          }
          stop() {
            var FF;
            null === (FF = this.Wt) || void 0 === FF || FF.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        fp = class {
          constructor(FF, LF, yF, EF, VF) {
            this._instance = FF, this.Y = LF, this.qt = yF, this.Vt = EF, this.Bt = VF, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(FF) {
            FF.triggerGroups && 0 !== FF.triggerGroups.length ? (this.Jt(FF.triggerGroups), this._instance.register_for_session({
              [TU]: "v2_trigger_groups",
              [iU]: FF.triggerGroups.length
            }), this.Y.onConfig(FF)) : ap.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(FF) {
            return function(FF) {
              if (FF.rrwebError) return uZ;
              if (!FF.receivedFlags) return ZZ;
              if (!FF.isRecordingEnabled) return EZ;
              if (FF.urlTriggerMatching.urlBlocked) return pZ;
              const LF = FF.triggerGroupMatchers,
                yF = FF.triggerGroupSamplingResults;
              if (0 === LF.length) return EZ;
              let EF = !1,
                VF = !1;
              for (const UF of LF) {
                const LF = UF.triggerStatus(FF.sessionId);
                if ("trigger_activated" === LF) {
                  const FF = UF.group.id,
                    LF = yF.get(FF);
                  rV(LF) ? PV.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: FF
                  }) : !0 === LF && (VF = !0)
                } else "trigger_pending" === LF && (EF = !0)
              }
              return VF ? VZ : EF ? ZZ : EZ
            }({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: FF.isSampled,
              rrwebError: FF.rrwebError,
              urlTriggerMatching: FF.urlTriggerMatching,
              eventTriggerMatching: FF.eventTriggerMatching,
              linkedFlagMatching: FF.linkedFlagMatching,
              sessionId: FF.sessionId,
              triggerGroupMatchers: this.Gt,
              triggerGroupSamplingResults: this.Qt,
              minimumDuration: this.getMinimumDuration(FF.sessionId)
            })
          }
          getMinimumDuration(FF) {
            let LF = null;
            for (const yF of this.Gt)
              if ("trigger_activated" === yF.triggerStatus(FF)) {
                const FF = yF.group.minDurationMs;
                GV(FF) && (CV(LF) || LF > FF) && (LF = FF)
              } return LF
          }
          checkUrlTriggers(FF, LF, yF, EF) {
            this.Y.checkUrlBlocklist(LF, yF);
            for (const VF of this.Gt) VF.checkUrlTriggerConditions(LF, yF, (LF => {
              this.Kt(VF, void 0) && (VF.activateTrigger(LF, FF), this.updateActiveTriggers(FF), this.Bt(LF))
            }), FF)
          }
          setupEventTriggerListeners(FF, LF, yF) {
            return this.Wt = FF((FF => {
              var yF;
              if (this.Zt) return ap.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (yF = this.Wt) || void 0 === yF || yF.call(this), void(this.Wt = void 0);
              try {
                for (const yF of this.Gt) yF.checkEventTriggerConditions(FF.event, (EF => {
                  if (!this.Kt(yF, FF.properties)) return;
                  const VF = (yF.group.conditions.events || []).filter((LF => LF.name === FF.event)),
                    UF = this._instance.get_property(oV);
                  VF.some((LF => !LF.properties || 0 === LF.properties.length || wp(LF.properties, FF.properties, UF))) && (yF.activateTrigger(EF, LF), this.updateActiveTriggers(LF), this.Bt(EF))
                }), LF)
              } catch (FF) {
                ap.error("Could not activate event trigger for trigger groups", FF)
              }
            })), this.Wt
          }
          makeSamplingDecisions(FF) {
            for (const yF of this.Gt) {
              var LF;
              const EF = yF.group,
                VF = EF.id,
                UF = EF.sampleRate,
                ZF = "$posthog_sr_group_sampling_" + VF,
                pF = this._instance.get_property(ZF);
              let uF = null,
                HF = !1,
                NF = !1,
                rF = !1;
              if (NV(pF)) {
                const LF = pF.sessionId,
                  yF = pF.sampleRate,
                  EF = pF.sampled;
                HF = "string" == typeof LF && LF !== FF, NF = GV(yF) && yF !== UF, uF = LF === FF && GV(yF) && yF === UF && eV(EF) ? EF : null
              } else uF = pF === FF || null, HF = "string" == typeof pF && pF !== FF, rF = pF === FF;
              const AF = HF || NF || rF || !eV(uF),
                CF = AF ? ep(FF + VF, UF) : uF;
              AF && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: VF,
                group_name: EF.name,
                sampleRate: UF,
                isSampled: CF
              }), this.Qt.set(VF, CF), null === (LF = this._instance.persistence) || void 0 === LF || LF.register({
                [ZF]: {
                  sessionId: FF,
                  sampleRate: UF,
                  sampled: CF
                }
              })
            }
            this.updateActiveTriggers(FF)
          }
          ensureSamplingDecision(FF) {}
          onFlushComplete() {
            this.Zt = !0
          }
          clearConditionalRecordingPersistence() {
            var FF, LF, yF;
            null === (FF = this._instance.persistence) || void 0 === FF || FF.unregister("$session_is_sampled"), null === (LF = this._instance.persistence) || void 0 === LF || LF.unregister("$replay_sample_rate"), null === (yF = this._instance.persistence) || void 0 === yF || yF.unregister("$session_past_minimum_duration");
            for (const ZF of this.Gt) {
              var EF, VF, UF;
              const FF = ZF.group.id;
              null === (EF = this._instance.persistence) || void 0 === EF || EF.unregister("$posthog_sr_group_event_trigger_" + FF), null === (VF = this._instance.persistence) || void 0 === VF || VF.unregister("$posthog_sr_group_url_trigger_" + FF), null === (UF = this._instance.persistence) || void 0 === UF || UF.unregister("$posthog_sr_group_sampling_" + FF)
            }
          }
          updateActiveTriggers(FF) {
            const LF = [];
            for (const yF of this.Gt) {
              const EF = yF.group,
                VF = EF.id,
                UF = "trigger_activated" === yF.triggerStatus(FF),
                ZF = !0 === this.Qt.get(VF);
              UF && LF.push({
                id: VF,
                name: EF.name,
                matched: !0,
                sampled: ZF
              })
            }
            this._instance.register_for_session({
              [YU]: LF
            })
          }
          hasPendingTriggers(FF) {
            for (const LF of this.Gt)
              if ("trigger_pending" === LF.triggerStatus(FF)) return !0;
            return !1
          }
          getPendingTriggerConditions(FF) {
            return this.Gt.flatMap((LF => "trigger_pending" !== LF.triggerStatusNoSideEffects(FF) ? [] : LF.getPendingTriggerConditions(FF).map((FF => `trigger group "${LF.group.name}": ${FF}`))))
          }
          stop() {
            var FF;
            null === (FF = this.Wt) || void 0 === FF || FF.call(this), this.Wt = void 0, this.Gt.forEach((FF => FF.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(FF, LF) {
            const yF = FF.group.conditions.properties;
            return !yF || 0 === yF.length || wp(yF, LF, this._instance.get_property(oV))
          }
          Jt(FF) {
            this.Gt.forEach((FF => FF.stop())), this.Gt = [], this.Qt.clear();
            for (const LF of FF) {
              const FF = new RZ(this._instance, LF, ((FF, yF) => {
                this.qt("linked_flag_matched", {
                  flag: FF,
                  variant: yF,
                  group_id: LF.id,
                  group_name: LF.name
                }), this.Bt()
              }));
              this.Gt.push(FF)
            }
          }
        };
      const tp = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        Xp = 1e5,
        kp = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        Pp = [],
        np = () => !1,
        Ip = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        Dp = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        Wp = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        Kp = "Accommodation AdministrativeArea Country Place State".split(" "),
        cp = {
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
            potentialAction: Dp,
            publisher: Wp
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
            item: Pp
          },
          Offer: {
            seller: Wp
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
            manufacturer: Wp,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: Wp,
            areaServed: Kp,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: Pp
          }
        },
        mp = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), cp.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), cp.Event],
          [Wp, cp.Organization],
          [Kp, cp.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), cp.Product]
        ];

      function hp(FF, LF) {
        return ZV.call(FF, LF) ? FF[LF] : void 0
      }

      function zp(FF) {
        const LF = typeof FF;
        return CV(FF) || "string" === LF || "number" === LF || "boolean" === LF
      }

      function Bp(FF, LF) {
        return LF && function(FF) {
          return AV(FF) && /^(https?:\/\/|\/|\.\.?\/)/i.test(FF.trim())
        }(FF) ? LF(FF.trim()) || void 0 : FF
      }

      function op(FF, LF) {
        return uV(FF) && FF.every(zp) ? FF.map((FF => Bp(FF, LF))).filter((FF => !rV(FF))) : zp(FF) ? Bp(FF, LF) : void 0
      }

      function sp(FF, LF) {
        if ("string" != typeof FF) return;
        const yF = FF.trim(),
          EF = yF.indexOf("#"),
          VF = 0 > EF ? yF : yF.slice(EF + 1);
        if (VF && !(0 > EF && (/^[a-z][a-z\d+.-]*:/i.test(yF) || yF.includes("/") || yF.includes("?")))) try {
          return LF(VF) ? VF : void 0
        } catch (FF) {
          return
        }
      }

      function Sp(FF) {
        if (ZV.call(cp, FF)) return cp[FF];
        for (const [LF, yF] of mp)
          if (LF.includes(FF)) return yF
      }

      function lp(FF, LF, yF) {
        Object.defineProperty(FF, LF, {
          configurable: !0,
          enumerable: !0,
          value: yF,
          writable: !0
        })
      }

      function Op(FF, LF, yF, EF) {
        if (uV(FF)) {
          const VF = FF.map((FF => Op(FF, LF, yF, EF))).filter((FF => !rV(FF)));
          return VF.length ? VF : void 0
        }
        return jp(FF, LF, yF, EF) || void 0
      }

      function jp(FF, LF, yF, EF) {
        if (!NV(FF) || ! function(FF) {
            return FF.remainingNodes ? (FF.remainingNodes--, !0) : (FF.exceeded = !0, !1)
          }(yF)) return null;
        const VF = hp(FF, "@type"),
          UF = function(FF) {
            const LF = new Set,
              yF = "string" == typeof FF ? [FF] : uV(FF) ? FF : [],
              EF = [];
            for (const VF of yF) {
              if ("string" != typeof VF) continue;
              const FF = VF.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= FF.length && kp.test(FF) && !LF.has(FF) && (LF.add(FF), EF.push(FF), 20 === EF.length)) break
            }
            return EF
          }(VF),
          ZF = UF.filter((FF => !!Sp(FF) && (!EF || !EF.length || EF.includes(FF)))),
          pF = {};
        for (const HF of Ip) {
          const EF = "@type" === HF ? UF.length ? "string" == typeof VF ? UF[0] : UF : void 0 : "@id" === HF ? sp(hp(FF, HF), LF) : op(hp(FF, HF), yF.maskUrl);
          rV(EF) || lp(pF, HF, EF)
        }
        for (const HF of ZF) {
          const EF = Sp(HF);
          for (const VF of Object.keys(EF)) {
            const UF = hp(FF, VF),
              ZF = EF[VF];
            if (!0 === ZF) {
              const FF = op(UF, yF.maskUrl);
              rV(FF) || lp(pF, VF, FF)
            } else {
              const FF = Op(UF, LF, yF, ZF);
              rV(FF) || lp(pF, VF, FF)
            }
          }
        }
        const uF = Op(hp(FF, "@graph"), LF, yF);
        return rV(uF) || lp(pF, "@graph", uF), Object.keys(pF).length ? pF : null
      }

      function Yp(FF, LF, yF) {
        if (!NV(FF)) return null;
        const VF = hp(FF, "@context");
        if ("string" != typeof VF || !/^https?:\/\/schema\.org\/?$/.test(VF)) return null;
        const UF = jp(FF, LF, yF);
        return UF ? EF({
          "@context": "https://schema.org"
        }, UF) : null
      }

      function xp(FF) {
        var LF;
        return "SCRIPT" === FF.nodeName && "application/ld+json" === (null === (LF = FF.getAttribute("type")) || void 0 === LF ? void 0 : LF.trim().toLowerCase())
      }

      function Tp(FF, LF, yF) {
        if ("string" == typeof LF ? FF.classList.contains(LF) : LF && Array.from(FF.classList).some((FF => (LF.lastIndex = 0, LF.test(FF))))) return !0;
        try {
          return !!yF && FF.matches(yF)
        } catch (FF) {
          return !1
        }
      }

      function ip(FF, LF, yF) {
        for (let EF = FF; EF;) {
          if (Tp(EF, LF, yF)) return !0;
          const FF = EF.parentNode;
          EF = EF.parentElement || (FF && FF.nodeType === FF.DOCUMENT_FRAGMENT_NODE ? FF.host : null)
        }
        return !1
      }

      function dp(FF) {
        return xp(FF) ? [FF] : FF.nodeType !== FF.ELEMENT_NODE ? [] : Array.from(FF.querySelectorAll("script")).filter(xp)
      }

      function Fu(FF) {
        return NV(FF) ? FF.network_timing : FF
      }
      const Lu = nV("[SessionRecording]"),
        yu = [1, 2, 3, 4, 5, 6, 7, 12],
        Eu = FF => ({
          rrwebMethod: FF,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function Vu() {
        var FF;
        return null == VV || null === (FF = VV.__PosthogExtensions__) || void 0 === FF ? void 0 : FF.rrweb
      }

      function Uu() {
        var FF;
        return null === (FF = Vu()) || void 0 === FF ? void 0 : FF.record
      }

      function Zu(FF) {
        try {
          return JSON.stringify(FF)
        } catch (LF) {
          if (LF instanceof RangeError) throw LF;
          return JSON.stringify(FF, fZ())
        }
      }

      function pu(FF) {
        return Np(function(FF, LF) {
          void 0 === LF && (LF = {});
          var yF = function() {
              var FF = 4294967295;
              return {
                p(LF) {
                  for (var yF = FF, EF = 0; LF.length > EF; ++EF) yF = pp[255 & yF ^ LF[EF]] ^ yF >>> 8;
                  FF = yF
                },
                d: () => 4294967295 ^ FF
              }
            }(),
            EF = FF.length;
          yF.p(FF);
          var VF, UF, ZF, pF, uF = (pF = 10 + ((VF = LF).filename && VF.filename.length + 1 || 0), function(FF, LF, yF, EF, VF, UF) {
              var ZF = FF.length,
                pF = new PZ(EF + ZF + 5 * (1 + Math.floor(ZF / 7e3)) + 8),
                uF = pF.subarray(EF, pF.length - 8),
                HF = 0;
              if (!LF || 8 > ZF)
                for (var NF = 0; ZF >= NF; NF += 65535) {
                  var rF = NF + 65535;
                  ZF > rF ? HF = Vp(uF, HF, FF.subarray(NF, rF)) : (uF[NF] = UF, HF = Vp(uF, HF, FF.subarray(NF, ZF)))
                } else {
                  for (var AF = Zp[LF - 1], CF = AF >>> 13, JF = 8191 & AF, GF = (1 << yF) - 1, eF = new nZ(32768), bF = new nZ(GF + 1), vF = Math.ceil(yF / 3), QF = 2 * vF, MF = function(LF) {
                      return (FF[LF] ^ FF[LF + 1] << vF ^ FF[LF + 2] << QF) & GF
                    }, wF = new IZ(25e3), aF = new nZ(288), RF = new nZ(32), qF = 0, gF = 0, fF = (NF = 0, 0), tF = 0, XF = 0; ZF > NF; ++NF) {
                    var kF = MF(NF),
                      PF = 32767 & NF,
                      nF = bF[kF];
                    if (eF[PF] = nF, bF[kF] = PF, NF >= tF) {
                      var IF = ZF - NF;
                      if ((qF > 7e3 || fF > 24576) && IF > 423) {
                        HF = Up(FF, uF, 0, wF, aF, RF, gF, fF, XF, NF - XF, HF), fF = qF = gF = 0, XF = NF;
                        for (var DF = 0; 286 > DF; ++DF) aF[DF] = 0;
                        for (DF = 0; 30 > DF; ++DF) RF[DF] = 0
                      }
                      var WF = 2,
                        KF = 0,
                        cF = JF,
                        mF = PF - nF & 32767;
                      if (IF > 2 && kF == MF(NF - mF))
                        for (var hF = Math.min(CF, IF) - 1, zF = Math.min(32767, NF), BF = Math.min(258, IF); zF >= mF && --cF && PF != nF;) {
                          if (FF[NF + WF] == FF[NF + WF - mF]) {
                            for (var oF = 0; BF > oF && FF[NF + oF] == FF[NF + oF - mF]; ++oF);
                            if (oF > WF) {
                              if (WF = oF, KF = mF, oF > hF) break;
                              var sF = Math.min(mF, oF - 2),
                                SF = 0;
                              for (DF = 0; sF > DF; ++DF) {
                                var lF = NF - mF + DF + 32768 & 32767,
                                  OF = lF - eF[lF] + 32768 & 32767;
                                OF > SF && (SF = OF, nF = lF)
                              }
                            }
                          }
                          mF += (PF = nF) - (nF = eF[PF]) + 32768 & 32767
                        }
                      if (KF) {
                        wF[fF++] = 268435456 | hZ[WF] << 18 | zZ[KF];
                        var jF = 31 & hZ[WF],
                          YF = 31 & zZ[KF];
                        gF += DZ[jF] + WZ[YF], ++aF[257 + jF], ++RF[YF], tF = NF + WF, ++qF
                      } else wF[fF++] = FF[NF], ++aF[FF[NF]]
                    }
                  }
                  HF = Up(FF, uF, UF, wF, aF, RF, gF, fF, XF, NF - XF, HF)
                }
              return TZ(pF, 0, EF + xZ(HF) + 8)
            }(UF = FF, null == (ZF = LF).level ? 6 : ZF.level, null == ZF.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(UF.length)))) : 12 + ZF.mem, pF, 0, !0)),
            HF = uF.length;
          return function(FF, LF) {
            var yF = LF.filename;
            if (FF[0] = 31, FF[1] = 139, FF[2] = 8, FF[8] = 2 > LF.level ? 4 : 9 == LF.level ? 2 : 0, FF[9] = 3, 0 != LF.mtime && Hp(FF, 4, Math.floor(new Date(LF.mtime || Date.now()) / 1e3)), yF) {
              FF[3] = 8;
              for (var EF = 0; yF.length >= EF; ++EF) FF[EF + 10] = yF.charCodeAt(EF)
            }
          }(uF, LF), Hp(uF, HF - 8, yF.d()), Hp(uF, HF - 4, EF), uF
        }(function(FF) {
          var LF = FF.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(FF);
          for (var yF = new PZ(FF.length + (FF.length >>> 1)), EF = 0, VF = function(FF) {
              yF[EF++] = FF
            }, UF = 0; LF > UF; ++UF) {
            if (EF + 5 > yF.length) {
              var ZF = new PZ(EF + 8 + (LF - UF << 1));
              ZF.set(yF), yF = ZF
            }
            var pF = FF.charCodeAt(UF);
            128 > pF ? VF(pF) : 2048 > pF ? (VF(192 | pF >>> 6), VF(128 | 63 & pF)) : pF > 55295 && 57344 > pF ? (VF(240 | (pF = 65536 + (1047552 & pF) | 1023 & FF.charCodeAt(++UF)) >>> 18), VF(128 | pF >>> 12 & 63), VF(128 | pF >>> 6 & 63), VF(128 | 63 & pF)) : (VF(224 | pF >>> 12), VF(128 | pF >>> 6 & 63), VF(128 | 63 & pF))
          }
          return TZ(yF, 0, EF)
        }(Zu(FF))), !0)
      }

      function uu(FF) {
        return Hu.apply(this, arguments)
      }

      function Hu() {
        return Hu = UF((function*(FF) {
          const LF = yield function(FF) {
            return fV.apply(this, arguments)
          }(Zu(FF), Jp.DEBUG, {
            rethrow: !0
          });
          return Np(new Uint8Array(yield LF.arrayBuffer()), !0)
        })), Hu.apply(this, arguments)
      }
      let Nu, ru;
      const Au = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let Cu = !1;

      function Ju(FF) {
        var LF;
        return uV(FF) && 0 === FF.length ? (Nu = null !== (LF = Nu) && void 0 !== LF ? LF : pu([]), Nu) : pu(FF)
      }

      function Gu(FF) {
        return eu.apply(this, arguments)
      }

      function eu() {
        return (eu = UF((function*(FF) {
          var LF;
          return uV(FF) && 0 === FF.length ? Nu || (ru = null !== (LF = ru) && void 0 !== LF ? LF : uu([]).then((FF => (Nu = FF, FF))).catch((FF => {
            throw Nu = void 0, ru = void 0, FF
          })), ru) : uu(FF)
        }))).apply(this, arguments)
      }

      function bu(FF) {
        return Au && !Cu && function(FF) {
          return 2 === FF.type || 3 === FF.type && (0 === FF.data.source || 8 === FF.data.source)
        }(FF)
      }

      function vu(FF) {
        return {
          event: FF,
          size: XZ(FF)
        }
      }

      function Qu(FF, LF) {
        return EF(EF({}, FF), {}, {
          data: LF,
          cv: "2024-10"
        })
      }

      function Mu(FF, LF) {
        return EF(EF({}, FF), {}, {
          cv: "2024-10",
          data: EF(EF({}, FF.data), LF)
        })
      }

      function wu(FF) {
        try {
          if (2 === FF.type) return vu(Qu(FF, pu(FF.data)));
          if (3 === FF.type && 0 === FF.data.source) return vu(Mu(FF, {
            texts: Ju(FF.data.texts),
            attributes: Ju(FF.data.attributes),
            removes: Ju(FF.data.removes),
            adds: Ju(FF.data.adds)
          }));
          if (3 === FF.type && 8 === FF.data.source) return vu(Mu(FF, {
            adds: FF.data.adds ? pu(FF.data.adds) : void 0,
            removes: FF.data.removes ? pu(FF.data.removes) : void 0
          }))
        } catch (FF) {
          Lu.warn("could not compress event - will use uncompressed event", FF)
        }
        return {
          event: FF,
          size: tZ(FF)
        }
      }

      function au() {
        return (au = UF((function*(FF) {
          try {
            if (2 === FF.type) return vu(Qu(FF, yield uu(FF.data)));
            if (3 === FF.type && 0 === FF.data.source) {
              const [LF, yF, EF, VF] = yield Promise.all([Gu(FF.data.texts), Gu(FF.data.attributes), Gu(FF.data.removes), Gu(FF.data.adds)]);
              return vu(Mu(FF, {
                texts: LF,
                attributes: yF,
                removes: EF,
                adds: VF
              }))
            }
            if (3 === FF.type && 8 === FF.data.source) {
              const [LF, yF] = yield Promise.all([FF.data.adds ? uu(FF.data.adds) : void 0, FF.data.removes ? uu(FF.data.removes) : void 0]);
              return vu(Mu(FF, {
                adds: LF,
                removes: yF
              }))
            }
          } catch (LF) {
            return (FF => {
              if (!FF || "object" != typeof FF) return !1;
              const LF = "name" in FF ? String(FF.name) : "";
              return (FF => !(!FF || "object" != typeof FF) && "NotReadableError" === ("name" in FF ? String(FF.name) : ""))(FF) || LF === wV
            })(LF) && (Cu = !0), Lu.warn("could not compress event asynchronously - trying synchronous compression", LF), wu(FF)
          }
          return {
            event: FF,
            size: tZ(FF)
          }
        }))).apply(this, arguments)
      }

      function Ru(FF, LF) {
        return 5 === FF.type && FF.data.tag === LF
      }

      function qu(FF) {
        return Ru(FF, "sessionIdle")
      }

      function gu(FF) {
        return Ru(FF, "$session_ending")
      }

      function fu(FF) {
        return Ru(FF, "$session_starting")
      }
      var tu = class {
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
          return qp(this._instance.get_property(zU), this.sessionId)
        }
        get zt() {
          var FF;
          const LF = null === (FF = this.ne) || void 0 === FF ? void 0 : FF.sampleRate;
          return GV(LF) ? LF : null
        }
        get ie() {
          var FF, LF;
          return null !== (FF = null === (LF = this.re) || void 0 === LF ? void 0 : LF.getMinimumDuration(this.sessionId)) && void 0 !== FF ? FF : null
        }
        constructor(FF, LF) {
          this._instance = FF, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (FF, LF, yF) => {
            var EF, VF, UF, ZF;
            if (!yF) return;
            if (FF === this.Xt && LF === this.je) return;
            const pF = !yF.noSessionId && (yF.activityTimeout || yF.sessionPastMaximumLength),
              uF = this.Xt,
              HF = this.je;
            var NF;
            if (pF && this.Vt("$session_ending", {
                currentSessionId: uF,
                currentWindowId: HF,
                nextSessionId: FF,
                nextWindowId: LF,
                changeReason: yF,
                lastActivityTimestamp: this.le,
                flushed_size: null === (NF = this.Be) || void 0 === NF ? void 0 : NF.currentTrackedSize(uF)
              }), null === (EF = this._instance.persistence) || void 0 === EF || EF.unregister("$debug_first_full_snapshot_timestamp"), null === (VF = Vu()) || void 0 === VF || null === (UF = VF.resetMaxDepthState) || void 0 === UF || UF.call(VF), this.Vt("$session_id_change", {
                sessionId: FF,
                windowId: LF,
                changeReason: yF
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === FF && this.je === LF)) {
              const LF = this.Xt !== FF && !1 !== this.de;
              this.de = "unknown", this.He(LF)
            }
            pF && this.Vt("$session_starting", {
              previousSessionId: uF,
              previousWindowId: HF,
              nextSessionId: FF,
              nextWindowId: LF,
              changeReason: yF,
              lastActivityTimestamp: this.le
            }), null === (ZF = this.re) || void 0 === ZF || ZF.makeSamplingDecisions(FF)
          }, this.Ue = !1, this.We = () => {
            var FF;
            return (null === (FF = this._instance.persistence) || void 0 === FF ? void 0 : FF.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var FF, LF;
            if (0 === this.Rt.data.length) return null;
            const yF = null === (FF = this.Rt.data[0]) || void 0 === FF ? void 0 : FF.timestamp,
              EF = null === (LF = this.Rt.data[this.Rt.data.length - 1]) || void 0 === LF ? void 0 : LF.timestamp;
            return GV(yF) && GV(EF) ? EF - yF : null
          }, this.Ge = () => {
            var FF, LF;
            const yF = this.ie;
            if (!GV(yF)) return !1;
            if (null === (FF = null === (LF = this._instance.config.session_recording) || void 0 === LF ? void 0 : LF.strictMinimumDuration) || void 0 === FF || !FF) {
              const FF = this.Qe;
              return GV(FF) && FF >= 0 && yF > FF
            }
            if (this.We()) return !1;
            const EF = this.Ve();
            return !!CV(EF) || yF > EF || (null === (VF = this._instance.persistence) || void 0 === VF || VF.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var VF
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == LV ? void 0 : LV.visibilityState) && ("visible" === LV.visibilityState && (this.Je = !0), this.Vt("window " + LV.visibilityState, {}))
          }, this.Je = null == LF || LF;
          const {
            sessionId: yF,
            windowId: EF,
            sessionStartTimestamp: VF
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = yF, this.je = EF, this._sessionStartTimestamp = VF, this.et = new wZ(this._instance), this.Y = new MZ(this._instance), this.tt = new aZ(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || Lu.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new Gp(this._instance)
        }
        setDocumentWasEverVisible(FF) {
          FF && (this.Je = !0)
        }
        get ln() {
          var FF, LF, yF, EF, VF, UF, ZF, pF, uF;
          const HF = null === (FF = this.ne) || void 0 === FF ? void 0 : FF.masking,
            NF = {
              maskAllInputs: null === (LF = this._instance.config.session_recording) || void 0 === LF ? void 0 : LF.maskAllInputs,
              maskTextSelector: null === (yF = this._instance.config.session_recording) || void 0 === yF ? void 0 : yF.maskTextSelector,
              blockSelector: null === (EF = this._instance.config.session_recording) || void 0 === EF ? void 0 : EF.blockSelector,
              maskAllElementAttributes: null === (VF = this._instance.config.session_recording) || void 0 === VF ? void 0 : VF.maskAllElementAttributes
            },
            rF = null !== (UF = null == NF ? void 0 : NF.maskAllInputs) && void 0 !== UF ? UF : null == HF ? void 0 : HF.maskAllInputs,
            AF = null !== (ZF = null == NF ? void 0 : NF.maskTextSelector) && void 0 !== ZF ? ZF : null == HF ? void 0 : HF.maskTextSelector,
            CF = null !== (pF = null == NF ? void 0 : NF.blockSelector) && void 0 !== pF ? pF : null == HF ? void 0 : HF.blockSelector,
            JF = null !== (uF = null == NF ? void 0 : NF.maskAllElementAttributes) && void 0 !== uF ? uF : null == HF ? void 0 : HF.maskAllElementAttributes;
          return rV(rF) && rV(AF) && rV(CF) && rV(JF) ? void 0 : {
            maskAllInputs: null == rF || rF,
            maskTextSelector: AF,
            blockSelector: CF,
            maskAllElementAttributes: JF
          }
        }
        un() {
          var FF;
          if (this.xe) return;
          const LF = null === (FF = this.ne) || void 0 === FF ? void 0 : FF.masking;
          if (JV(LF)) return;
          const yF = this._instance.config.session_recording,
            EF = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((FF => {
              const EF = null == yF ? void 0 : yF[FF],
                VF = LF[FF];
              return !rV(EF) && EF !== VF
            }));
          0 !== EF.length && (this.xe = !0, Lu.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + EF.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == yF ? void 0 : yF.maskAllInputs,
              maskTextSelector: null == yF ? void 0 : yF.maskTextSelector,
              blockSelector: null == yF ? void 0 : yF.blockSelector,
              maskAllElementAttributes: null == yF ? void 0 : yF.maskAllElementAttributes
            },
            project: LF
          }))
        }
        get cn() {
          var FF;
          return vV(null === (FF = this._instance.config.session_recording.canvasCapture) || void 0 === FF ? void 0 : FF.resolutionScale, .1, 1, nV("canvas recording resolution scale"), 1)
        }
        get dn() {
          var FF, LF, yF, EF, VF, UF, ZF;
          const pF = this._instance.config.session_recording.captureCanvas,
            uF = null === (FF = this.ne) || void 0 === FF ? void 0 : FF.canvasRecording,
            HF = null !== (LF = null !== (yF = null == pF ? void 0 : pF.recordCanvas) && void 0 !== yF ? yF : null == uF ? void 0 : uF.enabled) && void 0 !== LF && LF,
            NF = null !== (EF = null !== (VF = null == pF ? void 0 : pF.canvasFps) && void 0 !== VF ? VF : null == uF ? void 0 : uF.fps) && void 0 !== EF ? EF : 4;
          let rF = null !== (UF = null !== (ZF = null == pF ? void 0 : pF.canvasQuality) && void 0 !== ZF ? ZF : null == uF ? void 0 : uF.quality) && void 0 !== UF ? UF : .4;
          if ("string" == typeof rF) {
            const FF = parseFloat(rF);
            rF = isNaN(FF) ? .4 : FF
          }
          return {
            enabled: HF,
            fps: vV(NF, 0, 12, nV("canvas recording fps"), 4),
            quality: vV(rF, 0, 1, nV("canvas recording quality"), .4)
          }
        }
        get hn() {
          var FF;
          const LF = !!(null === (FF = this.ne) || void 0 === FF ? void 0 : FF.consoleLogRecordingEnabled),
            yF = this._instance.config.enable_recording_console_log;
          return null != yF ? yF : LF
        }
        get er() {
          var FF, LF, yF;
          const EF = null === (FF = this.ne) || void 0 === FF ? void 0 : FF.networkPayloadCapture,
            VF = {
              recordHeaders: null === (LF = this._instance.config.session_recording) || void 0 === LF ? void 0 : LF.recordHeaders,
              recordBody: null === (yF = this._instance.config.session_recording) || void 0 === yF ? void 0 : yF.recordBody
            },
            UF = (null == VF ? void 0 : VF.recordHeaders) || (null == EF ? void 0 : EF.recordHeaders),
            ZF = (null == VF ? void 0 : VF.recordBody) || (null == EF ? void 0 : EF.recordBody),
            pF = Fu(this._instance.config.capture_performance),
            uF = Fu(null == EF ? void 0 : EF.capturePerformance),
            HF = !!(eV(pF) ? pF : uF);
          return UF || ZF || HF ? {
            recordHeaders: UF,
            recordBody: ZF,
            recordPerformance: HF
          } : void 0
        }
        vn() {
          var FF, LF;
          const yF = [],
            VF = null === (FF = VV.__PosthogExtensions__) || void 0 === FF || null === (FF = FF.rrwebPlugins) || void 0 === FF ? void 0 : FF.getRecordConsolePlugin;
          VF && this.hn && yF.push(VF());
          const UF = null === (LF = VV.__PosthogExtensions__) || void 0 === LF || null === (LF = LF.rrwebPlugins) || void 0 === LF ? void 0 : LF.getRecordNetworkPlugin;
          if (this.er && HV(UF))
            if (!WV.includes(yV.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const FF = HV(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              yF.push(UF(EF(EF({}, ((FF, LF, yF) => {
                const VF = {
                    payloadSizeLimitBytes: dV.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...dV.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...LF.payloadHostDenyList || [], ...dV.payloadHostDenyList]
                  },
                  UF = !1 !== FF.session_recording.recordHeaders && LF.recordHeaders,
                  ZF = !1 !== FF.session_recording.recordBody && LF.recordBody,
                  pF = !1 !== FF.capture_performance && LF.recordPerformance,
                  uF = (FF => {
                    const LF = iV(FF);
                    return FF => ((null == FF ? void 0 : FF.requestBody) && (FF.requestBody = UU(FF.requestBody, FF.requestHeaders, LF, "Request")), (null == FF ? void 0 : FF.responseBody) && (FF.responseBody = UU(FF.responseBody, FF.responseHeaders, LF, "Response")), FF)
                  })(VF),
                  HF = LF => {
                    return uF(((FF, LF, yF) => {
                      var EF;
                      if (null == yF ? void 0 : yF(FF.name)) return;
                      const VF = KV(FF.name);
                      let UF = 0 === LF.indexOf("http") ? null === (EF = KV(LF)) || void 0 === EF ? void 0 : EF.pathname : LF;
                      "/" === UF && (UF = "");
                      const ZF = null == VF ? void 0 : VF.pathname.replace(UF || "", "");
                      return VF && ZF && VU.some((FF => 0 === ZF.indexOf(FF))) ? void 0 : FF
                    })((EU((EF = LF).requestHeaders), EU(EF.responseHeaders), EF), FF.api_host, yF));
                    var EF
                  },
                  NF = HV(FF.session_recording.maskNetworkRequestFn);
                return NF && HV(FF.session_recording.maskCapturedNetworkRequestFn) ? PV.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : NF && (FF.session_recording.maskCapturedNetworkRequestFn = LF => {
                  const yF = FF.session_recording.maskNetworkRequestFn({
                    url: LF.name
                  });
                  return !yF && LF.isInitial ? yF : EF(EF({}, LF), {}, {
                    name: null == yF ? void 0 : yF.url
                  })
                }), VF.maskRequestFn = HV(FF.session_recording.maskCapturedNetworkRequestFn) ? LF => {
                  var yF, EF;
                  const VF = HF(LF);
                  if (!VF) return;
                  const UF = VF.isInitial ? {
                      name: "",
                      entryType: VF.entryType,
                      startTime: VF.startTime,
                      duration: VF.duration,
                      endTime: VF.endTime,
                      timeOrigin: VF.timeOrigin,
                      timestamp: VF.timestamp,
                      isInitial: !0
                    } : void 0,
                    ZF = null === (yF = (EF = FF.session_recording).maskCapturedNetworkRequestFn) || void 0 === yF ? void 0 : yF.call(EF, VF);
                  return JV(ZF) && UF ? (pU.add(UF), UF) : null != ZF ? ZF : void 0
                } : FF => function(FF) {
                  if (!rV(FF)) return FF.requestBody = ZU(FF.requestBody, "Request"), FF.responseBody = ZU(FF.responseBody, "Response"), FF
                }(HF(FF)), EF(EF(EF({}, dV), VF), {}, {
                  recordHeaders: UF,
                  recordBody: ZF,
                  recordPerformance: pF,
                  recordInitialRequests: pF,
                  streamNetworkBody: !0 === FF.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.er, FF)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else Lu.info("NetworkCapture not started because we are on localhost.");
          return yF
        }
        pn(FF) {
          return this._instance.config.disable_capture_url_hashes ? MV(FF) : FF
        }
        mn(FF) {
          const LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? MV(FF) : this.pn(FF),
            yF = this._instance.config.mask_personal_data_properties ? [...tp, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(FF, LF) {
            if (!FF || !LF || !LF.length) return FF;
            const yF = FF.split("#"),
              EF = yF[1],
              VF = (yF[0] || "").split("?"),
              UF = VF[1],
              ZF = VF[0],
              pF = (UF || "").split("&"),
              uF = [];
            for (let NF = 0; pF.length > NF; NF++) {
              const FF = pF[NF].split("=");
              uV(FF) && (LF.includes(FF[0]) ? uF.push(FF[0] + "=<masked>") : uF.push(pF[NF]))
            }
            let HF = ZF;
            return null != UF && (HF += "?" + uF.join("&")), null != EF && (HF += "#" + EF), HF
          }(LF, yF))
        }
        gn(FF) {
          const LF = this._instance.config.session_recording;
          if (LF.maskCapturedNetworkRequestFn) {
            var yF;
            const EF = LF.maskCapturedNetworkRequestFn({
              name: FF
            });
            return null !== (yF = null == EF ? void 0 : EF.name) && void 0 !== yF ? yF : null == EF ? void 0 : EF.url
          }
          if (LF.maskNetworkRequestFn) {
            const yF = LF.maskNetworkRequestFn({
              url: FF
            });
            return null == yF ? void 0 : yF.url
          }
          return FF
        }
        yn(FF) {
          try {
            return FF.rrwebMethod(), !0
          } catch (LF) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: FF.enqueuedAt || Date.now(),
              attempt: FF.attempt + 1,
              rrwebMethod: FF.rrwebMethod
            }) : Lu.warn("could not emit queued rrweb event.", LF, FF), !1
          }
        }
        Vt(FF, LF) {
          return this.yn(Eu((() => Uu().addCustomEvent(FF, LF))))
        }
        bn() {
          var FF;
          return this.ae && !0 === (null === (FF = this._instance.config.session_recording) || void 0 === FF ? void 0 : FF.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(FF) {
          if (!this.bn()) return !1;
          try {
            const LF = Uu();
            return !!LF && (LF.addCustomEvent("$json_ld", FF), this.bn())
          } catch (FF) {
            return !1
          }
        }
        kn() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var LF;
            return null === (LF = this._n) || void 0 === LF ? void 0 : LF.scan(FF)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !dE) return;
            const FF = new URL(dE.location.href),
              LF = this.mn(FF.origin + FF.pathname + FF.search);
            this.xn !== LF && (this.xn = LF, this.Vt("$url_changed", {
              href: LF
            }))
          } catch (FF) {}
        }
        Cn() {
          if (this.ce.length) {
            const FF = [...this.ce];
            this.ce = [], FF.forEach((FF => {
              Date.now() - FF.enqueuedAt > 2e3 || this.yn(FF)
            }))
          }
        }
        jt() {
          return this.yn(Eu((() => Uu().takeFullSnapshot())))
        }
        get In() {
          var FF, LF, yF;
          if ((null === (FF = this.re) || void 0 === FF ? void 0 : FF.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var EF;
            const FF = null === (EF = this._instance.config.session_recording) || void 0 === EF ? void 0 : EF.trigger_pending_buffer_interval_millis;
            return GV(FF) && Number.isFinite(FF) && FF >= 1e3 && 36e5 >= FF ? FF : 6e4
          }
          return null !== (LF = null === (yF = this._instance.config.session_recording) || void 0 === yF ? void 0 : yF.full_snapshot_interval_millis) && void 0 !== LF ? LF : 3e5
        }
        Mn() {
          if (this.Tn && clearInterval(this.Tn), !0 === this.de) return;
          const FF = this.In;
          FF && (this.Tn = setInterval((() => {
            this.jt()
          }), FF))
        }
        Bt(FF) {
          "event" === FF && this.Rn(), !this.Y.urlBlocked && ["sampled", "active"].includes(this.status) && this.Mn()
        }
        En() {
          var FF;
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (FF = this._n) || void 0 === FF || FF.scan(), clearInterval(this.Tn), Lu.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var FF;
          this.Y.urlBlocked && (null === (FF = this._n) || void 0 === FF || FF.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), Lu.info("recording resumed"))
        }
        $n(FF, LF) {
          var yF;
          if ("event" === FF && this.Rn(), !this.ue && (null === (yF = this.re) || void 0 === yF ? void 0 : yF.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var EF, VF;
              const yF = "url" === FF ? BU : oU;
              null === (EF = this._instance.persistence) || void 0 === EF || EF.register({
                [yF]: this.sessionId
              }), null === (VF = this.re) || void 0 === VF || VF.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(FF + "_trigger_matched", {
                ["url" === FF ? "matchedUrl" : "matchedEvent"]: LF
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
          const FF = this._instance.get_property("$session_recording_remote_config");
          if (!FF) return;
          let LF;
          try {
            LF = NV(FF) ? FF : JSON.parse(FF)
          } catch (FF) {
            return void Lu.warn("persisted remote config for session recording is invalid and will be ignored", FF)
          }
          if (!this.isStarted && !this.Ue) {
            var yF;
            const EF = null !== (yF = LF.cache_timestamp) && void 0 !== yF ? yF : Date.now();
            if (Date.now() - EF > 36e5) return void Lu.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: EF,
              persistedConfig: FF
            })
          }
          return LF
        }
        On(FF, LF, yF) {
          this._instance.get_property(FF) && (LF(), yF())
        }
        start(FF) {
          var LF, yF;
          const EF = this.ne;
          if (!EF) return void Lu.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const FF = !1 !== this.de && !this.we;
            this.Ke(FF ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = FF, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: VF,
            windowId: UF,
            sessionStartTimestamp: ZF
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = VF, this.je = UF, this._sessionStartTimestamp = ZF, this.Ln(), null === (LF = this._instance.persistence) || void 0 === LF || LF.unregister("$debug_first_full_snapshot_timestamp"), (null == EF ? void 0 : EF.endpoint) && (this.oe = null == EF ? void 0 : EF.endpoint), this.re = 2 === (null == EF ? void 0 : EF.version) && (null == EF ? void 0 : EF.triggerGroups) && EF.triggerGroups.length > 0 ? new fp(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new gp(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(EF), null === (yF = this.Wt) || void 0 === yF || yF.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((FF, LF) => this.$n(FF, LF))), this.On(KU, (() => {
            this.overrideSampling()
          }), (() => {
            var FF;
            return null === (FF = this._instance.persistence) || void 0 === FF ? void 0 : FF.unregister(KU)
          })), this.On(cU, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var FF;
            return null === (FF = this._instance.persistence) || void 0 === FF ? void 0 : FF.unregister(cU)
          })), this.On(hU, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var FF;
            return null === (FF = this._instance.persistence) || void 0 === FF ? void 0 : FF.unregister(hU)
          })), this.On(mU, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var FF;
            return null === (FF = this._instance.persistence) || void 0 === FF ? void 0 : FF.unregister(mU)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (DV(dE, "beforeunload", this.Ze), DV(dE, "pagehide", this.en), DV(dE, "offline", this.nn), DV(dE, "online", this.rn), DV(LV, "visibilitychange", this.sn), !this.De && HV(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && HV(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((FF, LF, yF) => {
              var EF;
              null === (EF = this.Ne) || void 0 === EF || EF.call(this), this.Ne = void 0, this.qe(FF, LF, yF)
            }))
          })) : HV(this.Yt.on) || Lu.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), JV(this.Le) && (this.Le = this._instance.on("eventCaptured", (FF => {
            try {
              if ("$pageview" === FF.event) {
                const LF = (null == FF ? void 0 : FF.properties.$current_url) ? this.mn(FF.properties.$current_url) : "";
                if (!LF) return;
                this.Vt("$pageview", {
                  href: LF
                })
              }
            } catch (FF) {
              Lu.error("Could not add $pageview to rrweb session", FF)
            }
          }))), "active" === this.status && this.qt(FF || "recording_initialized"))
        }
        Fn() {
          var FF, LF, yF, EF, VF, UF;
          null == dE || dE.removeEventListener("beforeunload", this.Ze), null == dE || dE.removeEventListener("pagehide", this.en), null == dE || dE.removeEventListener("offline", this.nn), null == dE || dE.removeEventListener("online", this.rn), null == LV || LV.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (FF = this.Le) || void 0 === FF || FF.call(this), this.Le = void 0, null === (LF = this.Wt) || void 0 === LF || LF.call(this), this.Wt = void 0, null === (yF = this.De) || void 0 === yF || yF.call(this), this.De = void 0, null === (EF = this.Fe) || void 0 === EF || EF.call(this), this.Fe = void 0, null === (VF = this.Ne) || void 0 === VF || VF.call(this), this.Ne = void 0, null === (UF = this.re) || void 0 === UF || UF.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var FF, LF;
          null === (FF = this.Bn) || void 0 === FF || FF.stop(), this.ce = [], null === (LF = this._n) || void 0 === LF || LF.stop(), this._n = void 0, this.ae = !1;
          try {
            var yF;
            null === (yF = this.se) || void 0 === yF || yF.call(this)
          } catch (FF) {
            Lu.warn("could not stop rrweb", FF)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const FF = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            FF === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), Lu.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), Lu.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), Lu.info("stopped")
        }
        Un() {
          this.Ke(void 0, {
            preserveLogDedup: this.Ue
          }), this.ye = !1
        }
        flushBeforeIdentityReset() {
          (this.isStarted || this.Pe) && (this.Xe(), this.Ye())
        }
        He(FF) {
          this.Ue = !0, this.le = Date.now();
          try {
            var LF, yF;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (LF = Vu()) || void 0 === LF || null === (yF = LF.resetSnapshotCostState) || void 0 === yF || yF.call(LF), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(FF ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(FF) {
          let {
            preserveLogDedup: LF = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !rV(FF), this.Hn = FF, rV(FF)) return void(LF || (this.Vn = void 0));
          if (this.Ue) return;
          const yF = `${this.sessionId}:${FF}`;
          yF !== this.Vn && (this.Vn = yF, Lu.info(`holding buffer: ${FF}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: FF = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, FF && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), Lu.info("discarded")
        }
        Qn(FF, LF, yF, EF, VF) {
          if (-1 === yF) return this.me += 1, void Lu.warn("could not stringify event - dropping it to keep the rest of the recording");
          const UF = {
            $snapshot_bytes: yF,
            $snapshot_data: LF,
            $session_id: EF,
            $window_id: VF
          };
          "disabled" !== this.status ? (this.Zn(FF, EF), this.Jn(UF)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (FF) {
            this.Se || (this.Se = !0, Lu.error("could not track full snapshot cost", FF))
          }
        }
        Xn() {
          var FF, LF;
          const yF = null === (FF = Vu()) || void 0 === FF || null === (LF = FF.getLastSnapshotCost) || void 0 === LF ? void 0 : LF.call(FF);
          yF && yF !== this.Wn && (this.Wn = yF, 500 > yF.durationMs || Lu.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(yF.durationMs),
            stylesheetMs: Math.round(yF.stylesheetMs),
            nodeCount: yF.nodeCount,
            cssRuleCount: yF.cssRuleCount,
            nonDeferrableCssRuleCount: yF.nonDeferrableCssRuleCount,
            deferredStylesheetCount: yF.deferredStylesheetCount
          }))
        }
        Zn(FF, LF) {
          2 !== FF.type ? 3 === FF.type && (rV(this.Te) || this.Te === LF || this.Re === LF || (this.Re = LF, Lu.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: LF
          }), this.jt())) : this.Te = LF
        }
        Yn(FF) {
          FF.counted && FF.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), FF.counted = !1, this.Ae = this.Ae.filter((LF => LF !== FF))
        }
        ti(FF, LF, yF) {
          FF.processed || FF.generation !== this.Oe || (FF.processed = !0, this.Qn(FF.event, LF, yF, FF.targetSessionId, FF.targetWindowId))
        }
        ei(FF) {
          try {
            let LF, yF = FF.event;
            if (FF.compressionEnabled) try {
              ({
                event: yF,
                size: LF
              } = wu(FF.event))
            } catch (FF) {
              Lu.warn("could not process queued compression event - will use uncompressed event", FF)
            }
            rV(LF) && (LF = tZ(FF.event));
            try {
              this.ti(FF, yF, LF)
            } catch (FF) {
              Lu.warn("could not capture queued compression event", FF)
            }
          } finally {
            this.Yn(FF)
          }
        }
        Xe() {
          [...this.Ae].forEach((FF => {
            try {
              this.ei(FF)
            } catch (FF) {
              Lu.warn("could not drain queued compression event", FF)
            }
          }))
        }
        ni(FF, LF, yF, EF) {
          var VF = this;
          const ZF = {
            event: FF,
            compressionEnabled: LF,
            targetSessionId: yF,
            targetWindowId: EF,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(ZF), this.$e += 1;
          const pF = (uF = UF((function*() {
            try {
              if (ZF.processed) return;
              let yF, EF;
              try {
                const VF = LF ? bu(FF) ? yield function(FF) {
                  return au.apply(this, arguments)
                }(FF): wu(FF): {
                  event: FF,
                  size: tZ(FF)
                };
                yF = VF.event, EF = VF.size
              } catch (LF) {
                Lu.warn("could not process queued compression event - will use uncompressed event", LF), yF = FF, EF = tZ(FF)
              }
              VF.ti(ZF, yF, EF)
            } finally {
              VF.Yn(ZF)
            }
          })), function() {
            return uF.apply(this, arguments)
          });
          var uF;
          this.jn = this.jn ? this.jn.catch((() => {})).then(pF) : pF()
        }
        onRRwebEmit(FF) {
          var LF, yF, EF, VF, UF, ZF, pF, uF, HF, NF, rF, AF;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !FF || !NV(FF)) return;
          if (4 === FF.type) {
            const LF = this.mn(FF.data.href);
            if (this.xn = LF, !LF) return;
            FF.data.href = LF
          } else this.Sn();
          if (null === (LF = this.re) || void 0 === LF || LF.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((FF, LF) => this.$n(FF, LF))), this.Y.urlBlocked && (5 !== (NF = FF).type || "recording paused" !== NF.data.tag)) return;
          2 === FF.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (rF = this.Bn) || void 0 === rF || rF.reset(), null === (AF = this._instance.persistence) || void 0 === AF || AF.register_once({
            $debug_first_full_snapshot_timestamp: FF.timestamp
          }, void 0));
          const CF = 2 === FF.type && (null === (yF = this.re) || void 0 === yF ? void 0 : yF.hasPendingTriggers(this.sessionId));
          CF && this.ii();
          const JF = this.Bn ? this.Bn.throttleMutations(FF) : FF;
          if (!JF) return void(!0 === this.de && this.he++);
          const GF = function(FF) {
              const LF = FF;
              if (LF && NV(LF) && 6 === LF.type && NV(LF.data) && "rrweb/console@1" === LF.data.plugin) {
                LF.data.payload.payload.length > 10 && (LF.data.payload.payload = LF.data.payload.payload.slice(0, 10), LF.data.payload.payload.push("...[truncated]"));
                const yF = [];
                for (let FF = 0; LF.data.payload.payload.length > FF; FF++) yF.push(LF.data.payload.payload[FF] && LF.data.payload.payload[FF].length > 2e3 ? LF.data.payload.payload[FF].slice(0, 2e3) + "...[truncated]" : LF.data.payload.payload[FF]);
                return LF.data.payload.payload = yF, FF
              }
              return FF
            }(JF),
            eF = function(FF) {
              return gu(FF) ? FF.data.payload : null
            }(GF),
            bF = function(FF) {
              return fu(FF) ? FF.data.payload : null
            }(GF),
            vF = function(FF) {
              return qu(FF) ? FF.data.payload : null
            }(GF);
          eF || bF ? (null == eF ? void 0 : eF.lastActivityTimestamp) && (GF.timestamp = eF.lastActivityTimestamp) : (null == vF ? void 0 : vF.sessionId) || this.ri(GF);
          const QF = null !== (EF = null !== (VF = null !== (UF = null == eF ? void 0 : eF.currentSessionId) && void 0 !== UF ? UF : null == bF ? void 0 : bF.nextSessionId) && void 0 !== VF ? VF : null == vF ? void 0 : vF.sessionId) && void 0 !== EF ? EF : this.Xt,
            MF = null !== (ZF = null !== (pF = null !== (uF = null == eF ? void 0 : eF.currentWindowId) && void 0 !== uF ? uF : null == bF ? void 0 : bF.nextWindowId) && void 0 !== pF ? pF : null == vF ? void 0 : vF.windowId) && void 0 !== ZF ? ZF : this.je;
          if (!0 === this.de && ! function(FF) {
              return qu(FF) || gu(FF) || fu(FF)
            }(GF)) return void(function(FF) {
            return 2 === FF.type || 4 === FF.type || 3 === FF.type && 9 !== FF.data.source
          }(GF) && this.he++);
          2 === GF.type && (this.he = 0), vF && (GF.timestamp = vF.lastActivityTimestamp + vF.threshold);
          const wF = this.ae;
          this.ae = !0, CF ? this.kn(!0) : wF || this.kn();
          const aF = null === (HF = this._instance.config.session_recording.compress_events) || void 0 === HF || HF;
          if (5 === GF.type && "$json_ld" === GF.data.tag) {
            let LF;
            try {
              LF = dE ? this.mn(dE.location.href) : void 0
            } catch (FF) {}
            GF.data.href = LF
          }
          if (this.$e > 0 || aF && bu(GF)) return void this.ni(GF, aF, QF, MF);
          const {
            event: RF,
            size: qF
          } = aF ? wu(GF) : {
            event: GF,
            size: tZ(GF)
          };
          this.Qn(GF, RF, qF, QF, MF)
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
          }) : EZ
        }
        log(FF) {
          let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var yF;
          null === (yF = this._instance.sessionRecording) || void 0 === yF || yF.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: LF,
                trace: [],
                payload: [JSON.stringify(FF)]
              }
            },
            timestamp: Date.now()
          })
        }
        overrideLinkedFlag() {
          this.et.linkedFlagSeen = !0, this.jt(), this.Rn(), this.qt("linked_flag_overridden")
        }
        overrideSampling() {
          var FF;
          null === (FF = this._instance.persistence) || void 0 === FF || FF.register({
            $session_is_sampled: this.sessionId,
            $replay_sample_rate: null
          }), this.jt(), this.Rn(), this.qt("sampling_overridden")
        }
        overrideTrigger(FF) {
          this.$n(FF), this.Rn()
        }
        oi() {
          try {
            var FF;
            const LF = null == dE || null === (FF = dE.location) || void 0 === FF ? void 0 : FF.href;
            if (!LF) return;
            const yF = this.mn(LF);
            if (!yF) return;
            return new URL(yF).hostname || void 0
          } catch (FF) {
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
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((FF => 5 === (null == FF ? void 0 : FF.type) && !gu(FF) && !fu(FF)))
        }
        li() {
          var FF, LF;
          return null !== (FF = null === (LF = this.re) || void 0 === LF ? void 0 : LF.getPendingTriggerConditions(this.sessionId)) && void 0 !== FF ? FF : []
        }
        ui(FF) {
          if ("buffering" !== FF) return rV(this.ci) || this._instance.register_for_session({
            [xU]: []
          }), void(this.ci = void 0);
          const LF = this.li();
          if (0 === LF.length) return rV(this.ci) || this._instance.register_for_session({
            [xU]: []
          }), void(this.ci = void 0);
          const yF = LF.join(", "),
            EF = `${this.sessionId}:${yF}`;
          EF !== this.ci && (this.ci = EF, this._instance.register_for_session({
            [xU]: LF
          }), Lu.info(`buffering: ${yF}`))
        }
        di() {
          var FF;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (FF = this._instance.persistence) || void 0 === FF ? void 0 : FF.hi) && Cp.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, Cp.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const FF = Cp.Dt(this.an);
          Cp.Pt(this.an), NV(FF) && uV(FF.data) && 0 !== FF.data.length && uV(FF.sizes) && FF.sizes.length === FF.data.length && GV(FF.size) && FF.sessionId === this.Xt && FF.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = FF))
        }
        Ye() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var LF;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (FF && this.fi(), this.Rt);
          const yF = this.Rt;
          null === (LF = this.re) || void 0 === LF || LF.ensureSamplingDecision(this.sessionId);
          const VF = this.Ge(),
            UF = this.status;
          if (this.ui(UF), "buffering" === UF || "paused" === UF || "disabled" === UF || VF) return !FF || "active" !== UF && "sampled" !== UF || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== yF) return this.Rt;
          if (yF.data.length > 0) {
            var ZF;
            const FF = this.oi();
            kZ(yF).forEach((LF => {
              try {
                var yF;
                null === (yF = this.Be) || void 0 === yF || yF.trackSize(LF.sessionId, LF.size), this.mi(EF(EF(EF(EF({
                  $snapshot_bytes: LF.size,
                  $snapshot_data: LF.data,
                  $session_id: LF.sessionId,
                  $window_id: LF.windowId,
                  $lib: Jp.LIB_NAME,
                  $lib_version: Jp.LIB_VERSION,
                  $snapshot_host: FF
                }, this.fe > 0 ? {
                  $sdk_debug_replay_throttled_mutations_dropped: this.fe
                } : {}), this.ve > 0 ? {
                  $sdk_debug_replay_oversized_mutations_dropped: this.ve
                } : {}), this.pe > 0 ? {
                  $sdk_debug_replay_oversized_mutation_bytes_dropped: this.pe
                } : {}), this.me > 0 ? {
                  $sdk_debug_replay_unstringifiable_events_dropped: this.me
                } : {}))
              } catch (FF) {
                Lu.warn("could not capture snapshot chunk - skipping it", FF)
              }
            })), rV(this.pi) || (Cp.Pt(this.an), this.pi = void 0), null === (ZF = this.re) || void 0 === ZF || ZF.onFlushComplete()
          }
          return this.tn()
        }
        Jn(FF) {
          var LF;
          const yF = 2 + ((null === (LF = this.Rt) || void 0 === LF ? void 0 : LF.data.length) || 0),
            EF = FF.$session_id,
            VF = this.Rt.sessionId !== EF;
          if (VF || !0 !== this.de && !this.ge && this.Rt.size + FF.$snapshot_bytes + yF > 943718.4) {
            const LF = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== LF) return;
            VF && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = EF, this.Rt.windowId = FF.$window_id
          }
          this.ge && (this.be || this.Rt.size + FF.$snapshot_bytes + yF > 943718.4) ? this.be = !0 : (this.Rt.size += FF.$snapshot_bytes, this.Rt.data.push(FF.$snapshot_data), this.Rt.sizes.push(FF.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
        }
        mi(FF) {
          this._instance.capture("$snapshot", FF, {
            _url: this._instance.requestRouter.endpointFor("api", this.oe),
            _noTruncate: !0,
            _batchKey: "recordings",
            skip_client_rate_limiting: !0
          })
        }
        get Qe() {
          var FF, LF;
          const yF = null === (FF = this.Rt) || void 0 === FF ? void 0 : FF.data[(null === (LF = this.Rt) || void 0 === LF ? void 0 : LF.data.length) - 1];
          return yF ? yF.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let FF = -1;
          for (let LF = this.Rt.data.length - 1; LF >= 0; LF--)
            if (4 === this.Rt.data[LF].type) {
              FF = LF;
              break
            } return 0 > FF ? this.tn() : (this.Rt.data = this.Rt.data.slice(FF), this.Rt.sizes = this.Rt.sizes.slice(FF), this.Rt.size = this.Rt.sizes.reduce(((FF, LF) => FF + LF), 0), this.Rt)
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
        qt(FF, LF) {
          this._instance.register_for_session({
            [yZ]: FF
          }), Lu.info(FF.replace("_", " "), LF), "session_id_changed" !== FF && this.Vt("$recording_started", EF({
            reason: FF
          }, LF))
        }
        gi(FF) {
          var LF;
          return 3 === FF.type && -1 !== yu.indexOf(null === (LF = FF.data) || void 0 === LF ? void 0 : LF.source)
        }
        ri(FF) {
          const LF = this.gi(FF);
          LF || !0 === this.de || FF.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: FF.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: yF,
            sessionId: EF
          } = this.Yt.checkAndGetSessionAndWindowId(!LF, FF.timestamp);
          let VF = !1;
          if (LF && (this.le = FF.timestamp, this.de)) {
            const LF = "unknown" === this.de;
            this.de = !1, LF || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: FF.type
            }), VF = !0)
          }
          const UF = this.Xt !== EF,
            ZF = this.je !== yF;
          if (this.je = yF, this.Xt = EF, UF || ZF) {
            const FF = UF && !1 !== this.de;
            FF && (this.de = "unknown"), this.He(FF)
          } else if (LF && this.Rn(), VF) {
            var pF;
            const FF = ["sampled", "active"].includes(this.status) || (null === (pF = this.re) || void 0 === pF ? void 0 : pF.hasPendingTriggers(this.sessionId));
            this.he > 0 && FF && this.jt(), this.kn(), this.Mn()
          }
        }
        ze() {
          var FF;
          null === (FF = this.re) || void 0 === FF || FF.clearConditionalRecordingPersistence()
        }
        get sdkDebugProperties() {
          var FF;
          return {
            $recording_status: this.status,
            $sdk_debug_replay_flush_hold_reason: this.Hn,
            $sdk_debug_replay_internal_buffer_length: this.Rt.data.length,
            $sdk_debug_replay_internal_buffer_size: this.Rt.size,
            $sdk_debug_session_start: this._sessionStartTimestamp,
            $sdk_debug_replay_flushed_size: null === (FF = this.Be) || void 0 === FF ? void 0 : FF.currentTrackedSize(this.sessionId),
            $sdk_debug_replay_rrweb_error: this.ke,
            [FZ]: this.yi,
            [LZ]: this._e
          }
        }
        get yi() {
          var FF, LF, yF;
          return !!this.se && (null === (FF = null === (LF = Uu()) || void 0 === LF || null === (yF = LF.isRecording) || void 0 === yF ? void 0 : yF.call(LF)) || void 0 === FF || FF)
        }
        Dn() {
          var FF;
          if (this.se) return;
          this._e = !0;
          const LF = {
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
            yF = this._instance.config.session_recording;
          for (const [NF, rF] of Object.entries(yF || {}))
            if (NF in LF)
              if ("maskInputOptions" === NF) LF.maskInputOptions = EF({
                password: !0
              }, rF);
              else if ("sampling" === NF) {
            const FF = null != rF ? rF : {},
              yF = {};
            rV(FF.mousemove) || (yF.mousemove = FF.mousemove), rV(FF.mouseInteraction) || (yF.mouseInteraction = FF.mouseInteraction), LF.sampling = yF
          } else LF[NF] = rF;
          var VF, UF, ZF, pF;
          !0 === (null == yF ? void 0 : yF.captureJsonLd) && !0 !== LF.slimDOMOptions && "all" !== LF.slimDOMOptions && (LF.slimDOMOptions = EF(EF({}, LF.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (LF.recordCanvas = !0, LF.sampling = EF(EF({}, LF.sampling), {}, {
            canvas: this.dn.fps
          }), LF.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, LF.canvasResolutionScale = this.cn, LF.canvasMasking = {
            configured: () => {
              var FF;
              return HV(null === (FF = this._instance.config.session_recording) || void 0 === FF || null === (FF = FF.canvasCapture) || void 0 === FF ? void 0 : FF.maskRegionsFn)
            },
            regionsFn: FF => {
              var LF;
              const yF = null === (LF = this._instance.config.session_recording) || void 0 === LF || null === (LF = LF.canvasCapture) || void 0 === LF ? void 0 : LF.maskRegionsFn;
              if (HV(yF)) try {
                var EF;
                return null !== (EF = yF(FF)) && void 0 !== EF ? EF : null
              } catch (FF) {
                return this.Ie || (this.Ie = !0, Lu.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", FF)), null
              }
            }
          }), this.ln && (LF.maskAllInputs = null === (VF = this.ln.maskAllInputs) || void 0 === VF || VF, LF.maskTextSelector = null !== (UF = this.ln.maskTextSelector) && void 0 !== UF ? UF : void 0, LF.blockSelector = null !== (ZF = this.ln.blockSelector) && void 0 !== ZF ? ZF : void 0, LF.maskAllElementAttributes = null !== (pF = this.ln.maskAllElementAttributes) && void 0 !== pF && pF), LF.maskAllElementAttributes && LF.maskAttributeFn && (LF.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, Lu.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const uF = Uu();
          if (!uF) return void Lu.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (FF = this.Bn) && void 0 !== FF ? FF : new rp(uF, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (FF, LF) => {
              const yF = `Too many mutations on node '${FF}'. Rate limiting. This could be due to SVG animations or something similar`;
              Lu.info(yF, {
                node: LF
              }), this.log("[SessionRecording] " + yF, "warn")
            },
            onDroppedAttributeMutations: FF => this.fe += FF,
            bytesRefillRate: this._instance.config.session_recording.__mutationBytesRefillRate,
            bytesBucketSize: this._instance.config.session_recording.__mutationBytesBucketSize,
            resyncIntervalMs: this.In,
            onDroppedOversizedMutation: FF => {
              0 === this.ve && this.log("[SessionRecording] Dropped an oversized DOM mutation to keep the recording playable. The recording will resync with a full snapshot.", "warn"), this.ve += 1, this.pe += FF
            },
            requestFullSnapshot: () => this.jt()
          });
          const HF = this.vn();
          if (this.se = uF(EF(EF({
              emit: FF => {
                this.onRRwebEmit(FF)
              },
              plugins: HF,
              errorHandler: (FF, LF) => "rrweb" === LF && (this.Me || (this.Me = !0, Lu.error("rrweb internal error - recording will continue but may be incomplete", FF)), !0)
            }, LF), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void Lu.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == yF ? void 0 : yF.captureJsonLd) && LV && (null == dE ? void 0 : dE.MutationObserver) && !this._n && (this._n = function(FF, LF, yF) {
            const EF = new WeakMap,
              VF = yF.getCaptureState || (() => !0);
            let UF = Xp;
            const ZF = function(FF, LF) {
                const yF = LF.attributeFilter;
                return LF.maskAllElementAttributes || LF.maskAttributeFn || (null == yF ? void 0 : yF.length) && !yF.includes("id") ? np : yF => {
                  const EF = FF.getElementById(yF);
                  return !!EF && "SCRIPT" !== EF.nodeName && (!LF.isRecordedElement || LF.isRecordedElement(EF)) && !ip(EF, LF.blockClass, LF.blockSelector)
                }
              }(FF, yF),
              pF = LF => {
                try {
                  const pF = VF();
                  if (!UF || !1 === pF || !LF.isConnected || LF.ownerDocument !== FF || function(FF, LF) {
                      return ip(FF, LF.blockClass, LF.blockSelector) || ip(FF, LF.maskTextClass, LF.maskTextSelector)
                    }(LF, yF)) return;
                  const uF = function(FF) {
                    let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : np,
                      yF = arguments.length > 2 ? arguments[2] : void 0;
                    if (!FF || FF.length > Xp) return null;
                    try {
                      const EF = JSON.parse(FF),
                        VF = {
                          maskUrl: yF,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        UF = uV(EF) ? EF.map((FF => Yp(FF, LF, VF))) : Yp(EF, LF, VF);
                      if (VF.exceeded || CV(UF) || uV(UF) && (!UF.length || UF.some(CV))) return null;
                      const ZF = JSON.stringify(UF);
                      return ZF.length > 2e4 ? null : [UF, ZF]
                    } catch (FF) {
                      return null
                    }
                  }(LF.text, ZF, yF.maskUrl);
                  if (!uF) return void EF.delete(LF);
                  const [HF, NF] = uF;
                  if (CV(pF)) return void EF.set(LF, NF);
                  if (EF.get(LF) !== NF) {
                    if (NF.length > UF) return void(UF = 0);
                    yF.emit(HF) && (EF.set(LF, NF), UF -= NF.length)
                  }
                } catch (FF) {
                  return
                }
              };
            try {
              const yF = new LF((FF => {
                try {
                  if (!UF || !1 === VF()) return;
                  const LF = FF => {
                    for (const LF of dp(FF)) pF(LF)
                  };
                  for (const yF of FF)
                    if ("childList" === yF.type) xp(yF.target) && pF(yF.target), yF.addedNodes.forEach(LF);
                    else if ("characterData" === yF.type) {
                    const FF = yF.target.parentNode;
                    FF && xp(FF) && pF(FF)
                  } else "attributes" === yF.type && xp(yF.target) && pF(yF.target)
                } catch (FF) {
                  return
                }
              }));
              return yF.observe(FF, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let LF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  UF && !1 !== VF() && dp(FF.documentElement).forEach((FF => {
                    LF && EF.delete(FF), pF(FF)
                  }))
                },
                stop: () => yF.disconnect()
              }
            } catch (FF) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(LV, dE.MutationObserver, {
            maskUrl: FF => this.mn(FF),
            attributeFilter: LF.attributeFilter,
            blockClass: LF.blockClass,
            blockSelector: LF.blockSelector,
            isRecordedElement: FF => uF.mirror.getId(FF) > 0,
            maskAllElementAttributes: LF.maskAllElementAttributes,
            maskAttributeFn: LF.maskAttributeFn,
            maskTextClass: LF.maskTextClass,
            maskTextSelector: LF.maskTextSelector,
            getCaptureState: () => {
              var FF;
              return !0 !== (null === (FF = this._instance.config.session_recording) || void 0 === FF ? void 0 : FF.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: FF => this.wn(FF)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = eV(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: LF,
            activePlugins: HF.map((FF => null == FF ? void 0 : FF.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(FF, LF) {
          return this.Vt(FF, LF)
        }
      };
      VV.__PosthogExtensions__ = VV.__PosthogExtensions__ || {}, VV.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: FF => ({
          name: "rrweb/console@1",
          observer: iE,
          options: FF
        }),
        getRecordNetworkPlugin: FF => ({
          name: "rrweb/network@1",
          observer: WU,
          options: FF
        })
      }, VV.__PosthogExtensions__.rrweb = {
        record: WE,
        version: "v2",
        wasMaxDepthReached: () => Ly,
        resetMaxDepthState() {
          Ly = !1, Fy = !1
        },
        getLastSnapshotCost: () => hF,
        getMutationCost: () => EF({}, SF),
        getDeferredStylesheetStats: () => EF({}, lF),
        getDiscardedDurationSamples: () => PF,
        getObserverInitFailures: () => Yy.size ? Array.from(Yy) : void 0,
        resetSnapshotCostState() {
          WF = 0, KF = 0, cF = 0, kF = 0, PF = 0, mF = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, hF = null, zF = null, BF = [], oF = 0, sF = 0, SF = {
            slowestBatchMs: 0
          }, lF = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, VV.__PosthogExtensions__.initSessionRecording = (FF, LF) => new tu(FF, LF)
    }()
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);