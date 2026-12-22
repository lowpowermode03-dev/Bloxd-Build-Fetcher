export const id = 71;
export const ids = [71];
export const modules = {
  42860: () => {
    ! function() {
      function II(LI) {
        return (II = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
          return typeof II
        } : function(II) {
          return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
        })(LI)
      }

      function LI(LI, eI, AI) {
        return (eI = function(LI) {
          var eI = function(LI) {
            if ("object" != II(LI) || !LI) return LI;
            var eI = LI[Symbol.toPrimitive];
            if (void 0 !== eI) {
              var AI = eI.call(LI, "string");
              if ("object" != II(AI)) return AI;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(LI)
          }(LI);
          return "symbol" == II(eI) ? eI : eI + ""
        }(eI)) in LI ? Object.defineProperty(LI, eI, {
          value: AI,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : LI[eI] = AI, LI
      }

      function eI(II, LI) {
        var eI = Object.keys(II);
        if (Object.getOwnPropertySymbols) {
          var AI = Object.getOwnPropertySymbols(II);
          LI && (AI = AI.filter((function(LI) {
            return Object.getOwnPropertyDescriptor(II, LI).enumerable
          }))), eI.push.apply(eI, AI)
        }
        return eI
      }

      function AI(II) {
        for (var AI = 1; arguments.length > AI; AI++) {
          var XI = null != arguments[AI] ? arguments[AI] : {};
          AI % 2 ? eI(Object(XI), !0).forEach((function(eI) {
            LI(II, eI, XI[eI])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(XI)) : eI(Object(XI)).forEach((function(LI) {
            Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(XI, LI))
          }))
        }
        return II
      }

      function XI(II, LI, eI, AI, XI, aI, KI) {
        try {
          var SI = II[aI](KI),
            fI = SI.value
        } catch (II) {
          return void eI(II)
        }
        SI.done ? LI(fI) : Promise.resolve(fI).then(AI, XI)
      }

      function aI(II) {
        return function() {
          var LI = this,
            eI = arguments;
          return new Promise((function(AI, aI) {
            var KI = II.apply(LI, eI);

            function SI(II) {
              XI(KI, AI, aI, SI, fI, "next", II)
            }

            function fI(II) {
              XI(KI, AI, aI, SI, fI, "throw", II)
            }
            SI(void 0)
          }))
        }
      }
      const KI = ["type"];
      var SI = function(II) {
          return II[II.DomContentLoaded = 0] = "DomContentLoaded", II[II.Load = 1] = "Load", II[II.FullSnapshot = 2] = "FullSnapshot", II[II.IncrementalSnapshot = 3] = "IncrementalSnapshot", II[II.Meta = 4] = "Meta", II[II.Custom = 5] = "Custom", II[II.Plugin = 6] = "Plugin", II
        }({}),
        fI = function(II) {
          return II[II.Mutation = 0] = "Mutation", II[II.MouseMove = 1] = "MouseMove", II[II.MouseInteraction = 2] = "MouseInteraction", II[II.Scroll = 3] = "Scroll", II[II.ViewportResize = 4] = "ViewportResize", II[II.Input = 5] = "Input", II[II.TouchMove = 6] = "TouchMove", II[II.MediaInteraction = 7] = "MediaInteraction", II[II.StyleSheetRule = 8] = "StyleSheetRule", II[II.CanvasMutation = 9] = "CanvasMutation", II[II.Font = 10] = "Font", II[II.Log = 11] = "Log", II[II.Drag = 12] = "Drag", II[II.StyleDeclaration = 13] = "StyleDeclaration", II[II.Selection = 14] = "Selection", II[II.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", II[II.CustomElement = 16] = "CustomElement", II
        }({}),
        GI = function(II) {
          return II[II.MouseUp = 0] = "MouseUp", II[II.MouseDown = 1] = "MouseDown", II[II.Click = 2] = "Click", II[II.ContextMenu = 3] = "ContextMenu", II[II.DblClick = 4] = "DblClick", II[II.Focus = 5] = "Focus", II[II.Blur = 6] = "Blur", II[II.TouchStart = 7] = "TouchStart", II[II.TouchMove_Departed = 8] = "TouchMove_Departed", II[II.TouchEnd = 9] = "TouchEnd", II[II.TouchCancel = 10] = "TouchCancel", II
        }({}),
        uI = function(II) {
          return II[II.Mouse = 0] = "Mouse", II[II.Pen = 1] = "Pen", II[II.Touch = 2] = "Touch", II
        }({}),
        yI = function(II) {
          return II[II["2D"] = 0] = "2D", II[II.WebGL = 1] = "WebGL", II[II.WebGL2 = 2] = "WebGL2", II
        }({}),
        TI = function(II) {
          return II[II.Play = 0] = "Play", II[II.Pause = 1] = "Pause", II[II.Seeked = 2] = "Seeked", II[II.VolumeChange = 3] = "VolumeChange", II[II.RateChange = 4] = "RateChange", II
        }({}),
        HI = function(II) {
          return II[II.Document = 0] = "Document", II[II.DocumentType = 1] = "DocumentType", II[II.Element = 2] = "Element", II[II.Text = 3] = "Text", II[II.CDATA = 4] = "CDATA", II[II.Comment = 5] = "Comment", II
        }({});

      function vI(II, LI) {
        return -1 !== II.indexOf(LI)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var cI = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${cI.source}`, "i"), new RegExp(cI.source, "gi"), "0".repeat(32), "0".repeat(16);
      var JI = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        BI = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        hI = {};

      function pI(II) {
        if (hI[II]) return hI[II];
        const LI = function(II) {
            var LI, eI;
            const AI = null === (LI = globalThis) || void 0 === LI || null === (LI = LI.Zone) || void 0 === LI || null === (eI = LI.__symbol__) || void 0 === eI ? void 0 : eI.call(LI, II);
            return AI && globalThis[AI] ? globalThis[AI] : void 0
          }(II) || globalThis[II],
          eI = LI.prototype,
          AI = II in JI ? JI[II] : void 0,
          XI = Boolean(AI && AI.every((II => {
            var LI;
            return Boolean(null === (LI = Object.getOwnPropertyDescriptor(eI, II)) || void 0 === LI || null === (LI = LI.get) || void 0 === LI ? void 0 : LI.toString().includes("[native code]"))
          }))),
          aI = II in BI ? BI[II] : void 0,
          KI = Boolean(aI && aI.every((II => {
            var LI;
            return "function" == typeof eI[II] && (null === (LI = eI[II]) || void 0 === LI ? void 0 : LI.toString().includes("[native code]"))
          })));
        if (XI && KI) return hI[II] = LI.prototype, LI.prototype;
        const SI = document.createElement("iframe");
        SI.style.display = "none";
        let fI = !1;
        try {
          document.body.appendChild(SI);
          const AI = SI.contentWindow;
          if (!AI) return LI.prototype;
          const XI = AI[II].prototype;
          return XI ? (vI(GI = navigator.userAgent, "AppleWebKit") && !vI(GI, "Chrome") && (SI.classList.add("rr-block", "ph-no-capture"), SI.setAttribute("__rrwebUntaintedPrototype", II), fI = !0), hI[II] = XI) : eI
        } catch (II) {
          return eI
        } finally {
          !fI && SI.parentNode && document.body.removeChild(SI)
        }
        var GI
      }
      var zI = Object.create(null);

      function dI(II, LI, eI) {
        var AI;
        const XI = zI[II],
          aI = XI[eI];
        if (aI) return aI.call(LI);
        const KI = pI(II),
          SI = null === (AI = Object.getOwnPropertyDescriptor(KI, eI)) || void 0 === AI ? void 0 : AI.get;
        return SI ? (XI[eI] = SI, SI.call(LI)) : LI[eI]
      }
      zI.Node = Object.create(null), zI.ShadowRoot = Object.create(null), zI.MutationObserver = Object.create(null), zI.Element = Object.create(null);
      var CI, wI = {};

      function mI(II, LI, eI) {
        const AI = `${II}.${String(eI)}`;
        if (wI[AI]) return wI[AI].bind(LI);
        const XI = pI(II)[eI];
        return "function" != typeof XI ? LI[eI] : (wI[AI] = XI, XI.bind(LI))
      }

      function UI() {
        return pI("MutationObserver").constructor
      }

      function sI(II, LI, eI) {
        try {
          if (!(LI in II)) return () => {};
          const AI = II[LI],
            XI = {
              next: AI
            },
            aI = eI((function() {
              for (var II = arguments.length, LI = new Array(II), eI = 0; eI < II; eI++) LI[eI] = arguments[eI];
              return XI.next.apply(this, LI)
            }));
          return "function" == typeof aI && (aI.prototype = aI.prototype || {}, Object.defineProperties(aI, {
            __rrweb_original__: {
              enumerable: !1,
              value: AI
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: XI
            }
          })), II[LI] = aI, () => {
            if (II[LI] === aI) return void(II[LI] = XI.next);
            const eI = II => {
              var LI;
              return "function" == typeof II ? null !== (LI = II.__rrweb_layer__) && void 0 !== LI ? LI : II.__posthog_layer__ : void 0
            };
            let AI = II[LI],
              KI = eI(AI);
            for (; KI;) {
              if (KI.next === aI) return void(KI.next = XI.next);
              AI = KI.next, KI = eI(AI)
            }
          }
        } catch (II) {
          return () => {}
        }
      }
      var WI = {
        childNodes: II => dI("Node", II, "childNodes"),
        parentNode: II => dI("Node", II, "parentNode"),
        parentElement: II => dI("Node", II, "parentElement"),
        textContent: II => dI("Node", II, "textContent"),
        isConnected(II) {
          if (void 0 === CI) {
            var LI;
            const II = null === (LI = Object.getOwnPropertyDescriptor(pI("Node"), "isConnected")) || void 0 === LI ? void 0 : LI.get;
            CI = (null == II ? void 0 : II.toString().includes("[native code]")) ? II : null
          }
          return null == CI ? void 0 : CI.call(II)
        },
        contains: (II, LI) => mI("Node", II, "contains")(LI),
        getRootNode: II => mI("Node", II, "getRootNode")(),
        host: II => II && "host" in II ? dI("ShadowRoot", II, "host") : null,
        styleSheets: II => II.styleSheets,
        shadowRoot: II => II && "shadowRoot" in II ? dI("Element", II, "shadowRoot") : null,
        querySelector: (II, LI) => mI("Element", II, "querySelector")(LI),
        querySelectorAll: (II, LI) => mI("Element", II, "querySelectorAll")(LI),
        mutationObserver: UI,
        patch: sI
      };

      function FI() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (II) {}
        return Date.now()
      }
      var lI = 0,
        nI = 0;

      function DI() {
        lI += 1
      }

      function OI() {
        return lI
      }

      function MI(II, LI) {
        return (LI !== lI || II > 6e4) && (nI += 1, !0)
      }
      var NI = 0,
        ZI = 0,
        jI = 0,
        QI = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        iI = null,
        VI = null,
        EI = [],
        xI = 0,
        YI = 0,
        rI = {
          slowestBatchMs: 0
        },
        RI = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function qI(II) {
        var LI;
        (NI += 1) > 1 || (QI = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, EI = [], xI = 0, VI = (LI = II) && LI > 0 ? LI : null, ZI = FI(), jI = lI)
      }

      function tI() {
        return 0 === NI ? iI || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (NI -= 1) > 0 ? QI : (QI.durationMs = FI() - ZI, QI.deferredStylesheetCount = xI, RI.deferredCount += xI, VI = null, MI(QI.durationMs, jI) ? QI : iI = QI)
      }

      function gI(II, LI, eI) {
        let AI = II.length;
        if (eI >= 32) return AI;
        for (let XI = 0; II.length > XI; XI++) {
          const aI = II[XI];
          try {
            const II = aI.cssRules;
            if (II && II.length) AI += gI(II, LI, eI + 1);
            else if (LI && aI.styleSheet) {
              const II = aI.styleSheet;
              if (!LI.has(II)) {
                LI.add(II);
                const XI = II.rules || II.cssRules;
                XI && (AI += gI(XI, LI, eI + 1))
              }
            }
          } catch (II) {}
        }
        return AI
      }

      function PI(II) {
        if (0 === NI) return;
        const LI = gI(II, null, 0);
        QI.cssRuleCount += LI, YI > 0 && (QI.nonDeferrableCssRuleCount += LI)
      }

      function bI(II) {
        YI += 1;
        try {
          return II()
        } finally {
          YI -= 1
        }
      }

      function kI(II) {
        NI > 0 && (QI.stylesheetMs += II)
      }

      function oI(II) {
        if (0 === NI || null === VI) return !1;
        const LI = QI.cssRuleCount - QI.nonDeferrableCssRuleCount;
        return LI >= VI || LI + function(II) {
          try {
            const LI = II && (II.rules || II.cssRules);
            if (!LI) return 0;
            const eI = new WeakSet;
            return eI.add(II), gI(LI, eI, 0)
          } catch (II) {
            return 0
          }
        }(II) > VI
      }

      function IL() {
        const II = EI;
        return EI = [], II
      }

      function LL() {
        RI.failedCount += 1
      }

      function eL(II) {
        II > 0 && (RI.abandonedCount += II)
      }

      function AL(II) {
        return AL = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
          return typeof II
        } : function(II) {
          return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
        }, AL(II)
      }

      function XL(II, LI, eI) {
        return (LI = function(II) {
          var LI = function(II) {
            if ("object" != AL(II) || !II) return II;
            var LI = II[Symbol.toPrimitive];
            if (void 0 !== LI) {
              var eI = LI.call(II, "string");
              if ("object" != AL(eI)) return eI;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(II)
          }(II);
          return "symbol" == AL(LI) ? LI : LI + ""
        }(LI)) in II ? Object.defineProperty(II, LI, {
          value: eI,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : II[LI] = eI, II
      }

      function aL(II) {
        return II.nodeType === II.ELEMENT_NODE
      }

      function KL(II) {
        const LI = II && "host" in II && "mode" in II && WI.host(II) || null;
        return Boolean(LI && "shadowRoot" in LI && WI.shadowRoot(LI) === II)
      }

      function SL(II) {
        return "[object ShadowRoot]" === {}.toString.call(II)
      }

      function fL(II) {
        return II.includes(" background-clip: text;") && !II.includes(" -webkit-background-clip: text;") && (II = II.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), II
      }

      function GL(II) {
        const {
          cssText: LI
        } = II;
        if (3 > LI.split('"').length) return LI;
        const eI = ["@import", `url(${JSON.stringify(II.href)})`];
        return "" === II.layerName ? eI.push("layer") : II.layerName && eI.push(`layer(${II.layerName})`), II.supportsText && eI.push(`supports(${II.supportsText})`), II.media.length && eI.push(II.media.mediaText), eI.join(" ") + ";"
      }
      var uL = 0;

      function yL(II) {
        const LI = 0 === uL,
          eI = LI ? FI() : 0;
        uL += 1;
        try {
          const LI = II.rules || II.cssRules;
          if (!LI) return null;
          PI(LI);
          let eI = II.href;
          return !eI && II.ownerNode && (eI = II.ownerNode.baseURI), fL(Array.from(LI, (II => TL(II, eI))).join(""))
        } catch (II) {
          return null
        } finally {
          uL -= 1, LI && kI(FI() - eI)
        }
      }

      function TL(II, LI) {
        if (vL(II)) {
          let LI;
          try {
            LI = yL(II.styleSheet) || GL(II)
          } catch (eI) {
            LI = II.cssText
          }
          try {
            var eI;
            if (LI && (null === (eI = II.styleSheet) || void 0 === eI ? void 0 : eI.href)) return lL(LI, II.styleSheet.href)
          } catch (II) {}
          return LI
        } {
          let eI = II.cssText;
          return cL(II) && II.selectorText.includes(":") && (eI = HL(eI)), LI ? lL(eI, LI) : eI
        }
      }

      function HL(II) {
        return II.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function vL(II) {
        return "styleSheet" in II
      }

      function cL(II) {
        return "selectorText" in II
      }
      var JL = /^-?[A-Za-z_][\w-]*$/,
        BL = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
      var hL = class {
        constructor() {
          XL(this, "idNodeMap", new Map), XL(this, "nodeMetaMap", new WeakMap)
        }
        getId(II) {
          var LI, eI;
          return II && null !== (LI = null === (eI = this.getMeta(II)) || void 0 === eI ? void 0 : eI.id) && void 0 !== LI ? LI : -1
        }
        wZ(II) {
          return this.idNodeMap.get(II) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(II) {
          return this.nodeMetaMap.get(II) || null
        }
        removeNodeFromMap(II) {
          const LI = this.getId(II);
          if (this.idNodeMap.delete(LI), II.childNodes && II.childNodes.forEach((II => this.removeNodeFromMap(II))), aL(II)) {
            const LI = WI.shadowRoot(II);
            LI && this.removeNodeFromMap(LI), "IFRAME" === II.nodeName && II.contentDocument && this.removeNodeFromMap(II.contentDocument)
          }
        }
        has(II) {
          return this.idNodeMap.has(II)
        }
        hasNode(II) {
          return this.nodeMetaMap.has(II)
        }
        add(II, LI) {
          this.idNodeMap.set(LI.id, II), this.nodeMetaMap.set(II, LI)
        }
        replace(II, LI) {
          const eI = this.wZ(II);
          if (eI) {
            const II = this.nodeMetaMap.get(eI);
            II && this.nodeMetaMap.set(LI, II)
          }
          this.idNodeMap.set(II, LI)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function pL(II) {
        let {
          element: LI,
          maskInputOptions: eI,
          tagName: AI,
          type: XI,
          value: aI,
          maskInputFn: KI
        } = II, SI = aI || "";
        const fI = XI && zL(XI);
        return (eI[AI.toLowerCase()] || fI && eI[fI]) && (SI = KI ? KI(SI, LI) : "*".repeat(SI.length)), SI
      }

      function zL(II) {
        return II.toLowerCase()
      }
      var dL = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function CL(II) {
        let {
          element: LI,
          name: eI,
          value: AI,
          maskAllElementAttributes: XI,
          maskAttributeFn: aI,
          isGenerated: KI = !1
        } = II;
        return AI ? XI ? KI && dL.has(zL(eI)) ? AI : "*".repeat(AI.length) : aI ? aI(eI, AI, LI) : AI : AI
      }
      var wL = "__rrweb_original__";

      function mL(II) {
        try {
          const LI = II.type;
          return II.hasAttribute("data-rr-is-password") ? "password" : LI ? zL(LI) : null
        } catch (II) {
          return null
        }
      }
      var UL = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        sL = /^(?:[a-z+]+:)?\/\//i,
        WL = /^www\..*/i,
        FL = /^(data:)([^,]*),(.*)/i;

      function lL(II, LI) {
        return (II || "").replace(UL, ((II, eI, AI, XI, aI, KI) => {
          const SI = AI || aI || KI,
            fI = eI || XI || "";
          if (!SI) return II;
          if (sL.test(SI) || WL.test(SI)) return `url(${fI}${SI}${fI})`;
          if (FL.test(SI)) return `url(${fI}${SI}${fI})`;
          if ("/" === SI[0]) return `url(${fI}${function(II){let LI="";return LI=II.indexOf("//")>-1?II.split("/").slice(0,3).join("/"):II.split("/")[0],LI=LI.split("?")[0],LI}(LI)+SI}${fI})`;
          const GI = LI.split("/"),
            uI = SI.split("/");
          GI.pop();
          for (const LI of uI) "." !== LI && (".." === LI ? GI.pop() : GI.push(LI));
          return `url(${fI}${GI.join("/")}${fI})`
        }))
      }
      var nL, DL, OL = new Map,
        ML = 1,
        NL = new RegExp("[^a-z0-9-_:]");

      function ZL() {
        return ML++
      }
      var jL = !1,
        QL = /^[^ \t\n\r\u000c]+/,
        iL = /^[, \t\n\r\u000c]+/,
        VL = new WeakMap;

      function EL(II, LI) {
        return LI && "" !== LI.trim() ? xL(II, LI) : LI
      }

      function xL(II, LI) {
        let eI = VL.get(II);
        if (eI || (eI = II.createElement("a"), VL.set(II, eI)), LI) {
          if (LI.startsWith("blob:") || LI.startsWith("data:")) return LI
        } else LI = "";
        return eI.setAttribute("href", LI), eI.href
      }

      function YL(II, LI) {
        return (null == LI ? void 0 : LI.maxBase64ImageLength) ? function(II, LI) {
          return LI && II.length > LI ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : II
        }(II, LI.maxBase64ImageLength) : II
      }

      function rL(II, LI, eI, AI, XI, aI) {
        if (!AI) return AI;
        if ("src" === eI || "href" === eI && ("use" !== LI || "#" !== AI[0])) {
          if ("link" === LI && XI) {
            var KI;
            const II = null === (KI = XI.sheet) || void 0 === KI ? void 0 : KI.href;
            if (II) return II
          }
          const eI = EL(II, AI);
          if (eI.startsWith("data:")) {
            if ("img" === LI && XI) {
              let II = eI;
              return ((null == aI ? void 0 : aI.type) || void 0 !== (null == aI ? void 0 : aI.quality)) && (II = function(II, LI, eI, AI) {
                if (1e5 > LI.length) return LI;
                if (!II.complete || 0 === II.naturalWidth) return LI;
                if (II.naturalWidth > 4096 || II.naturalHeight > 4096) return LI;
                const XI = OL.get(LI);
                if (XI && XI.type === eI && XI.quality === AI) return XI.result;
                try {
                  const XI = document.createElement("canvas");
                  XI.width = II.naturalWidth, XI.height = II.naturalHeight;
                  const aI = XI.getContext("2d");
                  if (!aI) return LI;
                  aI.drawImage(II, 0, 0);
                  const KI = XI.toDataURL(eI || "image/webp", null != AI ? AI : .4),
                    SI = LI.length > KI.length ? KI : LI;
                  if (OL.size >= 10) {
                    const II = OL.keys().next().value;
                    void 0 !== II && OL.delete(II)
                  }
                  return OL.set(LI, {
                    type: eI,
                    quality: AI,
                    result: SI
                  }), SI
                } catch (II) {
                  return LI
                }
              }(XI, eI, aI.type, aI.quality)), YL(II, aI)
            }
            if ("image" === LI) return YL(eI, aI)
          }
          return eI
        }
        if ("xlink:href" === eI && "#" !== AI[0]) {
          const eI = EL(II, AI);
          return "image" === LI && eI.startsWith("data:") ? YL(eI, aI) : eI
        }
        return "background" !== eI || "table" !== LI && "td" !== LI && "th" !== LI ? "srcset" === eI ? function(II, LI) {
          if ("" === LI.trim()) return LI;
          let eI = 0;

          function AI(II) {
            let AI;
            const XI = II.exec(LI.substring(eI));
            return XI ? (AI = XI[0], eI += AI.length, AI) : ""
          }
          const XI = [];
          for (; AI(iL), LI.length > eI;) {
            let aI = AI(QL);
            if ("," === aI.slice(-1)) aI = EL(II, aI.substring(0, aI.length - 1)), XI.push(aI);
            else {
              let AI = "";
              aI = EL(II, aI);
              let KI = !1;
              for (;;) {
                const II = LI.charAt(eI);
                if ("" === II) {
                  XI.push((aI + AI).trim());
                  break
                }
                if (KI) ")" === II && (KI = !1);
                else {
                  if ("," === II) {
                    eI += 1, XI.push((aI + AI).trim());
                    break
                  }
                  "(" === II && (KI = !0)
                }
                AI += II, eI += 1
              }
            }
          }
          return XI.join(", ")
        }(II, AI) : "style" === eI ? lL(AI, xL(II)) : "object" === LI && "data" === eI ? EL(II, AI) : AI : EL(II, AI)
      }

      function RL(II, LI, eI) {
        return ("video" === II || "audio" === II) && "autoplay" === zL(LI)
      }

      function qL(II) {
        return "string" == typeof II && zL(II).split(/\s+/).includes("stylesheet")
      }

      function tL(II, LI, eI) {
        if (!II) return !1;
        if (II.nodeType !== II.ELEMENT_NODE) return !!eI && tL(WI.parentNode(II), LI, eI);
        for (let AI = II.classList.length; AI--;)
          if (LI.test(II.classList[AI])) return !0;
        return !!eI && tL(WI.parentNode(II), LI, eI)
      }

      function gL(II, LI, eI, AI) {
        let XI;
        if (aL(II)) {
          if (XI = II, !WI.childNodes(XI).length) return !1
        } else {
          if (null === WI.parentElement(II)) return !1;
          XI = WI.parentElement(II)
        }
        try {
          if ("string" == typeof LI) {
            if (AI) {
              if (XI.closest(`.${LI}`)) return !0
            } else if (XI.classList.contains(LI)) return !0
          } else if (tL(XI, LI, AI)) return !0;
          if (eI)
            if (AI) {
              if (XI.closest(eI)) return !0
            } else if (XI.matches(eI)) return !0
        } catch (II) {}
        return !1
      }

      function PL(II, LI, eI) {
        const AI = II.removeEventListener;
        "function" == typeof AI && AI.call(II, LI, eI)
      }
      var bL = new Map;

      function kL(II, LI) {
        return Array.from(II.styleSheets).find((II => II.href === LI))
      }

      function oL(II) {
        return null == II ? "" : II.toLowerCase()
      }
      var Ie = !1,
        Le = !1;

      function ee(II, LI) {
        const {
          doc: eI,
          mirror: AI,
          blockClass: XI,
          blockSelector: aI,
          maskTextClass: KI,
          maskTextSelector: SI,
          skipChild: fI = !1,
          inlineStylesheet: GI = !0,
          maskInputOptions: uI = {},
          maskTextFn: yI,
          maskInputFn: TI,
          maskAllElementAttributes: vI = !1,
          maskAttributeFn: cI,
          slimDOMOptions: JI,
          dataURLOptions: BI = {},
          inlineImages: hI = !1,
          recordCanvas: pI = !1,
          canvasMaskingConfigured: zI,
          onSerialize: dI,
          onIframeLoad: CI,
          iframeLoadTimeout: wI = 5e3,
          onIframeListenerRegistered: mI,
          onStylesheetLoad: UI,
          stylesheetLoadTimeout: sI = 5e3,
          keepIframeSrcFn: FI = () => !1,
          newlyAddedElement: lI = !1,
          depth: nI = 0,
          maxDepth: DI = 50
        } = LI;
        let {
          needsMask: OI
        } = LI, {
          preserveWhiteSpace: MI = !0
        } = LI;
        if (nI >= DI) return Le = !0, Ie || (Ie = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${DI}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        OI || (OI = gL(II, KI, SI, void 0 === OI)), NI > 0 && (QI.nodeCount += 1);
        const ZI = function(II, LI) {
          const {
            doc: eI,
            mirror: AI,
            blockClass: XI,
            blockSelector: aI,
            needsMask: KI,
            inlineStylesheet: SI,
            maskInputOptions: fI = {},
            maskTextFn: GI,
            maskInputFn: uI,
            maskAllElementAttributes: yI = !1,
            maskAttributeFn: TI,
            dataURLOptions: vI = {},
            inlineImages: cI,
            recordCanvas: JI,
            canvasMaskingConfigured: BI,
            keepIframeSrcFn: hI,
            newlyAddedElement: pI = !1
          } = LI, zI = function(II, LI) {
            if (!LI.hasNode(II)) return;
            const eI = LI.getId(II);
            return 1 === eI ? void 0 : eI
          }(eI, AI);
          switch (II.nodeType) {
            case II.DOCUMENT_NODE:
              return "CSS1Compat" !== II.compatMode ? {
                type: HI.Document,
                childNodes: [],
                compatMode: II.compatMode
              } : {
                type: HI.Document,
                childNodes: []
              };
            case II.DOCUMENT_TYPE_NODE:
              return {
                type: HI.DocumentType, name: II.name, publicId: II.publicId, systemId: II.systemId, rootId: zI
              };
            case II.ELEMENT_NODE:
              return function(II, LI) {
                const {
                  doc: eI,
                  blockClass: AI,
                  blockSelector: XI,
                  inlineStylesheet: aI,
                  maskInputOptions: KI = {},
                  maskInputFn: SI,
                  maskAllElementAttributes: fI = !1,
                  maskAttributeFn: GI,
                  dataURLOptions: uI = {},
                  inlineImages: yI,
                  recordCanvas: TI,
                  canvasMaskingConfigured: vI,
                  keepIframeSrcFn: cI,
                  newlyAddedElement: JI = !1,
                  rootId: BI
                } = LI, hI = function(II, LI, eI) {
                  try {
                    if ("string" == typeof LI) {
                      if (II.classList.contains(LI)) return !0
                    } else
                      for (let eI = II.classList.length; eI--;)
                        if (LI.test(II.classList[eI])) return !0;
                    if (eI) return II.matches(eI)
                  } catch (II) {}
                  return !1
                }(II, AI, XI), pI = function(II) {
                  if (II instanceof HTMLFormElement) return "form";
                  const LI = zL(II.tagName);
                  return NL.test(LI) ? "div" : LI
                }(II), zI = new Set;
                let dI = {};
                const CI = II.attributes.length;
                for (let HI = 0; CI > HI; HI++) {
                  const LI = II.attributes[HI];
                  RL(pI, LI.name) || (dI[LI.name] = rL(eI, pI, zL(LI.name), LI.value, II, uI))
                }
                if ("link" === pI && aI && !hI && qL(dI.rel)) {
                  let LI = II.sheet;
                  if (!LI) {
                    const AI = function(II) {
                      return II.href
                    }(II);
                    AI && (LI = kL(eI, AI), !LI && AI.includes(".css")) && (LI = kL(eI, window.location.origin + "/" + AI.replace(window.location.href, "")))
                  }
                  let AI = null;
                  LI && (oI(LI) ? NI > 0 && (EI.push(II), xI += 1) : AI = yL(LI)), AI && (delete dI.rel, delete dI.href, dI._cssText = AI)
                }
                var wI;
                if ("style" === pI && II.sheet && !(II.innerText || WI.textContent(II) || "").trim().length) {
                  const LI = bI((() => yL(II.sheet)));
                  LI && (dI._cssText = LI)
                }
                if ("input" === pI || "textarea" === pI || "select" === pI) {
                  const LI = II.value,
                    eI = II.checked;
                  "radio" !== dI.type && "checkbox" !== dI.type && "submit" !== dI.type && "button" !== dI.type && LI ? dI.value = pL({
                    element: II,
                    type: mL(II),
                    tagName: pI,
                    value: LI,
                    maskInputOptions: KI,
                    maskInputFn: SI
                  }) : eI && (dI.checked = eI)
                }
                if ("option" === pI && (II.selected && !KI.select ? dI.selected = !0 : delete dI.selected), "dialog" === pI && II.open) {
                  try {
                    dI.rr_open_mode = II.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (II) {
                    dI.rr_open_mode = "modal", dI.ph_rr_could_not_detect_modal = !0
                  }
                  zI.add("rr_open_mode")
                }
                if ("canvas" === pI && TI && !(null == vI ? void 0 : vI())) try {
                  if ("2d" === II.__context)(function(II) {
                    const LI = II.getContext("2d");
                    if (!LI) return !0;
                    for (let eI = 0; II.width > eI; eI += 50)
                      for (let AI = 0; II.height > AI; AI += 50) {
                        const XI = LI.getImageData,
                          aI = wL in XI ? XI[wL] : XI;
                        let KI;
                        try {
                          KI = aI.call(LI, eI, AI, Math.min(50, II.width - eI), Math.min(50, II.height - AI))
                        } catch (II) {
                          return !1
                        }
                        if (new Uint32Array(KI.data.buffer).some((II => 0 !== II))) return !1
                      }
                    return !0
                  })(II) || (dI.rr_dataURL = II.toDataURL(uI.type, uI.quality));
                  else if (!("__context" in II)) {
                    const LI = II.toDataURL(uI.type, uI.quality),
                      AI = eI.createElement("canvas");
                    AI.width = II.width, AI.height = II.height, LI !== AI.toDataURL(uI.type, uI.quality) && (dI.rr_dataURL = LI)
                  }
                } catch (II) {
                  "SecurityError" === (null == (wI = II) ? void 0 : wI.name) ? jL || (jL = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", wI)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", wI)
                }
                let mI, UI = !1;
                if ("img" === pI && yI) {
                  nL || (nL = eI.createElement("canvas"), DL = nL.getContext("2d"));
                  const LI = II,
                    AI = LI.currentSrc || LI.getAttribute("src") || "<unknown-src>",
                    XI = LI.crossOrigin,
                    aI = (LI, eI) => UI ? CL({
                      element: II,
                      name: LI,
                      value: eI,
                      maskAllElementAttributes: fI,
                      maskAttributeFn: GI
                    }) : eI,
                    KI = () => {
                      PL(LI, "load", KI);
                      try {
                        nL.width = LI.naturalWidth, nL.height = LI.naturalHeight, DL.drawImage(LI, 0, 0);
                        const II = nL.toDataURL(uI.type, uI.quality);
                        dI.rr_dataURL = aI("rr_dataURL", II)
                      } catch (II) {
                        if ("anonymous" !== LI.crossOrigin) return LI.crossOrigin = "anonymous", void(LI.complete && 0 !== LI.naturalWidth ? KI() : LI.addEventListener("load", KI));
                        console.warn(`Cannot inline img src=${AI}! Error: ${II}`)
                      }
                      "anonymous" === LI.crossOrigin && (XI ? dI.crossOrigin = aI("crossOrigin", XI) : LI.removeAttribute("crossorigin"))
                    };
                  LI.complete && 0 !== LI.naturalWidth ? KI() : LI.addEventListener("load", KI)
                }
                if ("audio" === pI || "video" === pI) {
                  const LI = dI;
                  LI.rr_mediaState = II.paused ? "paused" : "played", zI.add("rr_mediaState"), LI.rr_mediaCurrentTime = II.currentTime, LI.rr_mediaPlaybackRate = II.playbackRate, LI.rr_mediaMuted = II.muted, LI.rr_mediaLoop = II.loop, LI.rr_mediaVolume = II.volume
                }
                if (JI || (II.scrollLeft && (dI.rr_scrollLeft = II.scrollLeft), II.scrollTop && (dI.rr_scrollTop = II.scrollTop)), hI) {
                  var sI, FI, lI;
                  const {
                    width: LI,
                    height: AI,
                    left: XI,
                    top: aI
                  } = II.getBoundingClientRect(), KI = null === (sI = eI.defaultView) || void 0 === sI ? void 0 : sI.getComputedStyle(II);
                  dI = {
                    class: dI.class,
                    rr_width: `${LI}px`,
                    rr_height: `${AI}px`,
                    rr_left: `${Math.floor(XI+((null===(FI=eI.defaultView)||void 0===FI?void 0:FI.scrollX)||0))}px`,
                    rr_top: `${Math.floor(aI+((null===(lI=eI.defaultView)||void 0===lI?void 0:lI.scrollY)||0))}px`
                  }, zI.add("rr_width"), zI.add("rr_height"), zI.add("rr_left"), zI.add("rr_top"), KI && (dI.rr_position = KI.position || "static", zI.add("rr_position"), KI.transform && "none" !== KI.transform && (dI.rr_transform = KI.transform, zI.add("rr_transform")), KI.display && KI.display.startsWith("inline") && (dI.rr_display = KI.display, zI.add("rr_display")))
                }
                if ("iframe" !== pI || cI(dI.src) || (II.contentDocument || (dI.rr_src = dI.src), delete dI.src), fI || GI)
                  for (const [HI, WI] of Object.entries(dI)) "string" != typeof WI && null !== WI || (dI[HI] = CL({
                    element: II,
                    name: HI,
                    value: WI,
                    maskAllElementAttributes: fI,
                    maskAttributeFn: GI,
                    isGenerated: zI.has(HI)
                  }));
                UI = !0;
                try {
                  customElements.get(pI) && (mI = !0)
                } catch (II) {}
                return {
                  type: HI.Element,
                  tagName: pI,
                  attributes: dI,
                  childNodes: [],
                  isSVG: (nI = II, Boolean("svg" === nI.tagName || nI.ownerSVGElement) || void 0),
                  needBlock: hI,
                  rootId: BI,
                  isCustom: mI
                };
                var nI
              }(II, {
                doc: eI,
                blockClass: XI,
                blockSelector: aI,
                inlineStylesheet: SI,
                maskInputOptions: fI,
                maskInputFn: uI,
                maskAllElementAttributes: yI,
                maskAttributeFn: TI,
                dataURLOptions: vI,
                inlineImages: cI,
                recordCanvas: JI,
                canvasMaskingConfigured: BI,
                keepIframeSrcFn: hI,
                newlyAddedElement: pI,
                rootId: zI
              });
            case II.TEXT_NODE:
              return function(II, LI) {
                const {
                  needsMask: eI,
                  maskTextFn: AI,
                  rootId: XI
                } = LI, aI = WI.parentNode(II), KI = aI && aI.tagName;
                let SI = WI.textContent(II);
                const fI = "STYLE" === KI || void 0,
                  GI = "SCRIPT" === KI || void 0;
                if (fI && SI) {
                  try {
                    var uI;
                    if (II.nextSibling || II.previousSibling);
                    else if (oI(aI.sheet));
                    else if (null === (uI = aI.sheet) || void 0 === uI ? void 0 : uI.cssRules) {
                      const II = yL(aI.sheet);
                      II && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(II) && (SI = II)
                    }
                  } catch (LI) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${LI}`, II)
                  }
                  SI = lL(SI, xL(LI.doc))
                }
                return GI && (SI = "SCRIPT_PLACEHOLDER"), !fI && !GI && SI && eI && (SI = AI ? AI(SI, WI.parentElement(II)) : SI.replace(/[\S]/g, "*")), {
                  type: HI.Text,
                  textContent: SI || "",
                  isStyle: fI,
                  rootId: XI
                }
              }(II, {
                doc: eI,
                needsMask: KI,
                maskTextFn: GI,
                rootId: zI
              });
            case II.CDATA_SECTION_NODE:
              return {
                type: HI.CDATA, textContent: "", rootId: zI
              };
            case II.COMMENT_NODE:
              return {
                type: HI.Comment, textContent: WI.textContent(II) || "", rootId: zI
              };
            default:
              return !1
          }
        }(II, {
          doc: eI,
          mirror: AI,
          blockClass: XI,
          blockSelector: aI,
          needsMask: OI,
          inlineStylesheet: GI,
          maskInputOptions: uI,
          maskTextFn: yI,
          maskInputFn: TI,
          maskAllElementAttributes: vI,
          maskAttributeFn: cI,
          dataURLOptions: BI,
          inlineImages: hI,
          recordCanvas: pI,
          canvasMaskingConfigured: zI,
          keepIframeSrcFn: FI,
          newlyAddedElement: lI
        });
        if (!ZI) return console.warn(II, "not serialized"), null;
        let jI;
        jI = AI.hasNode(II) ? AI.getId(II) : function(II, LI) {
          if (LI.comment && II.type === HI.Comment) return !0;
          if (II.type === HI.Element) {
            if (LI.script && ("script" === II.tagName || "link" === II.tagName && ("preload" === II.attributes.rel && "script" === II.attributes.as || "modulepreload" === II.attributes.rel) || "link" === II.tagName && "prefetch" === II.attributes.rel && "string" == typeof II.attributes.href && "js" === function(II) {
                var LI;
                let eI;
                try {
                  eI = new URL(II, window.location.href)
                } catch (II) {
                  return null
                }
                const AI = eI.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (LI = null == AI ? void 0 : AI[1]) && void 0 !== LI ? LI : null
              }(II.attributes.href))) return !0;
            if (LI.headFavicon && ("link" === II.tagName && "shortcut icon" === II.attributes.rel || "meta" === II.tagName && (oL(II.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === oL(II.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(oL(II.attributes.rel))))) return !0;
            if ("meta" === II.tagName) {
              if (LI.headMetaDescKeywords && oL(II.attributes.name).match(/^description|keywords$/)) return !0;
              if (LI.headMetaSocial && (oL(II.attributes.property).match(/^(og|twitter|fb):/) || oL(II.attributes.name).match(/^(og|twitter):/) || "pinterest" === oL(II.attributes.name))) return !0;
              if (LI.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(oL(II.attributes.name))) return !0;
              if (LI.headMetaHttpEquiv && void 0 !== II.attributes["http-equiv"]) return !0;
              if (LI.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(oL(II.attributes.name)) || oL(II.attributes.property).match(/^article:/) || oL(II.attributes.property).match(/^product:/))) return !0;
              if (LI.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(oL(II.attributes.name))) return !0
            }
          }
          return !1
        }(ZI, JI) || !MI && ZI.type === HI.Text && !ZI.isStyle && !ZI.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : ZL();
        const iI = Object.assign(ZI, {
          id: jI
        });
        if (AI.add(II, iI), -2 === jI) return null;
        dI && dI(II);
        let VI = !fI;
        if (iI.type === HI.Element) {
          VI = VI && !iI.needBlock, delete iI.needBlock;
          const LI = WI.shadowRoot(II);
          LI && SL(LI) && (iI.isShadowHost = !0)
        }
        if ((iI.type === HI.Document || iI.type === HI.Element) && VI) {
          JI.headWhitespace && iI.type === HI.Element && "head" === iI.tagName && (MI = !1);
          const LI = {
            doc: eI,
            mirror: AI,
            blockClass: XI,
            blockSelector: aI,
            needsMask: OI,
            maskTextClass: KI,
            maskTextSelector: SI,
            skipChild: fI,
            inlineStylesheet: GI,
            maskInputOptions: uI,
            maskTextFn: yI,
            maskInputFn: TI,
            maskAllElementAttributes: vI,
            maskAttributeFn: cI,
            slimDOMOptions: JI,
            dataURLOptions: BI,
            inlineImages: hI,
            recordCanvas: pI,
            canvasMaskingConfigured: zI,
            preserveWhiteSpace: MI,
            onSerialize: dI,
            onIframeLoad: CI,
            iframeLoadTimeout: wI,
            onIframeListenerRegistered: mI,
            onStylesheetLoad: UI,
            stylesheetLoadTimeout: sI,
            keepIframeSrcFn: FI,
            depth: nI + 1,
            maxDepth: DI
          };
          if (iI.type === HI.Element && "textarea" === iI.tagName && void 0 !== iI.attributes.value);
          else
            for (const eI of Array.from(WI.childNodes(II))) {
              const II = ee(eI, LI);
              II && iI.childNodes.push(II)
            }
          let lI = null;
          if (aL(II) && (lI = WI.shadowRoot(II)))
            for (const II of Array.from(WI.childNodes(lI))) {
              const eI = ee(II, LI);
              eI && (SL(lI) && (eI.isShadow = !0), iI.childNodes.push(eI))
            }
        }
        const YI = WI.parentNode(II);
        if (YI && KL(YI) && SL(YI) && (iI.isShadow = !0), iI.type === HI.Element && "iframe" === iI.tagName) {
          const LI = function(II, LI, eI) {
            const AI = () => {},
              XI = II.contentWindow;
            if (!XI) return AI;
            let aI;
            try {
              aI = XI.document.readyState
            } catch (II) {
              return AI
            }
            const KI = () => LI();
            if ("complete" !== aI) {
              let AI = !1,
                XI = null;
              const aI = () => {
                  AI || (AI = !0, null !== XI && (clearTimeout(XI), XI = null), PL(II, "load", SI), II.addEventListener("load", KI), LI())
                },
                SI = () => aI();
              return XI = setTimeout(aI, eI), II.addEventListener("load", SI), () => {
                null !== XI && (clearTimeout(XI), XI = null), AI ? PL(II, "load", KI) : (AI = !0, PL(II, "load", SI))
              }
            }
            const SI = "about:blank";
            let fI;
            try {
              fI = XI.location.href
            } catch (II) {
              return AI
            }
            if (fI !== SI || II.src === SI || "" === II.src) {
              const eI = setTimeout(LI, 0);
              return II.addEventListener("load", KI), () => {
                clearTimeout(eI), PL(II, "load", KI)
              }
            }
            return II.addEventListener("load", KI), () => {
              PL(II, "load", KI)
            }
          }(II, (() => {
            const LI = II.contentDocument;
            if (LI && CI) {
              const eI = ee(LI, {
                doc: LI,
                mirror: AI,
                blockClass: XI,
                blockSelector: aI,
                needsMask: OI,
                maskTextClass: KI,
                maskTextSelector: SI,
                skipChild: !1,
                inlineStylesheet: GI,
                maskInputOptions: uI,
                maskTextFn: yI,
                maskInputFn: TI,
                maskAllElementAttributes: vI,
                maskAttributeFn: cI,
                slimDOMOptions: JI,
                dataURLOptions: BI,
                inlineImages: hI,
                recordCanvas: pI,
                canvasMaskingConfigured: zI,
                preserveWhiteSpace: MI,
                onSerialize: dI,
                onIframeLoad: CI,
                iframeLoadTimeout: wI,
                onIframeListenerRegistered: mI,
                onStylesheetLoad: UI,
                stylesheetLoadTimeout: sI,
                keepIframeSrcFn: FI,
                depth: nI + 1,
                maxDepth: DI
              });
              eI && CI(II, eI)
            }
          }), wI);
          null == mI || mI(II, LI)
        }
        return iI.type === HI.Element && "link" === iI.tagName && qL(iI.attributes.rel) && function(LI, fI, HI) {
          if (bL.has(LI)) return;
          let mI;
          try {
            mI = LI.sheet
          } catch (II) {
            return
          }
          if (mI) return;
          const WI = new AbortController;
          let lI = !1;
          const NI = () => {
              if (!lI) {
                lI = !0;
                try {
                  (() => {
                    if (UI) {
                      const LI = ee(II, {
                        doc: eI,
                        mirror: AI,
                        blockClass: XI,
                        blockSelector: aI,
                        needsMask: OI,
                        maskTextClass: KI,
                        maskTextSelector: SI,
                        skipChild: !1,
                        inlineStylesheet: GI,
                        maskInputOptions: uI,
                        maskTextFn: yI,
                        maskInputFn: TI,
                        maskAllElementAttributes: vI,
                        maskAttributeFn: cI,
                        slimDOMOptions: JI,
                        dataURLOptions: BI,
                        inlineImages: hI,
                        recordCanvas: pI,
                        canvasMaskingConfigured: zI,
                        preserveWhiteSpace: MI,
                        onSerialize: dI,
                        onIframeLoad: CI,
                        iframeLoadTimeout: wI,
                        onStylesheetLoad: UI,
                        stylesheetLoadTimeout: sI,
                        keepIframeSrcFn: FI,
                        depth: nI,
                        maxDepth: DI
                      });
                      LI && UI(II, LI)
                    }
                  })()
                } finally {
                  bL.delete(LI), WI.abort()
                }
              }
            },
            ZI = setTimeout(NI, HI);
          WI.signal.addEventListener("abort", (() => clearTimeout(ZI)), {
            once: !0
          }), LI.addEventListener("load", NI, {
            signal: WI.signal,
            once: !0
          }), bL.set(LI, WI)
        }(II, 0, sI), iI
      }

      function Ae(II) {
        return !0 === II || "all" === II ? {
          script: !0,
          comment: !0,
          headFavicon: !0,
          headWhitespace: !0,
          headMetaSocial: !0,
          headMetaRobots: !0,
          headMetaHttpEquiv: !0,
          headMetaVerification: !0,
          headMetaAuthorship: "all" === II,
          headMetaDescKeywords: "all" === II,
          headTitleMutations: "all" === II
        } : !1 === II ? {} : II
      }
      var Xe = class II {
        constructor() {
          XL(this, "parentElement", null), XL(this, "parentNode", null), XL(this, "ownerDocument", void 0), XL(this, "firstChild", null), XL(this, "lastChild", null), XL(this, "previousSibling", null), XL(this, "nextSibling", null), XL(this, "ELEMENT_NODE", 1), XL(this, "TEXT_NODE", 3), XL(this, "nodeType", void 0), XL(this, "nodeName", void 0), XL(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const II = [];
          let LI = this.firstChild;
          for (; LI;) II.push(LI), LI = LI.nextSibling;
          return II
        }
        contains(LI) {
          if (!(LI instanceof II)) return !1;
          if (LI.ownerDocument !== this.ownerDocument) return !1;
          if (LI === this) return !0;
          for (; LI.parentNode;) {
            if (LI.parentNode === this) return !0;
            LI = LI.parentNode
          }
          return !1
        }
        appendChild(II) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(II, LI) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(II) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function ae(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const AI = {
          capture: !0,
          passive: !0
        };
        return eI.addEventListener(II, LI, AI), () => Ke(eI, II, LI, AI)
      }

      function Ke(II, LI, eI, AI) {
        Se((() => {
          const XI = II.removeEventListener;
          "function" == typeof XI && (void 0 !== AI ? XI.call(II, LI, eI, AI) : XI.call(II, LI, eI))
        }))
      }

      function Se(II) {
        try {
          II()
        } catch (II) {
          if (!(II instanceof DOMException && "SecurityError" === II.name)) throw II
        }
      }

      function fe(II) {
        II.forEach((II => {
          if ("function" == typeof II) try {
            II()
          } catch (II) {}
        }))
      }
      var Ge = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        ue = {
          map: {},
          getId: () => (console.warn(Ge), -1),
          wZ: () => (console.warn(Ge), null),
          removeNodeFromMap() {
            console.warn(Ge)
          },
          has: () => (console.warn(Ge), !1),
          reset() {
            console.warn(Ge)
          }
        };

      function ye(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          AI = null,
          XI = 0;
        return function() {
          for (var aI = arguments.length, KI = new Array(aI), SI = 0; SI < aI; SI++) KI[SI] = arguments[SI];
          const fI = Date.now();
          XI || !1 !== eI.leading || (XI = fI);
          const GI = LI - (fI - XI),
            uI = this;
          0 >= GI || GI > LI ? (AI && (clearTimeout(AI), AI = null), XI = fI, II.apply(uI, KI)) : AI || !1 === eI.trailing || (AI = setTimeout((() => {
            XI = !1 === eI.leading ? 0 : Date.now(), AI = null, II.apply(uI, KI)
          }), GI))
        }
      }

      function Te(II, LI, eI, AI) {
        let XI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const aI = XI.Object.getOwnPropertyDescriptor(II, LI),
          KI = () => Te(II, LI, aI || {}, !0);
        if (AI) return XI.Object.defineProperty(II, LI, eI), KI;
        const SI = function(II) {
          let LI = "function" == typeof II.setTimeout ? II.setTimeout : void 0;
          try {
            var eI, AI;
            const XI = null === (eI = II.Zone) || void 0 === eI || null === (AI = eI.__symbol__) || void 0 === AI ? void 0 : AI.call(eI, "setTimeout"),
              aI = XI ? II[XI] : void 0;
            "function" == typeof aI && (LI = aI)
          } catch (II) {}
          if (!LI) return () => {};
          const XI = LI;
          return LI => {
            try {
              XI.call(II, LI, 0)
            } catch (II) {}
          }
        }(XI);
        return XI.Object.defineProperty(II, LI, {
          set(II) {
            if (SI((() => {
                try {
                  eI.set.call(this, II)
                } catch (II) {}
              })), aI && aI.set) {
              if (aI.get) try {
                aI.get.call(this)
              } catch (II) {
                return
              }
              aI.set.call(this, II)
            }
          }
        }), KI
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (ue = new Proxy(ue, {
        get: (II, LI, eI) => ("map" === LI && console.warn(Ge), Reflect.get(II, LI, eI))
      }));
      var He = Date.now;

      function ve(II) {
        var LI, eI, AI, XI;
        const aI = II.document;
        return {
          left: aI.scrollingElement ? aI.scrollingElement.scrollLeft : void 0 !== II.pageXOffset ? II.pageXOffset : aI.documentElement.scrollLeft || (null == aI ? void 0 : aI.body) && (null === (LI = WI.parentElement(aI.body)) || void 0 === LI ? void 0 : LI.scrollLeft) || (null == aI || null === (eI = aI.body) || void 0 === eI ? void 0 : eI.scrollLeft) || 0,
          top: aI.scrollingElement ? aI.scrollingElement.scrollTop : void 0 !== II.pageYOffset ? II.pageYOffset : (null == aI ? void 0 : aI.documentElement.scrollTop) || (null == aI ? void 0 : aI.body) && (null === (AI = WI.parentElement(aI.body)) || void 0 === AI ? void 0 : AI.scrollTop) || (null == aI || null === (XI = aI.body) || void 0 === XI ? void 0 : XI.scrollTop) || 0
        }
      }

      function ce() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function Je() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function Be(II) {
        return II ? II.nodeType === II.ELEMENT_NODE ? II : WI.parentElement(II) : null
      }

      function he(II, LI, eI, AI) {
        if (!II) return !1;
        const XI = Be(II);
        if (!XI) return !1;
        try {
          if ("string" == typeof LI) {
            if (XI.classList.contains(LI)) return !0;
            if (AI && null !== XI.closest("." + LI)) return !0
          } else if (tL(XI, LI, AI)) return !0
        } catch (II) {}
        if (eI) {
          if (XI.matches(eI)) return !0;
          if (AI && null !== XI.closest(eI)) return !0
        }
        return !1
      }

      function pe(II, LI, eI) {
        return !("TITLE" !== II.tagName || !eI.headTitleMutations) || -2 === LI.getId(II)
      }

      function ze(II, LI) {
        if (KL(II)) return !1;
        const eI = LI.getId(II);
        if (!LI.has(eI)) return !0;
        const AI = WI.parentNode(II);
        return (!AI || AI.nodeType !== II.DOCUMENT_NODE) && (!AI || ze(AI, LI))
      }

      function de(II) {
        return Boolean(II.changedTouches)
      }

      function Ce(II, LI) {
        return Boolean("IFRAME" === II.nodeName && LI.getMeta(II))
      }

      function we(II, LI) {
        return Boolean("LINK" === II.nodeName && II.nodeType === II.ELEMENT_NODE && II.getAttribute && "stylesheet" === II.getAttribute("rel") && LI.getMeta(II))
      }

      function me(II) {
        return !!II && (II instanceof Xe && "shadowRoot" in II ? Boolean(II.shadowRoot) : Boolean(WI.shadowRoot(II)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (He = () => (new Date).getTime());
      var Ue = class {
        constructor() {
          XL(this, "id", 1), XL(this, "styleIDMap", new WeakMap), XL(this, "idStyleMap", new Map)
        }
        getId(II) {
          var LI;
          return null !== (LI = this.styleIDMap.get(II)) && void 0 !== LI ? LI : -1
        }
        has(II) {
          return this.styleIDMap.has(II)
        }
        add(II, LI) {
          if (this.has(II)) return this.getId(II);
          let eI;
          return eI = void 0 === LI ? this.id++ : LI, this.styleIDMap.set(II, eI), this.idStyleMap.set(eI, II), eI
        }
        getStyle(II) {
          return this.idStyleMap.get(II) || null
        }
        reset() {
          this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
        }
        generateId() {
          return this.id++
        }
      };

      function se(II) {
        var LI;
        let eI = null;
        return "getRootNode" in II && (null === (LI = WI.getRootNode(II)) || void 0 === LI ? void 0 : LI.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && WI.host(WI.getRootNode(II)) && (eI = WI.host(WI.getRootNode(II))), eI
      }

      function We(II) {
        const LI = II.ownerDocument;
        if (!LI) return !1;
        if (WI.contains(LI, II)) return !0;
        const eI = WI.isConnected(II);
        return "boolean" == typeof eI ? eI : function(II) {
          const LI = II.ownerDocument;
          if (!LI) return !1;
          const eI = function(II) {
            let LI, eI = II;
            for (; LI = se(eI);) eI = LI;
            return eI
          }(II);
          return WI.contains(LI, eI)
        }(II)
      }

      function Fe(II) {
        return "__ln" in II
      }
      var le, ne = class {
          constructor() {
            XL(this, "length", 0), XL(this, "head", null), XL(this, "tail", null)
          }
          get(II) {
            if (II >= this.length) throw new Error("Position outside of list range");
            let LI = this.head;
            for (let eI = 0; II > eI; eI++) LI = (null == LI ? void 0 : LI.next) || null;
            return LI
          }
          addNode(II) {
            const LI = {
              value: II,
              previous: null,
              next: null
            };
            if (II.__ln = LI, II.previousSibling && Fe(II.previousSibling)) {
              const eI = II.previousSibling.__ln.next;
              LI.next = eI, LI.previous = II.previousSibling.__ln, II.previousSibling.__ln.next = LI, eI && (eI.previous = LI)
            } else if (II.nextSibling && Fe(II.nextSibling) && II.nextSibling.__ln.previous) {
              const eI = II.nextSibling.__ln.previous;
              LI.previous = eI, LI.next = II.nextSibling.__ln, II.nextSibling.__ln.previous = LI, eI && (eI.next = LI)
            } else this.head && (this.head.previous = LI), LI.next = this.head, this.head = LI;
            null === LI.next && (this.tail = LI), this.length++
          }
          removeNode(II) {
            const LI = II.__ln;
            this.head && (LI.previous ? (LI.previous.next = LI.next, LI.next ? LI.next.previous = LI.previous : this.tail = LI.previous) : (this.head = LI.next, this.head ? this.head.previous = null : this.tail = null), II.__ln && delete II.__ln, this.length--)
          }
        },
        De = (II, LI) => `${II}@${LI}`,
        Oe = class {
          constructor() {
            XL(this, "frozen", !1), XL(this, "locked", !1), XL(this, "texts", []), XL(this, "attributes", []), XL(this, "attributeMap", new WeakMap), XL(this, "generatedAttributes", new WeakMap), XL(this, "removes", []), XL(this, "mapRemoves", new Set), XL(this, "movedMap", {}), XL(this, "addedSet", new Set), XL(this, "movedSet", new Set), XL(this, "droppedSet", new Set), XL(this, "removesSubTreeCache", new Set), XL(this, "mutationCb", void 0), XL(this, "blockClass", void 0), XL(this, "blockSelector", void 0), XL(this, "maskTextClass", void 0), XL(this, "maskTextSelector", void 0), XL(this, "inlineStylesheet", void 0), XL(this, "maskInputOptions", void 0), XL(this, "maskTextFn", void 0), XL(this, "maskInputFn", void 0), XL(this, "maskAllElementAttributes", void 0), XL(this, "maskAttributeFn", void 0), XL(this, "keepIframeSrcFn", void 0), XL(this, "recordCanvas", void 0), XL(this, "canvasMaskingConfigured", void 0), XL(this, "inlineImages", void 0), XL(this, "slimDOMOptions", void 0), XL(this, "dataURLOptions", void 0), XL(this, "doc", void 0), XL(this, "mirror", void 0), XL(this, "iframeManager", void 0), XL(this, "stylesheetManager", void 0), XL(this, "shadowDomManager", void 0), XL(this, "canvasManager", void 0), XL(this, "processedNodeManager", void 0), XL(this, "unattachedDoc", void 0), XL(this, "canvasManagerReleased", !1), XL(this, "processMutations", (II => {
              II.forEach(this.processMutation), this.emit()
            })), XL(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const II = FI(),
                LI = OI();
              try {
                this.processBufferedMutations()
              } finally {
                eI = FI() - II, AI = LI, NI > 0 || MI(eI, null != AI ? AI : lI) || eI > rI.slowestBatchMs && (rI.slowestBatchMs = eI)
              }
              var eI, AI
            })), XL(this, "processBufferedMutations", (() => {
              const II = [],
                LI = new Set,
                eI = new ne,
                AI = II => {
                  let LI = II,
                    eI = -2;
                  for (; - 2 === eI;) LI = LI && LI.nextSibling, eI = LI && this.mirror.getId(LI);
                  return eI
                };
              let XI;
              const aI = aI => {
                var KI;
                const SI = WI.parentNode(aI);
                if (!SI || !We(aI) || "TEXTAREA" === SI.tagName) return;
                if (this.isBlockedAtEmission(SI)) return;
                const fI = KL(SI) ? this.mirror.getId(se(aI)) : this.mirror.getId(SI),
                  GI = AI(aI);
                if (-1 === fI || -1 === GI) return eI.addNode(aI);
                null !== (KI = XI) && void 0 !== KI || (XI = {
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
                  onSerialize: II => {
                    Ce(II, this.mirror) && this.iframeManager.addIframe(II), we(II, this.mirror) && this.stylesheetManager.trackLinkElement(II), me(II) && !he(II, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(WI.shadowRoot(II), this.doc)
                  },
                  onIframeLoad: (II, LI) => {
                    this.iframeManager.attachIframe(II, LI), this.shadowDomManager.observeAttachShadow(II)
                  },
                  onIframeListenerRegistered: (II, LI) => {
                    this.iframeManager.registerLoadListenerDisposer(II, LI)
                  },
                  onStylesheetLoad: (II, LI) => {
                    this.stylesheetManager.attachLinkElement(II, LI)
                  }
                });
                const uI = ee(aI, XI);
                uI && (II.push({
                  parentId: fI,
                  nextId: GI,
                  node: uI
                }), LI.add(uI.id))
              };
              for (const fI of this.mapRemoves) this.mapRemoves.delete(fI), this.mirror.removeNodeFromMap(fI);
              for (const fI of this.movedSet) Ne(this.removesSubTreeCache, fI) && !this.movedSet.has(WI.parentNode(fI)) || aI(fI);
              for (const fI of this.addedSet) Ze(this.droppedSet, fI) || Ne(this.removesSubTreeCache, fI) ? Ze(this.movedSet, fI) ? aI(fI) : this.droppedSet.add(fI) : aI(fI);
              let KI = null;
              for (; eI.length;) {
                let II = null;
                if (KI) {
                  const LI = this.mirror.getId(WI.parentNode(KI.value)),
                    eI = AI(KI.value); - 1 !== LI && -1 !== eI && (II = KI)
                }
                if (!II) {
                  let LI = eI.tail;
                  for (; LI;) {
                    const eI = LI;
                    if (LI = LI.previous, eI) {
                      const LI = this.mirror.getId(WI.parentNode(eI.value));
                      if (-1 === AI(eI.value)) continue;
                      if (-1 !== LI) {
                        II = eI;
                        break
                      } {
                        const LI = WI.parentNode(eI.value);
                        if (LI && LI.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const AI = WI.host(LI);
                          if (-1 !== this.mirror.getId(AI)) {
                            II = eI;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!II) {
                  for (; eI.head;) eI.removeNode(eI.head.value);
                  break
                }
                KI = II.previous, eI.removeNode(II.value), aI(II.value)
              }
              const SI = {
                texts: this.texts.filter((II => !this.isBlockedAtEmission(II.node))).map((II => {
                  const LI = II.node,
                    eI = WI.parentNode(LI);
                  return eI && "TEXTAREA" === eI.tagName && this.genTextAreaValueMutation(eI), {
                    id: this.mirror.getId(LI),
                    value: II.value
                  }
                })).filter((II => !LI.has(II.id))).filter((II => this.mirror.has(II.id))),
                attributes: this.attributes.filter((II => !this.isBlockedAtEmission(II.node))).map((II => {
                  const {
                    attributes: LI
                  } = II;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof LI.style) {
                    const eI = JSON.stringify(II.styleDiff),
                      AI = JSON.stringify(II._unchangedStyles);
                    LI.style.length > eI.length && (eI + AI).split("var(").length === LI.style.split("var(").length && (LI.style = II.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [AI, XI] of Object.entries(LI))
                      if ("string" == typeof XI || null === XI) {
                        var eI;
                        LI[AI] = CL({
                          element: II.node,
                          name: AI,
                          value: XI,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (eI = this.generatedAttributes.get(II.node)) || void 0 === eI ? void 0 : eI.has(AI)
                        })
                      } return {
                    id: this.mirror.getId(II.node),
                    attributes: LI
                  }
                })).filter((II => !LI.has(II.id))).filter((II => this.mirror.has(II.id))),
                removes: this.removes,
                adds: II
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (SI.texts.length || SI.attributes.length || SI.removes.length || SI.adds.length) && this.mutationCb(SI)
            })), XL(this, "bufferBelongsToIframe", (II => this.doc === II.contentDocument)), XL(this, "genTextAreaValueMutation", (II => {
              let LI = this.attributeMap.get(II);
              LI || (LI = {
                node: II,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(LI), this.attributeMap.set(II, LI));
              const eI = Array.from(WI.childNodes(II), (II => WI.textContent(II) || "")).join("");
              LI.attributes.value = pL({
                element: II,
                maskInputOptions: this.maskInputOptions,
                tagName: II.tagName,
                type: mL(II),
                value: eI,
                maskInputFn: this.maskInputFn
              })
            })), XL(this, "processMutation", (II => {
              if (!pe(II.target, this.mirror, this.slimDOMOptions)) switch (II.type) {
                case "characterData": {
                  const LI = WI.textContent(II.target);
                  he(II.target, this.blockClass, this.blockSelector, !1) || LI === II.oldValue || this.texts.push({
                    value: gL(II.target, this.maskTextClass, this.maskTextSelector, !0) && LI ? this.maskTextFn ? this.maskTextFn(LI, Be(II.target)) : LI.replace(/[\S]/g, "*") : LI,
                    node: II.target
                  });
                  break
                }
                case "attributes": {
                  var LI;
                  const AI = II.target,
                    XI = zL(AI.tagName),
                    aI = II.attributeName,
                    KI = null !== (LI = II.attributeNamespace) && void 0 !== LI ? LI : null;
                  let SI = function(II, LI, eI) {
                      if (!eI) return LI;
                      const AI = II.getAttributeNodeNS(eI, LI);
                      if (AI) return AI.name;
                      if ("http://www.w3.org/1999/xlink" === eI) return `xlink:${LI}`;
                      if ("http://www.w3.org/XML/1998/namespace" === eI) return `xml:${LI}`;
                      if ("http://www.w3.org/2000/xmlns/" === eI) return "xmlns" === LI ? LI : `xmlns:${LI}`;
                      const XI = II.lookupPrefix(eI);
                      return XI ? `${XI}:${LI}` : LI
                    }(AI, aI, KI),
                    fI = KI ? AI.getAttributeNS(KI, aI) : II.target.getAttribute(aI);
                  if ("value" === SI) {
                    const II = AI,
                      LI = mL(II);
                    fI = pL({
                      element: II,
                      maskInputOptions: this.maskInputOptions,
                      tagName: AI.tagName,
                      type: LI,
                      value: fI,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (he(II.target, this.blockClass, this.blockSelector, !1) || fI === II.oldValue) return;
                  let GI = this.attributeMap.get(II.target);
                  const uI = "iframe" === XI && "src" === SI;
                  if (uI && !this.keepIframeSrcFn(fI) && AI.contentDocument) return;
                  if ("type" === SI && "input" === XI && "password" === (II.oldValue || "").toLowerCase() && AI.setAttribute("data-rr-is-password", "true"), !RL(XI, SI)) {
                    var eI;
                    GI || (GI = {
                      node: II.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(GI), this.attributeMap.set(II.target, GI));
                    const LI = rL(this.doc, XI, zL(SI), fI, AI, this.dataURLOptions);
                    if (uI && !this.keepIframeSrcFn(fI) && (SI = "rr_src"), GI.attributes[SI] = LI, null === (eI = this.generatedAttributes.get(II.target)) || void 0 === eI || eI.delete(SI), "style" === SI) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (II) {
                        this.unattachedDoc = this.doc
                      }
                      const LI = this.unattachedDoc.createElement("span"),
                        eI = AI.style;
                      II.oldValue && (LI.style.cssText = II.oldValue);
                      for (const II of Array.from(eI)) {
                        const AI = eI.getPropertyValue(II),
                          XI = eI.getPropertyPriority(II);
                        AI !== LI.style.getPropertyValue(II) || XI !== LI.style.getPropertyPriority(II) ? GI.styleDiff[II] = "" === XI ? AI : [AI, XI] : GI._unchangedStyles[II] = [AI, XI]
                      }
                      for (const II of Array.from(LI.style)) "" === eI.getPropertyValue(II) && (GI.styleDiff[II] = !1)
                    } else if ("open" === SI && "dialog" === XI) {
                      GI.attributes.rr_open_mode = AI.matches("dialog:modal") ? "modal" : "non-modal";
                      let LI = this.generatedAttributes.get(II.target);
                      LI || (LI = new Set, this.generatedAttributes.set(II.target, LI)), LI.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (he(II.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === II.target.tagName) return void this.genTextAreaValueMutation(II.target);
                  II.addedNodes.forEach((LI => this.genAdds(LI, II.target))), II.removedNodes.forEach((LI => {
                    const eI = this.mirror.getId(LI),
                      AI = KL(II.target) ? this.mirror.getId(WI.host(II.target)) : this.mirror.getId(II.target);
                    he(II.target, this.blockClass, this.blockSelector, !1) || pe(LI, this.mirror, this.slimDOMOptions) || ! function(II, LI) {
                      return -1 !== LI.getId(II)
                    }(LI, this.mirror) || (this.addedSet.has(LI) ? (Me(this.addedSet, LI), this.droppedSet.add(LI)) : this.addedSet.has(II.target) && -1 === eI || ze(II.target, this.mirror) || (this.movedSet.has(LI) && this.movedMap[De(eI, AI)] ? Me(this.movedSet, LI) : (this.removes.push({
                      parentId: AI,
                      id: eI,
                      isShadow: !(!KL(II.target) || !SL(II.target)) || void 0
                    }), function(II, LI) {
                      const eI = [II];
                      for (; eI.length;) {
                        const II = eI.pop();
                        LI.has(II) || (LI.add(II), WI.childNodes(II).forEach((II => eI.push(II))))
                      }
                    }(LI, this.removesSubTreeCache))), this.mapRemoves.add(LI))
                  }))
              }
            })), XL(this, "genAdds", ((II, LI) => {
              if (!this.processedNodeManager.inOtherBuffer(II, this)) {
                if (this.addedSet.has(II)) return this.addedSet.delete(II), void this.addedSet.add(II);
                if (!this.movedSet.has(II)) {
                  if (this.mirror.hasNode(II)) {
                    if (pe(II, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(II);
                    let eI = null;
                    LI && this.mirror.hasNode(LI) && (eI = this.mirror.getId(LI)), eI && -1 !== eI && (this.movedMap[De(this.mirror.getId(II), eI)] = !0)
                  } else this.addedSet.add(II), this.droppedSet.delete(II);
                  if (!he(II, this.blockClass, this.blockSelector, !1)) {
                    if (II.nodeType === II.TEXT_NODE) return;
                    const LI = WI.childNodes(II);
                    for (let II = 0, eI = LI.length; eI > II; II++) {
                      const eI = LI[II];
                      eI && this.genAdds(eI)
                    }
                    if (me(II)) {
                      const LI = WI.childNodes(WI.shadowRoot(II));
                      for (let eI = 0, AI = LI.length; AI > eI; eI++) {
                        const AI = LI[eI];
                        AI && (this.processedNodeManager.add(AI, this), this.genAdds(AI, II))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(II) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((LI => {
              this[LI] = II[LI]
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
            for (const II of this.mapRemoves) this.mapRemoves.delete(II), this.mirror.removeNodeFromMap(II)
          }
          isBlockedAtEmission(II) {
            const LI = this.blockClass,
              eI = LI && "string" != typeof LI && (LI.global || LI.sticky) ? new RegExp(LI) : null;
            for (; II;) {
              if (eI && (eI.lastIndex = 0), he(II, eI || LI, this.blockSelector, !0)) return !0;
              const AI = "getRootNode" in II ? WI.getRootNode(II) : null;
              II = (null == AI ? void 0 : AI.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? WI.host(AI) : null
            }
            return !1
          }
        };

      function Me(II, LI) {
        const eI = [LI];
        for (; eI.length;) {
          const LI = eI.pop();
          if (II.delete(LI), LI.nodeType === LI.TEXT_NODE) continue;
          const AI = WI.childNodes(LI);
          for (let II = 0, XI = AI.length; XI > II; II++) {
            const LI = AI[II];
            LI && eI.push(LI)
          }
        }
      }

      function Ne(II, LI, eI) {
        return 0 !== II.size && function(II, LI) {
          const eI = WI.parentNode(LI);
          return !!eI && II.has(eI)
        }(II, LI)
      }

      function Ze(II, LI) {
        if (0 === II.size) return !1;
        let eI = WI.parentNode(LI);
        for (; eI;) {
          if (II.has(eI)) return !0;
          eI = WI.parentNode(eI)
        }
        return !1
      }
      var je = function(II) {
          let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return le ? function() {
            try {
              return II(...arguments)
            } catch (II) {
              if (le && !0 === le(II, LI)) return;
              throw II
            }
          } : II
        },
        Qe = [];

      function ie(II) {
        try {
          if ("composedPath" in II) {
            const LI = II.composedPath();
            if (LI.length) return LI[0]
          } else if ("path" in II && II.path.length) return II.path[0]
        } catch (II) {}
        return II && II.target
      }

      function Ve(II, LI) {
        const eI = new Oe;
        let AI;
        eI.init(II);
        try {
          AI = new(UI())(je(eI.processMutations.bind(eI)));
          const XI = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return II.attributeFilter && II.attributeFilter.length > 0 && (XI.attributeFilter = II.attributeFilter), AI.observe(LI, XI), Qe.push(eI), {
            observer: AI,
            buffer: eI
          }
        } catch (II) {
          try {
            null == AI || AI.disconnect(), eI.destroy(), eI.reset()
          } catch (II) {}
          throw II
        }
      }

      function Ee(II) {
        let {
          scrollCb: LI,
          doc: eI,
          mirror: AI,
          blockClass: XI,
          blockSelector: aI,
          sampling: KI
        } = II;
        const SI = new Map,
          fI = II => {
            const KI = ie(II);
            if (!KI || he(KI, XI, aI, !0)) return;
            const fI = AI.getId(KI);
            let GI, uI;
            if (KI === eI && eI.defaultView) {
              const II = ve(eI.defaultView);
              GI = II.left, uI = II.top
            } else GI = KI.scrollLeft, uI = KI.scrollTop;
            const yI = `${GI},${uI}`;
            SI.get(fI) !== yI && (SI.set(fI, yI), LI({
              id: fI,
              x: GI,
              y: uI
            }))
          },
          GI = [ae("scroll", je(ye(je((II => fI(II))), KI.scroll || 100)), eI)];
        return "onscrollend" in eI && GI.push(ae("scrollend", je(fI), eI)), () => GI.forEach((II => II()))
      }

      function xe(II, LI) {
        for (let eI = Qe.length - 1; eI >= 0; eI--) {
          const AI = Qe[eI];
          if (!AI) continue;
          let XI = AI.bufferBelongsToIframe(II);
          !XI && LI && LI.has(AI.bufferDoc()) && (XI = !0), XI && (AI.reset(), Qe.splice(eI, 1))
        }
      }
      var Ye = ["INPUT", "TEXTAREA", "SELECT"],
        re = new WeakMap;

      function Re(II) {
        return function II(LI, eI) {
          if (be("CSSGroupingRule") && LI.parentRule instanceof CSSGroupingRule || be("CSSMediaRule") && LI.parentRule instanceof CSSMediaRule || be("CSSSupportsRule") && LI.parentRule instanceof CSSSupportsRule || be("CSSConditionRule") && LI.parentRule instanceof CSSConditionRule) {
            const AI = Array.from(LI.parentRule.cssRules).indexOf(LI);
            return eI.unshift(AI), II(LI.parentRule, eI)
          }
          if (LI.parentStyleSheet) {
            const II = Array.from(LI.parentStyleSheet.cssRules).indexOf(LI);
            eI.unshift(II)
          }
          return eI
        }(II, [])
      }

      function qe(II, LI, eI) {
        let AI, XI;
        return II ? (II.ownerNode ? AI = LI.getId(II.ownerNode) : XI = eI.getId(II), {
          styleId: XI,
          id: AI
        }) : {}
      }

      function te(II, LI) {
        let {
          mirror: eI,
          stylesheetManager: AI
        } = II;
        var XI, aI;
        let KI = null;
        KI = eI.getId("#document" === LI.nodeName ? LI : WI.host(LI));
        const SI = "#document" === LI.nodeName ? null === (XI = LI.defaultView) || void 0 === XI ? void 0 : XI.Document : null === (aI = LI.ownerDocument) || void 0 === aI || null === (aI = aI.defaultView) || void 0 === aI ? void 0 : aI.ShadowRoot,
          fI = (null == SI ? void 0 : SI.prototype) ? Object.getOwnPropertyDescriptor(null == SI ? void 0 : SI.prototype, "adoptedStyleSheets") : void 0;
        return null !== KI && -1 !== KI && SI && fI ? (Object.defineProperty(LI, "adoptedStyleSheets", {
          configurable: fI.configurable,
          enumerable: fI.enumerable,
          get() {
            var II;
            return null === (II = fI.get) || void 0 === II ? void 0 : II.call(this)
          },
          set(II) {
            let LI;
            try {
              var eI;
              LI = null === (eI = fI.set) || void 0 === eI ? void 0 : eI.call(this, II)
            } catch (II) {
              if (II && "object" == typeof II && "NotAllowedError" === II.name) return;
              throw II
            }
            if (null !== KI && -1 !== KI) try {
              AI.adoptStyleSheets(II, KI)
            } catch (II) {}
            return LI
          }
        }), je((() => {
          Object.defineProperty(LI, "adoptedStyleSheets", {
            configurable: fI.configurable,
            enumerable: fI.enumerable,
            get: fI.get,
            set: fI.set
          })
        }))) : () => {}
      }
      var ge = new Set;

      function Pe(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const eI = II.doc.defaultView;
        if (!eI) return () => {};
        let XI, aI;
        ! function(II, LI) {
          const {
            mutationCb: eI,
            mousemoveCb: AI,
            mouseInteractionCb: XI,
            scrollCb: aI,
            viewportResizeCb: KI,
            inputCb: SI,
            mediaInteractionCb: fI,
            styleSheetRuleCb: GI,
            styleDeclarationCb: uI,
            canvasMutationCb: yI,
            fontCb: TI,
            selectionCb: HI,
            customElementCb: vI
          } = II;
          II.mutationCb = function() {
            LI.mutation && LI.mutation(...arguments), eI(...arguments)
          }, II.mousemoveCb = function() {
            LI.mousemove && LI.mousemove(...arguments), AI(...arguments)
          }, II.mouseInteractionCb = function() {
            LI.mouseInteraction && LI.mouseInteraction(...arguments), XI(...arguments)
          }, II.scrollCb = function() {
            LI.scroll && LI.scroll(...arguments), aI(...arguments)
          }, II.viewportResizeCb = function() {
            LI.viewportResize && LI.viewportResize(...arguments), KI(...arguments)
          }, II.inputCb = function() {
            LI.input && LI.input(...arguments), SI(...arguments)
          }, II.mediaInteractionCb = function() {
            LI.mediaInteaction && LI.mediaInteaction(...arguments), fI(...arguments)
          }, II.styleSheetRuleCb = function() {
            LI.styleSheetRule && LI.styleSheetRule(...arguments), GI(...arguments)
          }, II.styleDeclarationCb = function() {
            LI.styleDeclaration && LI.styleDeclaration(...arguments), uI(...arguments)
          }, II.canvasMutationCb = function() {
            LI.canvasMutation && LI.canvasMutation(...arguments), yI(...arguments)
          }, II.fontCb = function() {
            LI.font && LI.font(...arguments), TI(...arguments)
          }, II.selectionCb = function() {
            LI.selection && LI.selection(...arguments), HI(...arguments)
          }, II.customElementCb = function() {
            LI.customElement && LI.customElement(...arguments), vI(...arguments)
          }
        }(II, LI);
        const KI = [],
          SI = je((() => {
            try {
              if (aI) try {
                aI.destroy(), aI.reset()
              } finally {
                const II = Qe.indexOf(aI); - 1 !== II && Qe.splice(II, 1)
              }
              II.shadowDomManager.resetForDoc(II.doc), null == XI || XI.disconnect()
            } finally {
              fe(KI)
            }
          })),
          yI = (II, LI) => {
            const eI = je((() => {
              try {
                return LI()
              } catch (LI) {
                throw ge.add(II), LI
              }
            }))();
            "function" == typeof eI && KI.push(eI)
          };
        try {
          if (II.recordDOM && yI("mutation", (() => {
              const LI = Ve(II, II.doc);
              XI = LI.observer, aI = LI.buffer
            })), yI("move", (() => function(II) {
              let {
                mousemoveCb: LI,
                sampling: eI,
                doc: AI,
                mirror: XI
              } = II;
              if (!1 === eI.mousemove) return () => {};
              const aI = "number" == typeof eI.mousemove ? eI.mousemove : 50,
                KI = "number" == typeof eI.mousemoveCallback ? eI.mousemoveCallback : 500;
              let SI, GI = [];
              const uI = ye(je((II => {
                  const eI = Date.now() - SI;
                  LI(GI.map((II => (II.timeOffset -= eI, II))), II), GI = [], SI = null
                })), KI),
                yI = je(ye(je((II => {
                  const LI = ie(II),
                    {
                      clientX: eI,
                      clientY: AI
                    } = de(II) ? II.changedTouches[0] : II;
                  SI || (SI = He()), GI.push({
                    x: eI,
                    y: AI,
                    id: XI.getId(LI),
                    timeOffset: He() - SI
                  }), uI("undefined" != typeof DragEvent && II instanceof DragEvent ? fI.Drag : II instanceof MouseEvent ? fI.MouseMove : fI.TouchMove)
                })), aI, {
                  trailing: !1
                })),
                TI = [ae("mousemove", yI, AI), ae("touchmove", yI, AI), ae("drag", yI, AI)];
              return je((() => {
                TI.forEach((II => II()))
              }))
            }(II))), yI("mouseInteraction", (() => function(II) {
              let {
                mouseInteractionCb: LI,
                doc: eI,
                mirror: XI,
                blockClass: aI,
                blockSelector: KI,
                sampling: SI
              } = II;
              if (!1 === SI.mouseInteraction) return () => {};
              const fI = !0 === SI.mouseInteraction || void 0 === SI.mouseInteraction ? {} : SI.mouseInteraction,
                yI = [];
              let TI = null;
              return Object.keys(GI).filter((II => Number.isNaN(Number(II)) && !II.endsWith("_Departed") && !1 !== fI[II])).forEach((II => {
                let SI = zL(II);
                const fI = (II => eI => {
                  const SI = ie(eI);
                  if (he(SI, aI, KI, !0)) return;
                  let fI = null,
                    yI = II;
                  if ("pointerType" in eI) {
                    switch (eI.pointerType) {
                      case "mouse":
                        fI = uI.Mouse;
                        break;
                      case "touch":
                        fI = uI.Touch;
                        break;
                      case "pen":
                        fI = uI.Pen
                    }
                    fI === uI.Touch && (GI[II] === GI.MouseDown ? yI = "TouchStart" : GI[II] === GI.MouseUp && (yI = "TouchEnd"))
                  } else de(eI) && (fI = uI.Touch);
                  null !== fI ? (TI = fI, (yI.startsWith("Touch") && fI === uI.Touch || yI.startsWith("Mouse") && fI === uI.Mouse) && (fI = null)) : GI[II] === GI.Click && (fI = TI, TI = null);
                  const HI = de(eI) ? eI.changedTouches[0] : eI;
                  if (!HI) return;
                  const vI = XI.getId(SI),
                    {
                      clientX: cI,
                      clientY: JI
                    } = HI;
                  je(LI)(AI({
                    type: GI[yI],
                    id: vI,
                    x: cI,
                    y: JI
                  }, null !== fI && {
                    pointerType: fI
                  }))
                })(II);
                if (window.PointerEvent) switch (GI[II]) {
                  case GI.MouseDown:
                  case GI.MouseUp:
                    SI = SI.replace("mouse", "pointer");
                    break;
                  case GI.TouchStart:
                  case GI.TouchEnd:
                    return
                }
                yI.push(ae(SI, fI, eI))
              })), je((() => {
                yI.forEach((II => II()))
              }))
            }(II))), yI("scroll", (() => Ee(II))), yI("viewportResize", (() => function(II, LI) {
              let {
                viewportResizeCb: eI
              } = II, {
                win: AI
              } = LI, XI = -1, aI = -1;
              return ae("resize", je(ye(je((() => {
                const II = ce(),
                  LI = Je();
                XI === II && aI === LI || (eI({
                  width: Number(LI),
                  height: Number(II)
                }), XI = II, aI = LI)
              })), 200)), AI)
            }(II, {
              win: eI
            }))), yI("input", (() => function(II) {
              let {
                inputCb: LI,
                doc: eI,
                mirror: XI,
                blockClass: aI,
                blockSelector: KI,
                ignoreClass: SI,
                ignoreSelector: fI,
                maskInputOptions: GI,
                maskInputFn: uI,
                sampling: yI,
                userTriggeredOnInput: TI
              } = II;

              function HI(II) {
                let LI = ie(II);
                const AI = II.isTrusted,
                  XI = eI.defaultView;
                if (LI && XI && !(LI instanceof XI.HTMLElement)) return;
                const yI = LI && LI.tagName;
                if (LI && "OPTION" === yI && (LI = WI.parentElement(LI)), !LI || !yI || 0 > Ye.indexOf(yI) || he(LI, aI, KI, !0)) return;
                if (LI.classList.contains(SI) || fI && LI.matches(fI)) return;
                let HI = LI.value,
                  cI = !1;
                const JI = mL(LI) || "";
                "radio" === JI || "checkbox" === JI ? cI = LI.checked : (GI[yI.toLowerCase()] || GI[JI]) && (HI = pL({
                  element: LI,
                  maskInputOptions: GI,
                  tagName: yI,
                  type: JI,
                  value: HI,
                  maskInputFn: uI
                })), vI(LI, TI ? {
                  text: HI,
                  isChecked: cI,
                  userTriggered: AI
                } : {
                  text: HI,
                  isChecked: cI
                });
                const BI = LI.name;
                "radio" === JI && BI && cI && eI.querySelectorAll(`input[type="radio"][name="${BI}"]`).forEach((II => {
                  if (II !== LI) {
                    const LI = II.value;
                    vI(II, TI ? {
                      text: LI,
                      isChecked: !cI,
                      userTriggered: !1
                    } : {
                      text: LI,
                      isChecked: !cI
                    })
                  }
                }))
              }

              function vI(II, eI) {
                const aI = re.get(II);
                if (!aI || aI.text !== eI.text || aI.isChecked !== eI.isChecked) {
                  re.set(II, eI);
                  const aI = XI.getId(II);
                  je(LI)(AI(AI({}, eI), {}, {
                    id: aI
                  }))
                }
              }
              const cI = ("last" === yI.input ? ["change"] : ["input", "change"]).map((II => ae(II, je(HI), eI))),
                JI = eI.defaultView;
              if (!JI) return () => {
                cI.forEach((II => II()))
              };
              const BI = JI.Object.getOwnPropertyDescriptor(JI.HTMLInputElement.prototype, "value");
              return BI && BI.set && cI.push(...[
                [JI.HTMLInputElement.prototype, "value"],
                [JI.HTMLInputElement.prototype, "checked"],
                [JI.HTMLSelectElement.prototype, "value"],
                [JI.HTMLTextAreaElement.prototype, "value"],
                [JI.HTMLSelectElement.prototype, "selectedIndex"],
                [JI.HTMLOptionElement.prototype, "selected"]
              ].map((II => Te(II[0], II[1], {
                set() {
                  je(HI)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, JI)))), je((() => {
                fe(cI)
              }))
            }(II))), yI("mediaInteraction", (() => function(II) {
              let {
                mediaInteractionCb: LI,
                blockClass: eI,
                blockSelector: AI,
                mirror: XI,
                sampling: aI,
                doc: KI
              } = II;
              const SI = je((II => ye(je((aI => {
                  const KI = ie(aI);
                  if (!KI || he(KI, eI, AI, !0)) return;
                  const {
                    currentTime: SI,
                    volume: fI,
                    muted: GI,
                    playbackRate: uI,
                    loop: yI
                  } = KI;
                  LI({
                    type: II,
                    id: XI.getId(KI),
                    currentTime: SI,
                    volume: fI,
                    muted: GI,
                    playbackRate: uI,
                    loop: yI
                  })
                })), aI.media || 500))),
                fI = [ae("play", SI(TI.Play), KI), ae("pause", SI(TI.Pause), KI), ae("seeked", SI(TI.Seeked), KI), ae("volumechange", SI(TI.VolumeChange), KI), ae("ratechange", SI(TI.RateChange), KI)];
              return je((() => {
                fI.forEach((II => II()))
              }))
            }(II))), II.recordDOM) {
            const LI = function(II) {
              const LI = new Map,
                eI = new Set;
              let AI = !0;
              const XI = II => {
                  if (AI) try {
                    II()
                  } catch (II) {}
                },
                aI = II => {
                  var eI;
                  const AI = LI.get(II);
                  if (AI) {
                    for (; null === (eI = AI[0]) || void 0 === eI ? void 0 : eI.ready;) {
                      const II = AI.shift();
                      (null == II ? void 0 : II.emit) && XI(II.emit)
                    }
                    0 === AI.length && LI.delete(II)
                  }
                };
              return {
                queueMutation(II, eI) {
                  if (!II) return void XI(eI);
                  const AI = LI.get(II);
                  AI ? (AI.push({
                    emit: eI,
                    ready: !0
                  }), aI(II)) : XI(eI)
                },
                queuePendingMutation(KI, SI, fI) {
                  if (!AI) return () => {};
                  let GI = LI.get(KI);
                  GI || (GI = [], LI.set(KI, GI));
                  const uI = {
                    emit: SI,
                    ready: !1
                  };
                  GI.push(uI);
                  let yI, TI = !1,
                    HI = !1;
                  const vI = () => {
                    TI || HI || (TI = !0, void 0 !== yI && eI.delete(yI), uI.ready = !0, uI.emit = void 0, aI(KI))
                  };
                  try {
                    yI = II.setTimeout(vI, 5e3), TI || HI ? II.clearTimeout(yI) : eI.add(yI)
                  } catch (II) {
                    vI()
                  }
                  return LI => {
                    !HI && AI && (HI = !0, void 0 !== yI && (II.clearTimeout(yI), eI.delete(yI)), TI ? LI && XI(fI) : (uI.ready = !0, LI || (uI.emit = void 0), aI(KI)))
                  }
                },
                reset() {
                  AI = !1, eI.forEach((LI => II.clearTimeout(LI))), eI.clear(), LI.clear()
                }
              }
            }(eI);
            KI.push(LI.reset), yI("styleSheet", (() => function(II, LI) {
              let {
                styleSheetRuleCb: eI,
                mirror: AI,
                stylesheetManager: XI
              } = II, {
                win: aI,
                mutationQueue: KI
              } = LI;
              if (!aI.CSSStyleSheet || !aI.CSSStyleSheet.prototype) return () => {};
              const SI = aI.CSSStyleSheet.prototype.insertRule;
              aI.CSSStyleSheet.prototype.insertRule = new Proxy(SI, {
                apply: je(((II, LI, aI) => {
                  const [SI] = aI, fI = II.apply(LI, aI);
                  XI.onCssomSheetMutation(LI);
                  const {
                    id: GI,
                    styleId: uI
                  } = qe(LI, AI, XI.styleMirror);
                  return (GI && -1 !== GI || uI && -1 !== uI) && KI.queueMutation(LI, (() => eI({
                    id: GI,
                    styleId: uI,
                    adds: [{
                      rule: SI,
                      index: fI
                    }]
                  }))), fI
                }), "host")
              }), aI.CSSStyleSheet.prototype.addRule = function(II, LI) {
                let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return aI.CSSStyleSheet.prototype.insertRule.apply(this, [`${II} { ${LI} }`, eI])
              };
              const fI = aI.CSSStyleSheet.prototype.deleteRule;
              let GI, uI;
              aI.CSSStyleSheet.prototype.deleteRule = new Proxy(fI, {
                apply: je(((II, LI, aI) => {
                  const [SI] = aI, fI = II.apply(LI, aI);
                  XI.onCssomSheetMutation(LI);
                  const {
                    id: GI,
                    styleId: uI
                  } = qe(LI, AI, XI.styleMirror);
                  return (GI && -1 !== GI || uI && -1 !== uI) && KI.queueMutation(LI, (() => eI({
                    id: GI,
                    styleId: uI,
                    removes: [{
                      index: SI
                    }]
                  }))), fI
                }), "host")
              }), aI.CSSStyleSheet.prototype.removeRule = function(II) {
                return aI.CSSStyleSheet.prototype.deleteRule.apply(this, [II])
              }, aI.CSSStyleSheet.prototype.replace && (GI = aI.CSSStyleSheet.prototype.replace, aI.CSSStyleSheet.prototype.replace = new Proxy(GI, {
                apply: je(((II, LI, aI) => {
                  const [SI] = aI, fI = II.apply(LI, aI);
                  try {
                    const II = null == fI ? void 0 : fI.then;
                    if (LI.ownerNode || !fI || "function" != typeof II) return fI;
                    XI.onCssomSheetMutation(LI);
                    const {
                      id: aI,
                      styleId: GI
                    } = qe(LI, AI, XI.styleMirror);
                    if (!(aI && -1 !== aI || GI && -1 !== GI)) return fI;
                    const uI = KI.queuePendingMutation(LI, (() => eI({
                      id: aI,
                      styleId: GI,
                      replace: SI
                    })), (() => {
                      const II = yL(LI);
                      null !== II && eI({
                        id: aI,
                        styleId: GI,
                        replace: II
                      })
                    }));
                    try {
                      II.call(fI, (() => uI(!0)), (() => uI(!1)))
                    } catch (eI) {
                      uI(!1)
                    }
                  } catch (eI) {}
                  return fI
                }), "host")
              })), aI.CSSStyleSheet.prototype.replaceSync && (uI = aI.CSSStyleSheet.prototype.replaceSync, aI.CSSStyleSheet.prototype.replaceSync = new Proxy(uI, {
                apply: je(((II, LI, aI) => {
                  const [SI] = aI, fI = II.apply(LI, aI);
                  XI.onCssomSheetMutation(LI);
                  const {
                    id: GI,
                    styleId: uI
                  } = qe(LI, AI, XI.styleMirror);
                  return (GI && -1 !== GI || uI && -1 !== uI) && KI.queueMutation(LI, (() => eI({
                    id: GI,
                    styleId: uI,
                    replaceSync: SI
                  }))), fI
                }), "host")
              }));
              const yI = {};
              ke("CSSGroupingRule") ? yI.CSSGroupingRule = aI.CSSGroupingRule : (ke("CSSMediaRule") && (yI.CSSMediaRule = aI.CSSMediaRule), ke("CSSConditionRule") && (yI.CSSConditionRule = aI.CSSConditionRule), ke("CSSSupportsRule") && (yI.CSSSupportsRule = aI.CSSSupportsRule));
              const TI = {};
              return Object.entries(yI).forEach((II => {
                let [LI, aI] = II;
                TI[LI] = {
                  insertRule: aI.prototype.insertRule,
                  deleteRule: aI.prototype.deleteRule
                }, aI.prototype.insertRule = new Proxy(TI[LI].insertRule, {
                  apply: je(((II, LI, aI) => {
                    const [SI] = aI, fI = II.apply(LI, aI);
                    XI.onCssomSheetMutation(LI.parentStyleSheet);
                    const {
                      id: GI,
                      styleId: uI
                    } = qe(LI.parentStyleSheet, AI, XI.styleMirror);
                    if (LI.parentStyleSheet && (GI && -1 !== GI || uI && -1 !== uI)) {
                      const II = [...Re(LI), fI];
                      KI.queueMutation(LI.parentStyleSheet, (() => eI({
                        id: GI,
                        styleId: uI,
                        adds: [{
                          rule: SI,
                          index: II
                        }]
                      })))
                    }
                    return fI
                  }), "host")
                }), aI.prototype.deleteRule = new Proxy(TI[LI].deleteRule, {
                  apply: je(((II, LI, aI) => {
                    const [SI] = aI, fI = II.apply(LI, aI);
                    XI.onCssomSheetMutation(LI.parentStyleSheet);
                    const {
                      id: GI,
                      styleId: uI
                    } = qe(LI.parentStyleSheet, AI, XI.styleMirror);
                    if (LI.parentStyleSheet && (GI && -1 !== GI || uI && -1 !== uI)) {
                      const II = [...Re(LI), SI];
                      KI.queueMutation(LI.parentStyleSheet, (() => eI({
                        id: GI,
                        styleId: uI,
                        removes: [{
                          index: II
                        }]
                      })))
                    }
                    return fI
                  }), "host")
                })
              })), je((() => {
                aI.CSSStyleSheet.prototype.insertRule = SI, aI.CSSStyleSheet.prototype.deleteRule = fI, GI && (aI.CSSStyleSheet.prototype.replace = GI), uI && (aI.CSSStyleSheet.prototype.replaceSync = uI), Object.entries(yI).forEach((II => {
                  let [LI, eI] = II;
                  eI.prototype.insertRule = TI[LI].insertRule, eI.prototype.deleteRule = TI[LI].deleteRule
                }))
              }))
            }(II, {
              win: eI,
              mutationQueue: LI
            }))), yI("adoptedStyleSheet", (() => te(II, II.doc))), yI("styleDeclaration", (() => function(II, LI) {
              let {
                styleDeclarationCb: eI,
                mirror: AI,
                ignoreCSSAttributes: XI,
                stylesheetManager: aI
              } = II, {
                win: KI,
                mutationQueue: SI
              } = LI;
              const fI = KI.CSSStyleDeclaration.prototype.setProperty;
              KI.CSSStyleDeclaration.prototype.setProperty = new Proxy(fI, {
                apply: je(((II, LI, KI) => {
                  var fI;
                  const [GI, uI, yI] = KI, TI = II.apply(LI, KI);
                  if (XI.has(GI)) return TI;
                  const HI = null === (fI = LI.parentRule) || void 0 === fI ? void 0 : fI.parentStyleSheet;
                  aI.onCssomSheetMutation(HI);
                  const {
                    id: vI,
                    styleId: cI
                  } = qe(HI, AI, aI.styleMirror);
                  if (vI && -1 !== vI || cI && -1 !== cI) {
                    const II = Re(LI.parentRule);
                    SI.queueMutation(HI, (() => eI({
                      id: vI,
                      styleId: cI,
                      set: {
                        property: GI,
                        value: uI,
                        priority: yI
                      },
                      index: II
                    })))
                  }
                  return TI
                }), "host")
              });
              const GI = KI.CSSStyleDeclaration.prototype.removeProperty;
              return KI.CSSStyleDeclaration.prototype.removeProperty = new Proxy(GI, {
                apply: je(((II, LI, KI) => {
                  var fI;
                  const [GI] = KI, uI = II.apply(LI, KI);
                  if (XI.has(GI)) return uI;
                  const yI = null === (fI = LI.parentRule) || void 0 === fI ? void 0 : fI.parentStyleSheet;
                  aI.onCssomSheetMutation(yI);
                  const {
                    id: TI,
                    styleId: HI
                  } = qe(yI, AI, aI.styleMirror);
                  if (TI && -1 !== TI || HI && -1 !== HI) {
                    const II = Re(LI.parentRule);
                    SI.queueMutation(yI, (() => eI({
                      id: TI,
                      styleId: HI,
                      remove: {
                        property: GI
                      },
                      index: II
                    })))
                  }
                  return uI
                }), "host")
              }), je((() => {
                KI.CSSStyleDeclaration.prototype.setProperty = fI, KI.CSSStyleDeclaration.prototype.removeProperty = GI
              }))
            }(II, {
              win: eI,
              mutationQueue: LI
            }))), II.collectFonts && yI("font", (() => function(II) {
              let {
                fontCb: LI,
                doc: eI
              } = II;
              const AI = eI.defaultView;
              if (!AI) return () => {};
              const XI = [],
                aI = new WeakMap,
                KI = AI.FontFace;
              AI.FontFace = function(II, LI, eI) {
                const AI = new KI(II, LI, eI);
                return aI.set(AI, {
                  family: II,
                  buffer: "string" != typeof LI,
                  descriptors: eI,
                  fontSource: "string" == typeof LI ? LI : JSON.stringify(Array.from(new Uint8Array(LI)))
                }), AI
              };
              const SI = sI(eI.fonts, "add", (function(II) {
                return function(eI) {
                  return setTimeout(je((() => {
                    const II = aI.get(eI);
                    II && (LI(II), aI.delete(eI))
                  })), 0), II.apply(this, [eI])
                }
              }));
              return XI.push((() => {
                AI.FontFace = KI
              })), XI.push(SI), je((() => {
                XI.forEach((II => II()))
              }))
            }(II)))
          }
          yI("selection", (() => function(II) {
            const {
              doc: LI,
              mirror: eI,
              blockClass: AI,
              blockSelector: XI,
              selectionCb: aI
            } = II;
            let KI = !0;
            const SI = je((() => {
              const II = LI.getSelection();
              if (!II || KI && (null == II ? void 0 : II.isCollapsed)) return;
              KI = II.isCollapsed || !1;
              const SI = [],
                fI = II.rangeCount || 0;
              for (let LI = 0; fI > LI; LI++) {
                const {
                  startContainer: aI,
                  startOffset: KI,
                  endContainer: fI,
                  endOffset: GI
                } = II.getRangeAt(LI);
                he(aI, AI, XI, !0) || he(fI, AI, XI, !0) || SI.push({
                  start: eI.getId(aI),
                  startOffset: KI,
                  end: eI.getId(fI),
                  endOffset: GI
                })
              }
              aI({
                cT: SI
              })
            }));
            return SI(), ae("selectionchange", SI)
          }(II))), yI("customElement", (() => function(II) {
            let {
              doc: LI,
              customElementCb: eI
            } = II;
            const AI = LI.defaultView;
            return AI && AI.customElements ? sI(AI.customElements, "define", (function(II) {
              return function(LI, AI, XI) {
                try {
                  eI({
                    define: {
                      name: LI
                    }
                  })
                } catch (II) {
                  console.warn(`Custom element callback failed for ${LI}`)
                }
                return II.apply(this, [LI, AI, XI])
              }
            })) : () => {}
          }(II)));
          for (const LI of II.plugins) yI(`plugin:${LI.name}`, (() => LI.observer(LI.callback, eI, LI.options)))
        } catch (II) {
          try {
            SI()
          } catch (II) {}
          throw II
        }
        return SI
      }

      function be(II) {
        return void 0 !== window[II]
      }

      function ke(II) {
        return Boolean(void 0 !== window[II] && window[II].prototype && "insertRule" in window[II].prototype && "deleteRule" in window[II].prototype)
      }
      var oe = class {
          constructor(II) {
            XL(this, "generateIdFn", void 0), XL(this, "iframeRemoteIdToLocalIdMap", new WeakMap), XL(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = II
          }
          getId(II, LI, eI, AI) {
            if (0 > LI) return LI;
            const XI = eI || this.getRemoteIdToLocalIdMap(II),
              aI = AI || this.getLocalIdToRemoteIdMap(II);
            let KI = XI.get(LI);
            return void 0 === KI && (KI = this.generateIdFn(), XI.set(LI, KI), aI.set(KI, LI)), KI
          }
          getIds(II, LI) {
            const eI = this.getRemoteIdToLocalIdMap(II),
              AI = this.getLocalIdToRemoteIdMap(II);
            return LI.map((LI => this.getId(II, LI, eI, AI)))
          }
          getRemoteId(II, LI, eI) {
            var AI;
            return "number" != typeof LI || 0 > LI ? LI : null !== (AI = (eI || this.getLocalIdToRemoteIdMap(II)).get(LI)) && void 0 !== AI ? AI : -1
          }
          getRemoteIds(II, LI) {
            const eI = this.getLocalIdToRemoteIdMap(II);
            return LI.map((LI => this.getRemoteId(II, LI, eI)))
          }
          reset(II) {
            if (!II) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(II), this.iframeLocalIdToRemoteIdMap.delete(II)
          }
          getRemoteIdToLocalIdMap(II) {
            let LI = this.iframeRemoteIdToLocalIdMap.get(II);
            return LI || (LI = new Map, this.iframeRemoteIdToLocalIdMap.set(II, LI)), LI
          }
          getLocalIdToRemoteIdMap(II) {
            let LI = this.iframeLocalIdToRemoteIdMap.get(II);
            return LI || (LI = new Map, this.iframeLocalIdToRemoteIdMap.set(II, LI)), LI
          }
        },
        IA = class {
          constructor(II) {
            XL(this, "iframes", new WeakMap), XL(this, "crossOriginIframeMap", new WeakMap), XL(this, "crossOriginIframeMirror", new oe(ZL)), XL(this, "crossOriginIframeStyleMirror", void 0), XL(this, "crossOriginIframeRootIdMap", new WeakMap), XL(this, "mirror", void 0), XL(this, "mutationCb", void 0), XL(this, "wrappedEmit", void 0), XL(this, "loadListener", void 0), XL(this, "pageHideListener", void 0), XL(this, "stylesheetManager", void 0), XL(this, "recordCrossOriginIframes", void 0), XL(this, "messageHandler", void 0), XL(this, "nestedIframeListeners", new Map), XL(this, "attachedWindows", new WeakMap), XL(this, "attachedDocuments", new WeakMap), XL(this, "attachedIframes", new Map), XL(this, "loadListenerDisposers", new WeakMap), XL(this, "iframeElementsById", new Map), XL(this, "pageHideHandlers", new WeakMap), this.mutationCb = II.mutationCb, this.wrappedEmit = II.wrappedEmit, this.stylesheetManager = II.stylesheetManager, this.recordCrossOriginIframes = II.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new oe(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = II.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(II) {
            this.iframes.set(II, !0), II.contentWindow && this.crossOriginIframeMap.set(II.contentWindow, II)
          }
          registerLoadListenerDisposer(II, LI) {
            let eI = this.loadListenerDisposers.get(II);
            eI || (eI = new Set, this.loadListenerDisposers.set(II, eI)), eI.add(LI);
            const AI = this.mirror.getId(II); - 1 !== AI && this.iframeElementsById.set(AI, II)
          }
          getIframeElementById(II) {
            var LI, eI, AI;
            return null !== (LI = null !== (eI = null === (AI = this.attachedIframes.get(II)) || void 0 === AI ? void 0 : AI.element) && void 0 !== eI ? eI : this.iframeElementsById.get(II)) && void 0 !== LI ? LI : null
          }
          forgetIframeId(II) {
            this.attachedIframes.delete(II), this.iframeElementsById.delete(II)
          }
          disposeLoadListeners(II) {
            const LI = this.loadListenerDisposers.get(II);
            LI && (LI.forEach((II => Se(II))), this.loadListenerDisposers.delete(II))
          }
          removePageHideListener(II) {
            const LI = this.pageHideHandlers.get(II);
            LI && (LI.forEach((II => {
              let {
                win: LI,
                handler: eI
              } = II;
              Ke(LI, "pagehide", eI)
            })), this.pageHideHandlers.delete(II))
          }
          addLoadListener(II) {
            this.loadListener = II
          }
          addPageHideListener(II) {
            this.pageHideListener = II
          }
          removeLoadListener() {
            this.loadListener = void 0
          }
          trackIframeContent(II, LI) {
            const eI = this.mirror.getId(II);
            return this.attachedIframes.set(eI, {
              element: II,
              content: LI
            }), eI
          }
          attachIframe(II, LI) {
            var eI;
            const AI = this.trackIframeContent(II, LI);
            if (II.contentDocument) {
              let LI = this.attachedDocuments.get(II);
              LI || (LI = new Set, this.attachedDocuments.set(II, LI)), LI.add(II.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: AI,
                nextId: null,
                node: LI
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const XI = II.contentWindow;
            if (this.recordCrossOriginIframes && XI && !this.nestedIframeListeners.has(XI)) {
              const LI = this.handleMessage.bind(this);
              Se((() => {
                XI.addEventListener("message", LI), this.nestedIframeListeners.set(XI, LI);
                let eI = this.attachedWindows.get(II);
                eI || (eI = new Set, this.attachedWindows.set(II, eI)), eI.add(XI)
              }))
            }
            Se((() => {
              const LI = II.contentWindow;
              if (!LI) return;
              let eI = this.pageHideHandlers.get(II);
              if (eI)
                for (const II of eI)
                  if (II.win === LI) return;
              const AI = () => {
                var LI;
                null === (LI = this.pageHideListener) || void 0 === LI || LI.call(this, II), II.contentDocument && this.mirror.removeNodeFromMap(II.contentDocument)
              };
              LI.addEventListener("pagehide", AI), eI || (eI = new Set, this.pageHideHandlers.set(II, eI)), eI.add({
                win: LI,
                handler: AI
              })
            })), null === (eI = this.loadListener) || void 0 === eI || eI.call(this, II), II.contentDocument && II.contentDocument.adoptedStyleSheets && II.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(II.contentDocument.adoptedStyleSheets, this.mirror.getId(II.contentDocument))
          }
          handleMessage(II) {
            const LI = II;
            if ("rrweb" !== LI.data.type || LI.origin !== LI.data.origin) return;
            if (!II.source) return;
            const eI = this.crossOriginIframeMap.get(II.source);
            if (!eI) return;
            const AI = this.transformCrossOriginEvent(eI, LI.data.event);
            AI && this.wrappedEmit(AI, LI.data.isCheckout)
          }
          transformCrossOriginEvent(II, LI) {
            switch (LI.type) {
              case SI.FullSnapshot: {
                this.crossOriginIframeMirror.reset(II), this.crossOriginIframeStyleMirror.reset(II), this.replaceIdOnNode(LI.data.node, II);
                const eI = LI.data.node.id;
                return this.crossOriginIframeRootIdMap.set(II, eI), this.patchRootIdOnNode(LI.data.node, eI), this.trackIframeContent(II, LI.data.node), {
                  timestamp: LI.timestamp,
                  type: SI.IncrementalSnapshot,
                  data: {
                    source: fI.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(II),
                      nextId: null,
                      node: LI.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case SI.Meta:
              case SI.Load:
              case SI.DomContentLoaded:
                return !1;
              case SI.Plugin:
                return LI;
              case SI.Custom:
                return this.replaceIds(LI.data.payload, II, ["id", "parentId", "previousId", "nextId"]), LI;
              case SI.IncrementalSnapshot:
                switch (LI.data.source) {
                  case fI.Mutation:
                    return LI.data.adds.forEach((LI => {
                      this.replaceIds(LI, II, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(LI.node, II);
                      const eI = this.crossOriginIframeRootIdMap.get(II);
                      eI && this.patchRootIdOnNode(LI.node, eI)
                    })), LI.data.removes.forEach((LI => {
                      this.replaceIds(LI, II, ["parentId", "id"])
                    })), LI.data.attributes.forEach((LI => {
                      this.replaceIds(LI, II, ["id"])
                    })), LI.data.texts.forEach((LI => {
                      this.replaceIds(LI, II, ["id"])
                    })), LI;
                  case fI.Drag:
                  case fI.TouchMove:
                  case fI.MouseMove:
                    return LI.data.positions.forEach((LI => {
                      this.replaceIds(LI, II, ["id"])
                    })), LI;
                  case fI.ViewportResize:
                    return !1;
                  case fI.MediaInteraction:
                  case fI.MouseInteraction:
                  case fI.Scroll:
                  case fI.CanvasMutation:
                  case fI.Input:
                    return this.replaceIds(LI.data, II, ["id"]), LI;
                  case fI.StyleSheetRule:
                  case fI.StyleDeclaration:
                    return this.replaceIds(LI.data, II, ["id"]), this.replaceStyleIds(LI.data, II, ["styleId"]), LI;
                  case fI.Font:
                    return LI;
                  case fI.Selection:
                    return LI.data.cT.forEach((LI => {
                      this.replaceIds(LI, II, ["start", "end"])
                    })), LI;
                  case fI.AdoptedStyleSheet:
                    var eI;
                    return this.replaceIds(LI.data, II, ["id"]), this.replaceStyleIds(LI.data, II, ["styleIds"]), null === (eI = LI.data.styles) || void 0 === eI || eI.forEach((LI => {
                      this.replaceStyleIds(LI, II, ["styleId"])
                    })), LI
                }
            }
            return !1
          }
          replace(II, LI, eI, AI) {
            for (const XI of AI)(Array.isArray(LI[XI]) || "number" == typeof LI[XI]) && (LI[XI] = Array.isArray(LI[XI]) ? II.getIds(eI, LI[XI]) : II.getId(eI, LI[XI]));
            return LI
          }
          replaceIds(II, LI, eI) {
            return this.replace(this.crossOriginIframeMirror, II, LI, eI)
          }
          replaceStyleIds(II, LI, eI) {
            return this.replace(this.crossOriginIframeStyleMirror, II, LI, eI)
          }
          replaceIdOnNode(II, LI) {
            this.replaceIds(II, LI, ["id", "rootId"]), "childNodes" in II && II.childNodes.forEach((II => {
              this.replaceIdOnNode(II, LI)
            }))
          }
          patchRootIdOnNode(II, LI) {
            II.type === HI.Document || II.rootId || (II.rootId = LI), "childNodes" in II && II.childNodes.forEach((II => {
              this.patchRootIdOnNode(II, LI)
            }))
          }
          removeIframeById(II) {
            const LI = this.attachedIframes.get(II),
              eI = (null == LI ? void 0 : LI.element) || this.iframeElementsById.get(II) || this.mirror.wZ(II);
            if (this.iframeElementsById.delete(II), eI) {
              const II = eI.contentWindow,
                LI = this.attachedWindows.get(eI);
              LI && (LI.forEach((II => {
                const LI = this.nestedIframeListeners.get(II);
                LI && (Ke(II, "message", LI), this.nestedIframeListeners.delete(II)), this.crossOriginIframeMap.delete(II)
              })), this.attachedWindows.delete(eI)), II && this.nestedIframeListeners.has(II) && (Ke(II, "message", this.nestedIframeListeners.get(II)), this.nestedIframeListeners.delete(II)), II && this.crossOriginIframeMap.delete(II), this.iframes.delete(eI), this.disposeLoadListeners(eI), this.removePageHideListener(eI);
              const AI = this.attachedDocuments.get(eI);
              AI && (AI.forEach((II => {
                Se((() => this.mirror.removeNodeFromMap(II)))
              })), Se((() => xe(eI, AI))), this.attachedDocuments.delete(eI))
            }
            LI && this.attachedIframes.delete(II)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const II = [];
            this.attachedIframes.forEach(((LI, eI) => {
              this.mirror.has(eI) || II.push(eI)
            })), II.forEach((II => this.removeIframeById(II)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((II, LI) => {
              let {
                content: eI
              } = II;
              this.mirror.has(LI) ? this.mutationCb({
                adds: [{
                  parentId: LI,
                  nextId: null,
                  node: eI
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(LI)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && Ke(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((II, LI) => {
              Ke(LI, "message", II)
            })), this.nestedIframeListeners.clear();
            const II = new Set;
            this.iframeElementsById.forEach((LI => II.add(LI))), this.attachedIframes.forEach((LI => {
              let {
                element: eI
              } = LI;
              return II.add(eI)
            })), II.forEach((II => {
              this.disposeLoadListeners(II), this.removePageHideListener(II)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        LA = class {
          constructor(II) {
            XL(this, "shadowDoms", new WeakSet), XL(this, "mutationCb", void 0), XL(this, "scrollCb", void 0), XL(this, "bypassOptions", void 0), XL(this, "mirror", void 0), XL(this, "restoreHandlers", []), this.mutationCb = II.mutationCb, this.scrollCb = II.scrollCb, this.bypassOptions = II.bypassOptions, this.mirror = II.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(II, LI) {
            var eI, XI;
            if (!SL(II)) return;
            if (this.shadowDoms.has(II)) return;
            this.shadowDoms.add(II);
            const aI = null !== (eI = null === (XI = WI.host(II)) || void 0 === XI ? void 0 : XI.ownerDocument) && void 0 !== eI ? eI : LI,
              {
                observer: KI,
                buffer: SI
              } = Ve(AI(AI({}, this.bypassOptions), {}, {
                doc: aI,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), II);
            this.restoreHandlers.push({
              doc: aI,
              handler() {
                KI.disconnect(), SI.destroy(), SI.releaseCanvasManager();
                const II = Qe.indexOf(SI); - 1 !== II && Qe.splice(II, 1)
              }
            }), this.restoreHandlers.push({
              doc: aI,
              handler: Ee(AI(AI({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: II,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              II.adoptedStyleSheets && II.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(II.adoptedStyleSheets, this.mirror.getId(WI.host(II))), this.restoreHandlers.push({
                doc: aI,
                handler: te({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, II)
              })
            }), 0)
          }
          observeAttachShadow(II) {
            Se((() => {
              const LI = II.contentWindow,
                eI = II.contentDocument;
              LI && eI && this.patchAttachShadow(LI.Element, eI)
            }))
          }
          patchAttachShadow(II, LI) {
            const eI = this;
            this.restoreHandlers.push({
              doc: LI,
              handler: sI(II.prototype, "attachShadow", (function(II) {
                return function(AI) {
                  const XI = II.call(this, AI),
                    aI = WI.shadowRoot(this);
                  return aI && We(this) && eI.addShadowRoot(aI, LI), XI
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((II => {
              let {
                handler: LI
              } = II;
              try {
                LI()
              } catch (LI) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(II) {
            const LI = [];
            for (const eI of this.restoreHandlers)
              if (eI.doc === II) try {
                eI.handler()
              } catch (II) {} else LI.push(eI);
            this.restoreHandlers = LI
          }
        },
        eA = "skip-frame";

      function AA(II) {
        if ("object" != typeof II || null === II) return !1;
        const {
          x: LI,
          y: eI,
          width: AI,
          height: XI
        } = II;
        return Number.isFinite(LI) && Number.isFinite(eI) && Number.isFinite(AI) && Number.isFinite(XI) && AI >= 0 && XI >= 0
      }
      for (var XA = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", aA = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), KA = 0; 64 > KA; KA++) aA[XA.charCodeAt(KA)] = KA;
      var SA = function(II) {
          var LI, eI = new Uint8Array(II),
            AI = eI.length,
            XI = "";
          for (LI = 0; AI > LI; LI += 3) XI += XA[eI[LI] >> 2], XI += XA[(3 & eI[LI]) << 4 | eI[LI + 1] >> 4], XI += XA[(15 & eI[LI + 1]) << 2 | eI[LI + 2] >> 6], XI += XA[63 & eI[LI + 2]];
          return AI % 3 == 2 ? XI = XI.substring(0, XI.length - 1) + "=" : AI % 3 == 1 && (XI = XI.substring(0, XI.length - 2) + "=="), XI
        },
        fA = !1,
        GA = new Map,
        uA = (II, LI, eI) => {
          if (!II || !HA(II, LI) && "object" != typeof II) return;
          const AI = function(II, LI) {
            let eI = GA.get(II);
            return eI || (eI = new Map, GA.set(II, eI)), eI.has(LI) || eI.set(LI, []), eI.get(LI)
          }(eI, II.constructor.name);
          let XI = AI.indexOf(II);
          return -1 === XI && (XI = AI.length, AI.push(II)), XI
        };

      function yA(II, LI, eI, AI) {
        if (II instanceof Array) return II.map((II => yA(II, LI, eI, AI)));
        if (null === II) return II;
        if (II instanceof Float32Array || II instanceof Float64Array || II instanceof Int32Array || II instanceof Uint32Array || II instanceof Uint8Array || II instanceof Uint16Array || II instanceof Int16Array || II instanceof Int8Array || II instanceof Uint8ClampedArray) return {
          rr_type: II.constructor.name,
          args: [Object.values(II)]
        };
        if (II instanceof ArrayBuffer) return {
          rr_type: II.constructor.name,
          base64: SA(II)
        };
        if (II instanceof DataView) return {
          rr_type: II.constructor.name,
          args: [yA(II.buffer, LI, eI, AI), II.byteOffset, II.byteLength]
        };
        if (II instanceof HTMLImageElement) {
          const LI = II.constructor.name,
            {
              src: eI
            } = II;
          return {
            rr_type: LI,
            src: eI
          }
        }
        if (II instanceof HTMLCanvasElement) {
          const LI = "HTMLImageElement";
          let eI;
          try {
            eI = II.toDataURL(AI.type, AI.quality)
          } catch (II) {
            throw function(II) {
              "SecurityError" === (null == II ? void 0 : II.name) ? fA || (fA = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", II)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", II)
            }(II), II
          }
          return {
            rr_type: LI,
            src: eI
          }
        }
        return II instanceof ImageData ? {
          rr_type: II.constructor.name,
          args: [yA(II.data, LI, eI, AI), II.width, II.height]
        } : HA(II, LI) || "object" == typeof II ? {
          rr_type: II.constructor.name,
          index: uA(II, LI, eI)
        } : II
      }
      var TA = (II, LI, eI, AI) => II.map((II => yA(II, LI, eI, AI))),
        HA = (II, LI) => {
          const eI = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((II => "function" == typeof LI[II]));
          return Boolean(eI.find((eI => II instanceof LI[eI])))
        },
        vA = ["webgl", "webgl2"];

      function cA(II) {
        return "nodeType" in II
      }

      function JA(II, LI, eI, XI) {
        const aI = [];
        try {
          if (XI) {
            const XI = function(II, LI, eI) {
              const XI = II.GPUCanvasContext;
              if ((null == XI ? void 0 : XI.prototype) && "function" == typeof XI.prototype.configure) return sI(XI.prototype, "configure", (function(XI) {
                return function(aI) {
                  const KI = function(II) {
                    const {
                      canvas: LI
                    } = II;
                    return LI && "object" == typeof LI ? LI : null
                  }(this);
                  if (!KI || cA(KI) && he(KI, LI, eI, !0)) return XI.call(this, aI);
                  cA(KI) && !("__context" in KI) && (KI.__context = "webgpu");
                  const SI = function(II) {
                    const LI = II.GPUTextureUsage;
                    return LI ? LI.COPY_SRC | LI.RENDER_ATTACHMENT : null
                  }(II);
                  return XI.call(this, null !== SI && aI ? AI(AI({}, aI), {}, {
                    usage: "number" == typeof aI.usage ? aI.usage | SI : SI
                  }) : aI)
                }
              }))
            }(II, LI, eI);
            XI && aI.push(XI)
          }
          const KI = sI(II.HTMLCanvasElement.prototype, "getContext", (function(II) {
            return function(AI) {
              const aI = function(II) {
                return "experimental-webgl" === II ? "webgl" : II
              }(AI);
              for (var KI = arguments.length, SI = new Array(KI > 1 ? KI - 1 : 0), fI = 1; fI < KI; fI++) SI[fI - 1] = arguments[fI];
              if (!he(this, LI, eI, !0) && ("__context" in this || (this.__context = aI), XI && vA.includes(aI)))
                if (SI[0] && "object" == typeof SI[0]) {
                  const II = SI[0];
                  II.preserveDrawingBuffer || (II.preserveDrawingBuffer = !0)
                } else SI.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return II.apply(this, [AI, ...SI])
            }
          }));
          aI.push(KI)
        } catch (II) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          aI.forEach((II => II()))
        }
      }

      function BA(II, LI, eI, AI, XI, aI, KI) {
        const SI = [],
          fI = Object.getOwnPropertyNames(II);
        for (const GI of fI)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(GI)) try {
            if ("function" != typeof II[GI]) continue;
            const fI = sI(II, GI, (function(II) {
              return function() {
                for (var SI = arguments.length, fI = new Array(SI), uI = 0; uI < SI; uI++) fI[uI] = arguments[uI];
                const yI = II.apply(this, fI);
                if (uA(yI, aI, this), this.canvas && "tagName" in this.canvas && !he(this.canvas, AI, XI, !0)) {
                  let AI;
                  try {
                    AI = TA(fI, aI, this, KI)
                  } catch (II) {}
                  AI && eI(this.canvas, {
                    type: LI,
                    property: GI,
                    args: AI
                  })
                }
                return yI
              }
            }));
            SI.push(fI)
          } catch (aI) {
            const KI = Te(II, GI, {
              set(II) {
                this.canvas && "tagName" in this.canvas && !he(this.canvas, AI, XI, !0) && eI(this.canvas, {
                  type: LI,
                  property: GI,
                  args: [II],
                  setter: !0
                })
              }
            });
            SI.push(KI)
          }
        return SI
      }
      var hA = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        pA = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", hA], {
          type: "text/javascript;charset=utf-8"
        });

      function zA(II) {
        let LI;
        try {
          if (LI = pA && (self.URL || self.webkitURL).createObjectURL(pA), !LI) throw "";
          const eI = new Worker(LI, {
            name: null == II ? void 0 : II.name
          });
          return eI.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(LI)
          })), eI
        } catch (LI) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(hA), {
            name: null == II ? void 0 : II.name
          })
        }
      }
      var dA = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function CA(II) {
        for (var LI = arguments.length, eI = new Array(LI > 1 ? LI - 1 : 0), AI = 1; AI < LI; AI++) eI[AI - 1] = arguments[AI];
        console.warn(`[replay] canvas capture: ${II}`, ...eI)
      }
      var wA, mA, UA, sA = class {
          onFullSnapshot() {
            var II;
            null === (II = this.resetFrameDedup) || void 0 === II || II.call(this)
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
          constructor(II) {
            XL(this, "pendingCanvasMutations", new Map), XL(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), XL(this, "mirror", void 0), XL(this, "mutationCb", void 0), XL(this, "resetObservers", void 0), XL(this, "frozen", !1), XL(this, "locked", !1), XL(this, "rafIdTimestamp", null), XL(this, "rafIdFlush", null), XL(this, "refCount", 0), XL(this, "torndown", !1), XL(this, "resetFrameDedup", null), XL(this, "processMutation", ((II, LI) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(II) || this.pendingCanvasMutations.set(II, []), this.pendingCanvasMutations.get(II).push(LI)
            }));
            const {
              sampling: LI = "all",
              win: eI,
              blockClass: AI,
              blockSelector: XI,
              recordCanvas: aI,
              dataURLOptions: KI,
              resolutionScale: SI,
              canvasMasking: fI
            } = II;
            this.mutationCb = II.mutationCb, this.mirror = II.mirror, aI && "all" === LI && this.initCanvasMutationObserver(eI, AI, XI, KI), aI && "number" == typeof LI && this.initCanvasFPSObserver(LI, eI, AI, XI, {
              dataURLOptions: KI,
              resolutionScale: SI,
              canvasMasking: fI
            })
          }
          initCanvasFPSObserver(II, LI, eI, AI, XI) {
            var KI = this;
            if (!("OffscreenCanvas" in LI)) return void CA("disabled because this browser does not support OffscreenCanvas");
            const SI = "number" == typeof XI.resolutionScale && Number.isFinite(XI.resolutionScale) ? Math.min(1, Math.max(.1, XI.resolutionScale)) : 1,
              fI = JA(LI, eI, AI, !0),
              GI = new Map;
            let uI;
            try {
              uI = new zA
            } catch (II) {
              return CA(`disabled because the encode worker did not start. ${dA}`, II), void fI()
            }
            let TI = !1;
            uI.onerror = II => {
              var LI;
              TI = !0, CA(`stopped because the encode worker failed. ${dA}`, II), cancelAnimationFrame(JI), null === (LI = uI.terminate) || void 0 === LI || LI.call(uI), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              uI.postMessage({
                resetFrameDedup: !0
              })
            }, uI.onmessage = II => {
              const {
                id: LI
              } = II.data;
              if (GI.set(LI, !1), !("base64" in II.data)) return;
              const {
                base64: eI,
                type: AI,
                displayWidth: XI,
                displayHeight: aI
              } = II.data;
              this.mutationCb({
                id: LI,
                type: yI["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, XI, aI]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: eI
                      }],
                      type: AI
                    }]
                  }, 0, 0, XI, aI]
                }],
                displayWidth: XI,
                displayHeight: aI
              })
            };
            let HI = !1,
              vI = !1;
            const cI = 1e3 / II;
            let JI, BI = 0;
            const hI = II => {
              var fI;
              TI || (BI && cI > II - BI || (BI = II, (() => {
                const II = [],
                  XI = LI => {
                    try {
                      LI.querySelectorAll("canvas").forEach((LI => {
                        he(LI, eI, AI, !0) || II.push(LI)
                      })), LI.querySelectorAll("*").forEach((II => {
                        II.shadowRoot && XI(II.shadowRoot)
                      }))
                    } catch (II) {}
                  };
                return XI(LI.document), II
              })().forEach((fI = aI((function*(II) {
                const LI = KI.mirror.getId(II);
                if (-1 !== LI && !GI.get(LI) && 0 !== II.width && 0 !== II.height) {
                  GI.set(LI, !0);
                  try {
                    if (["webgl", "webgl2"].includes(II.__context)) {
                      var eI, AI;
                      const XI = II.getContext(II.__context);
                      if (null == XI || null === (eI = XI.isContextLost) || void 0 === eI ? void 0 : eI.call(XI)) return void GI.set(LI, !1);
                      !1 === (null == XI || null === (AI = XI.getContextAttributes()) || void 0 === AI ? void 0 : AI.preserveDrawingBuffer) && XI.clear(XI.COLOR_BUFFER_BIT)
                    }
                    const aI = II.clientWidth || II.width,
                      KI = II.clientHeight || II.height,
                      fI = Math.max(1, Math.round(aI * SI)),
                      yI = Math.max(1, Math.round(KI * SI)),
                      TI = function(II, LI, eI, AI, XI, aI) {
                        if (!II || "function" != typeof II.regionsFn) return;
                        let KI;
                        try {
                          KI = II.regionsFn(LI)
                        } catch (II) {
                          return eA
                        }
                        if (void 0 === KI) return;
                        if (!Array.isArray(KI) || !KI.every(AA)) return eA;
                        const SI = eI / XI,
                          fI = AI / aI;
                        return KI.filter((II => II.width > 0 && II.height > 0)).map((II => {
                          const LI = Math.floor(II.x * SI),
                            eI = Math.floor(II.y * fI);
                          return {
                            x: LI,
                            y: eI,
                            width: Math.ceil((II.x + II.width) * SI) - LI,
                            height: Math.ceil((II.y + II.height) * fI) - eI
                          }
                        }))
                      }(XI.canvasMasking, II, fI, yI, aI, KI);
                    if ("skip-frame" === TI) return HI || (HI = !0, CA("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void GI.set(LI, !1);
                    const vI = yield createImageBitmap(II, 1 > SI ? {
                      resizeWidth: fI,
                      resizeHeight: yI,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: fI,
                      resizeHeight: yI
                    });
                    uI.postMessage({
                      id: LI,
                      bitmap: vI,
                      width: fI,
                      height: yI,
                      displayWidth: aI,
                      displayHeight: KI,
                      dataURLOptions: XI.dataURLOptions,
                      maskRegions: TI
                    }, [vI])
                  } catch (II) {
                    vI || (vI = !0, CA("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", II)), GI.set(LI, !1)
                  }
                }
              })), function(II) {
                return fI.apply(this, arguments)
              }))), JI = requestAnimationFrame(hI))
            };
            JI = requestAnimationFrame(hI), this.resetObservers = () => {
              var II;
              fI(), cancelAnimationFrame(JI), null === (II = uI.terminate) || void 0 === II || II.call(uI), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(II, LI, eI, AI) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const XI = JA(II, LI, eI, !1),
              aI = function(II, LI, eI, AI, XI) {
                const aI = [],
                  KI = Object.getOwnPropertyNames(LI.CanvasRenderingContext2D.prototype);
                for (const SI of KI) try {
                  if ("function" != typeof LI.CanvasRenderingContext2D.prototype[SI]) continue;
                  const KI = sI(LI.CanvasRenderingContext2D.prototype, SI, (function(aI) {
                    return function() {
                      for (var KI = arguments.length, fI = new Array(KI), GI = 0; GI < KI; GI++) fI[GI] = arguments[GI];
                      return he(this.canvas, eI, AI, !0) || setTimeout((() => {
                        let eI;
                        try {
                          eI = TA(fI, LI, this, XI)
                        } catch (II) {
                          return
                        }
                        II(this.canvas, {
                          type: yI["2D"],
                          property: SI,
                          args: eI
                        })
                      }), 0), aI.apply(this, fI)
                    }
                  }));
                  aI.push(KI)
                } catch (XI) {
                  const KI = Te(LI.CanvasRenderingContext2D.prototype, SI, {
                    set(LI) {
                      he(this.canvas, eI, AI, !0) || II(this.canvas, {
                        type: yI["2D"],
                        property: SI,
                        args: [LI],
                        setter: !0
                      })
                    }
                  });
                  aI.push(KI)
                }
                return () => {
                  aI.forEach((II => II()))
                }
              }(this.processMutation.bind(this), II, LI, eI, AI),
              KI = function(II, LI, eI, AI, XI) {
                const aI = [];
                return void 0 !== LI.WebGLRenderingContext && aI.push(...BA(LI.WebGLRenderingContext.prototype, yI.WebGL, II, eI, AI, LI, XI)), void 0 !== LI.WebGL2RenderingContext && aI.push(...BA(LI.WebGL2RenderingContext.prototype, yI.WebGL2, II, eI, AI, LI, XI)), () => {
                  aI.forEach((II => II()))
                }
              }(this.processMutation.bind(this), II, LI, eI, AI);
            this.resetObservers = () => {
              XI(), aI(), KI()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const II = LI => {
              this.rafStamps.latestId = LI, this.rafIdTimestamp = requestAnimationFrame(II)
            };
            this.rafIdTimestamp = requestAnimationFrame(II)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((II, LI) => {
              const eI = this.mirror.getId(LI);
              this.flushPendingCanvasMutationFor(LI, eI)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(II, LI) {
            if (this.frozen || this.locked) return;
            const eI = this.pendingCanvasMutations.get(II);
            if (!eI || -1 === LI) return;
            const AI = eI.map((II => function(II, LI) {
                if (null == II) return {};
                var eI, AI, XI = function(II, LI) {
                  if (null == II) return {};
                  var eI = {};
                  for (var AI in II)
                    if ({}.hasOwnProperty.call(II, AI)) {
                      if (LI.includes(AI)) continue;
                      eI[AI] = II[AI]
                    } return eI
                }(II, LI);
                if (Object.getOwnPropertySymbols) {
                  var aI = Object.getOwnPropertySymbols(II);
                  for (AI = 0; aI.length > AI; AI++) LI.includes(eI = aI[AI]) || {}.propertyIsEnumerable.call(II, eI) && (XI[eI] = II[eI])
                }
                return XI
              }(II, KI))),
              {
                type: XI
              } = eI[0];
            this.mutationCb({
              id: LI,
              type: XI,
              commands: AI
            }), this.pendingCanvasMutations.delete(II)
          }
        },
        WA = class {
          constructor(II) {
            var LI;
            XL(this, "trackedLinkElements", new WeakSet), XL(this, "pendingDeferredSheets", new Set), XL(this, "mutationCb", void 0), XL(this, "adoptedStyleSheetCb", void 0), XL(this, "maskAllElementAttributes", void 0), XL(this, "maskAttributeFn", void 0), XL(this, "styleMirror", new Ue), this.mutationCb = II.mutationCb, this.adoptedStyleSheetCb = II.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (LI = II.maskAllElementAttributes) && void 0 !== LI && LI, this.maskAttributeFn = II.maskAttributeFn
          }
          attachLinkElement(II, LI) {
            "_cssText" in LI.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: LI.id,
                attributes: LI.attributes
              }]
            }), this.trackLinkElement(II)
          }
          beginDeferredLinkInlining(II, LI) {
            if (-1 === LI || !II.isConnected) return null;
            let eI = null,
              AI = null;
            try {
              AI = II.sheet, AI && (eI = function(II) {
                const LI = [];
                let eI = !1,
                  AI = null;
                const XI = new Map;

                function aI(II) {
                  const XI = LI.pop();
                  if ("group" === XI.kind) {
                    if (null === II) {
                      for (; LI.length > 0 && "group" === LI[LI.length - 1].kind;) LI.pop();
                      return void aI(null)
                    }
                    const eI = LI[LI.length - 1];
                    return eI.parts.push(II), void(eI.index += 1)
                  }
                  if (!XI.importRule) return eI = !0, void(AI = II);
                  KI(LI[LI.length - 1], XI.importRule, II)
                }

                function KI(II, LI, eI) {
                  try {
                    let XI;
                    try {
                      XI = eI || GL(LI)
                    } catch (II) {
                      XI = LI.cssText
                    }
                    try {
                      var AI;
                      XI && (null === (AI = LI.styleSheet) || void 0 === AI ? void 0 : AI.href) && (XI = lL(XI, LI.styleSheet.href))
                    } catch (II) {}
                    XI && II.parts.push(XI), II.index += 1
                  } catch (II) {
                    aI(null)
                  }
                }

                function SI(II) {
                  const eI = II.rules[II.index];
                  if ("sheet" === II.kind && vL(eI)) {
                    const AI = XI.get(eI);
                    return null === AI ? (II.parts.push(eI.cssText), void(II.index += 1)) : AI ? void LI.push({
                      kind: "sheet",
                      sheet: AI.sheet,
                      rules: AI.rules,
                      sheetHref: AI.sheetHref,
                      index: 0,
                      parts: [],
                      importRule: eI
                    }) : void KI(II, eI, null)
                  }
                  if (function(II, eI) {
                      try {
                        const AI = function(II) {
                          const LI = II;
                          if (!LI.cssRules || 0 === LI.cssRules.length) return null;
                          if (LI.media && "string" == typeof LI.media.mediaText) return `@media ${LI.media.mediaText} {`;
                          if (cL(II)) {
                            if ("number" == typeof LI.type && 1 !== LI.type) return null;
                            const eI = LI.style ? LI.style.cssText : "";
                            return `${II.selectorText} {${eI?" "+eI:""}`
                          }
                          if ("containerName" in LI) return "string" != typeof LI.containerQuery || LI.containerName && !JL.test(LI.containerName) ? null : `@container ${LI.containerName?`${LI.containerName} `:""}${LI.containerQuery} {`;
                          if ("string" == typeof LI.conditionText) {
                            let AI = "";
                            try {
                              var eI;
                              AI = (null === (eI = II.constructor) || void 0 === eI ? void 0 : eI.name) || ""
                            } catch (II) {
                              return null
                            }
                            return "" === AI || "Object" === AI || "CSSSupportsRule" === AI ? `@supports ${LI.conditionText} {` : null
                          }
                          return "string" == typeof LI.name ? "keyText" in LI.cssRules[0] ? JL.test(LI.name) ? `@keyframes ${LI.name} {` : null : "" === LI.name ? "@layer {" : BL.test(LI.name) ? `@layer ${LI.name} {` : null : null
                        }(II);
                        if (null === AI) return !1;
                        const XI = eI.sheetHref;
                        return LI.push({
                          kind: "group",
                          rules: Array.from(II.cssRules),
                          sheetHref: XI,
                          index: 0,
                          parts: [],
                          prelude: XI ? lL(AI, XI) : AI,
                          fixColons: "sheet" === eI.kind && cL(II) && II.selectorText.includes(":")
                        }), !0
                      } catch (II) {
                        return !1
                      }
                    }(eI, II)) return;
                  let AI = eI.cssText;
                  "sheet" === II.kind && cL(eI) && eI.selectorText.includes(":") && (AI = HL(AI)), II.parts.push(II.sheetHref ? lL(AI, II.sheetHref) : AI), II.index += 1
                }
                return function(II) {
                  try {
                    const eI = II.rules || II.cssRules;
                    if (!eI) return !1;
                    PI(eI);
                    let AI = II.href;
                    !AI && II.ownerNode && (AI = II.ownerNode.baseURI);
                    const aI = Array.from(eI);
                    return LI.push({
                        kind: "sheet",
                        sheet: II,
                        rules: aI,
                        sheetHref: AI,
                        index: 0,
                        parts: [],
                        importRule: null
                      }),
                      function(II, LI) {
                        const eI = [{
                          sheet: LI,
                          rules: II,
                          index: 0
                        }];
                        for (; eI.length > 0;) {
                          const LI = eI[eI.length - 1];
                          if (LI.index >= LI.rules.length) {
                            eI.pop();
                            continue
                          }
                          const AI = LI.rules[LI.index];
                          if (LI.index += 1, !vL(AI) || XI.has(AI)) continue;
                          let aI = null;
                          try {
                            aI = AI.styleSheet
                          } catch (II) {
                            XI.set(AI, null);
                            continue
                          }
                          if (aI && !eI.some((II => II.sheet === aI))) try {
                            const II = aI.rules || aI.cssRules;
                            if (!II) continue;
                            PI(II);
                            let LI = aI.href;
                            !LI && aI.ownerNode && (LI = aI.ownerNode.baseURI);
                            const KI = Array.from(II);
                            XI.set(AI, {
                              sheet: aI,
                              rules: KI,
                              sheetHref: LI
                            }), eI.push({
                              sheet: aI,
                              rules: KI,
                              index: 0
                            })
                          } catch (II) {}
                        }
                      }(aI, II), !0
                  } catch (II) {
                    return !1
                  }
                }(II) || (eI = !0), {
                  advance(II) {
                    if (eI) return !0;
                    const XI = FI();
                    let KI = II > 0 ? II : 1;
                    try {
                      for (; !eI && KI > 0;) {
                        const eI = LI[LI.length - 1];
                        if (eI.index >= eI.rules.length) {
                          let LI = null;
                          try {
                            if ("group" === eI.kind) {
                              const II = eI.prelude + eI.parts.join("") + "}";
                              LI = eI.fixColons ? HL(II) : II
                            } else LI = fL(eI.parts.join(""))
                          } catch (II) {}
                          aI(LI)
                        } else {
                          KI -= 1;
                          try {
                            SI(eI)
                          } catch (II) {
                            aI(null)
                          }
                        }
                      }
                    } catch (II) {
                      eI = !0, AI = null
                    } finally {
                      kI(FI() - XI)
                    }
                    return eI
                  },
                  text: () => eI ? AI : null,
                  remainingRules() {
                    if (eI) return 0;
                    let II = 0;
                    for (const eI of LI) II += eI.rules.length - eI.index;
                    return II
                  }
                }
              }(AI))
            } catch (II) {}
            if (!eI || !AI) return LL(), null;
            const XI = eI;
            let aI = !1;
            const KI = {
              sheet: AI,
              invalidate() {
                aI = !0
              }
            };
            this.pendingDeferredSheets.add(KI);
            let SI = !1;
            return {
              advance: eI => {
                if (SI) return !0;
                const fI = FI(),
                  GI = OI();
                let uI = !0;
                try {
                  if (aI) return SI = !0, LL(), !0;
                  if (!XI.advance(eI)) return uI = !1, !1;
                  SI = !0;
                  const KI = XI.text();
                  if (!II.isConnected) return !0;
                  let fI = null;
                  try {
                    fI = II.sheet
                  } catch (II) {}
                  return fI !== AI ? (LL(), !0) : KI ? (this.emitCssTextMutation(II, LI, KI), !0) : (LL(), !0)
                } finally {
                  uI && this.pendingDeferredSheets.delete(KI), MI(yI = FI() - fI, null != (TI = GI) ? TI : lI) || (RI.totalMs += yI, yI > RI.slowestSliceMs && (RI.slowestSliceMs = yI))
                }
                var yI, TI
              },
              remainingRules: () => XI.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(KI)
              }
            }
          }
          onCssomSheetMutation(II) {
            if (II && 0 !== this.pendingDeferredSheets.size)
              for (const LI of this.pendingDeferredSheets) LI.sheet === II && (this.pendingDeferredSheets.delete(LI), LI.invalidate())
          }
          inlineDeferredLinkElement(II, LI) {
            var eI;
            null === (eI = this.beginDeferredLinkInlining(II, LI)) || void 0 === eI || eI.advance(1 / 0)
          }
          emitCssTextMutation(II, LI, eI) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: LI,
                attributes: {
                  _cssText: CL({
                    element: II,
                    name: "_cssText",
                    value: eI,
                    maskAllElementAttributes: this.maskAllElementAttributes,
                    maskAttributeFn: this.maskAttributeFn
                  })
                }
              }]
            })
          }
          trackLinkElement(II) {
            this.trackedLinkElements.has(II) || (this.trackedLinkElements.add(II), this.trackStylesheetInLinkElement(II))
          }
          adoptStyleSheets(II, LI) {
            if (0 === II.length) return;
            const eI = {
                id: LI,
                styleIds: []
              },
              AI = [];
            for (const XI of II) {
              let II;
              if (this.styleMirror.has(XI)) II = this.styleMirror.getId(XI);
              else {
                const LI = this.styleMirror.add(XI);
                II = LI;
                const eI = FI();
                try {
                  bI((() => {
                    try {
                      const II = XI.rules || XI.cssRules;
                      II && PI(II)
                    } catch (II) {}
                    AI.push({
                      styleId: LI,
                      rules: Array.from(XI.rules || CSSRule, ((II, LI) => ({
                        rule: TL(II, XI.href),
                        index: LI
                      })))
                    })
                  }))
                } finally {
                  kI(FI() - eI)
                }
              }
              eI.styleIds.push(II)
            }
            AI.length > 0 && (eI.styles = AI), this.adoptedStyleSheetCb(eI)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), bL.forEach((II => II.abort())), bL.clear()
          }
          trackStylesheetInLinkElement(II) {}
        },
        FA = class {
          constructor() {
            XL(this, "nodeMap", new WeakMap), XL(this, "active", !1)
          }
          inOtherBuffer(II, LI) {
            const eI = this.nodeMap.get(II);
            return eI && Array.from(eI).some((II => II !== LI))
          }
          add(II, LI) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(II, (this.nodeMap.get(II) || new Set).add(LI))
          }
          destroy() {}
        },
        lA = !1;
      try {
        if (2 !== Array.from([1], (II => 2 * II))[0]) {
          var nA;
          const II = document.createElement("iframe");
          document.body.appendChild(II), Array.from = (null === (nA = II.contentWindow) || void 0 === nA ? void 0 : nA.Array.from) || Array.from, document.body.removeChild(II)
        }
      } catch (II) {
        console.debug("Unable to override Array.from", II)
      }
      var DA = new hL,
        OA = new Set([fI.Mutation, fI.MediaInteraction, fI.StyleSheetRule, fI.CanvasMutation, fI.Font, fI.Log, fI.StyleDeclaration, fI.AdoptedStyleSheet]);

      function MA(II) {
        const LI = window;
        if ("function" == typeof LI.requestIdleCallback) {
          const eI = LI.requestIdleCallback(II, {
            timeout: 2e3
          });
          return {
            cancel() {
              var II;
              return null === (II = LI.cancelIdleCallback) || void 0 === II ? void 0 : II.call(LI, eI)
            }
          }
        }
        const eI = setTimeout(II, 250);
        return {
          cancel: () => clearTimeout(eI)
        }
      }

      function NA() {
        let II, LI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          eI = !1,
          XI = !1;
        const {
          emit: aI,
          checkoutEveryNms: KI,
          checkoutEveryNth: GI,
          blockClass: uI = "rr-block",
          blockSelector: yI = null,
          ignoreClass: TI = "rr-ignore",
          ignoreSelector: HI = null,
          maskTextClass: vI = "rr-mask",
          maskTextSelector: cI = null,
          inlineStylesheet: JI = !0,
          inlineStylesheetBudgetRules: BI,
          maskAllInputs: hI,
          maskInputOptions: pI,
          slimDOMOptions: zI,
          maskInputFn: dI,
          maskTextFn: CI,
          maskAllElementAttributes: wI = !1,
          maskAttributeFn: mI,
          hooks: UI,
          packFn: sI,
          sampling: FI = {},
          dataURLOptions: lI = {},
          canvasResolutionScale: nI,
          canvasMasking: OI,
          mousemoveWait: MI,
          recordDOM: NI = !0,
          recordCanvas: ZI = !1,
          recordCrossOriginIframes: jI = !1,
          recordAfter: QI = ("DOMContentLoaded" === LI.recordAfter ? LI.recordAfter : "load"),
          userTriggeredOnInput: iI = !1,
          collectFonts: VI = !1,
          inlineImages: EI = !1,
          plugins: xI,
          keepIframeSrcFn: YI = () => !1,
          ignoreCSSAttributes: rI = new Set([]),
          attributeFilter: RI,
          errorHandler: gI
        } = LI;
        ! function(II) {
          le = II
        }(gI);
        const PI = AI({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, lI),
          bI = !jI || window.parent === window;
        let kI = !1;
        if (!bI) try {
          window.parent.document && (kI = !1)
        } catch (LI) {
          kI = !0
        }
        if (bI && !aI) throw new Error("emit function is required");
        if (!bI && !kI) return () => {};
        void 0 !== MI && void 0 === FI.mousemove && (FI.mousemove = MI), DA.reset();
        const oI = !0 === hI ? {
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
          } : void 0 !== pI ? pI : {
            password: !0
          },
          LL = Ae(void 0 !== zI && zI);
        let AL;
        ! function() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in II && !II.NodeList.prototype.forEach && (II.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in II && !II.DOMTokenList.prototype.forEach && (II.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let XL = 0;
        const aL = new Map;
        let KL, SL;
        const fL = II => {
          for (const LI of xI || []) LI.eventProcessor && (II = LI.eventProcessor(II));
          return sI && !kI && (II = sI(II)), II
        };
        wA = (II, LI) => {
          var eI;
          const AI = II;
          if (AI.timestamp = He(), !(null === (eI = Qe[0]) || void 0 === eI ? void 0 : eI.isFrozen()) || AI.type === SI.FullSnapshot || AI.type === SI.IncrementalSnapshot && OA.has(AI.data.source) || Qe.forEach((II => II.unfreeze())), bI) null == aI || aI(fL(AI), LI);
          else if (kI) {
            const II = {
              type: "rrweb",
              event: fL(AI),
              origin: window.location.origin,
              isCheckout: LI
            };
            window.parent.postMessage(II, "*")
          }
          if (AI.type === SI.FullSnapshot) AL = AI, XL = 0;
          else if (AI.type === SI.IncrementalSnapshot) {
            if (AI.data.source === fI.Mutation && AI.data.isAttachIframe) return;
            XL++, (GI && XL >= GI || KI && AI.timestamp - AL.timestamp > KI) && mA(!0)
          }
        };
        const GL = II => {
            if (II.removes && II.removes.length > 0) {
              const LI = II.adds.length > 0 ? new Set(II.adds.map((II => II.node.id))) : null,
                eI = new Set;
              if (II.adds.length > 0)
                for (const AI of II.adds) {
                  const II = DA.wZ(AI.node.id);
                  II && "IFRAME" === II.nodeName && eI.add(II)
                }
              II.removes.forEach((II => {
                let {
                  id: AI
                } = II;
                if (LI && LI.has(AI)) return;
                const XI = HL.getIframeElementById(AI);
                XI && eI.has(XI) ? HL.forgetIframeId(AI) : (null == KL || KL(AI), HL.removeIframeById(AI))
              })), null == SL || SL(), HL.cleanupDetachedIframes()
            }
            wA({
              type: SI.IncrementalSnapshot,
              data: AI({
                source: fI.Mutation
              }, II)
            })
          },
          uL = II => wA({
            type: SI.IncrementalSnapshot,
            data: AI({
              source: fI.Scroll
            }, II)
          }),
          yL = II => wA({
            type: SI.IncrementalSnapshot,
            data: AI({
              source: fI.CanvasMutation
            }, II)
          }),
          TL = new WA({
            mutationCb: GL,
            adoptedStyleSheetCb: II => wA({
              type: SI.IncrementalSnapshot,
              data: AI({
                source: fI.AdoptedStyleSheet
              }, II)
            }),
            maskAllElementAttributes: wI,
            maskAttributeFn: mI
          }),
          HL = new IA({
            mirror: DA,
            mutationCb: GL,
            stylesheetManager: TL,
            recordCrossOriginIframes: jI,
            wrappedEmit: wA
          });
        for (const AI of xI || []) AI.getMirror && AI.getMirror({
          nodeMirror: DA,
          crossOriginIframeMirror: HL.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: HL.crossOriginIframeStyleMirror
        });
        const vL = new FA,
          cL = null == OI ? void 0 : OI.configured;
        UA = new sA({
          recordCanvas: ZI,
          mutationCb: yL,
          win: window,
          blockClass: uI,
          blockSelector: yI,
          mirror: DA,
          sampling: FI.canvas,
          dataURLOptions: PI,
          resolutionScale: nI,
          canvasMasking: OI
        });
        const JL = new LA({
          mutationCb: GL,
          scrollCb: uL,
          bypassOptions: {
            blockClass: uI,
            blockSelector: yI,
            maskTextClass: vI,
            maskTextSelector: cI,
            inlineStylesheet: JI,
            maskInputOptions: oI,
            dataURLOptions: PI,
            maskTextFn: CI,
            maskInputFn: dI,
            maskAllElementAttributes: wI,
            maskAttributeFn: mI,
            recordCanvas: ZI,
            canvasMaskingConfigured: cL,
            inlineImages: EI,
            sampling: FI,
            slimDOMOptions: LL,
            iframeManager: HL,
            stylesheetManager: TL,
            canvasManager: UA,
            keepIframeSrcFn: YI,
            processedNodeManager: vL,
            attributeFilter: RI
          },
          mirror: DA
        });
        mA = function() {
          let LI = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (NI) {
            qI(BI);
            try {
              if (wA({
                  type: SI.Meta,
                  data: {
                    href: window.location.href,
                    width: Je(),
                    height: ce()
                  }
                }, LI), eI) return;
              null == II || II.cancel(), II = void 0, TL.reset(), JL.init(), Qe.forEach((II => II.lock()));
              let AI = null,
                XI = [];
              try {
                AI = function(II, LI) {
                  const {
                    mirror: eI = new hL,
                    blockClass: AI = "rr-block",
                    blockSelector: XI = null,
                    maskTextClass: aI = "rr-mask",
                    maskTextSelector: KI = null,
                    inlineStylesheet: SI = !0,
                    inlineImages: fI = !1,
                    recordCanvas: GI = !1,
                    canvasMaskingConfigured: uI,
                    maskAllInputs: yI = !1,
                    maskTextFn: TI,
                    maskInputFn: HI,
                    maskAllElementAttributes: vI = !1,
                    maskAttributeFn: cI,
                    slimDOM: JI = !1,
                    dataURLOptions: BI,
                    preserveWhiteSpace: hI,
                    onSerialize: pI,
                    onIframeLoad: zI,
                    iframeLoadTimeout: dI,
                    onIframeListenerRegistered: CI,
                    onStylesheetLoad: wI,
                    stylesheetLoadTimeout: mI,
                    keepIframeSrcFn: UI = () => !1,
                    maxDepth: sI,
                    inlineStylesheetBudgetRules: WI
                  } = LI || {}, FI = !0 === yI ? {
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
                  } : !1 === yI ? {
                    password: !0
                  } : yI, lI = Ae(JI);
                  qI(WI);
                  try {
                    return ee(II, {
                      doc: II,
                      mirror: eI,
                      blockClass: AI,
                      blockSelector: XI,
                      maskTextClass: aI,
                      maskTextSelector: KI,
                      skipChild: !1,
                      inlineStylesheet: SI,
                      maskInputOptions: FI,
                      maskTextFn: TI,
                      maskInputFn: HI,
                      maskAllElementAttributes: vI,
                      maskAttributeFn: cI,
                      slimDOMOptions: lI,
                      dataURLOptions: BI,
                      inlineImages: fI,
                      recordCanvas: GI,
                      canvasMaskingConfigured: uI,
                      preserveWhiteSpace: hI,
                      onSerialize: pI,
                      onIframeLoad: zI,
                      iframeLoadTimeout: dI,
                      onIframeListenerRegistered: CI,
                      onStylesheetLoad: wI,
                      stylesheetLoadTimeout: mI,
                      keepIframeSrcFn: UI,
                      newlyAddedElement: !1,
                      maxDepth: sI
                    })
                  } finally {
                    tI()
                  }
                }(document, {
                  mirror: DA,
                  blockClass: uI,
                  blockSelector: yI,
                  maskTextClass: vI,
                  maskTextSelector: cI,
                  inlineStylesheet: JI,
                  maskAllInputs: oI,
                  inlineStylesheetBudgetRules: BI,
                  maskTextFn: CI,
                  maskInputFn: dI,
                  maskAllElementAttributes: wI,
                  maskAttributeFn: mI,
                  slimDOM: LL,
                  dataURLOptions: PI,
                  recordCanvas: ZI,
                  canvasMaskingConfigured: cL,
                  inlineImages: EI,
                  onSerialize(II) {
                    Ce(II, DA) && HL.addIframe(II), we(II, DA) && TL.trackLinkElement(II), me(II) && JL.addShadowRoot(WI.shadowRoot(II), document)
                  },
                  onIframeLoad(II, LI) {
                    HL.attachIframe(II, LI), JL.observeAttachShadow(II)
                  },
                  onIframeListenerRegistered(II, LI) {
                    HL.registerLoadListenerDisposer(II, LI)
                  },
                  onStylesheetLoad(II, LI) {
                    TL.attachLinkElement(II, LI)
                  },
                  keepIframeSrcFn: YI
                })
              } finally {
                XI = IL()
              }
              if (eI) return;
              if (!AI) return console.warn("Failed to snapshot the document");
              if (wA({
                  type: SI.FullSnapshot,
                  data: {
                    node: AI,
                    initialOffset: ve(window)
                  }
                }, LI), eI) return;
              if (Qe.forEach((II => II.unlock())), UA.onFullSnapshot(), XI.length) {
                const LI = function(II, LI, eI) {
                  let AI = !1,
                    XI = null,
                    aI = 0,
                    KI = null;
                  const SI = () => null !== KI || II.length > aI,
                    fI = () => {
                      const eI = II[aI];
                      II[aI] = null, aI += 1, eI && Se((() => {
                        KI = LI.beginDeferredLinkInlining(eI, DA.getId(eI))
                      }))
                    },
                    GI = () => {
                      if (!KI) return;
                      const II = KI;
                      let LI = !0;
                      Se((() => {
                        LI = II.advance(200)
                      })), LI && (KI = null)
                    },
                    uI = II => {
                      if (XI = null, AI) return;
                      let LI = 0;
                      do {
                        try {
                          KI || fI(), GI()
                        } catch (II) {
                          null == KI || KI.discard(), KI = null, eL(1)
                        }
                        LI += 1
                      } while (!AI && SI() && (II ? !II.didTimeout && II.timeRemaining() > 5 : 10 > LI));
                      AI || (SI() ? XI = MA(uI) : eI())
                    };
                  return XI = MA(uI), {
                    cancel() {
                      AI = !0, null == KI || KI.discard(), KI = null, null == XI || XI.cancel(), XI = null
                    },
                    flush() {
                      if (AI) return;
                      AI = !0, null == XI || XI.cancel(), XI = null;
                      let LI = 0,
                        uI = 0;
                      for (; SI() && 50 > LI;) {
                        KI || fI();
                        const eI = KI;
                        if (eI)
                          if (Math.floor(eI.remainingRules() / 200) + 1 > 50 - LI) eI.discard(), KI = null, uI += 1;
                          else {
                            try {
                              GI()
                            } catch (II) {
                              null == KI || KI.discard(), KI = null, uI += 1
                            }
                            LI += 1
                          }
                      }
                      if (SI() || uI > 0) {
                        let LI = uI + (null !== KI ? 1 : 0);
                        for (let eI = aI; II.length > eI; eI++) null !== II[eI] && (LI += 1);
                        eL(LI), null == KI || KI.discard(), KI = null
                      }
                      eI()
                    }
                  }
                }(XI, TL, (() => {
                  II === LI && (II = void 0)
                }));
                II = LI
              }
              jI && HL.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && TL.adoptStyleSheets(document.adoptedStyleSheets, DA.getId(document))
            } finally {
              tI()
            }
          }
        };
        try {
          const LI = [];
          LI.push(ae("pagehide", (() => {
            try {
              null == II || II.flush()
            } catch (LI) {}
            II = void 0
          }), window));
          for (const II of ["visibilitychange", "freeze", "resume"]) LI.push(ae(II, DI, document));
          KL = II => {
            const eI = aL.get(II);
            eI && (eI.forEach((II => {
              Se(II);
              const eI = LI.indexOf(II); - 1 !== eI && LI.splice(eI, 1)
            })), aL.delete(II))
          }, SL = () => {
            for (const [LI] of aL) {
              const eI = DA.wZ(LI);
              if (eI) try {
                eI.contentDocument && eI.contentDocument.defaultView || null == KL || KL(LI)
              } catch (II) {
                null == KL || KL(LI)
              } else null == KL || KL(LI)
            }
          };
          const aI = II => {
            var LI;
            return je(Pe)({
              mutationCb: GL,
              mousemoveCb: (II, LI) => wA({
                type: SI.IncrementalSnapshot,
                data: {
                  source: LI,
                  positions: II
                }
              }),
              mouseInteractionCb: II => wA({
                type: SI.IncrementalSnapshot,
                data: AI({
                  source: fI.MouseInteraction
                }, II)
              }),
              scrollCb: uL,
              viewportResizeCb: II => wA({
                type: SI.IncrementalSnapshot,
                data: AI({
                  source: fI.ViewportResize
                }, II)
              }),
              inputCb: II => wA({
                type: SI.IncrementalSnapshot,
                data: AI({
                  source: fI.Input
                }, II)
              }),
              mediaInteractionCb: II => wA({
                type: SI.IncrementalSnapshot,
                data: AI({
                  source: fI.MediaInteraction
                }, II)
              }),
              styleSheetRuleCb: II => wA({
                type: SI.IncrementalSnapshot,
                data: AI({
                  source: fI.StyleSheetRule
                }, II)
              }),
              styleDeclarationCb: II => wA({
                type: SI.IncrementalSnapshot,
                data: AI({
                  source: fI.StyleDeclaration
                }, II)
              }),
              canvasMutationCb: yL,
              fontCb: II => wA({
                type: SI.IncrementalSnapshot,
                data: AI({
                  source: fI.Font
                }, II)
              }),
              selectionCb(II) {
                wA({
                  type: SI.IncrementalSnapshot,
                  data: AI({
                    source: fI.Selection
                  }, II)
                })
              },
              customElementCb(II) {
                wA({
                  type: SI.IncrementalSnapshot,
                  data: AI({
                    source: fI.CustomElement
                  }, II)
                })
              },
              blockClass: uI,
              ignoreClass: TI,
              ignoreSelector: HI,
              maskTextClass: vI,
              maskTextSelector: cI,
              maskInputOptions: oI,
              inlineStylesheet: JI,
              sampling: FI,
              recordDOM: NI,
              recordCanvas: ZI,
              canvasMaskingConfigured: cL,
              inlineImages: EI,
              userTriggeredOnInput: iI,
              collectFonts: VI,
              doc: II,
              maskInputFn: dI,
              maskTextFn: CI,
              maskAllElementAttributes: wI,
              maskAttributeFn: mI,
              keepIframeSrcFn: YI,
              blockSelector: yI,
              slimDOMOptions: LL,
              dataURLOptions: PI,
              mirror: DA,
              iframeManager: HL,
              stylesheetManager: TL,
              shadowDomManager: JL,
              processedNodeManager: vL,
              canvasManager: UA,
              ignoreCSSAttributes: rI,
              attributeFilter: RI,
              plugins: (null == xI || null === (LI = xI.filter((II => II.observer))) || void 0 === LI ? void 0 : LI.map((II => ({
                name: II.name,
                observer: II.observer,
                options: II.options,
                callback: LI => wA({
                  type: SI.Plugin,
                  data: {
                    plugin: II.name,
                    payload: LI
                  }
                })
              })))) || []
            }, UI)
          };
          HL.addLoadListener((II => {
            try {
              const eI = DA.getId(II),
                AI = aI(II.contentDocument);
              if ("function" == typeof AI && (LI.push(AI), -1 !== eI)) {
                let II = aL.get(eI);
                II || (II = new Set, aL.set(eI, II)), II.add(AI)
              }
            } catch (LI) {
              console.warn(LI)
            }
          })), HL.addPageHideListener((II => {
            const LI = DA.getId(II);
            null == KL || KL(LI), xe(II)
          }));
          let KI = -1;
          const GI = II => wA({
              type: SI.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: II
              }
            }),
            BI = () => {
              var II, LI, eI, AI;
              const XI = document,
                aI = null !== (II = null !== (LI = null !== (eI = null !== (AI = XI.fullscreenElement) && void 0 !== AI ? AI : XI.webkitFullscreenElement) && void 0 !== eI ? eI : XI.mozFullScreenElement) && void 0 !== LI ? LI : XI.msFullscreenElement) && void 0 !== II ? II : null,
                SI = aI ? DA.getId(aI) : -1;
              SI !== KI && (-1 !== KI && GI({
                id: KI,
                enter: !1
              }), KI = SI, -1 !== SI && GI({
                id: SI,
                enter: !0
              }))
            },
            hI = () => {
              if (eI || XI) return;
              if (XI = !0, mA(), eI) return;
              const II = aI(document);
              eI ? "function" == typeof II && fe([II]) : ("function" == typeof II && LI.push(II), LI.push(ae("fullscreenchange", BI)), LI.push(ae("webkitfullscreenchange", BI)), LI.push(ae("mozfullscreenchange", BI)), LI.push(ae("MSFullscreenChange", BI)), lA = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? hI() : (LI.push(ae("DOMContentLoaded", (() => {
            wA({
              type: SI.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === QI && setTimeout(hI, 0)
          }))), LI.push(ae("load", (() => {
            wA({
              type: SI.Load,
              data: {}
            }), "load" === QI && hI()
          }), window))), () => {
            eI = !0;
            try {
              null == II || II.flush()
            } catch (LI) {}
            II = void 0, fe(LI), vL.destroy(), HL.removeLoadListener(), HL.destroy(), aL.clear(), JL.reset(), DA.reset(), lA = !1, le = void 0
          }
        } catch (LI) {
          console.warn(LI)
        }
      }
      NA.addCustomEvent = (II, LI) => {
        if (!lA) throw new Error("please add custom event after start recording");
        wA({
          type: SI.Custom,
          data: {
            tag: II,
            payload: LI
          }
        })
      }, NA.freezePage = () => {
        Qe.forEach((II => II.freeze()))
      }, NA.takeFullSnapshot = II => {
        if (!lA) throw new Error("please take full snapshot after start recording");
        mA(II)
      }, NA.isRecording = () => lA, NA.mirror = DA, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var ZA = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${ZA.source}`, "i"), new RegExp(ZA.source, "gi"), "0".repeat(32), "0".repeat(16);
      var jA = Object.create(null);

      function QA(II) {
        return QA = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
          return typeof II
        } : function(II) {
          return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
        }, QA(II)
      }

      function iA(II, LI, eI) {
        return (LI = function(II) {
          var LI = function(II) {
            if ("object" != QA(II) || !II) return II;
            var LI = II[Symbol.toPrimitive];
            if (void 0 !== LI) {
              var eI = LI.call(II, "string");
              if ("object" != QA(eI)) return eI;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(II)
          }(II);
          return "symbol" == QA(LI) ? LI : LI + ""
        }(LI)) in II ? Object.defineProperty(II, LI, {
          value: eI,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : II[LI] = eI, II
      }
      jA.Node = Object.create(null), jA.ShadowRoot = Object.create(null), jA.MutationObserver = Object.create(null), jA.Element = Object.create(null);
      var VA = class {
          constructor(II) {
            iA(this, "fileName", void 0), iA(this, "functionName", void 0), iA(this, "lineNumber", void 0), iA(this, "columnNumber", void 0), this.fileName = II.fileName || "", this.functionName = II.functionName || "", this.lineNumber = II.lineNumber, this.columnNumber = II.columnNumber
          }
          toString() {
            const II = this.lineNumber || "",
              LI = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${II}:${LI})` : `${this.fileName}:${II}:${LI}`
          }
        },
        EA = /(^|@)\S+:\d+/,
        xA = /^\s*at .*(\S+:\d+|\(native\))/m,
        YA = /^(eval@)?(\[native code])?$/,
        rA = {
          parse(II) {
            return II ? void 0 !== II.stacktrace || void 0 !== II["opera#sourceloc"] ? this.parseOpera(II) : II.stack && II.stack.match(xA) ? this.parseV8OrIE(II) : II.stack ? this.parseFFOrSafari(II) : [] : []
          },
          extractLocation(II) {
            if (-1 === II.indexOf(":")) return [II];
            const LI = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(II.replace(/[()]/g, ""));
            if (!LI) throw new Error(`Cannot parse given url: ${II}`);
            return [LI[1], LI[2] || void 0, LI[3] || void 0]
          },
          parseV8OrIE(II) {
            return II.stack.split("\n").filter((function(II) {
              return !!II.match(xA)
            }), this).map((function(II) {
              II.indexOf("(eval ") > -1 && (II = II.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let LI = II.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const eI = LI.match(/ (\((.+):(\d+):(\d+)\)$)/);
              LI = eI ? LI.replace(eI[0], "") : LI;
              const AI = LI.split(/\s+/).slice(1),
                XI = this.extractLocation(eI ? eI[1] : AI.pop());
              return new VA({
                functionName: AI.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(XI[0]) > -1 ? void 0 : XI[0],
                lineNumber: XI[1],
                columnNumber: XI[2]
              })
            }), this)
          },
          parseFFOrSafari(II) {
            return II.stack.split("\n").filter((function(II) {
              return !II.match(YA)
            }), this).map((function(II) {
              if (II.indexOf(" > eval") > -1 && (II = II.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === II.indexOf("@") && -1 === II.indexOf(":")) return new VA({
                functionName: II
              });
              {
                const LI = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  eI = II.match(LI),
                  AI = eI && eI[1] ? eI[1] : void 0,
                  XI = this.extractLocation(II.replace(LI, ""));
                return new VA({
                  functionName: AI,
                  fileName: XI[0],
                  lineNumber: XI[1],
                  columnNumber: XI[2]
                })
              }
            }), this)
          },
          parseOpera(II) {
            return !II.stacktrace || II.message.indexOf("\n") > -1 && II.message.split("\n").length > II.stacktrace.split("\n").length ? this.parseOpera9(II) : II.stack ? this.parseOpera11(II) : this.parseOpera10(II)
          },
          parseOpera9(II) {
            const LI = /Line (\d+).*script (?:in )?(\S+)/i,
              eI = II.message.split("\n"),
              AI = [];
            for (let XI = 2, aI = eI.length; aI > XI; XI += 2) {
              const II = LI.exec(eI[XI]);
              II && AI.push(new VA({
                fileName: II[2],
                lineNumber: parseFloat(II[1])
              }))
            }
            return AI
          },
          parseOpera10(II) {
            const LI = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              eI = II.stacktrace.split("\n"),
              AI = [];
            for (let XI = 0, aI = eI.length; aI > XI; XI += 2) {
              const II = LI.exec(eI[XI]);
              II && AI.push(new VA({
                functionName: II[3] || void 0,
                fileName: II[2],
                lineNumber: parseFloat(II[1])
              }))
            }
            return AI
          },
          parseOpera11(II) {
            return II.stack.split("\n").filter((function(II) {
              return !!II.match(EA) && !II.match(/^Error created at/)
            }), this).map((function(II) {
              const LI = II.split("@"),
                eI = this.extractLocation(LI.pop());
              return new VA({
                functionName: (LI.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: eI[0],
                lineNumber: eI[1],
                columnNumber: eI[2]
              })
            }), this)
          }
        };

      function RA(II) {
        if (!II || !II.outerHTML) return "";
        let LI = "";
        for (; II.parentElement;) {
          let eI = II.localName;
          if (!eI) break;
          eI = eI.toLowerCase();
          const AI = II.parentElement,
            XI = [];
          if (AI.children && AI.children.length > 0)
            for (let II = 0; AI.children.length > II; II++) {
              const LI = AI.children[II];
              LI.localName && LI.localName.toLowerCase && LI.localName.toLowerCase() === eI && XI.push(LI)
            }
          XI.length > 1 && (eI += `:eq(${XI.indexOf(II)})`), LI = eI + (LI ? ">" + LI : ""), II = AI
        }
        return LI
      }

      function qA(II) {
        return Array.isArray(II)
      }

      function tA(II) {
        return "object" == typeof II && null !== II && !qA(II)
      }

      function gA(II, LI) {
        if (0 === LI) return !0;
        const eI = Object.keys(II);
        for (const AI of eI)
          if (tA(II[AI]) && gA(II[AI], LI - 1)) return !0;
        return !1
      }

      function PA(II, LI) {
        const eI = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(eI, LI);
        const AI = [],
          XI = [];
        return JSON.stringify(II, (function(II, LI) {
          if (AI.length > 0) {
            const eI = AI.indexOf(this);
            ~eI ? AI.splice(eI + 1) : AI.push(this), ~eI ? XI.splice(eI, 1 / 0, II) : XI.push(II), ~AI.indexOf(LI) && (LI = AI[0] === LI ? "[Circular ~]" : "[Circular ~." + XI.slice(0, AI.indexOf(LI)).join(".") + "]")
          } else AI.push(LI);
          if (null === LI) return LI;
          if (void 0 === LI) return "undefined";
          if (tA(aI = LI) && Object.keys(aI).length > eI.numOfKeysLimit || "function" == typeof aI || tA(aI) && gA(aI, eI.depthOfLimit)) return function(II) {
            let LI = II.toString();
            return eI.stringLengthLimit && LI.length > eI.stringLengthLimit && (LI = `${LI.slice(0,eI.stringLengthLimit)}...`), LI
          }(LI);
          var aI;
          if ("bigint" == typeof LI) return LI.toString() + "n";
          if (LI instanceof Event) {
            const II = {};
            for (const eI in LI) {
              const AI = LI[eI];
              II[eI] = qA(AI) ? RA(AI.length ? AI[0] : null) : AI
            }
            return II
          }
          return LI instanceof Node ? LI instanceof HTMLElement ? LI ? LI.outerHTML : "" : LI.nodeName : LI instanceof Error ? LI.stack ? LI.stack + "\nEnd of stack for Error object" : LI.name + ": " + LI.message : LI
        }))
      }
      var bA = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function kA(II, LI, eI) {
        const AI = eI ? Object.assign({}, bA, eI) : bA,
          XI = AI.logger;
        if (!XI) return () => {};
        let aI;
        aI = "string" == typeof XI ? LI[XI] : XI;
        let KI = 0,
          SI = !1,
          fI = !0;
        const GI = [];
        if (AI.level.includes("error")) {
          const eI = LI => {
            const eI = LI.message;
            II({
              level: "error",
              trace: rA.parse(LI.error).map((II => II.toString())),
              payload: [PA(eI, AI.stringifyOptions)]
            })
          };
          LI.addEventListener("error", eI), GI.push((() => {
            LI.removeEventListener("error", eI)
          }));
          const XI = LI => {
            let eI, XI;
            LI.reason instanceof Error ? (eI = LI.reason, XI = [PA(`Uncaught (in promise) ${eI.name}: ${eI.message}`, AI.stringifyOptions)]) : (eI = new Error, XI = [PA("Uncaught (in promise)", AI.stringifyOptions), PA(LI.reason, AI.stringifyOptions)]), II({
              level: "error",
              trace: rA.parse(eI).map((II => II.toString())),
              payload: XI
            })
          };
          LI.addEventListener("unhandledrejection", XI), GI.push((() => {
            LI.removeEventListener("unhandledrejection", XI)
          }))
        }
        for (const yI of AI.level) GI.push(uI(aI, yI));
        return () => {
          fI = !1, GI.forEach((II => II()))
        };

        function uI(LI, eI) {
          return LI[eI] ? function(XI, aI) {
            try {
              if (!(aI in XI)) return () => {};
              const GI = XI[aI],
                uI = {
                  next: GI
                },
                yI = (XI => function() {
                  for (var aI = arguments.length, GI = new Array(aI), uI = 0; uI < aI; uI++) GI[uI] = arguments[uI];
                  if (XI.apply(LI, GI), fI && !("assert" === eI && GI[0] || SI)) {
                    SI = !0;
                    try {
                      const LI = rA.parse(new Error).map((II => II.toString())).splice(1),
                        XI = ("assert" === eI ? GI.slice(1) : GI).map((II => PA(II, AI.stringifyOptions)));
                      KI++, AI.lengthThreshold > KI ? II({
                        level: eI,
                        trace: LI,
                        payload: XI
                      }) : KI === AI.lengthThreshold && II({
                        level: "warn",
                        trace: [],
                        payload: [PA("The number of log records reached the threshold.")]
                      })
                    } catch (II) {
                      XI.apply(LI, ["rrweb logger error:", II, ...GI])
                    } finally {
                      SI = !1
                    }
                  }
                })((function() {
                  for (var II = arguments.length, LI = new Array(II), eI = 0; eI < II; eI++) LI[eI] = arguments[eI];
                  return uI.next.apply(this, LI)
                }));
              return "function" == typeof yI && (yI.prototype = yI.prototype || {}, Object.defineProperties(yI, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: GI
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: uI
                }
              })), XI[aI] = yI, () => {
                if (XI[aI] === yI) return void(XI[aI] = uI.next);
                const II = II => {
                  var LI;
                  return "function" == typeof II ? null !== (LI = II.__rrweb_layer__) && void 0 !== LI ? LI : II.__posthog_layer__ : void 0
                };
                let LI = XI[aI],
                  eI = II(LI);
                for (; eI;) {
                  if (eI.next === yI) return void(eI.next = uI.next);
                  LI = eI.next, eI = II(LI)
                }
              }
            } catch (II) {
              return () => {}
            }
          }(LI, eI) : () => {}
        }
      }
      const oA = "u" > typeof window ? window : void 0,
        IX = "u" > typeof globalThis ? globalThis : oA,
        LX = null == IX ? void 0 : IX.document,
        eX = null == IX ? void 0 : IX.location;
      null != IX && IX.XMLHttpRequest && new IX.XMLHttpRequest;
      const AX = "undefined" != typeof globalThis ? globalThis : oA;
      AX && "undefined" == typeof self && (AX.self = AX), AX && "undefined" == typeof File && (AX.File = function() {});
      const XX = null != oA ? oA : {},
        aX = Object.prototype,
        KX = aX.hasOwnProperty,
        SX = aX.toString,
        fX = Array.isArray || function(II) {
          return "[object Array]" === SX.call(II)
        },
        GX = II => "function" == typeof II,
        uX = II => II === Object(II) && !fX(II),
        yX = II => void 0 === II,
        TX = II => "[object String]" == SX.call(II),
        HX = II => null === II,
        vX = II => yX(II) || HX(II),
        cX = II => "[object Number]" == SX.call(II) && II == II,
        JX = II => "[object Boolean]" === SX.call(II),
        BX = II => II instanceof FormData;

      function hX(II, LI, eI, AI, XI) {
        return LI > eI && (AI.warn("min cannot be greater than max."), LI = eI), cX(II) ? II > eI ? (AI.warn(" cannot be  greater than max: " + eI + ". Using max value instead."), eI) : LI > II ? (AI.warn(" cannot be less than min: " + LI + ". Using min value instead."), LI) : II : (AI.warn(" must be a number. using max or fallback. max: " + eI + ", fallback: " + XI), hX(null != XI ? XI : eI, LI, eI, AI))
      }
      var pX = class {
        constructor(II) {
          this.C = {}, this.I = II.I, this.R = hX(II.bucketSize, 0, 100, II.A), this.$ = hX(II.refillRate, 0, this.R, II.A), this.O = hX(II.refillInterval, 0, 864e5, II.A)
        }
        F(II, LI) {
          const eI = Math.floor((LI - II.lastAccess) / this.O);
          eI > 0 && (II.tokens = Math.min(II.tokens + eI * this.$, this.R), II.lastAccess = II.lastAccess + eI * this.O)
        }
        consumeRateLimit(II) {
          var LI;
          const eI = Date.now(),
            AI = String(II);
          let XI = this.C[AI];
          return XI ? this.F(XI, eI) : (XI = {
            tokens: this.R,
            lastAccess: eI
          }, this.C[AI] = XI), 0 === XI.tokens || (XI.tokens--, 0 === XI.tokens && (null === (LI = this.I) || void 0 === LI || LI.call(this, II)), 0 === XI.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function zX(II) {
        return II ? II.split("#")[0] : II
      }
      const dX = "NativeGzipValidationError";
      let CX;
      const wX = II => {
          throw function(II, LI) {
            const eI = new Error(LI);
            try {
              Object.defineProperty(eI, "name", {
                value: II,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (II) {}
            return eI
          }(dX, `Native gzip produced invalid output: ${II}`)
        },
        mX = (UX = aI((function*(II, LI) {
          18 > II.size && wX("too-short");
          const eI = new Uint8Array(yield II.slice(0, 10).arrayBuffer());
          var AI;
          (2 > (AI = eI).length || 31 !== AI[0] || 139 !== AI[1] || 8 !== eI[2]) && wX("invalid-header");
          const XI = new DataView(yield II.slice(II.size - 8).arrayBuffer());
          XI.getUint32(0, !0) !== (II => {
            const LI = (() => {
              if (CX) return CX;
              CX = [];
              for (let II = 0; 256 > II; II++) {
                let LI = II;
                for (let II = 0; 8 > II; II++) LI = 1 & LI ? 3988292384 ^ LI >>> 1 : LI >>> 1;
                CX[II] = LI >>> 0
              }
              return CX
            })();
            let eI = 4294967295;
            for (let AI = 0; II.length > AI; AI++) eI = LI[255 & (eI ^ II[AI])] ^ eI >>> 8;
            return (4294967295 ^ eI) >>> 0
          })(LI) && wX("invalid-crc");
          const aI = LI.length >>> 0;
          XI.getUint32(4, !0) !== aI && wX("invalid-size")
        })), function(II, LI) {
          return UX.apply(this, arguments)
        });
      var UX;

      function sX() {
        return sX = aI((function*(II) {
          let LI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            eI = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const LI = (new TextEncoder).encode(II),
              eI = new globalThis.CompressionStream("gzip"),
              XI = eI.writable.getWriter(),
              KI = XI.write(LI).then((() => XI.close())).catch((AI = aI((function*(II) {
                try {
                  yield XI.abort(II)
                } catch (II) {}
                throw II
              })), function(II) {
                return AI.apply(this, arguments)
              })),
              SI = new Response(eI.readable).blob(),
              [fI] = yield Promise.all([SI, KI]);
            return yield mX(fI, LI), fI
          } catch (II) {
            if (null == eI ? void 0 : eI.rethrow) throw II;
            return LI && console.error("Failed to gzip compress data", II), null
          }
          var AI
        })), sX.apply(this, arguments)
      }
      const WX = "0.9.4",
        FX = {
          DEBUG: !1,
          LIB_VERSION: WX,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: WX
        },
        lX = function(II) {
          let {
            debugEnabled: LI
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const eI = {
            N(eI) {
              let AI;
              try {
                AI = typeof window > "u" ? void 0 : window
              } catch (II) {
                return
              }
              for (var XI = arguments.length, aI = new Array(XI > 1 ? XI - 1 : 0), KI = 1; KI < XI; KI++) aI[KI - 1] = arguments[KI];
              AI && (FX.DEBUG || AI.POSTHOG_DEBUG || LI) && !yX(AI.console) && AI.console && ("__rrweb_original__" in AI.console[eI] ? AI.console[eI].__rrweb_original__ : AI.console[eI])(II, ...aI)
            },
            debug() {
              for (var II = arguments.length, LI = new Array(II), AI = 0; AI < II; AI++) LI[AI] = arguments[AI];
              eI.N("debug", ...LI)
            },
            info() {
              for (var II = arguments.length, LI = new Array(II), AI = 0; AI < II; AI++) LI[AI] = arguments[AI];
              eI.N("log", ...LI)
            },
            warn() {
              for (var II = arguments.length, LI = new Array(II), AI = 0; AI < II; AI++) LI[AI] = arguments[AI];
              eI.N("warn", ...LI)
            },
            error() {
              for (var II = arguments.length, LI = new Array(II), AI = 0; AI < II; AI++) LI[AI] = arguments[AI];
              eI.N("error", ...LI)
            },
            critical() {
              for (var LI = arguments.length, eI = new Array(LI), AI = 0; AI < LI; AI++) eI[AI] = arguments[AI];
              console.error(II, ...eI)
            },
            uninitializedWarning(II) {
              eI.error(`You must initialize PostHog before calling ${II}`)
            },
            createLogger: (LI, eI) => lX(`${II} ${LI}`, eI)
          };
          return eI
        },
        nX = lX("[PostHog.js]"),
        DX = nX.createLogger;

      function OX(II, LI) {
        if (!vX(II))
          if (fX(II)) II.forEach(LI);
          else if (BX(II)) II.forEach(((II, eI) => LI(II, eI)));
        else
          for (const eI in II) KX.call(II, eI) && LI(II[eI], eI)
      }

      function MX(II, LI, eI, AI) {
        const {
          capture: XI = !1,
          passive: aI = !0
        } = null != AI ? AI : {};
        null == II || II.addEventListener(LI, eI, {
          capture: XI,
          passive: aI
        })
      }
      const NX = ["localhost", "127.0.0.1"],
        ZX = II => {
          const LI = null == LX ? void 0 : LX.createElement("a");
          return yX(LI) ? null : (LI.href = II, LI)
        },
        jX = () => {},
        QX = II => {
          var LI;
          if (GX(II)) return null !== (LI = II.__posthog_layer__) && void 0 !== LI ? LI : II.__rrweb_layer__
        };

      function iX(II, LI, eI) {
        try {
          if (!(LI in II)) return jX;
          const AI = {
              next: II[LI]
            },
            XI = eI((function() {
              for (var II = arguments.length, LI = new Array(II), eI = 0; eI < II; eI++) LI[eI] = arguments[eI];
              return AI.next.apply(this, LI)
            }));
          return GX(XI) && (XI.prototype = XI.prototype || {}, Object.defineProperties(XI, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: AI
            }
          })), II[LI] = XI, () => {
            if (II[LI] === XI) return void(II[LI] = AI.next);
            let eI = II[LI],
              aI = QX(eI);
            for (; aI;) {
              if (aI.next === XI) return void(aI.next = AI.next);
              eI = aI.next, aI = QX(eI)
            }
          }
        } catch (II) {
          return jX
        }
      }

      function VX(II, LI) {
        var eI;
        const AI = function(II) {
            try {
              return "string" == typeof II ? new URL(II).hostname : "url" in II ? new URL(II.url).hostname : II.hostname
            } catch (II) {
              return null
            }
          }(II),
          XI = {
            hostname: AI,
            isHostDenied: !1
          };
        if (!(null === (eI = LI.payloadHostDenyList) || void 0 === eI ? void 0 : eI.length) || !(null == AI ? void 0 : AI.trim().length)) return XI;
        for (const aI of LI.payloadHostDenyList)
          if (AI.endsWith(aI)) return {
            hostname: AI,
            isHostDenied: !0
          };
        return XI
      }

      function EX(II) {
        var LI;
        const eI = null == oA || null === (LI = oA.location) || void 0 === LI ? void 0 : LI.href;
        return yX(eI) ? void 0 : function(II, LI) {
          var eI;
          const AI = null == II || null === (eI = II.config) || void 0 === eI ? void 0 : eI.get_current_url;
          if (!GX(AI)) return LI;
          try {
            const II = AI(LI);
            return TX(II) && II ? II : LI
          } catch (II) {
            return nX.error("Error in get_current_url, falling back to window.location.href", II), LI
          }
        }(II, eI)
      }
      const xX = "$stored_person_properties",
        YX = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        rX = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        RX = [16, 15, 14, 13],
        qX = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        tX = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        gX = /[0-9A-Za-z_]/;

      function PX(II) {
        let LI = 0,
          eI = !1;
        for (let AI = II.length - 1; AI >= 0; AI--) {
          let XI = II.charCodeAt(AI) - 48;
          eI && (XI *= 2, XI > 9 && (XI -= 9)), LI += XI, eI = !eI
        }
        return LI % 10 == 0
      }
      const bX = 1e6;

      function kX(II) {
        var LI;
        return Math.min(bX, null !== (LI = II.payloadSizeLimitBytes) && void 0 !== LI ? LI : bX)
      }
      const oX = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: II => II,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: bX,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        Ia = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        La = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        ea = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        Aa = II => {
          vX(II) || OX(Object.keys(II), (LI => {
            (II => {
              const LI = II.toLowerCase();
              return Ia.includes(LI) || ea.some((II => LI.includes(II)))
            })(LI) && (II[LI] = "redacted")
          }))
        },
        Xa = ["/s/", "/e/", "/i/"];

      function aa(II, LI, eI, AI) {
        if (vX(II)) return II;
        let XI = (null == LI ? void 0 : LI["content-length"]) || function(II) {
          return new Blob([II]).size
        }(II);
        return TX(XI) && (XI = parseInt(XI)), XI > eI ? `[SessionRecording] ${AI} body too large to record (${XI} bytes)` : II
      }

      function Ka(II, LI) {
        if (vX(II)) return II;
        let eI = II;
        return function(II) {
          let LI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (vX(II)) return !1;
          if (TX(II)) {
            if (II = II.trim(), LI ? YX.test((II || "").replace(/[- ]/g, "")) : function(II) {
                let LI;
                for (rX.lastIndex = 0; LI = rX.exec(II);) {
                  const II = LI[2];
                  if (!II) continue;
                  const eI = II.replace(/[- ]/g, "");
                  for (let LI = 0; eI.length > LI; LI++)
                    for (const II of RX) {
                      const AI = LI + II;
                      if (eI.length >= AI) {
                        const II = eI.slice(LI, AI);
                        if (YX.test(II) && PX(II)) return !0
                      }
                    }
                }
                return !1
              }(II)) return !1;
            if (LI ? qX.test(II) : function(II) {
                let LI;
                for (tX.lastIndex = 0; LI = tX.exec(II);) {
                  const II = LI[1],
                    eI = LI[3];
                  if (!(II && eI && gX.test(II) && gX.test(eI))) return !0
                }
                return !1
              }(II)) return !1
          }
          return !0
        }(eI, !1) || (eI = "[SessionRecording] " + LI + " body redacted"), OX(La, (II => {
          (null == eI ? void 0 : eI.length) && -1 !== (null == eI ? void 0 : eI.indexOf(II)) && (eI = "[SessionRecording] " + LI + " body redacted as might contain: " + II)
        })), eI
      }
      const Sa = new WeakSet,
        fa = DX("[Recorder]"),
        Ga = II => "navigation" === II.entryType,
        ua = II => "resource" === II.entryType,
        ya = () => {};

      function Ta(II, LI) {
        var eI;
        return Ga(LI) && "complete" === (null === (eI = II.document) || void 0 === eI ? void 0 : eI.readyState) && LI.loadEventEnd > 0
      }

      function Ha(II, LI) {
        return LI.recordInitialRequests ? II.performance.getEntries().filter((eI => Ta(II, eI) || ua(eI) && LI.initiatorTypes.includes(eI.initiatorType))) : LI.performanceEntryTypeToObserve.includes("navigation") ? function(II) {
          var LI;
          return "complete" !== (null === (LI = II.document) || void 0 === LI ? void 0 : LI.readyState) ? [] : II.performance.getEntriesByType("navigation").filter((LI => Ta(II, LI)))
        }(II) : []
      }

      function va(II, LI) {
        return !!LI && (JX(LI) || LI[II])
      }

      function ca(II) {
        if ("undefined" == typeof Request) return !1;
        if (II instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(II)
        } catch (II) {
          return !1
        }
      }
      const Ja = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function Ba(II) {
        let {
          type: LI,
          recordBody: eI,
          headers: AI,
          url: XI
        } = II;

        function aI(II) {
          const LI = Object.keys(AI).find((II => "content-type" === II.toLowerCase())),
            eI = LI && AI[LI];
          return II.some((II => null == eI ? void 0 : eI.toLowerCase().includes(II)))
        }
        if (!eI) return !1;
        if (function II(LI) {
            try {
              return "string" == typeof LI ? LI.startsWith("blob:") : LI instanceof URL ? "blob:" === LI.protocol : !!ca(LI) && II(LI.url)
            } catch (II) {
              return !1
            }
          }(XI)) return !1;
        if (aI(Ja)) return !1;
        if (JX(eI)) return !0;
        if (fX(eI)) return aI(eI);
        const KI = eI[LI];
        return JX(KI) ? KI : aI(KI)
      }

      function ha(II, LI, eI, AI, XI) {
        return pa.apply(this, arguments)
      }

      function pa() {
        return pa = aI((function*(II, LI, eI, AI, XI) {
          let aI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (aI > 10) return fa.warn("Failed to get performance entry for request", {
            url: eI,
            initiatorType: LI
          }), null;
          const KI = function(II, LI) {
            for (let eI = II.length - 1; eI >= 0; eI -= 1)
              if (LI(II[eI])) return II[eI]
          }(II.performance.getEntriesByName(eI), (II => ua(II) && II.initiatorType === LI && (yX(AI) || II.startTime >= AI) && (yX(XI) || XI >= II.startTime)));
          return KI || (yield new Promise((II => setTimeout(II, 50 * aI))), ha(II, LI, eI, AI, XI, aI + 1))
        })), pa.apply(this, arguments)
      }

      function za(II) {
        let {
          body: LI,
          options: eI,
          url: AI
        } = II;
        if (vX(LI)) return null;
        const {
          hostname: XI,
          isHostDenied: aI
        } = VX(AI, eI);
        if (aI) return XI + " is in deny list";
        if (TX(LI)) return LI;
        if ((II => "u" > typeof Document && II instanceof Document)(LI)) return LI.textContent;
        if (BX(LI)) return function(II) {
          let LI, eI, AI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const XI = [];
          return OX(II, (function(II, AI) {
            yX(II) || yX(AI) || "undefined" === AI || (LI = encodeURIComponent((II => II instanceof File)(II) ? II.name : II.toString()), eI = encodeURIComponent(AI), XI[XI.length] = eI + "=" + LI)
          })), XI.join(AI)
        }(LI);
        if (uX(LI)) try {
          return JSON.stringify(LI)
        } catch (LI) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(LI)
      }

      function da(II, LI) {
        let {
          entry: eI,
          method: XI,
          status: aI,
          networkRequest: KI,
          isInitial: SI,
          start: fI,
          end: GI,
          url: uI,
          initiatorType: yI
        } = LI;
        fI = eI ? eI.startTime : fI, GI = eI ? eI.responseEnd : GI;
        const TI = Math.floor(Date.now() - II.performance.now()),
          HI = Math.floor(TI + (fI || 0)),
          vI = [AI(AI({}, eI ? JSON.parse(JSON.stringify(eI.toJSON())) : {
            name: uI
          }), {}, {
            startTime: yX(fI) ? void 0 : Math.round(fI),
            endTime: yX(GI) ? void 0 : Math.round(GI),
            timeOrigin: TI,
            timestamp: HI,
            method: XI,
            initiatorType: yI || (eI ? eI.initiatorType : void 0),
            status: aI,
            requestHeaders: KI.requestHeaders,
            requestBody: KI.requestBody,
            responseHeaders: KI.responseHeaders,
            responseBody: KI.responseBody,
            isInitial: SI
          })];
        if ((II => !HX(II) && ("navigation" === II.entryType || "resource" === II.entryType))(eI))
          for (const AI of eI.serverTiming || []) vI.push({
            timeOrigin: TI,
            timestamp: HI,
            startTime: Math.round(eI.startTime),
            name: AI.name,
            duration: AI.duration,
            entryType: "serverTiming"
          });
        return vI
      }
      const Ca = ["video/", "audio/"];

      function wa(II) {
        return uX(II) && GX(II.getReader) && GX(II.tee)
      }
      const ma = "[SessionReplay] Timeout while trying to read body",
        Ua = "[SessionReplay] Failed to read body";

      function sa(II) {
        return `${Ua}: ${II}`
      }

      function Wa(II) {
        return `[SessionReplay] Body too large to record (> ${II} bytes)`
      }

      function Fa(II, LI) {
        if (!LI.streamNetworkBody) return function(II) {
          return new Promise((LI => {
            const eI = setTimeout((() => LI(ma)), 500);
            try {
              II.clone().text().then((II => LI(II)), (II => LI(sa(II)))).finally((() => clearTimeout(eI)))
            } catch (II) {
              clearTimeout(eI), LI(Ua)
            }
          }))
        }(II);
        const eI = kX(LI);
        return function(II, LI) {
          try {
            var eI, AI;
            const XI = null === (eI = II.headers) || void 0 === eI || null === (AI = eI.get) || void 0 === AI ? void 0 : AI.call(eI, "content-length");
            if (!XI) return !1;
            const aI = parseInt(XI, 10);
            return Number.isFinite(aI) && aI > LI
          } catch (II) {
            return !1
          }
        }(II, eI) ? Promise.resolve(Wa(eI)) : function(II, LI) {
          return new Promise((eI => {
            let AI, XI = !1;

            function aI() {
              try {
                null == AI || AI.cancel().catch((() => {}))
              } catch (II) {}
            }

            function KI(II) {
              XI || (XI = !0, clearTimeout(SI), aI(), eI(II))
            }
            const SI = setTimeout((() => KI(ma)), 500);
            let fI;
            try {
              fI = II.clone()
            } catch (II) {
              return void KI(Ua)
            }
            const GI = fI.body;
            if (!wa(GI) || "undefined" == typeof TextDecoder) {
              try {
                fI.text().then((II => KI(II)), (II => KI(sa(II))))
              } catch (II) {
                KI(Ua)
              }
              return
            }
            try {
              AI = GI.getReader()
            } catch (II) {
              return void KI(Ua)
            }
            const uI = [];
            let yI = 0;
            ! function II() {
              AI.read().then((eI => {
                let {
                  done: AI,
                  value: SI
                } = eI;
                if (XI) aI();
                else if (AI) KI((new TextDecoder).decode(function(II, LI) {
                  const eI = new Uint8Array(LI);
                  let AI = 0;
                  for (const XI of II) eI.set(XI, AI), AI += XI.byteLength;
                  return eI
                }(uI, yI)));
                else {
                  if (SI) {
                    if (yI + SI.byteLength > LI) return void KI(Wa(LI));
                    yI += SI.byteLength, uI.push(SI)
                  }
                  II()
                }
              }), (II => KI(sa(II))))
            }()
          }))
        }(II, eI)
      }

      function la(II) {
        return na.apply(this, arguments)
      }

      function na() {
        return (na = aI((function*(II) {
          let {
            r: LI,
            options: eI,
            url: AI
          } = II;
          const {
            hostname: XI,
            isHostDenied: aI
          } = VX(AI, eI);
          return aI ? Promise.resolve(XI + " is in deny list") : Fa(LI, eI)
        }))).apply(this, arguments)
      }

      function Da(II) {
        return Oa.apply(this, arguments)
      }

      function Oa() {
        return (Oa = aI((function*(II) {
          let {
            r: LI,
            options: eI,
            url: AI
          } = II;
          const XI = function(II) {
            let {
              r: LI,
              options: eI,
              url: AI
            } = II;
            var XI;
            if ("chunked" === LI.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const aI = null === (XI = LI.headers.get("Content-Type")) || void 0 === XI ? void 0 : XI.toLowerCase(),
              KI = Ca.some((II => null == aI ? void 0 : aI.startsWith(II)));
            if (aI && KI) return `Content-Type ${aI} is not supported`;
            const {
              hostname: SI,
              isHostDenied: fI
            } = VX(AI, eI);
            return fI ? SI + " is in deny list" : null
          }({
            r: LI,
            options: eI,
            url: AI
          });
          return HX(XI) ? Fa(LI, eI) : Promise.resolve(XI)
        }))).apply(this, arguments)
      }
      let Ma = null;

      function Na(II, LI, eI) {
        if (!("performance" in LI)) return () => {};
        if (Ma) return fa.warn("Network observer already initialised, doing nothing"), () => {};
        const XI = eI ? Object.assign({}, oX, eI) : oX;
        let KI = !0,
          SI = !1;
        const fI = LI => {
            if (!KI) return;
            const eI = [];
            let aI = !1;
            LI.requests.forEach((II => {
              const LI = "serverTiming" === II.entryType;
              if (LI && aI) return;
              let AI;
              try {
                AI = XI.maskRequestFn(II)
              } catch (II) {
                return SI || (SI = !0, fa.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(LI || (aI = !0))
              }
              LI || (aI = !AI || (II => !!II && Sa.has(II))(AI)), AI && eI.push(AI)
            })), eI.length > 0 && II(AI(AI({}, LI), {}, {
              requests: eI
            }))
          },
          GI = function(II, LI, eI) {
            try {
              II({
                requests: Ha(LI, eI).flatMap((II => da(LI, {
                  entry: II,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (II) {
              fa.error("Failed to capture initial performance entries for network capture", II)
            }
            const AI = LI.PerformanceObserver,
              XI = null == AI ? void 0 : AI.supportedEntryTypes;
            if (!AI || !fX(XI)) return;
            const aI = XI.filter((II => eI.performanceEntryTypeToObserve.includes(II)));
            if (!aI.length) return;
            const KI = new AI((AI => {
              II({
                requests: AI.getEntries().filter((II => Ga(II) || ua(II) && eI.initiatorTypes.includes(II.initiatorType) && (II => !eI.recordBody && !eI.recordHeaders || "xmlhttprequest" !== II.initiatorType && "fetch" !== II.initiatorType)(II))).flatMap((II => da(LI, {
                  entry: II,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return KI.observe({
              entryTypes: aI
            }), () => {
              KI.disconnect()
            }
          }(fI, LI, XI),
          uI = XI.recordHeaders || XI.recordBody;
        if (!GI && !uI) return KI = !1, ya;
        let yI = () => {},
          TI = () => {};
        return uI && (yI = function(II, LI, eI) {
          if (!eI.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const AI = va("request", eI.recordHeaders),
            XI = va("response", eI.recordHeaders),
            aI = iX(LI.XMLHttpRequest.prototype, "open", (aI => function(KI, SI) {
              let fI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                GI = arguments.length > 3 ? arguments[3] : void 0,
                uI = arguments.length > 4 ? arguments[4] : void 0;
              const yI = this;
              try {
                const aI = new Request(SI),
                  fI = {};
                let GI, uI;
                const TI = {},
                  HI = yI.setRequestHeader.bind(yI);
                yI.setRequestHeader = (II, LI) => (TI[II] = LI, HI(II, LI)), AI && (fI.requestHeaders = TI);
                const vI = yI.send.bind(yI);
                yI.send = II => (Ba({
                  type: "request",
                  headers: TI,
                  url: SI,
                  recordBody: eI.recordBody
                }) && (fI.requestBody = za({
                  body: II,
                  options: eI,
                  url: SI
                })), GI = LI.performance.now(), vI(II));
                const cI = () => {
                    yI.removeEventListener("readystatechange", JI), yI.removeEventListener("error", cI), yI.removeEventListener("abort", cI), yI.removeEventListener("timeout", cI)
                  },
                  JI = () => {
                    if (yI.readyState !== yI.DONE) return;
                    cI(), uI = LI.performance.now();
                    const AI = {};
                    yI.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((II => {
                      const LI = II.split(": "),
                        eI = LI.shift(),
                        XI = LI.join(": ");
                      eI && (AI[eI] = XI)
                    })), XI && (fI.responseHeaders = AI), Ba({
                      type: "response",
                      headers: AI,
                      url: SI,
                      recordBody: eI.recordBody
                    }) && (fI.responseBody = za({
                      body: yI.response,
                      options: eI,
                      url: SI
                    })), ha(LI, "xmlhttprequest", aI.url, GI, uI).then((eI => {
                      II({
                        requests: da(LI, {
                          entry: eI,
                          method: KI,
                          status: null == yI ? void 0 : yI.status,
                          networkRequest: fI,
                          start: GI,
                          end: uI,
                          url: SI.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                yI.addEventListener("readystatechange", JI), yI.addEventListener("error", cI), yI.addEventListener("abort", cI), yI.addEventListener("timeout", cI)
              } catch (II) {
                fa.error("Failed to instrument XHR for network capture", II)
              }
              aI.call(yI, KI, SI.toString(), fI, GI, uI)
            }));
          return () => {
            aI()
          }
        }(fI, LI, XI), TI = !0 === XI.captureFetchSynchronously ? function(II, LI, eI) {
          if (!eI.initiatorTypes.includes("fetch")) return () => {};
          const AI = va("request", eI.recordHeaders),
            XI = va("response", eI.recordHeaders),
            KI = iX(LI, "fetch", (KI => function(SI, fI) {
              let GI;
              try {
                GI = new Request(SI, fI)
              } catch (II) {
                fa.error("Failed to instrument fetch for network capture", II);
                try {
                  return Promise.resolve(KI(SI, fI))
                } catch (II) {
                  return new Promise(((eI, AI) => AI(II)))
                }
              }
              const uI = {};
              let yI, TI;
              const HI = aI((function*() {
                  try {
                    const II = {};
                    GI.headers.forEach(((LI, eI) => {
                      II[eI] = LI
                    })), AI && (uI.requestHeaders = II), !wa(null == fI ? void 0 : fI.body) && Ba({
                      type: "request",
                      headers: II,
                      url: SI,
                      recordBody: eI.recordBody
                    }) && (uI.requestBody = yield la({
                      r: GI,
                      options: eI,
                      url: SI
                    }))
                  } catch (II) {
                    fa.error("Failed to record fetch request for network capture", II)
                  }
                }))(),
                vI = (cI = aI((function*(II) {
                  try {
                    const LI = {};
                    II.headers.forEach(((II, eI) => {
                      LI[eI] = II
                    })), XI && (uI.responseHeaders = LI), Ba({
                      type: "response",
                      headers: LI,
                      url: SI,
                      recordBody: eI.recordBody
                    }) && (uI.responseBody = yield Da({
                      r: II,
                      options: eI,
                      url: SI
                    }))
                  } catch (II) {
                    fa.error("Failed to record fetch response for network capture", II)
                  }
                })), function(II) {
                  return cI.apply(this, arguments)
                });
              var cI;
              try {
                yI = LI.performance.now()
              } catch (II) {}
              let JI;
              try {
                JI = ca(SI) ? KI(GI) : KI(SI, fI)
              } catch (II) {
                JI = new Promise(((eI, AI) => AI(II)))
              }
              const BI = Promise.resolve(JI).then((II => {
                try {
                  TI = LI.performance.now()
                } catch (II) {}
                return {
                  status: "fulfilled",
                  response: II
                }
              }), (II => ({
                status: "rejected",
                error: II
              })));
              return aI((function*() {
                let eI;
                try {
                  yield HI;
                  const II = yield BI;
                  if ("rejected" === II.status) throw II.error;
                  return eI = II.response, yield vI(eI), eI
                } finally {
                  (AI = eI, ha(LI, "fetch", GI.url, yI, TI).then((eI => {
                    II({
                      requests: da(LI, {
                        entry: eI,
                        method: GI.method,
                        status: null == AI ? void 0 : AI.status,
                        networkRequest: uI,
                        start: yI,
                        end: TI,
                        url: GI.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var AI
              }))()
            }));
          return () => {
            KI()
          }
        }(fI, LI, XI) : function(II, LI, eI) {
          if (!eI.initiatorTypes.includes("fetch")) return () => {};
          const AI = va("request", eI.recordHeaders),
            XI = va("response", eI.recordHeaders),
            KI = iX(LI, "fetch", (KI => function() {
              var SI = aI((function*(aI, SI) {
                let fI, GI;
                try {
                  fI = new Request(aI, SI)
                } catch (II) {
                  return fa.error("Failed to instrument fetch for network capture", II), KI(aI, SI)
                }
                const uI = {};
                let yI, TI;
                try {
                  try {
                    const II = {};
                    fI.headers.forEach(((LI, eI) => {
                      II[eI] = LI
                    })), AI && (uI.requestHeaders = II), !wa(null == SI ? void 0 : SI.body) && Ba({
                      type: "request",
                      headers: II,
                      url: aI,
                      recordBody: eI.recordBody
                    }) && (uI.requestBody = yield la({
                      r: fI,
                      options: eI,
                      url: aI
                    }))
                  } catch (II) {
                    fa.error("Failed to record fetch request for network capture", II)
                  }
                  yI = LI.performance.now(), GI = ca(aI) ? yield KI(fI): yield KI(aI, SI), TI = LI.performance.now();
                  try {
                    const II = {};
                    GI.headers.forEach(((LI, eI) => {
                      II[eI] = LI
                    })), XI && (uI.responseHeaders = II), Ba({
                      type: "response",
                      headers: II,
                      url: aI,
                      recordBody: eI.recordBody
                    }) && (uI.responseBody = yield Da({
                      r: GI,
                      options: eI,
                      url: aI
                    }))
                  } catch (II) {
                    fa.error("Failed to record fetch response for network capture", II)
                  }
                  return GI
                } finally {
                  ha(LI, "fetch", fI.url, yI, TI).then((eI => {
                    II({
                      requests: da(LI, {
                        entry: eI,
                        method: fI.method,
                        status: null == GI ? void 0 : GI.status,
                        networkRequest: uI,
                        start: yI,
                        end: TI,
                        url: fI.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(II, LI) {
                return SI.apply(this, arguments)
              }
            }()));
          return () => {
            KI()
          }
        }(fI, LI, XI)), Ma = () => {
          KI = !1, null == GI || GI(), yI(), TI(), Ma = null
        }, Ma
      }
      const Za = "$replay_override_sampling",
        ja = "$replay_override_linked_flag",
        Qa = "$replay_override_url_trigger",
        ia = "$replay_override_event_trigger",
        Va = "$session_is_sampled",
        Ea = "$session_recording_url_trigger_activated_session",
        xa = "$session_recording_event_trigger_activated_session",
        Ya = "$posthog_sr_group_event_trigger_",
        ra = "$posthog_sr_group_url_trigger_",
        Ra = "$sess_rec_flush_size",
        qa = "$sdk_debug_replay_event_trigger_status",
        ta = "$sdk_debug_replay_linked_flag_trigger_status",
        ga = "$sdk_debug_replay_matched_recording_trigger_groups",
        Pa = "$sdk_debug_replay_pending_trigger_conditions",
        ba = "$sdk_debug_replay_remote_trigger_matching_config",
        ka = "$sdk_debug_replay_trigger_groups_count",
        oa = "$sdk_debug_replay_url_trigger_status",
        IK = "$sdk_debug_rrweb_attached",
        LK = "$sdk_debug_rrweb_start_attempted",
        eK = "$session_recording_start_reason",
        AK = "disabled",
        XK = "sampled",
        aK = "active",
        KK = "buffering",
        SK = "paused",
        fK = "rrweb_error",
        GK = "trigger_activated",
        uK = "trigger_pending",
        yK = "trigger_disabled";

      function TK(II, LI, eI, AI, XI, aI) {
        return 0 === LI ? yK : (null == II ? void 0 : II.get_property(eI ? AI + eI : XI)) === aI ? GK : uK
      }

      function HK(II, LI, eI) {
        return LI.some((LI => {
          var AI;
          return "regex" === LI.matching && (null !== (AI = null == eI ? void 0 : eI.get(LI.url)) && void 0 !== AI ? AI : new RegExp(LI.url)).test(II)
        }))
      }

      function vK(II) {
        return II.includes("trigger_activated") ? GK : II.includes("trigger_pending") ? uK : yK
      }

      function cK(II) {
        const LI = new Set(II);
        switch (LI.delete(yK), LI.size) {
          case 0:
            return yK;
          case 1:
            return Array.from(LI)[0];
          default:
            return uK
        }
      }
      var JK = class {
          constructor(II) {
            this.q = II
          }
          triggerStatus(II) {
            return vK(this.q.map((LI => LI.triggerStatus(II))))
          }
          triggerStatusNoSideEffects(II) {
            return vK(this.q.map((LI => LI.triggerStatusNoSideEffects(II))))
          }
          stop() {
            this.q.forEach((II => II.stop()))
          }
        },
        BK = class {
          constructor(II) {
            this.q = II
          }
          triggerStatus(II) {
            return cK(this.q.map((LI => LI.triggerStatus(II))))
          }
          triggerStatusNoSideEffects(II) {
            return cK(this.q.map((LI => LI.triggerStatusNoSideEffects(II))))
          }
          stop() {
            this.q.forEach((II => II.stop()))
          }
        },
        hK = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return GK
          }
          stop() {}
        };
      const pK = II => "sessionRecording" in II;
      var zK = class {
          constructor(II, LI) {
            this._instance = II, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = LI
          }
          onConfig(II) {
            var LI, eI;
            this.j = (pK(II) ? uX(II.sessionRecording) ? null === (LI = II.sessionRecording) || void 0 === LI ? void 0 : LI.urlTriggers : [] : null == II ? void 0 : II.urlTriggers) || [], this.B = (pK(II) ? uX(II.sessionRecording) ? null === (eI = II.sessionRecording) || void 0 === eI ? void 0 : eI.urlBlocklist : [] : null == II ? void 0 : II.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const II of this.j)
              if ("regex" === II.matching && !this.H.has(II.url)) try {
                this.H.set(II.url, new RegExp(II.url))
              } catch (LI) {
                nX.error("Invalid URL trigger regex pattern:", II.url, LI)
              }
            for (const II of this.B)
              if ("regex" === II.matching && !this.U.has(II.url)) try {
                this.U.set(II.url, new RegExp(II.url))
              } catch (LI) {
                nX.error("Invalid URL blocklist regex pattern:", II.url, LI)
              }
          }
          onRemoteConfig(II) {
            this.onConfig(II)
          }
          Z(II) {
            return TK(this._instance, this.j.length, this.V, ra, Ea, II)
          }
          triggerStatus(II) {
            const LI = this.triggerStatusNoSideEffects(II);
            return this._instance.register_for_session({
              [oa]: LI
            }), LI
          }
          triggerStatusNoSideEffects(II) {
            return this.Z(II)
          }
          isCurrentUrlBlocked() {
            const II = EX(this._instance);
            if (!II) return !1;
            try {
              return HK(II, this.B, this.U)
            } catch (II) {
              return !0
            }
          }
          checkUrlBlocklist(II, LI) {
            const eI = EX(this._instance);
            if (!eI) return;
            if (eI === this.W) return;
            this.W = eI;
            const AI = this.urlBlocked,
              XI = HK(eI, this.B, this.U);
            AI && XI || (XI && !AI ? II() : !XI && AI && LI())
          }
          checkUrlTriggerConditions(II, LI, eI, AI) {
            const XI = EX(this._instance);
            if (!XI) return;
            if (XI === this.W) return;
            this.W = XI;
            const aI = this.urlBlocked,
              KI = HK(XI, this.B, this.U);
            KI && !aI ? II() : !KI && aI && LI();
            const SI = this.Z(AI) === GK,
              fI = HK(XI, this.j, this.H);
            !SI && fI && eI("url", XI)
          }
          stop() {
            this.W = ""
          }
        },
        dK = class {
          constructor(II) {
            this._instance = II, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const II = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [ta]: II
            }), II
          }
          triggerStatusNoSideEffects() {
            let II = uK;
            return vX(this.linkedFlag) && (II = yK), this.linkedFlagSeen && (II = GK), II
          }
          onConfig(II, LI) {
            var eI;
            if (this.linkedFlag = (pK(II) ? uX(II.sessionRecording) ? null === (eI = II.sessionRecording) || void 0 === eI ? void 0 : eI.linkedFlag : null : null == II ? void 0 : II.linkedFlag) || null, !vX(this.linkedFlag) && !this.linkedFlagSeen) {
              const II = TX(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                eI = TX(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((AI, XI) => {
                let aI = !1;
                if (uX(XI) && II in XI) {
                  const LI = XI[II];
                  aI = JX(LI) ? !0 === LI : eI ? LI === eI : !!LI
                }
                const KI = aI && !this.linkedFlagSeen;
                this.linkedFlagSeen = aI, KI && LI(II, eI)
              }))
            }
          }
          onRemoteConfig(II, LI) {
            this.onConfig(II, LI)
          }
          stop() {
            this.J()
          }
        },
        CK = class {
          constructor(II, LI) {
            this._instance = II, this.K = [], this.V = LI
          }
          onConfig(II) {
            var LI;
            this.K = (pK(II) ? uX(II.sessionRecording) ? null === (LI = II.sessionRecording) || void 0 === LI ? void 0 : LI.eventTriggers : [] : null == II ? void 0 : II.eventTriggers) || []
          }
          onRemoteConfig(II) {
            this.onConfig(II)
          }
          X(II) {
            return TK(this._instance, this.K.length, this.V, Ya, xa, II)
          }
          triggerStatus(II) {
            const LI = this.triggerStatusNoSideEffects(II);
            return this._instance.register_for_session({
              [qa]: LI
            }), LI
          }
          triggerStatusNoSideEffects(II) {
            return this.X(II)
          }
          checkEventTriggerConditions(II, LI, eI) {
            if (0 === this.K.length) return;
            const AI = this.X(eI) === GK,
              XI = this.K.includes(II);
            !AI && XI && LI("event", II)
          }
          stop() {}
        },
        wK = class {
          constructor(II, LI, eI) {
            if (this._instance = II, this.group = LI, this.Y = new zK(II, LI.id), this.tt = new CK(II, LI.id), this.et = new dK(II), LI.conditions.events && LI.conditions.events.length > 0 || LI.conditions.urls && LI.conditions.urls.length > 0 || LI.conditions.flag) {
              const II = (LI.conditions.events || []).map((II => II.name)),
                AI = {
                  urlTriggers: LI.conditions.urls || [],
                  eventTriggers: II,
                  linkedFlag: LI.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(AI), this.tt.onConfig(AI), this.et.onConfig(AI, eI);
              const XI = [this.tt, this.Y, this.et];
              this.nt = "any" === LI.conditions.matchType ? new JK(XI) : new BK(XI)
            } else this.nt = new hK
          }
          triggerStatus(II) {
            return this.nt.triggerStatus(II)
          }
          triggerStatusNoSideEffects(II) {
            return this.nt.triggerStatusNoSideEffects(II)
          }
          getPendingTriggerConditions(II) {
            return "trigger_pending" !== this.triggerStatusNoSideEffects(II) ? [] : [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(II)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(II)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((II => {
              let {
                status: LI
              } = II;
              return LI === uK
            })).map((II => {
              let {
                label: LI
              } = II;
              return LI
            }))
          }
          checkEventTriggerConditions(II, LI, eI) {
            this.tt.checkEventTriggerConditions(II, LI, eI)
          }
          checkUrlTriggerConditions(II, LI, eI, AI) {
            this.Y.checkUrlTriggerConditions(II, LI, eI, AI)
          }
          activateTrigger(II, LI) {
            var eI;
            const AI = "url" === II ? ra + this.group.id : Ya + this.group.id;
            null === (eI = this._instance.persistence) || void 0 === eI || eI.register({
              [AI]: LI
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function mK(II) {
        if (II.rrwebError) return fK;
        if (!II.receivedFlags) return KK;
        if (!II.isRecordingEnabled) return AK;
        if (II.urlTriggerMatching.urlBlocked) return SK;
        const LI = !0 === II.isSampled,
          eI = new JK([II.eventTriggerMatching, II.urlTriggerMatching, II.linkedFlagMatching]).triggerStatus(II.sessionId);
        return LI ? XK : "trigger_activated" === eI ? aK : "trigger_pending" === eI ? KK : !1 === II.isSampled ? AK : aK
      }

      function UK(II) {
        if (II.rrwebError) return fK;
        if (!II.receivedFlags) return KK;
        if (!II.isRecordingEnabled) return AK;
        if (II.urlTriggerMatching.urlBlocked) return SK;
        const LI = new BK([II.eventTriggerMatching, II.urlTriggerMatching, II.linkedFlagMatching]).triggerStatus(II.sessionId),
          eI = LI !== yK,
          AI = JX(II.isSampled);
        return eI && "trigger_pending" === LI ? KK : eI && "trigger_disabled" === LI || AI && !II.isSampled ? AK : !0 === II.isSampled ? XK : aK
      }

      function sK() {
        const II = [];
        return function(LI, eI) {
          if (uX(eI) || fX(eI)) {
            for (; II.length > 0 && II[II.length - 1] !== this;) II.pop();
            return II.includes(eI) ? "[Circular]" : (II.push(eI), eI)
          }
          return eI
        }
      }

      function WK(II) {
        try {
          const LI = JSON.stringify(II, sK());
          return LI ? new Blob([LI]).size : 0
        } catch (II) {
          return -1
        }
      }

      function FK(II) {
        if (HX(II)) return 4;
        if (yX(II)) return 0;
        switch (typeof II) {
          case "string":
            return II.length + 2;
          case "number":
            return String(II).length;
          case "boolean":
            return II ? 4 : 5;
          case "object": {
            if (fX(II)) {
              let LI = 2;
              for (let eI = 0; II.length > eI; eI++) {
                eI > 0 && (LI += 1);
                const AI = II[eI];
                LI += yX(AI) || HX(AI) ? 4 : FK(AI)
              }
              return LI
            }
            const LI = II;
            let eI = 2,
              AI = !0;
            for (const II in LI) {
              if (!{}.hasOwnProperty.call(LI, II)) continue;
              const XI = LI[II];
              yX(XI) || (AI || (eI += 1), AI = !1, eI += II.length + 3 + FK(XI))
            }
            return eI
          }
          default:
            return 0
        }
      }

      function lK(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (II.size >= LI && II.data.length > 1) {
          const LI = Math.floor(II.data.length / 2),
            eI = II.sizes.slice(0, LI),
            AI = II.sizes.slice(LI);
          return [lK({
            size: eI.reduce(((II, LI) => II + LI), 0),
            data: II.data.slice(0, LI),
            sizes: eI,
            sessionId: II.sessionId,
            windowId: II.windowId
          }), lK({
            size: AI.reduce(((II, LI) => II + LI), 0),
            data: II.data.slice(LI),
            sizes: AI,
            sessionId: II.sessionId,
            windowId: II.windowId
          })].flatMap((II => II))
        }
        return [II]
      }
      var nK = Uint8Array,
        DK = Uint16Array,
        OK = Uint32Array,
        MK = new nK([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        NK = new nK([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        ZK = new nK([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        jK = function(II, LI) {
          for (var eI = new DK(31), AI = 0; 31 > AI; ++AI) eI[AI] = LI += 1 << II[AI - 1];
          var XI = new OK(eI[30]);
          for (AI = 1; 30 > AI; ++AI)
            for (var aI = eI[AI]; eI[AI + 1] > aI; ++aI) XI[aI] = aI - eI[AI] << 5 | AI;
          return [eI, XI]
        },
        QK = jK(MK, 2),
        iK = QK[1];
      QK[0][28] = 258, iK[258] = 28;
      for (var VK = jK(NK, 0)[1], EK = new DK(32768), xK = 0; 32768 > xK; ++xK) {
        var YK = (43690 & xK) >>> 1 | (21845 & xK) << 1;
        EK[xK] = ((65280 & (YK = (61680 & (YK = (52428 & YK) >>> 2 | (13107 & YK) << 2)) >>> 4 | (3855 & YK) << 4)) >>> 8 | (255 & YK) << 8) >>> 1
      }
      var rK = function(II, LI, eI) {
          for (var AI = II.length, XI = 0, aI = new DK(LI); AI > XI; ++XI) ++aI[II[XI] - 1];
          var KI, SI = new DK(LI);
          for (XI = 0; LI > XI; ++XI) SI[XI] = SI[XI - 1] + aI[XI - 1] << 1;
          if (eI) {
            KI = new DK(1 << LI);
            var fI = 15 - LI;
            for (XI = 0; AI > XI; ++XI)
              if (II[XI])
                for (var GI = XI << 4 | II[XI], uI = LI - II[XI], yI = SI[II[XI] - 1]++ << uI, TI = yI | (1 << uI) - 1; TI >= yI; ++yI) KI[EK[yI] >>> fI] = GI
          } else
            for (KI = new DK(AI), XI = 0; AI > XI; ++XI) KI[XI] = EK[SI[II[XI] - 1]++] >>> 15 - II[XI];
          return KI
        },
        RK = new nK(288);
      for (xK = 0; 144 > xK; ++xK) RK[xK] = 8;
      for (xK = 144; 256 > xK; ++xK) RK[xK] = 9;
      for (xK = 256; 280 > xK; ++xK) RK[xK] = 7;
      for (xK = 280; 288 > xK; ++xK) RK[xK] = 8;
      var qK = new nK(32);
      for (xK = 0; 32 > xK; ++xK) qK[xK] = 5;
      var tK = rK(RK, 9, 0),
        gK = rK(qK, 5, 0),
        PK = function(II) {
          return (II / 8 | 0) + (7 & II && 1)
        },
        bK = function(II, LI, eI) {
          (null == LI || 0 > LI) && (LI = 0), (null == eI || eI > II.length) && (eI = II.length);
          var AI = new(II instanceof DK ? DK : II instanceof OK ? OK : nK)(eI - LI);
          return AI.set(II.subarray(LI, eI)), AI
        },
        kK = function(II, LI, eI) {
          var AI = LI / 8 | 0;
          II[AI] |= eI <<= 7 & LI, II[AI + 1] |= eI >>> 8
        },
        oK = function(II, LI, eI) {
          var AI = LI / 8 | 0;
          II[AI] |= eI <<= 7 & LI, II[AI + 1] |= eI >>> 8, II[AI + 2] |= eI >>> 16
        },
        IS = function(II, LI) {
          for (var eI = [], AI = 0; II.length > AI; ++AI) II[AI] && eI.push({
            s: AI,
            f: II[AI]
          });
          var XI = eI.length,
            aI = eI.slice();
          if (!XI) return [new nK(0), 0];
          if (1 == XI) {
            var KI = new nK(eI[0].s + 1);
            return KI[eI[0].s] = 1, [KI, 1]
          }
          eI.sort((function(II, LI) {
            return II.f - LI.f
          })), eI.push({
            s: -1,
            f: 25001
          });
          var SI = eI[0],
            fI = eI[1],
            GI = 0,
            uI = 1,
            yI = 2;
          for (eI[0] = {
              s: -1,
              f: SI.f + fI.f,
              l: SI,
              r: fI
            }; uI != XI - 1;) SI = eI[eI[yI].f > eI[GI].f ? GI++ : yI++], fI = eI[GI != uI && eI[yI].f > eI[GI].f ? GI++ : yI++], eI[uI++] = {
            s: -1,
            f: SI.f + fI.f,
            l: SI,
            r: fI
          };
          var TI = aI[0].s;
          for (AI = 1; XI > AI; ++AI) aI[AI].s > TI && (TI = aI[AI].s);
          var HI = new DK(TI + 1),
            vI = LS(eI[uI - 1], HI, 0);
          if (vI > LI) {
            AI = 0;
            var cI = 0,
              JI = vI - LI,
              BI = 1 << JI;
            for (aI.sort((function(II, LI) {
                return HI[LI.s] - HI[II.s] || II.f - LI.f
              })); XI > AI; ++AI) {
              var hI = aI[AI].s;
              if (LI >= HI[hI]) break;
              cI += BI - (1 << vI - HI[hI]), HI[hI] = LI
            }
            for (cI >>>= JI; cI > 0;) {
              var pI = aI[AI].s;
              LI > HI[pI] ? cI -= 1 << LI - HI[pI]++ - 1 : ++AI
            }
            for (; AI >= 0 && cI; --AI) {
              var zI = aI[AI].s;
              HI[zI] == LI && (--HI[zI], ++cI)
            }
            vI = LI
          }
          return [new nK(HI), vI]
        },
        LS = function(II, LI, eI) {
          return -1 == II.s ? Math.max(LS(II.l, LI, eI + 1), LS(II.r, LI, eI + 1)) : LI[II.s] = eI
        },
        eS = function(II) {
          for (var LI = II.length; LI && !II[--LI];);
          for (var eI = new DK(++LI), AI = 0, XI = II[0], aI = 1, KI = function(II) {
              eI[AI++] = II
            }, SI = 1; LI >= SI; ++SI)
            if (II[SI] == XI && SI != LI) ++aI;
            else {
              if (!XI && aI > 2) {
                for (; aI > 138; aI -= 138) KI(32754);
                aI > 2 && (KI(aI > 10 ? aI - 11 << 5 | 28690 : aI - 3 << 5 | 12305), aI = 0)
              } else if (aI > 3) {
                for (KI(XI), --aI; aI > 6; aI -= 6) KI(8304);
                aI > 2 && (KI(aI - 3 << 5 | 8208), aI = 0)
              }
              for (; aI--;) KI(XI);
              aI = 1, XI = II[SI]
            } return [eI.subarray(0, AI), LI]
        },
        AS = function(II, LI) {
          for (var eI = 0, AI = 0; LI.length > AI; ++AI) eI += II[AI] * LI[AI];
          return eI
        },
        XS = function(II, LI, eI) {
          var AI = eI.length,
            XI = PK(LI + 2);
          II[XI] = 255 & AI, II[XI + 1] = AI >>> 8, II[XI + 2] = 255 ^ II[XI], II[XI + 3] = 255 ^ II[XI + 1];
          for (var aI = 0; AI > aI; ++aI) II[XI + aI + 4] = eI[aI];
          return 8 * (XI + 4 + AI)
        },
        aS = function(II, LI, eI, AI, XI, aI, KI, SI, fI, GI, uI) {
          kK(LI, uI++, eI), ++XI[256];
          for (var yI = IS(XI, 15), TI = yI[0], HI = yI[1], vI = IS(aI, 15), cI = vI[0], JI = vI[1], BI = eS(TI), hI = BI[0], pI = BI[1], zI = eS(cI), dI = zI[0], CI = zI[1], wI = new DK(19), mI = 0; hI.length > mI; ++mI) wI[31 & hI[mI]]++;
          for (mI = 0; dI.length > mI; ++mI) wI[31 & dI[mI]]++;
          for (var UI = IS(wI, 7), sI = UI[0], WI = UI[1], FI = 19; FI > 4 && !sI[ZK[FI - 1]]; --FI);
          var lI, nI, DI, OI, MI = GI + 5 << 3,
            NI = AS(XI, RK) + AS(aI, qK) + KI,
            ZI = AS(XI, TI) + AS(aI, cI) + KI + 14 + 3 * FI + AS(wI, sI) + (2 * wI[16] + 3 * wI[17] + 7 * wI[18]);
          if (NI >= MI && ZI >= MI) return XS(LI, uI, II.subarray(fI, fI + GI));
          if (kK(LI, uI, 1 + (NI > ZI)), uI += 2, NI > ZI) {
            lI = rK(TI, HI, 0), nI = TI, DI = rK(cI, JI, 0), OI = cI;
            var jI = rK(sI, WI, 0);
            for (kK(LI, uI, pI - 257), kK(LI, uI + 5, CI - 1), kK(LI, uI + 10, FI - 4), uI += 14, mI = 0; FI > mI; ++mI) kK(LI, uI + 3 * mI, sI[ZK[mI]]);
            uI += 3 * FI;
            for (var QI = [hI, dI], iI = 0; 2 > iI; ++iI) {
              var VI = QI[iI];
              for (mI = 0; VI.length > mI; ++mI) kK(LI, uI, jI[EI = 31 & VI[mI]]), uI += sI[EI], EI > 15 && (kK(LI, uI, VI[mI] >>> 5 & 127), uI += VI[mI] >>> 12)
            }
          } else lI = tK, nI = RK, DI = gK, OI = qK;
          for (mI = 0; SI > mI; ++mI)
            if (AI[mI] > 255) {
              var EI;
              oK(LI, uI, lI[257 + (EI = AI[mI] >>> 18 & 31)]), uI += nI[EI + 257], EI > 7 && (kK(LI, uI, AI[mI] >>> 23 & 31), uI += MK[EI]);
              var xI = 31 & AI[mI];
              oK(LI, uI, DI[xI]), uI += OI[xI], xI > 3 && (oK(LI, uI, AI[mI] >>> 5 & 8191), uI += NK[xI])
            } else oK(LI, uI, lI[AI[mI]]), uI += nI[AI[mI]];
          return oK(LI, uI, lI[256]), uI + nI[256]
        },
        KS = new OK([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        SS = (new nK(0), function() {
          for (var II = new OK(256), LI = 0; 256 > LI; ++LI) {
            for (var eI = LI, AI = 9; --AI;) eI = (1 & eI && 3988292384) ^ eI >>> 1;
            II[LI] = eI
          }
          return II
        }()),
        fS = function(II, LI, eI) {
          for (; eI; ++LI) II[LI] = eI, eI >>>= 8
        };

      function GS(II, LI) {
        var eI = "";
        if (!LI && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(II);
        for (var AI = 0; II.length > AI;) {
          var XI = II[AI++];
          128 > XI || LI ? eI += String.fromCharCode(XI) : 224 > XI ? eI += String.fromCharCode((31 & XI) << 6 | 63 & II[AI++]) : 240 > XI ? eI += String.fromCharCode((15 & XI) << 12 | (63 & II[AI++]) << 6 | 63 & II[AI++]) : (XI = ((15 & XI) << 18 | (63 & II[AI++]) << 12 | (63 & II[AI++]) << 6 | 63 & II[AI++]) - 65536, eI += String.fromCharCode(55296 | XI >> 10, 56320 | 1023 & XI))
        }
        return eI
      }
      var uS = class {
        constructor(II) {
          let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var eI, AI, XI, aI;
          this._rrweb = II, this.it = LI, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const II = Date.now(),
              LI = II - this.ot;
            LI > 0 ? (this.ct = Math.min(this.dt, this.ct + LI / 1e3 * this.ht), this.ot = II) : this.ot = II
          }, this.ft = II => {
            if (!this.rt[II]) {
              var LI, eI;
              this.rt[II] = !0;
              const AI = this.vt(II);
              null === (LI = (eI = this.it).onBlockedNode) || void 0 === LI || LI.call(eI, II, AI)
            }
          }, this.yt = II => {
            const LI = this.vt(II);
            if ("svg" !== (null == LI ? void 0 : LI.nodeName) && LI instanceof Element) {
              const II = LI.closest("svg");
              if (II) return [this._rrweb.mirror.getId(II), II]
            }
            return [II, LI]
          }, this.vt = II => this._rrweb.mirror.wZ(II), this.bt = II => {
            var LI, eI, AI, XI, aI, KI, SI, fI;
            return (null !== (LI = null === (eI = II.removes) || void 0 === eI ? void 0 : eI.length) && void 0 !== LI ? LI : 0) + (null !== (AI = null === (XI = II.attributes) || void 0 === XI ? void 0 : XI.length) && void 0 !== AI ? AI : 0) + (null !== (aI = null === (KI = II.texts) || void 0 === KI ? void 0 : KI.length) && void 0 !== aI ? aI : 0) + (null !== (SI = null === (fI = II.adds) || void 0 === fI ? void 0 : fI.length) && void 0 !== SI ? SI : 0)
          }, this.throttleMutations = II => {
            if (3 !== II.type || 0 !== II.data.source) return II;
            const LI = II.data,
              eI = this.bt(LI);
            if (LI.attributes) {
              const II = LI.attributes.length;
              LI.attributes = LI.attributes.filter((II => {
                const [LI] = this.yt(II.id);
                return !this.wt.consumeRateLimit(LI) && II
              }));
              const eI = II - LI.attributes.length;
              var AI, XI;
              eI > 0 && (null === (AI = (XI = this.it).onDroppedAttributeMutations) || void 0 === AI || AI.call(XI, eI))
            }
            const aI = this.bt(LI);
            if (0 === aI && eI !== aI) return;
            if (this.kt) return II;
            this.ut();
            const KI = FK(II);
            var SI, fI;
            return KI > this.ct ? (null === (SI = (fI = this.it).onDroppedOversizedMutation) || void 0 === SI || SI.call(fI, KI), void this._t()) : (this.ct -= KI, II)
          }, this._t = () => {
            if (this.St) return;
            const II = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var II, LI;
              this.St = void 0, this.st = Date.now(), null === (II = (LI = this.it).requestFullSnapshot) || void 0 === II || II.call(LI)
            }), II)
          }, this.wt = new pX({
            bucketSize: null !== (eI = this.it.bucketSize) && void 0 !== eI ? eI : 100,
            refillRate: null !== (AI = this.it.refillRate) && void 0 !== AI ? AI : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: nX
          }), this.dt = null !== (XI = this.it.bytesBucketSize) && void 0 !== XI ? XI : 0, this.ht = null !== (aI = this.it.bytesRefillRate) && void 0 !== aI ? aI : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const KI = this.it.resyncIntervalMs;
          this.xt = cX(KI) && Number.isFinite(KI) && KI > 0 ? KI : 3e5
        }
        reset() {
          this.rt = {}, this.St && (clearTimeout(this.St), this.St = void 0), this.st = Date.now()
        }
        stop() {
          this.wt.stop(), this.reset(), this.ct = this.dt, this.ot = Date.now(), this.st = -1 / 0
        }
      };
      Math.trunc || (Math.trunc = function(II) {
        return 0 > II ? Math.ceil(II) : Math.floor(II)
      }), Number.isInteger || (Number.isInteger = function(II) {
        return cX(II) && isFinite(II) && Math.floor(II) === II
      }), oA && !yX(oA.crypto) && crypto;
      let yS = null;
      const TS = {
        At() {
          if (!HX(yS)) return yS;
          if (yS = !0, yX(oA)) yS = !1;
          else try {
            const II = "__support__";
            TS.$t(II, "xyz"), '"xyz"' !== TS.Ot(II) && (yS = !1), TS.Pt(II)
          } catch (II) {
            yS = !1
          }
          return yS
        },
        Lt(II) {
          nX.error("sessionStorage error: ", II)
        },
        Ot(II) {
          try {
            return null == oA ? void 0 : oA.sessionStorage.getItem(II)
          } catch (II) {
            TS.Lt(II)
          }
          return null
        },
        Dt(II) {
          try {
            return JSON.parse(TS.Ot(II)) || null
          } catch (II) {}
          return null
        },
        $t(II, LI) {
          try {
            return null == oA || oA.sessionStorage.setItem(II, JSON.stringify(LI)), !0
          } catch (II) {
            TS.Lt(II)
          }
          return !1
        },
        Pt(II) {
          try {
            null == oA || oA.sessionStorage.removeItem(II)
          } catch (II) {
            TS.Lt(II)
          }
        }
      };
      FX.DEBUG = !1, FX.LIB_VERSION = "1.438.7", FX.LIB_NAME = "web";
      var HS = FX,
        vS = class {
          constructor(II) {
            if (!II.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = II.get_property.bind(II), this.Nt = II.persistence.set_property.bind(II.persistence)
          }
          trackSize(II, LI) {
            this.Nt(Ra, {
              sessionId: II,
              size: this.currentTrackedSize(II) + LI
            })
          }
          currentTrackedSize(II) {
            const LI = this.Ft(Ra);
            return uX(eI = LI) && TX(eI.sessionId) && cX(eI.size) && LI.sessionId === II ? LI.size : 0;
            var eI
          }
        };

      function cS(II, LI) {
        return function(II) {
          let LI = 0;
          for (let eI = 0; II.length > eI; eI++) LI = (LI << 5) - LI + II.charCodeAt(eI), LI |= 0;
          return Math.abs(LI)
        }(II) % 100 < hX(100 * LI, 0, 100, nX)
      }
      const JS = (II, LI) => {
          if (!(II => {
              try {
                new RegExp(II)
              } catch (II) {
                return !1
              }
              return !0
            })(LI)) return !1;
          try {
            return new RegExp(LI).test(II)
          } catch (II) {
            return !1
          }
        },
        BS = II => II.toLowerCase(),
        hS = {
          exact: (II, LI) => LI.some((LI => II.some((II => LI === II)))),
          is_not: (II, LI) => LI.every((LI => II.every((II => LI !== II)))),
          regex: (II, LI) => LI.some((LI => II.some((II => JS(LI, II))))),
          not_regex: (II, LI) => LI.every((LI => II.every((II => !JS(LI, II))))),
          icontains: (II, LI) => LI.map(BS).some((LI => II.map(BS).some((II => LI.includes(II))))),
          not_icontains: (II, LI) => LI.map(BS).every((LI => II.map(BS).every((II => !LI.includes(II))))),
          gt: (II, LI) => LI.some((LI => {
            const eI = parseFloat(LI);
            return !isNaN(eI) && II.some((II => eI > parseFloat(II)))
          })),
          lt: (II, LI) => LI.some((LI => {
            const eI = parseFloat(LI);
            return !isNaN(eI) && II.some((II => eI < parseFloat(II)))
          }))
        },
        pS = new Set(["is_not", "not_icontains", "not_regex"]);

      function zS(II, LI, eI) {
        return !II || 0 === II.length || II.every((II => {
          const AI = "person" === II.type ? eI : LI,
            XI = null == AI ? void 0 : AI[II.key],
            aI = II.operator || "exact";
          if (yX(XI) || HX(XI)) return pS.has(aI);
          const KI = hS[aI];
          return !!KI && !yX(II.value) && !HX(II.value) && KI(fX(II.value) ? II.value.map(String) : [String(II.value)], fX(XI) ? XI.map(String) : [String(XI)])
        }))
      }
      const dS = DX("[SessionRecording]");

      function CS(II, LI) {
        return LI ? II : "!" + II
      }

      function wS(II, LI) {
        return II === LI || II !== "!" + LI && null
      }
      var mS = class {
          constructor(II, LI, eI, AI, XI, aI, KI) {
            this._instance = II, this.Y = LI, this.tt = eI, this.et = AI, this.qt = XI, this.jt = aI, this.Bt = KI, this.zt = null, this.Ht = UK
          }
          onRemoteConfig(II) {
            this.zt = cX(II.sampleRate) ? II.sampleRate : null, "any" === II.triggerMatchType ? (this.Ut = new JK([this.tt, this.Y]), this.Ht = mK) : (this.Ut = new BK([this.tt, this.Y]), this.Ht = UK), this._instance.register_for_session({
              [ba]: II.triggerMatchType
            }), this.Y.onConfig(II), this.tt.onConfig(II), this.et.onConfig(II, ((II, LI) => {
              this.qt("linked_flag_matched", {
                flag: II,
                variant: LI
              }), this.Bt()
            }))
          }
          getStatus(II) {
            return this.Ht({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: II.isSampled,
              rrwebError: II.rrwebError,
              urlTriggerMatching: II.urlTriggerMatching,
              eventTriggerMatching: II.eventTriggerMatching,
              linkedFlagMatching: II.linkedFlagMatching,
              sessionId: II.sessionId
            })
          }
          getMinimumDuration(II) {
            const LI = this._instance.get_property("$session_recording_remote_config"),
              eI = null == LI ? void 0 : LI.minimumDurationMilliseconds;
            return cX(eI) ? eI : null
          }
          checkUrlTriggers(II, LI, eI, AI) {
            this.Y.checkUrlTriggerConditions(LI, eI, AI, II)
          }
          setupEventTriggerListeners(II, LI, eI) {
            if (0 !== this.tt.K.length && vX(this.Wt)) return this.Wt = II((II => {
              try {
                this.tt.checkEventTriggerConditions(II.event, eI, LI)
              } catch (II) {
                dS.error("Could not activate event trigger", II)
              }
            })), this.Wt
          }
          makeSamplingDecisions(II) {
            var LI;
            const eI = this.zt;
            var AI, XI;
            if (!cX(eI)) return null === (AI = this._instance.persistence) || void 0 === AI || AI.unregister("$session_is_sampled"), void(null === (XI = this._instance.persistence) || void 0 === XI || XI.unregister("$replay_sample_rate"));
            const aI = this._instance.get_property(Va),
              KI = this._instance.get_property("$replay_sample_rate"),
              SI = wS(aI, II),
              fI = cX(KI) && KI !== eI,
              GI = yX(KI) && aI === II,
              uI = fI || GI || !JX(SI),
              yI = uI ? cS(II, eI) : SI;
            uI && (yI ? this.qt("sampled") : dS.warn(`Sample rate (${eI}) has determined that this sessionId (${II}) will not be sent to the server.`)), null === (LI = this._instance.persistence) || void 0 === LI || LI.register({
              $session_is_sampled: CS(II, yI),
              $replay_sample_rate: HX(KI) && aI === II ? null : eI
            })
          }
          ensureSamplingDecision(II) {
            if (!cX(this.zt)) return;
            const LI = this._instance.get_property(Va);
            JX(wS(LI, II)) || this.makeSamplingDecisions(II)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var II, LI, eI, AI, XI;
            null === (II = this._instance.persistence) || void 0 === II || II.unregister("$session_recording_event_trigger_activated_session"), null === (LI = this._instance.persistence) || void 0 === LI || LI.unregister("$session_recording_url_trigger_activated_session"), null === (eI = this._instance.persistence) || void 0 === eI || eI.unregister("$session_is_sampled"), null === (AI = this._instance.persistence) || void 0 === AI || AI.unregister("$replay_sample_rate"), null === (XI = this._instance.persistence) || void 0 === XI || XI.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(II) {}
          hasPendingTriggers(II) {
            var LI;
            return (null === (LI = this.Ut) || void 0 === LI ? void 0 : LI.triggerStatus(II)) === uK
          }
          getPendingTriggerConditions(II) {
            return [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(II)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(II)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((II => {
              let {
                status: LI
              } = II;
              return LI === uK
            })).map((II => {
              let {
                label: LI
              } = II;
              return LI
            }))
          }
          stop() {
            var II;
            null === (II = this.Wt) || void 0 === II || II.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        US = class {
          constructor(II, LI, eI, AI, XI) {
            this._instance = II, this.Y = LI, this.qt = eI, this.Vt = AI, this.Bt = XI, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(II) {
            II.triggerGroups && 0 !== II.triggerGroups.length ? (this.Jt(II.triggerGroups), this._instance.register_for_session({
              [ba]: "v2_trigger_groups",
              [ka]: II.triggerGroups.length
            }), this.Y.onConfig(II)) : dS.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(II) {
            return function(II) {
              if (II.rrwebError) return fK;
              if (!II.receivedFlags) return KK;
              if (!II.isRecordingEnabled) return AK;
              if (II.urlTriggerMatching.urlBlocked) return SK;
              const LI = II.triggerGroupMatchers,
                eI = II.triggerGroupSamplingResults;
              if (0 === LI.length) return AK;
              let AI = !1,
                XI = !1;
              for (const aI of LI) {
                const LI = aI.triggerStatus(II.sessionId);
                if ("trigger_activated" === LI) {
                  const II = aI.group.id,
                    LI = eI.get(II);
                  yX(LI) ? nX.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: II
                  }) : !0 === LI && (XI = !0)
                } else "trigger_pending" === LI && (AI = !0)
              }
              return XI ? XK : AI ? KK : AK
            }({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: II.isSampled,
              rrwebError: II.rrwebError,
              urlTriggerMatching: II.urlTriggerMatching,
              eventTriggerMatching: II.eventTriggerMatching,
              linkedFlagMatching: II.linkedFlagMatching,
              sessionId: II.sessionId,
              triggerGroupMatchers: this.Gt,
              triggerGroupSamplingResults: this.Qt,
              minimumDuration: this.getMinimumDuration(II.sessionId)
            })
          }
          getMinimumDuration(II) {
            let LI = null;
            for (const eI of this.Gt)
              if ("trigger_activated" === eI.triggerStatus(II)) {
                const II = eI.group.minDurationMs;
                cX(II) && (HX(LI) || LI > II) && (LI = II)
              } return LI
          }
          checkUrlTriggers(II, LI, eI, AI) {
            this.Y.checkUrlBlocklist(LI, eI);
            for (const XI of this.Gt) XI.checkUrlTriggerConditions(LI, eI, (LI => {
              this.Kt(XI, void 0) && (XI.activateTrigger(LI, II), this.updateActiveTriggers(II), this.Bt(LI))
            }), II)
          }
          setupEventTriggerListeners(II, LI, eI) {
            return this.Wt = II((II => {
              var eI;
              if (this.Zt) return dS.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (eI = this.Wt) || void 0 === eI || eI.call(this), void(this.Wt = void 0);
              try {
                for (const eI of this.Gt) eI.checkEventTriggerConditions(II.event, (AI => {
                  if (!this.Kt(eI, II.properties)) return;
                  const XI = (eI.group.conditions.events || []).filter((LI => LI.name === II.event)),
                    aI = this._instance.get_property(xX);
                  XI.some((LI => !LI.properties || 0 === LI.properties.length || zS(LI.properties, II.properties, aI))) && (eI.activateTrigger(AI, LI), this.updateActiveTriggers(LI), this.Bt(AI))
                }), LI)
              } catch (II) {
                dS.error("Could not activate event trigger for trigger groups", II)
              }
            })), this.Wt
          }
          makeSamplingDecisions(II) {
            for (const eI of this.Gt) {
              var LI;
              const AI = eI.group,
                XI = AI.id,
                aI = AI.sampleRate,
                KI = "$posthog_sr_group_sampling_" + XI,
                SI = this._instance.get_property(KI);
              let fI = null,
                GI = !1,
                uI = !1,
                yI = !1;
              if (uX(SI)) {
                const LI = SI.sessionId,
                  eI = SI.sampleRate,
                  AI = SI.sampled;
                GI = "string" == typeof LI && LI !== II, uI = cX(eI) && eI !== aI, fI = LI === II && cX(eI) && eI === aI && JX(AI) ? AI : null
              } else fI = SI === II || null, GI = "string" == typeof SI && SI !== II, yI = SI === II;
              const TI = GI || uI || yI || !JX(fI),
                HI = TI ? cS(II + XI, aI) : fI;
              TI && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: XI,
                group_name: AI.name,
                sampleRate: aI,
                isSampled: HI
              }), this.Qt.set(XI, HI), null === (LI = this._instance.persistence) || void 0 === LI || LI.register({
                [KI]: {
                  sessionId: II,
                  sampleRate: aI,
                  sampled: HI
                }
              })
            }
            this.updateActiveTriggers(II)
          }
          ensureSamplingDecision(II) {}
          onFlushComplete() {
            this.Zt = !0
          }
          clearConditionalRecordingPersistence() {
            var II, LI, eI;
            null === (II = this._instance.persistence) || void 0 === II || II.unregister("$session_is_sampled"), null === (LI = this._instance.persistence) || void 0 === LI || LI.unregister("$replay_sample_rate"), null === (eI = this._instance.persistence) || void 0 === eI || eI.unregister("$session_past_minimum_duration");
            for (const KI of this.Gt) {
              var AI, XI, aI;
              const II = KI.group.id;
              null === (AI = this._instance.persistence) || void 0 === AI || AI.unregister("$posthog_sr_group_event_trigger_" + II), null === (XI = this._instance.persistence) || void 0 === XI || XI.unregister("$posthog_sr_group_url_trigger_" + II), null === (aI = this._instance.persistence) || void 0 === aI || aI.unregister("$posthog_sr_group_sampling_" + II)
            }
          }
          updateActiveTriggers(II) {
            const LI = [];
            for (const eI of this.Gt) {
              const AI = eI.group,
                XI = AI.id,
                aI = "trigger_activated" === eI.triggerStatus(II),
                KI = !0 === this.Qt.get(XI);
              aI && LI.push({
                id: XI,
                name: AI.name,
                matched: !0,
                sampled: KI
              })
            }
            this._instance.register_for_session({
              [ga]: LI
            })
          }
          hasPendingTriggers(II) {
            for (const LI of this.Gt)
              if ("trigger_pending" === LI.triggerStatus(II)) return !0;
            return !1
          }
          getPendingTriggerConditions(II) {
            return this.Gt.flatMap((LI => "trigger_pending" !== LI.triggerStatusNoSideEffects(II) ? [] : LI.getPendingTriggerConditions(II).map((II => `trigger group "${LI.group.name}": ${II}`))))
          }
          stop() {
            var II;
            null === (II = this.Wt) || void 0 === II || II.call(this), this.Wt = void 0, this.Gt.forEach((II => II.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(II, LI) {
            const eI = II.group.conditions.properties;
            return !eI || 0 === eI.length || zS(eI, LI, this._instance.get_property(xX))
          }
          Jt(II) {
            this.Gt.forEach((II => II.stop())), this.Gt = [], this.Qt.clear();
            for (const LI of II) {
              const II = new wK(this._instance, LI, ((II, eI) => {
                this.qt("linked_flag_matched", {
                  flag: II,
                  variant: eI,
                  group_id: LI.id,
                  group_name: LI.name
                }), this.Bt()
              }));
              this.Gt.push(II)
            }
          }
        };
      const sS = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        WS = 1e5,
        FS = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        lS = [],
        nS = () => !1,
        DS = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        OS = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        MS = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        NS = "Accommodation AdministrativeArea Country Place State".split(" "),
        ZS = {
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
            potentialAction: OS,
            publisher: MS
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
            item: lS
          },
          Offer: {
            seller: MS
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
            manufacturer: MS,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: MS,
            areaServed: NS,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: lS
          }
        },
        jS = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), ZS.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), ZS.Event],
          [MS, ZS.Organization],
          [NS, ZS.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), ZS.Product]
        ];

      function QS(II, LI) {
        return KX.call(II, LI) ? II[LI] : void 0
      }

      function iS(II) {
        const LI = typeof II;
        return HX(II) || "string" === LI || "number" === LI || "boolean" === LI
      }

      function VS(II, LI) {
        return LI && function(II) {
          return TX(II) && /^(https?:\/\/|\/|\.\.?\/)/i.test(II.trim())
        }(II) ? LI(II.trim()) || void 0 : II
      }

      function ES(II, LI) {
        return fX(II) && II.every(iS) ? II.map((II => VS(II, LI))).filter((II => !yX(II))) : iS(II) ? VS(II, LI) : void 0
      }

      function xS(II, LI) {
        if ("string" != typeof II) return;
        const eI = II.trim(),
          AI = eI.indexOf("#"),
          XI = 0 > AI ? eI : eI.slice(AI + 1);
        if (XI && !(0 > AI && (/^[a-z][a-z\d+.-]*:/i.test(eI) || eI.includes("/") || eI.includes("?")))) try {
          return LI(XI) ? XI : void 0
        } catch (II) {
          return
        }
      }

      function YS(II) {
        if (KX.call(ZS, II)) return ZS[II];
        for (const [LI, eI] of jS)
          if (LI.includes(II)) return eI
      }

      function rS(II, LI, eI) {
        Object.defineProperty(II, LI, {
          configurable: !0,
          enumerable: !0,
          value: eI,
          writable: !0
        })
      }

      function RS(II, LI, eI, AI) {
        if (fX(II)) {
          const XI = II.map((II => RS(II, LI, eI, AI))).filter((II => !yX(II)));
          return XI.length ? XI : void 0
        }
        return qS(II, LI, eI, AI) || void 0
      }

      function qS(II, LI, eI, AI) {
        if (!uX(II) || ! function(II) {
            return II.remainingNodes ? (II.remainingNodes--, !0) : (II.exceeded = !0, !1)
          }(eI)) return null;
        const XI = QS(II, "@type"),
          aI = function(II) {
            const LI = new Set,
              eI = "string" == typeof II ? [II] : fX(II) ? II : [],
              AI = [];
            for (const XI of eI) {
              if ("string" != typeof XI) continue;
              const II = XI.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= II.length && FS.test(II) && !LI.has(II) && (LI.add(II), AI.push(II), 20 === AI.length)) break
            }
            return AI
          }(XI),
          KI = aI.filter((II => !!YS(II) && (!AI || !AI.length || AI.includes(II)))),
          SI = {};
        for (const GI of DS) {
          const AI = "@type" === GI ? aI.length ? "string" == typeof XI ? aI[0] : aI : void 0 : "@id" === GI ? xS(QS(II, GI), LI) : ES(QS(II, GI), eI.maskUrl);
          yX(AI) || rS(SI, GI, AI)
        }
        for (const GI of KI) {
          const AI = YS(GI);
          for (const XI of Object.keys(AI)) {
            const aI = QS(II, XI),
              KI = AI[XI];
            if (!0 === KI) {
              const II = ES(aI, eI.maskUrl);
              yX(II) || rS(SI, XI, II)
            } else {
              const II = RS(aI, LI, eI, KI);
              yX(II) || rS(SI, XI, II)
            }
          }
        }
        const fI = RS(QS(II, "@graph"), LI, eI);
        return yX(fI) || rS(SI, "@graph", fI), Object.keys(SI).length ? SI : null
      }

      function tS(II, LI, eI) {
        if (!uX(II)) return null;
        const XI = QS(II, "@context");
        if ("string" != typeof XI || !/^https?:\/\/schema\.org\/?$/.test(XI)) return null;
        const aI = qS(II, LI, eI);
        return aI ? AI({
          "@context": "https://schema.org"
        }, aI) : null
      }

      function gS(II) {
        var LI;
        return "SCRIPT" === II.nodeName && "application/ld+json" === (null === (LI = II.getAttribute("type")) || void 0 === LI ? void 0 : LI.trim().toLowerCase())
      }

      function PS(II, LI, eI) {
        if ("string" == typeof LI ? II.classList.contains(LI) : LI && Array.from(II.classList).some((II => (LI.lastIndex = 0, LI.test(II))))) return !0;
        try {
          return !!eI && II.matches(eI)
        } catch (II) {
          return !1
        }
      }

      function bS(II, LI, eI) {
        for (let AI = II; AI;) {
          if (PS(AI, LI, eI)) return !0;
          const II = AI.parentNode;
          AI = AI.parentElement || (II && II.nodeType === II.DOCUMENT_FRAGMENT_NODE ? II.host : null)
        }
        return !1
      }

      function kS(II) {
        return gS(II) ? [II] : II.nodeType !== II.ELEMENT_NODE ? [] : Array.from(II.querySelectorAll("script")).filter(gS)
      }

      function oS(II) {
        return uX(II) ? II.network_timing : II
      }
      const If = DX("[SessionRecording]"),
        Lf = [1, 2, 3, 4, 5, 6, 7, 12],
        ef = II => ({
          rrwebMethod: II,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function Af() {
        var II;
        return null == XX || null === (II = XX.__PosthogExtensions__) || void 0 === II ? void 0 : II.rrweb
      }

      function Xf() {
        var II;
        return null === (II = Af()) || void 0 === II ? void 0 : II.record
      }

      function af(II) {
        try {
          return JSON.stringify(II)
        } catch (LI) {
          if (LI instanceof RangeError) throw LI;
          return JSON.stringify(II, sK())
        }
      }

      function Kf(II) {
        return GS(function(II, LI) {
          void 0 === LI && (LI = {});
          var eI = function() {
              var II = 4294967295;
              return {
                p(LI) {
                  for (var eI = II, AI = 0; LI.length > AI; ++AI) eI = SS[255 & eI ^ LI[AI]] ^ eI >>> 8;
                  II = eI
                },
                d: () => 4294967295 ^ II
              }
            }(),
            AI = II.length;
          eI.p(II);
          var XI, aI, KI, SI, fI = (SI = 10 + ((XI = LI).filename && XI.filename.length + 1 || 0), function(II, LI, eI, AI, XI, aI) {
              var KI = II.length,
                SI = new nK(AI + KI + 5 * (1 + Math.floor(KI / 7e3)) + 8),
                fI = SI.subarray(AI, SI.length - 8),
                GI = 0;
              if (!LI || 8 > KI)
                for (var uI = 0; KI >= uI; uI += 65535) {
                  var yI = uI + 65535;
                  KI > yI ? GI = XS(fI, GI, II.subarray(uI, yI)) : (fI[uI] = aI, GI = XS(fI, GI, II.subarray(uI, KI)))
                } else {
                  for (var TI = KS[LI - 1], HI = TI >>> 13, vI = 8191 & TI, cI = (1 << eI) - 1, JI = new DK(32768), BI = new DK(cI + 1), hI = Math.ceil(eI / 3), pI = 2 * hI, zI = function(LI) {
                      return (II[LI] ^ II[LI + 1] << hI ^ II[LI + 2] << pI) & cI
                    }, dI = new OK(25e3), CI = new DK(288), wI = new DK(32), mI = 0, UI = 0, sI = (uI = 0, 0), WI = 0, FI = 0; KI > uI; ++uI) {
                    var lI = zI(uI),
                      nI = 32767 & uI,
                      DI = BI[lI];
                    if (JI[nI] = DI, BI[lI] = nI, uI >= WI) {
                      var OI = KI - uI;
                      if ((mI > 7e3 || sI > 24576) && OI > 423) {
                        GI = aS(II, fI, 0, dI, CI, wI, UI, sI, FI, uI - FI, GI), sI = mI = UI = 0, FI = uI;
                        for (var MI = 0; 286 > MI; ++MI) CI[MI] = 0;
                        for (MI = 0; 30 > MI; ++MI) wI[MI] = 0
                      }
                      var NI = 2,
                        ZI = 0,
                        jI = vI,
                        QI = nI - DI & 32767;
                      if (OI > 2 && lI == zI(uI - QI))
                        for (var iI = Math.min(HI, OI) - 1, VI = Math.min(32767, uI), EI = Math.min(258, OI); VI >= QI && --jI && nI != DI;) {
                          if (II[uI + NI] == II[uI + NI - QI]) {
                            for (var xI = 0; EI > xI && II[uI + xI] == II[uI + xI - QI]; ++xI);
                            if (xI > NI) {
                              if (NI = xI, ZI = QI, xI > iI) break;
                              var YI = Math.min(QI, xI - 2),
                                rI = 0;
                              for (MI = 0; YI > MI; ++MI) {
                                var RI = uI - QI + MI + 32768 & 32767,
                                  qI = RI - JI[RI] + 32768 & 32767;
                                qI > rI && (rI = qI, DI = RI)
                              }
                            }
                          }
                          QI += (nI = DI) - (DI = JI[nI]) + 32768 & 32767
                        }
                      if (ZI) {
                        dI[sI++] = 268435456 | iK[NI] << 18 | VK[ZI];
                        var tI = 31 & iK[NI],
                          gI = 31 & VK[ZI];
                        UI += MK[tI] + NK[gI], ++CI[257 + tI], ++wI[gI], WI = uI + NI, ++mI
                      } else dI[sI++] = II[uI], ++CI[II[uI]]
                    }
                  }
                  GI = aS(II, fI, aI, dI, CI, wI, UI, sI, FI, uI - FI, GI)
                }
              return bK(SI, 0, AI + PK(GI) + 8)
            }(aI = II, null == (KI = LI).level ? 6 : KI.level, null == KI.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(aI.length)))) : 12 + KI.mem, SI, 0, !0)),
            GI = fI.length;
          return function(II, LI) {
            var eI = LI.filename;
            if (II[0] = 31, II[1] = 139, II[2] = 8, II[8] = 2 > LI.level ? 4 : 9 == LI.level ? 2 : 0, II[9] = 3, 0 != LI.mtime && fS(II, 4, Math.floor(new Date(LI.mtime || Date.now()) / 1e3)), eI) {
              II[3] = 8;
              for (var AI = 0; eI.length >= AI; ++AI) II[AI + 10] = eI.charCodeAt(AI)
            }
          }(fI, LI), fS(fI, GI - 8, eI.d()), fS(fI, GI - 4, AI), fI
        }(function(II) {
          var LI = II.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(II);
          for (var eI = new nK(II.length + (II.length >>> 1)), AI = 0, XI = function(II) {
              eI[AI++] = II
            }, aI = 0; LI > aI; ++aI) {
            if (AI + 5 > eI.length) {
              var KI = new nK(AI + 8 + (LI - aI << 1));
              KI.set(eI), eI = KI
            }
            var SI = II.charCodeAt(aI);
            128 > SI ? XI(SI) : 2048 > SI ? (XI(192 | SI >>> 6), XI(128 | 63 & SI)) : SI > 55295 && 57344 > SI ? (XI(240 | (SI = 65536 + (1047552 & SI) | 1023 & II.charCodeAt(++aI)) >>> 18), XI(128 | SI >>> 12 & 63), XI(128 | SI >>> 6 & 63), XI(128 | 63 & SI)) : (XI(224 | SI >>> 12), XI(128 | SI >>> 6 & 63), XI(128 | 63 & SI))
          }
          return bK(eI, 0, AI)
        }(af(II))), !0)
      }

      function Sf(II) {
        return ff.apply(this, arguments)
      }

      function ff() {
        return ff = aI((function*(II) {
          const LI = yield function(II) {
            return sX.apply(this, arguments)
          }(af(II), HS.DEBUG, {
            rethrow: !0
          });
          return GS(new Uint8Array(yield LI.arrayBuffer()), !0)
        })), ff.apply(this, arguments)
      }
      let Gf, uf;
      const yf = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let Tf = !1;

      function Hf(II) {
        var LI;
        return fX(II) && 0 === II.length ? (Gf = null !== (LI = Gf) && void 0 !== LI ? LI : Kf([]), Gf) : Kf(II)
      }

      function vf(II) {
        return Jf.apply(this, arguments)
      }

      function Jf() {
        return (Jf = aI((function*(II) {
          var LI;
          return fX(II) && 0 === II.length ? Gf || (uf = null !== (LI = uf) && void 0 !== LI ? LI : Sf([]).then((II => (Gf = II, II))).catch((II => {
            throw Gf = void 0, uf = void 0, II
          })), uf) : Sf(II)
        }))).apply(this, arguments)
      }

      function Bf(II) {
        return yf && !Tf && function(II) {
          return 2 === II.type || 3 === II.type && (0 === II.data.source || 8 === II.data.source)
        }(II)
      }

      function hf(II) {
        return {
          event: II,
          size: FK(II)
        }
      }

      function pf(II, LI) {
        return AI(AI({}, II), {}, {
          data: LI,
          cv: "2024-10"
        })
      }

      function zf(II, LI) {
        return AI(AI({}, II), {}, {
          cv: "2024-10",
          data: AI(AI({}, II.data), LI)
        })
      }

      function df(II) {
        try {
          if (2 === II.type) return hf(pf(II, Kf(II.data)));
          if (3 === II.type && 0 === II.data.source) return hf(zf(II, {
            texts: Hf(II.data.texts),
            attributes: Hf(II.data.attributes),
            removes: Hf(II.data.removes),
            adds: Hf(II.data.adds)
          }));
          if (3 === II.type && 8 === II.data.source) return hf(zf(II, {
            adds: II.data.adds ? Kf(II.data.adds) : void 0,
            removes: II.data.removes ? Kf(II.data.removes) : void 0
          }))
        } catch (II) {
          If.warn("could not compress event - will use uncompressed event", II)
        }
        return {
          event: II,
          size: WK(II)
        }
      }

      function Cf() {
        return (Cf = aI((function*(II) {
          try {
            if (2 === II.type) return hf(pf(II, yield Sf(II.data)));
            if (3 === II.type && 0 === II.data.source) {
              const [LI, eI, AI, XI] = yield Promise.all([vf(II.data.texts), vf(II.data.attributes), vf(II.data.removes), vf(II.data.adds)]);
              return hf(zf(II, {
                texts: LI,
                attributes: eI,
                removes: AI,
                adds: XI
              }))
            }
            if (3 === II.type && 8 === II.data.source) {
              const [LI, eI] = yield Promise.all([II.data.adds ? Sf(II.data.adds) : void 0, II.data.removes ? Sf(II.data.removes) : void 0]);
              return hf(zf(II, {
                adds: LI,
                removes: eI
              }))
            }
          } catch (LI) {
            return (II => {
              if (!II || "object" != typeof II) return !1;
              const LI = "name" in II ? String(II.name) : "";
              return (II => !(!II || "object" != typeof II) && "NotReadableError" === ("name" in II ? String(II.name) : ""))(II) || LI === dX
            })(LI) && (Tf = !0), If.warn("could not compress event asynchronously - trying synchronous compression", LI), df(II)
          }
          return {
            event: II,
            size: WK(II)
          }
        }))).apply(this, arguments)
      }

      function wf(II, LI) {
        return 5 === II.type && II.data.tag === LI
      }

      function mf(II) {
        return wf(II, "sessionIdle")
      }

      function Uf(II) {
        return wf(II, "$session_ending")
      }

      function sf(II) {
        return wf(II, "$session_starting")
      }
      var Wf = class {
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
          return wS(this._instance.get_property(Va), this.sessionId)
        }
        get zt() {
          var II;
          const LI = null === (II = this.ne) || void 0 === II ? void 0 : II.sampleRate;
          return cX(LI) ? LI : null
        }
        get ie() {
          var II, LI;
          return null !== (II = null === (LI = this.re) || void 0 === LI ? void 0 : LI.getMinimumDuration(this.sessionId)) && void 0 !== II ? II : null
        }
        constructor(II, LI) {
          this._instance = II, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (II, LI, eI) => {
            var AI, XI, aI, KI;
            if (!eI) return;
            if (II === this.Xt && LI === this.je) return;
            const SI = !eI.noSessionId && (eI.activityTimeout || eI.sessionPastMaximumLength),
              fI = this.Xt,
              GI = this.je;
            var uI;
            if (SI && this.Vt("$session_ending", {
                currentSessionId: fI,
                currentWindowId: GI,
                nextSessionId: II,
                nextWindowId: LI,
                changeReason: eI,
                lastActivityTimestamp: this.le,
                flushed_size: null === (uI = this.Be) || void 0 === uI ? void 0 : uI.currentTrackedSize(fI)
              }), null === (AI = this._instance.persistence) || void 0 === AI || AI.unregister("$debug_first_full_snapshot_timestamp"), null === (XI = Af()) || void 0 === XI || null === (aI = XI.resetMaxDepthState) || void 0 === aI || aI.call(XI), this.Vt("$session_id_change", {
                sessionId: II,
                windowId: LI,
                changeReason: eI
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === II && this.je === LI)) {
              const LI = this.Xt !== II && !1 !== this.de;
              this.de = "unknown", this.He(LI)
            }
            SI && this.Vt("$session_starting", {
              previousSessionId: fI,
              previousWindowId: GI,
              nextSessionId: II,
              nextWindowId: LI,
              changeReason: eI,
              lastActivityTimestamp: this.le
            }), null === (KI = this.re) || void 0 === KI || KI.makeSamplingDecisions(II)
          }, this.Ue = !1, this.We = () => {
            var II;
            return (null === (II = this._instance.persistence) || void 0 === II ? void 0 : II.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var II, LI;
            if (0 === this.Rt.data.length) return null;
            const eI = null === (II = this.Rt.data[0]) || void 0 === II ? void 0 : II.timestamp,
              AI = null === (LI = this.Rt.data[this.Rt.data.length - 1]) || void 0 === LI ? void 0 : LI.timestamp;
            return cX(eI) && cX(AI) ? AI - eI : null
          }, this.Ge = () => {
            var II, LI;
            const eI = this.ie;
            if (!cX(eI)) return !1;
            if (null === (II = null === (LI = this._instance.config.session_recording) || void 0 === LI ? void 0 : LI.strictMinimumDuration) || void 0 === II || !II) {
              const II = this.Qe;
              return cX(II) && II >= 0 && eI > II
            }
            if (this.We()) return !1;
            const AI = this.Ve();
            return !!HX(AI) || eI > AI || (null === (XI = this._instance.persistence) || void 0 === XI || XI.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var XI
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == LX ? void 0 : LX.visibilityState) && ("visible" === LX.visibilityState && (this.Je = !0), this.Vt("window " + LX.visibilityState, {}))
          }, this.Je = null == LI || LI;
          const {
            sessionId: eI,
            windowId: AI,
            sessionStartTimestamp: XI
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = eI, this.je = AI, this._sessionStartTimestamp = XI, this.et = new dK(this._instance), this.Y = new zK(this._instance), this.tt = new CK(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || If.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new vS(this._instance)
        }
        setDocumentWasEverVisible(II) {
          II && (this.Je = !0)
        }
        get ln() {
          var II, LI, eI, AI, XI, aI, KI, SI, fI;
          const GI = null === (II = this.ne) || void 0 === II ? void 0 : II.masking,
            uI = {
              maskAllInputs: null === (LI = this._instance.config.session_recording) || void 0 === LI ? void 0 : LI.maskAllInputs,
              maskTextSelector: null === (eI = this._instance.config.session_recording) || void 0 === eI ? void 0 : eI.maskTextSelector,
              blockSelector: null === (AI = this._instance.config.session_recording) || void 0 === AI ? void 0 : AI.blockSelector,
              maskAllElementAttributes: null === (XI = this._instance.config.session_recording) || void 0 === XI ? void 0 : XI.maskAllElementAttributes
            },
            yI = null !== (aI = null == uI ? void 0 : uI.maskAllInputs) && void 0 !== aI ? aI : null == GI ? void 0 : GI.maskAllInputs,
            TI = null !== (KI = null == uI ? void 0 : uI.maskTextSelector) && void 0 !== KI ? KI : null == GI ? void 0 : GI.maskTextSelector,
            HI = null !== (SI = null == uI ? void 0 : uI.blockSelector) && void 0 !== SI ? SI : null == GI ? void 0 : GI.blockSelector,
            vI = null !== (fI = null == uI ? void 0 : uI.maskAllElementAttributes) && void 0 !== fI ? fI : null == GI ? void 0 : GI.maskAllElementAttributes;
          return yX(yI) && yX(TI) && yX(HI) && yX(vI) ? void 0 : {
            maskAllInputs: null == yI || yI,
            maskTextSelector: TI,
            blockSelector: HI,
            maskAllElementAttributes: vI
          }
        }
        un() {
          var II;
          if (this.xe) return;
          const LI = null === (II = this.ne) || void 0 === II ? void 0 : II.masking;
          if (vX(LI)) return;
          const eI = this._instance.config.session_recording,
            AI = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((II => {
              const AI = null == eI ? void 0 : eI[II],
                XI = LI[II];
              return !yX(AI) && AI !== XI
            }));
          0 !== AI.length && (this.xe = !0, If.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + AI.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == eI ? void 0 : eI.maskAllInputs,
              maskTextSelector: null == eI ? void 0 : eI.maskTextSelector,
              blockSelector: null == eI ? void 0 : eI.blockSelector,
              maskAllElementAttributes: null == eI ? void 0 : eI.maskAllElementAttributes
            },
            project: LI
          }))
        }
        get cn() {
          var II;
          return hX(null === (II = this._instance.config.session_recording.canvasCapture) || void 0 === II ? void 0 : II.resolutionScale, .1, 1, DX("canvas recording resolution scale"), 1)
        }
        get dn() {
          var II, LI, eI, AI, XI, aI, KI;
          const SI = this._instance.config.session_recording.captureCanvas,
            fI = null === (II = this.ne) || void 0 === II ? void 0 : II.canvasRecording,
            GI = null !== (LI = null !== (eI = null == SI ? void 0 : SI.recordCanvas) && void 0 !== eI ? eI : null == fI ? void 0 : fI.enabled) && void 0 !== LI && LI,
            uI = null !== (AI = null !== (XI = null == SI ? void 0 : SI.canvasFps) && void 0 !== XI ? XI : null == fI ? void 0 : fI.fps) && void 0 !== AI ? AI : 4;
          let yI = null !== (aI = null !== (KI = null == SI ? void 0 : SI.canvasQuality) && void 0 !== KI ? KI : null == fI ? void 0 : fI.quality) && void 0 !== aI ? aI : .4;
          if ("string" == typeof yI) {
            const II = parseFloat(yI);
            yI = isNaN(II) ? .4 : II
          }
          return {
            enabled: GI,
            fps: hX(uI, 0, 12, DX("canvas recording fps"), 4),
            quality: hX(yI, 0, 1, DX("canvas recording quality"), .4)
          }
        }
        get hn() {
          var II;
          const LI = !!(null === (II = this.ne) || void 0 === II ? void 0 : II.consoleLogRecordingEnabled),
            eI = this._instance.config.enable_recording_console_log;
          return null != eI ? eI : LI
        }
        get ly() {
          var II, LI, eI;
          const AI = null === (II = this.ne) || void 0 === II ? void 0 : II.networkPayloadCapture,
            XI = {
              recordHeaders: null === (LI = this._instance.config.session_recording) || void 0 === LI ? void 0 : LI.recordHeaders,
              recordBody: null === (eI = this._instance.config.session_recording) || void 0 === eI ? void 0 : eI.recordBody
            },
            aI = (null == XI ? void 0 : XI.recordHeaders) || (null == AI ? void 0 : AI.recordHeaders),
            KI = (null == XI ? void 0 : XI.recordBody) || (null == AI ? void 0 : AI.recordBody),
            SI = oS(this._instance.config.capture_performance),
            fI = oS(null == AI ? void 0 : AI.capturePerformance),
            GI = !!(JX(SI) ? SI : fI);
          return aI || KI || GI ? {
            recordHeaders: aI,
            recordBody: KI,
            recordPerformance: GI
          } : void 0
        }
        vn() {
          var II, LI;
          const eI = [],
            XI = null === (II = XX.__PosthogExtensions__) || void 0 === II || null === (II = II.rrwebPlugins) || void 0 === II ? void 0 : II.getRecordConsolePlugin;
          XI && this.hn && eI.push(XI());
          const aI = null === (LI = XX.__PosthogExtensions__) || void 0 === LI || null === (LI = LI.rrwebPlugins) || void 0 === LI ? void 0 : LI.getRecordNetworkPlugin;
          if (this.ly && GX(aI))
            if (!NX.includes(eX.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const II = GX(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              eI.push(aI(AI(AI({}, ((II, LI, eI) => {
                const XI = {
                    payloadSizeLimitBytes: oX.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...oX.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...LI.payloadHostDenyList || [], ...oX.payloadHostDenyList]
                  },
                  aI = !1 !== II.session_recording.recordHeaders && LI.recordHeaders,
                  KI = !1 !== II.session_recording.recordBody && LI.recordBody,
                  SI = !1 !== II.capture_performance && LI.recordPerformance,
                  fI = (II => {
                    const LI = kX(II);
                    return II => ((null == II ? void 0 : II.requestBody) && (II.requestBody = aa(II.requestBody, II.requestHeaders, LI, "Request")), (null == II ? void 0 : II.responseBody) && (II.responseBody = aa(II.responseBody, II.responseHeaders, LI, "Response")), II)
                  })(XI),
                  GI = LI => {
                    return fI(((II, LI, eI) => {
                      var AI;
                      if (null == eI ? void 0 : eI(II.name)) return;
                      const XI = ZX(II.name);
                      let aI = 0 === LI.indexOf("http") ? null === (AI = ZX(LI)) || void 0 === AI ? void 0 : AI.pathname : LI;
                      "/" === aI && (aI = "");
                      const KI = null == XI ? void 0 : XI.pathname.replace(aI || "", "");
                      return XI && KI && Xa.some((II => 0 === KI.indexOf(II))) ? void 0 : II
                    })((Aa((AI = LI).requestHeaders), Aa(AI.responseHeaders), AI), II.api_host, eI));
                    var AI
                  },
                  uI = GX(II.session_recording.maskNetworkRequestFn);
                return uI && GX(II.session_recording.maskCapturedNetworkRequestFn) ? nX.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : uI && (II.session_recording.maskCapturedNetworkRequestFn = LI => {
                  const eI = II.session_recording.maskNetworkRequestFn({
                    url: LI.name
                  });
                  return !eI && LI.isInitial ? eI : AI(AI({}, LI), {}, {
                    name: null == eI ? void 0 : eI.url
                  })
                }), XI.maskRequestFn = GX(II.session_recording.maskCapturedNetworkRequestFn) ? LI => {
                  var eI, AI;
                  const XI = GI(LI);
                  if (!XI) return;
                  const aI = XI.isInitial ? {
                      name: "",
                      entryType: XI.entryType,
                      startTime: XI.startTime,
                      duration: XI.duration,
                      endTime: XI.endTime,
                      timeOrigin: XI.timeOrigin,
                      timestamp: XI.timestamp,
                      isInitial: !0
                    } : void 0,
                    KI = null === (eI = (AI = II.session_recording).maskCapturedNetworkRequestFn) || void 0 === eI ? void 0 : eI.call(AI, XI);
                  return vX(KI) && aI ? (Sa.add(aI), aI) : null != KI ? KI : void 0
                } : II => function(II) {
                  if (!yX(II)) return II.requestBody = Ka(II.requestBody, "Request"), II.responseBody = Ka(II.responseBody, "Response"), II
                }(GI(II)), AI(AI(AI({}, oX), XI), {}, {
                  recordHeaders: aI,
                  recordBody: KI,
                  recordPerformance: SI,
                  recordInitialRequests: SI,
                  streamNetworkBody: !0 === II.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.ly, II)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else If.info("NetworkCapture not started because we are on localhost.");
          return eI
        }
        pn(II) {
          return this._instance.config.disable_capture_url_hashes ? zX(II) : II
        }
        mn(II) {
          const LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? zX(II) : this.pn(II),
            eI = this._instance.config.mask_personal_data_properties ? [...sS, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(II, LI) {
            if (!II || !LI || !LI.length) return II;
            const eI = II.split("#"),
              AI = eI[1],
              XI = (eI[0] || "").split("?"),
              aI = XI[1],
              KI = XI[0],
              SI = (aI || "").split("&"),
              fI = [];
            for (let uI = 0; SI.length > uI; uI++) {
              const II = SI[uI].split("=");
              fX(II) && (LI.includes(II[0]) ? fI.push(II[0] + "=<masked>") : fI.push(SI[uI]))
            }
            let GI = KI;
            return null != aI && (GI += "?" + fI.join("&")), null != AI && (GI += "#" + AI), GI
          }(LI, eI))
        }
        gn(II) {
          const LI = this._instance.config.session_recording;
          if (LI.maskCapturedNetworkRequestFn) {
            var eI;
            const AI = LI.maskCapturedNetworkRequestFn({
              name: II
            });
            return null !== (eI = null == AI ? void 0 : AI.name) && void 0 !== eI ? eI : null == AI ? void 0 : AI.url
          }
          if (LI.maskNetworkRequestFn) {
            const eI = LI.maskNetworkRequestFn({
              url: II
            });
            return null == eI ? void 0 : eI.url
          }
          return II
        }
        yn(II) {
          try {
            return II.rrwebMethod(), !0
          } catch (LI) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: II.enqueuedAt || Date.now(),
              attempt: II.attempt + 1,
              rrwebMethod: II.rrwebMethod
            }) : If.warn("could not emit queued rrweb event.", LI, II), !1
          }
        }
        Vt(II, LI) {
          return this.yn(ef((() => Xf().addCustomEvent(II, LI))))
        }
        bn() {
          var II;
          return this.ae && !0 === (null === (II = this._instance.config.session_recording) || void 0 === II ? void 0 : II.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(II) {
          if (!this.bn()) return !1;
          try {
            const LI = Xf();
            return !!LI && (LI.addCustomEvent("$json_ld", II), this.bn())
          } catch (II) {
            return !1
          }
        }
        kn() {
          let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var LI;
            return null === (LI = this._n) || void 0 === LI ? void 0 : LI.scan(II)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !oA) return;
            const II = new URL(oA.location.href),
              LI = this.mn(II.origin + II.pathname + II.search);
            this.xn !== LI && (this.xn = LI, this.Vt("$url_changed", {
              href: LI
            }))
          } catch (II) {}
        }
        Cn() {
          if (this.ce.length) {
            const II = [...this.ce];
            this.ce = [], II.forEach((II => {
              Date.now() - II.enqueuedAt > 2e3 || this.yn(II)
            }))
          }
        }
        jt() {
          return this.yn(ef((() => Xf().takeFullSnapshot())))
        }
        get In() {
          var II, LI, eI;
          if ((null === (II = this.re) || void 0 === II ? void 0 : II.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var AI;
            const II = null === (AI = this._instance.config.session_recording) || void 0 === AI ? void 0 : AI.trigger_pending_buffer_interval_millis;
            return cX(II) && Number.isFinite(II) && II >= 1e3 && 36e5 >= II ? II : 6e4
          }
          return null !== (LI = null === (eI = this._instance.config.session_recording) || void 0 === eI ? void 0 : eI.full_snapshot_interval_millis) && void 0 !== LI ? LI : 3e5
        }
        Mn() {
          if (this.Tn && clearInterval(this.Tn), !0 === this.de) return;
          const II = this.In;
          II && (this.Tn = setInterval((() => {
            this.jt()
          }), II))
        }
        Bt(II) {
          "event" === II && this.Rn(), !this.Y.urlBlocked && ["sampled", "active"].includes(this.status) && this.Mn()
        }
        En() {
          var II;
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (II = this._n) || void 0 === II || II.scan(), clearInterval(this.Tn), If.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var II;
          this.Y.urlBlocked && (null === (II = this._n) || void 0 === II || II.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), If.info("recording resumed"))
        }
        $n(II, LI) {
          var eI;
          if ("event" === II && this.Rn(), !this.ue && (null === (eI = this.re) || void 0 === eI ? void 0 : eI.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var AI, XI;
              const eI = "url" === II ? Ea : xa;
              null === (AI = this._instance.persistence) || void 0 === AI || AI.register({
                [eI]: this.sessionId
              }), null === (XI = this.re) || void 0 === XI || XI.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(II + "_trigger_matched", {
                ["url" === II ? "matchedUrl" : "matchedEvent"]: LI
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
          const II = this._instance.get_property("$session_recording_remote_config");
          if (!II) return;
          let LI;
          try {
            LI = uX(II) ? II : JSON.parse(II)
          } catch (II) {
            return void If.warn("persisted remote config for session recording is invalid and will be ignored", II)
          }
          if (!this.isStarted && !this.Ue) {
            var eI;
            const AI = null !== (eI = LI.cache_timestamp) && void 0 !== eI ? eI : Date.now();
            if (Date.now() - AI > 36e5) return void If.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: AI,
              persistedConfig: II
            })
          }
          return LI
        }
        On(II, LI, eI) {
          this._instance.get_property(II) && (LI(), eI())
        }
        start(II) {
          var LI, eI;
          const AI = this.ne;
          if (!AI) return void If.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const II = !1 !== this.de && !this.we;
            this.Ke(II ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = II, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: XI,
            windowId: aI,
            sessionStartTimestamp: KI
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = XI, this.je = aI, this._sessionStartTimestamp = KI, this.Ln(), null === (LI = this._instance.persistence) || void 0 === LI || LI.unregister("$debug_first_full_snapshot_timestamp"), (null == AI ? void 0 : AI.endpoint) && (this.oe = null == AI ? void 0 : AI.endpoint), this.re = 2 === (null == AI ? void 0 : AI.version) && (null == AI ? void 0 : AI.triggerGroups) && AI.triggerGroups.length > 0 ? new US(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new mS(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(AI), null === (eI = this.Wt) || void 0 === eI || eI.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((II, LI) => this.$n(II, LI))), this.On(Za, (() => {
            this.overrideSampling()
          }), (() => {
            var II;
            return null === (II = this._instance.persistence) || void 0 === II ? void 0 : II.unregister(Za)
          })), this.On(ja, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var II;
            return null === (II = this._instance.persistence) || void 0 === II ? void 0 : II.unregister(ja)
          })), this.On(ia, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var II;
            return null === (II = this._instance.persistence) || void 0 === II ? void 0 : II.unregister(ia)
          })), this.On(Qa, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var II;
            return null === (II = this._instance.persistence) || void 0 === II ? void 0 : II.unregister(Qa)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (MX(oA, "beforeunload", this.Ze), MX(oA, "pagehide", this.en), MX(oA, "offline", this.nn), MX(oA, "online", this.rn), MX(LX, "visibilitychange", this.sn), !this.De && GX(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && GX(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((II, LI, eI) => {
              var AI;
              null === (AI = this.Ne) || void 0 === AI || AI.call(this), this.Ne = void 0, this.qe(II, LI, eI)
            }))
          })) : GX(this.Yt.on) || If.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), vX(this.Le) && (this.Le = this._instance.on("eventCaptured", (II => {
            try {
              if ("$pageview" === II.event) {
                const LI = (null == II ? void 0 : II.properties.$current_url) ? this.mn(II.properties.$current_url) : "";
                if (!LI) return;
                this.Vt("$pageview", {
                  href: LI
                })
              }
            } catch (II) {
              If.error("Could not add $pageview to rrweb session", II)
            }
          }))), "active" === this.status && this.qt(II || "recording_initialized"))
        }
        Fn() {
          var II, LI, eI, AI, XI, aI;
          null == oA || oA.removeEventListener("beforeunload", this.Ze), null == oA || oA.removeEventListener("pagehide", this.en), null == oA || oA.removeEventListener("offline", this.nn), null == oA || oA.removeEventListener("online", this.rn), null == LX || LX.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (II = this.Le) || void 0 === II || II.call(this), this.Le = void 0, null === (LI = this.Wt) || void 0 === LI || LI.call(this), this.Wt = void 0, null === (eI = this.De) || void 0 === eI || eI.call(this), this.De = void 0, null === (AI = this.Fe) || void 0 === AI || AI.call(this), this.Fe = void 0, null === (XI = this.Ne) || void 0 === XI || XI.call(this), this.Ne = void 0, null === (aI = this.re) || void 0 === aI || aI.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var II, LI;
          null === (II = this.Bn) || void 0 === II || II.stop(), this.ce = [], null === (LI = this._n) || void 0 === LI || LI.stop(), this._n = void 0, this.ae = !1;
          try {
            var eI;
            null === (eI = this.se) || void 0 === eI || eI.call(this)
          } catch (II) {
            If.warn("could not stop rrweb", II)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const II = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            II === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), If.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), If.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), If.info("stopped")
        }
        Un() {
          this.Ke(void 0, {
            preserveLogDedup: this.Ue
          }), this.ye = !1
        }
        flushBeforeIdentityReset() {
          (this.isStarted || this.Pe) && (this.Xe(), this.Ye())
        }
        He(II) {
          this.Ue = !0, this.le = Date.now();
          try {
            var LI, eI;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (LI = Af()) || void 0 === LI || null === (eI = LI.resetSnapshotCostState) || void 0 === eI || eI.call(LI), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(II ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(II) {
          let {
            preserveLogDedup: LI = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !yX(II), this.Hn = II, yX(II)) return void(LI || (this.Vn = void 0));
          if (this.Ue) return;
          const eI = `${this.sessionId}:${II}`;
          eI !== this.Vn && (this.Vn = eI, If.info(`holding buffer: ${II}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: II = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, II && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), If.info("discarded")
        }
        Qn(II, LI, eI, AI, XI) {
          if (-1 === eI) return this.me += 1, void If.warn("could not stringify event - dropping it to keep the rest of the recording");
          const aI = {
            $snapshot_bytes: eI,
            $snapshot_data: LI,
            $session_id: AI,
            $window_id: XI
          };
          "disabled" !== this.status ? (this.Zn(II, AI), this.Jn(aI)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (II) {
            this.Se || (this.Se = !0, If.error("could not track full snapshot cost", II))
          }
        }
        Xn() {
          var II, LI;
          const eI = null === (II = Af()) || void 0 === II || null === (LI = II.getLastSnapshotCost) || void 0 === LI ? void 0 : LI.call(II);
          eI && eI !== this.Wn && (this.Wn = eI, 500 > eI.durationMs || If.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(eI.durationMs),
            stylesheetMs: Math.round(eI.stylesheetMs),
            nodeCount: eI.nodeCount,
            cssRuleCount: eI.cssRuleCount,
            nonDeferrableCssRuleCount: eI.nonDeferrableCssRuleCount,
            deferredStylesheetCount: eI.deferredStylesheetCount
          }))
        }
        Zn(II, LI) {
          2 !== II.type ? 3 === II.type && (yX(this.Te) || this.Te === LI || this.Re === LI || (this.Re = LI, If.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: LI
          }), this.jt())) : this.Te = LI
        }
        Yn(II) {
          II.counted && II.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), II.counted = !1, this.Ae = this.Ae.filter((LI => LI !== II))
        }
        ti(II, LI, eI) {
          II.processed || II.generation !== this.Oe || (II.processed = !0, this.Qn(II.event, LI, eI, II.targetSessionId, II.targetWindowId))
        }
        ei(II) {
          try {
            let LI, eI = II.event;
            if (II.compressionEnabled) try {
              ({
                event: eI,
                size: LI
              } = df(II.event))
            } catch (II) {
              If.warn("could not process queued compression event - will use uncompressed event", II)
            }
            yX(LI) && (LI = WK(II.event));
            try {
              this.ti(II, eI, LI)
            } catch (II) {
              If.warn("could not capture queued compression event", II)
            }
          } finally {
            this.Yn(II)
          }
        }
        Xe() {
          [...this.Ae].forEach((II => {
            try {
              this.ei(II)
            } catch (II) {
              If.warn("could not drain queued compression event", II)
            }
          }))
        }
        ni(II, LI, eI, AI) {
          var XI = this;
          const KI = {
            event: II,
            compressionEnabled: LI,
            targetSessionId: eI,
            targetWindowId: AI,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(KI), this.$e += 1;
          const SI = (fI = aI((function*() {
            try {
              if (KI.processed) return;
              let eI, AI;
              try {
                const XI = LI ? Bf(II) ? yield function(II) {
                  return Cf.apply(this, arguments)
                }(II): df(II): {
                  event: II,
                  size: WK(II)
                };
                eI = XI.event, AI = XI.size
              } catch (LI) {
                If.warn("could not process queued compression event - will use uncompressed event", LI), eI = II, AI = WK(II)
              }
              XI.ti(KI, eI, AI)
            } finally {
              XI.Yn(KI)
            }
          })), function() {
            return fI.apply(this, arguments)
          });
          var fI;
          this.jn = this.jn ? this.jn.catch((() => {})).then(SI) : SI()
        }
        onRRwebEmit(II) {
          var LI, eI, AI, XI, aI, KI, SI, fI, GI, uI, yI, TI;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !II || !uX(II)) return;
          if (4 === II.type) {
            const LI = this.mn(II.data.href);
            if (this.xn = LI, !LI) return;
            II.data.href = LI
          } else this.Sn();
          if (null === (LI = this.re) || void 0 === LI || LI.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((II, LI) => this.$n(II, LI))), this.Y.urlBlocked && (5 !== (uI = II).type || "recording paused" !== uI.data.tag)) return;
          2 === II.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (yI = this.Bn) || void 0 === yI || yI.reset(), null === (TI = this._instance.persistence) || void 0 === TI || TI.register_once({
            $debug_first_full_snapshot_timestamp: II.timestamp
          }, void 0));
          const HI = 2 === II.type && (null === (eI = this.re) || void 0 === eI ? void 0 : eI.hasPendingTriggers(this.sessionId));
          HI && this.ii();
          const vI = this.Bn ? this.Bn.throttleMutations(II) : II;
          if (!vI) return void(!0 === this.de && this.he++);
          const cI = function(II) {
              const LI = II;
              if (LI && uX(LI) && 6 === LI.type && uX(LI.data) && "rrweb/console@1" === LI.data.plugin) {
                LI.data.payload.payload.length > 10 && (LI.data.payload.payload = LI.data.payload.payload.slice(0, 10), LI.data.payload.payload.push("...[truncated]"));
                const eI = [];
                for (let II = 0; LI.data.payload.payload.length > II; II++) eI.push(LI.data.payload.payload[II] && LI.data.payload.payload[II].length > 2e3 ? LI.data.payload.payload[II].slice(0, 2e3) + "...[truncated]" : LI.data.payload.payload[II]);
                return LI.data.payload.payload = eI, II
              }
              return II
            }(vI),
            JI = function(II) {
              return Uf(II) ? II.data.payload : null
            }(cI),
            BI = function(II) {
              return sf(II) ? II.data.payload : null
            }(cI),
            hI = function(II) {
              return mf(II) ? II.data.payload : null
            }(cI);
          JI || BI ? (null == JI ? void 0 : JI.lastActivityTimestamp) && (cI.timestamp = JI.lastActivityTimestamp) : (null == hI ? void 0 : hI.sessionId) || this.ri(cI);
          const pI = null !== (AI = null !== (XI = null !== (aI = null == JI ? void 0 : JI.currentSessionId) && void 0 !== aI ? aI : null == BI ? void 0 : BI.nextSessionId) && void 0 !== XI ? XI : null == hI ? void 0 : hI.sessionId) && void 0 !== AI ? AI : this.Xt,
            zI = null !== (KI = null !== (SI = null !== (fI = null == JI ? void 0 : JI.currentWindowId) && void 0 !== fI ? fI : null == BI ? void 0 : BI.nextWindowId) && void 0 !== SI ? SI : null == hI ? void 0 : hI.windowId) && void 0 !== KI ? KI : this.je;
          if (!0 === this.de && ! function(II) {
              return mf(II) || Uf(II) || sf(II)
            }(cI)) return void(function(II) {
            return 2 === II.type || 4 === II.type || 3 === II.type && 9 !== II.data.source
          }(cI) && this.he++);
          2 === cI.type && (this.he = 0), hI && (cI.timestamp = hI.lastActivityTimestamp + hI.threshold);
          const dI = this.ae;
          this.ae = !0, HI ? this.kn(!0) : dI || this.kn();
          const CI = null === (GI = this._instance.config.session_recording.compress_events) || void 0 === GI || GI;
          if (5 === cI.type && "$json_ld" === cI.data.tag) {
            let LI;
            try {
              LI = oA ? this.mn(oA.location.href) : void 0
            } catch (II) {}
            cI.data.href = LI
          }
          if (this.$e > 0 || CI && Bf(cI)) return void this.ni(cI, CI, pI, zI);
          const {
            event: wI,
            size: mI
          } = CI ? df(cI) : {
            event: cI,
            size: WK(cI)
          };
          this.Qn(cI, wI, mI, pI, zI)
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
          }) : AK
        }
        log(II) {
          let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var eI;
          null === (eI = this._instance.sessionRecording) || void 0 === eI || eI.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: LI,
                trace: [],
                payload: [JSON.stringify(II)]
              }
            },
            timestamp: Date.now()
          })
        }
        overrideLinkedFlag() {
          this.et.linkedFlagSeen = !0, this.jt(), this.Rn(), this.qt("linked_flag_overridden")
        }
        overrideSampling() {
          var II;
          null === (II = this._instance.persistence) || void 0 === II || II.register({
            $session_is_sampled: this.sessionId,
            $replay_sample_rate: null
          }), this.jt(), this.Rn(), this.qt("sampling_overridden")
        }
        overrideTrigger(II) {
          this.$n(II), this.Rn()
        }
        oi() {
          try {
            var II;
            const LI = null == oA || null === (II = oA.location) || void 0 === II ? void 0 : II.href;
            if (!LI) return;
            const eI = this.mn(LI);
            if (!eI) return;
            return new URL(eI).hostname || void 0
          } catch (II) {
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
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((II => 5 === (null == II ? void 0 : II.type) && !Uf(II) && !sf(II)))
        }
        li() {
          var II, LI;
          return null !== (II = null === (LI = this.re) || void 0 === LI ? void 0 : LI.getPendingTriggerConditions(this.sessionId)) && void 0 !== II ? II : []
        }
        ui(II) {
          if ("buffering" !== II) return yX(this.ci) || this._instance.register_for_session({
            [Pa]: []
          }), void(this.ci = void 0);
          const LI = this.li();
          if (0 === LI.length) return yX(this.ci) || this._instance.register_for_session({
            [Pa]: []
          }), void(this.ci = void 0);
          const eI = LI.join(", "),
            AI = `${this.sessionId}:${eI}`;
          AI !== this.ci && (this.ci = AI, this._instance.register_for_session({
            [Pa]: LI
          }), If.info(`buffering: ${eI}`))
        }
        di() {
          var II;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (II = this._instance.persistence) || void 0 === II ? void 0 : II.hi) && TS.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, TS.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const II = TS.Dt(this.an);
          TS.Pt(this.an), uX(II) && fX(II.data) && 0 !== II.data.length && fX(II.sizes) && II.sizes.length === II.data.length && cX(II.size) && II.sessionId === this.Xt && II.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = II))
        }
        Ye() {
          let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var LI;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (II && this.fi(), this.Rt);
          const eI = this.Rt;
          null === (LI = this.re) || void 0 === LI || LI.ensureSamplingDecision(this.sessionId);
          const XI = this.Ge(),
            aI = this.status;
          if (this.ui(aI), "buffering" === aI || "paused" === aI || "disabled" === aI || XI) return !II || "active" !== aI && "sampled" !== aI || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== eI) return this.Rt;
          if (eI.data.length > 0) {
            var KI;
            const II = this.oi();
            lK(eI).forEach((LI => {
              try {
                var eI;
                null === (eI = this.Be) || void 0 === eI || eI.trackSize(LI.sessionId, LI.size), this.mi(AI(AI(AI(AI({
                  $snapshot_bytes: LI.size,
                  $snapshot_data: LI.data,
                  $session_id: LI.sessionId,
                  $window_id: LI.windowId,
                  $lib: HS.LIB_NAME,
                  $lib_version: HS.LIB_VERSION,
                  $snapshot_host: II
                }, this.fe > 0 ? {
                  $sdk_debug_replay_throttled_mutations_dropped: this.fe
                } : {}), this.ve > 0 ? {
                  $sdk_debug_replay_oversized_mutations_dropped: this.ve
                } : {}), this.pe > 0 ? {
                  $sdk_debug_replay_oversized_mutation_bytes_dropped: this.pe
                } : {}), this.me > 0 ? {
                  $sdk_debug_replay_unstringifiable_events_dropped: this.me
                } : {}))
              } catch (II) {
                If.warn("could not capture snapshot chunk - skipping it", II)
              }
            })), yX(this.pi) || (TS.Pt(this.an), this.pi = void 0), null === (KI = this.re) || void 0 === KI || KI.onFlushComplete()
          }
          return this.tn()
        }
        Jn(II) {
          var LI;
          const eI = 2 + ((null === (LI = this.Rt) || void 0 === LI ? void 0 : LI.data.length) || 0),
            AI = II.$session_id,
            XI = this.Rt.sessionId !== AI;
          if (XI || !0 !== this.de && !this.ge && this.Rt.size + II.$snapshot_bytes + eI > 943718.4) {
            const LI = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== LI) return;
            XI && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = AI, this.Rt.windowId = II.$window_id
          }
          this.ge && (this.be || this.Rt.size + II.$snapshot_bytes + eI > 943718.4) ? this.be = !0 : (this.Rt.size += II.$snapshot_bytes, this.Rt.data.push(II.$snapshot_data), this.Rt.sizes.push(II.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
        }
        mi(II) {
          this._instance.capture("$snapshot", II, {
            _url: this._instance.requestRouter.endpointFor("api", this.oe),
            _noTruncate: !0,
            _batchKey: "recordings",
            skip_client_rate_limiting: !0
          })
        }
        get Qe() {
          var II, LI;
          const eI = null === (II = this.Rt) || void 0 === II ? void 0 : II.data[(null === (LI = this.Rt) || void 0 === LI ? void 0 : LI.data.length) - 1];
          return eI ? eI.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let II = -1;
          for (let LI = this.Rt.data.length - 1; LI >= 0; LI--)
            if (4 === this.Rt.data[LI].type) {
              II = LI;
              break
            } return 0 > II ? this.tn() : (this.Rt.data = this.Rt.data.slice(II), this.Rt.sizes = this.Rt.sizes.slice(II), this.Rt.size = this.Rt.sizes.reduce(((II, LI) => II + LI), 0), this.Rt)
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
        qt(II, LI) {
          this._instance.register_for_session({
            [eK]: II
          }), If.info(II.replace("_", " "), LI), "session_id_changed" !== II && this.Vt("$recording_started", AI({
            reason: II
          }, LI))
        }
        gi(II) {
          var LI;
          return 3 === II.type && -1 !== Lf.indexOf(null === (LI = II.data) || void 0 === LI ? void 0 : LI.source)
        }
        ri(II) {
          const LI = this.gi(II);
          LI || !0 === this.de || II.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: II.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: eI,
            sessionId: AI
          } = this.Yt.checkAndGetSessionAndWindowId(!LI, II.timestamp);
          let XI = !1;
          if (LI && (this.le = II.timestamp, this.de)) {
            const LI = "unknown" === this.de;
            this.de = !1, LI || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: II.type
            }), XI = !0)
          }
          const aI = this.Xt !== AI,
            KI = this.je !== eI;
          if (this.je = eI, this.Xt = AI, aI || KI) {
            const II = aI && !1 !== this.de;
            II && (this.de = "unknown"), this.He(II)
          } else if (LI && this.Rn(), XI) {
            var SI;
            const II = ["sampled", "active"].includes(this.status) || (null === (SI = this.re) || void 0 === SI ? void 0 : SI.hasPendingTriggers(this.sessionId));
            this.he > 0 && II && this.jt(), this.kn(), this.Mn()
          }
        }
        ze() {
          var II;
          null === (II = this.re) || void 0 === II || II.clearConditionalRecordingPersistence()
        }
        get sdkDebugProperties() {
          var II;
          return {
            $recording_status: this.status,
            $sdk_debug_replay_flush_hold_reason: this.Hn,
            $sdk_debug_replay_internal_buffer_length: this.Rt.data.length,
            $sdk_debug_replay_internal_buffer_size: this.Rt.size,
            $sdk_debug_session_start: this._sessionStartTimestamp,
            $sdk_debug_replay_flushed_size: null === (II = this.Be) || void 0 === II ? void 0 : II.currentTrackedSize(this.sessionId),
            $sdk_debug_replay_rrweb_error: this.ke,
            [IK]: this.yi,
            [LK]: this._e
          }
        }
        get yi() {
          var II, LI, eI;
          return !!this.se && (null === (II = null === (LI = Xf()) || void 0 === LI || null === (eI = LI.isRecording) || void 0 === eI ? void 0 : eI.call(LI)) || void 0 === II || II)
        }
        Dn() {
          var II;
          if (this.se) return;
          this._e = !0;
          const LI = {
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
            eI = this._instance.config.session_recording;
          for (const [uI, yI] of Object.entries(eI || {}))
            if (uI in LI)
              if ("maskInputOptions" === uI) LI.maskInputOptions = AI({
                password: !0
              }, yI);
              else if ("sampling" === uI) {
            const II = null != yI ? yI : {},
              eI = {};
            yX(II.mousemove) || (eI.mousemove = II.mousemove), yX(II.mouseInteraction) || (eI.mouseInteraction = II.mouseInteraction), LI.sampling = eI
          } else LI[uI] = yI;
          var XI, aI, KI, SI;
          !0 === (null == eI ? void 0 : eI.captureJsonLd) && !0 !== LI.slimDOMOptions && "all" !== LI.slimDOMOptions && (LI.slimDOMOptions = AI(AI({}, LI.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (LI.recordCanvas = !0, LI.sampling = AI(AI({}, LI.sampling), {}, {
            canvas: this.dn.fps
          }), LI.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, LI.canvasResolutionScale = this.cn, LI.canvasMasking = {
            configured: () => {
              var II;
              return GX(null === (II = this._instance.config.session_recording) || void 0 === II || null === (II = II.canvasCapture) || void 0 === II ? void 0 : II.maskRegionsFn)
            },
            regionsFn: II => {
              var LI;
              const eI = null === (LI = this._instance.config.session_recording) || void 0 === LI || null === (LI = LI.canvasCapture) || void 0 === LI ? void 0 : LI.maskRegionsFn;
              if (GX(eI)) try {
                var AI;
                return null !== (AI = eI(II)) && void 0 !== AI ? AI : null
              } catch (II) {
                return this.Ie || (this.Ie = !0, If.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", II)), null
              }
            }
          }), this.ln && (LI.maskAllInputs = null === (XI = this.ln.maskAllInputs) || void 0 === XI || XI, LI.maskTextSelector = null !== (aI = this.ln.maskTextSelector) && void 0 !== aI ? aI : void 0, LI.blockSelector = null !== (KI = this.ln.blockSelector) && void 0 !== KI ? KI : void 0, LI.maskAllElementAttributes = null !== (SI = this.ln.maskAllElementAttributes) && void 0 !== SI && SI), LI.maskAllElementAttributes && LI.maskAttributeFn && (LI.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, If.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const fI = Xf();
          if (!fI) return void If.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (II = this.Bn) && void 0 !== II ? II : new uS(fI, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (II, LI) => {
              const eI = `Too many mutations on node '${II}'. Rate limiting. This could be due to SVG animations or something similar`;
              If.info(eI, {
                node: LI
              }), this.log("[SessionRecording] " + eI, "warn")
            },
            onDroppedAttributeMutations: II => this.fe += II,
            bytesRefillRate: this._instance.config.session_recording.__mutationBytesRefillRate,
            bytesBucketSize: this._instance.config.session_recording.__mutationBytesBucketSize,
            resyncIntervalMs: this.In,
            onDroppedOversizedMutation: II => {
              0 === this.ve && this.log("[SessionRecording] Dropped an oversized DOM mutation to keep the recording playable. The recording will resync with a full snapshot.", "warn"), this.ve += 1, this.pe += II
            },
            requestFullSnapshot: () => this.jt()
          });
          const GI = this.vn();
          if (this.se = fI(AI(AI({
              emit: II => {
                this.onRRwebEmit(II)
              },
              plugins: GI,
              errorHandler: (II, LI) => "rrweb" === LI && (this.Me || (this.Me = !0, If.error("rrweb internal error - recording will continue but may be incomplete", II)), !0)
            }, LI), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void If.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == eI ? void 0 : eI.captureJsonLd) && LX && (null == oA ? void 0 : oA.MutationObserver) && !this._n && (this._n = function(II, LI, eI) {
            const AI = new WeakMap,
              XI = eI.getCaptureState || (() => !0);
            let aI = WS;
            const KI = function(II, LI) {
                const eI = LI.attributeFilter;
                return LI.maskAllElementAttributes || LI.maskAttributeFn || (null == eI ? void 0 : eI.length) && !eI.includes("id") ? nS : eI => {
                  const AI = II.getElementById(eI);
                  return !!AI && "SCRIPT" !== AI.nodeName && (!LI.isRecordedElement || LI.isRecordedElement(AI)) && !bS(AI, LI.blockClass, LI.blockSelector)
                }
              }(II, eI),
              SI = LI => {
                try {
                  const SI = XI();
                  if (!aI || !1 === SI || !LI.isConnected || LI.ownerDocument !== II || function(II, LI) {
                      return bS(II, LI.blockClass, LI.blockSelector) || bS(II, LI.maskTextClass, LI.maskTextSelector)
                    }(LI, eI)) return;
                  const fI = function(II) {
                    let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nS,
                      eI = arguments.length > 2 ? arguments[2] : void 0;
                    if (!II || II.length > WS) return null;
                    try {
                      const AI = JSON.parse(II),
                        XI = {
                          maskUrl: eI,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        aI = fX(AI) ? AI.map((II => tS(II, LI, XI))) : tS(AI, LI, XI);
                      if (XI.exceeded || HX(aI) || fX(aI) && (!aI.length || aI.some(HX))) return null;
                      const KI = JSON.stringify(aI);
                      return KI.length > 2e4 ? null : [aI, KI]
                    } catch (II) {
                      return null
                    }
                  }(LI.text, KI, eI.maskUrl);
                  if (!fI) return void AI.delete(LI);
                  const [GI, uI] = fI;
                  if (HX(SI)) return void AI.set(LI, uI);
                  if (AI.get(LI) !== uI) {
                    if (uI.length > aI) return void(aI = 0);
                    eI.emit(GI) && (AI.set(LI, uI), aI -= uI.length)
                  }
                } catch (II) {
                  return
                }
              };
            try {
              const eI = new LI((II => {
                try {
                  if (!aI || !1 === XI()) return;
                  const LI = II => {
                    for (const LI of kS(II)) SI(LI)
                  };
                  for (const eI of II)
                    if ("childList" === eI.type) gS(eI.target) && SI(eI.target), eI.addedNodes.forEach(LI);
                    else if ("characterData" === eI.type) {
                    const II = eI.target.parentNode;
                    II && gS(II) && SI(II)
                  } else "attributes" === eI.type && gS(eI.target) && SI(eI.target)
                } catch (II) {
                  return
                }
              }));
              return eI.observe(II, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let LI = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  aI && !1 !== XI() && kS(II.documentElement).forEach((II => {
                    LI && AI.delete(II), SI(II)
                  }))
                },
                stop: () => eI.disconnect()
              }
            } catch (II) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(LX, oA.MutationObserver, {
            maskUrl: II => this.mn(II),
            attributeFilter: LI.attributeFilter,
            blockClass: LI.blockClass,
            blockSelector: LI.blockSelector,
            isRecordedElement: II => fI.mirror.getId(II) > 0,
            maskAllElementAttributes: LI.maskAllElementAttributes,
            maskAttributeFn: LI.maskAttributeFn,
            maskTextClass: LI.maskTextClass,
            maskTextSelector: LI.maskTextSelector,
            getCaptureState: () => {
              var II;
              return !0 !== (null === (II = this._instance.config.session_recording) || void 0 === II ? void 0 : II.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: II => this.wn(II)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = JX(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: LI,
            activePlugins: GI.map((II => null == II ? void 0 : II.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(II, LI) {
          return this.Vt(II, LI)
        }
      };
      XX.__PosthogExtensions__ = XX.__PosthogExtensions__ || {}, XX.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: II => ({
          name: "rrweb/console@1",
          observer: kA,
          options: II
        }),
        getRecordNetworkPlugin: II => ({
          name: "rrweb/network@1",
          observer: Na,
          options: II
        })
      }, XX.__PosthogExtensions__.rrweb = {
        record: NA,
        version: "v2",
        wasMaxDepthReached: () => Le,
        resetMaxDepthState() {
          Le = !1, Ie = !1
        },
        getLastSnapshotCost: () => iI,
        getMutationCost: () => AI({}, rI),
        getDeferredStylesheetStats: () => AI({}, RI),
        getDiscardedDurationSamples: () => nI,
        getObserverInitFailures: () => ge.size ? Array.from(ge) : void 0,
        resetSnapshotCostState() {
          NI = 0, ZI = 0, jI = 0, lI = 0, nI = 0, QI = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, iI = null, VI = null, EI = [], xI = 0, YI = 0, rI = {
            slowestBatchMs: 0
          }, RI = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, XX.__PosthogExtensions__.initSessionRecording = (II, LI) => new Wf(II, LI)
    }()
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);