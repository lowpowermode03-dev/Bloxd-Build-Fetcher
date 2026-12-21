export const id = 71;
export const ids = [71];
export const modules = {
  42443: () => {
    ! function() {
      function EE(mE) {
        return (EE = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(EE) {
          return typeof EE
        } : function(EE) {
          return EE && "function" == typeof Symbol && EE.constructor === Symbol && EE !== Symbol.prototype ? "symbol" : typeof EE
        })(mE)
      }

      function mE(mE, XE, uE) {
        return (XE = function(mE) {
          var XE = function(mE) {
            if ("object" != EE(mE) || !mE) return mE;
            var XE = mE[Symbol.toPrimitive];
            if (void 0 !== XE) {
              var uE = XE.call(mE, "string");
              if ("object" != EE(uE)) return uE;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(mE)
          }(mE);
          return "symbol" == EE(XE) ? XE : XE + ""
        }(XE)) in mE ? Object.defineProperty(mE, XE, {
          value: uE,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : mE[XE] = uE, mE
      }

      function XE(EE, mE) {
        var XE = Object.keys(EE);
        if (Object.getOwnPropertySymbols) {
          var uE = Object.getOwnPropertySymbols(EE);
          mE && (uE = uE.filter((function(mE) {
            return Object.getOwnPropertyDescriptor(EE, mE).enumerable
          }))), XE.push.apply(XE, uE)
        }
        return XE
      }

      function uE(EE) {
        for (var uE = 1; arguments.length > uE; uE++) {
          var OE = null != arguments[uE] ? arguments[uE] : {};
          uE % 2 ? XE(Object(OE), !0).forEach((function(XE) {
            mE(EE, XE, OE[XE])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(EE, Object.getOwnPropertyDescriptors(OE)) : XE(Object(OE)).forEach((function(mE) {
            Object.defineProperty(EE, mE, Object.getOwnPropertyDescriptor(OE, mE))
          }))
        }
        return EE
      }

      function OE(EE, mE, XE, uE, OE, pE, lE) {
        try {
          var UE = EE[pE](lE),
            DE = UE.value
        } catch (EE) {
          return void XE(EE)
        }
        UE.done ? mE(DE) : Promise.resolve(DE).then(uE, OE)
      }

      function pE(EE) {
        return function() {
          var mE = this,
            XE = arguments;
          return new Promise((function(uE, pE) {
            var lE = EE.apply(mE, XE);

            function UE(EE) {
              OE(lE, uE, pE, UE, DE, "next", EE)
            }

            function DE(EE) {
              OE(lE, uE, pE, UE, DE, "throw", EE)
            }
            UE(void 0)
          }))
        }
      }
      const lE = ["type"];
      var UE = function(EE) {
          return EE[EE.DomContentLoaded = 0] = "DomContentLoaded", EE[EE.Load = 1] = "Load", EE[EE.FullSnapshot = 2] = "FullSnapshot", EE[EE.IncrementalSnapshot = 3] = "IncrementalSnapshot", EE[EE.Meta = 4] = "Meta", EE[EE.Custom = 5] = "Custom", EE[EE.Plugin = 6] = "Plugin", EE
        }({}),
        DE = function(EE) {
          return EE[EE.Mutation = 0] = "Mutation", EE[EE.MouseMove = 1] = "MouseMove", EE[EE.MouseInteraction = 2] = "MouseInteraction", EE[EE.Scroll = 3] = "Scroll", EE[EE.ViewportResize = 4] = "ViewportResize", EE[EE.Input = 5] = "Input", EE[EE.TouchMove = 6] = "TouchMove", EE[EE.MediaInteraction = 7] = "MediaInteraction", EE[EE.StyleSheetRule = 8] = "StyleSheetRule", EE[EE.CanvasMutation = 9] = "CanvasMutation", EE[EE.Font = 10] = "Font", EE[EE.Log = 11] = "Log", EE[EE.Drag = 12] = "Drag", EE[EE.StyleDeclaration = 13] = "StyleDeclaration", EE[EE.Selection = 14] = "Selection", EE[EE.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", EE[EE.CustomElement = 16] = "CustomElement", EE
        }({}),
        qE = function(EE) {
          return EE[EE.MouseUp = 0] = "MouseUp", EE[EE.MouseDown = 1] = "MouseDown", EE[EE.Click = 2] = "Click", EE[EE.ContextMenu = 3] = "ContextMenu", EE[EE.DblClick = 4] = "DblClick", EE[EE.Focus = 5] = "Focus", EE[EE.Blur = 6] = "Blur", EE[EE.TouchStart = 7] = "TouchStart", EE[EE.TouchMove_Departed = 8] = "TouchMove_Departed", EE[EE.TouchEnd = 9] = "TouchEnd", EE[EE.TouchCancel = 10] = "TouchCancel", EE
        }({}),
        CE = function(EE) {
          return EE[EE.Mouse = 0] = "Mouse", EE[EE.Pen = 1] = "Pen", EE[EE.Touch = 2] = "Touch", EE
        }({}),
        IE = function(EE) {
          return EE[EE["2D"] = 0] = "2D", EE[EE.WebGL = 1] = "WebGL", EE[EE.WebGL2 = 2] = "WebGL2", EE
        }({}),
        cE = function(EE) {
          return EE[EE.Play = 0] = "Play", EE[EE.Pause = 1] = "Pause", EE[EE.Seeked = 2] = "Seeked", EE[EE.VolumeChange = 3] = "VolumeChange", EE[EE.RateChange = 4] = "RateChange", EE
        }({}),
        LE = function(EE) {
          return EE[EE.Document = 0] = "Document", EE[EE.DocumentType = 1] = "DocumentType", EE[EE.Element = 2] = "Element", EE[EE.Text = 3] = "Text", EE[EE.CDATA = 4] = "CDATA", EE[EE.Comment = 5] = "Comment", EE
        }({});

      function ME(EE, mE) {
        return -1 !== EE.indexOf(mE)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var eE = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${eE.source}`, "i"), new RegExp(eE.source, "gi"), "0".repeat(32), "0".repeat(16);
      var AE = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        PE = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        oE = {};

      function JE(EE) {
        if (oE[EE]) return oE[EE];
        const mE = function(EE) {
            var mE, XE;
            const uE = null === (mE = globalThis) || void 0 === mE || null === (mE = mE.Zone) || void 0 === mE || null === (XE = mE.__symbol__) || void 0 === XE ? void 0 : XE.call(mE, EE);
            return uE && globalThis[uE] ? globalThis[uE] : void 0
          }(EE) || globalThis[EE],
          XE = mE.prototype,
          uE = EE in AE ? AE[EE] : void 0,
          OE = Boolean(uE && uE.every((EE => {
            var mE;
            return Boolean(null === (mE = Object.getOwnPropertyDescriptor(XE, EE)) || void 0 === mE || null === (mE = mE.get) || void 0 === mE ? void 0 : mE.toString().includes("[native code]"))
          }))),
          pE = EE in PE ? PE[EE] : void 0,
          lE = Boolean(pE && pE.every((EE => {
            var mE;
            return "function" == typeof XE[EE] && (null === (mE = XE[EE]) || void 0 === mE ? void 0 : mE.toString().includes("[native code]"))
          })));
        if (OE && lE) return oE[EE] = mE.prototype, mE.prototype;
        const UE = document.createElement("iframe");
        UE.style.display = "none";
        let DE = !1;
        try {
          document.body.appendChild(UE);
          const uE = UE.contentWindow;
          if (!uE) return mE.prototype;
          const OE = uE[EE].prototype;
          return OE ? (ME(qE = navigator.userAgent, "AppleWebKit") && !ME(qE, "Chrome") && (UE.classList.add("rr-block", "ph-no-capture"), UE.setAttribute("__rrwebUntaintedPrototype", EE), DE = !0), oE[EE] = OE) : XE
        } catch (EE) {
          return XE
        } finally {
          !DE && UE.parentNode && document.body.removeChild(UE)
        }
        var qE
      }
      var TE = Object.create(null);

      function yE(EE, mE, XE) {
        var uE;
        const OE = TE[EE],
          pE = OE[XE];
        if (pE) return pE.call(mE);
        const lE = JE(EE),
          UE = null === (uE = Object.getOwnPropertyDescriptor(lE, XE)) || void 0 === uE ? void 0 : uE.get;
        return UE ? (OE[XE] = UE, UE.call(mE)) : mE[XE]
      }
      TE.Node = Object.create(null), TE.ShadowRoot = Object.create(null), TE.MutationObserver = Object.create(null), TE.Element = Object.create(null);
      var bE, HE = {};

      function hE(EE, mE, XE) {
        const uE = `${EE}.${String(XE)}`;
        if (HE[uE]) return HE[uE].bind(mE);
        const OE = JE(EE)[XE];
        return "function" != typeof OE ? mE[XE] : (HE[uE] = OE, OE.bind(mE))
      }

      function jE() {
        return JE("MutationObserver").constructor
      }

      function zE(EE, mE, XE) {
        try {
          if (!(mE in EE)) return () => {};
          const uE = EE[mE],
            OE = {
              next: uE
            },
            pE = XE((function() {
              for (var EE = arguments.length, mE = new Array(EE), XE = 0; XE < EE; XE++) mE[XE] = arguments[XE];
              return OE.next.apply(this, mE)
            }));
          return "function" == typeof pE && (pE.prototype = pE.prototype || {}, Object.defineProperties(pE, {
            __rrweb_original__: {
              enumerable: !1,
              value: uE
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: OE
            }
          })), EE[mE] = pE, () => {
            if (EE[mE] === pE) return void(EE[mE] = OE.next);
            const XE = EE => {
              var mE;
              return "function" == typeof EE ? null !== (mE = EE.__rrweb_layer__) && void 0 !== mE ? mE : EE.__posthog_layer__ : void 0
            };
            let uE = EE[mE],
              lE = XE(uE);
            for (; lE;) {
              if (lE.next === pE) return void(lE.next = OE.next);
              uE = lE.next, lE = XE(uE)
            }
          }
        } catch (EE) {
          return () => {}
        }
      }
      var QE = {
        childNodes: EE => yE("Node", EE, "childNodes"),
        parentNode: EE => yE("Node", EE, "parentNode"),
        parentElement: EE => yE("Node", EE, "parentElement"),
        textContent: EE => yE("Node", EE, "textContent"),
        isConnected(EE) {
          if (void 0 === bE) {
            var mE;
            const EE = null === (mE = Object.getOwnPropertyDescriptor(JE("Node"), "isConnected")) || void 0 === mE ? void 0 : mE.get;
            bE = (null == EE ? void 0 : EE.toString().includes("[native code]")) ? EE : null
          }
          return null == bE ? void 0 : bE.call(EE)
        },
        contains: (EE, mE) => hE("Node", EE, "contains")(mE),
        getRootNode: EE => hE("Node", EE, "getRootNode")(),
        host: EE => EE && "host" in EE ? yE("ShadowRoot", EE, "host") : null,
        styleSheets: EE => EE.styleSheets,
        shadowRoot: EE => EE && "shadowRoot" in EE ? yE("Element", EE, "shadowRoot") : null,
        querySelector: (EE, mE) => hE("Element", EE, "querySelector")(mE),
        querySelectorAll: (EE, mE) => hE("Element", EE, "querySelectorAll")(mE),
        mutationObserver: jE,
        patch: zE
      };

      function SE() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (EE) {}
        return Date.now()
      }
      var iE = 0,
        sE = 0;

      function RE() {
        iE += 1
      }

      function BE() {
        return iE
      }

      function fE(EE, mE) {
        return (mE !== iE || EE > 6e4) && (sE += 1, !0)
      }
      var KE = 0,
        gE = 0,
        WE = 0,
        xE = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        NE = null,
        FE = null,
        wE = [],
        GE = 0,
        vE = 0,
        nE = {
          slowestBatchMs: 0
        },
        VE = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function YE(EE) {
        var mE;
        (KE += 1) > 1 || (xE = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, wE = [], GE = 0, FE = (mE = EE) && mE > 0 ? mE : null, gE = SE(), WE = iE)
      }

      function kE() {
        return 0 === KE ? NE || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (KE -= 1) > 0 ? xE : (xE.durationMs = SE() - gE, xE.deferredStylesheetCount = GE, VE.deferredCount += GE, FE = null, fE(xE.durationMs, WE) ? xE : NE = xE)
      }

      function rE(EE, mE, XE) {
        let uE = EE.length;
        if (XE >= 32) return uE;
        for (let OE = 0; EE.length > OE; OE++) {
          const pE = EE[OE];
          try {
            const EE = pE.cssRules;
            if (EE && EE.length) uE += rE(EE, mE, XE + 1);
            else if (mE && pE.styleSheet) {
              const EE = pE.styleSheet;
              if (!mE.has(EE)) {
                mE.add(EE);
                const OE = EE.rules || EE.cssRules;
                OE && (uE += rE(OE, mE, XE + 1))
              }
            }
          } catch (EE) {}
        }
        return uE
      }

      function ZE(EE) {
        if (0 === KE) return;
        const mE = rE(EE, null, 0);
        xE.cssRuleCount += mE, vE > 0 && (xE.nonDeferrableCssRuleCount += mE)
      }

      function dE(EE) {
        vE += 1;
        try {
          return EE()
        } finally {
          vE -= 1
        }
      }

      function aE(EE) {
        KE > 0 && (xE.stylesheetMs += EE)
      }

      function tE(EE) {
        if (0 === KE || null === FE) return !1;
        const mE = xE.cssRuleCount - xE.nonDeferrableCssRuleCount;
        return mE >= FE || mE + function(EE) {
          try {
            const mE = EE && (EE.rules || EE.cssRules);
            if (!mE) return 0;
            const XE = new WeakSet;
            return XE.add(EE), rE(mE, XE, 0)
          } catch (EE) {
            return 0
          }
        }(EE) > FE
      }

      function Em() {
        const EE = wE;
        return wE = [], EE
      }

      function mm() {
        VE.failedCount += 1
      }

      function Xm(EE) {
        EE > 0 && (VE.abandonedCount += EE)
      }

      function um(EE) {
        return um = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(EE) {
          return typeof EE
        } : function(EE) {
          return EE && "function" == typeof Symbol && EE.constructor === Symbol && EE !== Symbol.prototype ? "symbol" : typeof EE
        }, um(EE)
      }

      function Om(EE, mE, XE) {
        return (mE = function(EE) {
          var mE = function(EE) {
            if ("object" != um(EE) || !EE) return EE;
            var mE = EE[Symbol.toPrimitive];
            if (void 0 !== mE) {
              var XE = mE.call(EE, "string");
              if ("object" != um(XE)) return XE;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(EE)
          }(EE);
          return "symbol" == um(mE) ? mE : mE + ""
        }(mE)) in EE ? Object.defineProperty(EE, mE, {
          value: XE,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : EE[mE] = XE, EE
      }

      function pm(EE) {
        return EE.nodeType === EE.ELEMENT_NODE
      }

      function lm(EE) {
        const mE = EE && "host" in EE && "mode" in EE && QE.host(EE) || null;
        return Boolean(mE && "shadowRoot" in mE && QE.shadowRoot(mE) === EE)
      }

      function Um(EE) {
        return "[object ShadowRoot]" === {}.toString.call(EE)
      }

      function Dm(EE) {
        return EE.includes(" background-clip: text;") && !EE.includes(" -webkit-background-clip: text;") && (EE = EE.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), EE
      }

      function qm(EE) {
        const {
          cssText: mE
        } = EE;
        if (3 > mE.split('"').length) return mE;
        const XE = ["@import", `url(${JSON.stringify(EE.href)})`];
        return "" === EE.layerName ? XE.push("layer") : EE.layerName && XE.push(`layer(${EE.layerName})`), EE.supportsText && XE.push(`supports(${EE.supportsText})`), EE.media.length && XE.push(EE.media.mediaText), XE.join(" ") + ";"
      }
      var Cm = 0;

      function Im(EE) {
        const mE = 0 === Cm,
          XE = mE ? SE() : 0;
        Cm += 1;
        try {
          const mE = EE.rules || EE.cssRules;
          if (!mE) return null;
          ZE(mE);
          let XE = EE.href;
          return !XE && EE.ownerNode && (XE = EE.ownerNode.baseURI), Dm(Array.from(mE, (EE => cm(EE, XE))).join(""))
        } catch (EE) {
          return null
        } finally {
          Cm -= 1, mE && aE(SE() - XE)
        }
      }

      function cm(EE, mE) {
        if (Mm(EE)) {
          let mE;
          try {
            mE = Im(EE.styleSheet) || qm(EE)
          } catch (XE) {
            mE = EE.cssText
          }
          try {
            var XE;
            if (mE && (null === (XE = EE.styleSheet) || void 0 === XE ? void 0 : XE.href)) return im(mE, EE.styleSheet.href)
          } catch (EE) {}
          return mE
        } {
          let XE = EE.cssText;
          return em(EE) && EE.selectorText.includes(":") && (XE = Lm(XE)), mE ? im(XE, mE) : XE
        }
      }

      function Lm(EE) {
        return EE.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function Mm(EE) {
        return "styleSheet" in EE
      }

      function em(EE) {
        return "selectorText" in EE
      }
      var Am = /^-?[A-Za-z_][\w-]*$/,
        Pm = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
      var om = class {
        constructor() {
          Om(this, "idNodeMap", new Map), Om(this, "nodeMetaMap", new WeakMap)
        }
        getId(EE) {
          var mE, XE;
          return EE && null !== (mE = null === (XE = this.getMeta(EE)) || void 0 === XE ? void 0 : XE.id) && void 0 !== mE ? mE : -1
        }
        Qv(EE) {
          return this.idNodeMap.get(EE) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(EE) {
          return this.nodeMetaMap.get(EE) || null
        }
        removeNodeFromMap(EE) {
          const mE = this.getId(EE);
          if (this.idNodeMap.delete(mE), EE.childNodes && EE.childNodes.forEach((EE => this.removeNodeFromMap(EE))), pm(EE)) {
            const mE = QE.shadowRoot(EE);
            mE && this.removeNodeFromMap(mE), "IFRAME" === EE.nodeName && EE.contentDocument && this.removeNodeFromMap(EE.contentDocument)
          }
        }
        has(EE) {
          return this.idNodeMap.has(EE)
        }
        hasNode(EE) {
          return this.nodeMetaMap.has(EE)
        }
        add(EE, mE) {
          this.idNodeMap.set(mE.id, EE), this.nodeMetaMap.set(EE, mE)
        }
        replace(EE, mE) {
          const XE = this.Qv(EE);
          if (XE) {
            const EE = this.nodeMetaMap.get(XE);
            EE && this.nodeMetaMap.set(mE, EE)
          }
          this.idNodeMap.set(EE, mE)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function Jm(EE) {
        let {
          element: mE,
          maskInputOptions: XE,
          tagName: uE,
          type: OE,
          value: pE,
          maskInputFn: lE
        } = EE, UE = pE || "";
        const DE = OE && Tm(OE);
        return (XE[uE.toLowerCase()] || DE && XE[DE]) && (UE = lE ? lE(UE, mE) : "*".repeat(UE.length)), UE
      }

      function Tm(EE) {
        return EE.toLowerCase()
      }
      var ym = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function bm(EE) {
        let {
          element: mE,
          name: XE,
          value: uE,
          maskAllElementAttributes: OE,
          maskAttributeFn: pE,
          isGenerated: lE = !1
        } = EE;
        return uE ? OE ? lE && ym.has(Tm(XE)) ? uE : "*".repeat(uE.length) : pE ? pE(XE, uE, mE) : uE : uE
      }
      var Hm = "__rrweb_original__";

      function hm(EE) {
        try {
          const mE = EE.type;
          return EE.hasAttribute("data-rr-is-password") ? "password" : mE ? Tm(mE) : null
        } catch (EE) {
          return null
        }
      }
      var jm = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        zm = /^(?:[a-z+]+:)?\/\//i,
        Qm = /^www\..*/i,
        Sm = /^(data:)([^,]*),(.*)/i;

      function im(EE, mE) {
        return (EE || "").replace(jm, ((EE, XE, uE, OE, pE, lE) => {
          const UE = uE || pE || lE,
            DE = XE || OE || "";
          if (!UE) return EE;
          if (zm.test(UE) || Qm.test(UE)) return `url(${DE}${UE}${DE})`;
          if (Sm.test(UE)) return `url(${DE}${UE}${DE})`;
          if ("/" === UE[0]) return `url(${DE}${function(EE){let mE="";return mE=EE.indexOf("//")>-1?EE.split("/").slice(0,3).join("/"):EE.split("/")[0],mE=mE.split("?")[0],mE}(mE)+UE}${DE})`;
          const qE = mE.split("/"),
            CE = UE.split("/");
          qE.pop();
          for (const mE of CE) "." !== mE && (".." === mE ? qE.pop() : qE.push(mE));
          return `url(${DE}${qE.join("/")}${DE})`
        }))
      }
      var sm, Rm, Bm = new Map,
        fm = 1,
        Km = new RegExp("[^a-z0-9-_:]");

      function gm() {
        return fm++
      }
      var Wm = !1,
        xm = /^[^ \t\n\r\u000c]+/,
        Nm = /^[, \t\n\r\u000c]+/,
        Fm = new WeakMap;

      function wm(EE, mE) {
        return mE && "" !== mE.trim() ? Gm(EE, mE) : mE
      }

      function Gm(EE, mE) {
        let XE = Fm.get(EE);
        if (XE || (XE = EE.createElement("a"), Fm.set(EE, XE)), mE) {
          if (mE.startsWith("blob:") || mE.startsWith("data:")) return mE
        } else mE = "";
        return XE.setAttribute("href", mE), XE.href
      }

      function nm(EE, mE) {
        return (null == mE ? void 0 : mE.maxBase64ImageLength) ? function(EE, mE) {
          return mE && EE.length > mE ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : EE
        }(EE, mE.maxBase64ImageLength) : EE
      }

      function Vm(EE, mE, XE, uE, OE, pE) {
        if (!uE) return uE;
        if ("src" === XE || "href" === XE && ("use" !== mE || "#" !== uE[0])) {
          if ("link" === mE && OE) {
            var lE;
            const EE = null === (lE = OE.sheet) || void 0 === lE ? void 0 : lE.href;
            if (EE) return EE
          }
          const XE = wm(EE, uE);
          if (XE.startsWith("data:")) {
            if ("img" === mE && OE) {
              let EE = XE;
              return ((null == pE ? void 0 : pE.type) || void 0 !== (null == pE ? void 0 : pE.quality)) && (EE = function(EE, mE, XE, uE) {
                if (1e5 > mE.length) return mE;
                if (!EE.complete || 0 === EE.naturalWidth) return mE;
                if (EE.naturalWidth > 4096 || EE.naturalHeight > 4096) return mE;
                const OE = Bm.get(mE);
                if (OE && OE.type === XE && OE.quality === uE) return OE.result;
                try {
                  const OE = document.createElement("canvas");
                  OE.width = EE.naturalWidth, OE.height = EE.naturalHeight;
                  const pE = OE.getContext("2d");
                  if (!pE) return mE;
                  pE.drawImage(EE, 0, 0);
                  const lE = OE.toDataURL(XE || "image/webp", null != uE ? uE : .4),
                    UE = mE.length > lE.length ? lE : mE;
                  if (Bm.size >= 10) {
                    const EE = Bm.keys().next().value;
                    void 0 !== EE && Bm.delete(EE)
                  }
                  return Bm.set(mE, {
                    type: XE,
                    quality: uE,
                    result: UE
                  }), UE
                } catch (EE) {
                  return mE
                }
              }(OE, XE, pE.type, pE.quality)), nm(EE, pE)
            }
            if ("image" === mE) return nm(XE, pE)
          }
          return XE
        }
        if ("xlink:href" === XE && "#" !== uE[0]) {
          const XE = wm(EE, uE);
          return "image" === mE && XE.startsWith("data:") ? nm(XE, pE) : XE
        }
        return "background" !== XE || "table" !== mE && "td" !== mE && "th" !== mE ? "srcset" === XE ? function(EE, mE) {
          if ("" === mE.trim()) return mE;
          let XE = 0;

          function uE(EE) {
            let uE;
            const OE = EE.exec(mE.substring(XE));
            return OE ? (uE = OE[0], XE += uE.length, uE) : ""
          }
          const OE = [];
          for (; uE(Nm), mE.length > XE;) {
            let pE = uE(xm);
            if ("," === pE.slice(-1)) pE = wm(EE, pE.substring(0, pE.length - 1)), OE.push(pE);
            else {
              let uE = "";
              pE = wm(EE, pE);
              let lE = !1;
              for (;;) {
                const EE = mE.charAt(XE);
                if ("" === EE) {
                  OE.push((pE + uE).trim());
                  break
                }
                if (lE) ")" === EE && (lE = !1);
                else {
                  if ("," === EE) {
                    XE += 1, OE.push((pE + uE).trim());
                    break
                  }
                  "(" === EE && (lE = !0)
                }
                uE += EE, XE += 1
              }
            }
          }
          return OE.join(", ")
        }(EE, uE) : "style" === XE ? im(uE, Gm(EE)) : "object" === mE && "data" === XE ? wm(EE, uE) : uE : wm(EE, uE)
      }

      function Ym(EE, mE, XE) {
        return ("video" === EE || "audio" === EE) && "autoplay" === Tm(mE)
      }

      function km(EE) {
        return "string" == typeof EE && Tm(EE).split(/\s+/).includes("stylesheet")
      }

      function rm(EE, mE, XE) {
        if (!EE) return !1;
        if (EE.nodeType !== EE.ELEMENT_NODE) return !!XE && rm(QE.parentNode(EE), mE, XE);
        for (let uE = EE.classList.length; uE--;)
          if (mE.test(EE.classList[uE])) return !0;
        return !!XE && rm(QE.parentNode(EE), mE, XE)
      }

      function Zm(EE, mE, XE, uE) {
        let OE;
        if (pm(EE)) {
          if (OE = EE, !QE.childNodes(OE).length) return !1
        } else {
          if (null === QE.parentElement(EE)) return !1;
          OE = QE.parentElement(EE)
        }
        try {
          if ("string" == typeof mE) {
            if (uE) {
              if (OE.closest(`.${mE}`)) return !0
            } else if (OE.classList.contains(mE)) return !0
          } else if (rm(OE, mE, uE)) return !0;
          if (XE)
            if (uE) {
              if (OE.closest(XE)) return !0
            } else if (OE.matches(XE)) return !0
        } catch (EE) {}
        return !1
      }

      function dm(EE, mE, XE) {
        const uE = EE.removeEventListener;
        "function" == typeof uE && uE.call(EE, mE, XE)
      }
      var am = new Map;

      function tm(EE, mE) {
        return Array.from(EE.styleSheets).find((EE => EE.href === mE))
      }

      function EX(EE) {
        return null == EE ? "" : EE.toLowerCase()
      }
      var mX = !1,
        XX = !1;

      function uX(EE, mE) {
        const {
          doc: XE,
          mirror: uE,
          blockClass: OE,
          blockSelector: pE,
          maskTextClass: lE,
          maskTextSelector: UE,
          skipChild: DE = !1,
          inlineStylesheet: qE = !0,
          maskInputOptions: CE = {},
          maskTextFn: IE,
          maskInputFn: cE,
          maskAllElementAttributes: ME = !1,
          maskAttributeFn: eE,
          slimDOMOptions: AE,
          dataURLOptions: PE = {},
          inlineImages: oE = !1,
          recordCanvas: JE = !1,
          canvasMaskingConfigured: TE,
          onSerialize: yE,
          onIframeLoad: bE,
          iframeLoadTimeout: HE = 5e3,
          onIframeListenerRegistered: hE,
          onStylesheetLoad: jE,
          stylesheetLoadTimeout: zE = 5e3,
          keepIframeSrcFn: SE = () => !1,
          newlyAddedElement: iE = !1,
          depth: sE = 0,
          maxDepth: RE = 50
        } = mE;
        let {
          needsMask: BE
        } = mE, {
          preserveWhiteSpace: fE = !0
        } = mE;
        if (sE >= RE) return XX = !0, mX || (mX = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${RE}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        BE || (BE = Zm(EE, lE, UE, void 0 === BE)), KE > 0 && (xE.nodeCount += 1);
        const gE = function(EE, mE) {
          const {
            doc: XE,
            mirror: uE,
            blockClass: OE,
            blockSelector: pE,
            needsMask: lE,
            inlineStylesheet: UE,
            maskInputOptions: DE = {},
            maskTextFn: qE,
            maskInputFn: CE,
            maskAllElementAttributes: IE = !1,
            maskAttributeFn: cE,
            dataURLOptions: ME = {},
            inlineImages: eE,
            recordCanvas: AE,
            canvasMaskingConfigured: PE,
            keepIframeSrcFn: oE,
            newlyAddedElement: JE = !1
          } = mE, TE = function(EE, mE) {
            if (!mE.hasNode(EE)) return;
            const XE = mE.getId(EE);
            return 1 === XE ? void 0 : XE
          }(XE, uE);
          switch (EE.nodeType) {
            case EE.DOCUMENT_NODE:
              return "CSS1Compat" !== EE.compatMode ? {
                type: LE.Document,
                childNodes: [],
                compatMode: EE.compatMode
              } : {
                type: LE.Document,
                childNodes: []
              };
            case EE.DOCUMENT_TYPE_NODE:
              return {
                type: LE.DocumentType, name: EE.name, publicId: EE.publicId, systemId: EE.systemId, rootId: TE
              };
            case EE.ELEMENT_NODE:
              return function(EE, mE) {
                const {
                  doc: XE,
                  blockClass: uE,
                  blockSelector: OE,
                  inlineStylesheet: pE,
                  maskInputOptions: lE = {},
                  maskInputFn: UE,
                  maskAllElementAttributes: DE = !1,
                  maskAttributeFn: qE,
                  dataURLOptions: CE = {},
                  inlineImages: IE,
                  recordCanvas: cE,
                  canvasMaskingConfigured: ME,
                  keepIframeSrcFn: eE,
                  newlyAddedElement: AE = !1,
                  rootId: PE
                } = mE, oE = function(EE, mE, XE) {
                  try {
                    if ("string" == typeof mE) {
                      if (EE.classList.contains(mE)) return !0
                    } else
                      for (let XE = EE.classList.length; XE--;)
                        if (mE.test(EE.classList[XE])) return !0;
                    if (XE) return EE.matches(XE)
                  } catch (EE) {}
                  return !1
                }(EE, uE, OE), JE = function(EE) {
                  if (EE instanceof HTMLFormElement) return "form";
                  const mE = Tm(EE.tagName);
                  return Km.test(mE) ? "div" : mE
                }(EE), TE = new Set;
                let yE = {};
                const bE = EE.attributes.length;
                for (let LE = 0; bE > LE; LE++) {
                  const mE = EE.attributes[LE];
                  Ym(JE, mE.name) || (yE[mE.name] = Vm(XE, JE, Tm(mE.name), mE.value, EE, CE))
                }
                if ("link" === JE && pE && !oE && km(yE.rel)) {
                  let mE = EE.sheet;
                  if (!mE) {
                    const uE = function(EE) {
                      return EE.href
                    }(EE);
                    uE && (mE = tm(XE, uE), !mE && uE.includes(".css")) && (mE = tm(XE, window.location.origin + "/" + uE.replace(window.location.href, "")))
                  }
                  let uE = null;
                  mE && (tE(mE) ? KE > 0 && (wE.push(EE), GE += 1) : uE = Im(mE)), uE && (delete yE.rel, delete yE.href, yE._cssText = uE)
                }
                var HE;
                if ("style" === JE && EE.sheet && !(EE.innerText || QE.textContent(EE) || "").trim().length) {
                  const mE = dE((() => Im(EE.sheet)));
                  mE && (yE._cssText = mE)
                }
                if ("input" === JE || "textarea" === JE || "select" === JE) {
                  const mE = EE.value,
                    XE = EE.checked;
                  "radio" !== yE.type && "checkbox" !== yE.type && "submit" !== yE.type && "button" !== yE.type && mE ? yE.value = Jm({
                    element: EE,
                    type: hm(EE),
                    tagName: JE,
                    value: mE,
                    maskInputOptions: lE,
                    maskInputFn: UE
                  }) : XE && (yE.checked = XE)
                }
                if ("option" === JE && (EE.selected && !lE.select ? yE.selected = !0 : delete yE.selected), "dialog" === JE && EE.open) {
                  try {
                    yE.rr_open_mode = EE.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (EE) {
                    yE.rr_open_mode = "modal", yE.ph_rr_could_not_detect_modal = !0
                  }
                  TE.add("rr_open_mode")
                }
                if ("canvas" === JE && cE && !(null == ME ? void 0 : ME())) try {
                  if ("2d" === EE.__context)(function(EE) {
                    const mE = EE.getContext("2d");
                    if (!mE) return !0;
                    for (let XE = 0; EE.width > XE; XE += 50)
                      for (let uE = 0; EE.height > uE; uE += 50) {
                        const OE = mE.getImageData,
                          pE = Hm in OE ? OE[Hm] : OE;
                        let lE;
                        try {
                          lE = pE.call(mE, XE, uE, Math.min(50, EE.width - XE), Math.min(50, EE.height - uE))
                        } catch (EE) {
                          return !1
                        }
                        if (new Uint32Array(lE.data.buffer).some((EE => 0 !== EE))) return !1
                      }
                    return !0
                  })(EE) || (yE.rr_dataURL = EE.toDataURL(CE.type, CE.quality));
                  else if (!("__context" in EE)) {
                    const mE = EE.toDataURL(CE.type, CE.quality),
                      uE = XE.createElement("canvas");
                    uE.width = EE.width, uE.height = EE.height, mE !== uE.toDataURL(CE.type, CE.quality) && (yE.rr_dataURL = mE)
                  }
                } catch (EE) {
                  "SecurityError" === (null == (HE = EE) ? void 0 : HE.name) ? Wm || (Wm = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", HE)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", HE)
                }
                let hE, jE = !1;
                if ("img" === JE && IE) {
                  sm || (sm = XE.createElement("canvas"), Rm = sm.getContext("2d"));
                  const mE = EE,
                    uE = mE.currentSrc || mE.getAttribute("src") || "<unknown-src>",
                    OE = mE.crossOrigin,
                    pE = (mE, XE) => jE ? bm({
                      element: EE,
                      name: mE,
                      value: XE,
                      maskAllElementAttributes: DE,
                      maskAttributeFn: qE
                    }) : XE,
                    lE = () => {
                      dm(mE, "load", lE);
                      try {
                        sm.width = mE.naturalWidth, sm.height = mE.naturalHeight, Rm.drawImage(mE, 0, 0);
                        const EE = sm.toDataURL(CE.type, CE.quality);
                        yE.rr_dataURL = pE("rr_dataURL", EE)
                      } catch (EE) {
                        if ("anonymous" !== mE.crossOrigin) return mE.crossOrigin = "anonymous", void(mE.complete && 0 !== mE.naturalWidth ? lE() : mE.addEventListener("load", lE));
                        console.warn(`Cannot inline img src=${uE}! Error: ${EE}`)
                      }
                      "anonymous" === mE.crossOrigin && (OE ? yE.crossOrigin = pE("crossOrigin", OE) : mE.removeAttribute("crossorigin"))
                    };
                  mE.complete && 0 !== mE.naturalWidth ? lE() : mE.addEventListener("load", lE)
                }
                if ("audio" === JE || "video" === JE) {
                  const mE = yE;
                  mE.rr_mediaState = EE.paused ? "paused" : "played", TE.add("rr_mediaState"), mE.rr_mediaCurrentTime = EE.currentTime, mE.rr_mediaPlaybackRate = EE.playbackRate, mE.rr_mediaMuted = EE.muted, mE.rr_mediaLoop = EE.loop, mE.rr_mediaVolume = EE.volume
                }
                if (AE || (EE.scrollLeft && (yE.rr_scrollLeft = EE.scrollLeft), EE.scrollTop && (yE.rr_scrollTop = EE.scrollTop)), oE) {
                  var zE, SE, iE;
                  const {
                    width: mE,
                    height: uE,
                    left: OE,
                    top: pE
                  } = EE.getBoundingClientRect(), lE = null === (zE = XE.defaultView) || void 0 === zE ? void 0 : zE.getComputedStyle(EE);
                  yE = {
                    class: yE.class,
                    rr_width: `${mE}px`,
                    rr_height: `${uE}px`,
                    rr_left: `${Math.floor(OE+((null===(SE=XE.defaultView)||void 0===SE?void 0:SE.scrollX)||0))}px`,
                    rr_top: `${Math.floor(pE+((null===(iE=XE.defaultView)||void 0===iE?void 0:iE.scrollY)||0))}px`
                  }, TE.add("rr_width"), TE.add("rr_height"), TE.add("rr_left"), TE.add("rr_top"), lE && (yE.rr_position = lE.position || "static", TE.add("rr_position"), lE.transform && "none" !== lE.transform && (yE.rr_transform = lE.transform, TE.add("rr_transform")), lE.display && lE.display.startsWith("inline") && (yE.rr_display = lE.display, TE.add("rr_display")))
                }
                if ("iframe" !== JE || eE(yE.src) || (EE.contentDocument || (yE.rr_src = yE.src), delete yE.src), DE || qE)
                  for (const [LE, QE] of Object.entries(yE)) "string" != typeof QE && null !== QE || (yE[LE] = bm({
                    element: EE,
                    name: LE,
                    value: QE,
                    maskAllElementAttributes: DE,
                    maskAttributeFn: qE,
                    isGenerated: TE.has(LE)
                  }));
                jE = !0;
                try {
                  customElements.get(JE) && (hE = !0)
                } catch (EE) {}
                return {
                  type: LE.Element,
                  tagName: JE,
                  attributes: yE,
                  childNodes: [],
                  isSVG: (sE = EE, Boolean("svg" === sE.tagName || sE.ownerSVGElement) || void 0),
                  needBlock: oE,
                  rootId: PE,
                  isCustom: hE
                };
                var sE
              }(EE, {
                doc: XE,
                blockClass: OE,
                blockSelector: pE,
                inlineStylesheet: UE,
                maskInputOptions: DE,
                maskInputFn: CE,
                maskAllElementAttributes: IE,
                maskAttributeFn: cE,
                dataURLOptions: ME,
                inlineImages: eE,
                recordCanvas: AE,
                canvasMaskingConfigured: PE,
                keepIframeSrcFn: oE,
                newlyAddedElement: JE,
                rootId: TE
              });
            case EE.TEXT_NODE:
              return function(EE, mE) {
                const {
                  needsMask: XE,
                  maskTextFn: uE,
                  rootId: OE
                } = mE, pE = QE.parentNode(EE), lE = pE && pE.tagName;
                let UE = QE.textContent(EE);
                const DE = "STYLE" === lE || void 0,
                  qE = "SCRIPT" === lE || void 0;
                if (DE && UE) {
                  try {
                    var CE;
                    if (EE.nextSibling || EE.previousSibling);
                    else if (tE(pE.sheet));
                    else if (null === (CE = pE.sheet) || void 0 === CE ? void 0 : CE.cssRules) {
                      const EE = Im(pE.sheet);
                      EE && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(EE) && (UE = EE)
                    }
                  } catch (mE) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${mE}`, EE)
                  }
                  UE = im(UE, Gm(mE.doc))
                }
                return qE && (UE = "SCRIPT_PLACEHOLDER"), !DE && !qE && UE && XE && (UE = uE ? uE(UE, QE.parentElement(EE)) : UE.replace(/[\S]/g, "*")), {
                  type: LE.Text,
                  textContent: UE || "",
                  isStyle: DE,
                  rootId: OE
                }
              }(EE, {
                doc: XE,
                needsMask: lE,
                maskTextFn: qE,
                rootId: TE
              });
            case EE.CDATA_SECTION_NODE:
              return {
                type: LE.CDATA, textContent: "", rootId: TE
              };
            case EE.COMMENT_NODE:
              return {
                type: LE.Comment, textContent: QE.textContent(EE) || "", rootId: TE
              };
            default:
              return !1
          }
        }(EE, {
          doc: XE,
          mirror: uE,
          blockClass: OE,
          blockSelector: pE,
          needsMask: BE,
          inlineStylesheet: qE,
          maskInputOptions: CE,
          maskTextFn: IE,
          maskInputFn: cE,
          maskAllElementAttributes: ME,
          maskAttributeFn: eE,
          dataURLOptions: PE,
          inlineImages: oE,
          recordCanvas: JE,
          canvasMaskingConfigured: TE,
          keepIframeSrcFn: SE,
          newlyAddedElement: iE
        });
        if (!gE) return console.warn(EE, "not serialized"), null;
        let WE;
        WE = uE.hasNode(EE) ? uE.getId(EE) : function(EE, mE) {
          if (mE.comment && EE.type === LE.Comment) return !0;
          if (EE.type === LE.Element) {
            if (mE.script && ("script" === EE.tagName || "link" === EE.tagName && ("preload" === EE.attributes.rel && "script" === EE.attributes.as || "modulepreload" === EE.attributes.rel) || "link" === EE.tagName && "prefetch" === EE.attributes.rel && "string" == typeof EE.attributes.href && "js" === function(EE) {
                var mE;
                let XE;
                try {
                  XE = new URL(EE, window.location.href)
                } catch (EE) {
                  return null
                }
                const uE = XE.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (mE = null == uE ? void 0 : uE[1]) && void 0 !== mE ? mE : null
              }(EE.attributes.href))) return !0;
            if (mE.headFavicon && ("link" === EE.tagName && "shortcut icon" === EE.attributes.rel || "meta" === EE.tagName && (EX(EE.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === EX(EE.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(EX(EE.attributes.rel))))) return !0;
            if ("meta" === EE.tagName) {
              if (mE.headMetaDescKeywords && EX(EE.attributes.name).match(/^description|keywords$/)) return !0;
              if (mE.headMetaSocial && (EX(EE.attributes.property).match(/^(og|twitter|fb):/) || EX(EE.attributes.name).match(/^(og|twitter):/) || "pinterest" === EX(EE.attributes.name))) return !0;
              if (mE.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(EX(EE.attributes.name))) return !0;
              if (mE.headMetaHttpEquiv && void 0 !== EE.attributes["http-equiv"]) return !0;
              if (mE.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(EX(EE.attributes.name)) || EX(EE.attributes.property).match(/^article:/) || EX(EE.attributes.property).match(/^product:/))) return !0;
              if (mE.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(EX(EE.attributes.name))) return !0
            }
          }
          return !1
        }(gE, AE) || !fE && gE.type === LE.Text && !gE.isStyle && !gE.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : gm();
        const NE = Object.assign(gE, {
          id: WE
        });
        if (uE.add(EE, NE), -2 === WE) return null;
        yE && yE(EE);
        let FE = !DE;
        if (NE.type === LE.Element) {
          FE = FE && !NE.needBlock, delete NE.needBlock;
          const mE = QE.shadowRoot(EE);
          mE && Um(mE) && (NE.isShadowHost = !0)
        }
        if ((NE.type === LE.Document || NE.type === LE.Element) && FE) {
          AE.headWhitespace && NE.type === LE.Element && "head" === NE.tagName && (fE = !1);
          const mE = {
            doc: XE,
            mirror: uE,
            blockClass: OE,
            blockSelector: pE,
            needsMask: BE,
            maskTextClass: lE,
            maskTextSelector: UE,
            skipChild: DE,
            inlineStylesheet: qE,
            maskInputOptions: CE,
            maskTextFn: IE,
            maskInputFn: cE,
            maskAllElementAttributes: ME,
            maskAttributeFn: eE,
            slimDOMOptions: AE,
            dataURLOptions: PE,
            inlineImages: oE,
            recordCanvas: JE,
            canvasMaskingConfigured: TE,
            preserveWhiteSpace: fE,
            onSerialize: yE,
            onIframeLoad: bE,
            iframeLoadTimeout: HE,
            onIframeListenerRegistered: hE,
            onStylesheetLoad: jE,
            stylesheetLoadTimeout: zE,
            keepIframeSrcFn: SE,
            depth: sE + 1,
            maxDepth: RE
          };
          if (NE.type === LE.Element && "textarea" === NE.tagName && void 0 !== NE.attributes.value);
          else
            for (const XE of Array.from(QE.childNodes(EE))) {
              const EE = uX(XE, mE);
              EE && NE.childNodes.push(EE)
            }
          let iE = null;
          if (pm(EE) && (iE = QE.shadowRoot(EE)))
            for (const EE of Array.from(QE.childNodes(iE))) {
              const XE = uX(EE, mE);
              XE && (Um(iE) && (XE.isShadow = !0), NE.childNodes.push(XE))
            }
        }
        const vE = QE.parentNode(EE);
        if (vE && lm(vE) && Um(vE) && (NE.isShadow = !0), NE.type === LE.Element && "iframe" === NE.tagName) {
          const mE = function(EE, mE, XE) {
            const uE = () => {},
              OE = EE.contentWindow;
            if (!OE) return uE;
            let pE;
            try {
              pE = OE.document.readyState
            } catch (EE) {
              return uE
            }
            const lE = () => mE();
            if ("complete" !== pE) {
              let uE = !1,
                OE = null;
              const pE = () => {
                  uE || (uE = !0, null !== OE && (clearTimeout(OE), OE = null), dm(EE, "load", UE), EE.addEventListener("load", lE), mE())
                },
                UE = () => pE();
              return OE = setTimeout(pE, XE), EE.addEventListener("load", UE), () => {
                null !== OE && (clearTimeout(OE), OE = null), uE ? dm(EE, "load", lE) : (uE = !0, dm(EE, "load", UE))
              }
            }
            const UE = "about:blank";
            let DE;
            try {
              DE = OE.location.href
            } catch (EE) {
              return uE
            }
            if (DE !== UE || EE.src === UE || "" === EE.src) {
              const XE = setTimeout(mE, 0);
              return EE.addEventListener("load", lE), () => {
                clearTimeout(XE), dm(EE, "load", lE)
              }
            }
            return EE.addEventListener("load", lE), () => {
              dm(EE, "load", lE)
            }
          }(EE, (() => {
            const mE = EE.contentDocument;
            if (mE && bE) {
              const XE = uX(mE, {
                doc: mE,
                mirror: uE,
                blockClass: OE,
                blockSelector: pE,
                needsMask: BE,
                maskTextClass: lE,
                maskTextSelector: UE,
                skipChild: !1,
                inlineStylesheet: qE,
                maskInputOptions: CE,
                maskTextFn: IE,
                maskInputFn: cE,
                maskAllElementAttributes: ME,
                maskAttributeFn: eE,
                slimDOMOptions: AE,
                dataURLOptions: PE,
                inlineImages: oE,
                recordCanvas: JE,
                canvasMaskingConfigured: TE,
                preserveWhiteSpace: fE,
                onSerialize: yE,
                onIframeLoad: bE,
                iframeLoadTimeout: HE,
                onIframeListenerRegistered: hE,
                onStylesheetLoad: jE,
                stylesheetLoadTimeout: zE,
                keepIframeSrcFn: SE,
                depth: sE + 1,
                maxDepth: RE
              });
              XE && bE(EE, XE)
            }
          }), HE);
          null == hE || hE(EE, mE)
        }
        return NE.type === LE.Element && "link" === NE.tagName && km(NE.attributes.rel) && function(mE, DE, LE) {
          if (am.has(mE)) return;
          let hE;
          try {
            hE = mE.sheet
          } catch (EE) {
            return
          }
          if (hE) return;
          const QE = new AbortController;
          let iE = !1;
          const KE = () => {
              if (!iE) {
                iE = !0;
                try {
                  (() => {
                    if (jE) {
                      const mE = uX(EE, {
                        doc: XE,
                        mirror: uE,
                        blockClass: OE,
                        blockSelector: pE,
                        needsMask: BE,
                        maskTextClass: lE,
                        maskTextSelector: UE,
                        skipChild: !1,
                        inlineStylesheet: qE,
                        maskInputOptions: CE,
                        maskTextFn: IE,
                        maskInputFn: cE,
                        maskAllElementAttributes: ME,
                        maskAttributeFn: eE,
                        slimDOMOptions: AE,
                        dataURLOptions: PE,
                        inlineImages: oE,
                        recordCanvas: JE,
                        canvasMaskingConfigured: TE,
                        preserveWhiteSpace: fE,
                        onSerialize: yE,
                        onIframeLoad: bE,
                        iframeLoadTimeout: HE,
                        onStylesheetLoad: jE,
                        stylesheetLoadTimeout: zE,
                        keepIframeSrcFn: SE,
                        depth: sE,
                        maxDepth: RE
                      });
                      mE && jE(EE, mE)
                    }
                  })()
                } finally {
                  am.delete(mE), QE.abort()
                }
              }
            },
            gE = setTimeout(KE, LE);
          QE.signal.addEventListener("abort", (() => clearTimeout(gE)), {
            once: !0
          }), mE.addEventListener("load", KE, {
            signal: QE.signal,
            once: !0
          }), am.set(mE, QE)
        }(EE, 0, zE), NE
      }

      function OX(EE) {
        return !0 === EE || "all" === EE ? {
          script: !0,
          comment: !0,
          headFavicon: !0,
          headWhitespace: !0,
          headMetaSocial: !0,
          headMetaRobots: !0,
          headMetaHttpEquiv: !0,
          headMetaVerification: !0,
          headMetaAuthorship: "all" === EE,
          headMetaDescKeywords: "all" === EE,
          headTitleMutations: "all" === EE
        } : !1 === EE ? {} : EE
      }
      var pX = class EE {
        constructor() {
          Om(this, "parentElement", null), Om(this, "parentNode", null), Om(this, "ownerDocument", void 0), Om(this, "firstChild", null), Om(this, "lastChild", null), Om(this, "previousSibling", null), Om(this, "nextSibling", null), Om(this, "ELEMENT_NODE", 1), Om(this, "TEXT_NODE", 3), Om(this, "nodeType", void 0), Om(this, "nodeName", void 0), Om(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const EE = [];
          let mE = this.firstChild;
          for (; mE;) EE.push(mE), mE = mE.nextSibling;
          return EE
        }
        contains(mE) {
          if (!(mE instanceof EE)) return !1;
          if (mE.ownerDocument !== this.ownerDocument) return !1;
          if (mE === this) return !0;
          for (; mE.parentNode;) {
            if (mE.parentNode === this) return !0;
            mE = mE.parentNode
          }
          return !1
        }
        appendChild(EE) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(EE, mE) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(EE) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function lX(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const uE = {
          capture: !0,
          passive: !0
        };
        return XE.addEventListener(EE, mE, uE), () => UX(XE, EE, mE, uE)
      }

      function UX(EE, mE, XE, uE) {
        DX((() => {
          const OE = EE.removeEventListener;
          "function" == typeof OE && (void 0 !== uE ? OE.call(EE, mE, XE, uE) : OE.call(EE, mE, XE))
        }))
      }

      function DX(EE) {
        try {
          EE()
        } catch (EE) {
          if (!(EE instanceof DOMException && "SecurityError" === EE.name)) throw EE
        }
      }

      function qX(EE) {
        EE.forEach((EE => {
          if ("function" == typeof EE) try {
            EE()
          } catch (EE) {}
        }))
      }
      var CX = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        IX = {
          map: {},
          getId: () => (console.warn(CX), -1),
          Qv: () => (console.warn(CX), null),
          removeNodeFromMap() {
            console.warn(CX)
          },
          has: () => (console.warn(CX), !1),
          reset() {
            console.warn(CX)
          }
        };

      function cX(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          uE = null,
          OE = 0;
        return function() {
          for (var pE = arguments.length, lE = new Array(pE), UE = 0; UE < pE; UE++) lE[UE] = arguments[UE];
          const DE = Date.now();
          OE || !1 !== XE.leading || (OE = DE);
          const qE = mE - (DE - OE),
            CE = this;
          0 >= qE || qE > mE ? (uE && (clearTimeout(uE), uE = null), OE = DE, EE.apply(CE, lE)) : uE || !1 === XE.trailing || (uE = setTimeout((() => {
            OE = !1 === XE.leading ? 0 : Date.now(), uE = null, EE.apply(CE, lE)
          }), qE))
        }
      }

      function LX(EE, mE, XE, uE) {
        let OE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const pE = OE.Object.getOwnPropertyDescriptor(EE, mE),
          lE = () => LX(EE, mE, pE || {}, !0);
        if (uE) return OE.Object.defineProperty(EE, mE, XE), lE;
        const UE = function(EE) {
          let mE = "function" == typeof EE.setTimeout ? EE.setTimeout : void 0;
          try {
            var XE, uE;
            const OE = null === (XE = EE.Zone) || void 0 === XE || null === (uE = XE.__symbol__) || void 0 === uE ? void 0 : uE.call(XE, "setTimeout"),
              pE = OE ? EE[OE] : void 0;
            "function" == typeof pE && (mE = pE)
          } catch (EE) {}
          if (!mE) return () => {};
          const OE = mE;
          return mE => {
            try {
              OE.call(EE, mE, 0)
            } catch (EE) {}
          }
        }(OE);
        return OE.Object.defineProperty(EE, mE, {
          set(EE) {
            if (UE((() => {
                try {
                  XE.set.call(this, EE)
                } catch (EE) {}
              })), pE && pE.set) {
              if (pE.get) try {
                pE.get.call(this)
              } catch (EE) {
                return
              }
              pE.set.call(this, EE)
            }
          }
        }), lE
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (IX = new Proxy(IX, {
        get: (EE, mE, XE) => ("map" === mE && console.warn(CX), Reflect.get(EE, mE, XE))
      }));
      var MX = Date.now;

      function eX(EE) {
        var mE, XE, uE, OE;
        const pE = EE.document;
        return {
          left: pE.scrollingElement ? pE.scrollingElement.scrollLeft : void 0 !== EE.pageXOffset ? EE.pageXOffset : pE.documentElement.scrollLeft || (null == pE ? void 0 : pE.body) && (null === (mE = QE.parentElement(pE.body)) || void 0 === mE ? void 0 : mE.scrollLeft) || (null == pE || null === (XE = pE.body) || void 0 === XE ? void 0 : XE.scrollLeft) || 0,
          top: pE.scrollingElement ? pE.scrollingElement.scrollTop : void 0 !== EE.pageYOffset ? EE.pageYOffset : (null == pE ? void 0 : pE.documentElement.scrollTop) || (null == pE ? void 0 : pE.body) && (null === (uE = QE.parentElement(pE.body)) || void 0 === uE ? void 0 : uE.scrollTop) || (null == pE || null === (OE = pE.body) || void 0 === OE ? void 0 : OE.scrollTop) || 0
        }
      }

      function AX() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function PX() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function oX(EE) {
        return EE ? EE.nodeType === EE.ELEMENT_NODE ? EE : QE.parentElement(EE) : null
      }

      function JX(EE, mE, XE, uE) {
        if (!EE) return !1;
        const OE = oX(EE);
        if (!OE) return !1;
        try {
          if ("string" == typeof mE) {
            if (OE.classList.contains(mE)) return !0;
            if (uE && null !== OE.closest("." + mE)) return !0
          } else if (rm(OE, mE, uE)) return !0
        } catch (EE) {}
        if (XE) {
          if (OE.matches(XE)) return !0;
          if (uE && null !== OE.closest(XE)) return !0
        }
        return !1
      }

      function TX(EE, mE, XE) {
        return !("TITLE" !== EE.tagName || !XE.headTitleMutations) || -2 === mE.getId(EE)
      }

      function yX(EE, mE) {
        if (lm(EE)) return !1;
        const XE = mE.getId(EE);
        if (!mE.has(XE)) return !0;
        const uE = QE.parentNode(EE);
        return (!uE || uE.nodeType !== EE.DOCUMENT_NODE) && (!uE || yX(uE, mE))
      }

      function bX(EE) {
        return Boolean(EE.changedTouches)
      }

      function HX(EE, mE) {
        return Boolean("IFRAME" === EE.nodeName && mE.getMeta(EE))
      }

      function hX(EE, mE) {
        return Boolean("LINK" === EE.nodeName && EE.nodeType === EE.ELEMENT_NODE && EE.getAttribute && "stylesheet" === EE.getAttribute("rel") && mE.getMeta(EE))
      }

      function jX(EE) {
        return !!EE && (EE instanceof pX && "shadowRoot" in EE ? Boolean(EE.shadowRoot) : Boolean(QE.shadowRoot(EE)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (MX = () => (new Date).getTime());
      var zX = class {
        constructor() {
          Om(this, "id", 1), Om(this, "styleIDMap", new WeakMap), Om(this, "idStyleMap", new Map)
        }
        getId(EE) {
          var mE;
          return null !== (mE = this.styleIDMap.get(EE)) && void 0 !== mE ? mE : -1
        }
        has(EE) {
          return this.styleIDMap.has(EE)
        }
        add(EE, mE) {
          if (this.has(EE)) return this.getId(EE);
          let XE;
          return XE = void 0 === mE ? this.id++ : mE, this.styleIDMap.set(EE, XE), this.idStyleMap.set(XE, EE), XE
        }
        getStyle(EE) {
          return this.idStyleMap.get(EE) || null
        }
        reset() {
          this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
        }
        generateId() {
          return this.id++
        }
      };

      function QX(EE) {
        var mE;
        let XE = null;
        return "getRootNode" in EE && (null === (mE = QE.getRootNode(EE)) || void 0 === mE ? void 0 : mE.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && QE.host(QE.getRootNode(EE)) && (XE = QE.host(QE.getRootNode(EE))), XE
      }

      function SX(EE) {
        const mE = EE.ownerDocument;
        if (!mE) return !1;
        if (QE.contains(mE, EE)) return !0;
        const XE = QE.isConnected(EE);
        return "boolean" == typeof XE ? XE : function(EE) {
          const mE = EE.ownerDocument;
          if (!mE) return !1;
          const XE = function(EE) {
            let mE, XE = EE;
            for (; mE = QX(XE);) XE = mE;
            return XE
          }(EE);
          return QE.contains(mE, XE)
        }(EE)
      }

      function iX(EE) {
        return "__ln" in EE
      }
      var sX, RX = class {
          constructor() {
            Om(this, "length", 0), Om(this, "head", null), Om(this, "tail", null)
          }
          get(EE) {
            if (EE >= this.length) throw new Error("Position outside of list range");
            let mE = this.head;
            for (let XE = 0; EE > XE; XE++) mE = (null == mE ? void 0 : mE.next) || null;
            return mE
          }
          addNode(EE) {
            const mE = {
              value: EE,
              previous: null,
              next: null
            };
            if (EE.__ln = mE, EE.previousSibling && iX(EE.previousSibling)) {
              const XE = EE.previousSibling.__ln.next;
              mE.next = XE, mE.previous = EE.previousSibling.__ln, EE.previousSibling.__ln.next = mE, XE && (XE.previous = mE)
            } else if (EE.nextSibling && iX(EE.nextSibling) && EE.nextSibling.__ln.previous) {
              const XE = EE.nextSibling.__ln.previous;
              mE.previous = XE, mE.next = EE.nextSibling.__ln, EE.nextSibling.__ln.previous = mE, XE && (XE.next = mE)
            } else this.head && (this.head.previous = mE), mE.next = this.head, this.head = mE;
            null === mE.next && (this.tail = mE), this.length++
          }
          removeNode(EE) {
            const mE = EE.__ln;
            this.head && (mE.previous ? (mE.previous.next = mE.next, mE.next ? mE.next.previous = mE.previous : this.tail = mE.previous) : (this.head = mE.next, this.head ? this.head.previous = null : this.tail = null), EE.__ln && delete EE.__ln, this.length--)
          }
        },
        BX = (EE, mE) => `${EE}@${mE}`,
        fX = class {
          constructor() {
            Om(this, "frozen", !1), Om(this, "locked", !1), Om(this, "texts", []), Om(this, "attributes", []), Om(this, "attributeMap", new WeakMap), Om(this, "generatedAttributes", new WeakMap), Om(this, "removes", []), Om(this, "mapRemoves", new Set), Om(this, "movedMap", {}), Om(this, "addedSet", new Set), Om(this, "movedSet", new Set), Om(this, "droppedSet", new Set), Om(this, "removesSubTreeCache", new Set), Om(this, "mutationCb", void 0), Om(this, "blockClass", void 0), Om(this, "blockSelector", void 0), Om(this, "maskTextClass", void 0), Om(this, "maskTextSelector", void 0), Om(this, "inlineStylesheet", void 0), Om(this, "maskInputOptions", void 0), Om(this, "maskTextFn", void 0), Om(this, "maskInputFn", void 0), Om(this, "maskAllElementAttributes", void 0), Om(this, "maskAttributeFn", void 0), Om(this, "keepIframeSrcFn", void 0), Om(this, "recordCanvas", void 0), Om(this, "canvasMaskingConfigured", void 0), Om(this, "inlineImages", void 0), Om(this, "slimDOMOptions", void 0), Om(this, "dataURLOptions", void 0), Om(this, "doc", void 0), Om(this, "mirror", void 0), Om(this, "iframeManager", void 0), Om(this, "stylesheetManager", void 0), Om(this, "shadowDomManager", void 0), Om(this, "canvasManager", void 0), Om(this, "processedNodeManager", void 0), Om(this, "unattachedDoc", void 0), Om(this, "canvasManagerReleased", !1), Om(this, "processMutations", (EE => {
              EE.forEach(this.processMutation), this.emit()
            })), Om(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const EE = SE(),
                mE = BE();
              try {
                this.processBufferedMutations()
              } finally {
                XE = SE() - EE, uE = mE, KE > 0 || fE(XE, null != uE ? uE : iE) || XE > nE.slowestBatchMs && (nE.slowestBatchMs = XE)
              }
              var XE, uE
            })), Om(this, "processBufferedMutations", (() => {
              const EE = [],
                mE = new Set,
                XE = new RX,
                uE = EE => {
                  let mE = EE,
                    XE = -2;
                  for (; - 2 === XE;) mE = mE && mE.nextSibling, XE = mE && this.mirror.getId(mE);
                  return XE
                };
              let OE;
              const pE = pE => {
                var lE;
                const UE = QE.parentNode(pE);
                if (!UE || !SX(pE) || "TEXTAREA" === UE.tagName) return;
                if (this.isBlockedAtEmission(UE)) return;
                const DE = lm(UE) ? this.mirror.getId(QX(pE)) : this.mirror.getId(UE),
                  qE = uE(pE);
                if (-1 === DE || -1 === qE) return XE.addNode(pE);
                null !== (lE = OE) && void 0 !== lE || (OE = {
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
                  onSerialize: EE => {
                    HX(EE, this.mirror) && this.iframeManager.addIframe(EE), hX(EE, this.mirror) && this.stylesheetManager.trackLinkElement(EE), jX(EE) && !JX(EE, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(QE.shadowRoot(EE), this.doc)
                  },
                  onIframeLoad: (EE, mE) => {
                    this.iframeManager.attachIframe(EE, mE), this.shadowDomManager.observeAttachShadow(EE)
                  },
                  onIframeListenerRegistered: (EE, mE) => {
                    this.iframeManager.registerLoadListenerDisposer(EE, mE)
                  },
                  onStylesheetLoad: (EE, mE) => {
                    this.stylesheetManager.attachLinkElement(EE, mE)
                  }
                });
                const CE = uX(pE, OE);
                CE && (EE.push({
                  parentId: DE,
                  nextId: qE,
                  node: CE
                }), mE.add(CE.id))
              };
              for (const DE of this.mapRemoves) this.mapRemoves.delete(DE), this.mirror.removeNodeFromMap(DE);
              for (const DE of this.movedSet) gX(this.removesSubTreeCache, DE) && !this.movedSet.has(QE.parentNode(DE)) || pE(DE);
              for (const DE of this.addedSet) WX(this.droppedSet, DE) || gX(this.removesSubTreeCache, DE) ? WX(this.movedSet, DE) ? pE(DE) : this.droppedSet.add(DE) : pE(DE);
              let lE = null;
              for (; XE.length;) {
                let EE = null;
                if (lE) {
                  const mE = this.mirror.getId(QE.parentNode(lE.value)),
                    XE = uE(lE.value); - 1 !== mE && -1 !== XE && (EE = lE)
                }
                if (!EE) {
                  let mE = XE.tail;
                  for (; mE;) {
                    const XE = mE;
                    if (mE = mE.previous, XE) {
                      const mE = this.mirror.getId(QE.parentNode(XE.value));
                      if (-1 === uE(XE.value)) continue;
                      if (-1 !== mE) {
                        EE = XE;
                        break
                      } {
                        const mE = QE.parentNode(XE.value);
                        if (mE && mE.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const uE = QE.host(mE);
                          if (-1 !== this.mirror.getId(uE)) {
                            EE = XE;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!EE) {
                  for (; XE.head;) XE.removeNode(XE.head.value);
                  break
                }
                lE = EE.previous, XE.removeNode(EE.value), pE(EE.value)
              }
              const UE = {
                texts: this.texts.filter((EE => !this.isBlockedAtEmission(EE.node))).map((EE => {
                  const mE = EE.node,
                    XE = QE.parentNode(mE);
                  return XE && "TEXTAREA" === XE.tagName && this.genTextAreaValueMutation(XE), {
                    id: this.mirror.getId(mE),
                    value: EE.value
                  }
                })).filter((EE => !mE.has(EE.id))).filter((EE => this.mirror.has(EE.id))),
                attributes: this.attributes.filter((EE => !this.isBlockedAtEmission(EE.node))).map((EE => {
                  const {
                    attributes: mE
                  } = EE;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof mE.style) {
                    const XE = JSON.stringify(EE.styleDiff),
                      uE = JSON.stringify(EE._unchangedStyles);
                    mE.style.length > XE.length && (XE + uE).split("var(").length === mE.style.split("var(").length && (mE.style = EE.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [uE, OE] of Object.entries(mE))
                      if ("string" == typeof OE || null === OE) {
                        var XE;
                        mE[uE] = bm({
                          element: EE.node,
                          name: uE,
                          value: OE,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (XE = this.generatedAttributes.get(EE.node)) || void 0 === XE ? void 0 : XE.has(uE)
                        })
                      } return {
                    id: this.mirror.getId(EE.node),
                    attributes: mE
                  }
                })).filter((EE => !mE.has(EE.id))).filter((EE => this.mirror.has(EE.id))),
                removes: this.removes,
                adds: EE
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (UE.texts.length || UE.attributes.length || UE.removes.length || UE.adds.length) && this.mutationCb(UE)
            })), Om(this, "bufferBelongsToIframe", (EE => this.doc === EE.contentDocument)), Om(this, "genTextAreaValueMutation", (EE => {
              let mE = this.attributeMap.get(EE);
              mE || (mE = {
                node: EE,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(mE), this.attributeMap.set(EE, mE));
              const XE = Array.from(QE.childNodes(EE), (EE => QE.textContent(EE) || "")).join("");
              mE.attributes.value = Jm({
                element: EE,
                maskInputOptions: this.maskInputOptions,
                tagName: EE.tagName,
                type: hm(EE),
                value: XE,
                maskInputFn: this.maskInputFn
              })
            })), Om(this, "processMutation", (EE => {
              if (!TX(EE.target, this.mirror, this.slimDOMOptions)) switch (EE.type) {
                case "characterData": {
                  const mE = QE.textContent(EE.target);
                  JX(EE.target, this.blockClass, this.blockSelector, !1) || mE === EE.oldValue || this.texts.push({
                    value: Zm(EE.target, this.maskTextClass, this.maskTextSelector, !0) && mE ? this.maskTextFn ? this.maskTextFn(mE, oX(EE.target)) : mE.replace(/[\S]/g, "*") : mE,
                    node: EE.target
                  });
                  break
                }
                case "attributes": {
                  var mE;
                  const uE = EE.target,
                    OE = Tm(uE.tagName),
                    pE = EE.attributeName,
                    lE = null !== (mE = EE.attributeNamespace) && void 0 !== mE ? mE : null;
                  let UE = function(EE, mE, XE) {
                      if (!XE) return mE;
                      const uE = EE.getAttributeNodeNS(XE, mE);
                      if (uE) return uE.name;
                      if ("http://www.w3.org/1999/xlink" === XE) return `xlink:${mE}`;
                      if ("http://www.w3.org/XML/1998/namespace" === XE) return `xml:${mE}`;
                      if ("http://www.w3.org/2000/xmlns/" === XE) return "xmlns" === mE ? mE : `xmlns:${mE}`;
                      const OE = EE.lookupPrefix(XE);
                      return OE ? `${OE}:${mE}` : mE
                    }(uE, pE, lE),
                    DE = lE ? uE.getAttributeNS(lE, pE) : EE.target.getAttribute(pE);
                  if ("value" === UE) {
                    const EE = uE,
                      mE = hm(EE);
                    DE = Jm({
                      element: EE,
                      maskInputOptions: this.maskInputOptions,
                      tagName: uE.tagName,
                      type: mE,
                      value: DE,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (JX(EE.target, this.blockClass, this.blockSelector, !1) || DE === EE.oldValue) return;
                  let qE = this.attributeMap.get(EE.target);
                  const CE = "iframe" === OE && "src" === UE;
                  if (CE && !this.keepIframeSrcFn(DE) && uE.contentDocument) return;
                  if ("type" === UE && "input" === OE && "password" === (EE.oldValue || "").toLowerCase() && uE.setAttribute("data-rr-is-password", "true"), !Ym(OE, UE)) {
                    var XE;
                    qE || (qE = {
                      node: EE.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(qE), this.attributeMap.set(EE.target, qE));
                    const mE = Vm(this.doc, OE, Tm(UE), DE, uE, this.dataURLOptions);
                    if (CE && !this.keepIframeSrcFn(DE) && (UE = "rr_src"), qE.attributes[UE] = mE, null === (XE = this.generatedAttributes.get(EE.target)) || void 0 === XE || XE.delete(UE), "style" === UE) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (EE) {
                        this.unattachedDoc = this.doc
                      }
                      const mE = this.unattachedDoc.createElement("span"),
                        XE = uE.style;
                      EE.oldValue && (mE.style.cssText = EE.oldValue);
                      for (const EE of Array.from(XE)) {
                        const uE = XE.getPropertyValue(EE),
                          OE = XE.getPropertyPriority(EE);
                        uE !== mE.style.getPropertyValue(EE) || OE !== mE.style.getPropertyPriority(EE) ? qE.styleDiff[EE] = "" === OE ? uE : [uE, OE] : qE._unchangedStyles[EE] = [uE, OE]
                      }
                      for (const EE of Array.from(mE.style)) "" === XE.getPropertyValue(EE) && (qE.styleDiff[EE] = !1)
                    } else if ("open" === UE && "dialog" === OE) {
                      qE.attributes.rr_open_mode = uE.matches("dialog:modal") ? "modal" : "non-modal";
                      let mE = this.generatedAttributes.get(EE.target);
                      mE || (mE = new Set, this.generatedAttributes.set(EE.target, mE)), mE.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (JX(EE.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === EE.target.tagName) return void this.genTextAreaValueMutation(EE.target);
                  EE.addedNodes.forEach((mE => this.genAdds(mE, EE.target))), EE.removedNodes.forEach((mE => {
                    const XE = this.mirror.getId(mE),
                      uE = lm(EE.target) ? this.mirror.getId(QE.host(EE.target)) : this.mirror.getId(EE.target);
                    JX(EE.target, this.blockClass, this.blockSelector, !1) || TX(mE, this.mirror, this.slimDOMOptions) || ! function(EE, mE) {
                      return -1 !== mE.getId(EE)
                    }(mE, this.mirror) || (this.addedSet.has(mE) ? (KX(this.addedSet, mE), this.droppedSet.add(mE)) : this.addedSet.has(EE.target) && -1 === XE || yX(EE.target, this.mirror) || (this.movedSet.has(mE) && this.movedMap[BX(XE, uE)] ? KX(this.movedSet, mE) : (this.removes.push({
                      parentId: uE,
                      id: XE,
                      isShadow: !(!lm(EE.target) || !Um(EE.target)) || void 0
                    }), function(EE, mE) {
                      const XE = [EE];
                      for (; XE.length;) {
                        const EE = XE.pop();
                        mE.has(EE) || (mE.add(EE), QE.childNodes(EE).forEach((EE => XE.push(EE))))
                      }
                    }(mE, this.removesSubTreeCache))), this.mapRemoves.add(mE))
                  }))
              }
            })), Om(this, "genAdds", ((EE, mE) => {
              if (!this.processedNodeManager.inOtherBuffer(EE, this)) {
                if (this.addedSet.has(EE)) return this.addedSet.delete(EE), void this.addedSet.add(EE);
                if (!this.movedSet.has(EE)) {
                  if (this.mirror.hasNode(EE)) {
                    if (TX(EE, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(EE);
                    let XE = null;
                    mE && this.mirror.hasNode(mE) && (XE = this.mirror.getId(mE)), XE && -1 !== XE && (this.movedMap[BX(this.mirror.getId(EE), XE)] = !0)
                  } else this.addedSet.add(EE), this.droppedSet.delete(EE);
                  if (!JX(EE, this.blockClass, this.blockSelector, !1)) {
                    if (EE.nodeType === EE.TEXT_NODE) return;
                    const mE = QE.childNodes(EE);
                    for (let EE = 0, XE = mE.length; XE > EE; EE++) {
                      const XE = mE[EE];
                      XE && this.genAdds(XE)
                    }
                    if (jX(EE)) {
                      const mE = QE.childNodes(QE.shadowRoot(EE));
                      for (let XE = 0, uE = mE.length; uE > XE; XE++) {
                        const uE = mE[XE];
                        uE && (this.processedNodeManager.add(uE, this), this.genAdds(uE, EE))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(EE) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((mE => {
              this[mE] = EE[mE]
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
            for (const EE of this.mapRemoves) this.mapRemoves.delete(EE), this.mirror.removeNodeFromMap(EE)
          }
          isBlockedAtEmission(EE) {
            const mE = this.blockClass,
              XE = mE && "string" != typeof mE && (mE.global || mE.sticky) ? new RegExp(mE) : null;
            for (; EE;) {
              if (XE && (XE.lastIndex = 0), JX(EE, XE || mE, this.blockSelector, !0)) return !0;
              const uE = "getRootNode" in EE ? QE.getRootNode(EE) : null;
              EE = (null == uE ? void 0 : uE.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? QE.host(uE) : null
            }
            return !1
          }
        };

      function KX(EE, mE) {
        const XE = [mE];
        for (; XE.length;) {
          const mE = XE.pop();
          if (EE.delete(mE), mE.nodeType === mE.TEXT_NODE) continue;
          const uE = QE.childNodes(mE);
          for (let EE = 0, OE = uE.length; OE > EE; EE++) {
            const mE = uE[EE];
            mE && XE.push(mE)
          }
        }
      }

      function gX(EE, mE, XE) {
        return 0 !== EE.size && function(EE, mE) {
          const XE = QE.parentNode(mE);
          return !!XE && EE.has(XE)
        }(EE, mE)
      }

      function WX(EE, mE) {
        if (0 === EE.size) return !1;
        let XE = QE.parentNode(mE);
        for (; XE;) {
          if (EE.has(XE)) return !0;
          XE = QE.parentNode(XE)
        }
        return !1
      }
      var xX = function(EE) {
          let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return sX ? function() {
            try {
              return EE(...arguments)
            } catch (EE) {
              if (sX && !0 === sX(EE, mE)) return;
              throw EE
            }
          } : EE
        },
        NX = [];

      function FX(EE) {
        try {
          if ("composedPath" in EE) {
            const mE = EE.composedPath();
            if (mE.length) return mE[0]
          } else if ("path" in EE && EE.path.length) return EE.path[0]
        } catch (EE) {}
        return EE && EE.target
      }

      function wX(EE, mE) {
        const XE = new fX;
        let uE;
        XE.init(EE);
        try {
          uE = new(jE())(xX(XE.processMutations.bind(XE)));
          const OE = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return EE.attributeFilter && EE.attributeFilter.length > 0 && (OE.attributeFilter = EE.attributeFilter), uE.observe(mE, OE), NX.push(XE), {
            observer: uE,
            buffer: XE
          }
        } catch (EE) {
          try {
            null == uE || uE.disconnect(), XE.destroy(), XE.reset()
          } catch (EE) {}
          throw EE
        }
      }

      function GX(EE) {
        let {
          scrollCb: mE,
          doc: XE,
          mirror: uE,
          blockClass: OE,
          blockSelector: pE,
          sampling: lE
        } = EE;
        const UE = new Map,
          DE = EE => {
            const lE = FX(EE);
            if (!lE || JX(lE, OE, pE, !0)) return;
            const DE = uE.getId(lE);
            let qE, CE;
            if (lE === XE && XE.defaultView) {
              const EE = eX(XE.defaultView);
              qE = EE.left, CE = EE.top
            } else qE = lE.scrollLeft, CE = lE.scrollTop;
            const IE = `${qE},${CE}`;
            UE.get(DE) !== IE && (UE.set(DE, IE), mE({
              id: DE,
              x: qE,
              y: CE
            }))
          },
          qE = [lX("scroll", xX(cX(xX((EE => DE(EE))), lE.scroll || 100)), XE)];
        return "onscrollend" in XE && qE.push(lX("scrollend", xX(DE), XE)), () => qE.forEach((EE => EE()))
      }

      function vX(EE, mE) {
        for (let XE = NX.length - 1; XE >= 0; XE--) {
          const uE = NX[XE];
          if (!uE) continue;
          let OE = uE.bufferBelongsToIframe(EE);
          !OE && mE && mE.has(uE.bufferDoc()) && (OE = !0), OE && (uE.reset(), NX.splice(XE, 1))
        }
      }
      var nX = ["INPUT", "TEXTAREA", "SELECT"],
        VX = new WeakMap;

      function YX(EE) {
        return function EE(mE, XE) {
          if (aX("CSSGroupingRule") && mE.parentRule instanceof CSSGroupingRule || aX("CSSMediaRule") && mE.parentRule instanceof CSSMediaRule || aX("CSSSupportsRule") && mE.parentRule instanceof CSSSupportsRule || aX("CSSConditionRule") && mE.parentRule instanceof CSSConditionRule) {
            const uE = Array.from(mE.parentRule.cssRules).indexOf(mE);
            return XE.unshift(uE), EE(mE.parentRule, XE)
          }
          if (mE.parentStyleSheet) {
            const EE = Array.from(mE.parentStyleSheet.cssRules).indexOf(mE);
            XE.unshift(EE)
          }
          return XE
        }(EE, [])
      }

      function kX(EE, mE, XE) {
        let uE, OE;
        return EE ? (EE.ownerNode ? uE = mE.getId(EE.ownerNode) : OE = XE.getId(EE), {
          styleId: OE,
          id: uE
        }) : {}
      }

      function rX(EE, mE) {
        let {
          mirror: XE,
          stylesheetManager: uE
        } = EE;
        var OE, pE;
        let lE = null;
        lE = XE.getId("#document" === mE.nodeName ? mE : QE.host(mE));
        const UE = "#document" === mE.nodeName ? null === (OE = mE.defaultView) || void 0 === OE ? void 0 : OE.Document : null === (pE = mE.ownerDocument) || void 0 === pE || null === (pE = pE.defaultView) || void 0 === pE ? void 0 : pE.ShadowRoot,
          DE = (null == UE ? void 0 : UE.prototype) ? Object.getOwnPropertyDescriptor(null == UE ? void 0 : UE.prototype, "adoptedStyleSheets") : void 0;
        return null !== lE && -1 !== lE && UE && DE ? (Object.defineProperty(mE, "adoptedStyleSheets", {
          configurable: DE.configurable,
          enumerable: DE.enumerable,
          get() {
            var EE;
            return null === (EE = DE.get) || void 0 === EE ? void 0 : EE.call(this)
          },
          set(EE) {
            let mE;
            try {
              var XE;
              mE = null === (XE = DE.set) || void 0 === XE ? void 0 : XE.call(this, EE)
            } catch (EE) {
              if (EE && "object" == typeof EE && "NotAllowedError" === EE.name) return;
              throw EE
            }
            if (null !== lE && -1 !== lE) try {
              uE.adoptStyleSheets(EE, lE)
            } catch (EE) {}
            return mE
          }
        }), xX((() => {
          Object.defineProperty(mE, "adoptedStyleSheets", {
            configurable: DE.configurable,
            enumerable: DE.enumerable,
            get: DE.get,
            set: DE.set
          })
        }))) : () => {}
      }
      var ZX = new Set;

      function dX(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const XE = EE.doc.defaultView;
        if (!XE) return () => {};
        let OE, pE;
        ! function(EE, mE) {
          const {
            mutationCb: XE,
            mousemoveCb: uE,
            mouseInteractionCb: OE,
            scrollCb: pE,
            viewportResizeCb: lE,
            inputCb: UE,
            mediaInteractionCb: DE,
            styleSheetRuleCb: qE,
            styleDeclarationCb: CE,
            canvasMutationCb: IE,
            fontCb: cE,
            selectionCb: LE,
            customElementCb: ME
          } = EE;
          EE.mutationCb = function() {
            mE.mutation && mE.mutation(...arguments), XE(...arguments)
          }, EE.mousemoveCb = function() {
            mE.mousemove && mE.mousemove(...arguments), uE(...arguments)
          }, EE.mouseInteractionCb = function() {
            mE.mouseInteraction && mE.mouseInteraction(...arguments), OE(...arguments)
          }, EE.scrollCb = function() {
            mE.scroll && mE.scroll(...arguments), pE(...arguments)
          }, EE.viewportResizeCb = function() {
            mE.viewportResize && mE.viewportResize(...arguments), lE(...arguments)
          }, EE.inputCb = function() {
            mE.input && mE.input(...arguments), UE(...arguments)
          }, EE.mediaInteractionCb = function() {
            mE.mediaInteaction && mE.mediaInteaction(...arguments), DE(...arguments)
          }, EE.styleSheetRuleCb = function() {
            mE.styleSheetRule && mE.styleSheetRule(...arguments), qE(...arguments)
          }, EE.styleDeclarationCb = function() {
            mE.styleDeclaration && mE.styleDeclaration(...arguments), CE(...arguments)
          }, EE.canvasMutationCb = function() {
            mE.canvasMutation && mE.canvasMutation(...arguments), IE(...arguments)
          }, EE.fontCb = function() {
            mE.font && mE.font(...arguments), cE(...arguments)
          }, EE.selectionCb = function() {
            mE.selection && mE.selection(...arguments), LE(...arguments)
          }, EE.customElementCb = function() {
            mE.customElement && mE.customElement(...arguments), ME(...arguments)
          }
        }(EE, mE);
        const lE = [],
          UE = xX((() => {
            try {
              if (pE) try {
                pE.destroy(), pE.reset()
              } finally {
                const EE = NX.indexOf(pE); - 1 !== EE && NX.splice(EE, 1)
              }
              EE.shadowDomManager.resetForDoc(EE.doc), null == OE || OE.disconnect()
            } finally {
              qX(lE)
            }
          })),
          IE = (EE, mE) => {
            const XE = xX((() => {
              try {
                return mE()
              } catch (mE) {
                throw ZX.add(EE), mE
              }
            }))();
            "function" == typeof XE && lE.push(XE)
          };
        try {
          if (EE.recordDOM && IE("mutation", (() => {
              const mE = wX(EE, EE.doc);
              OE = mE.observer, pE = mE.buffer
            })), IE("move", (() => function(EE) {
              let {
                mousemoveCb: mE,
                sampling: XE,
                doc: uE,
                mirror: OE
              } = EE;
              if (!1 === XE.mousemove) return () => {};
              const pE = "number" == typeof XE.mousemove ? XE.mousemove : 50,
                lE = "number" == typeof XE.mousemoveCallback ? XE.mousemoveCallback : 500;
              let UE, qE = [];
              const CE = cX(xX((EE => {
                  const XE = Date.now() - UE;
                  mE(qE.map((EE => (EE.timeOffset -= XE, EE))), EE), qE = [], UE = null
                })), lE),
                IE = xX(cX(xX((EE => {
                  const mE = FX(EE),
                    {
                      clientX: XE,
                      clientY: uE
                    } = bX(EE) ? EE.changedTouches[0] : EE;
                  UE || (UE = MX()), qE.push({
                    x: XE,
                    y: uE,
                    id: OE.getId(mE),
                    timeOffset: MX() - UE
                  }), CE("undefined" != typeof DragEvent && EE instanceof DragEvent ? DE.Drag : EE instanceof MouseEvent ? DE.MouseMove : DE.TouchMove)
                })), pE, {
                  trailing: !1
                })),
                cE = [lX("mousemove", IE, uE), lX("touchmove", IE, uE), lX("drag", IE, uE)];
              return xX((() => {
                cE.forEach((EE => EE()))
              }))
            }(EE))), IE("mouseInteraction", (() => function(EE) {
              let {
                mouseInteractionCb: mE,
                doc: XE,
                mirror: OE,
                blockClass: pE,
                blockSelector: lE,
                sampling: UE
              } = EE;
              if (!1 === UE.mouseInteraction) return () => {};
              const DE = !0 === UE.mouseInteraction || void 0 === UE.mouseInteraction ? {} : UE.mouseInteraction,
                IE = [];
              let cE = null;
              return Object.keys(qE).filter((EE => Number.isNaN(Number(EE)) && !EE.endsWith("_Departed") && !1 !== DE[EE])).forEach((EE => {
                let UE = Tm(EE);
                const DE = (EE => XE => {
                  const UE = FX(XE);
                  if (JX(UE, pE, lE, !0)) return;
                  let DE = null,
                    IE = EE;
                  if ("pointerType" in XE) {
                    switch (XE.pointerType) {
                      case "mouse":
                        DE = CE.Mouse;
                        break;
                      case "touch":
                        DE = CE.Touch;
                        break;
                      case "pen":
                        DE = CE.Pen
                    }
                    DE === CE.Touch && (qE[EE] === qE.MouseDown ? IE = "TouchStart" : qE[EE] === qE.MouseUp && (IE = "TouchEnd"))
                  } else bX(XE) && (DE = CE.Touch);
                  null !== DE ? (cE = DE, (IE.startsWith("Touch") && DE === CE.Touch || IE.startsWith("Mouse") && DE === CE.Mouse) && (DE = null)) : qE[EE] === qE.Click && (DE = cE, cE = null);
                  const LE = bX(XE) ? XE.changedTouches[0] : XE;
                  if (!LE) return;
                  const ME = OE.getId(UE),
                    {
                      clientX: eE,
                      clientY: AE
                    } = LE;
                  xX(mE)(uE({
                    type: qE[IE],
                    id: ME,
                    x: eE,
                    y: AE
                  }, null !== DE && {
                    pointerType: DE
                  }))
                })(EE);
                if (window.PointerEvent) switch (qE[EE]) {
                  case qE.MouseDown:
                  case qE.MouseUp:
                    UE = UE.replace("mouse", "pointer");
                    break;
                  case qE.TouchStart:
                  case qE.TouchEnd:
                    return
                }
                IE.push(lX(UE, DE, XE))
              })), xX((() => {
                IE.forEach((EE => EE()))
              }))
            }(EE))), IE("scroll", (() => GX(EE))), IE("viewportResize", (() => function(EE, mE) {
              let {
                viewportResizeCb: XE
              } = EE, {
                win: uE
              } = mE, OE = -1, pE = -1;
              return lX("resize", xX(cX(xX((() => {
                const EE = AX(),
                  mE = PX();
                OE === EE && pE === mE || (XE({
                  width: Number(mE),
                  height: Number(EE)
                }), OE = EE, pE = mE)
              })), 200)), uE)
            }(EE, {
              win: XE
            }))), IE("input", (() => function(EE) {
              let {
                inputCb: mE,
                doc: XE,
                mirror: OE,
                blockClass: pE,
                blockSelector: lE,
                ignoreClass: UE,
                ignoreSelector: DE,
                maskInputOptions: qE,
                maskInputFn: CE,
                sampling: IE,
                userTriggeredOnInput: cE
              } = EE;

              function LE(EE) {
                let mE = FX(EE);
                const uE = EE.isTrusted,
                  OE = XE.defaultView;
                if (mE && OE && !(mE instanceof OE.HTMLElement)) return;
                const IE = mE && mE.tagName;
                if (mE && "OPTION" === IE && (mE = QE.parentElement(mE)), !mE || !IE || 0 > nX.indexOf(IE) || JX(mE, pE, lE, !0)) return;
                if (mE.classList.contains(UE) || DE && mE.matches(DE)) return;
                let LE = mE.value,
                  eE = !1;
                const AE = hm(mE) || "";
                "radio" === AE || "checkbox" === AE ? eE = mE.checked : (qE[IE.toLowerCase()] || qE[AE]) && (LE = Jm({
                  element: mE,
                  maskInputOptions: qE,
                  tagName: IE,
                  type: AE,
                  value: LE,
                  maskInputFn: CE
                })), ME(mE, cE ? {
                  text: LE,
                  isChecked: eE,
                  userTriggered: uE
                } : {
                  text: LE,
                  isChecked: eE
                });
                const PE = mE.name;
                "radio" === AE && PE && eE && XE.querySelectorAll(`input[type="radio"][name="${PE}"]`).forEach((EE => {
                  if (EE !== mE) {
                    const mE = EE.value;
                    ME(EE, cE ? {
                      text: mE,
                      isChecked: !eE,
                      userTriggered: !1
                    } : {
                      text: mE,
                      isChecked: !eE
                    })
                  }
                }))
              }

              function ME(EE, XE) {
                const pE = VX.get(EE);
                if (!pE || pE.text !== XE.text || pE.isChecked !== XE.isChecked) {
                  VX.set(EE, XE);
                  const pE = OE.getId(EE);
                  xX(mE)(uE(uE({}, XE), {}, {
                    id: pE
                  }))
                }
              }
              const eE = ("last" === IE.input ? ["change"] : ["input", "change"]).map((EE => lX(EE, xX(LE), XE))),
                AE = XE.defaultView;
              if (!AE) return () => {
                eE.forEach((EE => EE()))
              };
              const PE = AE.Object.getOwnPropertyDescriptor(AE.HTMLInputElement.prototype, "value");
              return PE && PE.set && eE.push(...[
                [AE.HTMLInputElement.prototype, "value"],
                [AE.HTMLInputElement.prototype, "checked"],
                [AE.HTMLSelectElement.prototype, "value"],
                [AE.HTMLTextAreaElement.prototype, "value"],
                [AE.HTMLSelectElement.prototype, "selectedIndex"],
                [AE.HTMLOptionElement.prototype, "selected"]
              ].map((EE => LX(EE[0], EE[1], {
                set() {
                  xX(LE)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, AE)))), xX((() => {
                qX(eE)
              }))
            }(EE))), IE("mediaInteraction", (() => function(EE) {
              let {
                mediaInteractionCb: mE,
                blockClass: XE,
                blockSelector: uE,
                mirror: OE,
                sampling: pE,
                doc: lE
              } = EE;
              const UE = xX((EE => cX(xX((pE => {
                  const lE = FX(pE);
                  if (!lE || JX(lE, XE, uE, !0)) return;
                  const {
                    currentTime: UE,
                    volume: DE,
                    muted: qE,
                    playbackRate: CE,
                    loop: IE
                  } = lE;
                  mE({
                    type: EE,
                    id: OE.getId(lE),
                    currentTime: UE,
                    volume: DE,
                    muted: qE,
                    playbackRate: CE,
                    loop: IE
                  })
                })), pE.media || 500))),
                DE = [lX("play", UE(cE.Play), lE), lX("pause", UE(cE.Pause), lE), lX("seeked", UE(cE.Seeked), lE), lX("volumechange", UE(cE.VolumeChange), lE), lX("ratechange", UE(cE.RateChange), lE)];
              return xX((() => {
                DE.forEach((EE => EE()))
              }))
            }(EE))), EE.recordDOM) {
            const mE = function(EE) {
              const mE = new Map,
                XE = new Set;
              let uE = !0;
              const OE = EE => {
                  if (uE) try {
                    EE()
                  } catch (EE) {}
                },
                pE = EE => {
                  var XE;
                  const uE = mE.get(EE);
                  if (uE) {
                    for (; null === (XE = uE[0]) || void 0 === XE ? void 0 : XE.ready;) {
                      const EE = uE.shift();
                      (null == EE ? void 0 : EE.emit) && OE(EE.emit)
                    }
                    0 === uE.length && mE.delete(EE)
                  }
                };
              return {
                queueMutation(EE, XE) {
                  if (!EE) return void OE(XE);
                  const uE = mE.get(EE);
                  uE ? (uE.push({
                    emit: XE,
                    ready: !0
                  }), pE(EE)) : OE(XE)
                },
                queuePendingMutation(lE, UE, DE) {
                  if (!uE) return () => {};
                  let qE = mE.get(lE);
                  qE || (qE = [], mE.set(lE, qE));
                  const CE = {
                    emit: UE,
                    ready: !1
                  };
                  qE.push(CE);
                  let IE, cE = !1,
                    LE = !1;
                  const ME = () => {
                    cE || LE || (cE = !0, void 0 !== IE && XE.delete(IE), CE.ready = !0, CE.emit = void 0, pE(lE))
                  };
                  try {
                    IE = EE.setTimeout(ME, 5e3), cE || LE ? EE.clearTimeout(IE) : XE.add(IE)
                  } catch (EE) {
                    ME()
                  }
                  return mE => {
                    !LE && uE && (LE = !0, void 0 !== IE && (EE.clearTimeout(IE), XE.delete(IE)), cE ? mE && OE(DE) : (CE.ready = !0, mE || (CE.emit = void 0), pE(lE)))
                  }
                },
                reset() {
                  uE = !1, XE.forEach((mE => EE.clearTimeout(mE))), XE.clear(), mE.clear()
                }
              }
            }(XE);
            lE.push(mE.reset), IE("styleSheet", (() => function(EE, mE) {
              let {
                styleSheetRuleCb: XE,
                mirror: uE,
                stylesheetManager: OE
              } = EE, {
                win: pE,
                mutationQueue: lE
              } = mE;
              if (!pE.CSSStyleSheet || !pE.CSSStyleSheet.prototype) return () => {};
              const UE = pE.CSSStyleSheet.prototype.insertRule;
              pE.CSSStyleSheet.prototype.insertRule = new Proxy(UE, {
                apply: xX(((EE, mE, pE) => {
                  const [UE] = pE, DE = EE.apply(mE, pE);
                  OE.onCssomSheetMutation(mE);
                  const {
                    id: qE,
                    styleId: CE
                  } = kX(mE, uE, OE.styleMirror);
                  return (qE && -1 !== qE || CE && -1 !== CE) && lE.queueMutation(mE, (() => XE({
                    id: qE,
                    styleId: CE,
                    adds: [{
                      rule: UE,
                      index: DE
                    }]
                  }))), DE
                }), "host")
              }), pE.CSSStyleSheet.prototype.addRule = function(EE, mE) {
                let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return pE.CSSStyleSheet.prototype.insertRule.apply(this, [`${EE} { ${mE} }`, XE])
              };
              const DE = pE.CSSStyleSheet.prototype.deleteRule;
              let qE, CE;
              pE.CSSStyleSheet.prototype.deleteRule = new Proxy(DE, {
                apply: xX(((EE, mE, pE) => {
                  const [UE] = pE, DE = EE.apply(mE, pE);
                  OE.onCssomSheetMutation(mE);
                  const {
                    id: qE,
                    styleId: CE
                  } = kX(mE, uE, OE.styleMirror);
                  return (qE && -1 !== qE || CE && -1 !== CE) && lE.queueMutation(mE, (() => XE({
                    id: qE,
                    styleId: CE,
                    removes: [{
                      index: UE
                    }]
                  }))), DE
                }), "host")
              }), pE.CSSStyleSheet.prototype.removeRule = function(EE) {
                return pE.CSSStyleSheet.prototype.deleteRule.apply(this, [EE])
              }, pE.CSSStyleSheet.prototype.replace && (qE = pE.CSSStyleSheet.prototype.replace, pE.CSSStyleSheet.prototype.replace = new Proxy(qE, {
                apply: xX(((EE, mE, pE) => {
                  const [UE] = pE, DE = EE.apply(mE, pE);
                  try {
                    const EE = null == DE ? void 0 : DE.then;
                    if (mE.ownerNode || !DE || "function" != typeof EE) return DE;
                    OE.onCssomSheetMutation(mE);
                    const {
                      id: pE,
                      styleId: qE
                    } = kX(mE, uE, OE.styleMirror);
                    if (!(pE && -1 !== pE || qE && -1 !== qE)) return DE;
                    const CE = lE.queuePendingMutation(mE, (() => XE({
                      id: pE,
                      styleId: qE,
                      replace: UE
                    })), (() => {
                      const EE = Im(mE);
                      null !== EE && XE({
                        id: pE,
                        styleId: qE,
                        replace: EE
                      })
                    }));
                    try {
                      EE.call(DE, (() => CE(!0)), (() => CE(!1)))
                    } catch (XE) {
                      CE(!1)
                    }
                  } catch (XE) {}
                  return DE
                }), "host")
              })), pE.CSSStyleSheet.prototype.replaceSync && (CE = pE.CSSStyleSheet.prototype.replaceSync, pE.CSSStyleSheet.prototype.replaceSync = new Proxy(CE, {
                apply: xX(((EE, mE, pE) => {
                  const [UE] = pE, DE = EE.apply(mE, pE);
                  OE.onCssomSheetMutation(mE);
                  const {
                    id: qE,
                    styleId: CE
                  } = kX(mE, uE, OE.styleMirror);
                  return (qE && -1 !== qE || CE && -1 !== CE) && lE.queueMutation(mE, (() => XE({
                    id: qE,
                    styleId: CE,
                    replaceSync: UE
                  }))), DE
                }), "host")
              }));
              const IE = {};
              tX("CSSGroupingRule") ? IE.CSSGroupingRule = pE.CSSGroupingRule : (tX("CSSMediaRule") && (IE.CSSMediaRule = pE.CSSMediaRule), tX("CSSConditionRule") && (IE.CSSConditionRule = pE.CSSConditionRule), tX("CSSSupportsRule") && (IE.CSSSupportsRule = pE.CSSSupportsRule));
              const cE = {};
              return Object.entries(IE).forEach((EE => {
                let [mE, pE] = EE;
                cE[mE] = {
                  insertRule: pE.prototype.insertRule,
                  deleteRule: pE.prototype.deleteRule
                }, pE.prototype.insertRule = new Proxy(cE[mE].insertRule, {
                  apply: xX(((EE, mE, pE) => {
                    const [UE] = pE, DE = EE.apply(mE, pE);
                    OE.onCssomSheetMutation(mE.parentStyleSheet);
                    const {
                      id: qE,
                      styleId: CE
                    } = kX(mE.parentStyleSheet, uE, OE.styleMirror);
                    if (mE.parentStyleSheet && (qE && -1 !== qE || CE && -1 !== CE)) {
                      const EE = [...YX(mE), DE];
                      lE.queueMutation(mE.parentStyleSheet, (() => XE({
                        id: qE,
                        styleId: CE,
                        adds: [{
                          rule: UE,
                          index: EE
                        }]
                      })))
                    }
                    return DE
                  }), "host")
                }), pE.prototype.deleteRule = new Proxy(cE[mE].deleteRule, {
                  apply: xX(((EE, mE, pE) => {
                    const [UE] = pE, DE = EE.apply(mE, pE);
                    OE.onCssomSheetMutation(mE.parentStyleSheet);
                    const {
                      id: qE,
                      styleId: CE
                    } = kX(mE.parentStyleSheet, uE, OE.styleMirror);
                    if (mE.parentStyleSheet && (qE && -1 !== qE || CE && -1 !== CE)) {
                      const EE = [...YX(mE), UE];
                      lE.queueMutation(mE.parentStyleSheet, (() => XE({
                        id: qE,
                        styleId: CE,
                        removes: [{
                          index: EE
                        }]
                      })))
                    }
                    return DE
                  }), "host")
                })
              })), xX((() => {
                pE.CSSStyleSheet.prototype.insertRule = UE, pE.CSSStyleSheet.prototype.deleteRule = DE, qE && (pE.CSSStyleSheet.prototype.replace = qE), CE && (pE.CSSStyleSheet.prototype.replaceSync = CE), Object.entries(IE).forEach((EE => {
                  let [mE, XE] = EE;
                  XE.prototype.insertRule = cE[mE].insertRule, XE.prototype.deleteRule = cE[mE].deleteRule
                }))
              }))
            }(EE, {
              win: XE,
              mutationQueue: mE
            }))), IE("adoptedStyleSheet", (() => rX(EE, EE.doc))), IE("styleDeclaration", (() => function(EE, mE) {
              let {
                styleDeclarationCb: XE,
                mirror: uE,
                ignoreCSSAttributes: OE,
                stylesheetManager: pE
              } = EE, {
                win: lE,
                mutationQueue: UE
              } = mE;
              const DE = lE.CSSStyleDeclaration.prototype.setProperty;
              lE.CSSStyleDeclaration.prototype.setProperty = new Proxy(DE, {
                apply: xX(((EE, mE, lE) => {
                  var DE;
                  const [qE, CE, IE] = lE, cE = EE.apply(mE, lE);
                  if (OE.has(qE)) return cE;
                  const LE = null === (DE = mE.parentRule) || void 0 === DE ? void 0 : DE.parentStyleSheet;
                  pE.onCssomSheetMutation(LE);
                  const {
                    id: ME,
                    styleId: eE
                  } = kX(LE, uE, pE.styleMirror);
                  if (ME && -1 !== ME || eE && -1 !== eE) {
                    const EE = YX(mE.parentRule);
                    UE.queueMutation(LE, (() => XE({
                      id: ME,
                      styleId: eE,
                      set: {
                        property: qE,
                        value: CE,
                        priority: IE
                      },
                      index: EE
                    })))
                  }
                  return cE
                }), "host")
              });
              const qE = lE.CSSStyleDeclaration.prototype.removeProperty;
              return lE.CSSStyleDeclaration.prototype.removeProperty = new Proxy(qE, {
                apply: xX(((EE, mE, lE) => {
                  var DE;
                  const [qE] = lE, CE = EE.apply(mE, lE);
                  if (OE.has(qE)) return CE;
                  const IE = null === (DE = mE.parentRule) || void 0 === DE ? void 0 : DE.parentStyleSheet;
                  pE.onCssomSheetMutation(IE);
                  const {
                    id: cE,
                    styleId: LE
                  } = kX(IE, uE, pE.styleMirror);
                  if (cE && -1 !== cE || LE && -1 !== LE) {
                    const EE = YX(mE.parentRule);
                    UE.queueMutation(IE, (() => XE({
                      id: cE,
                      styleId: LE,
                      remove: {
                        property: qE
                      },
                      index: EE
                    })))
                  }
                  return CE
                }), "host")
              }), xX((() => {
                lE.CSSStyleDeclaration.prototype.setProperty = DE, lE.CSSStyleDeclaration.prototype.removeProperty = qE
              }))
            }(EE, {
              win: XE,
              mutationQueue: mE
            }))), EE.collectFonts && IE("font", (() => function(EE) {
              let {
                fontCb: mE,
                doc: XE
              } = EE;
              const uE = XE.defaultView;
              if (!uE) return () => {};
              const OE = [],
                pE = new WeakMap,
                lE = uE.FontFace;
              uE.FontFace = function(EE, mE, XE) {
                const uE = new lE(EE, mE, XE);
                return pE.set(uE, {
                  family: EE,
                  buffer: "string" != typeof mE,
                  descriptors: XE,
                  fontSource: "string" == typeof mE ? mE : JSON.stringify(Array.from(new Uint8Array(mE)))
                }), uE
              };
              const UE = zE(XE.fonts, "add", (function(EE) {
                return function(XE) {
                  return setTimeout(xX((() => {
                    const EE = pE.get(XE);
                    EE && (mE(EE), pE.delete(XE))
                  })), 0), EE.apply(this, [XE])
                }
              }));
              return OE.push((() => {
                uE.FontFace = lE
              })), OE.push(UE), xX((() => {
                OE.forEach((EE => EE()))
              }))
            }(EE)))
          }
          IE("selection", (() => function(EE) {
            const {
              doc: mE,
              mirror: XE,
              blockClass: uE,
              blockSelector: OE,
              selectionCb: pE
            } = EE;
            let lE = !0;
            const UE = xX((() => {
              const EE = mE.getSelection();
              if (!EE || lE && (null == EE ? void 0 : EE.isCollapsed)) return;
              lE = EE.isCollapsed || !1;
              const UE = [],
                DE = EE.rangeCount || 0;
              for (let mE = 0; DE > mE; mE++) {
                const {
                  startContainer: pE,
                  startOffset: lE,
                  endContainer: DE,
                  endOffset: qE
                } = EE.getRangeAt(mE);
                JX(pE, uE, OE, !0) || JX(DE, uE, OE, !0) || UE.push({
                  start: XE.getId(pE),
                  startOffset: lE,
                  end: XE.getId(DE),
                  endOffset: qE
                })
              }
              pE({
                Dc: UE
              })
            }));
            return UE(), lX("selectionchange", UE)
          }(EE))), IE("customElement", (() => function(EE) {
            let {
              doc: mE,
              customElementCb: XE
            } = EE;
            const uE = mE.defaultView;
            return uE && uE.customElements ? zE(uE.customElements, "define", (function(EE) {
              return function(mE, uE, OE) {
                try {
                  XE({
                    define: {
                      name: mE
                    }
                  })
                } catch (EE) {
                  console.warn(`Custom element callback failed for ${mE}`)
                }
                return EE.apply(this, [mE, uE, OE])
              }
            })) : () => {}
          }(EE)));
          for (const mE of EE.plugins) IE(`plugin:${mE.name}`, (() => mE.observer(mE.callback, XE, mE.options)))
        } catch (EE) {
          try {
            UE()
          } catch (EE) {}
          throw EE
        }
        return UE
      }

      function aX(EE) {
        return void 0 !== window[EE]
      }

      function tX(EE) {
        return Boolean(void 0 !== window[EE] && window[EE].prototype && "insertRule" in window[EE].prototype && "deleteRule" in window[EE].prototype)
      }
      var Eu = class {
          constructor(EE) {
            Om(this, "generateIdFn", void 0), Om(this, "iframeRemoteIdToLocalIdMap", new WeakMap), Om(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = EE
          }
          getId(EE, mE, XE, uE) {
            if (0 > mE) return mE;
            const OE = XE || this.getRemoteIdToLocalIdMap(EE),
              pE = uE || this.getLocalIdToRemoteIdMap(EE);
            let lE = OE.get(mE);
            return void 0 === lE && (lE = this.generateIdFn(), OE.set(mE, lE), pE.set(lE, mE)), lE
          }
          getIds(EE, mE) {
            const XE = this.getRemoteIdToLocalIdMap(EE),
              uE = this.getLocalIdToRemoteIdMap(EE);
            return mE.map((mE => this.getId(EE, mE, XE, uE)))
          }
          getRemoteId(EE, mE, XE) {
            var uE;
            return "number" != typeof mE || 0 > mE ? mE : null !== (uE = (XE || this.getLocalIdToRemoteIdMap(EE)).get(mE)) && void 0 !== uE ? uE : -1
          }
          getRemoteIds(EE, mE) {
            const XE = this.getLocalIdToRemoteIdMap(EE);
            return mE.map((mE => this.getRemoteId(EE, mE, XE)))
          }
          reset(EE) {
            if (!EE) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(EE), this.iframeLocalIdToRemoteIdMap.delete(EE)
          }
          getRemoteIdToLocalIdMap(EE) {
            let mE = this.iframeRemoteIdToLocalIdMap.get(EE);
            return mE || (mE = new Map, this.iframeRemoteIdToLocalIdMap.set(EE, mE)), mE
          }
          getLocalIdToRemoteIdMap(EE) {
            let mE = this.iframeLocalIdToRemoteIdMap.get(EE);
            return mE || (mE = new Map, this.iframeLocalIdToRemoteIdMap.set(EE, mE)), mE
          }
        },
        mu = class {
          constructor(EE) {
            Om(this, "iframes", new WeakMap), Om(this, "crossOriginIframeMap", new WeakMap), Om(this, "crossOriginIframeMirror", new Eu(gm)), Om(this, "crossOriginIframeStyleMirror", void 0), Om(this, "crossOriginIframeRootIdMap", new WeakMap), Om(this, "mirror", void 0), Om(this, "mutationCb", void 0), Om(this, "wrappedEmit", void 0), Om(this, "loadListener", void 0), Om(this, "pageHideListener", void 0), Om(this, "stylesheetManager", void 0), Om(this, "recordCrossOriginIframes", void 0), Om(this, "messageHandler", void 0), Om(this, "nestedIframeListeners", new Map), Om(this, "attachedWindows", new WeakMap), Om(this, "attachedDocuments", new WeakMap), Om(this, "attachedIframes", new Map), Om(this, "loadListenerDisposers", new WeakMap), Om(this, "iframeElementsById", new Map), Om(this, "pageHideHandlers", new WeakMap), this.mutationCb = EE.mutationCb, this.wrappedEmit = EE.wrappedEmit, this.stylesheetManager = EE.stylesheetManager, this.recordCrossOriginIframes = EE.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new Eu(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = EE.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(EE) {
            this.iframes.set(EE, !0), EE.contentWindow && this.crossOriginIframeMap.set(EE.contentWindow, EE)
          }
          registerLoadListenerDisposer(EE, mE) {
            let XE = this.loadListenerDisposers.get(EE);
            XE || (XE = new Set, this.loadListenerDisposers.set(EE, XE)), XE.add(mE);
            const uE = this.mirror.getId(EE); - 1 !== uE && this.iframeElementsById.set(uE, EE)
          }
          getIframeElementById(EE) {
            var mE, XE, uE;
            return null !== (mE = null !== (XE = null === (uE = this.attachedIframes.get(EE)) || void 0 === uE ? void 0 : uE.element) && void 0 !== XE ? XE : this.iframeElementsById.get(EE)) && void 0 !== mE ? mE : null
          }
          forgetIframeId(EE) {
            this.attachedIframes.delete(EE), this.iframeElementsById.delete(EE)
          }
          disposeLoadListeners(EE) {
            const mE = this.loadListenerDisposers.get(EE);
            mE && (mE.forEach((EE => DX(EE))), this.loadListenerDisposers.delete(EE))
          }
          removePageHideListener(EE) {
            const mE = this.pageHideHandlers.get(EE);
            mE && (mE.forEach((EE => {
              let {
                win: mE,
                handler: XE
              } = EE;
              UX(mE, "pagehide", XE)
            })), this.pageHideHandlers.delete(EE))
          }
          addLoadListener(EE) {
            this.loadListener = EE
          }
          addPageHideListener(EE) {
            this.pageHideListener = EE
          }
          removeLoadListener() {
            this.loadListener = void 0
          }
          trackIframeContent(EE, mE) {
            const XE = this.mirror.getId(EE);
            return this.attachedIframes.set(XE, {
              element: EE,
              content: mE
            }), XE
          }
          attachIframe(EE, mE) {
            var XE;
            const uE = this.trackIframeContent(EE, mE);
            if (EE.contentDocument) {
              let mE = this.attachedDocuments.get(EE);
              mE || (mE = new Set, this.attachedDocuments.set(EE, mE)), mE.add(EE.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: uE,
                nextId: null,
                node: mE
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const OE = EE.contentWindow;
            if (this.recordCrossOriginIframes && OE && !this.nestedIframeListeners.has(OE)) {
              const mE = this.handleMessage.bind(this);
              DX((() => {
                OE.addEventListener("message", mE), this.nestedIframeListeners.set(OE, mE);
                let XE = this.attachedWindows.get(EE);
                XE || (XE = new Set, this.attachedWindows.set(EE, XE)), XE.add(OE)
              }))
            }
            DX((() => {
              const mE = EE.contentWindow;
              if (!mE) return;
              let XE = this.pageHideHandlers.get(EE);
              if (XE)
                for (const EE of XE)
                  if (EE.win === mE) return;
              const uE = () => {
                var mE;
                null === (mE = this.pageHideListener) || void 0 === mE || mE.call(this, EE), EE.contentDocument && this.mirror.removeNodeFromMap(EE.contentDocument)
              };
              mE.addEventListener("pagehide", uE), XE || (XE = new Set, this.pageHideHandlers.set(EE, XE)), XE.add({
                win: mE,
                handler: uE
              })
            })), null === (XE = this.loadListener) || void 0 === XE || XE.call(this, EE), EE.contentDocument && EE.contentDocument.adoptedStyleSheets && EE.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(EE.contentDocument.adoptedStyleSheets, this.mirror.getId(EE.contentDocument))
          }
          handleMessage(EE) {
            const mE = EE;
            if ("rrweb" !== mE.data.type || mE.origin !== mE.data.origin) return;
            if (!EE.source) return;
            const XE = this.crossOriginIframeMap.get(EE.source);
            if (!XE) return;
            const uE = this.transformCrossOriginEvent(XE, mE.data.event);
            uE && this.wrappedEmit(uE, mE.data.isCheckout)
          }
          transformCrossOriginEvent(EE, mE) {
            switch (mE.type) {
              case UE.FullSnapshot: {
                this.crossOriginIframeMirror.reset(EE), this.crossOriginIframeStyleMirror.reset(EE), this.replaceIdOnNode(mE.data.node, EE);
                const XE = mE.data.node.id;
                return this.crossOriginIframeRootIdMap.set(EE, XE), this.patchRootIdOnNode(mE.data.node, XE), this.trackIframeContent(EE, mE.data.node), {
                  timestamp: mE.timestamp,
                  type: UE.IncrementalSnapshot,
                  data: {
                    source: DE.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(EE),
                      nextId: null,
                      node: mE.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case UE.Meta:
              case UE.Load:
              case UE.DomContentLoaded:
                return !1;
              case UE.Plugin:
                return mE;
              case UE.Custom:
                return this.replaceIds(mE.data.payload, EE, ["id", "parentId", "previousId", "nextId"]), mE;
              case UE.IncrementalSnapshot:
                switch (mE.data.source) {
                  case DE.Mutation:
                    return mE.data.adds.forEach((mE => {
                      this.replaceIds(mE, EE, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(mE.node, EE);
                      const XE = this.crossOriginIframeRootIdMap.get(EE);
                      XE && this.patchRootIdOnNode(mE.node, XE)
                    })), mE.data.removes.forEach((mE => {
                      this.replaceIds(mE, EE, ["parentId", "id"])
                    })), mE.data.attributes.forEach((mE => {
                      this.replaceIds(mE, EE, ["id"])
                    })), mE.data.texts.forEach((mE => {
                      this.replaceIds(mE, EE, ["id"])
                    })), mE;
                  case DE.Drag:
                  case DE.TouchMove:
                  case DE.MouseMove:
                    return mE.data.positions.forEach((mE => {
                      this.replaceIds(mE, EE, ["id"])
                    })), mE;
                  case DE.ViewportResize:
                    return !1;
                  case DE.MediaInteraction:
                  case DE.MouseInteraction:
                  case DE.Scroll:
                  case DE.CanvasMutation:
                  case DE.Input:
                    return this.replaceIds(mE.data, EE, ["id"]), mE;
                  case DE.StyleSheetRule:
                  case DE.StyleDeclaration:
                    return this.replaceIds(mE.data, EE, ["id"]), this.replaceStyleIds(mE.data, EE, ["styleId"]), mE;
                  case DE.Font:
                    return mE;
                  case DE.Selection:
                    return mE.data.Dc.forEach((mE => {
                      this.replaceIds(mE, EE, ["start", "end"])
                    })), mE;
                  case DE.AdoptedStyleSheet:
                    var XE;
                    return this.replaceIds(mE.data, EE, ["id"]), this.replaceStyleIds(mE.data, EE, ["styleIds"]), null === (XE = mE.data.styles) || void 0 === XE || XE.forEach((mE => {
                      this.replaceStyleIds(mE, EE, ["styleId"])
                    })), mE
                }
            }
            return !1
          }
          replace(EE, mE, XE, uE) {
            for (const OE of uE)(Array.isArray(mE[OE]) || "number" == typeof mE[OE]) && (mE[OE] = Array.isArray(mE[OE]) ? EE.getIds(XE, mE[OE]) : EE.getId(XE, mE[OE]));
            return mE
          }
          replaceIds(EE, mE, XE) {
            return this.replace(this.crossOriginIframeMirror, EE, mE, XE)
          }
          replaceStyleIds(EE, mE, XE) {
            return this.replace(this.crossOriginIframeStyleMirror, EE, mE, XE)
          }
          replaceIdOnNode(EE, mE) {
            this.replaceIds(EE, mE, ["id", "rootId"]), "childNodes" in EE && EE.childNodes.forEach((EE => {
              this.replaceIdOnNode(EE, mE)
            }))
          }
          patchRootIdOnNode(EE, mE) {
            EE.type === LE.Document || EE.rootId || (EE.rootId = mE), "childNodes" in EE && EE.childNodes.forEach((EE => {
              this.patchRootIdOnNode(EE, mE)
            }))
          }
          removeIframeById(EE) {
            const mE = this.attachedIframes.get(EE),
              XE = (null == mE ? void 0 : mE.element) || this.iframeElementsById.get(EE) || this.mirror.Qv(EE);
            if (this.iframeElementsById.delete(EE), XE) {
              const EE = XE.contentWindow,
                mE = this.attachedWindows.get(XE);
              mE && (mE.forEach((EE => {
                const mE = this.nestedIframeListeners.get(EE);
                mE && (UX(EE, "message", mE), this.nestedIframeListeners.delete(EE)), this.crossOriginIframeMap.delete(EE)
              })), this.attachedWindows.delete(XE)), EE && this.nestedIframeListeners.has(EE) && (UX(EE, "message", this.nestedIframeListeners.get(EE)), this.nestedIframeListeners.delete(EE)), EE && this.crossOriginIframeMap.delete(EE), this.iframes.delete(XE), this.disposeLoadListeners(XE), this.removePageHideListener(XE);
              const uE = this.attachedDocuments.get(XE);
              uE && (uE.forEach((EE => {
                DX((() => this.mirror.removeNodeFromMap(EE)))
              })), DX((() => vX(XE, uE))), this.attachedDocuments.delete(XE))
            }
            mE && this.attachedIframes.delete(EE)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const EE = [];
            this.attachedIframes.forEach(((mE, XE) => {
              this.mirror.has(XE) || EE.push(XE)
            })), EE.forEach((EE => this.removeIframeById(EE)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((EE, mE) => {
              let {
                content: XE
              } = EE;
              this.mirror.has(mE) ? this.mutationCb({
                adds: [{
                  parentId: mE,
                  nextId: null,
                  node: XE
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(mE)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && UX(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((EE, mE) => {
              UX(mE, "message", EE)
            })), this.nestedIframeListeners.clear();
            const EE = new Set;
            this.iframeElementsById.forEach((mE => EE.add(mE))), this.attachedIframes.forEach((mE => {
              let {
                element: XE
              } = mE;
              return EE.add(XE)
            })), EE.forEach((EE => {
              this.disposeLoadListeners(EE), this.removePageHideListener(EE)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        Xu = class {
          constructor(EE) {
            Om(this, "shadowDoms", new WeakSet), Om(this, "mutationCb", void 0), Om(this, "scrollCb", void 0), Om(this, "bypassOptions", void 0), Om(this, "mirror", void 0), Om(this, "restoreHandlers", []), this.mutationCb = EE.mutationCb, this.scrollCb = EE.scrollCb, this.bypassOptions = EE.bypassOptions, this.mirror = EE.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(EE, mE) {
            var XE, OE;
            if (!Um(EE)) return;
            if (this.shadowDoms.has(EE)) return;
            this.shadowDoms.add(EE);
            const pE = null !== (XE = null === (OE = QE.host(EE)) || void 0 === OE ? void 0 : OE.ownerDocument) && void 0 !== XE ? XE : mE,
              {
                observer: lE,
                buffer: UE
              } = wX(uE(uE({}, this.bypassOptions), {}, {
                doc: pE,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), EE);
            this.restoreHandlers.push({
              doc: pE,
              handler() {
                lE.disconnect(), UE.destroy(), UE.releaseCanvasManager();
                const EE = NX.indexOf(UE); - 1 !== EE && NX.splice(EE, 1)
              }
            }), this.restoreHandlers.push({
              doc: pE,
              handler: GX(uE(uE({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: EE,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              EE.adoptedStyleSheets && EE.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(EE.adoptedStyleSheets, this.mirror.getId(QE.host(EE))), this.restoreHandlers.push({
                doc: pE,
                handler: rX({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, EE)
              })
            }), 0)
          }
          observeAttachShadow(EE) {
            DX((() => {
              const mE = EE.contentWindow,
                XE = EE.contentDocument;
              mE && XE && this.patchAttachShadow(mE.Element, XE)
            }))
          }
          patchAttachShadow(EE, mE) {
            const XE = this;
            this.restoreHandlers.push({
              doc: mE,
              handler: zE(EE.prototype, "attachShadow", (function(EE) {
                return function(uE) {
                  const OE = EE.call(this, uE),
                    pE = QE.shadowRoot(this);
                  return pE && SX(this) && XE.addShadowRoot(pE, mE), OE
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((EE => {
              let {
                handler: mE
              } = EE;
              try {
                mE()
              } catch (mE) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(EE) {
            const mE = [];
            for (const XE of this.restoreHandlers)
              if (XE.doc === EE) try {
                XE.handler()
              } catch (EE) {} else mE.push(XE);
            this.restoreHandlers = mE
          }
        },
        uu = "skip-frame";

      function Ou(EE) {
        if ("object" != typeof EE || null === EE) return !1;
        const {
          x: mE,
          y: XE,
          width: uE,
          height: OE
        } = EE;
        return Number.isFinite(mE) && Number.isFinite(XE) && Number.isFinite(uE) && Number.isFinite(OE) && uE >= 0 && OE >= 0
      }
      for (var pu = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", lu = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), Uu = 0; 64 > Uu; Uu++) lu[pu.charCodeAt(Uu)] = Uu;
      var Du = function(EE) {
          var mE, XE = new Uint8Array(EE),
            uE = XE.length,
            OE = "";
          for (mE = 0; uE > mE; mE += 3) OE += pu[XE[mE] >> 2], OE += pu[(3 & XE[mE]) << 4 | XE[mE + 1] >> 4], OE += pu[(15 & XE[mE + 1]) << 2 | XE[mE + 2] >> 6], OE += pu[63 & XE[mE + 2]];
          return uE % 3 == 2 ? OE = OE.substring(0, OE.length - 1) + "=" : uE % 3 == 1 && (OE = OE.substring(0, OE.length - 2) + "=="), OE
        },
        qu = !1,
        Cu = new Map,
        Iu = (EE, mE, XE) => {
          if (!EE || !Mu(EE, mE) && "object" != typeof EE) return;
          const uE = function(EE, mE) {
            let XE = Cu.get(EE);
            return XE || (XE = new Map, Cu.set(EE, XE)), XE.has(mE) || XE.set(mE, []), XE.get(mE)
          }(XE, EE.constructor.name);
          let OE = uE.indexOf(EE);
          return -1 === OE && (OE = uE.length, uE.push(EE)), OE
        };

      function cu(EE, mE, XE, uE) {
        if (EE instanceof Array) return EE.map((EE => cu(EE, mE, XE, uE)));
        if (null === EE) return EE;
        if (EE instanceof Float32Array || EE instanceof Float64Array || EE instanceof Int32Array || EE instanceof Uint32Array || EE instanceof Uint8Array || EE instanceof Uint16Array || EE instanceof Int16Array || EE instanceof Int8Array || EE instanceof Uint8ClampedArray) return {
          rr_type: EE.constructor.name,
          args: [Object.values(EE)]
        };
        if (EE instanceof ArrayBuffer) return {
          rr_type: EE.constructor.name,
          base64: Du(EE)
        };
        if (EE instanceof DataView) return {
          rr_type: EE.constructor.name,
          args: [cu(EE.buffer, mE, XE, uE), EE.byteOffset, EE.byteLength]
        };
        if (EE instanceof HTMLImageElement) {
          const mE = EE.constructor.name,
            {
              src: XE
            } = EE;
          return {
            rr_type: mE,
            src: XE
          }
        }
        if (EE instanceof HTMLCanvasElement) {
          const mE = "HTMLImageElement";
          let XE;
          try {
            XE = EE.toDataURL(uE.type, uE.quality)
          } catch (EE) {
            throw function(EE) {
              "SecurityError" === (null == EE ? void 0 : EE.name) ? qu || (qu = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", EE)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", EE)
            }(EE), EE
          }
          return {
            rr_type: mE,
            src: XE
          }
        }
        return EE instanceof ImageData ? {
          rr_type: EE.constructor.name,
          args: [cu(EE.data, mE, XE, uE), EE.width, EE.height]
        } : Mu(EE, mE) || "object" == typeof EE ? {
          rr_type: EE.constructor.name,
          index: Iu(EE, mE, XE)
        } : EE
      }
      var Lu = (EE, mE, XE, uE) => EE.map((EE => cu(EE, mE, XE, uE))),
        Mu = (EE, mE) => {
          const XE = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((EE => "function" == typeof mE[EE]));
          return Boolean(XE.find((XE => EE instanceof mE[XE])))
        },
        eu = ["webgl", "webgl2"];

      function Au(EE) {
        return "nodeType" in EE
      }

      function Pu(EE, mE, XE, OE) {
        const pE = [];
        try {
          if (OE) {
            const OE = function(EE, mE, XE) {
              const OE = EE.GPUCanvasContext;
              if ((null == OE ? void 0 : OE.prototype) && "function" == typeof OE.prototype.configure) return zE(OE.prototype, "configure", (function(OE) {
                return function(pE) {
                  const lE = function(EE) {
                    const {
                      canvas: mE
                    } = EE;
                    return mE && "object" == typeof mE ? mE : null
                  }(this);
                  if (!lE || Au(lE) && JX(lE, mE, XE, !0)) return OE.call(this, pE);
                  Au(lE) && !("__context" in lE) && (lE.__context = "webgpu");
                  const UE = function(EE) {
                    const mE = EE.GPUTextureUsage;
                    return mE ? mE.COPY_SRC | mE.RENDER_ATTACHMENT : null
                  }(EE);
                  return OE.call(this, null !== UE && pE ? uE(uE({}, pE), {}, {
                    usage: "number" == typeof pE.usage ? pE.usage | UE : UE
                  }) : pE)
                }
              }))
            }(EE, mE, XE);
            OE && pE.push(OE)
          }
          const lE = zE(EE.HTMLCanvasElement.prototype, "getContext", (function(EE) {
            return function(uE) {
              const pE = function(EE) {
                return "experimental-webgl" === EE ? "webgl" : EE
              }(uE);
              for (var lE = arguments.length, UE = new Array(lE > 1 ? lE - 1 : 0), DE = 1; DE < lE; DE++) UE[DE - 1] = arguments[DE];
              if (!JX(this, mE, XE, !0) && ("__context" in this || (this.__context = pE), OE && eu.includes(pE)))
                if (UE[0] && "object" == typeof UE[0]) {
                  const EE = UE[0];
                  EE.preserveDrawingBuffer || (EE.preserveDrawingBuffer = !0)
                } else UE.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return EE.apply(this, [uE, ...UE])
            }
          }));
          pE.push(lE)
        } catch (EE) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          pE.forEach((EE => EE()))
        }
      }

      function ou(EE, mE, XE, uE, OE, pE, lE) {
        const UE = [],
          DE = Object.getOwnPropertyNames(EE);
        for (const qE of DE)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(qE)) try {
            if ("function" != typeof EE[qE]) continue;
            const DE = zE(EE, qE, (function(EE) {
              return function() {
                for (var UE = arguments.length, DE = new Array(UE), CE = 0; CE < UE; CE++) DE[CE] = arguments[CE];
                const IE = EE.apply(this, DE);
                if (Iu(IE, pE, this), this.canvas && "tagName" in this.canvas && !JX(this.canvas, uE, OE, !0)) {
                  let uE;
                  try {
                    uE = Lu(DE, pE, this, lE)
                  } catch (EE) {}
                  uE && XE(this.canvas, {
                    type: mE,
                    property: qE,
                    args: uE
                  })
                }
                return IE
              }
            }));
            UE.push(DE)
          } catch (pE) {
            const lE = LX(EE, qE, {
              set(EE) {
                this.canvas && "tagName" in this.canvas && !JX(this.canvas, uE, OE, !0) && XE(this.canvas, {
                  type: mE,
                  property: qE,
                  args: [EE],
                  setter: !0
                })
              }
            });
            UE.push(lE)
          }
        return UE
      }
      var Ju = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        Tu = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", Ju], {
          type: "text/javascript;charset=utf-8"
        });

      function yu(EE) {
        let mE;
        try {
          if (mE = Tu && (self.URL || self.webkitURL).createObjectURL(Tu), !mE) throw "";
          const XE = new Worker(mE, {
            name: null == EE ? void 0 : EE.name
          });
          return XE.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(mE)
          })), XE
        } catch (mE) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(Ju), {
            name: null == EE ? void 0 : EE.name
          })
        }
      }
      var bu = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function Hu(EE) {
        for (var mE = arguments.length, XE = new Array(mE > 1 ? mE - 1 : 0), uE = 1; uE < mE; uE++) XE[uE - 1] = arguments[uE];
        console.warn(`[replay] canvas capture: ${EE}`, ...XE)
      }
      var hu, ju, zu, Qu = class {
          onFullSnapshot() {
            var EE;
            null === (EE = this.resetFrameDedup) || void 0 === EE || EE.call(this)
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
          constructor(EE) {
            Om(this, "pendingCanvasMutations", new Map), Om(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), Om(this, "mirror", void 0), Om(this, "mutationCb", void 0), Om(this, "resetObservers", void 0), Om(this, "frozen", !1), Om(this, "locked", !1), Om(this, "rafIdTimestamp", null), Om(this, "rafIdFlush", null), Om(this, "refCount", 0), Om(this, "torndown", !1), Om(this, "resetFrameDedup", null), Om(this, "processMutation", ((EE, mE) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(EE) || this.pendingCanvasMutations.set(EE, []), this.pendingCanvasMutations.get(EE).push(mE)
            }));
            const {
              sampling: mE = "all",
              win: XE,
              blockClass: uE,
              blockSelector: OE,
              recordCanvas: pE,
              dataURLOptions: lE,
              resolutionScale: UE,
              canvasMasking: DE
            } = EE;
            this.mutationCb = EE.mutationCb, this.mirror = EE.mirror, pE && "all" === mE && this.initCanvasMutationObserver(XE, uE, OE, lE), pE && "number" == typeof mE && this.initCanvasFPSObserver(mE, XE, uE, OE, {
              dataURLOptions: lE,
              resolutionScale: UE,
              canvasMasking: DE
            })
          }
          initCanvasFPSObserver(EE, mE, XE, uE, OE) {
            var lE = this;
            if (!("OffscreenCanvas" in mE)) return void Hu("disabled because this browser does not support OffscreenCanvas");
            const UE = "number" == typeof OE.resolutionScale && Number.isFinite(OE.resolutionScale) ? Math.min(1, Math.max(.1, OE.resolutionScale)) : 1,
              DE = Pu(mE, XE, uE, !0),
              qE = new Map;
            let CE;
            try {
              CE = new yu
            } catch (EE) {
              return Hu(`disabled because the encode worker did not start. ${bu}`, EE), void DE()
            }
            let cE = !1;
            CE.onerror = EE => {
              var mE;
              cE = !0, Hu(`stopped because the encode worker failed. ${bu}`, EE), cancelAnimationFrame(AE), null === (mE = CE.terminate) || void 0 === mE || mE.call(CE), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              CE.postMessage({
                resetFrameDedup: !0
              })
            }, CE.onmessage = EE => {
              const {
                id: mE
              } = EE.data;
              if (qE.set(mE, !1), !("base64" in EE.data)) return;
              const {
                base64: XE,
                type: uE,
                displayWidth: OE,
                displayHeight: pE
              } = EE.data;
              this.mutationCb({
                id: mE,
                type: IE["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, OE, pE]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: XE
                      }],
                      type: uE
                    }]
                  }, 0, 0, OE, pE]
                }],
                displayWidth: OE,
                displayHeight: pE
              })
            };
            let LE = !1,
              ME = !1;
            const eE = 1e3 / EE;
            let AE, PE = 0;
            const oE = EE => {
              var DE;
              cE || (PE && eE > EE - PE || (PE = EE, (() => {
                const EE = [],
                  OE = mE => {
                    try {
                      mE.querySelectorAll("canvas").forEach((mE => {
                        JX(mE, XE, uE, !0) || EE.push(mE)
                      })), mE.querySelectorAll("*").forEach((EE => {
                        EE.shadowRoot && OE(EE.shadowRoot)
                      }))
                    } catch (EE) {}
                  };
                return OE(mE.document), EE
              })().forEach((DE = pE((function*(EE) {
                const mE = lE.mirror.getId(EE);
                if (-1 !== mE && !qE.get(mE) && 0 !== EE.width && 0 !== EE.height) {
                  qE.set(mE, !0);
                  try {
                    if (["webgl", "webgl2"].includes(EE.__context)) {
                      var XE, uE;
                      const OE = EE.getContext(EE.__context);
                      if (null == OE || null === (XE = OE.isContextLost) || void 0 === XE ? void 0 : XE.call(OE)) return void qE.set(mE, !1);
                      !1 === (null == OE || null === (uE = OE.getContextAttributes()) || void 0 === uE ? void 0 : uE.preserveDrawingBuffer) && OE.clear(OE.COLOR_BUFFER_BIT)
                    }
                    const pE = EE.clientWidth || EE.width,
                      lE = EE.clientHeight || EE.height,
                      DE = Math.max(1, Math.round(pE * UE)),
                      IE = Math.max(1, Math.round(lE * UE)),
                      cE = function(EE, mE, XE, uE, OE, pE) {
                        if (!EE || "function" != typeof EE.regionsFn) return;
                        let lE;
                        try {
                          lE = EE.regionsFn(mE)
                        } catch (EE) {
                          return uu
                        }
                        if (void 0 === lE) return;
                        if (!Array.isArray(lE) || !lE.every(Ou)) return uu;
                        const UE = XE / OE,
                          DE = uE / pE;
                        return lE.filter((EE => EE.width > 0 && EE.height > 0)).map((EE => {
                          const mE = Math.floor(EE.x * UE),
                            XE = Math.floor(EE.y * DE);
                          return {
                            x: mE,
                            y: XE,
                            width: Math.ceil((EE.x + EE.width) * UE) - mE,
                            height: Math.ceil((EE.y + EE.height) * DE) - XE
                          }
                        }))
                      }(OE.canvasMasking, EE, DE, IE, pE, lE);
                    if ("skip-frame" === cE) return LE || (LE = !0, Hu("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void qE.set(mE, !1);
                    const ME = yield createImageBitmap(EE, 1 > UE ? {
                      resizeWidth: DE,
                      resizeHeight: IE,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: DE,
                      resizeHeight: IE
                    });
                    CE.postMessage({
                      id: mE,
                      bitmap: ME,
                      width: DE,
                      height: IE,
                      displayWidth: pE,
                      displayHeight: lE,
                      dataURLOptions: OE.dataURLOptions,
                      maskRegions: cE
                    }, [ME])
                  } catch (EE) {
                    ME || (ME = !0, Hu("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", EE)), qE.set(mE, !1)
                  }
                }
              })), function(EE) {
                return DE.apply(this, arguments)
              }))), AE = requestAnimationFrame(oE))
            };
            AE = requestAnimationFrame(oE), this.resetObservers = () => {
              var EE;
              DE(), cancelAnimationFrame(AE), null === (EE = CE.terminate) || void 0 === EE || EE.call(CE), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(EE, mE, XE, uE) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const OE = Pu(EE, mE, XE, !1),
              pE = function(EE, mE, XE, uE, OE) {
                const pE = [],
                  lE = Object.getOwnPropertyNames(mE.CanvasRenderingContext2D.prototype);
                for (const UE of lE) try {
                  if ("function" != typeof mE.CanvasRenderingContext2D.prototype[UE]) continue;
                  const lE = zE(mE.CanvasRenderingContext2D.prototype, UE, (function(pE) {
                    return function() {
                      for (var lE = arguments.length, DE = new Array(lE), qE = 0; qE < lE; qE++) DE[qE] = arguments[qE];
                      return JX(this.canvas, XE, uE, !0) || setTimeout((() => {
                        let XE;
                        try {
                          XE = Lu(DE, mE, this, OE)
                        } catch (EE) {
                          return
                        }
                        EE(this.canvas, {
                          type: IE["2D"],
                          property: UE,
                          args: XE
                        })
                      }), 0), pE.apply(this, DE)
                    }
                  }));
                  pE.push(lE)
                } catch (OE) {
                  const lE = LX(mE.CanvasRenderingContext2D.prototype, UE, {
                    set(mE) {
                      JX(this.canvas, XE, uE, !0) || EE(this.canvas, {
                        type: IE["2D"],
                        property: UE,
                        args: [mE],
                        setter: !0
                      })
                    }
                  });
                  pE.push(lE)
                }
                return () => {
                  pE.forEach((EE => EE()))
                }
              }(this.processMutation.bind(this), EE, mE, XE, uE),
              lE = function(EE, mE, XE, uE, OE) {
                const pE = [];
                return void 0 !== mE.WebGLRenderingContext && pE.push(...ou(mE.WebGLRenderingContext.prototype, IE.WebGL, EE, XE, uE, mE, OE)), void 0 !== mE.WebGL2RenderingContext && pE.push(...ou(mE.WebGL2RenderingContext.prototype, IE.WebGL2, EE, XE, uE, mE, OE)), () => {
                  pE.forEach((EE => EE()))
                }
              }(this.processMutation.bind(this), EE, mE, XE, uE);
            this.resetObservers = () => {
              OE(), pE(), lE()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const EE = mE => {
              this.rafStamps.latestId = mE, this.rafIdTimestamp = requestAnimationFrame(EE)
            };
            this.rafIdTimestamp = requestAnimationFrame(EE)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((EE, mE) => {
              const XE = this.mirror.getId(mE);
              this.flushPendingCanvasMutationFor(mE, XE)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(EE, mE) {
            if (this.frozen || this.locked) return;
            const XE = this.pendingCanvasMutations.get(EE);
            if (!XE || -1 === mE) return;
            const uE = XE.map((EE => function(EE, mE) {
                if (null == EE) return {};
                var XE, uE, OE = function(EE, mE) {
                  if (null == EE) return {};
                  var XE = {};
                  for (var uE in EE)
                    if ({}.hasOwnProperty.call(EE, uE)) {
                      if (mE.includes(uE)) continue;
                      XE[uE] = EE[uE]
                    } return XE
                }(EE, mE);
                if (Object.getOwnPropertySymbols) {
                  var pE = Object.getOwnPropertySymbols(EE);
                  for (uE = 0; pE.length > uE; uE++) mE.includes(XE = pE[uE]) || {}.propertyIsEnumerable.call(EE, XE) && (OE[XE] = EE[XE])
                }
                return OE
              }(EE, lE))),
              {
                type: OE
              } = XE[0];
            this.mutationCb({
              id: mE,
              type: OE,
              commands: uE
            }), this.pendingCanvasMutations.delete(EE)
          }
        },
        Su = class {
          constructor(EE) {
            var mE;
            Om(this, "trackedLinkElements", new WeakSet), Om(this, "pendingDeferredSheets", new Set), Om(this, "mutationCb", void 0), Om(this, "adoptedStyleSheetCb", void 0), Om(this, "maskAllElementAttributes", void 0), Om(this, "maskAttributeFn", void 0), Om(this, "styleMirror", new zX), this.mutationCb = EE.mutationCb, this.adoptedStyleSheetCb = EE.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (mE = EE.maskAllElementAttributes) && void 0 !== mE && mE, this.maskAttributeFn = EE.maskAttributeFn
          }
          attachLinkElement(EE, mE) {
            "_cssText" in mE.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: mE.id,
                attributes: mE.attributes
              }]
            }), this.trackLinkElement(EE)
          }
          beginDeferredLinkInlining(EE, mE) {
            if (-1 === mE || !EE.isConnected) return null;
            let XE = null,
              uE = null;
            try {
              uE = EE.sheet, uE && (XE = function(EE) {
                const mE = [];
                let XE = !1,
                  uE = null;
                const OE = new Map;

                function pE(EE) {
                  const OE = mE.pop();
                  if ("group" === OE.kind) {
                    if (null === EE) {
                      for (; mE.length > 0 && "group" === mE[mE.length - 1].kind;) mE.pop();
                      return void pE(null)
                    }
                    const XE = mE[mE.length - 1];
                    return XE.parts.push(EE), void(XE.index += 1)
                  }
                  if (!OE.importRule) return XE = !0, void(uE = EE);
                  lE(mE[mE.length - 1], OE.importRule, EE)
                }

                function lE(EE, mE, XE) {
                  try {
                    let OE;
                    try {
                      OE = XE || qm(mE)
                    } catch (EE) {
                      OE = mE.cssText
                    }
                    try {
                      var uE;
                      OE && (null === (uE = mE.styleSheet) || void 0 === uE ? void 0 : uE.href) && (OE = im(OE, mE.styleSheet.href))
                    } catch (EE) {}
                    OE && EE.parts.push(OE), EE.index += 1
                  } catch (EE) {
                    pE(null)
                  }
                }

                function UE(EE) {
                  const XE = EE.rules[EE.index];
                  if ("sheet" === EE.kind && Mm(XE)) {
                    const uE = OE.get(XE);
                    return null === uE ? (EE.parts.push(XE.cssText), void(EE.index += 1)) : uE ? void mE.push({
                      kind: "sheet",
                      sheet: uE.sheet,
                      rules: uE.rules,
                      sheetHref: uE.sheetHref,
                      index: 0,
                      parts: [],
                      importRule: XE
                    }) : void lE(EE, XE, null)
                  }
                  if (function(EE, XE) {
                      try {
                        const uE = function(EE) {
                          const mE = EE;
                          if (!mE.cssRules || 0 === mE.cssRules.length) return null;
                          if (mE.media && "string" == typeof mE.media.mediaText) return `@media ${mE.media.mediaText} {`;
                          if (em(EE)) {
                            if ("number" == typeof mE.type && 1 !== mE.type) return null;
                            const XE = mE.style ? mE.style.cssText : "";
                            return `${EE.selectorText} {${XE?" "+XE:""}`
                          }
                          if ("containerName" in mE) return "string" != typeof mE.containerQuery || mE.containerName && !Am.test(mE.containerName) ? null : `@container ${mE.containerName?`${mE.containerName} `:""}${mE.containerQuery} {`;
                          if ("string" == typeof mE.conditionText) {
                            let uE = "";
                            try {
                              var XE;
                              uE = (null === (XE = EE.constructor) || void 0 === XE ? void 0 : XE.name) || ""
                            } catch (EE) {
                              return null
                            }
                            return "" === uE || "Object" === uE || "CSSSupportsRule" === uE ? `@supports ${mE.conditionText} {` : null
                          }
                          return "string" == typeof mE.name ? "keyText" in mE.cssRules[0] ? Am.test(mE.name) ? `@keyframes ${mE.name} {` : null : "" === mE.name ? "@layer {" : Pm.test(mE.name) ? `@layer ${mE.name} {` : null : null
                        }(EE);
                        if (null === uE) return !1;
                        const OE = XE.sheetHref;
                        return mE.push({
                          kind: "group",
                          rules: Array.from(EE.cssRules),
                          sheetHref: OE,
                          index: 0,
                          parts: [],
                          prelude: OE ? im(uE, OE) : uE,
                          fixColons: "sheet" === XE.kind && em(EE) && EE.selectorText.includes(":")
                        }), !0
                      } catch (EE) {
                        return !1
                      }
                    }(XE, EE)) return;
                  let uE = XE.cssText;
                  "sheet" === EE.kind && em(XE) && XE.selectorText.includes(":") && (uE = Lm(uE)), EE.parts.push(EE.sheetHref ? im(uE, EE.sheetHref) : uE), EE.index += 1
                }
                return function(EE) {
                  try {
                    const XE = EE.rules || EE.cssRules;
                    if (!XE) return !1;
                    ZE(XE);
                    let uE = EE.href;
                    !uE && EE.ownerNode && (uE = EE.ownerNode.baseURI);
                    const pE = Array.from(XE);
                    return mE.push({
                        kind: "sheet",
                        sheet: EE,
                        rules: pE,
                        sheetHref: uE,
                        index: 0,
                        parts: [],
                        importRule: null
                      }),
                      function(EE, mE) {
                        const XE = [{
                          sheet: mE,
                          rules: EE,
                          index: 0
                        }];
                        for (; XE.length > 0;) {
                          const mE = XE[XE.length - 1];
                          if (mE.index >= mE.rules.length) {
                            XE.pop();
                            continue
                          }
                          const uE = mE.rules[mE.index];
                          if (mE.index += 1, !Mm(uE) || OE.has(uE)) continue;
                          let pE = null;
                          try {
                            pE = uE.styleSheet
                          } catch (EE) {
                            OE.set(uE, null);
                            continue
                          }
                          if (pE && !XE.some((EE => EE.sheet === pE))) try {
                            const EE = pE.rules || pE.cssRules;
                            if (!EE) continue;
                            ZE(EE);
                            let mE = pE.href;
                            !mE && pE.ownerNode && (mE = pE.ownerNode.baseURI);
                            const lE = Array.from(EE);
                            OE.set(uE, {
                              sheet: pE,
                              rules: lE,
                              sheetHref: mE
                            }), XE.push({
                              sheet: pE,
                              rules: lE,
                              index: 0
                            })
                          } catch (EE) {}
                        }
                      }(pE, EE), !0
                  } catch (EE) {
                    return !1
                  }
                }(EE) || (XE = !0), {
                  advance(EE) {
                    if (XE) return !0;
                    const OE = SE();
                    let lE = EE > 0 ? EE : 1;
                    try {
                      for (; !XE && lE > 0;) {
                        const XE = mE[mE.length - 1];
                        if (XE.index >= XE.rules.length) {
                          let mE = null;
                          try {
                            if ("group" === XE.kind) {
                              const EE = XE.prelude + XE.parts.join("") + "}";
                              mE = XE.fixColons ? Lm(EE) : EE
                            } else mE = Dm(XE.parts.join(""))
                          } catch (EE) {}
                          pE(mE)
                        } else {
                          lE -= 1;
                          try {
                            UE(XE)
                          } catch (EE) {
                            pE(null)
                          }
                        }
                      }
                    } catch (EE) {
                      XE = !0, uE = null
                    } finally {
                      aE(SE() - OE)
                    }
                    return XE
                  },
                  text: () => XE ? uE : null,
                  remainingRules() {
                    if (XE) return 0;
                    let EE = 0;
                    for (const XE of mE) EE += XE.rules.length - XE.index;
                    return EE
                  }
                }
              }(uE))
            } catch (EE) {}
            if (!XE || !uE) return mm(), null;
            const OE = XE;
            let pE = !1;
            const lE = {
              sheet: uE,
              invalidate() {
                pE = !0
              }
            };
            this.pendingDeferredSheets.add(lE);
            let UE = !1;
            return {
              advance: XE => {
                if (UE) return !0;
                const DE = SE(),
                  qE = BE();
                let CE = !0;
                try {
                  if (pE) return UE = !0, mm(), !0;
                  if (!OE.advance(XE)) return CE = !1, !1;
                  UE = !0;
                  const lE = OE.text();
                  if (!EE.isConnected) return !0;
                  let DE = null;
                  try {
                    DE = EE.sheet
                  } catch (EE) {}
                  return DE !== uE ? (mm(), !0) : lE ? (this.emitCssTextMutation(EE, mE, lE), !0) : (mm(), !0)
                } finally {
                  CE && this.pendingDeferredSheets.delete(lE), fE(IE = SE() - DE, null != (cE = qE) ? cE : iE) || (VE.totalMs += IE, IE > VE.slowestSliceMs && (VE.slowestSliceMs = IE))
                }
                var IE, cE
              },
              remainingRules: () => OE.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(lE)
              }
            }
          }
          onCssomSheetMutation(EE) {
            if (EE && 0 !== this.pendingDeferredSheets.size)
              for (const mE of this.pendingDeferredSheets) mE.sheet === EE && (this.pendingDeferredSheets.delete(mE), mE.invalidate())
          }
          inlineDeferredLinkElement(EE, mE) {
            var XE;
            null === (XE = this.beginDeferredLinkInlining(EE, mE)) || void 0 === XE || XE.advance(1 / 0)
          }
          emitCssTextMutation(EE, mE, XE) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: mE,
                attributes: {
                  _cssText: bm({
                    element: EE,
                    name: "_cssText",
                    value: XE,
                    maskAllElementAttributes: this.maskAllElementAttributes,
                    maskAttributeFn: this.maskAttributeFn
                  })
                }
              }]
            })
          }
          trackLinkElement(EE) {
            this.trackedLinkElements.has(EE) || (this.trackedLinkElements.add(EE), this.trackStylesheetInLinkElement(EE))
          }
          adoptStyleSheets(EE, mE) {
            if (0 === EE.length) return;
            const XE = {
                id: mE,
                styleIds: []
              },
              uE = [];
            for (const OE of EE) {
              let EE;
              if (this.styleMirror.has(OE)) EE = this.styleMirror.getId(OE);
              else {
                const mE = this.styleMirror.add(OE);
                EE = mE;
                const XE = SE();
                try {
                  dE((() => {
                    try {
                      const EE = OE.rules || OE.cssRules;
                      EE && ZE(EE)
                    } catch (EE) {}
                    uE.push({
                      styleId: mE,
                      rules: Array.from(OE.rules || CSSRule, ((EE, mE) => ({
                        rule: cm(EE, OE.href),
                        index: mE
                      })))
                    })
                  }))
                } finally {
                  aE(SE() - XE)
                }
              }
              XE.styleIds.push(EE)
            }
            uE.length > 0 && (XE.styles = uE), this.adoptedStyleSheetCb(XE)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), am.forEach((EE => EE.abort())), am.clear()
          }
          trackStylesheetInLinkElement(EE) {}
        },
        iu = class {
          constructor() {
            Om(this, "nodeMap", new WeakMap), Om(this, "active", !1)
          }
          inOtherBuffer(EE, mE) {
            const XE = this.nodeMap.get(EE);
            return XE && Array.from(XE).some((EE => EE !== mE))
          }
          add(EE, mE) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(EE, (this.nodeMap.get(EE) || new Set).add(mE))
          }
          destroy() {}
        },
        su = !1;
      try {
        if (2 !== Array.from([1], (EE => 2 * EE))[0]) {
          var Ru;
          const EE = document.createElement("iframe");
          document.body.appendChild(EE), Array.from = (null === (Ru = EE.contentWindow) || void 0 === Ru ? void 0 : Ru.Array.from) || Array.from, document.body.removeChild(EE)
        }
      } catch (EE) {
        console.debug("Unable to override Array.from", EE)
      }
      var Bu = new om,
        fu = new Set([DE.Mutation, DE.MediaInteraction, DE.StyleSheetRule, DE.CanvasMutation, DE.Font, DE.Log, DE.StyleDeclaration, DE.AdoptedStyleSheet]);

      function Ku(EE) {
        const mE = window;
        if ("function" == typeof mE.requestIdleCallback) {
          const XE = mE.requestIdleCallback(EE, {
            timeout: 2e3
          });
          return {
            cancel() {
              var EE;
              return null === (EE = mE.cancelIdleCallback) || void 0 === EE ? void 0 : EE.call(mE, XE)
            }
          }
        }
        const XE = setTimeout(EE, 250);
        return {
          cancel: () => clearTimeout(XE)
        }
      }

      function gu() {
        let EE, mE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          XE = !1,
          OE = !1;
        const {
          emit: pE,
          checkoutEveryNms: lE,
          checkoutEveryNth: qE,
          blockClass: CE = "rr-block",
          blockSelector: IE = null,
          ignoreClass: cE = "rr-ignore",
          ignoreSelector: LE = null,
          maskTextClass: ME = "rr-mask",
          maskTextSelector: eE = null,
          inlineStylesheet: AE = !0,
          inlineStylesheetBudgetRules: PE,
          maskAllInputs: oE,
          maskInputOptions: JE,
          slimDOMOptions: TE,
          maskInputFn: yE,
          maskTextFn: bE,
          maskAllElementAttributes: HE = !1,
          maskAttributeFn: hE,
          hooks: jE,
          packFn: zE,
          sampling: SE = {},
          dataURLOptions: iE = {},
          canvasResolutionScale: sE,
          canvasMasking: BE,
          mousemoveWait: fE,
          recordDOM: KE = !0,
          recordCanvas: gE = !1,
          recordCrossOriginIframes: WE = !1,
          recordAfter: xE = ("DOMContentLoaded" === mE.recordAfter ? mE.recordAfter : "load"),
          userTriggeredOnInput: NE = !1,
          collectFonts: FE = !1,
          inlineImages: wE = !1,
          plugins: GE,
          keepIframeSrcFn: vE = () => !1,
          ignoreCSSAttributes: nE = new Set([]),
          attributeFilter: VE,
          errorHandler: rE
        } = mE;
        ! function(EE) {
          sX = EE
        }(rE);
        const ZE = uE({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, iE),
          dE = !WE || window.parent === window;
        let aE = !1;
        if (!dE) try {
          window.parent.document && (aE = !1)
        } catch (mE) {
          aE = !0
        }
        if (dE && !pE) throw new Error("emit function is required");
        if (!dE && !aE) return () => {};
        void 0 !== fE && void 0 === SE.mousemove && (SE.mousemove = fE), Bu.reset();
        const tE = !0 === oE ? {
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
          } : void 0 !== JE ? JE : {
            password: !0
          },
          mm = OX(void 0 !== TE && TE);
        let um;
        ! function() {
          let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in EE && !EE.NodeList.prototype.forEach && (EE.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in EE && !EE.DOMTokenList.prototype.forEach && (EE.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let Om = 0;
        const pm = new Map;
        let lm, Um;
        const Dm = EE => {
          for (const mE of GE || []) mE.eventProcessor && (EE = mE.eventProcessor(EE));
          return zE && !aE && (EE = zE(EE)), EE
        };
        hu = (EE, mE) => {
          var XE;
          const uE = EE;
          if (uE.timestamp = MX(), !(null === (XE = NX[0]) || void 0 === XE ? void 0 : XE.isFrozen()) || uE.type === UE.FullSnapshot || uE.type === UE.IncrementalSnapshot && fu.has(uE.data.source) || NX.forEach((EE => EE.unfreeze())), dE) null == pE || pE(Dm(uE), mE);
          else if (aE) {
            const EE = {
              type: "rrweb",
              event: Dm(uE),
              origin: window.location.origin,
              isCheckout: mE
            };
            window.parent.postMessage(EE, "*")
          }
          if (uE.type === UE.FullSnapshot) um = uE, Om = 0;
          else if (uE.type === UE.IncrementalSnapshot) {
            if (uE.data.source === DE.Mutation && uE.data.isAttachIframe) return;
            Om++, (qE && Om >= qE || lE && uE.timestamp - um.timestamp > lE) && ju(!0)
          }
        };
        const qm = EE => {
            if (EE.removes && EE.removes.length > 0) {
              const mE = EE.adds.length > 0 ? new Set(EE.adds.map((EE => EE.node.id))) : null,
                XE = new Set;
              if (EE.adds.length > 0)
                for (const uE of EE.adds) {
                  const EE = Bu.Qv(uE.node.id);
                  EE && "IFRAME" === EE.nodeName && XE.add(EE)
                }
              EE.removes.forEach((EE => {
                let {
                  id: uE
                } = EE;
                if (mE && mE.has(uE)) return;
                const OE = Lm.getIframeElementById(uE);
                OE && XE.has(OE) ? Lm.forgetIframeId(uE) : (null == lm || lm(uE), Lm.removeIframeById(uE))
              })), null == Um || Um(), Lm.cleanupDetachedIframes()
            }
            hu({
              type: UE.IncrementalSnapshot,
              data: uE({
                source: DE.Mutation
              }, EE)
            })
          },
          Cm = EE => hu({
            type: UE.IncrementalSnapshot,
            data: uE({
              source: DE.Scroll
            }, EE)
          }),
          Im = EE => hu({
            type: UE.IncrementalSnapshot,
            data: uE({
              source: DE.CanvasMutation
            }, EE)
          }),
          cm = new Su({
            mutationCb: qm,
            adoptedStyleSheetCb: EE => hu({
              type: UE.IncrementalSnapshot,
              data: uE({
                source: DE.AdoptedStyleSheet
              }, EE)
            }),
            maskAllElementAttributes: HE,
            maskAttributeFn: hE
          }),
          Lm = new mu({
            mirror: Bu,
            mutationCb: qm,
            stylesheetManager: cm,
            recordCrossOriginIframes: WE,
            wrappedEmit: hu
          });
        for (const uE of GE || []) uE.getMirror && uE.getMirror({
          nodeMirror: Bu,
          crossOriginIframeMirror: Lm.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: Lm.crossOriginIframeStyleMirror
        });
        const Mm = new iu,
          em = null == BE ? void 0 : BE.configured;
        zu = new Qu({
          recordCanvas: gE,
          mutationCb: Im,
          win: window,
          blockClass: CE,
          blockSelector: IE,
          mirror: Bu,
          sampling: SE.canvas,
          dataURLOptions: ZE,
          resolutionScale: sE,
          canvasMasking: BE
        });
        const Am = new Xu({
          mutationCb: qm,
          scrollCb: Cm,
          bypassOptions: {
            blockClass: CE,
            blockSelector: IE,
            maskTextClass: ME,
            maskTextSelector: eE,
            inlineStylesheet: AE,
            maskInputOptions: tE,
            dataURLOptions: ZE,
            maskTextFn: bE,
            maskInputFn: yE,
            maskAllElementAttributes: HE,
            maskAttributeFn: hE,
            recordCanvas: gE,
            canvasMaskingConfigured: em,
            inlineImages: wE,
            sampling: SE,
            slimDOMOptions: mm,
            iframeManager: Lm,
            stylesheetManager: cm,
            canvasManager: zu,
            keepIframeSrcFn: vE,
            processedNodeManager: Mm,
            attributeFilter: VE
          },
          mirror: Bu
        });
        ju = function() {
          let mE = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (KE) {
            YE(PE);
            try {
              if (hu({
                  type: UE.Meta,
                  data: {
                    href: window.location.href,
                    width: PX(),
                    height: AX()
                  }
                }, mE), XE) return;
              null == EE || EE.cancel(), EE = void 0, cm.reset(), Am.init(), NX.forEach((EE => EE.lock()));
              let uE = null,
                OE = [];
              try {
                uE = function(EE, mE) {
                  const {
                    mirror: XE = new om,
                    blockClass: uE = "rr-block",
                    blockSelector: OE = null,
                    maskTextClass: pE = "rr-mask",
                    maskTextSelector: lE = null,
                    inlineStylesheet: UE = !0,
                    inlineImages: DE = !1,
                    recordCanvas: qE = !1,
                    canvasMaskingConfigured: CE,
                    maskAllInputs: IE = !1,
                    maskTextFn: cE,
                    maskInputFn: LE,
                    maskAllElementAttributes: ME = !1,
                    maskAttributeFn: eE,
                    slimDOM: AE = !1,
                    dataURLOptions: PE,
                    preserveWhiteSpace: oE,
                    onSerialize: JE,
                    onIframeLoad: TE,
                    iframeLoadTimeout: yE,
                    onIframeListenerRegistered: bE,
                    onStylesheetLoad: HE,
                    stylesheetLoadTimeout: hE,
                    keepIframeSrcFn: jE = () => !1,
                    maxDepth: zE,
                    inlineStylesheetBudgetRules: QE
                  } = mE || {}, SE = !0 === IE ? {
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
                  } : !1 === IE ? {
                    password: !0
                  } : IE, iE = OX(AE);
                  YE(QE);
                  try {
                    return uX(EE, {
                      doc: EE,
                      mirror: XE,
                      blockClass: uE,
                      blockSelector: OE,
                      maskTextClass: pE,
                      maskTextSelector: lE,
                      skipChild: !1,
                      inlineStylesheet: UE,
                      maskInputOptions: SE,
                      maskTextFn: cE,
                      maskInputFn: LE,
                      maskAllElementAttributes: ME,
                      maskAttributeFn: eE,
                      slimDOMOptions: iE,
                      dataURLOptions: PE,
                      inlineImages: DE,
                      recordCanvas: qE,
                      canvasMaskingConfigured: CE,
                      preserveWhiteSpace: oE,
                      onSerialize: JE,
                      onIframeLoad: TE,
                      iframeLoadTimeout: yE,
                      onIframeListenerRegistered: bE,
                      onStylesheetLoad: HE,
                      stylesheetLoadTimeout: hE,
                      keepIframeSrcFn: jE,
                      newlyAddedElement: !1,
                      maxDepth: zE
                    })
                  } finally {
                    kE()
                  }
                }(document, {
                  mirror: Bu,
                  blockClass: CE,
                  blockSelector: IE,
                  maskTextClass: ME,
                  maskTextSelector: eE,
                  inlineStylesheet: AE,
                  maskAllInputs: tE,
                  inlineStylesheetBudgetRules: PE,
                  maskTextFn: bE,
                  maskInputFn: yE,
                  maskAllElementAttributes: HE,
                  maskAttributeFn: hE,
                  slimDOM: mm,
                  dataURLOptions: ZE,
                  recordCanvas: gE,
                  canvasMaskingConfigured: em,
                  inlineImages: wE,
                  onSerialize(EE) {
                    HX(EE, Bu) && Lm.addIframe(EE), hX(EE, Bu) && cm.trackLinkElement(EE), jX(EE) && Am.addShadowRoot(QE.shadowRoot(EE), document)
                  },
                  onIframeLoad(EE, mE) {
                    Lm.attachIframe(EE, mE), Am.observeAttachShadow(EE)
                  },
                  onIframeListenerRegistered(EE, mE) {
                    Lm.registerLoadListenerDisposer(EE, mE)
                  },
                  onStylesheetLoad(EE, mE) {
                    cm.attachLinkElement(EE, mE)
                  },
                  keepIframeSrcFn: vE
                })
              } finally {
                OE = Em()
              }
              if (XE) return;
              if (!uE) return console.warn("Failed to snapshot the document");
              if (hu({
                  type: UE.FullSnapshot,
                  data: {
                    node: uE,
                    initialOffset: eX(window)
                  }
                }, mE), XE) return;
              if (NX.forEach((EE => EE.unlock())), zu.onFullSnapshot(), OE.length) {
                const mE = function(EE, mE, XE) {
                  let uE = !1,
                    OE = null,
                    pE = 0,
                    lE = null;
                  const UE = () => null !== lE || EE.length > pE,
                    DE = () => {
                      const XE = EE[pE];
                      EE[pE] = null, pE += 1, XE && DX((() => {
                        lE = mE.beginDeferredLinkInlining(XE, Bu.getId(XE))
                      }))
                    },
                    qE = () => {
                      if (!lE) return;
                      const EE = lE;
                      let mE = !0;
                      DX((() => {
                        mE = EE.advance(200)
                      })), mE && (lE = null)
                    },
                    CE = EE => {
                      if (OE = null, uE) return;
                      let mE = 0;
                      do {
                        try {
                          lE || DE(), qE()
                        } catch (EE) {
                          null == lE || lE.discard(), lE = null, Xm(1)
                        }
                        mE += 1
                      } while (!uE && UE() && (EE ? !EE.didTimeout && EE.timeRemaining() > 5 : 10 > mE));
                      uE || (UE() ? OE = Ku(CE) : XE())
                    };
                  return OE = Ku(CE), {
                    cancel() {
                      uE = !0, null == lE || lE.discard(), lE = null, null == OE || OE.cancel(), OE = null
                    },
                    flush() {
                      if (uE) return;
                      uE = !0, null == OE || OE.cancel(), OE = null;
                      let mE = 0,
                        CE = 0;
                      for (; UE() && 50 > mE;) {
                        lE || DE();
                        const XE = lE;
                        if (XE)
                          if (Math.floor(XE.remainingRules() / 200) + 1 > 50 - mE) XE.discard(), lE = null, CE += 1;
                          else {
                            try {
                              qE()
                            } catch (EE) {
                              null == lE || lE.discard(), lE = null, CE += 1
                            }
                            mE += 1
                          }
                      }
                      if (UE() || CE > 0) {
                        let mE = CE + (null !== lE ? 1 : 0);
                        for (let XE = pE; EE.length > XE; XE++) null !== EE[XE] && (mE += 1);
                        Xm(mE), null == lE || lE.discard(), lE = null
                      }
                      XE()
                    }
                  }
                }(OE, cm, (() => {
                  EE === mE && (EE = void 0)
                }));
                EE = mE
              }
              WE && Lm.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && cm.adoptStyleSheets(document.adoptedStyleSheets, Bu.getId(document))
            } finally {
              kE()
            }
          }
        };
        try {
          const mE = [];
          mE.push(lX("pagehide", (() => {
            try {
              null == EE || EE.flush()
            } catch (mE) {}
            EE = void 0
          }), window));
          for (const EE of ["visibilitychange", "freeze", "resume"]) mE.push(lX(EE, RE, document));
          lm = EE => {
            const XE = pm.get(EE);
            XE && (XE.forEach((EE => {
              DX(EE);
              const XE = mE.indexOf(EE); - 1 !== XE && mE.splice(XE, 1)
            })), pm.delete(EE))
          }, Um = () => {
            for (const [mE] of pm) {
              const XE = Bu.Qv(mE);
              if (XE) try {
                XE.contentDocument && XE.contentDocument.defaultView || null == lm || lm(mE)
              } catch (EE) {
                null == lm || lm(mE)
              } else null == lm || lm(mE)
            }
          };
          const pE = EE => {
            var mE;
            return xX(dX)({
              mutationCb: qm,
              mousemoveCb: (EE, mE) => hu({
                type: UE.IncrementalSnapshot,
                data: {
                  source: mE,
                  positions: EE
                }
              }),
              mouseInteractionCb: EE => hu({
                type: UE.IncrementalSnapshot,
                data: uE({
                  source: DE.MouseInteraction
                }, EE)
              }),
              scrollCb: Cm,
              viewportResizeCb: EE => hu({
                type: UE.IncrementalSnapshot,
                data: uE({
                  source: DE.ViewportResize
                }, EE)
              }),
              inputCb: EE => hu({
                type: UE.IncrementalSnapshot,
                data: uE({
                  source: DE.Input
                }, EE)
              }),
              mediaInteractionCb: EE => hu({
                type: UE.IncrementalSnapshot,
                data: uE({
                  source: DE.MediaInteraction
                }, EE)
              }),
              styleSheetRuleCb: EE => hu({
                type: UE.IncrementalSnapshot,
                data: uE({
                  source: DE.StyleSheetRule
                }, EE)
              }),
              styleDeclarationCb: EE => hu({
                type: UE.IncrementalSnapshot,
                data: uE({
                  source: DE.StyleDeclaration
                }, EE)
              }),
              canvasMutationCb: Im,
              fontCb: EE => hu({
                type: UE.IncrementalSnapshot,
                data: uE({
                  source: DE.Font
                }, EE)
              }),
              selectionCb(EE) {
                hu({
                  type: UE.IncrementalSnapshot,
                  data: uE({
                    source: DE.Selection
                  }, EE)
                })
              },
              customElementCb(EE) {
                hu({
                  type: UE.IncrementalSnapshot,
                  data: uE({
                    source: DE.CustomElement
                  }, EE)
                })
              },
              blockClass: CE,
              ignoreClass: cE,
              ignoreSelector: LE,
              maskTextClass: ME,
              maskTextSelector: eE,
              maskInputOptions: tE,
              inlineStylesheet: AE,
              sampling: SE,
              recordDOM: KE,
              recordCanvas: gE,
              canvasMaskingConfigured: em,
              inlineImages: wE,
              userTriggeredOnInput: NE,
              collectFonts: FE,
              doc: EE,
              maskInputFn: yE,
              maskTextFn: bE,
              maskAllElementAttributes: HE,
              maskAttributeFn: hE,
              keepIframeSrcFn: vE,
              blockSelector: IE,
              slimDOMOptions: mm,
              dataURLOptions: ZE,
              mirror: Bu,
              iframeManager: Lm,
              stylesheetManager: cm,
              shadowDomManager: Am,
              processedNodeManager: Mm,
              canvasManager: zu,
              ignoreCSSAttributes: nE,
              attributeFilter: VE,
              plugins: (null == GE || null === (mE = GE.filter((EE => EE.observer))) || void 0 === mE ? void 0 : mE.map((EE => ({
                name: EE.name,
                observer: EE.observer,
                options: EE.options,
                callback: mE => hu({
                  type: UE.Plugin,
                  data: {
                    plugin: EE.name,
                    payload: mE
                  }
                })
              })))) || []
            }, jE)
          };
          Lm.addLoadListener((EE => {
            try {
              const XE = Bu.getId(EE),
                uE = pE(EE.contentDocument);
              if ("function" == typeof uE && (mE.push(uE), -1 !== XE)) {
                let EE = pm.get(XE);
                EE || (EE = new Set, pm.set(XE, EE)), EE.add(uE)
              }
            } catch (mE) {
              console.warn(mE)
            }
          })), Lm.addPageHideListener((EE => {
            const mE = Bu.getId(EE);
            null == lm || lm(mE), vX(EE)
          }));
          let lE = -1;
          const qE = EE => hu({
              type: UE.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: EE
              }
            }),
            PE = () => {
              var EE, mE, XE, uE;
              const OE = document,
                pE = null !== (EE = null !== (mE = null !== (XE = null !== (uE = OE.fullscreenElement) && void 0 !== uE ? uE : OE.webkitFullscreenElement) && void 0 !== XE ? XE : OE.mozFullScreenElement) && void 0 !== mE ? mE : OE.msFullscreenElement) && void 0 !== EE ? EE : null,
                UE = pE ? Bu.getId(pE) : -1;
              UE !== lE && (-1 !== lE && qE({
                id: lE,
                enter: !1
              }), lE = UE, -1 !== UE && qE({
                id: UE,
                enter: !0
              }))
            },
            oE = () => {
              if (XE || OE) return;
              if (OE = !0, ju(), XE) return;
              const EE = pE(document);
              XE ? "function" == typeof EE && qX([EE]) : ("function" == typeof EE && mE.push(EE), mE.push(lX("fullscreenchange", PE)), mE.push(lX("webkitfullscreenchange", PE)), mE.push(lX("mozfullscreenchange", PE)), mE.push(lX("MSFullscreenChange", PE)), su = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? oE() : (mE.push(lX("DOMContentLoaded", (() => {
            hu({
              type: UE.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === xE && setTimeout(oE, 0)
          }))), mE.push(lX("load", (() => {
            hu({
              type: UE.Load,
              data: {}
            }), "load" === xE && oE()
          }), window))), () => {
            XE = !0;
            try {
              null == EE || EE.flush()
            } catch (mE) {}
            EE = void 0, qX(mE), Mm.destroy(), Lm.removeLoadListener(), Lm.destroy(), pm.clear(), Am.reset(), Bu.reset(), su = !1, sX = void 0
          }
        } catch (mE) {
          console.warn(mE)
        }
      }
      gu.addCustomEvent = (EE, mE) => {
        if (!su) throw new Error("please add custom event after start recording");
        hu({
          type: UE.Custom,
          data: {
            tag: EE,
            payload: mE
          }
        })
      }, gu.freezePage = () => {
        NX.forEach((EE => EE.freeze()))
      }, gu.takeFullSnapshot = EE => {
        if (!su) throw new Error("please take full snapshot after start recording");
        ju(EE)
      }, gu.isRecording = () => su, gu.mirror = Bu, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var Wu = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${Wu.source}`, "i"), new RegExp(Wu.source, "gi"), "0".repeat(32), "0".repeat(16);
      var xu = Object.create(null);

      function Nu(EE) {
        return Nu = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(EE) {
          return typeof EE
        } : function(EE) {
          return EE && "function" == typeof Symbol && EE.constructor === Symbol && EE !== Symbol.prototype ? "symbol" : typeof EE
        }, Nu(EE)
      }

      function Fu(EE, mE, XE) {
        return (mE = function(EE) {
          var mE = function(EE) {
            if ("object" != Nu(EE) || !EE) return EE;
            var mE = EE[Symbol.toPrimitive];
            if (void 0 !== mE) {
              var XE = mE.call(EE, "string");
              if ("object" != Nu(XE)) return XE;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(EE)
          }(EE);
          return "symbol" == Nu(mE) ? mE : mE + ""
        }(mE)) in EE ? Object.defineProperty(EE, mE, {
          value: XE,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : EE[mE] = XE, EE
      }
      xu.Node = Object.create(null), xu.ShadowRoot = Object.create(null), xu.MutationObserver = Object.create(null), xu.Element = Object.create(null);
      var wu = class {
          constructor(EE) {
            Fu(this, "fileName", void 0), Fu(this, "functionName", void 0), Fu(this, "lineNumber", void 0), Fu(this, "columnNumber", void 0), this.fileName = EE.fileName || "", this.functionName = EE.functionName || "", this.lineNumber = EE.lineNumber, this.columnNumber = EE.columnNumber
          }
          toString() {
            const EE = this.lineNumber || "",
              mE = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${EE}:${mE})` : `${this.fileName}:${EE}:${mE}`
          }
        },
        Gu = /(^|@)\S+:\d+/,
        vu = /^\s*at .*(\S+:\d+|\(native\))/m,
        nu = /^(eval@)?(\[native code])?$/,
        Vu = {
          parse(EE) {
            return EE ? void 0 !== EE.stacktrace || void 0 !== EE["opera#sourceloc"] ? this.parseOpera(EE) : EE.stack && EE.stack.match(vu) ? this.parseV8OrIE(EE) : EE.stack ? this.parseFFOrSafari(EE) : [] : []
          },
          extractLocation(EE) {
            if (-1 === EE.indexOf(":")) return [EE];
            const mE = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(EE.replace(/[()]/g, ""));
            if (!mE) throw new Error(`Cannot parse given url: ${EE}`);
            return [mE[1], mE[2] || void 0, mE[3] || void 0]
          },
          parseV8OrIE(EE) {
            return EE.stack.split("\n").filter((function(EE) {
              return !!EE.match(vu)
            }), this).map((function(EE) {
              EE.indexOf("(eval ") > -1 && (EE = EE.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let mE = EE.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const XE = mE.match(/ (\((.+):(\d+):(\d+)\)$)/);
              mE = XE ? mE.replace(XE[0], "") : mE;
              const uE = mE.split(/\s+/).slice(1),
                OE = this.extractLocation(XE ? XE[1] : uE.pop());
              return new wu({
                functionName: uE.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(OE[0]) > -1 ? void 0 : OE[0],
                lineNumber: OE[1],
                columnNumber: OE[2]
              })
            }), this)
          },
          parseFFOrSafari(EE) {
            return EE.stack.split("\n").filter((function(EE) {
              return !EE.match(nu)
            }), this).map((function(EE) {
              if (EE.indexOf(" > eval") > -1 && (EE = EE.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === EE.indexOf("@") && -1 === EE.indexOf(":")) return new wu({
                functionName: EE
              });
              {
                const mE = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  XE = EE.match(mE),
                  uE = XE && XE[1] ? XE[1] : void 0,
                  OE = this.extractLocation(EE.replace(mE, ""));
                return new wu({
                  functionName: uE,
                  fileName: OE[0],
                  lineNumber: OE[1],
                  columnNumber: OE[2]
                })
              }
            }), this)
          },
          parseOpera(EE) {
            return !EE.stacktrace || EE.message.indexOf("\n") > -1 && EE.message.split("\n").length > EE.stacktrace.split("\n").length ? this.parseOpera9(EE) : EE.stack ? this.parseOpera11(EE) : this.parseOpera10(EE)
          },
          parseOpera9(EE) {
            const mE = /Line (\d+).*script (?:in )?(\S+)/i,
              XE = EE.message.split("\n"),
              uE = [];
            for (let OE = 2, pE = XE.length; pE > OE; OE += 2) {
              const EE = mE.exec(XE[OE]);
              EE && uE.push(new wu({
                fileName: EE[2],
                lineNumber: parseFloat(EE[1])
              }))
            }
            return uE
          },
          parseOpera10(EE) {
            const mE = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              XE = EE.stacktrace.split("\n"),
              uE = [];
            for (let OE = 0, pE = XE.length; pE > OE; OE += 2) {
              const EE = mE.exec(XE[OE]);
              EE && uE.push(new wu({
                functionName: EE[3] || void 0,
                fileName: EE[2],
                lineNumber: parseFloat(EE[1])
              }))
            }
            return uE
          },
          parseOpera11(EE) {
            return EE.stack.split("\n").filter((function(EE) {
              return !!EE.match(Gu) && !EE.match(/^Error created at/)
            }), this).map((function(EE) {
              const mE = EE.split("@"),
                XE = this.extractLocation(mE.pop());
              return new wu({
                functionName: (mE.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: XE[0],
                lineNumber: XE[1],
                columnNumber: XE[2]
              })
            }), this)
          }
        };

      function Yu(EE) {
        if (!EE || !EE.outerHTML) return "";
        let mE = "";
        for (; EE.parentElement;) {
          let XE = EE.localName;
          if (!XE) break;
          XE = XE.toLowerCase();
          const uE = EE.parentElement,
            OE = [];
          if (uE.children && uE.children.length > 0)
            for (let EE = 0; uE.children.length > EE; EE++) {
              const mE = uE.children[EE];
              mE.localName && mE.localName.toLowerCase && mE.localName.toLowerCase() === XE && OE.push(mE)
            }
          OE.length > 1 && (XE += `:eq(${OE.indexOf(EE)})`), mE = XE + (mE ? ">" + mE : ""), EE = uE
        }
        return mE
      }

      function ku(EE) {
        return Array.isArray(EE)
      }

      function ru(EE) {
        return "object" == typeof EE && null !== EE && !ku(EE)
      }

      function Zu(EE, mE) {
        if (0 === mE) return !0;
        const XE = Object.keys(EE);
        for (const uE of XE)
          if (ru(EE[uE]) && Zu(EE[uE], mE - 1)) return !0;
        return !1
      }

      function du(EE, mE) {
        const XE = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(XE, mE);
        const uE = [],
          OE = [];
        return JSON.stringify(EE, (function(EE, mE) {
          if (uE.length > 0) {
            const XE = uE.indexOf(this);
            ~XE ? uE.splice(XE + 1) : uE.push(this), ~XE ? OE.splice(XE, 1 / 0, EE) : OE.push(EE), ~uE.indexOf(mE) && (mE = uE[0] === mE ? "[Circular ~]" : "[Circular ~." + OE.slice(0, uE.indexOf(mE)).join(".") + "]")
          } else uE.push(mE);
          if (null === mE) return mE;
          if (void 0 === mE) return "undefined";
          if (ru(pE = mE) && Object.keys(pE).length > XE.numOfKeysLimit || "function" == typeof pE || ru(pE) && Zu(pE, XE.depthOfLimit)) return function(EE) {
            let mE = EE.toString();
            return XE.stringLengthLimit && mE.length > XE.stringLengthLimit && (mE = `${mE.slice(0,XE.stringLengthLimit)}...`), mE
          }(mE);
          var pE;
          if ("bigint" == typeof mE) return mE.toString() + "n";
          if (mE instanceof Event) {
            const EE = {};
            for (const XE in mE) {
              const uE = mE[XE];
              EE[XE] = ku(uE) ? Yu(uE.length ? uE[0] : null) : uE
            }
            return EE
          }
          return mE instanceof Node ? mE instanceof HTMLElement ? mE ? mE.outerHTML : "" : mE.nodeName : mE instanceof Error ? mE.stack ? mE.stack + "\nEnd of stack for Error object" : mE.name + ": " + mE.message : mE
        }))
      }
      var au = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function tu(EE, mE, XE) {
        const uE = XE ? Object.assign({}, au, XE) : au,
          OE = uE.logger;
        if (!OE) return () => {};
        let pE;
        pE = "string" == typeof OE ? mE[OE] : OE;
        let lE = 0,
          UE = !1,
          DE = !0;
        const qE = [];
        if (uE.level.includes("error")) {
          const XE = mE => {
            const XE = mE.message;
            EE({
              level: "error",
              trace: Vu.parse(mE.error).map((EE => EE.toString())),
              payload: [du(XE, uE.stringifyOptions)]
            })
          };
          mE.addEventListener("error", XE), qE.push((() => {
            mE.removeEventListener("error", XE)
          }));
          const OE = mE => {
            let XE, OE;
            mE.reason instanceof Error ? (XE = mE.reason, OE = [du(`Uncaught (in promise) ${XE.name}: ${XE.message}`, uE.stringifyOptions)]) : (XE = new Error, OE = [du("Uncaught (in promise)", uE.stringifyOptions), du(mE.reason, uE.stringifyOptions)]), EE({
              level: "error",
              trace: Vu.parse(XE).map((EE => EE.toString())),
              payload: OE
            })
          };
          mE.addEventListener("unhandledrejection", OE), qE.push((() => {
            mE.removeEventListener("unhandledrejection", OE)
          }))
        }
        for (const IE of uE.level) qE.push(CE(pE, IE));
        return () => {
          DE = !1, qE.forEach((EE => EE()))
        };

        function CE(mE, XE) {
          return mE[XE] ? function(OE, pE) {
            try {
              if (!(pE in OE)) return () => {};
              const qE = OE[pE],
                CE = {
                  next: qE
                },
                IE = (OE => function() {
                  for (var pE = arguments.length, qE = new Array(pE), CE = 0; CE < pE; CE++) qE[CE] = arguments[CE];
                  if (OE.apply(mE, qE), DE && !("assert" === XE && qE[0] || UE)) {
                    UE = !0;
                    try {
                      const mE = Vu.parse(new Error).map((EE => EE.toString())).splice(1),
                        OE = ("assert" === XE ? qE.slice(1) : qE).map((EE => du(EE, uE.stringifyOptions)));
                      lE++, uE.lengthThreshold > lE ? EE({
                        level: XE,
                        trace: mE,
                        payload: OE
                      }) : lE === uE.lengthThreshold && EE({
                        level: "warn",
                        trace: [],
                        payload: [du("The number of log records reached the threshold.")]
                      })
                    } catch (EE) {
                      OE.apply(mE, ["rrweb logger error:", EE, ...qE])
                    } finally {
                      UE = !1
                    }
                  }
                })((function() {
                  for (var EE = arguments.length, mE = new Array(EE), XE = 0; XE < EE; XE++) mE[XE] = arguments[XE];
                  return CE.next.apply(this, mE)
                }));
              return "function" == typeof IE && (IE.prototype = IE.prototype || {}, Object.defineProperties(IE, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: qE
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: CE
                }
              })), OE[pE] = IE, () => {
                if (OE[pE] === IE) return void(OE[pE] = CE.next);
                const EE = EE => {
                  var mE;
                  return "function" == typeof EE ? null !== (mE = EE.__rrweb_layer__) && void 0 !== mE ? mE : EE.__posthog_layer__ : void 0
                };
                let mE = OE[pE],
                  XE = EE(mE);
                for (; XE;) {
                  if (XE.next === IE) return void(XE.next = CE.next);
                  mE = XE.next, XE = EE(mE)
                }
              }
            } catch (EE) {
              return () => {}
            }
          }(mE, XE) : () => {}
        }
      }
      const EO = "u" > typeof window ? window : void 0,
        mO = "u" > typeof globalThis ? globalThis : EO,
        XO = null == mO ? void 0 : mO.document,
        uO = null == mO ? void 0 : mO.location;
      null != mO && mO.XMLHttpRequest && new mO.XMLHttpRequest;
      const OO = "undefined" != typeof globalThis ? globalThis : EO;
      OO && "undefined" == typeof self && (OO.self = OO), OO && "undefined" == typeof File && (OO.File = function() {});
      const pO = null != EO ? EO : {},
        lO = Object.prototype,
        UO = lO.hasOwnProperty,
        DO = lO.toString,
        qO = Array.isArray || function(EE) {
          return "[object Array]" === DO.call(EE)
        },
        CO = EE => "function" == typeof EE,
        IO = EE => EE === Object(EE) && !qO(EE),
        cO = EE => void 0 === EE,
        LO = EE => "[object String]" == DO.call(EE),
        MO = EE => null === EE,
        eO = EE => cO(EE) || MO(EE),
        AO = EE => "[object Number]" == DO.call(EE) && EE == EE,
        PO = EE => "[object Boolean]" === DO.call(EE),
        oO = EE => EE instanceof FormData;

      function JO(EE, mE, XE, uE, OE) {
        return mE > XE && (uE.warn("min cannot be greater than max."), mE = XE), AO(EE) ? EE > XE ? (uE.warn(" cannot be  greater than max: " + XE + ". Using max value instead."), XE) : mE > EE ? (uE.warn(" cannot be less than min: " + mE + ". Using min value instead."), mE) : EE : (uE.warn(" must be a number. using max or fallback. max: " + XE + ", fallback: " + OE), JO(null != OE ? OE : XE, mE, XE, uE))
      }
      var TO = class {
        constructor(EE) {
          this.C = {}, this.I = EE.I, this.R = JO(EE.bucketSize, 0, 100, EE.A), this.$ = JO(EE.refillRate, 0, this.R, EE.A), this.O = JO(EE.refillInterval, 0, 864e5, EE.A)
        }
        F(EE, mE) {
          const XE = Math.floor((mE - EE.lastAccess) / this.O);
          XE > 0 && (EE.tokens = Math.min(EE.tokens + XE * this.$, this.R), EE.lastAccess = EE.lastAccess + XE * this.O)
        }
        consumeRateLimit(EE) {
          var mE;
          const XE = Date.now(),
            uE = String(EE);
          let OE = this.C[uE];
          return OE ? this.F(OE, XE) : (OE = {
            tokens: this.R,
            lastAccess: XE
          }, this.C[uE] = OE), 0 === OE.tokens || (OE.tokens--, 0 === OE.tokens && (null === (mE = this.I) || void 0 === mE || mE.call(this, EE)), 0 === OE.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function yO(EE) {
        return EE ? EE.split("#")[0] : EE
      }
      const bO = "NativeGzipValidationError";
      let HO;
      const hO = EE => {
          throw function(EE, mE) {
            const XE = new Error(mE);
            try {
              Object.defineProperty(XE, "name", {
                value: EE,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (EE) {}
            return XE
          }(bO, `Native gzip produced invalid output: ${EE}`)
        },
        jO = (zO = pE((function*(EE, mE) {
          18 > EE.size && hO("too-short");
          const XE = new Uint8Array(yield EE.slice(0, 10).arrayBuffer());
          var uE;
          (2 > (uE = XE).length || 31 !== uE[0] || 139 !== uE[1] || 8 !== XE[2]) && hO("invalid-header");
          const OE = new DataView(yield EE.slice(EE.size - 8).arrayBuffer());
          OE.getUint32(0, !0) !== (EE => {
            const mE = (() => {
              if (HO) return HO;
              HO = [];
              for (let EE = 0; 256 > EE; EE++) {
                let mE = EE;
                for (let EE = 0; 8 > EE; EE++) mE = 1 & mE ? 3988292384 ^ mE >>> 1 : mE >>> 1;
                HO[EE] = mE >>> 0
              }
              return HO
            })();
            let XE = 4294967295;
            for (let uE = 0; EE.length > uE; uE++) XE = mE[255 & (XE ^ EE[uE])] ^ XE >>> 8;
            return (4294967295 ^ XE) >>> 0
          })(mE) && hO("invalid-crc");
          const pE = mE.length >>> 0;
          OE.getUint32(4, !0) !== pE && hO("invalid-size")
        })), function(EE, mE) {
          return zO.apply(this, arguments)
        });
      var zO;

      function QO() {
        return QO = pE((function*(EE) {
          let mE = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            XE = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const mE = (new TextEncoder).encode(EE),
              XE = new globalThis.CompressionStream("gzip"),
              OE = XE.writable.getWriter(),
              lE = OE.write(mE).then((() => OE.close())).catch((uE = pE((function*(EE) {
                try {
                  yield OE.abort(EE)
                } catch (EE) {}
                throw EE
              })), function(EE) {
                return uE.apply(this, arguments)
              })),
              UE = new Response(XE.readable).blob(),
              [DE] = yield Promise.all([UE, lE]);
            return yield jO(DE, mE), DE
          } catch (EE) {
            if (null == XE ? void 0 : XE.rethrow) throw EE;
            return mE && console.error("Failed to gzip compress data", EE), null
          }
          var uE
        })), QO.apply(this, arguments)
      }
      const SO = "0.9.4",
        iO = {
          DEBUG: !1,
          LIB_VERSION: SO,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: SO
        },
        sO = function(EE) {
          let {
            debugEnabled: mE
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const XE = {
            N(XE) {
              let uE;
              try {
                uE = typeof window > "u" ? void 0 : window
              } catch (EE) {
                return
              }
              for (var OE = arguments.length, pE = new Array(OE > 1 ? OE - 1 : 0), lE = 1; lE < OE; lE++) pE[lE - 1] = arguments[lE];
              uE && (iO.DEBUG || uE.POSTHOG_DEBUG || mE) && !cO(uE.console) && uE.console && ("__rrweb_original__" in uE.console[XE] ? uE.console[XE].__rrweb_original__ : uE.console[XE])(EE, ...pE)
            },
            debug() {
              for (var EE = arguments.length, mE = new Array(EE), uE = 0; uE < EE; uE++) mE[uE] = arguments[uE];
              XE.N("debug", ...mE)
            },
            info() {
              for (var EE = arguments.length, mE = new Array(EE), uE = 0; uE < EE; uE++) mE[uE] = arguments[uE];
              XE.N("log", ...mE)
            },
            warn() {
              for (var EE = arguments.length, mE = new Array(EE), uE = 0; uE < EE; uE++) mE[uE] = arguments[uE];
              XE.N("warn", ...mE)
            },
            error() {
              for (var EE = arguments.length, mE = new Array(EE), uE = 0; uE < EE; uE++) mE[uE] = arguments[uE];
              XE.N("error", ...mE)
            },
            critical() {
              for (var mE = arguments.length, XE = new Array(mE), uE = 0; uE < mE; uE++) XE[uE] = arguments[uE];
              console.error(EE, ...XE)
            },
            uninitializedWarning(EE) {
              XE.error(`You must initialize PostHog before calling ${EE}`)
            },
            createLogger: (mE, XE) => sO(`${EE} ${mE}`, XE)
          };
          return XE
        },
        RO = sO("[PostHog.js]"),
        BO = RO.createLogger;

      function fO(EE, mE) {
        if (!eO(EE))
          if (qO(EE)) EE.forEach(mE);
          else if (oO(EE)) EE.forEach(((EE, XE) => mE(EE, XE)));
        else
          for (const XE in EE) UO.call(EE, XE) && mE(EE[XE], XE)
      }

      function KO(EE, mE, XE, uE) {
        const {
          capture: OE = !1,
          passive: pE = !0
        } = null != uE ? uE : {};
        null == EE || EE.addEventListener(mE, XE, {
          capture: OE,
          passive: pE
        })
      }
      const gO = ["localhost", "127.0.0.1"],
        WO = EE => {
          const mE = null == XO ? void 0 : XO.createElement("a");
          return cO(mE) ? null : (mE.href = EE, mE)
        },
        xO = () => {},
        NO = EE => {
          var mE;
          if (CO(EE)) return null !== (mE = EE.__posthog_layer__) && void 0 !== mE ? mE : EE.__rrweb_layer__
        };

      function FO(EE, mE, XE) {
        try {
          if (!(mE in EE)) return xO;
          const uE = {
              next: EE[mE]
            },
            OE = XE((function() {
              for (var EE = arguments.length, mE = new Array(EE), XE = 0; XE < EE; XE++) mE[XE] = arguments[XE];
              return uE.next.apply(this, mE)
            }));
          return CO(OE) && (OE.prototype = OE.prototype || {}, Object.defineProperties(OE, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: uE
            }
          })), EE[mE] = OE, () => {
            if (EE[mE] === OE) return void(EE[mE] = uE.next);
            let XE = EE[mE],
              pE = NO(XE);
            for (; pE;) {
              if (pE.next === OE) return void(pE.next = uE.next);
              XE = pE.next, pE = NO(XE)
            }
          }
        } catch (EE) {
          return xO
        }
      }

      function wO(EE, mE) {
        var XE;
        const uE = function(EE) {
            try {
              return "string" == typeof EE ? new URL(EE).hostname : "url" in EE ? new URL(EE.url).hostname : EE.hostname
            } catch (EE) {
              return null
            }
          }(EE),
          OE = {
            hostname: uE,
            isHostDenied: !1
          };
        if (!(null === (XE = mE.payloadHostDenyList) || void 0 === XE ? void 0 : XE.length) || !(null == uE ? void 0 : uE.trim().length)) return OE;
        for (const pE of mE.payloadHostDenyList)
          if (uE.endsWith(pE)) return {
            hostname: uE,
            isHostDenied: !0
          };
        return OE
      }

      function GO(EE) {
        var mE;
        const XE = null == EO || null === (mE = EO.location) || void 0 === mE ? void 0 : mE.href;
        return cO(XE) ? void 0 : function(EE, mE) {
          var XE;
          const uE = null == EE || null === (XE = EE.config) || void 0 === XE ? void 0 : XE.get_current_url;
          if (!CO(uE)) return mE;
          try {
            const EE = uE(mE);
            return LO(EE) && EE ? EE : mE
          } catch (EE) {
            return RO.error("Error in get_current_url, falling back to window.location.href", EE), mE
          }
        }(EE, XE)
      }
      const vO = "$stored_person_properties",
        nO = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        VO = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        YO = [16, 15, 14, 13],
        kO = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        rO = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        ZO = /[0-9A-Za-z_]/;

      function dO(EE) {
        let mE = 0,
          XE = !1;
        for (let uE = EE.length - 1; uE >= 0; uE--) {
          let OE = EE.charCodeAt(uE) - 48;
          XE && (OE *= 2, OE > 9 && (OE -= 9)), mE += OE, XE = !XE
        }
        return mE % 10 == 0
      }
      const aO = 1e6;

      function tO(EE) {
        var mE;
        return Math.min(aO, null !== (mE = EE.payloadSizeLimitBytes) && void 0 !== mE ? mE : aO)
      }
      const Ep = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: EE => EE,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: aO,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        mp = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        Xp = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        Op = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        pp = EE => {
          eO(EE) || fO(Object.keys(EE), (mE => {
            (EE => {
              const mE = EE.toLowerCase();
              return mp.includes(mE) || Op.some((EE => mE.includes(EE)))
            })(mE) && (EE[mE] = "redacted")
          }))
        },
        lp = ["/s/", "/e/", "/i/"];

      function Up(EE, mE, XE, uE) {
        if (eO(EE)) return EE;
        let OE = (null == mE ? void 0 : mE["content-length"]) || function(EE) {
          return new Blob([EE]).size
        }(EE);
        return LO(OE) && (OE = parseInt(OE)), OE > XE ? `[SessionRecording] ${uE} body too large to record (${OE} bytes)` : EE
      }

      function Dp(EE, mE) {
        if (eO(EE)) return EE;
        let XE = EE;
        return function(EE) {
          let mE = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (eO(EE)) return !1;
          if (LO(EE)) {
            if (EE = EE.trim(), mE ? nO.test((EE || "").replace(/[- ]/g, "")) : function(EE) {
                let mE;
                for (VO.lastIndex = 0; mE = VO.exec(EE);) {
                  const EE = mE[2];
                  if (!EE) continue;
                  const XE = EE.replace(/[- ]/g, "");
                  for (let mE = 0; XE.length > mE; mE++)
                    for (const EE of YO) {
                      const uE = mE + EE;
                      if (XE.length >= uE) {
                        const EE = XE.slice(mE, uE);
                        if (nO.test(EE) && dO(EE)) return !0
                      }
                    }
                }
                return !1
              }(EE)) return !1;
            if (mE ? kO.test(EE) : function(EE) {
                let mE;
                for (rO.lastIndex = 0; mE = rO.exec(EE);) {
                  const EE = mE[1],
                    XE = mE[3];
                  if (!(EE && XE && ZO.test(EE) && ZO.test(XE))) return !0
                }
                return !1
              }(EE)) return !1
          }
          return !0
        }(XE, !1) || (XE = "[SessionRecording] " + mE + " body redacted"), fO(Xp, (EE => {
          (null == XE ? void 0 : XE.length) && -1 !== (null == XE ? void 0 : XE.indexOf(EE)) && (XE = "[SessionRecording] " + mE + " body redacted as might contain: " + EE)
        })), XE
      }
      const qp = new WeakSet,
        Cp = BO("[Recorder]"),
        Ip = EE => "navigation" === EE.entryType,
        cp = EE => "resource" === EE.entryType,
        Lp = () => {};

      function Mp(EE, mE) {
        var XE;
        return Ip(mE) && "complete" === (null === (XE = EE.document) || void 0 === XE ? void 0 : XE.readyState) && mE.loadEventEnd > 0
      }

      function ep(EE, mE) {
        return mE.recordInitialRequests ? EE.performance.getEntries().filter((XE => Mp(EE, XE) || cp(XE) && mE.initiatorTypes.includes(XE.initiatorType))) : mE.performanceEntryTypeToObserve.includes("navigation") ? function(EE) {
          var mE;
          return "complete" !== (null === (mE = EE.document) || void 0 === mE ? void 0 : mE.readyState) ? [] : EE.performance.getEntriesByType("navigation").filter((mE => Mp(EE, mE)))
        }(EE) : []
      }

      function Ap(EE, mE) {
        return !!mE && (PO(mE) || mE[EE])
      }

      function Pp(EE) {
        if ("undefined" == typeof Request) return !1;
        if (EE instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(EE)
        } catch (EE) {
          return !1
        }
      }
      const op = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function Jp(EE) {
        let {
          type: mE,
          recordBody: XE,
          headers: uE,
          url: OE
        } = EE;

        function pE(EE) {
          const mE = Object.keys(uE).find((EE => "content-type" === EE.toLowerCase())),
            XE = mE && uE[mE];
          return EE.some((EE => null == XE ? void 0 : XE.toLowerCase().includes(EE)))
        }
        if (!XE) return !1;
        if (function EE(mE) {
            try {
              return "string" == typeof mE ? mE.startsWith("blob:") : mE instanceof URL ? "blob:" === mE.protocol : !!Pp(mE) && EE(mE.url)
            } catch (EE) {
              return !1
            }
          }(OE)) return !1;
        if (pE(op)) return !1;
        if (PO(XE)) return !0;
        if (qO(XE)) return pE(XE);
        const lE = XE[mE];
        return PO(lE) ? lE : pE(lE)
      }

      function Tp(EE, mE, XE, uE, OE) {
        return yp.apply(this, arguments)
      }

      function yp() {
        return yp = pE((function*(EE, mE, XE, uE, OE) {
          let pE = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (pE > 10) return Cp.warn("Failed to get performance entry for request", {
            url: XE,
            initiatorType: mE
          }), null;
          const lE = function(EE, mE) {
            for (let XE = EE.length - 1; XE >= 0; XE -= 1)
              if (mE(EE[XE])) return EE[XE]
          }(EE.performance.getEntriesByName(XE), (EE => cp(EE) && EE.initiatorType === mE && (cO(uE) || EE.startTime >= uE) && (cO(OE) || OE >= EE.startTime)));
          return lE || (yield new Promise((EE => setTimeout(EE, 50 * pE))), Tp(EE, mE, XE, uE, OE, pE + 1))
        })), yp.apply(this, arguments)
      }

      function bp(EE) {
        let {
          body: mE,
          options: XE,
          url: uE
        } = EE;
        if (eO(mE)) return null;
        const {
          hostname: OE,
          isHostDenied: pE
        } = wO(uE, XE);
        if (pE) return OE + " is in deny list";
        if (LO(mE)) return mE;
        if ((EE => "u" > typeof Document && EE instanceof Document)(mE)) return mE.textContent;
        if (oO(mE)) return function(EE) {
          let mE, XE, uE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const OE = [];
          return fO(EE, (function(EE, uE) {
            cO(EE) || cO(uE) || "undefined" === uE || (mE = encodeURIComponent((EE => EE instanceof File)(EE) ? EE.name : EE.toString()), XE = encodeURIComponent(uE), OE[OE.length] = XE + "=" + mE)
          })), OE.join(uE)
        }(mE);
        if (IO(mE)) try {
          return JSON.stringify(mE)
        } catch (mE) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(mE)
      }

      function Hp(EE, mE) {
        let {
          entry: XE,
          method: OE,
          status: pE,
          networkRequest: lE,
          isInitial: UE,
          start: DE,
          end: qE,
          url: CE,
          initiatorType: IE
        } = mE;
        DE = XE ? XE.startTime : DE, qE = XE ? XE.responseEnd : qE;
        const cE = Math.floor(Date.now() - EE.performance.now()),
          LE = Math.floor(cE + (DE || 0)),
          ME = [uE(uE({}, XE ? JSON.parse(JSON.stringify(XE.toJSON())) : {
            name: CE
          }), {}, {
            startTime: cO(DE) ? void 0 : Math.round(DE),
            endTime: cO(qE) ? void 0 : Math.round(qE),
            timeOrigin: cE,
            timestamp: LE,
            method: OE,
            initiatorType: IE || (XE ? XE.initiatorType : void 0),
            status: pE,
            requestHeaders: lE.requestHeaders,
            requestBody: lE.requestBody,
            responseHeaders: lE.responseHeaders,
            responseBody: lE.responseBody,
            isInitial: UE
          })];
        if ((EE => !MO(EE) && ("navigation" === EE.entryType || "resource" === EE.entryType))(XE))
          for (const uE of XE.serverTiming || []) ME.push({
            timeOrigin: cE,
            timestamp: LE,
            startTime: Math.round(XE.startTime),
            name: uE.name,
            duration: uE.duration,
            entryType: "serverTiming"
          });
        return ME
      }
      const hp = ["video/", "audio/"];

      function jp(EE) {
        return IO(EE) && CO(EE.getReader) && CO(EE.tee)
      }
      const zp = "[SessionReplay] Timeout while trying to read body",
        Qp = "[SessionReplay] Failed to read body";

      function Sp(EE) {
        return `${Qp}: ${EE}`
      }

      function ip(EE) {
        return `[SessionReplay] Body too large to record (> ${EE} bytes)`
      }

      function sp(EE, mE) {
        if (!mE.streamNetworkBody) return function(EE) {
          return new Promise((mE => {
            const XE = setTimeout((() => mE(zp)), 500);
            try {
              EE.clone().text().then((EE => mE(EE)), (EE => mE(Sp(EE)))).finally((() => clearTimeout(XE)))
            } catch (EE) {
              clearTimeout(XE), mE(Qp)
            }
          }))
        }(EE);
        const XE = tO(mE);
        return function(EE, mE) {
          try {
            var XE, uE;
            const OE = null === (XE = EE.headers) || void 0 === XE || null === (uE = XE.get) || void 0 === uE ? void 0 : uE.call(XE, "content-length");
            if (!OE) return !1;
            const pE = parseInt(OE, 10);
            return Number.isFinite(pE) && pE > mE
          } catch (EE) {
            return !1
          }
        }(EE, XE) ? Promise.resolve(ip(XE)) : function(EE, mE) {
          return new Promise((XE => {
            let uE, OE = !1;

            function pE() {
              try {
                null == uE || uE.cancel().catch((() => {}))
              } catch (EE) {}
            }

            function lE(EE) {
              OE || (OE = !0, clearTimeout(UE), pE(), XE(EE))
            }
            const UE = setTimeout((() => lE(zp)), 500);
            let DE;
            try {
              DE = EE.clone()
            } catch (EE) {
              return void lE(Qp)
            }
            const qE = DE.body;
            if (!jp(qE) || "undefined" == typeof TextDecoder) {
              try {
                DE.text().then((EE => lE(EE)), (EE => lE(Sp(EE))))
              } catch (EE) {
                lE(Qp)
              }
              return
            }
            try {
              uE = qE.getReader()
            } catch (EE) {
              return void lE(Qp)
            }
            const CE = [];
            let IE = 0;
            ! function EE() {
              uE.read().then((XE => {
                let {
                  done: uE,
                  value: UE
                } = XE;
                if (OE) pE();
                else if (uE) lE((new TextDecoder).decode(function(EE, mE) {
                  const XE = new Uint8Array(mE);
                  let uE = 0;
                  for (const OE of EE) XE.set(OE, uE), uE += OE.byteLength;
                  return XE
                }(CE, IE)));
                else {
                  if (UE) {
                    if (IE + UE.byteLength > mE) return void lE(ip(mE));
                    IE += UE.byteLength, CE.push(UE)
                  }
                  EE()
                }
              }), (EE => lE(Sp(EE))))
            }()
          }))
        }(EE, XE)
      }

      function Rp(EE) {
        return Bp.apply(this, arguments)
      }

      function Bp() {
        return (Bp = pE((function*(EE) {
          let {
            r: mE,
            options: XE,
            url: uE
          } = EE;
          const {
            hostname: OE,
            isHostDenied: pE
          } = wO(uE, XE);
          return pE ? Promise.resolve(OE + " is in deny list") : sp(mE, XE)
        }))).apply(this, arguments)
      }

      function fp(EE) {
        return Kp.apply(this, arguments)
      }

      function Kp() {
        return (Kp = pE((function*(EE) {
          let {
            r: mE,
            options: XE,
            url: uE
          } = EE;
          const OE = function(EE) {
            let {
              r: mE,
              options: XE,
              url: uE
            } = EE;
            var OE;
            if ("chunked" === mE.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const pE = null === (OE = mE.headers.get("Content-Type")) || void 0 === OE ? void 0 : OE.toLowerCase(),
              lE = hp.some((EE => null == pE ? void 0 : pE.startsWith(EE)));
            if (pE && lE) return `Content-Type ${pE} is not supported`;
            const {
              hostname: UE,
              isHostDenied: DE
            } = wO(uE, XE);
            return DE ? UE + " is in deny list" : null
          }({
            r: mE,
            options: XE,
            url: uE
          });
          return MO(OE) ? sp(mE, XE) : Promise.resolve(OE)
        }))).apply(this, arguments)
      }
      let gp = null;

      function Wp(EE, mE, XE) {
        if (!("performance" in mE)) return () => {};
        if (gp) return Cp.warn("Network observer already initialised, doing nothing"), () => {};
        const OE = XE ? Object.assign({}, Ep, XE) : Ep;
        let lE = !0,
          UE = !1;
        const DE = mE => {
            if (!lE) return;
            const XE = [];
            let pE = !1;
            mE.requests.forEach((EE => {
              const mE = "serverTiming" === EE.entryType;
              if (mE && pE) return;
              let uE;
              try {
                uE = OE.maskRequestFn(EE)
              } catch (EE) {
                return UE || (UE = !0, Cp.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(mE || (pE = !0))
              }
              mE || (pE = !uE || (EE => !!EE && qp.has(EE))(uE)), uE && XE.push(uE)
            })), XE.length > 0 && EE(uE(uE({}, mE), {}, {
              requests: XE
            }))
          },
          qE = function(EE, mE, XE) {
            try {
              EE({
                requests: ep(mE, XE).flatMap((EE => Hp(mE, {
                  entry: EE,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (EE) {
              Cp.error("Failed to capture initial performance entries for network capture", EE)
            }
            const uE = mE.PerformanceObserver,
              OE = null == uE ? void 0 : uE.supportedEntryTypes;
            if (!uE || !qO(OE)) return;
            const pE = OE.filter((EE => XE.performanceEntryTypeToObserve.includes(EE)));
            if (!pE.length) return;
            const lE = new uE((uE => {
              EE({
                requests: uE.getEntries().filter((EE => Ip(EE) || cp(EE) && XE.initiatorTypes.includes(EE.initiatorType) && (EE => !XE.recordBody && !XE.recordHeaders || "xmlhttprequest" !== EE.initiatorType && "fetch" !== EE.initiatorType)(EE))).flatMap((EE => Hp(mE, {
                  entry: EE,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return lE.observe({
              entryTypes: pE
            }), () => {
              lE.disconnect()
            }
          }(DE, mE, OE),
          CE = OE.recordHeaders || OE.recordBody;
        if (!qE && !CE) return lE = !1, Lp;
        let IE = () => {},
          cE = () => {};
        return CE && (IE = function(EE, mE, XE) {
          if (!XE.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const uE = Ap("request", XE.recordHeaders),
            OE = Ap("response", XE.recordHeaders),
            pE = FO(mE.XMLHttpRequest.prototype, "open", (pE => function(lE, UE) {
              let DE = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                qE = arguments.length > 3 ? arguments[3] : void 0,
                CE = arguments.length > 4 ? arguments[4] : void 0;
              const IE = this;
              try {
                const pE = new Request(UE),
                  DE = {};
                let qE, CE;
                const cE = {},
                  LE = IE.setRequestHeader.bind(IE);
                IE.setRequestHeader = (EE, mE) => (cE[EE] = mE, LE(EE, mE)), uE && (DE.requestHeaders = cE);
                const ME = IE.send.bind(IE);
                IE.send = EE => (Jp({
                  type: "request",
                  headers: cE,
                  url: UE,
                  recordBody: XE.recordBody
                }) && (DE.requestBody = bp({
                  body: EE,
                  options: XE,
                  url: UE
                })), qE = mE.performance.now(), ME(EE));
                const eE = () => {
                    IE.removeEventListener("readystatechange", AE), IE.removeEventListener("error", eE), IE.removeEventListener("abort", eE), IE.removeEventListener("timeout", eE)
                  },
                  AE = () => {
                    if (IE.readyState !== IE.DONE) return;
                    eE(), CE = mE.performance.now();
                    const uE = {};
                    IE.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((EE => {
                      const mE = EE.split(": "),
                        XE = mE.shift(),
                        OE = mE.join(": ");
                      XE && (uE[XE] = OE)
                    })), OE && (DE.responseHeaders = uE), Jp({
                      type: "response",
                      headers: uE,
                      url: UE,
                      recordBody: XE.recordBody
                    }) && (DE.responseBody = bp({
                      body: IE.response,
                      options: XE,
                      url: UE
                    })), Tp(mE, "xmlhttprequest", pE.url, qE, CE).then((XE => {
                      EE({
                        requests: Hp(mE, {
                          entry: XE,
                          method: lE,
                          status: null == IE ? void 0 : IE.status,
                          networkRequest: DE,
                          start: qE,
                          end: CE,
                          url: UE.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                IE.addEventListener("readystatechange", AE), IE.addEventListener("error", eE), IE.addEventListener("abort", eE), IE.addEventListener("timeout", eE)
              } catch (EE) {
                Cp.error("Failed to instrument XHR for network capture", EE)
              }
              pE.call(IE, lE, UE.toString(), DE, qE, CE)
            }));
          return () => {
            pE()
          }
        }(DE, mE, OE), cE = !0 === OE.captureFetchSynchronously ? function(EE, mE, XE) {
          if (!XE.initiatorTypes.includes("fetch")) return () => {};
          const uE = Ap("request", XE.recordHeaders),
            OE = Ap("response", XE.recordHeaders),
            lE = FO(mE, "fetch", (lE => function(UE, DE) {
              let qE;
              try {
                qE = new Request(UE, DE)
              } catch (EE) {
                Cp.error("Failed to instrument fetch for network capture", EE);
                try {
                  return Promise.resolve(lE(UE, DE))
                } catch (EE) {
                  return new Promise(((XE, uE) => uE(EE)))
                }
              }
              const CE = {};
              let IE, cE;
              const LE = pE((function*() {
                  try {
                    const EE = {};
                    qE.headers.forEach(((mE, XE) => {
                      EE[XE] = mE
                    })), uE && (CE.requestHeaders = EE), !jp(null == DE ? void 0 : DE.body) && Jp({
                      type: "request",
                      headers: EE,
                      url: UE,
                      recordBody: XE.recordBody
                    }) && (CE.requestBody = yield Rp({
                      r: qE,
                      options: XE,
                      url: UE
                    }))
                  } catch (EE) {
                    Cp.error("Failed to record fetch request for network capture", EE)
                  }
                }))(),
                ME = (eE = pE((function*(EE) {
                  try {
                    const mE = {};
                    EE.headers.forEach(((EE, XE) => {
                      mE[XE] = EE
                    })), OE && (CE.responseHeaders = mE), Jp({
                      type: "response",
                      headers: mE,
                      url: UE,
                      recordBody: XE.recordBody
                    }) && (CE.responseBody = yield fp({
                      r: EE,
                      options: XE,
                      url: UE
                    }))
                  } catch (EE) {
                    Cp.error("Failed to record fetch response for network capture", EE)
                  }
                })), function(EE) {
                  return eE.apply(this, arguments)
                });
              var eE;
              try {
                IE = mE.performance.now()
              } catch (EE) {}
              let AE;
              try {
                AE = Pp(UE) ? lE(qE) : lE(UE, DE)
              } catch (EE) {
                AE = new Promise(((XE, uE) => uE(EE)))
              }
              const PE = Promise.resolve(AE).then((EE => {
                try {
                  cE = mE.performance.now()
                } catch (EE) {}
                return {
                  status: "fulfilled",
                  response: EE
                }
              }), (EE => ({
                status: "rejected",
                error: EE
              })));
              return pE((function*() {
                let XE;
                try {
                  yield LE;
                  const EE = yield PE;
                  if ("rejected" === EE.status) throw EE.error;
                  return XE = EE.response, yield ME(XE), XE
                } finally {
                  (uE = XE, Tp(mE, "fetch", qE.url, IE, cE).then((XE => {
                    EE({
                      requests: Hp(mE, {
                        entry: XE,
                        method: qE.method,
                        status: null == uE ? void 0 : uE.status,
                        networkRequest: CE,
                        start: IE,
                        end: cE,
                        url: qE.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var uE
              }))()
            }));
          return () => {
            lE()
          }
        }(DE, mE, OE) : function(EE, mE, XE) {
          if (!XE.initiatorTypes.includes("fetch")) return () => {};
          const uE = Ap("request", XE.recordHeaders),
            OE = Ap("response", XE.recordHeaders),
            lE = FO(mE, "fetch", (lE => function() {
              var UE = pE((function*(pE, UE) {
                let DE, qE;
                try {
                  DE = new Request(pE, UE)
                } catch (EE) {
                  return Cp.error("Failed to instrument fetch for network capture", EE), lE(pE, UE)
                }
                const CE = {};
                let IE, cE;
                try {
                  try {
                    const EE = {};
                    DE.headers.forEach(((mE, XE) => {
                      EE[XE] = mE
                    })), uE && (CE.requestHeaders = EE), !jp(null == UE ? void 0 : UE.body) && Jp({
                      type: "request",
                      headers: EE,
                      url: pE,
                      recordBody: XE.recordBody
                    }) && (CE.requestBody = yield Rp({
                      r: DE,
                      options: XE,
                      url: pE
                    }))
                  } catch (EE) {
                    Cp.error("Failed to record fetch request for network capture", EE)
                  }
                  IE = mE.performance.now(), qE = Pp(pE) ? yield lE(DE): yield lE(pE, UE), cE = mE.performance.now();
                  try {
                    const EE = {};
                    qE.headers.forEach(((mE, XE) => {
                      EE[XE] = mE
                    })), OE && (CE.responseHeaders = EE), Jp({
                      type: "response",
                      headers: EE,
                      url: pE,
                      recordBody: XE.recordBody
                    }) && (CE.responseBody = yield fp({
                      r: qE,
                      options: XE,
                      url: pE
                    }))
                  } catch (EE) {
                    Cp.error("Failed to record fetch response for network capture", EE)
                  }
                  return qE
                } finally {
                  Tp(mE, "fetch", DE.url, IE, cE).then((XE => {
                    EE({
                      requests: Hp(mE, {
                        entry: XE,
                        method: DE.method,
                        status: null == qE ? void 0 : qE.status,
                        networkRequest: CE,
                        start: IE,
                        end: cE,
                        url: DE.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(EE, mE) {
                return UE.apply(this, arguments)
              }
            }()));
          return () => {
            lE()
          }
        }(DE, mE, OE)), gp = () => {
          lE = !1, null == qE || qE(), IE(), cE(), gp = null
        }, gp
      }
      const xp = "$replay_override_sampling",
        Np = "$replay_override_linked_flag",
        Fp = "$replay_override_url_trigger",
        wp = "$replay_override_event_trigger",
        Gp = "$session_is_sampled",
        vp = "$session_recording_url_trigger_activated_session",
        np = "$session_recording_event_trigger_activated_session",
        Vp = "$posthog_sr_group_event_trigger_",
        Yp = "$posthog_sr_group_url_trigger_",
        kp = "$sess_rec_flush_size",
        rp = "$sdk_debug_replay_event_trigger_status",
        Zp = "$sdk_debug_replay_linked_flag_trigger_status",
        dp = "$sdk_debug_replay_matched_recording_trigger_groups",
        ap = "$sdk_debug_replay_pending_trigger_conditions",
        tp = "$sdk_debug_replay_remote_trigger_matching_config",
        El = "$sdk_debug_replay_trigger_groups_count",
        ml = "$sdk_debug_replay_url_trigger_status",
        Xl = "$sdk_debug_rrweb_attached",
        ul = "$sdk_debug_rrweb_start_attempted",
        Ol = "$session_recording_start_reason",
        pl = "disabled",
        ll = "sampled",
        Ul = "active",
        Dl = "buffering",
        ql = "paused",
        Cl = "rrweb_error",
        Il = "trigger_activated",
        cl = "trigger_pending",
        Ll = "trigger_disabled";

      function Ml(EE, mE, XE, uE, OE, pE) {
        return 0 === mE ? Ll : (null == EE ? void 0 : EE.get_property(XE ? uE + XE : OE)) === pE ? Il : cl
      }

      function el(EE, mE, XE) {
        return mE.some((mE => {
          var uE;
          return "regex" === mE.matching && (null !== (uE = null == XE ? void 0 : XE.get(mE.url)) && void 0 !== uE ? uE : new RegExp(mE.url)).test(EE)
        }))
      }

      function Al(EE) {
        return EE.includes("trigger_activated") ? Il : EE.includes("trigger_pending") ? cl : Ll
      }

      function Pl(EE) {
        const mE = new Set(EE);
        switch (mE.delete(Ll), mE.size) {
          case 0:
            return Ll;
          case 1:
            return Array.from(mE)[0];
          default:
            return cl
        }
      }
      var ol = class {
          constructor(EE) {
            this.q = EE
          }
          triggerStatus(EE) {
            return Al(this.q.map((mE => mE.triggerStatus(EE))))
          }
          triggerStatusNoSideEffects(EE) {
            return Al(this.q.map((mE => mE.triggerStatusNoSideEffects(EE))))
          }
          stop() {
            this.q.forEach((EE => EE.stop()))
          }
        },
        Jl = class {
          constructor(EE) {
            this.q = EE
          }
          triggerStatus(EE) {
            return Pl(this.q.map((mE => mE.triggerStatus(EE))))
          }
          triggerStatusNoSideEffects(EE) {
            return Pl(this.q.map((mE => mE.triggerStatusNoSideEffects(EE))))
          }
          stop() {
            this.q.forEach((EE => EE.stop()))
          }
        },
        Tl = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return Il
          }
          stop() {}
        };
      const yl = EE => "sessionRecording" in EE;
      var bl = class {
          constructor(EE, mE) {
            this._instance = EE, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = mE
          }
          onConfig(EE) {
            var mE, XE;
            this.j = (yl(EE) ? IO(EE.sessionRecording) ? null === (mE = EE.sessionRecording) || void 0 === mE ? void 0 : mE.urlTriggers : [] : null == EE ? void 0 : EE.urlTriggers) || [], this.B = (yl(EE) ? IO(EE.sessionRecording) ? null === (XE = EE.sessionRecording) || void 0 === XE ? void 0 : XE.urlBlocklist : [] : null == EE ? void 0 : EE.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const EE of this.j)
              if ("regex" === EE.matching && !this.H.has(EE.url)) try {
                this.H.set(EE.url, new RegExp(EE.url))
              } catch (mE) {
                RO.error("Invalid URL trigger regex pattern:", EE.url, mE)
              }
            for (const EE of this.B)
              if ("regex" === EE.matching && !this.U.has(EE.url)) try {
                this.U.set(EE.url, new RegExp(EE.url))
              } catch (mE) {
                RO.error("Invalid URL blocklist regex pattern:", EE.url, mE)
              }
          }
          onRemoteConfig(EE) {
            this.onConfig(EE)
          }
          Z(EE) {
            return Ml(this._instance, this.j.length, this.V, Yp, vp, EE)
          }
          triggerStatus(EE) {
            const mE = this.triggerStatusNoSideEffects(EE);
            return this._instance.register_for_session({
              [ml]: mE
            }), mE
          }
          triggerStatusNoSideEffects(EE) {
            return this.Z(EE)
          }
          isCurrentUrlBlocked() {
            const EE = GO(this._instance);
            if (!EE) return !1;
            try {
              return el(EE, this.B, this.U)
            } catch (EE) {
              return !0
            }
          }
          checkUrlBlocklist(EE, mE) {
            const XE = GO(this._instance);
            if (!XE) return;
            if (XE === this.W) return;
            this.W = XE;
            const uE = this.urlBlocked,
              OE = el(XE, this.B, this.U);
            uE && OE || (OE && !uE ? EE() : !OE && uE && mE())
          }
          checkUrlTriggerConditions(EE, mE, XE, uE) {
            const OE = GO(this._instance);
            if (!OE) return;
            if (OE === this.W) return;
            this.W = OE;
            const pE = this.urlBlocked,
              lE = el(OE, this.B, this.U);
            lE && !pE ? EE() : !lE && pE && mE();
            const UE = this.Z(uE) === Il,
              DE = el(OE, this.j, this.H);
            !UE && DE && XE("url", OE)
          }
          stop() {
            this.W = ""
          }
        },
        Hl = class {
          constructor(EE) {
            this._instance = EE, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const EE = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [Zp]: EE
            }), EE
          }
          triggerStatusNoSideEffects() {
            let EE = cl;
            return eO(this.linkedFlag) && (EE = Ll), this.linkedFlagSeen && (EE = Il), EE
          }
          onConfig(EE, mE) {
            var XE;
            if (this.linkedFlag = (yl(EE) ? IO(EE.sessionRecording) ? null === (XE = EE.sessionRecording) || void 0 === XE ? void 0 : XE.linkedFlag : null : null == EE ? void 0 : EE.linkedFlag) || null, !eO(this.linkedFlag) && !this.linkedFlagSeen) {
              const EE = LO(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                XE = LO(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((uE, OE) => {
                let pE = !1;
                if (IO(OE) && EE in OE) {
                  const mE = OE[EE];
                  pE = PO(mE) ? !0 === mE : XE ? mE === XE : !!mE
                }
                const lE = pE && !this.linkedFlagSeen;
                this.linkedFlagSeen = pE, lE && mE(EE, XE)
              }))
            }
          }
          onRemoteConfig(EE, mE) {
            this.onConfig(EE, mE)
          }
          stop() {
            this.J()
          }
        },
        hl = class {
          constructor(EE, mE) {
            this._instance = EE, this.K = [], this.V = mE
          }
          onConfig(EE) {
            var mE;
            this.K = (yl(EE) ? IO(EE.sessionRecording) ? null === (mE = EE.sessionRecording) || void 0 === mE ? void 0 : mE.eventTriggers : [] : null == EE ? void 0 : EE.eventTriggers) || []
          }
          onRemoteConfig(EE) {
            this.onConfig(EE)
          }
          X(EE) {
            return Ml(this._instance, this.K.length, this.V, Vp, np, EE)
          }
          triggerStatus(EE) {
            const mE = this.triggerStatusNoSideEffects(EE);
            return this._instance.register_for_session({
              [rp]: mE
            }), mE
          }
          triggerStatusNoSideEffects(EE) {
            return this.X(EE)
          }
          checkEventTriggerConditions(EE, mE, XE) {
            if (0 === this.K.length) return;
            const uE = this.X(XE) === Il,
              OE = this.K.includes(EE);
            !uE && OE && mE("event", EE)
          }
          stop() {}
        },
        jl = class {
          constructor(EE, mE, XE) {
            if (this._instance = EE, this.group = mE, this.Y = new bl(EE, mE.id), this.tt = new hl(EE, mE.id), this.et = new Hl(EE), mE.conditions.events && mE.conditions.events.length > 0 || mE.conditions.urls && mE.conditions.urls.length > 0 || mE.conditions.flag) {
              const EE = (mE.conditions.events || []).map((EE => EE.name)),
                uE = {
                  urlTriggers: mE.conditions.urls || [],
                  eventTriggers: EE,
                  linkedFlag: mE.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(uE), this.tt.onConfig(uE), this.et.onConfig(uE, XE);
              const OE = [this.tt, this.Y, this.et];
              this.nt = "any" === mE.conditions.matchType ? new ol(OE) : new Jl(OE)
            } else this.nt = new Tl
          }
          triggerStatus(EE) {
            return this.nt.triggerStatus(EE)
          }
          triggerStatusNoSideEffects(EE) {
            return this.nt.triggerStatusNoSideEffects(EE)
          }
          getPendingTriggerConditions(EE) {
            return "trigger_pending" !== this.triggerStatusNoSideEffects(EE) ? [] : [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(EE)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(EE)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((EE => {
              let {
                status: mE
              } = EE;
              return mE === cl
            })).map((EE => {
              let {
                label: mE
              } = EE;
              return mE
            }))
          }
          checkEventTriggerConditions(EE, mE, XE) {
            this.tt.checkEventTriggerConditions(EE, mE, XE)
          }
          checkUrlTriggerConditions(EE, mE, XE, uE) {
            this.Y.checkUrlTriggerConditions(EE, mE, XE, uE)
          }
          activateTrigger(EE, mE) {
            var XE;
            const uE = "url" === EE ? Yp + this.group.id : Vp + this.group.id;
            null === (XE = this._instance.persistence) || void 0 === XE || XE.register({
              [uE]: mE
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function zl(EE) {
        if (EE.rrwebError) return Cl;
        if (!EE.receivedFlags) return Dl;
        if (!EE.isRecordingEnabled) return pl;
        if (EE.urlTriggerMatching.urlBlocked) return ql;
        const mE = !0 === EE.isSampled,
          XE = new ol([EE.eventTriggerMatching, EE.urlTriggerMatching, EE.linkedFlagMatching]).triggerStatus(EE.sessionId);
        return mE ? ll : "trigger_activated" === XE ? Ul : "trigger_pending" === XE ? Dl : !1 === EE.isSampled ? pl : Ul
      }

      function Ql(EE) {
        if (EE.rrwebError) return Cl;
        if (!EE.receivedFlags) return Dl;
        if (!EE.isRecordingEnabled) return pl;
        if (EE.urlTriggerMatching.urlBlocked) return ql;
        const mE = new Jl([EE.eventTriggerMatching, EE.urlTriggerMatching, EE.linkedFlagMatching]).triggerStatus(EE.sessionId),
          XE = mE !== Ll,
          uE = PO(EE.isSampled);
        return XE && "trigger_pending" === mE ? Dl : XE && "trigger_disabled" === mE || uE && !EE.isSampled ? pl : !0 === EE.isSampled ? ll : Ul
      }

      function Sl() {
        const EE = [];
        return function(mE, XE) {
          if (IO(XE) || qO(XE)) {
            for (; EE.length > 0 && EE[EE.length - 1] !== this;) EE.pop();
            return EE.includes(XE) ? "[Circular]" : (EE.push(XE), XE)
          }
          return XE
        }
      }

      function il(EE) {
        try {
          const mE = JSON.stringify(EE, Sl());
          return mE ? new Blob([mE]).size : 0
        } catch (EE) {
          return -1
        }
      }

      function sl(EE) {
        if (MO(EE)) return 4;
        if (cO(EE)) return 0;
        switch (typeof EE) {
          case "string":
            return EE.length + 2;
          case "number":
            return String(EE).length;
          case "boolean":
            return EE ? 4 : 5;
          case "object": {
            if (qO(EE)) {
              let mE = 2;
              for (let XE = 0; EE.length > XE; XE++) {
                XE > 0 && (mE += 1);
                const uE = EE[XE];
                mE += cO(uE) || MO(uE) ? 4 : sl(uE)
              }
              return mE
            }
            const mE = EE;
            let XE = 2,
              uE = !0;
            for (const EE in mE) {
              if (!{}.hasOwnProperty.call(mE, EE)) continue;
              const OE = mE[EE];
              cO(OE) || (uE || (XE += 1), uE = !1, XE += EE.length + 3 + sl(OE))
            }
            return XE
          }
          default:
            return 0
        }
      }

      function Rl(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (EE.size >= mE && EE.data.length > 1) {
          const mE = Math.floor(EE.data.length / 2),
            XE = EE.sizes.slice(0, mE),
            uE = EE.sizes.slice(mE);
          return [Rl({
            size: XE.reduce(((EE, mE) => EE + mE), 0),
            data: EE.data.slice(0, mE),
            sizes: XE,
            sessionId: EE.sessionId,
            windowId: EE.windowId
          }), Rl({
            size: uE.reduce(((EE, mE) => EE + mE), 0),
            data: EE.data.slice(mE),
            sizes: uE,
            sessionId: EE.sessionId,
            windowId: EE.windowId
          })].flatMap((EE => EE))
        }
        return [EE]
      }
      var Bl = Uint8Array,
        fl = Uint16Array,
        Kl = Uint32Array,
        gl = new Bl([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        Wl = new Bl([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        xl = new Bl([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        Nl = function(EE, mE) {
          for (var XE = new fl(31), uE = 0; 31 > uE; ++uE) XE[uE] = mE += 1 << EE[uE - 1];
          var OE = new Kl(XE[30]);
          for (uE = 1; 30 > uE; ++uE)
            for (var pE = XE[uE]; XE[uE + 1] > pE; ++pE) OE[pE] = pE - XE[uE] << 5 | uE;
          return [XE, OE]
        },
        Fl = Nl(gl, 2),
        wl = Fl[1];
      Fl[0][28] = 258, wl[258] = 28;
      for (var Gl = Nl(Wl, 0)[1], vl = new fl(32768), nl = 0; 32768 > nl; ++nl) {
        var Vl = (43690 & nl) >>> 1 | (21845 & nl) << 1;
        vl[nl] = ((65280 & (Vl = (61680 & (Vl = (52428 & Vl) >>> 2 | (13107 & Vl) << 2)) >>> 4 | (3855 & Vl) << 4)) >>> 8 | (255 & Vl) << 8) >>> 1
      }
      var Yl = function(EE, mE, XE) {
          for (var uE = EE.length, OE = 0, pE = new fl(mE); uE > OE; ++OE) ++pE[EE[OE] - 1];
          var lE, UE = new fl(mE);
          for (OE = 0; mE > OE; ++OE) UE[OE] = UE[OE - 1] + pE[OE - 1] << 1;
          if (XE) {
            lE = new fl(1 << mE);
            var DE = 15 - mE;
            for (OE = 0; uE > OE; ++OE)
              if (EE[OE])
                for (var qE = OE << 4 | EE[OE], CE = mE - EE[OE], IE = UE[EE[OE] - 1]++ << CE, cE = IE | (1 << CE) - 1; cE >= IE; ++IE) lE[vl[IE] >>> DE] = qE
          } else
            for (lE = new fl(uE), OE = 0; uE > OE; ++OE) lE[OE] = vl[UE[EE[OE] - 1]++] >>> 15 - EE[OE];
          return lE
        },
        kl = new Bl(288);
      for (nl = 0; 144 > nl; ++nl) kl[nl] = 8;
      for (nl = 144; 256 > nl; ++nl) kl[nl] = 9;
      for (nl = 256; 280 > nl; ++nl) kl[nl] = 7;
      for (nl = 280; 288 > nl; ++nl) kl[nl] = 8;
      var rl = new Bl(32);
      for (nl = 0; 32 > nl; ++nl) rl[nl] = 5;
      var Zl = Yl(kl, 9, 0),
        dl = Yl(rl, 5, 0),
        al = function(EE) {
          return (EE / 8 | 0) + (7 & EE && 1)
        },
        tl = function(EE, mE, XE) {
          (null == mE || 0 > mE) && (mE = 0), (null == XE || XE > EE.length) && (XE = EE.length);
          var uE = new(EE instanceof fl ? fl : EE instanceof Kl ? Kl : Bl)(XE - mE);
          return uE.set(EE.subarray(mE, XE)), uE
        },
        EU = function(EE, mE, XE) {
          var uE = mE / 8 | 0;
          EE[uE] |= XE <<= 7 & mE, EE[uE + 1] |= XE >>> 8
        },
        mU = function(EE, mE, XE) {
          var uE = mE / 8 | 0;
          EE[uE] |= XE <<= 7 & mE, EE[uE + 1] |= XE >>> 8, EE[uE + 2] |= XE >>> 16
        },
        XU = function(EE, mE) {
          for (var XE = [], uE = 0; EE.length > uE; ++uE) EE[uE] && XE.push({
            s: uE,
            f: EE[uE]
          });
          var OE = XE.length,
            pE = XE.slice();
          if (!OE) return [new Bl(0), 0];
          if (1 == OE) {
            var lE = new Bl(XE[0].s + 1);
            return lE[XE[0].s] = 1, [lE, 1]
          }
          XE.sort((function(EE, mE) {
            return EE.f - mE.f
          })), XE.push({
            s: -1,
            f: 25001
          });
          var UE = XE[0],
            DE = XE[1],
            qE = 0,
            CE = 1,
            IE = 2;
          for (XE[0] = {
              s: -1,
              f: UE.f + DE.f,
              l: UE,
              r: DE
            }; CE != OE - 1;) UE = XE[XE[IE].f > XE[qE].f ? qE++ : IE++], DE = XE[qE != CE && XE[IE].f > XE[qE].f ? qE++ : IE++], XE[CE++] = {
            s: -1,
            f: UE.f + DE.f,
            l: UE,
            r: DE
          };
          var cE = pE[0].s;
          for (uE = 1; OE > uE; ++uE) pE[uE].s > cE && (cE = pE[uE].s);
          var LE = new fl(cE + 1),
            ME = uU(XE[CE - 1], LE, 0);
          if (ME > mE) {
            uE = 0;
            var eE = 0,
              AE = ME - mE,
              PE = 1 << AE;
            for (pE.sort((function(EE, mE) {
                return LE[mE.s] - LE[EE.s] || EE.f - mE.f
              })); OE > uE; ++uE) {
              var oE = pE[uE].s;
              if (mE >= LE[oE]) break;
              eE += PE - (1 << ME - LE[oE]), LE[oE] = mE
            }
            for (eE >>>= AE; eE > 0;) {
              var JE = pE[uE].s;
              mE > LE[JE] ? eE -= 1 << mE - LE[JE]++ - 1 : ++uE
            }
            for (; uE >= 0 && eE; --uE) {
              var TE = pE[uE].s;
              LE[TE] == mE && (--LE[TE], ++eE)
            }
            ME = mE
          }
          return [new Bl(LE), ME]
        },
        uU = function(EE, mE, XE) {
          return -1 == EE.s ? Math.max(uU(EE.l, mE, XE + 1), uU(EE.r, mE, XE + 1)) : mE[EE.s] = XE
        },
        OU = function(EE) {
          for (var mE = EE.length; mE && !EE[--mE];);
          for (var XE = new fl(++mE), uE = 0, OE = EE[0], pE = 1, lE = function(EE) {
              XE[uE++] = EE
            }, UE = 1; mE >= UE; ++UE)
            if (EE[UE] == OE && UE != mE) ++pE;
            else {
              if (!OE && pE > 2) {
                for (; pE > 138; pE -= 138) lE(32754);
                pE > 2 && (lE(pE > 10 ? pE - 11 << 5 | 28690 : pE - 3 << 5 | 12305), pE = 0)
              } else if (pE > 3) {
                for (lE(OE), --pE; pE > 6; pE -= 6) lE(8304);
                pE > 2 && (lE(pE - 3 << 5 | 8208), pE = 0)
              }
              for (; pE--;) lE(OE);
              pE = 1, OE = EE[UE]
            } return [XE.subarray(0, uE), mE]
        },
        pU = function(EE, mE) {
          for (var XE = 0, uE = 0; mE.length > uE; ++uE) XE += EE[uE] * mE[uE];
          return XE
        },
        lU = function(EE, mE, XE) {
          var uE = XE.length,
            OE = al(mE + 2);
          EE[OE] = 255 & uE, EE[OE + 1] = uE >>> 8, EE[OE + 2] = 255 ^ EE[OE], EE[OE + 3] = 255 ^ EE[OE + 1];
          for (var pE = 0; uE > pE; ++pE) EE[OE + pE + 4] = XE[pE];
          return 8 * (OE + 4 + uE)
        },
        UU = function(EE, mE, XE, uE, OE, pE, lE, UE, DE, qE, CE) {
          EU(mE, CE++, XE), ++OE[256];
          for (var IE = XU(OE, 15), cE = IE[0], LE = IE[1], ME = XU(pE, 15), eE = ME[0], AE = ME[1], PE = OU(cE), oE = PE[0], JE = PE[1], TE = OU(eE), yE = TE[0], bE = TE[1], HE = new fl(19), hE = 0; oE.length > hE; ++hE) HE[31 & oE[hE]]++;
          for (hE = 0; yE.length > hE; ++hE) HE[31 & yE[hE]]++;
          for (var jE = XU(HE, 7), zE = jE[0], QE = jE[1], SE = 19; SE > 4 && !zE[xl[SE - 1]]; --SE);
          var iE, sE, RE, BE, fE = qE + 5 << 3,
            KE = pU(OE, kl) + pU(pE, rl) + lE,
            gE = pU(OE, cE) + pU(pE, eE) + lE + 14 + 3 * SE + pU(HE, zE) + (2 * HE[16] + 3 * HE[17] + 7 * HE[18]);
          if (KE >= fE && gE >= fE) return lU(mE, CE, EE.subarray(DE, DE + qE));
          if (EU(mE, CE, 1 + (KE > gE)), CE += 2, KE > gE) {
            iE = Yl(cE, LE, 0), sE = cE, RE = Yl(eE, AE, 0), BE = eE;
            var WE = Yl(zE, QE, 0);
            for (EU(mE, CE, JE - 257), EU(mE, CE + 5, bE - 1), EU(mE, CE + 10, SE - 4), CE += 14, hE = 0; SE > hE; ++hE) EU(mE, CE + 3 * hE, zE[xl[hE]]);
            CE += 3 * SE;
            for (var xE = [oE, yE], NE = 0; 2 > NE; ++NE) {
              var FE = xE[NE];
              for (hE = 0; FE.length > hE; ++hE) EU(mE, CE, WE[wE = 31 & FE[hE]]), CE += zE[wE], wE > 15 && (EU(mE, CE, FE[hE] >>> 5 & 127), CE += FE[hE] >>> 12)
            }
          } else iE = Zl, sE = kl, RE = dl, BE = rl;
          for (hE = 0; UE > hE; ++hE)
            if (uE[hE] > 255) {
              var wE;
              mU(mE, CE, iE[257 + (wE = uE[hE] >>> 18 & 31)]), CE += sE[wE + 257], wE > 7 && (EU(mE, CE, uE[hE] >>> 23 & 31), CE += gl[wE]);
              var GE = 31 & uE[hE];
              mU(mE, CE, RE[GE]), CE += BE[GE], GE > 3 && (mU(mE, CE, uE[hE] >>> 5 & 8191), CE += Wl[GE])
            } else mU(mE, CE, iE[uE[hE]]), CE += sE[uE[hE]];
          return mU(mE, CE, iE[256]), CE + sE[256]
        },
        DU = new Kl([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        qU = (new Bl(0), function() {
          for (var EE = new Kl(256), mE = 0; 256 > mE; ++mE) {
            for (var XE = mE, uE = 9; --uE;) XE = (1 & XE && 3988292384) ^ XE >>> 1;
            EE[mE] = XE
          }
          return EE
        }()),
        CU = function(EE, mE, XE) {
          for (; XE; ++mE) EE[mE] = XE, XE >>>= 8
        };

      function IU(EE, mE) {
        var XE = "";
        if (!mE && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(EE);
        for (var uE = 0; EE.length > uE;) {
          var OE = EE[uE++];
          128 > OE || mE ? XE += String.fromCharCode(OE) : 224 > OE ? XE += String.fromCharCode((31 & OE) << 6 | 63 & EE[uE++]) : 240 > OE ? XE += String.fromCharCode((15 & OE) << 12 | (63 & EE[uE++]) << 6 | 63 & EE[uE++]) : (OE = ((15 & OE) << 18 | (63 & EE[uE++]) << 12 | (63 & EE[uE++]) << 6 | 63 & EE[uE++]) - 65536, XE += String.fromCharCode(55296 | OE >> 10, 56320 | 1023 & OE))
        }
        return XE
      }
      var cU = class {
        constructor(EE) {
          let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var XE, uE, OE, pE;
          this._rrweb = EE, this.it = mE, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const EE = Date.now(),
              mE = EE - this.ot;
            mE > 0 ? (this.ct = Math.min(this.dt, this.ct + mE / 1e3 * this.ht), this.ot = EE) : this.ot = EE
          }, this.ft = EE => {
            if (!this.rt[EE]) {
              var mE, XE;
              this.rt[EE] = !0;
              const uE = this.vt(EE);
              null === (mE = (XE = this.it).onBlockedNode) || void 0 === mE || mE.call(XE, EE, uE)
            }
          }, this.yt = EE => {
            const mE = this.vt(EE);
            if ("svg" !== (null == mE ? void 0 : mE.nodeName) && mE instanceof Element) {
              const EE = mE.closest("svg");
              if (EE) return [this._rrweb.mirror.getId(EE), EE]
            }
            return [EE, mE]
          }, this.vt = EE => this._rrweb.mirror.Qv(EE), this.bt = EE => {
            var mE, XE, uE, OE, pE, lE, UE, DE;
            return (null !== (mE = null === (XE = EE.removes) || void 0 === XE ? void 0 : XE.length) && void 0 !== mE ? mE : 0) + (null !== (uE = null === (OE = EE.attributes) || void 0 === OE ? void 0 : OE.length) && void 0 !== uE ? uE : 0) + (null !== (pE = null === (lE = EE.texts) || void 0 === lE ? void 0 : lE.length) && void 0 !== pE ? pE : 0) + (null !== (UE = null === (DE = EE.adds) || void 0 === DE ? void 0 : DE.length) && void 0 !== UE ? UE : 0)
          }, this.throttleMutations = EE => {
            if (3 !== EE.type || 0 !== EE.data.source) return EE;
            const mE = EE.data,
              XE = this.bt(mE);
            if (mE.attributes) {
              const EE = mE.attributes.length;
              mE.attributes = mE.attributes.filter((EE => {
                const [mE] = this.yt(EE.id);
                return !this.wt.consumeRateLimit(mE) && EE
              }));
              const XE = EE - mE.attributes.length;
              var uE, OE;
              XE > 0 && (null === (uE = (OE = this.it).onDroppedAttributeMutations) || void 0 === uE || uE.call(OE, XE))
            }
            const pE = this.bt(mE);
            if (0 === pE && XE !== pE) return;
            if (this.kt) return EE;
            this.ut();
            const lE = sl(EE);
            var UE, DE;
            return lE > this.ct ? (null === (UE = (DE = this.it).onDroppedOversizedMutation) || void 0 === UE || UE.call(DE, lE), void this._t()) : (this.ct -= lE, EE)
          }, this._t = () => {
            if (this.St) return;
            const EE = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var EE, mE;
              this.St = void 0, this.st = Date.now(), null === (EE = (mE = this.it).requestFullSnapshot) || void 0 === EE || EE.call(mE)
            }), EE)
          }, this.wt = new TO({
            bucketSize: null !== (XE = this.it.bucketSize) && void 0 !== XE ? XE : 100,
            refillRate: null !== (uE = this.it.refillRate) && void 0 !== uE ? uE : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: RO
          }), this.dt = null !== (OE = this.it.bytesBucketSize) && void 0 !== OE ? OE : 0, this.ht = null !== (pE = this.it.bytesRefillRate) && void 0 !== pE ? pE : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const lE = this.it.resyncIntervalMs;
          this.xt = AO(lE) && Number.isFinite(lE) && lE > 0 ? lE : 3e5
        }
        reset() {
          this.rt = {}, this.St && (clearTimeout(this.St), this.St = void 0), this.st = Date.now()
        }
        stop() {
          this.wt.stop(), this.reset(), this.ct = this.dt, this.ot = Date.now(), this.st = -1 / 0
        }
      };
      Math.trunc || (Math.trunc = function(EE) {
        return 0 > EE ? Math.ceil(EE) : Math.floor(EE)
      }), Number.isInteger || (Number.isInteger = function(EE) {
        return AO(EE) && isFinite(EE) && Math.floor(EE) === EE
      }), EO && !cO(EO.crypto) && crypto;
      let LU = null;
      const MU = {
        At() {
          if (!MO(LU)) return LU;
          if (LU = !0, cO(EO)) LU = !1;
          else try {
            const EE = "__support__";
            MU.$t(EE, "xyz"), '"xyz"' !== MU.Ot(EE) && (LU = !1), MU.Pt(EE)
          } catch (EE) {
            LU = !1
          }
          return LU
        },
        Lt(EE) {
          RO.error("sessionStorage error: ", EE)
        },
        Ot(EE) {
          try {
            return null == EO ? void 0 : EO.sessionStorage.getItem(EE)
          } catch (EE) {
            MU.Lt(EE)
          }
          return null
        },
        Dt(EE) {
          try {
            return JSON.parse(MU.Ot(EE)) || null
          } catch (EE) {}
          return null
        },
        $t(EE, mE) {
          try {
            return null == EO || EO.sessionStorage.setItem(EE, JSON.stringify(mE)), !0
          } catch (EE) {
            MU.Lt(EE)
          }
          return !1
        },
        Pt(EE) {
          try {
            null == EO || EO.sessionStorage.removeItem(EE)
          } catch (EE) {
            MU.Lt(EE)
          }
        }
      };
      iO.DEBUG = !1, iO.LIB_VERSION = "1.438.7", iO.LIB_NAME = "web";
      var eU = iO,
        AU = class {
          constructor(EE) {
            if (!EE.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = EE.get_property.bind(EE), this.Nt = EE.persistence.set_property.bind(EE.persistence)
          }
          trackSize(EE, mE) {
            this.Nt(kp, {
              sessionId: EE,
              size: this.currentTrackedSize(EE) + mE
            })
          }
          currentTrackedSize(EE) {
            const mE = this.Ft(kp);
            return IO(XE = mE) && LO(XE.sessionId) && AO(XE.size) && mE.sessionId === EE ? mE.size : 0;
            var XE
          }
        };

      function PU(EE, mE) {
        return function(EE) {
          let mE = 0;
          for (let XE = 0; EE.length > XE; XE++) mE = (mE << 5) - mE + EE.charCodeAt(XE), mE |= 0;
          return Math.abs(mE)
        }(EE) % 100 < JO(100 * mE, 0, 100, RO)
      }
      const oU = (EE, mE) => {
          if (!(EE => {
              try {
                new RegExp(EE)
              } catch (EE) {
                return !1
              }
              return !0
            })(mE)) return !1;
          try {
            return new RegExp(mE).test(EE)
          } catch (EE) {
            return !1
          }
        },
        JU = EE => EE.toLowerCase(),
        TU = {
          exact: (EE, mE) => mE.some((mE => EE.some((EE => mE === EE)))),
          is_not: (EE, mE) => mE.every((mE => EE.every((EE => mE !== EE)))),
          regex: (EE, mE) => mE.some((mE => EE.some((EE => oU(mE, EE))))),
          not_regex: (EE, mE) => mE.every((mE => EE.every((EE => !oU(mE, EE))))),
          icontains: (EE, mE) => mE.map(JU).some((mE => EE.map(JU).some((EE => mE.includes(EE))))),
          not_icontains: (EE, mE) => mE.map(JU).every((mE => EE.map(JU).every((EE => !mE.includes(EE))))),
          gt: (EE, mE) => mE.some((mE => {
            const XE = parseFloat(mE);
            return !isNaN(XE) && EE.some((EE => XE > parseFloat(EE)))
          })),
          lt: (EE, mE) => mE.some((mE => {
            const XE = parseFloat(mE);
            return !isNaN(XE) && EE.some((EE => XE < parseFloat(EE)))
          }))
        },
        yU = new Set(["is_not", "not_icontains", "not_regex"]);

      function bU(EE, mE, XE) {
        return !EE || 0 === EE.length || EE.every((EE => {
          const uE = "person" === EE.type ? XE : mE,
            OE = null == uE ? void 0 : uE[EE.key],
            pE = EE.operator || "exact";
          if (cO(OE) || MO(OE)) return yU.has(pE);
          const lE = TU[pE];
          return !!lE && !cO(EE.value) && !MO(EE.value) && lE(qO(EE.value) ? EE.value.map(String) : [String(EE.value)], qO(OE) ? OE.map(String) : [String(OE)])
        }))
      }
      const HU = BO("[SessionRecording]");

      function hU(EE, mE) {
        return mE ? EE : "!" + EE
      }

      function jU(EE, mE) {
        return EE === mE || EE !== "!" + mE && null
      }
      var zU = class {
          constructor(EE, mE, XE, uE, OE, pE, lE) {
            this._instance = EE, this.Y = mE, this.tt = XE, this.et = uE, this.qt = OE, this.jt = pE, this.Bt = lE, this.zt = null, this.Ht = Ql
          }
          onRemoteConfig(EE) {
            this.zt = AO(EE.sampleRate) ? EE.sampleRate : null, "any" === EE.triggerMatchType ? (this.Ut = new ol([this.tt, this.Y]), this.Ht = zl) : (this.Ut = new Jl([this.tt, this.Y]), this.Ht = Ql), this._instance.register_for_session({
              [tp]: EE.triggerMatchType
            }), this.Y.onConfig(EE), this.tt.onConfig(EE), this.et.onConfig(EE, ((EE, mE) => {
              this.qt("linked_flag_matched", {
                flag: EE,
                variant: mE
              }), this.Bt()
            }))
          }
          getStatus(EE) {
            return this.Ht({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: EE.isSampled,
              rrwebError: EE.rrwebError,
              urlTriggerMatching: EE.urlTriggerMatching,
              eventTriggerMatching: EE.eventTriggerMatching,
              linkedFlagMatching: EE.linkedFlagMatching,
              sessionId: EE.sessionId
            })
          }
          getMinimumDuration(EE) {
            const mE = this._instance.get_property("$session_recording_remote_config"),
              XE = null == mE ? void 0 : mE.minimumDurationMilliseconds;
            return AO(XE) ? XE : null
          }
          checkUrlTriggers(EE, mE, XE, uE) {
            this.Y.checkUrlTriggerConditions(mE, XE, uE, EE)
          }
          setupEventTriggerListeners(EE, mE, XE) {
            if (0 !== this.tt.K.length && eO(this.Wt)) return this.Wt = EE((EE => {
              try {
                this.tt.checkEventTriggerConditions(EE.event, XE, mE)
              } catch (EE) {
                HU.error("Could not activate event trigger", EE)
              }
            })), this.Wt
          }
          makeSamplingDecisions(EE) {
            var mE;
            const XE = this.zt;
            var uE, OE;
            if (!AO(XE)) return null === (uE = this._instance.persistence) || void 0 === uE || uE.unregister("$session_is_sampled"), void(null === (OE = this._instance.persistence) || void 0 === OE || OE.unregister("$replay_sample_rate"));
            const pE = this._instance.get_property(Gp),
              lE = this._instance.get_property("$replay_sample_rate"),
              UE = jU(pE, EE),
              DE = AO(lE) && lE !== XE,
              qE = cO(lE) && pE === EE,
              CE = DE || qE || !PO(UE),
              IE = CE ? PU(EE, XE) : UE;
            CE && (IE ? this.qt("sampled") : HU.warn(`Sample rate (${XE}) has determined that this sessionId (${EE}) will not be sent to the server.`)), null === (mE = this._instance.persistence) || void 0 === mE || mE.register({
              $session_is_sampled: hU(EE, IE),
              $replay_sample_rate: MO(lE) && pE === EE ? null : XE
            })
          }
          ensureSamplingDecision(EE) {
            if (!AO(this.zt)) return;
            const mE = this._instance.get_property(Gp);
            PO(jU(mE, EE)) || this.makeSamplingDecisions(EE)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var EE, mE, XE, uE, OE;
            null === (EE = this._instance.persistence) || void 0 === EE || EE.unregister("$session_recording_event_trigger_activated_session"), null === (mE = this._instance.persistence) || void 0 === mE || mE.unregister("$session_recording_url_trigger_activated_session"), null === (XE = this._instance.persistence) || void 0 === XE || XE.unregister("$session_is_sampled"), null === (uE = this._instance.persistence) || void 0 === uE || uE.unregister("$replay_sample_rate"), null === (OE = this._instance.persistence) || void 0 === OE || OE.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(EE) {}
          hasPendingTriggers(EE) {
            var mE;
            return (null === (mE = this.Ut) || void 0 === mE ? void 0 : mE.triggerStatus(EE)) === cl
          }
          getPendingTriggerConditions(EE) {
            return [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(EE)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(EE)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((EE => {
              let {
                status: mE
              } = EE;
              return mE === cl
            })).map((EE => {
              let {
                label: mE
              } = EE;
              return mE
            }))
          }
          stop() {
            var EE;
            null === (EE = this.Wt) || void 0 === EE || EE.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        QU = class {
          constructor(EE, mE, XE, uE, OE) {
            this._instance = EE, this.Y = mE, this.qt = XE, this.Vt = uE, this.Bt = OE, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(EE) {
            EE.triggerGroups && 0 !== EE.triggerGroups.length ? (this.Jt(EE.triggerGroups), this._instance.register_for_session({
              [tp]: "v2_trigger_groups",
              [El]: EE.triggerGroups.length
            }), this.Y.onConfig(EE)) : HU.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(EE) {
            return function(EE) {
              if (EE.rrwebError) return Cl;
              if (!EE.receivedFlags) return Dl;
              if (!EE.isRecordingEnabled) return pl;
              if (EE.urlTriggerMatching.urlBlocked) return ql;
              const mE = EE.triggerGroupMatchers,
                XE = EE.triggerGroupSamplingResults;
              if (0 === mE.length) return pl;
              let uE = !1,
                OE = !1;
              for (const pE of mE) {
                const mE = pE.triggerStatus(EE.sessionId);
                if ("trigger_activated" === mE) {
                  const EE = pE.group.id,
                    mE = XE.get(EE);
                  cO(mE) ? RO.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: EE
                  }) : !0 === mE && (OE = !0)
                } else "trigger_pending" === mE && (uE = !0)
              }
              return OE ? ll : uE ? Dl : pl
            }({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: EE.isSampled,
              rrwebError: EE.rrwebError,
              urlTriggerMatching: EE.urlTriggerMatching,
              eventTriggerMatching: EE.eventTriggerMatching,
              linkedFlagMatching: EE.linkedFlagMatching,
              sessionId: EE.sessionId,
              triggerGroupMatchers: this.Gt,
              triggerGroupSamplingResults: this.Qt,
              minimumDuration: this.getMinimumDuration(EE.sessionId)
            })
          }
          getMinimumDuration(EE) {
            let mE = null;
            for (const XE of this.Gt)
              if ("trigger_activated" === XE.triggerStatus(EE)) {
                const EE = XE.group.minDurationMs;
                AO(EE) && (MO(mE) || mE > EE) && (mE = EE)
              } return mE
          }
          checkUrlTriggers(EE, mE, XE, uE) {
            this.Y.checkUrlBlocklist(mE, XE);
            for (const OE of this.Gt) OE.checkUrlTriggerConditions(mE, XE, (mE => {
              this.Kt(OE, void 0) && (OE.activateTrigger(mE, EE), this.updateActiveTriggers(EE), this.Bt(mE))
            }), EE)
          }
          setupEventTriggerListeners(EE, mE, XE) {
            return this.Wt = EE((EE => {
              var XE;
              if (this.Zt) return HU.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (XE = this.Wt) || void 0 === XE || XE.call(this), void(this.Wt = void 0);
              try {
                for (const XE of this.Gt) XE.checkEventTriggerConditions(EE.event, (uE => {
                  if (!this.Kt(XE, EE.properties)) return;
                  const OE = (XE.group.conditions.events || []).filter((mE => mE.name === EE.event)),
                    pE = this._instance.get_property(vO);
                  OE.some((mE => !mE.properties || 0 === mE.properties.length || bU(mE.properties, EE.properties, pE))) && (XE.activateTrigger(uE, mE), this.updateActiveTriggers(mE), this.Bt(uE))
                }), mE)
              } catch (EE) {
                HU.error("Could not activate event trigger for trigger groups", EE)
              }
            })), this.Wt
          }
          makeSamplingDecisions(EE) {
            for (const XE of this.Gt) {
              var mE;
              const uE = XE.group,
                OE = uE.id,
                pE = uE.sampleRate,
                lE = "$posthog_sr_group_sampling_" + OE,
                UE = this._instance.get_property(lE);
              let DE = null,
                qE = !1,
                CE = !1,
                IE = !1;
              if (IO(UE)) {
                const mE = UE.sessionId,
                  XE = UE.sampleRate,
                  uE = UE.sampled;
                qE = "string" == typeof mE && mE !== EE, CE = AO(XE) && XE !== pE, DE = mE === EE && AO(XE) && XE === pE && PO(uE) ? uE : null
              } else DE = UE === EE || null, qE = "string" == typeof UE && UE !== EE, IE = UE === EE;
              const cE = qE || CE || IE || !PO(DE),
                LE = cE ? PU(EE + OE, pE) : DE;
              cE && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: OE,
                group_name: uE.name,
                sampleRate: pE,
                isSampled: LE
              }), this.Qt.set(OE, LE), null === (mE = this._instance.persistence) || void 0 === mE || mE.register({
                [lE]: {
                  sessionId: EE,
                  sampleRate: pE,
                  sampled: LE
                }
              })
            }
            this.updateActiveTriggers(EE)
          }
          ensureSamplingDecision(EE) {}
          onFlushComplete() {
            this.Zt = !0
          }
          clearConditionalRecordingPersistence() {
            var EE, mE, XE;
            null === (EE = this._instance.persistence) || void 0 === EE || EE.unregister("$session_is_sampled"), null === (mE = this._instance.persistence) || void 0 === mE || mE.unregister("$replay_sample_rate"), null === (XE = this._instance.persistence) || void 0 === XE || XE.unregister("$session_past_minimum_duration");
            for (const lE of this.Gt) {
              var uE, OE, pE;
              const EE = lE.group.id;
              null === (uE = this._instance.persistence) || void 0 === uE || uE.unregister("$posthog_sr_group_event_trigger_" + EE), null === (OE = this._instance.persistence) || void 0 === OE || OE.unregister("$posthog_sr_group_url_trigger_" + EE), null === (pE = this._instance.persistence) || void 0 === pE || pE.unregister("$posthog_sr_group_sampling_" + EE)
            }
          }
          updateActiveTriggers(EE) {
            const mE = [];
            for (const XE of this.Gt) {
              const uE = XE.group,
                OE = uE.id,
                pE = "trigger_activated" === XE.triggerStatus(EE),
                lE = !0 === this.Qt.get(OE);
              pE && mE.push({
                id: OE,
                name: uE.name,
                matched: !0,
                sampled: lE
              })
            }
            this._instance.register_for_session({
              [dp]: mE
            })
          }
          hasPendingTriggers(EE) {
            for (const mE of this.Gt)
              if ("trigger_pending" === mE.triggerStatus(EE)) return !0;
            return !1
          }
          getPendingTriggerConditions(EE) {
            return this.Gt.flatMap((mE => "trigger_pending" !== mE.triggerStatusNoSideEffects(EE) ? [] : mE.getPendingTriggerConditions(EE).map((EE => `trigger group "${mE.group.name}": ${EE}`))))
          }
          stop() {
            var EE;
            null === (EE = this.Wt) || void 0 === EE || EE.call(this), this.Wt = void 0, this.Gt.forEach((EE => EE.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(EE, mE) {
            const XE = EE.group.conditions.properties;
            return !XE || 0 === XE.length || bU(XE, mE, this._instance.get_property(vO))
          }
          Jt(EE) {
            this.Gt.forEach((EE => EE.stop())), this.Gt = [], this.Qt.clear();
            for (const mE of EE) {
              const EE = new jl(this._instance, mE, ((EE, XE) => {
                this.qt("linked_flag_matched", {
                  flag: EE,
                  variant: XE,
                  group_id: mE.id,
                  group_name: mE.name
                }), this.Bt()
              }));
              this.Gt.push(EE)
            }
          }
        };
      const SU = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        iU = 1e5,
        sU = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        RU = [],
        BU = () => !1,
        fU = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        KU = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        gU = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        WU = "Accommodation AdministrativeArea Country Place State".split(" "),
        xU = {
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
            potentialAction: KU,
            publisher: gU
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
            item: RU
          },
          Offer: {
            seller: gU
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
            manufacturer: gU,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: gU,
            areaServed: WU,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: RU
          }
        },
        NU = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), xU.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), xU.Event],
          [gU, xU.Organization],
          [WU, xU.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), xU.Product]
        ];

      function FU(EE, mE) {
        return UO.call(EE, mE) ? EE[mE] : void 0
      }

      function wU(EE) {
        const mE = typeof EE;
        return MO(EE) || "string" === mE || "number" === mE || "boolean" === mE
      }

      function GU(EE, mE) {
        return mE && function(EE) {
          return LO(EE) && /^(https?:\/\/|\/|\.\.?\/)/i.test(EE.trim())
        }(EE) ? mE(EE.trim()) || void 0 : EE
      }

      function vU(EE, mE) {
        return qO(EE) && EE.every(wU) ? EE.map((EE => GU(EE, mE))).filter((EE => !cO(EE))) : wU(EE) ? GU(EE, mE) : void 0
      }

      function nU(EE, mE) {
        if ("string" != typeof EE) return;
        const XE = EE.trim(),
          uE = XE.indexOf("#"),
          OE = 0 > uE ? XE : XE.slice(uE + 1);
        if (OE && !(0 > uE && (/^[a-z][a-z\d+.-]*:/i.test(XE) || XE.includes("/") || XE.includes("?")))) try {
          return mE(OE) ? OE : void 0
        } catch (EE) {
          return
        }
      }

      function VU(EE) {
        if (UO.call(xU, EE)) return xU[EE];
        for (const [mE, XE] of NU)
          if (mE.includes(EE)) return XE
      }

      function YU(EE, mE, XE) {
        Object.defineProperty(EE, mE, {
          configurable: !0,
          enumerable: !0,
          value: XE,
          writable: !0
        })
      }

      function kU(EE, mE, XE, uE) {
        if (qO(EE)) {
          const OE = EE.map((EE => kU(EE, mE, XE, uE))).filter((EE => !cO(EE)));
          return OE.length ? OE : void 0
        }
        return rU(EE, mE, XE, uE) || void 0
      }

      function rU(EE, mE, XE, uE) {
        if (!IO(EE) || ! function(EE) {
            return EE.remainingNodes ? (EE.remainingNodes--, !0) : (EE.exceeded = !0, !1)
          }(XE)) return null;
        const OE = FU(EE, "@type"),
          pE = function(EE) {
            const mE = new Set,
              XE = "string" == typeof EE ? [EE] : qO(EE) ? EE : [],
              uE = [];
            for (const OE of XE) {
              if ("string" != typeof OE) continue;
              const EE = OE.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= EE.length && sU.test(EE) && !mE.has(EE) && (mE.add(EE), uE.push(EE), 20 === uE.length)) break
            }
            return uE
          }(OE),
          lE = pE.filter((EE => !!VU(EE) && (!uE || !uE.length || uE.includes(EE)))),
          UE = {};
        for (const qE of fU) {
          const uE = "@type" === qE ? pE.length ? "string" == typeof OE ? pE[0] : pE : void 0 : "@id" === qE ? nU(FU(EE, qE), mE) : vU(FU(EE, qE), XE.maskUrl);
          cO(uE) || YU(UE, qE, uE)
        }
        for (const qE of lE) {
          const uE = VU(qE);
          for (const OE of Object.keys(uE)) {
            const pE = FU(EE, OE),
              lE = uE[OE];
            if (!0 === lE) {
              const EE = vU(pE, XE.maskUrl);
              cO(EE) || YU(UE, OE, EE)
            } else {
              const EE = kU(pE, mE, XE, lE);
              cO(EE) || YU(UE, OE, EE)
            }
          }
        }
        const DE = kU(FU(EE, "@graph"), mE, XE);
        return cO(DE) || YU(UE, "@graph", DE), Object.keys(UE).length ? UE : null
      }

      function ZU(EE, mE, XE) {
        if (!IO(EE)) return null;
        const OE = FU(EE, "@context");
        if ("string" != typeof OE || !/^https?:\/\/schema\.org\/?$/.test(OE)) return null;
        const pE = rU(EE, mE, XE);
        return pE ? uE({
          "@context": "https://schema.org"
        }, pE) : null
      }

      function dU(EE) {
        var mE;
        return "SCRIPT" === EE.nodeName && "application/ld+json" === (null === (mE = EE.getAttribute("type")) || void 0 === mE ? void 0 : mE.trim().toLowerCase())
      }

      function aU(EE, mE, XE) {
        if ("string" == typeof mE ? EE.classList.contains(mE) : mE && Array.from(EE.classList).some((EE => (mE.lastIndex = 0, mE.test(EE))))) return !0;
        try {
          return !!XE && EE.matches(XE)
        } catch (EE) {
          return !1
        }
      }

      function tU(EE, mE, XE) {
        for (let uE = EE; uE;) {
          if (aU(uE, mE, XE)) return !0;
          const EE = uE.parentNode;
          uE = uE.parentElement || (EE && EE.nodeType === EE.DOCUMENT_FRAGMENT_NODE ? EE.host : null)
        }
        return !1
      }

      function ED(EE) {
        return dU(EE) ? [EE] : EE.nodeType !== EE.ELEMENT_NODE ? [] : Array.from(EE.querySelectorAll("script")).filter(dU)
      }

      function mD(EE) {
        return IO(EE) ? EE.network_timing : EE
      }
      const XD = BO("[SessionRecording]"),
        uD = [1, 2, 3, 4, 5, 6, 7, 12],
        OD = EE => ({
          rrwebMethod: EE,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function pD() {
        var EE;
        return null == pO || null === (EE = pO.__PosthogExtensions__) || void 0 === EE ? void 0 : EE.rrweb
      }

      function lD() {
        var EE;
        return null === (EE = pD()) || void 0 === EE ? void 0 : EE.record
      }

      function UD(EE) {
        try {
          return JSON.stringify(EE)
        } catch (mE) {
          if (mE instanceof RangeError) throw mE;
          return JSON.stringify(EE, Sl())
        }
      }

      function DD(EE) {
        return IU(function(EE, mE) {
          void 0 === mE && (mE = {});
          var XE = function() {
              var EE = 4294967295;
              return {
                p(mE) {
                  for (var XE = EE, uE = 0; mE.length > uE; ++uE) XE = qU[255 & XE ^ mE[uE]] ^ XE >>> 8;
                  EE = XE
                },
                d: () => 4294967295 ^ EE
              }
            }(),
            uE = EE.length;
          XE.p(EE);
          var OE, pE, lE, UE, DE = (UE = 10 + ((OE = mE).filename && OE.filename.length + 1 || 0), function(EE, mE, XE, uE, OE, pE) {
              var lE = EE.length,
                UE = new Bl(uE + lE + 5 * (1 + Math.floor(lE / 7e3)) + 8),
                DE = UE.subarray(uE, UE.length - 8),
                qE = 0;
              if (!mE || 8 > lE)
                for (var CE = 0; lE >= CE; CE += 65535) {
                  var IE = CE + 65535;
                  lE > IE ? qE = lU(DE, qE, EE.subarray(CE, IE)) : (DE[CE] = pE, qE = lU(DE, qE, EE.subarray(CE, lE)))
                } else {
                  for (var cE = DU[mE - 1], LE = cE >>> 13, ME = 8191 & cE, eE = (1 << XE) - 1, AE = new fl(32768), PE = new fl(eE + 1), oE = Math.ceil(XE / 3), JE = 2 * oE, TE = function(mE) {
                      return (EE[mE] ^ EE[mE + 1] << oE ^ EE[mE + 2] << JE) & eE
                    }, yE = new Kl(25e3), bE = new fl(288), HE = new fl(32), hE = 0, jE = 0, zE = (CE = 0, 0), QE = 0, SE = 0; lE > CE; ++CE) {
                    var iE = TE(CE),
                      sE = 32767 & CE,
                      RE = PE[iE];
                    if (AE[sE] = RE, PE[iE] = sE, CE >= QE) {
                      var BE = lE - CE;
                      if ((hE > 7e3 || zE > 24576) && BE > 423) {
                        qE = UU(EE, DE, 0, yE, bE, HE, jE, zE, SE, CE - SE, qE), zE = hE = jE = 0, SE = CE;
                        for (var fE = 0; 286 > fE; ++fE) bE[fE] = 0;
                        for (fE = 0; 30 > fE; ++fE) HE[fE] = 0
                      }
                      var KE = 2,
                        gE = 0,
                        WE = ME,
                        xE = sE - RE & 32767;
                      if (BE > 2 && iE == TE(CE - xE))
                        for (var NE = Math.min(LE, BE) - 1, FE = Math.min(32767, CE), wE = Math.min(258, BE); FE >= xE && --WE && sE != RE;) {
                          if (EE[CE + KE] == EE[CE + KE - xE]) {
                            for (var GE = 0; wE > GE && EE[CE + GE] == EE[CE + GE - xE]; ++GE);
                            if (GE > KE) {
                              if (KE = GE, gE = xE, GE > NE) break;
                              var vE = Math.min(xE, GE - 2),
                                nE = 0;
                              for (fE = 0; vE > fE; ++fE) {
                                var VE = CE - xE + fE + 32768 & 32767,
                                  YE = VE - AE[VE] + 32768 & 32767;
                                YE > nE && (nE = YE, RE = VE)
                              }
                            }
                          }
                          xE += (sE = RE) - (RE = AE[sE]) + 32768 & 32767
                        }
                      if (gE) {
                        yE[zE++] = 268435456 | wl[KE] << 18 | Gl[gE];
                        var kE = 31 & wl[KE],
                          rE = 31 & Gl[gE];
                        jE += gl[kE] + Wl[rE], ++bE[257 + kE], ++HE[rE], QE = CE + KE, ++hE
                      } else yE[zE++] = EE[CE], ++bE[EE[CE]]
                    }
                  }
                  qE = UU(EE, DE, pE, yE, bE, HE, jE, zE, SE, CE - SE, qE)
                }
              return tl(UE, 0, uE + al(qE) + 8)
            }(pE = EE, null == (lE = mE).level ? 6 : lE.level, null == lE.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(pE.length)))) : 12 + lE.mem, UE, 0, !0)),
            qE = DE.length;
          return function(EE, mE) {
            var XE = mE.filename;
            if (EE[0] = 31, EE[1] = 139, EE[2] = 8, EE[8] = 2 > mE.level ? 4 : 9 == mE.level ? 2 : 0, EE[9] = 3, 0 != mE.mtime && CU(EE, 4, Math.floor(new Date(mE.mtime || Date.now()) / 1e3)), XE) {
              EE[3] = 8;
              for (var uE = 0; XE.length >= uE; ++uE) EE[uE + 10] = XE.charCodeAt(uE)
            }
          }(DE, mE), CU(DE, qE - 8, XE.d()), CU(DE, qE - 4, uE), DE
        }(function(EE) {
          var mE = EE.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(EE);
          for (var XE = new Bl(EE.length + (EE.length >>> 1)), uE = 0, OE = function(EE) {
              XE[uE++] = EE
            }, pE = 0; mE > pE; ++pE) {
            if (uE + 5 > XE.length) {
              var lE = new Bl(uE + 8 + (mE - pE << 1));
              lE.set(XE), XE = lE
            }
            var UE = EE.charCodeAt(pE);
            128 > UE ? OE(UE) : 2048 > UE ? (OE(192 | UE >>> 6), OE(128 | 63 & UE)) : UE > 55295 && 57344 > UE ? (OE(240 | (UE = 65536 + (1047552 & UE) | 1023 & EE.charCodeAt(++pE)) >>> 18), OE(128 | UE >>> 12 & 63), OE(128 | UE >>> 6 & 63), OE(128 | 63 & UE)) : (OE(224 | UE >>> 12), OE(128 | UE >>> 6 & 63), OE(128 | 63 & UE))
          }
          return tl(XE, 0, uE)
        }(UD(EE))), !0)
      }

      function qD(EE) {
        return CD.apply(this, arguments)
      }

      function CD() {
        return CD = pE((function*(EE) {
          const mE = yield function(EE) {
            return QO.apply(this, arguments)
          }(UD(EE), eU.DEBUG, {
            rethrow: !0
          });
          return IU(new Uint8Array(yield mE.arrayBuffer()), !0)
        })), CD.apply(this, arguments)
      }
      let ID, cD;
      const LD = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let MD = !1;

      function eD(EE) {
        var mE;
        return qO(EE) && 0 === EE.length ? (ID = null !== (mE = ID) && void 0 !== mE ? mE : DD([]), ID) : DD(EE)
      }

      function AD(EE) {
        return PD.apply(this, arguments)
      }

      function PD() {
        return (PD = pE((function*(EE) {
          var mE;
          return qO(EE) && 0 === EE.length ? ID || (cD = null !== (mE = cD) && void 0 !== mE ? mE : qD([]).then((EE => (ID = EE, EE))).catch((EE => {
            throw ID = void 0, cD = void 0, EE
          })), cD) : qD(EE)
        }))).apply(this, arguments)
      }

      function oD(EE) {
        return LD && !MD && function(EE) {
          return 2 === EE.type || 3 === EE.type && (0 === EE.data.source || 8 === EE.data.source)
        }(EE)
      }

      function JD(EE) {
        return {
          event: EE,
          size: sl(EE)
        }
      }

      function TD(EE, mE) {
        return uE(uE({}, EE), {}, {
          data: mE,
          cv: "2024-10"
        })
      }

      function yD(EE, mE) {
        return uE(uE({}, EE), {}, {
          cv: "2024-10",
          data: uE(uE({}, EE.data), mE)
        })
      }

      function bD(EE) {
        try {
          if (2 === EE.type) return JD(TD(EE, DD(EE.data)));
          if (3 === EE.type && 0 === EE.data.source) return JD(yD(EE, {
            texts: eD(EE.data.texts),
            attributes: eD(EE.data.attributes),
            removes: eD(EE.data.removes),
            adds: eD(EE.data.adds)
          }));
          if (3 === EE.type && 8 === EE.data.source) return JD(yD(EE, {
            adds: EE.data.adds ? DD(EE.data.adds) : void 0,
            removes: EE.data.removes ? DD(EE.data.removes) : void 0
          }))
        } catch (EE) {
          XD.warn("could not compress event - will use uncompressed event", EE)
        }
        return {
          event: EE,
          size: il(EE)
        }
      }

      function HD() {
        return (HD = pE((function*(EE) {
          try {
            if (2 === EE.type) return JD(TD(EE, yield qD(EE.data)));
            if (3 === EE.type && 0 === EE.data.source) {
              const [mE, XE, uE, OE] = yield Promise.all([AD(EE.data.texts), AD(EE.data.attributes), AD(EE.data.removes), AD(EE.data.adds)]);
              return JD(yD(EE, {
                texts: mE,
                attributes: XE,
                removes: uE,
                adds: OE
              }))
            }
            if (3 === EE.type && 8 === EE.data.source) {
              const [mE, XE] = yield Promise.all([EE.data.adds ? qD(EE.data.adds) : void 0, EE.data.removes ? qD(EE.data.removes) : void 0]);
              return JD(yD(EE, {
                adds: mE,
                removes: XE
              }))
            }
          } catch (mE) {
            return (EE => {
              if (!EE || "object" != typeof EE) return !1;
              const mE = "name" in EE ? String(EE.name) : "";
              return (EE => !(!EE || "object" != typeof EE) && "NotReadableError" === ("name" in EE ? String(EE.name) : ""))(EE) || mE === bO
            })(mE) && (MD = !0), XD.warn("could not compress event asynchronously - trying synchronous compression", mE), bD(EE)
          }
          return {
            event: EE,
            size: il(EE)
          }
        }))).apply(this, arguments)
      }

      function hD(EE, mE) {
        return 5 === EE.type && EE.data.tag === mE
      }

      function jD(EE) {
        return hD(EE, "sessionIdle")
      }

      function zD(EE) {
        return hD(EE, "$session_ending")
      }

      function QD(EE) {
        return hD(EE, "$session_starting")
      }
      var SD = class {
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
          return jU(this._instance.get_property(Gp), this.sessionId)
        }
        get zt() {
          var EE;
          const mE = null === (EE = this.ne) || void 0 === EE ? void 0 : EE.sampleRate;
          return AO(mE) ? mE : null
        }
        get ie() {
          var EE, mE;
          return null !== (EE = null === (mE = this.re) || void 0 === mE ? void 0 : mE.getMinimumDuration(this.sessionId)) && void 0 !== EE ? EE : null
        }
        constructor(EE, mE) {
          this._instance = EE, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (EE, mE, XE) => {
            var uE, OE, pE, lE;
            if (!XE) return;
            if (EE === this.Xt && mE === this.je) return;
            const UE = !XE.noSessionId && (XE.activityTimeout || XE.sessionPastMaximumLength),
              DE = this.Xt,
              qE = this.je;
            var CE;
            if (UE && this.Vt("$session_ending", {
                currentSessionId: DE,
                currentWindowId: qE,
                nextSessionId: EE,
                nextWindowId: mE,
                changeReason: XE,
                lastActivityTimestamp: this.le,
                flushed_size: null === (CE = this.Be) || void 0 === CE ? void 0 : CE.currentTrackedSize(DE)
              }), null === (uE = this._instance.persistence) || void 0 === uE || uE.unregister("$debug_first_full_snapshot_timestamp"), null === (OE = pD()) || void 0 === OE || null === (pE = OE.resetMaxDepthState) || void 0 === pE || pE.call(OE), this.Vt("$session_id_change", {
                sessionId: EE,
                windowId: mE,
                changeReason: XE
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === EE && this.je === mE)) {
              const mE = this.Xt !== EE && !1 !== this.de;
              this.de = "unknown", this.He(mE)
            }
            UE && this.Vt("$session_starting", {
              previousSessionId: DE,
              previousWindowId: qE,
              nextSessionId: EE,
              nextWindowId: mE,
              changeReason: XE,
              lastActivityTimestamp: this.le
            }), null === (lE = this.re) || void 0 === lE || lE.makeSamplingDecisions(EE)
          }, this.Ue = !1, this.We = () => {
            var EE;
            return (null === (EE = this._instance.persistence) || void 0 === EE ? void 0 : EE.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var EE, mE;
            if (0 === this.Rt.data.length) return null;
            const XE = null === (EE = this.Rt.data[0]) || void 0 === EE ? void 0 : EE.timestamp,
              uE = null === (mE = this.Rt.data[this.Rt.data.length - 1]) || void 0 === mE ? void 0 : mE.timestamp;
            return AO(XE) && AO(uE) ? uE - XE : null
          }, this.Ge = () => {
            var EE, mE;
            const XE = this.ie;
            if (!AO(XE)) return !1;
            if (null === (EE = null === (mE = this._instance.config.session_recording) || void 0 === mE ? void 0 : mE.strictMinimumDuration) || void 0 === EE || !EE) {
              const EE = this.Qe;
              return AO(EE) && EE >= 0 && XE > EE
            }
            if (this.We()) return !1;
            const uE = this.Ve();
            return !!MO(uE) || XE > uE || (null === (OE = this._instance.persistence) || void 0 === OE || OE.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var OE
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == XO ? void 0 : XO.visibilityState) && ("visible" === XO.visibilityState && (this.Je = !0), this.Vt("window " + XO.visibilityState, {}))
          }, this.Je = null == mE || mE;
          const {
            sessionId: XE,
            windowId: uE,
            sessionStartTimestamp: OE
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = XE, this.je = uE, this._sessionStartTimestamp = OE, this.et = new Hl(this._instance), this.Y = new bl(this._instance), this.tt = new hl(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || XD.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new AU(this._instance)
        }
        setDocumentWasEverVisible(EE) {
          EE && (this.Je = !0)
        }
        get ln() {
          var EE, mE, XE, uE, OE, pE, lE, UE, DE;
          const qE = null === (EE = this.ne) || void 0 === EE ? void 0 : EE.masking,
            CE = {
              maskAllInputs: null === (mE = this._instance.config.session_recording) || void 0 === mE ? void 0 : mE.maskAllInputs,
              maskTextSelector: null === (XE = this._instance.config.session_recording) || void 0 === XE ? void 0 : XE.maskTextSelector,
              blockSelector: null === (uE = this._instance.config.session_recording) || void 0 === uE ? void 0 : uE.blockSelector,
              maskAllElementAttributes: null === (OE = this._instance.config.session_recording) || void 0 === OE ? void 0 : OE.maskAllElementAttributes
            },
            IE = null !== (pE = null == CE ? void 0 : CE.maskAllInputs) && void 0 !== pE ? pE : null == qE ? void 0 : qE.maskAllInputs,
            cE = null !== (lE = null == CE ? void 0 : CE.maskTextSelector) && void 0 !== lE ? lE : null == qE ? void 0 : qE.maskTextSelector,
            LE = null !== (UE = null == CE ? void 0 : CE.blockSelector) && void 0 !== UE ? UE : null == qE ? void 0 : qE.blockSelector,
            ME = null !== (DE = null == CE ? void 0 : CE.maskAllElementAttributes) && void 0 !== DE ? DE : null == qE ? void 0 : qE.maskAllElementAttributes;
          return cO(IE) && cO(cE) && cO(LE) && cO(ME) ? void 0 : {
            maskAllInputs: null == IE || IE,
            maskTextSelector: cE,
            blockSelector: LE,
            maskAllElementAttributes: ME
          }
        }
        un() {
          var EE;
          if (this.xe) return;
          const mE = null === (EE = this.ne) || void 0 === EE ? void 0 : EE.masking;
          if (eO(mE)) return;
          const XE = this._instance.config.session_recording,
            uE = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((EE => {
              const uE = null == XE ? void 0 : XE[EE],
                OE = mE[EE];
              return !cO(uE) && uE !== OE
            }));
          0 !== uE.length && (this.xe = !0, XD.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + uE.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == XE ? void 0 : XE.maskAllInputs,
              maskTextSelector: null == XE ? void 0 : XE.maskTextSelector,
              blockSelector: null == XE ? void 0 : XE.blockSelector,
              maskAllElementAttributes: null == XE ? void 0 : XE.maskAllElementAttributes
            },
            project: mE
          }))
        }
        get cn() {
          var EE;
          return JO(null === (EE = this._instance.config.session_recording.canvasCapture) || void 0 === EE ? void 0 : EE.resolutionScale, .1, 1, BO("canvas recording resolution scale"), 1)
        }
        get dn() {
          var EE, mE, XE, uE, OE, pE, lE;
          const UE = this._instance.config.session_recording.captureCanvas,
            DE = null === (EE = this.ne) || void 0 === EE ? void 0 : EE.canvasRecording,
            qE = null !== (mE = null !== (XE = null == UE ? void 0 : UE.recordCanvas) && void 0 !== XE ? XE : null == DE ? void 0 : DE.enabled) && void 0 !== mE && mE,
            CE = null !== (uE = null !== (OE = null == UE ? void 0 : UE.canvasFps) && void 0 !== OE ? OE : null == DE ? void 0 : DE.fps) && void 0 !== uE ? uE : 4;
          let IE = null !== (pE = null !== (lE = null == UE ? void 0 : UE.canvasQuality) && void 0 !== lE ? lE : null == DE ? void 0 : DE.quality) && void 0 !== pE ? pE : .4;
          if ("string" == typeof IE) {
            const EE = parseFloat(IE);
            IE = isNaN(EE) ? .4 : EE
          }
          return {
            enabled: qE,
            fps: JO(CE, 0, 12, BO("canvas recording fps"), 4),
            quality: JO(IE, 0, 1, BO("canvas recording quality"), .4)
          }
        }
        get hn() {
          var EE;
          const mE = !!(null === (EE = this.ne) || void 0 === EE ? void 0 : EE.consoleLogRecordingEnabled),
            XE = this._instance.config.enable_recording_console_log;
          return null != XE ? XE : mE
        }
        get eI() {
          var EE, mE, XE;
          const uE = null === (EE = this.ne) || void 0 === EE ? void 0 : EE.networkPayloadCapture,
            OE = {
              recordHeaders: null === (mE = this._instance.config.session_recording) || void 0 === mE ? void 0 : mE.recordHeaders,
              recordBody: null === (XE = this._instance.config.session_recording) || void 0 === XE ? void 0 : XE.recordBody
            },
            pE = (null == OE ? void 0 : OE.recordHeaders) || (null == uE ? void 0 : uE.recordHeaders),
            lE = (null == OE ? void 0 : OE.recordBody) || (null == uE ? void 0 : uE.recordBody),
            UE = mD(this._instance.config.capture_performance),
            DE = mD(null == uE ? void 0 : uE.capturePerformance),
            qE = !!(PO(UE) ? UE : DE);
          return pE || lE || qE ? {
            recordHeaders: pE,
            recordBody: lE,
            recordPerformance: qE
          } : void 0
        }
        vn() {
          var EE, mE;
          const XE = [],
            OE = null === (EE = pO.__PosthogExtensions__) || void 0 === EE || null === (EE = EE.rrwebPlugins) || void 0 === EE ? void 0 : EE.getRecordConsolePlugin;
          OE && this.hn && XE.push(OE());
          const pE = null === (mE = pO.__PosthogExtensions__) || void 0 === mE || null === (mE = mE.rrwebPlugins) || void 0 === mE ? void 0 : mE.getRecordNetworkPlugin;
          if (this.eI && CO(pE))
            if (!gO.includes(uO.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const EE = CO(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              XE.push(pE(uE(uE({}, ((EE, mE, XE) => {
                const OE = {
                    payloadSizeLimitBytes: Ep.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...Ep.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...mE.payloadHostDenyList || [], ...Ep.payloadHostDenyList]
                  },
                  pE = !1 !== EE.session_recording.recordHeaders && mE.recordHeaders,
                  lE = !1 !== EE.session_recording.recordBody && mE.recordBody,
                  UE = !1 !== EE.capture_performance && mE.recordPerformance,
                  DE = (EE => {
                    const mE = tO(EE);
                    return EE => ((null == EE ? void 0 : EE.requestBody) && (EE.requestBody = Up(EE.requestBody, EE.requestHeaders, mE, "Request")), (null == EE ? void 0 : EE.responseBody) && (EE.responseBody = Up(EE.responseBody, EE.responseHeaders, mE, "Response")), EE)
                  })(OE),
                  qE = mE => {
                    return DE(((EE, mE, XE) => {
                      var uE;
                      if (null == XE ? void 0 : XE(EE.name)) return;
                      const OE = WO(EE.name);
                      let pE = 0 === mE.indexOf("http") ? null === (uE = WO(mE)) || void 0 === uE ? void 0 : uE.pathname : mE;
                      "/" === pE && (pE = "");
                      const lE = null == OE ? void 0 : OE.pathname.replace(pE || "", "");
                      return OE && lE && lp.some((EE => 0 === lE.indexOf(EE))) ? void 0 : EE
                    })((pp((uE = mE).requestHeaders), pp(uE.responseHeaders), uE), EE.api_host, XE));
                    var uE
                  },
                  CE = CO(EE.session_recording.maskNetworkRequestFn);
                return CE && CO(EE.session_recording.maskCapturedNetworkRequestFn) ? RO.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : CE && (EE.session_recording.maskCapturedNetworkRequestFn = mE => {
                  const XE = EE.session_recording.maskNetworkRequestFn({
                    url: mE.name
                  });
                  return !XE && mE.isInitial ? XE : uE(uE({}, mE), {}, {
                    name: null == XE ? void 0 : XE.url
                  })
                }), OE.maskRequestFn = CO(EE.session_recording.maskCapturedNetworkRequestFn) ? mE => {
                  var XE, uE;
                  const OE = qE(mE);
                  if (!OE) return;
                  const pE = OE.isInitial ? {
                      name: "",
                      entryType: OE.entryType,
                      startTime: OE.startTime,
                      duration: OE.duration,
                      endTime: OE.endTime,
                      timeOrigin: OE.timeOrigin,
                      timestamp: OE.timestamp,
                      isInitial: !0
                    } : void 0,
                    lE = null === (XE = (uE = EE.session_recording).maskCapturedNetworkRequestFn) || void 0 === XE ? void 0 : XE.call(uE, OE);
                  return eO(lE) && pE ? (qp.add(pE), pE) : null != lE ? lE : void 0
                } : EE => function(EE) {
                  if (!cO(EE)) return EE.requestBody = Dp(EE.requestBody, "Request"), EE.responseBody = Dp(EE.responseBody, "Response"), EE
                }(qE(EE)), uE(uE(uE({}, Ep), OE), {}, {
                  recordHeaders: pE,
                  recordBody: lE,
                  recordPerformance: UE,
                  recordInitialRequests: UE,
                  streamNetworkBody: !0 === EE.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.eI, EE)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else XD.info("NetworkCapture not started because we are on localhost.");
          return XE
        }
        pn(EE) {
          return this._instance.config.disable_capture_url_hashes ? yO(EE) : EE
        }
        mn(EE) {
          const mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? yO(EE) : this.pn(EE),
            XE = this._instance.config.mask_personal_data_properties ? [...SU, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(EE, mE) {
            if (!EE || !mE || !mE.length) return EE;
            const XE = EE.split("#"),
              uE = XE[1],
              OE = (XE[0] || "").split("?"),
              pE = OE[1],
              lE = OE[0],
              UE = (pE || "").split("&"),
              DE = [];
            for (let CE = 0; UE.length > CE; CE++) {
              const EE = UE[CE].split("=");
              qO(EE) && (mE.includes(EE[0]) ? DE.push(EE[0] + "=<masked>") : DE.push(UE[CE]))
            }
            let qE = lE;
            return null != pE && (qE += "?" + DE.join("&")), null != uE && (qE += "#" + uE), qE
          }(mE, XE))
        }
        gn(EE) {
          const mE = this._instance.config.session_recording;
          if (mE.maskCapturedNetworkRequestFn) {
            var XE;
            const uE = mE.maskCapturedNetworkRequestFn({
              name: EE
            });
            return null !== (XE = null == uE ? void 0 : uE.name) && void 0 !== XE ? XE : null == uE ? void 0 : uE.url
          }
          if (mE.maskNetworkRequestFn) {
            const XE = mE.maskNetworkRequestFn({
              url: EE
            });
            return null == XE ? void 0 : XE.url
          }
          return EE
        }
        yn(EE) {
          try {
            return EE.rrwebMethod(), !0
          } catch (mE) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: EE.enqueuedAt || Date.now(),
              attempt: EE.attempt + 1,
              rrwebMethod: EE.rrwebMethod
            }) : XD.warn("could not emit queued rrweb event.", mE, EE), !1
          }
        }
        Vt(EE, mE) {
          return this.yn(OD((() => lD().addCustomEvent(EE, mE))))
        }
        bn() {
          var EE;
          return this.ae && !0 === (null === (EE = this._instance.config.session_recording) || void 0 === EE ? void 0 : EE.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(EE) {
          if (!this.bn()) return !1;
          try {
            const mE = lD();
            return !!mE && (mE.addCustomEvent("$json_ld", EE), this.bn())
          } catch (EE) {
            return !1
          }
        }
        kn() {
          let EE = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var mE;
            return null === (mE = this._n) || void 0 === mE ? void 0 : mE.scan(EE)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !EO) return;
            const EE = new URL(EO.location.href),
              mE = this.mn(EE.origin + EE.pathname + EE.search);
            this.xn !== mE && (this.xn = mE, this.Vt("$url_changed", {
              href: mE
            }))
          } catch (EE) {}
        }
        Cn() {
          if (this.ce.length) {
            const EE = [...this.ce];
            this.ce = [], EE.forEach((EE => {
              Date.now() - EE.enqueuedAt > 2e3 || this.yn(EE)
            }))
          }
        }
        jt() {
          return this.yn(OD((() => lD().takeFullSnapshot())))
        }
        get In() {
          var EE, mE, XE;
          if ((null === (EE = this.re) || void 0 === EE ? void 0 : EE.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var uE;
            const EE = null === (uE = this._instance.config.session_recording) || void 0 === uE ? void 0 : uE.trigger_pending_buffer_interval_millis;
            return AO(EE) && Number.isFinite(EE) && EE >= 1e3 && 36e5 >= EE ? EE : 6e4
          }
          return null !== (mE = null === (XE = this._instance.config.session_recording) || void 0 === XE ? void 0 : XE.full_snapshot_interval_millis) && void 0 !== mE ? mE : 3e5
        }
        Mn() {
          if (this.Tn && clearInterval(this.Tn), !0 === this.de) return;
          const EE = this.In;
          EE && (this.Tn = setInterval((() => {
            this.jt()
          }), EE))
        }
        Bt(EE) {
          "event" === EE && this.Rn(), !this.Y.urlBlocked && ["sampled", "active"].includes(this.status) && this.Mn()
        }
        En() {
          var EE;
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (EE = this._n) || void 0 === EE || EE.scan(), clearInterval(this.Tn), XD.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var EE;
          this.Y.urlBlocked && (null === (EE = this._n) || void 0 === EE || EE.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), XD.info("recording resumed"))
        }
        $n(EE, mE) {
          var XE;
          if ("event" === EE && this.Rn(), !this.ue && (null === (XE = this.re) || void 0 === XE ? void 0 : XE.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var uE, OE;
              const XE = "url" === EE ? vp : np;
              null === (uE = this._instance.persistence) || void 0 === uE || uE.register({
                [XE]: this.sessionId
              }), null === (OE = this.re) || void 0 === OE || OE.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(EE + "_trigger_matched", {
                ["url" === EE ? "matchedUrl" : "matchedEvent"]: mE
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
          const EE = this._instance.get_property("$session_recording_remote_config");
          if (!EE) return;
          let mE;
          try {
            mE = IO(EE) ? EE : JSON.parse(EE)
          } catch (EE) {
            return void XD.warn("persisted remote config for session recording is invalid and will be ignored", EE)
          }
          if (!this.isStarted && !this.Ue) {
            var XE;
            const uE = null !== (XE = mE.cache_timestamp) && void 0 !== XE ? XE : Date.now();
            if (Date.now() - uE > 36e5) return void XD.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: uE,
              persistedConfig: EE
            })
          }
          return mE
        }
        On(EE, mE, XE) {
          this._instance.get_property(EE) && (mE(), XE())
        }
        start(EE) {
          var mE, XE;
          const uE = this.ne;
          if (!uE) return void XD.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const EE = !1 !== this.de && !this.we;
            this.Ke(EE ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = EE, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: OE,
            windowId: pE,
            sessionStartTimestamp: lE
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = OE, this.je = pE, this._sessionStartTimestamp = lE, this.Ln(), null === (mE = this._instance.persistence) || void 0 === mE || mE.unregister("$debug_first_full_snapshot_timestamp"), (null == uE ? void 0 : uE.endpoint) && (this.oe = null == uE ? void 0 : uE.endpoint), this.re = 2 === (null == uE ? void 0 : uE.version) && (null == uE ? void 0 : uE.triggerGroups) && uE.triggerGroups.length > 0 ? new QU(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new zU(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(uE), null === (XE = this.Wt) || void 0 === XE || XE.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((EE, mE) => this.$n(EE, mE))), this.On(xp, (() => {
            this.overrideSampling()
          }), (() => {
            var EE;
            return null === (EE = this._instance.persistence) || void 0 === EE ? void 0 : EE.unregister(xp)
          })), this.On(Np, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var EE;
            return null === (EE = this._instance.persistence) || void 0 === EE ? void 0 : EE.unregister(Np)
          })), this.On(wp, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var EE;
            return null === (EE = this._instance.persistence) || void 0 === EE ? void 0 : EE.unregister(wp)
          })), this.On(Fp, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var EE;
            return null === (EE = this._instance.persistence) || void 0 === EE ? void 0 : EE.unregister(Fp)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (KO(EO, "beforeunload", this.Ze), KO(EO, "pagehide", this.en), KO(EO, "offline", this.nn), KO(EO, "online", this.rn), KO(XO, "visibilitychange", this.sn), !this.De && CO(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && CO(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((EE, mE, XE) => {
              var uE;
              null === (uE = this.Ne) || void 0 === uE || uE.call(this), this.Ne = void 0, this.qe(EE, mE, XE)
            }))
          })) : CO(this.Yt.on) || XD.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), eO(this.Le) && (this.Le = this._instance.on("eventCaptured", (EE => {
            try {
              if ("$pageview" === EE.event) {
                const mE = (null == EE ? void 0 : EE.properties.$current_url) ? this.mn(EE.properties.$current_url) : "";
                if (!mE) return;
                this.Vt("$pageview", {
                  href: mE
                })
              }
            } catch (EE) {
              XD.error("Could not add $pageview to rrweb session", EE)
            }
          }))), "active" === this.status && this.qt(EE || "recording_initialized"))
        }
        Fn() {
          var EE, mE, XE, uE, OE, pE;
          null == EO || EO.removeEventListener("beforeunload", this.Ze), null == EO || EO.removeEventListener("pagehide", this.en), null == EO || EO.removeEventListener("offline", this.nn), null == EO || EO.removeEventListener("online", this.rn), null == XO || XO.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (EE = this.Le) || void 0 === EE || EE.call(this), this.Le = void 0, null === (mE = this.Wt) || void 0 === mE || mE.call(this), this.Wt = void 0, null === (XE = this.De) || void 0 === XE || XE.call(this), this.De = void 0, null === (uE = this.Fe) || void 0 === uE || uE.call(this), this.Fe = void 0, null === (OE = this.Ne) || void 0 === OE || OE.call(this), this.Ne = void 0, null === (pE = this.re) || void 0 === pE || pE.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var EE, mE;
          null === (EE = this.Bn) || void 0 === EE || EE.stop(), this.ce = [], null === (mE = this._n) || void 0 === mE || mE.stop(), this._n = void 0, this.ae = !1;
          try {
            var XE;
            null === (XE = this.se) || void 0 === XE || XE.call(this)
          } catch (EE) {
            XD.warn("could not stop rrweb", EE)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const EE = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            EE === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), XD.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), XD.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), XD.info("stopped")
        }
        Un() {
          this.Ke(void 0, {
            preserveLogDedup: this.Ue
          }), this.ye = !1
        }
        flushBeforeIdentityReset() {
          (this.isStarted || this.Pe) && (this.Xe(), this.Ye())
        }
        He(EE) {
          this.Ue = !0, this.le = Date.now();
          try {
            var mE, XE;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (mE = pD()) || void 0 === mE || null === (XE = mE.resetSnapshotCostState) || void 0 === XE || XE.call(mE), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(EE ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(EE) {
          let {
            preserveLogDedup: mE = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !cO(EE), this.Hn = EE, cO(EE)) return void(mE || (this.Vn = void 0));
          if (this.Ue) return;
          const XE = `${this.sessionId}:${EE}`;
          XE !== this.Vn && (this.Vn = XE, XD.info(`holding buffer: ${EE}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: EE = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, EE && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), XD.info("discarded")
        }
        Qn(EE, mE, XE, uE, OE) {
          if (-1 === XE) return this.me += 1, void XD.warn("could not stringify event - dropping it to keep the rest of the recording");
          const pE = {
            $snapshot_bytes: XE,
            $snapshot_data: mE,
            $session_id: uE,
            $window_id: OE
          };
          "disabled" !== this.status ? (this.Zn(EE, uE), this.Jn(pE)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (EE) {
            this.Se || (this.Se = !0, XD.error("could not track full snapshot cost", EE))
          }
        }
        Xn() {
          var EE, mE;
          const XE = null === (EE = pD()) || void 0 === EE || null === (mE = EE.getLastSnapshotCost) || void 0 === mE ? void 0 : mE.call(EE);
          XE && XE !== this.Wn && (this.Wn = XE, 500 > XE.durationMs || XD.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(XE.durationMs),
            stylesheetMs: Math.round(XE.stylesheetMs),
            nodeCount: XE.nodeCount,
            cssRuleCount: XE.cssRuleCount,
            nonDeferrableCssRuleCount: XE.nonDeferrableCssRuleCount,
            deferredStylesheetCount: XE.deferredStylesheetCount
          }))
        }
        Zn(EE, mE) {
          2 !== EE.type ? 3 === EE.type && (cO(this.Te) || this.Te === mE || this.Re === mE || (this.Re = mE, XD.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: mE
          }), this.jt())) : this.Te = mE
        }
        Yn(EE) {
          EE.counted && EE.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), EE.counted = !1, this.Ae = this.Ae.filter((mE => mE !== EE))
        }
        ti(EE, mE, XE) {
          EE.processed || EE.generation !== this.Oe || (EE.processed = !0, this.Qn(EE.event, mE, XE, EE.targetSessionId, EE.targetWindowId))
        }
        ei(EE) {
          try {
            let mE, XE = EE.event;
            if (EE.compressionEnabled) try {
              ({
                event: XE,
                size: mE
              } = bD(EE.event))
            } catch (EE) {
              XD.warn("could not process queued compression event - will use uncompressed event", EE)
            }
            cO(mE) && (mE = il(EE.event));
            try {
              this.ti(EE, XE, mE)
            } catch (EE) {
              XD.warn("could not capture queued compression event", EE)
            }
          } finally {
            this.Yn(EE)
          }
        }
        Xe() {
          [...this.Ae].forEach((EE => {
            try {
              this.ei(EE)
            } catch (EE) {
              XD.warn("could not drain queued compression event", EE)
            }
          }))
        }
        ni(EE, mE, XE, uE) {
          var OE = this;
          const lE = {
            event: EE,
            compressionEnabled: mE,
            targetSessionId: XE,
            targetWindowId: uE,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(lE), this.$e += 1;
          const UE = (DE = pE((function*() {
            try {
              if (lE.processed) return;
              let XE, uE;
              try {
                const OE = mE ? oD(EE) ? yield function(EE) {
                  return HD.apply(this, arguments)
                }(EE): bD(EE): {
                  event: EE,
                  size: il(EE)
                };
                XE = OE.event, uE = OE.size
              } catch (mE) {
                XD.warn("could not process queued compression event - will use uncompressed event", mE), XE = EE, uE = il(EE)
              }
              OE.ti(lE, XE, uE)
            } finally {
              OE.Yn(lE)
            }
          })), function() {
            return DE.apply(this, arguments)
          });
          var DE;
          this.jn = this.jn ? this.jn.catch((() => {})).then(UE) : UE()
        }
        onRRwebEmit(EE) {
          var mE, XE, uE, OE, pE, lE, UE, DE, qE, CE, IE, cE;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !EE || !IO(EE)) return;
          if (4 === EE.type) {
            const mE = this.mn(EE.data.href);
            if (this.xn = mE, !mE) return;
            EE.data.href = mE
          } else this.Sn();
          if (null === (mE = this.re) || void 0 === mE || mE.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((EE, mE) => this.$n(EE, mE))), this.Y.urlBlocked && (5 !== (CE = EE).type || "recording paused" !== CE.data.tag)) return;
          2 === EE.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (IE = this.Bn) || void 0 === IE || IE.reset(), null === (cE = this._instance.persistence) || void 0 === cE || cE.register_once({
            $debug_first_full_snapshot_timestamp: EE.timestamp
          }, void 0));
          const LE = 2 === EE.type && (null === (XE = this.re) || void 0 === XE ? void 0 : XE.hasPendingTriggers(this.sessionId));
          LE && this.ii();
          const ME = this.Bn ? this.Bn.throttleMutations(EE) : EE;
          if (!ME) return void(!0 === this.de && this.he++);
          const eE = function(EE) {
              const mE = EE;
              if (mE && IO(mE) && 6 === mE.type && IO(mE.data) && "rrweb/console@1" === mE.data.plugin) {
                mE.data.payload.payload.length > 10 && (mE.data.payload.payload = mE.data.payload.payload.slice(0, 10), mE.data.payload.payload.push("...[truncated]"));
                const XE = [];
                for (let EE = 0; mE.data.payload.payload.length > EE; EE++) XE.push(mE.data.payload.payload[EE] && mE.data.payload.payload[EE].length > 2e3 ? mE.data.payload.payload[EE].slice(0, 2e3) + "...[truncated]" : mE.data.payload.payload[EE]);
                return mE.data.payload.payload = XE, EE
              }
              return EE
            }(ME),
            AE = function(EE) {
              return zD(EE) ? EE.data.payload : null
            }(eE),
            PE = function(EE) {
              return QD(EE) ? EE.data.payload : null
            }(eE),
            oE = function(EE) {
              return jD(EE) ? EE.data.payload : null
            }(eE);
          AE || PE ? (null == AE ? void 0 : AE.lastActivityTimestamp) && (eE.timestamp = AE.lastActivityTimestamp) : (null == oE ? void 0 : oE.sessionId) || this.ri(eE);
          const JE = null !== (uE = null !== (OE = null !== (pE = null == AE ? void 0 : AE.currentSessionId) && void 0 !== pE ? pE : null == PE ? void 0 : PE.nextSessionId) && void 0 !== OE ? OE : null == oE ? void 0 : oE.sessionId) && void 0 !== uE ? uE : this.Xt,
            TE = null !== (lE = null !== (UE = null !== (DE = null == AE ? void 0 : AE.currentWindowId) && void 0 !== DE ? DE : null == PE ? void 0 : PE.nextWindowId) && void 0 !== UE ? UE : null == oE ? void 0 : oE.windowId) && void 0 !== lE ? lE : this.je;
          if (!0 === this.de && ! function(EE) {
              return jD(EE) || zD(EE) || QD(EE)
            }(eE)) return void(function(EE) {
            return 2 === EE.type || 4 === EE.type || 3 === EE.type && 9 !== EE.data.source
          }(eE) && this.he++);
          2 === eE.type && (this.he = 0), oE && (eE.timestamp = oE.lastActivityTimestamp + oE.threshold);
          const yE = this.ae;
          this.ae = !0, LE ? this.kn(!0) : yE || this.kn();
          const bE = null === (qE = this._instance.config.session_recording.compress_events) || void 0 === qE || qE;
          if (5 === eE.type && "$json_ld" === eE.data.tag) {
            let mE;
            try {
              mE = EO ? this.mn(EO.location.href) : void 0
            } catch (EE) {}
            eE.data.href = mE
          }
          if (this.$e > 0 || bE && oD(eE)) return void this.ni(eE, bE, JE, TE);
          const {
            event: HE,
            size: hE
          } = bE ? bD(eE) : {
            event: eE,
            size: il(eE)
          };
          this.Qn(eE, HE, hE, JE, TE)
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
          }) : pl
        }
        log(EE) {
          let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var XE;
          null === (XE = this._instance.sessionRecording) || void 0 === XE || XE.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: mE,
                trace: [],
                payload: [JSON.stringify(EE)]
              }
            },
            timestamp: Date.now()
          })
        }
        overrideLinkedFlag() {
          this.et.linkedFlagSeen = !0, this.jt(), this.Rn(), this.qt("linked_flag_overridden")
        }
        overrideSampling() {
          var EE;
          null === (EE = this._instance.persistence) || void 0 === EE || EE.register({
            $session_is_sampled: this.sessionId,
            $replay_sample_rate: null
          }), this.jt(), this.Rn(), this.qt("sampling_overridden")
        }
        overrideTrigger(EE) {
          this.$n(EE), this.Rn()
        }
        oi() {
          try {
            var EE;
            const mE = null == EO || null === (EE = EO.location) || void 0 === EE ? void 0 : EE.href;
            if (!mE) return;
            const XE = this.mn(mE);
            if (!XE) return;
            return new URL(XE).hostname || void 0
          } catch (EE) {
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
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((EE => 5 === (null == EE ? void 0 : EE.type) && !zD(EE) && !QD(EE)))
        }
        li() {
          var EE, mE;
          return null !== (EE = null === (mE = this.re) || void 0 === mE ? void 0 : mE.getPendingTriggerConditions(this.sessionId)) && void 0 !== EE ? EE : []
        }
        ui(EE) {
          if ("buffering" !== EE) return cO(this.ci) || this._instance.register_for_session({
            [ap]: []
          }), void(this.ci = void 0);
          const mE = this.li();
          if (0 === mE.length) return cO(this.ci) || this._instance.register_for_session({
            [ap]: []
          }), void(this.ci = void 0);
          const XE = mE.join(", "),
            uE = `${this.sessionId}:${XE}`;
          uE !== this.ci && (this.ci = uE, this._instance.register_for_session({
            [ap]: mE
          }), XD.info(`buffering: ${XE}`))
        }
        di() {
          var EE;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (EE = this._instance.persistence) || void 0 === EE ? void 0 : EE.hi) && MU.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, MU.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const EE = MU.Dt(this.an);
          MU.Pt(this.an), IO(EE) && qO(EE.data) && 0 !== EE.data.length && qO(EE.sizes) && EE.sizes.length === EE.data.length && AO(EE.size) && EE.sessionId === this.Xt && EE.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = EE))
        }
        Ye() {
          let EE = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var mE;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (EE && this.fi(), this.Rt);
          const XE = this.Rt;
          null === (mE = this.re) || void 0 === mE || mE.ensureSamplingDecision(this.sessionId);
          const OE = this.Ge(),
            pE = this.status;
          if (this.ui(pE), "buffering" === pE || "paused" === pE || "disabled" === pE || OE) return !EE || "active" !== pE && "sampled" !== pE || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== XE) return this.Rt;
          if (XE.data.length > 0) {
            var lE;
            const EE = this.oi();
            Rl(XE).forEach((mE => {
              try {
                var XE;
                null === (XE = this.Be) || void 0 === XE || XE.trackSize(mE.sessionId, mE.size), this.mi(uE(uE(uE(uE({
                  $snapshot_bytes: mE.size,
                  $snapshot_data: mE.data,
                  $session_id: mE.sessionId,
                  $window_id: mE.windowId,
                  $lib: eU.LIB_NAME,
                  $lib_version: eU.LIB_VERSION,
                  $snapshot_host: EE
                }, this.fe > 0 ? {
                  $sdk_debug_replay_throttled_mutations_dropped: this.fe
                } : {}), this.ve > 0 ? {
                  $sdk_debug_replay_oversized_mutations_dropped: this.ve
                } : {}), this.pe > 0 ? {
                  $sdk_debug_replay_oversized_mutation_bytes_dropped: this.pe
                } : {}), this.me > 0 ? {
                  $sdk_debug_replay_unstringifiable_events_dropped: this.me
                } : {}))
              } catch (EE) {
                XD.warn("could not capture snapshot chunk - skipping it", EE)
              }
            })), cO(this.pi) || (MU.Pt(this.an), this.pi = void 0), null === (lE = this.re) || void 0 === lE || lE.onFlushComplete()
          }
          return this.tn()
        }
        Jn(EE) {
          var mE;
          const XE = 2 + ((null === (mE = this.Rt) || void 0 === mE ? void 0 : mE.data.length) || 0),
            uE = EE.$session_id,
            OE = this.Rt.sessionId !== uE;
          if (OE || !0 !== this.de && !this.ge && this.Rt.size + EE.$snapshot_bytes + XE > 943718.4) {
            const mE = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== mE) return;
            OE && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = uE, this.Rt.windowId = EE.$window_id
          }
          this.ge && (this.be || this.Rt.size + EE.$snapshot_bytes + XE > 943718.4) ? this.be = !0 : (this.Rt.size += EE.$snapshot_bytes, this.Rt.data.push(EE.$snapshot_data), this.Rt.sizes.push(EE.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
        }
        mi(EE) {
          this._instance.capture("$snapshot", EE, {
            _url: this._instance.requestRouter.endpointFor("api", this.oe),
            _noTruncate: !0,
            _batchKey: "recordings",
            skip_client_rate_limiting: !0
          })
        }
        get Qe() {
          var EE, mE;
          const XE = null === (EE = this.Rt) || void 0 === EE ? void 0 : EE.data[(null === (mE = this.Rt) || void 0 === mE ? void 0 : mE.data.length) - 1];
          return XE ? XE.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let EE = -1;
          for (let mE = this.Rt.data.length - 1; mE >= 0; mE--)
            if (4 === this.Rt.data[mE].type) {
              EE = mE;
              break
            } return 0 > EE ? this.tn() : (this.Rt.data = this.Rt.data.slice(EE), this.Rt.sizes = this.Rt.sizes.slice(EE), this.Rt.size = this.Rt.sizes.reduce(((EE, mE) => EE + mE), 0), this.Rt)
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
        qt(EE, mE) {
          this._instance.register_for_session({
            [Ol]: EE
          }), XD.info(EE.replace("_", " "), mE), "session_id_changed" !== EE && this.Vt("$recording_started", uE({
            reason: EE
          }, mE))
        }
        gi(EE) {
          var mE;
          return 3 === EE.type && -1 !== uD.indexOf(null === (mE = EE.data) || void 0 === mE ? void 0 : mE.source)
        }
        ri(EE) {
          const mE = this.gi(EE);
          mE || !0 === this.de || EE.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: EE.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: XE,
            sessionId: uE
          } = this.Yt.checkAndGetSessionAndWindowId(!mE, EE.timestamp);
          let OE = !1;
          if (mE && (this.le = EE.timestamp, this.de)) {
            const mE = "unknown" === this.de;
            this.de = !1, mE || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: EE.type
            }), OE = !0)
          }
          const pE = this.Xt !== uE,
            lE = this.je !== XE;
          if (this.je = XE, this.Xt = uE, pE || lE) {
            const EE = pE && !1 !== this.de;
            EE && (this.de = "unknown"), this.He(EE)
          } else if (mE && this.Rn(), OE) {
            var UE;
            const EE = ["sampled", "active"].includes(this.status) || (null === (UE = this.re) || void 0 === UE ? void 0 : UE.hasPendingTriggers(this.sessionId));
            this.he > 0 && EE && this.jt(), this.kn(), this.Mn()
          }
        }
        ze() {
          var EE;
          null === (EE = this.re) || void 0 === EE || EE.clearConditionalRecordingPersistence()
        }
        get sdkDebugProperties() {
          var EE;
          return {
            $recording_status: this.status,
            $sdk_debug_replay_flush_hold_reason: this.Hn,
            $sdk_debug_replay_internal_buffer_length: this.Rt.data.length,
            $sdk_debug_replay_internal_buffer_size: this.Rt.size,
            $sdk_debug_session_start: this._sessionStartTimestamp,
            $sdk_debug_replay_flushed_size: null === (EE = this.Be) || void 0 === EE ? void 0 : EE.currentTrackedSize(this.sessionId),
            $sdk_debug_replay_rrweb_error: this.ke,
            [Xl]: this.yi,
            [ul]: this._e
          }
        }
        get yi() {
          var EE, mE, XE;
          return !!this.se && (null === (EE = null === (mE = lD()) || void 0 === mE || null === (XE = mE.isRecording) || void 0 === XE ? void 0 : XE.call(mE)) || void 0 === EE || EE)
        }
        Dn() {
          var EE;
          if (this.se) return;
          this._e = !0;
          const mE = {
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
            XE = this._instance.config.session_recording;
          for (const [CE, IE] of Object.entries(XE || {}))
            if (CE in mE)
              if ("maskInputOptions" === CE) mE.maskInputOptions = uE({
                password: !0
              }, IE);
              else if ("sampling" === CE) {
            const EE = null != IE ? IE : {},
              XE = {};
            cO(EE.mousemove) || (XE.mousemove = EE.mousemove), cO(EE.mouseInteraction) || (XE.mouseInteraction = EE.mouseInteraction), mE.sampling = XE
          } else mE[CE] = IE;
          var OE, pE, lE, UE;
          !0 === (null == XE ? void 0 : XE.captureJsonLd) && !0 !== mE.slimDOMOptions && "all" !== mE.slimDOMOptions && (mE.slimDOMOptions = uE(uE({}, mE.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (mE.recordCanvas = !0, mE.sampling = uE(uE({}, mE.sampling), {}, {
            canvas: this.dn.fps
          }), mE.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, mE.canvasResolutionScale = this.cn, mE.canvasMasking = {
            configured: () => {
              var EE;
              return CO(null === (EE = this._instance.config.session_recording) || void 0 === EE || null === (EE = EE.canvasCapture) || void 0 === EE ? void 0 : EE.maskRegionsFn)
            },
            regionsFn: EE => {
              var mE;
              const XE = null === (mE = this._instance.config.session_recording) || void 0 === mE || null === (mE = mE.canvasCapture) || void 0 === mE ? void 0 : mE.maskRegionsFn;
              if (CO(XE)) try {
                var uE;
                return null !== (uE = XE(EE)) && void 0 !== uE ? uE : null
              } catch (EE) {
                return this.Ie || (this.Ie = !0, XD.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", EE)), null
              }
            }
          }), this.ln && (mE.maskAllInputs = null === (OE = this.ln.maskAllInputs) || void 0 === OE || OE, mE.maskTextSelector = null !== (pE = this.ln.maskTextSelector) && void 0 !== pE ? pE : void 0, mE.blockSelector = null !== (lE = this.ln.blockSelector) && void 0 !== lE ? lE : void 0, mE.maskAllElementAttributes = null !== (UE = this.ln.maskAllElementAttributes) && void 0 !== UE && UE), mE.maskAllElementAttributes && mE.maskAttributeFn && (mE.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, XD.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const DE = lD();
          if (!DE) return void XD.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (EE = this.Bn) && void 0 !== EE ? EE : new cU(DE, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (EE, mE) => {
              const XE = `Too many mutations on node '${EE}'. Rate limiting. This could be due to SVG animations or something similar`;
              XD.info(XE, {
                node: mE
              }), this.log("[SessionRecording] " + XE, "warn")
            },
            onDroppedAttributeMutations: EE => this.fe += EE,
            bytesRefillRate: this._instance.config.session_recording.__mutationBytesRefillRate,
            bytesBucketSize: this._instance.config.session_recording.__mutationBytesBucketSize,
            resyncIntervalMs: this.In,
            onDroppedOversizedMutation: EE => {
              0 === this.ve && this.log("[SessionRecording] Dropped an oversized DOM mutation to keep the recording playable. The recording will resync with a full snapshot.", "warn"), this.ve += 1, this.pe += EE
            },
            requestFullSnapshot: () => this.jt()
          });
          const qE = this.vn();
          if (this.se = DE(uE(uE({
              emit: EE => {
                this.onRRwebEmit(EE)
              },
              plugins: qE,
              errorHandler: (EE, mE) => "rrweb" === mE && (this.Me || (this.Me = !0, XD.error("rrweb internal error - recording will continue but may be incomplete", EE)), !0)
            }, mE), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void XD.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == XE ? void 0 : XE.captureJsonLd) && XO && (null == EO ? void 0 : EO.MutationObserver) && !this._n && (this._n = function(EE, mE, XE) {
            const uE = new WeakMap,
              OE = XE.getCaptureState || (() => !0);
            let pE = iU;
            const lE = function(EE, mE) {
                const XE = mE.attributeFilter;
                return mE.maskAllElementAttributes || mE.maskAttributeFn || (null == XE ? void 0 : XE.length) && !XE.includes("id") ? BU : XE => {
                  const uE = EE.getElementById(XE);
                  return !!uE && "SCRIPT" !== uE.nodeName && (!mE.isRecordedElement || mE.isRecordedElement(uE)) && !tU(uE, mE.blockClass, mE.blockSelector)
                }
              }(EE, XE),
              UE = mE => {
                try {
                  const UE = OE();
                  if (!pE || !1 === UE || !mE.isConnected || mE.ownerDocument !== EE || function(EE, mE) {
                      return tU(EE, mE.blockClass, mE.blockSelector) || tU(EE, mE.maskTextClass, mE.maskTextSelector)
                    }(mE, XE)) return;
                  const DE = function(EE) {
                    let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : BU,
                      XE = arguments.length > 2 ? arguments[2] : void 0;
                    if (!EE || EE.length > iU) return null;
                    try {
                      const uE = JSON.parse(EE),
                        OE = {
                          maskUrl: XE,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        pE = qO(uE) ? uE.map((EE => ZU(EE, mE, OE))) : ZU(uE, mE, OE);
                      if (OE.exceeded || MO(pE) || qO(pE) && (!pE.length || pE.some(MO))) return null;
                      const lE = JSON.stringify(pE);
                      return lE.length > 2e4 ? null : [pE, lE]
                    } catch (EE) {
                      return null
                    }
                  }(mE.text, lE, XE.maskUrl);
                  if (!DE) return void uE.delete(mE);
                  const [qE, CE] = DE;
                  if (MO(UE)) return void uE.set(mE, CE);
                  if (uE.get(mE) !== CE) {
                    if (CE.length > pE) return void(pE = 0);
                    XE.emit(qE) && (uE.set(mE, CE), pE -= CE.length)
                  }
                } catch (EE) {
                  return
                }
              };
            try {
              const XE = new mE((EE => {
                try {
                  if (!pE || !1 === OE()) return;
                  const mE = EE => {
                    for (const mE of ED(EE)) UE(mE)
                  };
                  for (const XE of EE)
                    if ("childList" === XE.type) dU(XE.target) && UE(XE.target), XE.addedNodes.forEach(mE);
                    else if ("characterData" === XE.type) {
                    const EE = XE.target.parentNode;
                    EE && dU(EE) && UE(EE)
                  } else "attributes" === XE.type && dU(XE.target) && UE(XE.target)
                } catch (EE) {
                  return
                }
              }));
              return XE.observe(EE, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let mE = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  pE && !1 !== OE() && ED(EE.documentElement).forEach((EE => {
                    mE && uE.delete(EE), UE(EE)
                  }))
                },
                stop: () => XE.disconnect()
              }
            } catch (EE) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(XO, EO.MutationObserver, {
            maskUrl: EE => this.mn(EE),
            attributeFilter: mE.attributeFilter,
            blockClass: mE.blockClass,
            blockSelector: mE.blockSelector,
            isRecordedElement: EE => DE.mirror.getId(EE) > 0,
            maskAllElementAttributes: mE.maskAllElementAttributes,
            maskAttributeFn: mE.maskAttributeFn,
            maskTextClass: mE.maskTextClass,
            maskTextSelector: mE.maskTextSelector,
            getCaptureState: () => {
              var EE;
              return !0 !== (null === (EE = this._instance.config.session_recording) || void 0 === EE ? void 0 : EE.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: EE => this.wn(EE)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = PO(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: mE,
            activePlugins: qE.map((EE => null == EE ? void 0 : EE.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(EE, mE) {
          return this.Vt(EE, mE)
        }
      };
      pO.__PosthogExtensions__ = pO.__PosthogExtensions__ || {}, pO.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: EE => ({
          name: "rrweb/console@1",
          observer: tu,
          options: EE
        }),
        getRecordNetworkPlugin: EE => ({
          name: "rrweb/network@1",
          observer: Wp,
          options: EE
        })
      }, pO.__PosthogExtensions__.rrweb = {
        record: gu,
        version: "v2",
        wasMaxDepthReached: () => XX,
        resetMaxDepthState() {
          XX = !1, mX = !1
        },
        getLastSnapshotCost: () => NE,
        getMutationCost: () => uE({}, nE),
        getDeferredStylesheetStats: () => uE({}, VE),
        getDiscardedDurationSamples: () => sE,
        getObserverInitFailures: () => ZX.size ? Array.from(ZX) : void 0,
        resetSnapshotCostState() {
          KE = 0, gE = 0, WE = 0, iE = 0, sE = 0, xE = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, NE = null, FE = null, wE = [], GE = 0, vE = 0, nE = {
            slowestBatchMs: 0
          }, VE = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, pO.__PosthogExtensions__.initSessionRecording = (EE, mE) => new SD(EE, mE)
    }()
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);